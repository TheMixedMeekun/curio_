"use client";
import {useState} from "react";
import {useRouter} from "next/navigation";
import {authClient} from "@/lib/auth-client";

export default function SignInPage(){
 const router=useRouter();
 const preview=process.env.NEXT_PUBLIC_CURIO_PREVIEW==="true";
 const [mode,setMode]=useState<"signin"|"signup">("signin");
 const [name,setName]=useState("");
 const [email,setEmail]=useState("");
 const [password,setPassword]=useState("");
 const [busy,setBusy]=useState(false);
 const [error,setError]=useState("");
 async function submit(e:React.FormEvent){
  e.preventDefault();setBusy(true);setError("");
  try{
   const result=mode==="signin"
    ? await authClient.signIn.email({email,password})
    : await authClient.signUp.email({name,email,password});
   if(result.error){setError(result.error.message||"We couldn't complete that request.");return;}
   router.push("/");
   router.refresh();
  }catch(err:any){setError(err?.message||"Something went wrong. Please try again.");}
  finally{setBusy(false);}
 }
 return <main className="auth-page"><a href="/" className="auth-brand">✳ curio<span>.</span></a><section className="auth-card"><div className="eyebrow">YOUR LITTLE CORNER OF THE UNIVERSE</div><h1>{mode==="signin"?"Welcome back.":"Come on in."}</h1><p>{mode==="signin"?"Pick up where your curiosity left off.":"Create an account to save reads, share ideas and keep your discoveries."}</p><form onSubmit={submit}>{mode==="signup"&&<label>Your name<input value={name} onChange={e=>setName(e.target.value)} required minLength={2} autoComplete="name"/></label>}<label>Email address<input type="email" value={email} onChange={e=>setEmail(e.target.value)} required autoComplete="email"/></label><label>Password<input type="password" value={password} onChange={e=>setPassword(e.target.value)} required minLength={8} autoComplete={mode==="signin"?"current-password":"new-password"}/></label>{error&&<div className="auth-error">{error}</div>}<button className="primary-btn" disabled={busy}>{busy?"One moment…":mode==="signin"?"Sign in ↗":"Create my account ↗"}</button></form>{!preview?<div className="auth-switch">{mode==="signin"?"New to Curio?":"Already have an account?"} <button onClick={()=>{setMode(mode==="signin"?"signup":"signin");setError("");}}>{mode==="signin"?"Create an account":"Sign in"}</button></div>:<div className="auth-switch">This safe preview uses existing Curio accounts. New account creation is disabled here so live account records stay untouched.</div>}<a href="/" className="auth-back">← Back to exploring</a></section></main>;
}
