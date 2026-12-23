"use client";
import {useEffect,useState} from "react";
const spaces=[
 {combined:true,symbol:"✦",title:"Discover & Reads",copy:"Fresh discoveries, stories and ideas to explore."},
 {href:"/expeditions",symbol:"⌁",title:"Expeditions",copy:"Questions worth following."},
 {href:"/playground",symbol:"◉",title:"Playground",copy:"Little games for curious minds."},
 {href:"/community",symbol:"✳",title:"Community",copy:"Meet people who wonder, too."}
];
export default function GalaxyHome(){
 const [isAdmin,setIsAdmin]=useState(false);
 useEffect(()=>{let live=true;fetch("/api/studio",{cache:"no-store"}).then(r=>{if(live)setIsAdmin(r.ok)}).catch(()=>{if(live)setIsAdmin(false)});return()=>{live=false}},[]);
 return <main className="welcome-home"><div className="welcome-stars" aria-hidden="true"/><header className="welcome-nav"><a className="welcome-brand" href="/">✳ curio<span>.</span></a><span className="welcome-tagline">STAY CURIOUS. KEEP DISCOVERING.</span><div className="welcome-nav-actions">{isAdmin&&<a className="welcome-account" href="/studio">Story Studio ↗</a>}<a className="welcome-account" href="/auth/sign-in">Sign in ↗</a></div></header>
 <section className="welcome-main"><div className="welcome-orbit" aria-hidden="true"><span>✦</span></div><div className="welcome-kicker">A LITTLE UNIVERSE OF ITS OWN</div><h1>Welcome to <em>Curio.</em></h1><p className="welcome-intro">A place to read, explore, play and share ideas.<br/>Follow whatever makes you curious.</p>
 <div className="welcome-spaces">{spaces.map(s=>s.combined?<article className="welcome-space welcome-space-combo" key="discover-reads"><span className="welcome-space-symbol">{s.symbol}</span><span className="welcome-space-name">{s.title}</span><span className="welcome-space-copy">{s.copy}</span><div className="welcome-combo-links"><a href="/discover">Discover <span>↗</span></a><span className="welcome-combo-divider">·</span><a href="/reads">Reads <span>↗</span></a></div></article>:<a href={s.href} className="welcome-space" key={s.href}><span className="welcome-space-symbol">{s.symbol}</span><span className="welcome-space-name">{s.title}</span><span className="welcome-space-copy">{s.copy}</span><span className="welcome-space-arrow">↗</span></a>)}</div>
 <p className="welcome-signup">New around here? <a href="/auth/sign-in?mode=signup">Create your free account</a></p>
 </section><footer className="welcome-footer"><span>curio.</span> Made for minds that keep wondering ✦</footer></main>
}
