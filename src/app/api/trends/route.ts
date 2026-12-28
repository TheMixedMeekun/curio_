import {NextResponse} from "next/server";
import {sql} from "@/lib/db";
export const dynamic="force-dynamic";
export async function GET(){
 const rows=await sql`select id,title,region,approx_traffic,trend_started_at,related_articles from curio_trend_topics where status='published' order by trend_started_at desc nulls last,updated_at desc limit 80`;
 return NextResponse.json({topics:rows});
}
