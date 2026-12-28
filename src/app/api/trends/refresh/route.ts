import {NextResponse} from "next/server";
import {headers} from "next/headers";
import {auth} from "@/lib/auth-server";
import {sql} from "@/lib/db";
export const runtime="nodejs";
export const dynamic="force-dynamic";
function decode(v:string){return v.replace(/<!\\[CDATA\\[([\\s\\S]*?)\\]\\]>/g,"$1").replace(/&amp;/g,"&").replace(/&quot;/g,'"').replace(/&#39;|&apos;/g,"'").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&#(\\d+);/g,(_,n)=>String.fromCodePoint(Number(n))).trim();}
function tag(xml:string,name:string){const safe=name.replace(/[.*+?^${}()|[\\]\\\\]/g,"\\\\$&");const m=xml.match(new RegExp("<"+safe+"(?:\\\\s[^>]*)?>([\\\\s\\\\S]*?)</"+safe+">","i"));return m?decode(m[1]):"";}
function blocks(xml:string,name:string){const safe=name.replace(/[.*+?^${}()|[\\]\\\\]/g,"\\\\$&");return [...xml.matchAll(new RegExp("<"+safe+"(?:\\\\s[^>]*)?>([\\\\s\\\\S]*?)</"+safe+">","gi"))].map(m=>m[1]);}
async function isAdmin(){const {data}=await auth.getSession({query:{},fetchOptions:{headers:await headers()}});const u=data?.user;if(!u)return false;const rows=await sql`select role from neon_auth."user" where id=${u.id}::uuid limit 1`;return rows[0]?.role==="admin";}
async function refresh(req:Request){
 const allowed=!!process.env.CRON_SECRET&&req.headers.get("authorization")==="Bearer "+process.env.CRON_SECRET;
 if(!allowed&&!await isAdmin())return NextResponse.json({error:"Administrator access required."},{status:403});
 const regions=[{code:"NG",label:"Nigeria"},{code:"US",label:"United States"},{code:"GB",label:"United Kingdom"},{code:"IN",label:"India"}];
 const summary:{region:string;fetched:number;added:number;errors:string[]}[]=[];
 for(const region of regions){
  const result={region:region.label,fetched:0,added:0,errors:[] as string[]};
  try{
   const url="https://trends.google.com/trending/rss?geo="+region.code;
   const response=await fetch(url,{headers:{"User-Agent":"CurioTrendDesk/1.0","Accept":"application/rss+xml, application/xml, text/xml"},signal:AbortSignal.timeout(12000),cache:"no-store"});
   if(!response.ok)throw new Error("Google Trends returned HTTP "+response.status);
   const xml=await response.text();
   const items=blocks(xml,"item").slice(0,30);result.fetched=items.length;
   for(const item of items){
    const title=tag(item,"title").slice(0,220);if(!title)continue;
    const traffic=tag(item,"ht:approx_traffic").slice(0,40);
    const rawDate=tag(item,"pubDate");const parsed=rawDate?new Date(rawDate):null;const started=parsed&&!Number.isNaN(parsed.getTime())?parsed.toISOString():null;
    const related=blocks(item,"ht:news_item").slice(0,5).map(n=>({title:tag(n,"ht:news_item_title").slice(0,240),url:tag(n,"ht:news_item_url").slice(0,1000),publisher:tag(n,"ht:news_item_source").slice(0,120)})).filter(n=>n.title&&/^https:\\/\\//i.test(n.url));
    const normalized=title.toLowerCase().replace(/[^a-z0-9]+/g," ").trim();
    const key=region.code+":"+normalized;
    const rows=await sql`insert into curio_trend_topics(trend_key,title,region,approx_traffic,trend_started_at,related_articles,status) values(${key},${title},${region.label},${traffic},${started},${JSON.stringify(related)}::jsonb,'review') on conflict(trend_key) do update set approx_traffic=excluded.approx_traffic,trend_started_at=excluded.trend_started_at,related_articles=excluded.related_articles,updated_at=now() where curio_trend_topics.status<>'rejected' returning id`;
    if(rows.length)result.added++;
   }
  }catch(e){result.errors.push(e instanceof Error?e.message:"Trend refresh failed");}
  summary.push(result);
 }
 return NextResponse.json({ok:true,summary});
}
export async function POST(req:Request){return refresh(req);}
export async function GET(req:Request){return refresh(req);}
