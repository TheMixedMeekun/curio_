import {headers} from "next/headers";import {NextResponse} from "next/server";
import {auth} from "@/lib/auth-server";
import {sql} from "@/lib/db";

export async function GET() {
  const rows = await sql`select p.id,p.body,p.created_at,coalesce(pr.username,'Curious mind') as username,
    (select count(*)::int from community_reactions r where r.post_id=p.id) as reactions
    from community_posts p left join profiles pr on pr.user_id=p.author_id
    order by p.created_at desc limit 50`;
  return NextResponse.json({posts:rows});
}
export async function POST(req:Request) {
  const {data} = await auth.getSession({query:{},fetchOptions:{headers:await headers()}});
  const user = data?.user;
  if (!user) return NextResponse.json({error:"Sign in to share a post."},{status:401});
  const b = await req.json();
  const body = String(b.body ?? "").trim();
  if (body.length < 2 || body.length > 2000) return NextResponse.json({error:"Posts must be between 2 and 2,000 characters."},{status:400});
  const username = String(user.name || user.email?.split("@")[0] || "Curious mind").slice(0,32);
  await sql`insert into profiles(user_id,username) values(${user.id}::uuid,${username}) on conflict(user_id) do nothing`;
  const rows = await sql`insert into community_posts(author_id,body) values(${user.id}::uuid,${body}) returning id`;
  return NextResponse.json({ok:true,id:rows[0]?.id});
}
