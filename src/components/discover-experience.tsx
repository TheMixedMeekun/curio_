"use client";
import {useEffect,useMemo,useState} from "react";
type Story={slug:string;title:string;category:string;excerpt?:string};
export default function DiscoverExperience(){
 const [query,setQuery]=useState("");const [stories,setStories]=useState<Story[]>([]);const [initial,setInitial]=useState("A");
 useEffect(()=>{fetch("/api/profile",{cache:"no-store"}).then(r=>r.ok?r.json():null).then(d=>{if(d?.user?.name)setInitial(String(d.user.name).trim().charAt(0).toUpperCase())}).catch(()=>{});fetch("/api/stories",{cache:"no-store"}).then(r=>r.json()).then(d=>setStories(d.stories||[])).catch(()=>{})},[]);
 const matches=useMemo(()=>stories.filter(s=>(s.title+" "+s.category+" "+(s.excerpt||"")).toLowerCase().includes(query.toLowerCase())).slice(0,5),[stories,query]);
 const topics=[{title:"Why do we dream?",category:"Science & Discovery",tone:"violet"},{title:"Stories history almost forgot",category:"History & True Stories",tone:"gold"},{title:"What steals our attention?",category:"Psychology & The Mind",tone:"pink"}];
 return <main className="curio-discover-page"><header className="curio-screen-heading"><h1>Discover</h1><a href="/profile" className="curio-avatar">{initial}</a></header>
  <label className="curio-discover-search"><span>⌕</span><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search stories, ideas and mysteries"/></label>
  {query&&<div className="curio-search-results">{matches.length?matches.map(s=><a href="/reads" key={s.slug}><strong>{s.title}</strong><small>{s.category}</small></a>):<p>No matching Reads yet. Try another search.</p>}</div>}
  <a className="curio-expedition-feature" href="/expeditions"><small>EXPEDITION · 4 CHAPTERS</small><strong>The Box That Wasn’t There</strong><span>Follow the clues and solve the mystery.</span><b>Start exploring ↗</b></a>
  <section className="curio-discover-topics"><h2>Things to discover</h2>{topics.map((t,i)=><a href="/reads" className={"curio-topic-card topic-"+t.tone} key={t.title}><span>{["✦","✦","✦"][i]}</span><div><strong>{t.title}</strong><small>{t.category}</small></div><b>↗</b></a>)}</section>
 </main>
}
