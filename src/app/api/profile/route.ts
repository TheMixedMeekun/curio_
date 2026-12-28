import {headers} from "next/headers";
import {NextResponse} from "next/server";
import {auth} from "@/lib/auth-server";
import {sql} from "@/lib/db";
async function currentUser(){const {data}=await auth.getSession({query:{},fetchOptions:{headers:await headers()}});return data?.user||null;}
export async function GET(){
 const user=await currentUser();if(!user)return NextResponse.json({error:"Sign in to view your profile."},{status:401});
 const username=String(user.name||user.email?.split("@")[0]||"Curious mind").slice(0,32);
 await sql`insert into profiles(user_id,username) values(${user.id}::uuid,${username}) on conflict(user_id) do nothing`;
 const [profile,posts,saved,followers,following,stats]=await Promise.all([
  sql`select user_id,username,bio,avatar_url,created_at from profiles where user_id=${user.id}::uuid limit 1`,
  sql`select id,body,post_type,created_at from community_posts where author_id=${user.id}::uuid order by created_at desc limit 50`,
  sql`select sr.read_slug,sr.saved_at,cs.title,cs.excerpt from saved_reads sr left join curio_stories cs on cs.slug=sr.read_slug where sr.user_id=${user.id}::uuid order by sr.saved_at desc limit 100`,
  sql`select p.user_id,p.username from user_follows f left join profiles p on p.user_id=f.follower_id where f.following_id=${user.id}::uuid order by f.created_at desc limit 100`,
  sql`select p.user_id,p.username from user_follows f left join profiles p on p.user_id=f.following_id where f.follower_id=${user.id}::uuid order by f.created_at desc limit 100`,
  sql`select (select count(*)::int from community_posts where author_id=${user.id}::uuid) posts,(select count(*)::int from saved_reads where user_id=${user.id}::uuid) saved,(select count(*)::int from user_follows where following_id=${user.id}::uuid) followers,(select count(*)::int from user_follows where follower_id=${user.id}::uuid) following`
 ]);
 return NextResponse.json({user:{id:user.id,name:user.name,email:user.email},profile:profile[0]||{username},posts,saved,followers,following,stats:stats[0]});
}
export async function PATCH(req:Request){
 const user=await currentUser();if(!user)return NextResponse.json({error:"Sign in to edit your profile."},{status:401});
 const b=await req.json();const username=String(b.username||"").trim().replace(/[^a-zA-Z0-9_.-]/g,"").slice(0,32);const bio=String(b.bio||"").trim().slice(0,180);
 if(username.length<3)return NextResponse.json({error:"Username must be at least 3 characters."},{status:400});
 const taken=await sql`select user_id from profiles where lower(username)=lower(${username}) and user_id<> ${user.id}::uuid limit 1`;
 if(taken.length)return NextResponse.json({error:"That username is already taken."},{status:409});
 const rows=await sql`insert into profiles(user_id,username,bio) values(${user.id}::uuid,${username},${bio}) on conflict(user_id) do update set username=excluded.username,bio=excluded.bio,updated_at=now() returning user_id,username,bio,avatar_url`;
 return NextResponse.json({ok:true,profile:rows[0]});
}
