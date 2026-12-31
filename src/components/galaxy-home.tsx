"use client";
import {useEffect,useMemo,useState} from "react";
type Story={slug:string;title:string;category:string;excerpt?:string;author_name?:string;reading_minutes?:number;featured?:boolean};
const quotes=[
 {quote:"Somewhere, something incredible is waiting to be known.",by:"Carl Sagan"},
 {quote:"The important thing is not to stop questioning.",by:"Albert Einstein"},
 {quote:"Wonder is the beginning of wisdom.",by:"Socrates"},
 {quote:"I have no special talent. I am only passionately curious.",by:"Albert Einstein"},
 {quote:"The universe is full of magical things patiently waiting for our wits to grow sharper.",by:"Eden Phillpotts"}
];
function CoverArt({variant=0}:{variant?:number}){
 const scenes=[
  <><path d="M0 190 Q65 135 120 185 T240 174 V300 H0Z" fill="#42306e"/><path d="M0 225 Q70 180 130 220 T240 210 V300 H0Z" fill="#241c4b"/><circle cx="174" cy="72" r="32" fill="#f6c86d"/><path d="M65 190 Q90 130 112 190Z" fill="#e9a5c9"/><path d="M80 190 L105 145 L130 190Z" fill="#8d6be9"/><path d="M34 78l5 12 12 5-12 5-5 12-5-12-12-5 12-5Z" fill="#f4c86b"/></>,
  <><circle cx="170" cy="90" r="44" fill="#e9a7c8"/><path d="M0 210 Q45 160 85 205 T165 198 T240 205 V300 H0Z" fill="#34265c"/><path d="M0 246 Q55 210 110 246 T240 240 V300 H0Z" fill="#17142f"/><path d="M95 188 Q115 120 138 188Z" fill="#f0c66c"/><path d="M36 62l4 10 10 4-10 4-4 10-4-10-10-4 10-4Z" fill="#fff0bc"/></>,
  <><path d="M0 220 Q40 170 88 218 T180 215 T240 212 V300 H0Z" fill="#2e275a"/><path d="M0 248 Q70 215 120 250 T240 245 V300 H0Z" fill="#15132f"/><path d="M60 205 V125 Q60 110 76 110 H164 Q180 110 180 125 V205" fill="#e6a4c7"/><path d="M76 205 V133 H164 V205Z" fill="#7050d7"/><path d="M92 158 H148 M120 133 V205" stroke="#f7d68d" strokeWidth="5"/><circle cx="120" cy="80" r="27" fill="#f5c76c"/></>,
  <><path d="M0 214 Q45 160 95 210 T190 205 T240 205 V300 H0Z" fill="#4b326f"/><path d="M0 245 Q55 205 120 245 T240 238 V300 H0Z" fill="#19152f"/><path d="M70 195 L118 105 L165 195Z" fill="#8a69df"/><path d="M118 105 V195" stroke="#f3c66e" strokeWidth="4"/><circle cx="118" cy="82" r="22" fill="#f3c66e"/></>
 ];
 return <svg viewBox="0 0 240 300" aria-hidden="true" className="curio-cover-illustration"><rect width="240" height="300" fill={["#392765","#58336d","#283c69","#51326a"][variant%4]}/><g opacity=".25" fill="#fff"><circle cx="20" cy="32" r="1.5"/><circle cx="205" cy="38" r="1"/><circle cx="218" cy="124" r="1.5"/><circle cx="30" cy="145" r="1"/></g>{scenes[variant%4]}</svg>;
}
function BookCover({story,index}:{story:Story;index:number}){
 return <div className={"curio-book-cover curio-book-cover-"+index}><CoverArt variant={index}/><div className="curio-cover-type"><small>CURIO</small><strong>{story.title}</strong></div></div>;
}
export default function GalaxyHome(){
 const [initial,setInitial]=useState("A"),[authenticated,setAuthenticated]=useState<boolean|null>(null),[stories,setStories]=useState<Story[]>([]),[streak,setStreak]=useState(0),[today,setToday]=useState("");
 useEffect(()=>{let live=true;fetch("/api/profile",{cache:"no-store"}).then(r=>r.ok?r.json():null).then(d=>{if(live){if(d){const name=String(d.user?.name||d.profile?.username||"Ayomikun").trim();setInitial(name.charAt(0).toUpperCase()||"A");setAuthenticated(true)}else setAuthenticated(false)}}).catch(()=>{if(live)setAuthenticated(false)});fetch("/api/stories",{cache:"no-store"}).then(r=>r.json()).then(d=>{if(live)setStories(d.stories||[])}).catch(()=>{});return()=>{live=false}},[]);
 useEffect(()=>{const now=new Date();const day=now.toLocaleDateString("en-CA");setToday(day);try{const last=localStorage.getItem("curio-home-active-day");let count=Number(localStorage.getItem("curio-home-active-streak")||0);if(last!==day){const previous=new Date(now);previous.setDate(previous.getDate()-1);count=last===previous.toLocaleDateString("en-CA")?count+1:1;localStorage.setItem("curio-home-active-day",day);localStorage.setItem("curio-home-active-streak",String(count));}setStreak(count)}catch{setStreak(0)}},[]);
 const featured=stories.find(x=>x.featured)||stories.find(x=>x.title.toLowerCase()==="the beginning")||stories[0];
 const picks=stories.filter(x=>x.slug!==featured?.slug).slice(0,4);
 const fallback:Story[]=[{slug:"",title:"The Cookbook Behind I Love Lucy",category:"History & Culture"},{slug:"",title:"The Welsh Horse That Visits at Christmas",category:"Culture & Folklore"},{slug:"",title:"The Blue Cover That Mattered to James Joyce",category:"Books & Culture"},{slug:"",title:"The Day the Internet Went Quiet",category:"Science & Discovery"}];
 const displayPicks=picks.length?picks:fallback;
 const quote=useMemo(()=>quotes[today?Math.floor(new Date(today+"T00:00:00").getTime()/86400000)%quotes.length:0],[today]);
 if(authenticated===null)return <main className="curio-welcome-loading"/>;
 if(!authenticated)return <main className="curio-welcome-screen"><img src="/curio-logo.svg" alt="Curio"/><img className="curio-welcome-art" src="/curio-welcome-art.svg" alt=""/><h1>Welcome to Curio</h1><p>A universe for curious readers</p><a className="curio-welcome-signup" href="/auth/sign-up">Sign up free</a><a className="curio-welcome-login" href="/auth/sign-in">Log in</a><small>By signing up, you agree to Curio’s Terms of Use and Privacy Policy.</small></main>;
 const href=(s:Story)=>s.slug?"/reads?story="+encodeURIComponent(s.slug):"/reads";
 return <main className="curio-home">
  <header className="curio-home-header"><a href="/" className="curio-logo-lockup"><img src="/curio-logo.svg" alt="Curio"/></a><div className="curio-home-actions"><a href="/reads#read-search" aria-label="Search reads" className="curio-search-button">⌕</a><a href="/profile" className="curio-avatar" aria-label="Your profile">{initial}</a></div></header>
  <div className="curio-home-content">
   <section className="curio-home-quote"><h2>“{quote.quote}”</h2><span>Today’s quote · {quote.by}</span></section>
   <section className="curio-featured-read"><BookCover story={featured||{slug:"",title:"The Beginning",category:"Curio Originals"}} index={0}/><div className="curio-featured-copy"><span className="curio-featured-eyebrow">↗ TRENDING NOW</span><h1>{featured?.title||"The Beginning"}</h1><p>Short read · Curio Reads</p><a className="curio-featured-cta" href={href(featured||{slug:"",title:"The Beginning",category:"Curio Original"})}>Read now</a></div></section>
   <section className="curio-home-continue"><div><h2>Continue reading</h2><a href="/expeditions" className="curio-continue-card"><span className="curio-continue-icon">▣</span><span><strong>The Box That Wasn’t There</strong><small>Continue your expedition ↗</small></span><span className="curio-continue-progress"><i/></span></a></div></section>
   <section className="curio-home-section curio-home-reads"><div className="curio-section-heading"><h2>Reads for today</h2><a href="/reads">Read more</a></div><div className="curio-home-read-grid">{displayPicks.map((s,i)=><a className={"curio-home-read-card curio-home-read-card-"+i} href={href(s)} key={s.slug||s.title}><BookCover story={s} index={i+1}/><div><strong>{s.title}</strong><span>Short read</span></div></a>)}</div></section>
   <section className="curio-home-streak"><div className="curio-streak-count"><strong>{streak}</strong><span>day streak</span></div><div className="curio-streak-copy"><div className="curio-streak-days">{["M","T","W","T","F","S","S"].map((d,i)=><span key={i} className={i===(new Date().getDay()+6)%7?"active":""}>{d}</span>)}</div></div></section>
  </div>
 </main>;
}
