"use client";
import {useEffect,useState} from "react";
import {usePathname} from "next/navigation";
export default function SiteNavigation(){
 const path=usePathname();const [isAdmin,setIsAdmin]=useState(false);
 useEffect(()=>{let live=true;fetch("/api/studio",{cache:"no-store"}).then(r=>{if(live)setIsAdmin(r.ok)}).catch(()=>{if(live)setIsAdmin(false)});return()=>{live=false}},[]);
 if(path==="/"||path==="/auth"||path.startsWith("/auth"))return null;
 return <header className="curio-global-nav"><a className="curio-brand" href="/">✦ CURIO</a><details className="curio-mobile-menu"><summary>☰ <span>Menu</span></summary><nav><a href="/">Home</a><a href="/explore">Discover & Reads</a><a href="/expeditions">Expeditions</a><a href="/playground">Playground</a><a href="/community">Community</a><a href="/profile">My Profile</a>{isAdmin&&<a href="/studio">Curio Studio</a>}</nav></details><a className="curio-signin" href="/profile">My Profile ↗</a></header>
}
