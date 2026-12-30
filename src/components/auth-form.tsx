"use client";
import {useState} from "react";
import {useRouter} from "next/navigation";
import {authClient} from "@/lib/auth-client";
type Props={initialMode:"signin"|"signup"};
export default function AuthForm({initialMode}:Props){
 const router=useRouter();const [mode,setMode]=useState(initialMode);const [name,setName]=useState("");const [email,setEmail]=useState("");const [password,setPassword]=useState("");const [confirmPassword,setConfirmPassword]=useState("");const [busy,setBusy]=useState(false);const [error,setError]=useState("");
 async function submit(e:React.FormEvent){e.preventDefault();if(mode==="signup"&&password!==confirmPassword){setError("Your passwords do not match.");return;}setBusy(true);setError("");try{const result=mode==="signin"?await authClient.signIn.email({email,password,rememberMe:true}):await authClient.signUp.email({name,email,password});if(result.error){setError(result.error.message||"We couldn't complete that request.");return;}router.push("/");router.refresh();}catch(err){setError(err instanceof Error?err.message:"Something went wrong. Please try again.");}finally{setBusy(false);}}
 return <main className={"curio-auth-page mode-"+mode}>
  <div className="curio-auth-stars" aria-hidden="true"><i>✦</i><i>✧</i><i>✦</i><i>·</i></div>
  <a href="/" className="curio-auth-brand"><img src="/curio-logo.svg" alt="Curio — Read. Wonder. Discover."/></a>
  <section className="curio-auth-content">
   <div className="curio-auth-moon" aria-hidden="true">☾</div>
   <h1>{mode==="signin"?"Welcome back":"Create your account"}</h1>
   <p>{mode==="signin"?"Log in to your account":"Join Curio for free"}</p>
   <form onSubmit={submit}>
    {mode==="signup"&&<label className="auth-name-field"><span>Full name</span><input value={name} onChange={e=>setName(e.target.value)} placeholder="Full name" required minLength={2} autoComplete="name"/></label>}
    <label className="auth-email-field"><span>Email address</span><input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email address" required autoComplete="email"/></label>
    <label className="auth-password-field"><span>Password</span><input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" required minLength={8} autoComplete={mode==="signin"?"current-password":"new-password"}/></label>
    {mode==="signup"&&<label className="auth-confirm-field"><span>Confirm password</span><input type="password" value={confirmPassword} onChange={e=>setConfirmPassword(e.target.value)} placeholder="Confirm password" required minLength={8} autoComplete="new-password"/></label>}
    {error&&<div className="auth-error" role="alert">{error}</div>}
    <button className="curio-auth-submit" disabled={busy}>{busy?"One moment…":mode==="signin"?"Log in":"Sign up free"}</button>
   </form>
   <div className="curio-auth-switch">{mode==="signin"?"New to Curio?":"Already have an account?"} <button type="button" onClick={()=>{setMode(mode==="signin"?"signup":"signin");setConfirmPassword("");setError("");}}>{mode==="signin"?"Sign up free":"Log in"}</button></div>
   <a href="/" className="curio-auth-back">← Back to exploring</a>
  </section>
 </main>;
}
