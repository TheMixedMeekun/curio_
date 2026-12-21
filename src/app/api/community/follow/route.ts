import { headers } from "next/headers";
import { NextResponse } from "next/server";
import { auth } from "@/lib/auth-server";
import { sql } from "@/lib/db";

export async function POST(req: Request) {
  const { data } = await auth.getSession({
    query: {},
    fetchOptions: { headers: await headers() }
  });
  const user = data?.user;
  if (!user) {
    return NextResponse.json({ error: "Sign in to follow." }, { status: 401 });
  }

  try {
    const { user_id } = await req.json();
    if (!user_id || user_id === user.id) {
      return NextResponse.json({ error: "Choose another profile." }, { status: 400 });
    }

    const existing = await sql`select 1 from user_follows
      where follower_id = ${user.id}::uuid and following_id = ${user_id}::uuid`;

    if (existing.length) {
      await sql`delete from user_follows
        where follower_id = ${user.id}::uuid and following_id = ${user_id}::uuid`;
      return NextResponse.json({ following: false });
    }

    await sql`insert into user_follows(follower_id, following_id)
      values (${user.id}::uuid, ${user_id}::uuid)`;
    await sql`insert into notifications(recipient_id, actor_id, kind, message)
      values (${user_id}::uuid, ${user.id}::uuid, 'follow', 'Someone started following you on Curio')`;

    return NextResponse.json({ following: true });
  } catch {
    return NextResponse.json({ error: "Could not update follow status." }, { status: 500 });
  }
}
