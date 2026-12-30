"use client";
import {useState} from "react";
import {useRouter} from "next/navigation";
export default function CommunityComposer(){
 const router=useRouter();const [kind,setKind]=useState("thought");const [body,setBody]=useState("");const [busy,setBusy]=useState(false);const [error,setError]=useState("");
 async function post(){if(body.trim().length<2)return;setBusy(true);setError("");try{const r=await fetch("/api/community",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({body:body.trim(),post_type:kind})});const d=await r.json();if(!r.ok){setError(d.error||"Sign in to publish.");return;}router.push("/community");router.refresh();}catch{setError("Your post could not be published.");}finally{setBusy(false)}}
 return <main className="curio-compose-page"><header><a href="/community" aria-label="Close composer">×</a><strong>Post</strong><button onClick={post} disabled={busy||body.trim().length<2}>{busy?"Posting…":"Post"}</button></header><div className="curio-compose-user"><span className="curio-avatar">M</span><strong>Curious mind</strong></div><div className="curio-compose-types">{[["thought","Thought"],["question","Question"],["discovery","Discovery"]].map(([v,label])=><button key={v} className={kind===v?"selected":""} onClick={()=>setKind(v)}>{label}</button>)}</div><textarea autoFocus maxLength={2000} value={body} onChange={e=>setBody(e.target.value)} placeholder="What are you curious about?"/><div className="curio-compose-bottom"><span>{body.length} / 2,000</span>{error&&<p role="alert">{error}</p>}</div></main>
}
