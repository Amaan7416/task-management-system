import React,{ useState } from "react";
import { CheckCircle2, Layers3, ArrowRight } from "lucide-react";
import api from "../api";
import { useAuth } from "../context/AuthContext";

export default function AuthPage() {
  const [mode,setMode]=useState("login");
  const [form,setForm]=useState({name:"",email:"",password:""});
  const [error,setError]=useState("");
  const [busy,setBusy]=useState(false);
  const { authenticate }=useAuth();
  const submit=async(e)=>{
    e.preventDefault();setError("");setBusy(true);
    try { const {data}=await api.post(`/auth/${mode}`,form);authenticate(data); }
    catch(err){setError(err.response?.data?.message || "Unable to connect. Check that the backend is running.");}
    finally{setBusy(false);}
  };
  return <main className="auth-shell">
    <section className="auth-story"><div className="brand"><span className="brand-mark"><Layers3 size={21}/></span> taskflow</div><div className="story-copy"><span className="eyebrow">MAKE SPACE FOR WHAT MATTERS</span><h1>Plan less.<br/><em>Get more</em> done.</h1><p>A clear space for your tasks, priorities and progress. Keep your day moving, one task at a time.</p><div className="story-points"><span><CheckCircle2/> Stay focused on priorities</span><span><CheckCircle2/> See your progress at a glance</span><span><CheckCircle2/> Keep every task in one place</span></div></div><div className="story-foot">A calmer way to work.</div></section>
    <section className="auth-panel"><div className="auth-card"><span className="eyebrow">{mode==="login"?"WELCOME BACK":"GET STARTED"}</span><h2>{mode==="login"?"Sign in to TaskFlow":"Create your account"}</h2><p className="muted">{mode==="login"?"Your next productive day starts here.":"Create an account and organise your work."}</p>
      <form onSubmit={submit}>{mode==="register"&&<label>Full name<input required minLength="2" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Your name"/></label>}
        <label>Email address<input required type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="you@example.com"/></label>
        <label>Password<input required minLength="8" type="password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} placeholder="At least 8 characters"/></label>
        {error&&<div className="error-box">{error}</div>}
        <button className="btn btn-primary auth-submit" disabled={busy}>{busy?"Please wait":mode==="login"?"Sign in":"Create account"} <ArrowRight size={17}/></button>
      </form><p className="switch-auth">{mode==="login"?"New to TaskFlow?":"Already have an account?"} <button onClick={()=>{setMode(mode==="login"?"register":"login");setError("");}}>{mode==="login"?"Create an account":"Sign in"}</button></p>
    </div></section>
  </main>;
}
