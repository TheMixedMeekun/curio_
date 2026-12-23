"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";

export default function Profile() {
  const [u, setU] = useState<any>(null);
  useEffect(() => {
    authClient.getSession({ query: {} })
      .then((r: any) => setU(r.data?.user || null))
      .catch(() => {});
  }, []);
  return (
    <main className="universe-page">
      <section className="universe-hero">
        <p className="eyebrow">YOUR CONSTELLATION</p>
        <h1>{u ? u.name : "Your Curio profile"}<br /><em>is taking shape.</em></h1>
        <p>{u ? u.email : "Sign in to see your profile, activity, followers and Curiosity Points."}</p>
        <Link className="primary-link" href={u ? "/community" : "/auth/sign-in"}>
          {u ? "Visit the Commons" : "Sign in or create an account"} ↗
        </Link>
      </section>
    </main>
  );
}