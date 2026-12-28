import {headers} from "next/headers";
import {NextResponse} from "next/server";
import {auth} from "@/lib/auth-server";
import {sql} from "@/lib/db";
async function admin(){const {data}=await auth.getSession({query:{},fetchOptions:{headers:await headers()}});const u=data?.user;if(!u)return null;const rows=await sql`select role from neon_auth."user" where id=${u.id}::uuid limit 1`;return rows[0]?.role==="admin"?u:null;}
export async function GET(){if(!await admin())return NextResponse.json({error:"Administrator access required."},{status:403});const topics=await sql`select id,title,region,approx_traffic,trend_started_at,related_articles,status,created_at from curio_trend_topics order by case status when 'review' then 0 when 'published' then 1 else 2 end,trend_started_at desc nulls last limit 250`;return NextResponse.json({topics});}
export async function POST(req:Request){
 const user=await admin();if(!user)return NextResponse.json({error:"Administrator access required."},{status:403});
 const b=await req.json();const action=String(b.action||"");
 if(action==="create-draft"){
  const id=String(b.id||"");const rows=await sql`select id,title,region,approx_traffic,trend_started_at,related_articles from curio_trend_topics where id=${id}::uuid limit 1`;
  if(!rows.length)return NextResponse.json({error:"Trend topic not found."},{status:404});
  const t=rows[0];const related=Array.isArray(t.related_articles)?t.related_articles:[];
  const title="What to know about "+t.title;
  const slug=("trend-"+String(t.title).toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,55)+"-"+String(t.id).slice(0,8)).slice(0,90);
  const refs=related.map((x:any)=>"- "+String(x.title||"Related report")+" — "+String(x.publisher||"Publisher")+" — "+String(x.url||"")).join("\\n");
  const body=[
   "EDITORIAL DRAFT — complete fact-checking and writing before publication.",
   "This topic is currently trending in "+t.region+". Google Trends lists approximate search interest as "+(t.approx_traffic||"not provided")+". Search interest indicates attention; it does not verify any claim or explain why people are searching.",
   "What readers should understand",
   "[Write an original, balanced explanation using verified facts. Include dates, relevant context, and what is still unknown. Do not infer facts from search popularity.]",
   "Recent reporting to consult",
   refs||"[Add credible, independent reporting and primary sources.]",
   "Curio editorial checks",
   "- Verify the key claims against primary or multiple reliable sources.",
   "- Distinguish confirmed facts from allegations, speculation and opinion.",
   "- Add local relevance where appropriate.",
   "- Link to original reporting; do not copy publisher articles.",
   "- Update or withdraw the piece if important facts change."
  ].join("\\n\\n");
  const saved=await sql`insert into curio_stories(slug,title,subtitle,excerpt,body,category,author_name,reading_minutes,status,featured,created_by) values(${slug},${title},${"Trending topic · "+t.region},${"An editorial draft based on a topic currently attracting search interest in "+t.region+". Complete the fact-check and original explanation before publishing."},${body},'Trending Now','Curio Editorial',4,'draft',false,${user.id}::uuid) on conflict(slug) do nothing returning id,slug,title,status`;
  if(!saved.length)return NextResponse.json({error:"A draft for this topic may already exist."},{status:409});
  return NextResponse.json({ok:true,draft:saved[0]});
 }
 if(action==="review"){
  const id=String(b.id||"");const status=b.status==="published"?"published":b.status==="rejected"?"rejected":"";
  if(!id||!status)return NextResponse.json({error:"Choose a topic and a valid review action."},{status:400});
  const rows=await sql`update curio_trend_topics set status=${status},updated_at=now() where id=${id}::uuid returning id,title,status`;
  if(!rows.length)return NextResponse.json({error:"Topic not found."},{status:404});
  return NextResponse.json({ok:true,topic:rows[0]});
 }
 return NextResponse.json({error:"Unknown action."},{status:400});
}
