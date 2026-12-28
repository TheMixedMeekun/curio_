"use client";
import {useEffect,useState} from "react";
const spaces=[
 {combined:true,symbol:"✦",title:"Reads",copy:"Stories, discoveries and ideas worth exploring."},
 {href:"/expeditions",symbol:"⌁",title:"Expeditions",copy:"Questions worth following."},
 {href:"/playground",symbol:"◉",title:"Playground",copy:"Little games for curious minds."},
 {href:"/community",symbol:"✳",title:"Community",copy:"Meet people who wonder, too."}
];
export default function GalaxyHome(){
 const [isAdmin,setIsAdmin]=useState(false);
 const [initial,setInitial]=useState("A");
 useEffect(()=>{let live=true;fetch("/api/profile",{cache:"no-store"}).then(r=>r.ok?r.json():null).then(d=>{if(live&&d){const name=String(d.user?.name||d.profile?.username||"Ayomikun").trim();setInitial(name.charAt(0).toUpperCase()||"A");}}).catch(()=>{});return()=>{live=false}},[]);
 useEffect(()=>{let live=true;fetch("/api/studio",{cache:"no-store"}).then(r=>{if(live)setIsAdmin(r.ok)}).catch(()=>{if(live)setIsAdmin(false)});return()=>{live=false}},[]);
 return <main className="welcome-home"><div className="welcome-stars" aria-hidden="true"/><header className="welcome-nav"><a className="welcome-brand" href="/">✳ curio<span>.</span></a><span className="welcome-tagline">STAY CURIOUS. KEEP DISCOVERING.</span><div className="welcome-nav-actions">{isAdmin&&<a className="welcome-account" href="/studio">Story Studio ↗</a>}<a className="welcome-profile" href="/profile" aria-label="Open your Curio profile" title="My profile">{initial}</a></div></header>
 <section className="welcome-main"><div className="welcome-orbit" aria-hidden="true"><span>✦</span></div><div className="welcome-kicker">A LITTLE UNIVERSE OF ITS OWN</div><h1>Welcome to <em>Curio.</em></h1><p className="welcome-intro">A place to read, explore, play and share ideas.<br/>Follow whatever makes you curious.</p>
 <div className="welcome-spaces">{spaces.map(s=><a href={s.combined?"/reads":s.href} className="welcome-space" key={s.combined?"discover-reads":s.href}><span className="welcome-space-symbol">{s.symbol}</span><span className="welcome-space-name">{s.title}</span><span className="welcome-space-copy">{s.copy}</span><span className="welcome-space-arrow">↗</span></a>)}</div>
 <p className="welcome-signup">New around here? <a href="/auth/sign-in?mode=signup">Create your free account</a></p>
 </section><footer className="welcome-footer"><span>curio.</span> Made for minds that keep wondering ✦</footer></main>
}
