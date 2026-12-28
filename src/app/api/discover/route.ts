import {NextResponse} from "next/server";
import {sql} from "@/lib/db";
export async function GET(req:Request){
 const url=new URL(req.url),category=url.searchParams.get("category");
 const rows=category&&category!=="All"
 ?await sql`select i.id,i.title,i.excerpt,i.category,i.source_name,i.source_url,i.canonical_url,i.published_at from curio_discover_items i join curio_discover_sources s on s.id=i.source_id where i.status='published' and s.permission_status='approved' and s.active=true and i.category=${category} order by coalesce(i.published_at,i.created_at) desc limit 60`
 :await sql`select i.id,i.title,i.excerpt,i.category,i.source_name,i.source_url,i.canonical_url,i.published_at from curio_discover_items i join curio_discover_sources s on s.id=i.source_id where i.status='published' and s.permission_status='approved' and s.active=true order by coalesce(i.published_at,i.created_at) desc limit 60`;
 return NextResponse.json({items:rows});
}
