import {headers} from "next/headers";
import {NextResponse} from "next/server";
import {auth} from "@/lib/auth-server";
import {sql} from "@/lib/db";

export const runtime = "nodejs";
const MAX_SOURCE_CHARS = 24000;

async function admin() {
  const {data} = await auth.getSession({query:{},fetchOptions:{headers:await headers()}});
  const user = data?.user;
  if (!user) return null;
  const rows = await sql`select role from neon_auth."user" where id=${user.id}::uuid limit 1`;
  return rows[0]?.role === "admin" ? user : null;
}

function htmlToText(html:string) {
  return html
    .replace(/<(script|style|nav|footer|header|aside|noscript)[^>]*>[\\s\\S]*?<\\/\\1>/gi," ")
    .replace(/<(br|p|div|article|section|h[1-6]|li)[^>]*>/gi,"\\n")
    .replace(/<[^>]+>/g," ")
    .replace(/&nbsp;/gi," ")
    .replace(/&amp;/gi,"&").replace(/&quot;/gi,'"').replace(/&#39;|&apos;/gi,"'")
    .replace(/&lt;/gi,"<").replace(/&gt;/gi,">")
    .replace(/&#(\\d+);/g,(_,n)=>String.fromCodePoint(Number(n)))
    .replace(/[ \\t]+/g," ").replace(/\\n\\s*\\n+/g,"\\n\\n").trim()
    .slice(0,MAX_SOURCE_CHARS);
}

export async function POST(req:Request) {
  const user = await admin();
  if (!user) return NextResponse.json({error:"Administrator access required."},{status:403});
  const apiKey = process.env.GEMINI_API_KEY;
  const model = process.env.GEMINI_MODEL;
  if (!apiKey || !model) return NextResponse.json({
    error:"The Curio AI writer is not connected yet. Add a no-billing Gemini API key and model as server environment variables to enable generation. No paid service has been enabled."
  },{status:503});

  try {
    const {id} = await req.json();
    if (!id || typeof id !== "string") return NextResponse.json({error:"Choose a discovery first."},{status:400});
    const rows = await sql`select i.id,i.title,i.excerpt,i.canonical_url,i.source_name,i.category,s.source_url,s.permission_status,s.active from curio_discover_items i join curio_discover_sources s on s.id=i.source_id where i.id=${id}::uuid limit 1`;
    const item = rows[0];
    if (!item || item.permission_status !== "approved" || !item.active) return NextResponse.json({error:"This publisher is not approved for research. The item remains private."},{status:403});

    const articleUrl = new URL(String(item.canonical_url));
    const publisherUrl = new URL(String(item.source_url));
    if (articleUrl.protocol !== "https:" || articleUrl.hostname !== publisherUrl.hostname || articleUrl.username || articleUrl.password) {
      return NextResponse.json({error:"The source link does not match the approved publisher domain."},{status:400});
    }
    const controller = new AbortController();
    const timeout = setTimeout(()=>controller.abort(),10000);
    let sourceResponse:Response;
    try {
      sourceResponse = await fetch(articleUrl.toString(),{signal:controller.signal,redirect:"manual",headers:{"User-Agent":"CurioEditorialBot/1.0 (source research; contact: editorial@joincurio.vercel.app)","Accept":"text/html,application/xhtml+xml"}});
    } finally { clearTimeout(timeout); }
    if (sourceResponse.status >= 300 && sourceResponse.status < 400) return NextResponse.json({error:"The publisher redirected this page. Open the source and confirm an accessible article URL before generating."},{status:422});
    if (!sourceResponse.ok) return NextResponse.json({error:"The original source page could not be accessed. It may be unavailable or restricted."},{status:422});
    const type = sourceResponse.headers.get("content-type") || "";
    if (!type.includes("text/html") && !type.includes("application/xhtml+xml")) return NextResponse.json({error:"This source is not an accessible HTML article."},{status:422});
    const declaredLength = Number(sourceResponse.headers.get("content-length") || 0);
    if (declaredLength > 1_000_000) return NextResponse.json({error:"The source page is too large to process safely."},{status:413});
    const html = await sourceResponse.text();
    if (html.length > 1_000_000) return NextResponse.json({error:"The source page is too large to process safely."},{status:413});
    const sourceText = htmlToText(html);
    if (sourceText.length < 500) return NextResponse.json({error:"There is not enough readable source material to write a reliable story."},{status:422});

    const prompt = `You are the Curio editorial writer. Write a fresh, engaging, factual article for a curious young-adult audience. Use only the supplied source material; do not invent names, dates, quotes, motives, statistics or events. If the material is too thin or uncertain, return insufficient_material=true and explain why. Do not reproduce the source's wording or imitate its distinctive expression. Summarise facts in original language, add clear context only when supported by the source, and avoid pretending that unsupported background facts were verified. Do not create fictional scenes or dialogue for real events. Use a compelling but accurate opening, a coherent narrative middle, and a satisfying conclusion. Return JSON only with keys: insufficient_material (boolean), reason (string), title (string), subtitle (string), excerpt (string), body (string with paragraphs separated by blank lines), category (one of Real Life, Comedy, Drama, African Pop Culture, Psychology, History, Science & Technology, Weird & Wonderful, Creative Ideas, Stories). Aim for 500-800 words when source material supports it; otherwise write less rather than padding. Include no source-credit paragraph in body; Curio adds that separately.\\n\\nDISCOVERY TITLE: ${item.title}\\nPUBLISHER: ${item.source_name}\\nSOURCE URL: ${articleUrl.toString()}\\nCATEGORY: ${item.category}\\nFEED EXCERPT: ${item.excerpt || ""}\\n\\nACCESSIBLE SOURCE TEXT:\\n${sourceText}`;
    const aiResponse = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`,{
      method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({contents:[{role:"user",parts:[{text:prompt}]}],generationConfig:{responseMimeType:"application/json",temperature:0.65}})
    });
    if (!aiResponse.ok) return NextResponse.json({error:aiResponse.status===429?"The free AI quota is temporarily exhausted. Try again later; no paid fallback will be used.":"The AI provider could not generate this draft. Check the configured model and free-tier access."},{status:502});
    const result:any = await aiResponse.json();
    const raw = result?.candidates?.[0]?.content?.parts?.map((p:any)=>p.text||"").join("") || "";
    const draft = JSON.parse(raw);
    if (draft.insufficient_material) return NextResponse.json({error:draft.reason || "There is not enough reliable source material for a full story."},{status:422});
    if (!draft.title || !draft.body || String(draft.body).trim().length < 300) return NextResponse.json({error:"The model returned an incomplete story. Try again later."},{status:502});
    return NextResponse.json({ok:true,draft:{title:String(draft.title).slice(0,180),subtitle:String(draft.subtitle||"").slice(0,240),excerpt:String(draft.excerpt||"").slice(0,1200),body:String(draft.body).slice(0,30000),category:String(draft.category||"Stories")}});
  } catch (error) {
    return NextResponse.json({error:error instanceof Error && error.name==="AbortError"?"The publisher took too long to respond.":"Could not generate a reliable draft from this source."},{status:500});
  }
}
