import {NextResponse} from "next/server";
import {sql} from "@/lib/db";
export async function GET(req:Request){
 const url=new URL(req.url),category=url.searchParams.get("category");
 const rows=category&&category!=="All"
 ?await sql`select id,title,excerpt,category,source_name,source_url,canonical_url,published_at from curio_discover_items where status='published' and category=${category} order by coalesce(published_at,created_at) desc limit 60`
 :await sql`select id,title,excerpt,category,source_name,source_url,canonical_url,published_at from curio_discover_items where status='published' order by coalesce(published_at,created_at) desc limit 60`;
 return NextResponse.json({items:rows});
}
