"use client";
import {usePathname} from "next/navigation";
const items=[
 {href:"/",label:"Home",icon:"⌂",key:"home"},
 {href:"/reads",label:"Reads",icon:"▤",key:"reads"},
 {href:"/discover",label:"Discover",icon:"◎",key:"discover"},
 {href:"/community",label:"Community",icon:"♧",key:"community"}
];
export default function SiteNavigation(){
 const path=usePathname();
 if(path.startsWith("/auth")||path.startsWith("/studio")||path==="/create")return null;
 const active=path==="/"?"home":path.startsWith("/reads")?"reads":path.startsWith("/community")?"community":"discover";
 return <nav className="curio-bottom-nav" aria-label="Main navigation">
  <a href="/" className={active==="home"?"is-active":""}><span>⌂</span><small>Home</small></a>
  <a href="/reads" className={active==="reads"?"is-active":""}><span>▤</span><small>Reads</small></a>
  <a href="/create" className="curio-create-nav" aria-label="Create a post"><span>＋</span></a>
  <a href="/discover" className={active==="discover"?"is-active":""}><span>◎</span><small>Discover</small></a>
  <a href="/community" className={active==="community"?"is-active":""}><span>♧</span><small>Community</small></a>
 </nav>;
}
