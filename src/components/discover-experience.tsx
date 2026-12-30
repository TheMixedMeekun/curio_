"use client";
import {useMemo,useState} from "react";
export default function DiscoverExperience(){
 const [query,setQuery]=useState("");
 const expedition={title:"The Box That Wasn’t There",description:"A neighbourhood mystery told in four chapters. Follow the clues, complete the gaps and work out what happened to the missing box.",keywords:"box mystery clues photographs neighbourhood case file"};
 const matches=useMemo(()=>!query.trim()||(expedition.title+" "+expedition.description+" "+expedition.keywords).toLowerCase().includes(query.toLowerCase()),[query]);
 return <main className="curio-discover-page">
  <header className="curio-screen-heading"><h1>Discover</h1></header>
  <p className="curio-discover-intro">Choose an expedition. Follow the clues. See where curiosity takes you.</p>
  <label className="curio-discover-search"><span aria-hidden="true">⌕</span><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search expeditions and mysteries" aria-label="Search expeditions"/></label>
  {matches?<a className="curio-expedition-feature" href="/expeditions"><small>✦ INTERACTIVE EXPEDITION · 4 CHAPTERS</small><strong>{expedition.title}</strong><span>{expedition.description}</span><b>Continue the expedition ↗</b></a>:<p className="curio-search-results">No matching expeditions yet. Try another search.</p>}
  <section className="curio-expedition-guide"><h2>How it works</h2><div><span>01</span><p><strong>Read the story.</strong> Each chapter reveals another part of the mystery.</p></div><div><span>02</span><p><strong>Study the clues.</strong> Look closely at the evidence and details.</p></div><div><span>03</span><p><strong>Make your deductions.</strong> Solve the chapter to unlock what comes next.</p></div></section>
 </main>;
}
