import {headers} from "next/headers";import {NextResponse} from "next/server";import {auth} from "@/lib/auth-server";import {sql} from "@/lib/db";
const games=["curio-word-vault","curio-memory-orbit","curio-pattern-lab","curio-map-detective","curio-codebreaker","curio-science-lab","curio-word-web","curio-pattern-spotter","curio-expedition-casefile"];
export async function POST(req:Request){
 const {data}=await auth.getSession({query:{},fetchOptions:{headers:await headers()}});const user=data?.user;if(!user)return NextResponse.json({error:"Sign in to save your score."},{status:401});
 const b=await req.json();const game=String(b.game_slug||"");const round=Number(b.result?.round);
 if(!games.includes(game)||!Number.isInteger(round)||round<0||round>4)return NextResponse.json({error:"That game round is not valid."},{status:400});
 const duration=Math.max(0,Math.min(7200,Number(b.duration_seconds)||0));const result=JSON.stringify({round});
 const rows=await sql`with lock as (select pg_advisory_xact_lock(hashtext(${user.id}),hashtext(${game+":"+round}))),
 existing as (select s.id from playground_sessions s cross join lock where s.user_id=${user.id}::uuid and s.game_slug=${game} and s.result->>'round'=${String(round)}),
 inserted as (insert into playground_sessions(user_id,game_slug,score,duration_seconds,result) select ${user.id}::uuid,${game},100,${duration},${result}::jsonb from lock where not exists(select 1 from existing) returning id),
 points as (insert into user_points(user_id,total_points,level) select ${user.id}::uuid,10,1 from inserted on conflict(user_id) do update set total_points=user_points.total_points+10,level=greatest(1,1+floor((user_points.total_points+10)/250)::int),updated_at=now() returning total_points)
 select (select count(*)::int from inserted) awarded,(select total_points from points) total_points`;
 const awarded=Number(rows[0]?.awarded)===1;return NextResponse.json({ok:true,points:awarded?10:0,total_points:rows[0]?.total_points??null,alreadyCompleted:!awarded});
}