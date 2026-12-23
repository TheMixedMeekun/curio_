"use client";
import {usePathname} from "next/navigation";
export default function SiteNavigation(){
 const path=usePathname();if(path==="/"||path.startsWith("/auth"))return null;
 return <header className="curio-global-nav"><a className="curio-brand" href="/">✦ CURIO</a><nav aria-label="Main navigation"><a href="/">Discover</a><a href="/expeditions">Expeditions</a><a href="/reads">Reads</a><a href="/playground">Playground</a><a href="/community">Community</a></nav><details className="curio-mobile-menu"><summary>☰ <span>Menu</span></summary><nav><a href="/">Discover</a><a href="/expeditions">Expeditions</a><a href="/reads">Reads</a><a href="/playground">Playground</a><a href="/community">Community</a></nav></details><a className="curio-signin" href="/auth/sign-up">Join Curio ↗</a></header>
}
