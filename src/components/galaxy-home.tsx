"use client";
import {useEffect,useState} from "react";
type Story={slug:string;title:string;category:string;excerpt?:string;author_name?:string;reading_minutes?:number;featured?:boolean};
export default function GalaxyHome(){
 const [initial,setInitial]=useState("M");const [authenticated,setAuthenticated]=useState<boolean|null>(null);
 const [stories,setStories]=useState<Story[]>([]);
 useEffect(()=>{let live=true;fetch("/api/profile",{cache:"no-store"}).then(r=>{if(!r.ok){if(live)setAuthenticated(false);return null;}return r.json()}).then(d=>{if(live&&d){const name=String(d.user?.name||d.profile?.username||"Meekun").trim();setInitial(name.charAt(0).toUpperCase()||"M");setAuthenticated(true)}}).catch(()=>{if(live)setAuthenticated(false)});fetch("/api/stories",{cache:"no-store"}).then(r=>r.json()).then(d=>{if(live)setStories(d.stories||[])}).catch(()=>{});return()=>{live=false}},[]);
 const featured=stories.find(x=>x.featured)||stories[0];
 const picks=stories.filter(x=>x.slug!==featured?.slug).slice(0,3);
 if(authenticated===null)return <main className="curio-welcome-loading" aria-label="Loading Curio"/>;
 if(!authenticated)return <main className="curio-welcome-screen"><div className="curio-welcome-stars" aria-hidden="true">✦　·　✧　　✦</div><img src="/curio-logo.svg" alt="Curio — Read. Wonder. Discover."/><div className="curio-welcome-illustration" aria-hidden="true"><span className="welcome-lamp">◒</span><span className="welcome-planet">🪐</span><span className="welcome-moon">☾</span><span className="welcome-open-book">▱</span><span className="welcome-books">▤</span><span className="welcome-telescope">⌕</span></div><h1>Welcome to Curio</h1><p>A universe for curious readers</p><a className="curio-welcome-signup" href="/auth/sign-up">Sign up free</a><a className="curio-welcome-login" href="/auth/sign-in">Log in</a><small>By signing up, you agree to Curio’s Terms of Use and Privacy Policy.</small></main>;
 return <main className="curio-home">
  <header className="curio-home-header"><a href="/" className="curio-logo-lockup"><img src="/curio-logo.svg" alt="Curio — Read. Wonder. Discover."/></a><div className="curio-home-actions"><a href="/reads" aria-label="Search reads" className="curio-search-button">⌕</a><a href="/profile" className="curio-avatar" aria-label="Your profile">{initial}</a></div></header>
  <div className="curio-home-content">
   <section className="curio-trending-feature"><div className="curio-trending-pill">↗ &nbsp; Trending now</div><div className="curio-feature-planet" aria-hidden="true">🪐</div><h1>{featured?.title||"The Day the Internet Went Quiet"}</h1><div className="curio-feature-foot"><span className="curio-reader-stack"><i>F</i><i>A</i><i>M</i></span><span>Curio Reads</span><a href="/reads">Read now</a></div></section>
   <section className="curio-home-section"><div className="curio-section-heading"><h2>Continue reading</h2></div><a className="curio-continue-card" href="/expeditions"><span className="curio-book-tile">▤</span><span><strong>The Box That Wasn’t There</strong><small>Chapter 2 of 4</small></span><span className="curio-continue-arrow">↗</span></a></section>
   <section className="curio-home-section"><div className="curio-section-heading"><h2>Reads for today</h2><a href="/reads">See all</a></div><div className="curio-today-grid">{(picks.length?picks:[{slug:"",title:"Why We Forget Dreams",category:"Science"},{slug:"",title:"The Last Lighthouse",category:"Fiction"},{slug:"",title:"Maps That Lied",category:"History"}] as Story[]).map((s,i)=><a href="/reads" className={"curio-today-card tone-"+i} key={s.slug||s.title}><span className="curio-today-art">{["🪐","☾","✦"][i]}</span><strong>{s.title}</strong><small>{s.category}</small></a>)}</div></section>
   <section className="curio-home-tiles"><a href="/discover"><span>◎</span><strong>Discover</strong><small>Expeditions and mysteries</small></a><a href="/community"><span>♧</span><strong>Community</strong><small>Thoughts from curious people</small></a></section>

  </div>
 </main>;
}
