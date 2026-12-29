import {NextResponse} from "next/server";
import {headers} from "next/headers";
import {createHash} from "node:crypto";
import {auth} from "@/lib/auth-server";
import {sql} from "@/lib/db";
export const runtime="nodejs";
function clean(v:string){return v.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g,"$1").replace(/<script[\s\S]*?<\/script>/gi," ").replace(/<style[\s\S]*?<\/style>/gi," ").replace(/<[^>]+>/g," ").replace(/&nbsp;/gi," ").replace(/&amp;/gi,"&").replace(/&quot;/gi,'"').replace(/&#39;|&apos;/gi,"'").replace(/&lt;/gi,"<").replace(/&gt;/gi,">").replace(/&#(\d+);/g,(_,n)=>String.fromCodePoint(Number(n))).replace(/\s+/g," ").trim();}
function tag(xml:string,name:string){const m=xml.match(new RegExp("<"+name+"(?:\\s[^>]*)?>([\\s\\S]*?)<\/"+name+">","i"));return m?clean(m[1]):"";}
function urlClean(raw:string){try{const u=new URL(raw);["utm_source","utm_medium","utm_campaign","utm_term","utm_content","fbclid"].forEach(k=>u.searchParams.delete(k));u.hash="";return u.toString();}catch{return "";}}
async function isAdmin(){const {data}=await auth.getSession({query:{},fetchOptions:{headers:await headers()}});const u=data?.user;if(!u)return false;const rows=await sql`select role from neon_auth."user" where id=${u.id}::uuid limit 1`;return rows[0]?.role==="admin";}
export async function POST(req:Request){
 const authHeader=req.headers.get("authorization")||"";
 const cronAllowed=!!process.env.CRON_SECRET&&authHeader==="Bearer "+process.env.CRON_SECRET;
 if(!cronAllowed&&!await isAdmin())return NextResponse.json({error:"Administrator access required."},{status:403});
 // Every incoming item enters the private review queue. No source can auto-publish.
 const sources=await sql`select * from curio_discover_sources where active=true order by created_at asc`;
 const summary:{source:string;fetched:number;added:number;duplicates:number;errors:string[]}[]=[];
 for(const source of sources){
  const result={source:source.name,fetched:0,added:0,duplicates:0,errors:[] as string[]};
  try{
   const feedUrl=new URL(source.feed_url);
   if(feedUrl.protocol!=="https:"||!new Set(["www.nasa.gov","nasa.gov","rss.punchng.com","www.bellanaija.com","bellanaija.com","www.theonion.com","theonion.com","xkcd.com","www.xkcd.com","www.jpl.nasa.gov","jpl.nasa.gov","www.bristol.ac.uk","bristol.ac.uk","blogs.loc.gov"]).has(feedUrl.hostname))throw new Error("Feed host is not on Curio's source allowlist.");
   const response=await fetch(feedUrl.toString(),{headers:{"User-Agent":"CurioDiscover/1.0 (+https://curio.example; RSS reader)","Accept":"application/rss+xml, application/atom+xml, application/xml, text/xml"},signal:AbortSignal.timeout(12000),cache:"no-store",redirect:"error"});
   if(!response.ok)throw new Error("Feed returned HTTP "+response.status);
   const xml=await response.text();
   const items=[...xml.matchAll(/<item(?:\s[^>]*)?>([\s\S]*?)<\/item>/gi)].map(m=>m[1]).slice(0,30);
   result.fetched=items.length;
   for(const item of items){
    const title=tag(item,"title").slice(0,240),link=urlClean(tag(item,"link")),guid=tag(item,"guid").slice(0,500),description=tag(item,"description").slice(0,1000),date=tag(item,"pubDate");
    if(!title||!link||!link.startsWith("https://"))continue;
    const fingerprint=createHash("sha256").update(title.toLowerCase().replace(/[^a-z0-9]+/g," ").trim()).digest("hex");
    const exists=await sql`select id from curio_discover_items where canonical_url=${link} or fingerprint=${fingerprint} limit 1`;
    if(exists.length){result.duplicates++;continue;}
    const publishedAt=date?new Date(date):null;
    const safeDate=publishedAt&&!Number.isNaN(publishedAt.getTime())?publishedAt.toISOString():null;
    // Excerpts are retained for private editorial review only. Public release is permission-gated.
    await sql`insert into curio_discover_items(source_id,external_id,canonical_url,fingerprint,title,excerpt,category,source_name,source_url,published_at,status) values(${source.id}::uuid,${guid||link},${link},${fingerprint},${title},${description.slice(0,280)},${source.category},${source.name},${source.source_url},${safeDate},'review') on conflict(canonical_url) do nothing`;
    result.added++;
   }
   await sql`update curio_discover_sources set last_checked=now(),last_error=null,updated_at=now() where id=${source.id}::uuid`;
  }catch(e){const msg=e instanceof Error?e.message:"Feed import failed";result.errors.push(msg);await sql`update curio_discover_sources set last_checked=now(),last_error=${msg.slice(0,500)},updated_at=now() where id=${source.id}::uuid`;}
  summary.push(result);
 }
 return NextResponse.json({ok:true,summary});
}
export async function GET(req:Request){return POST(req);}
