"use client";
import { useEffect, useMemo, useState } from "react";

const C = { pink:"#FF1F8C", black:"#0A0A0A", nude:"#D2BFA0", chart:"#DCFF00", silver:"#BFC2C8", cyan:"#00E5FF", grey:"#5A5A5A", pinkBg:"#FFD9E8" };
const TENETS=["I will ban bland from my lunch.","I will never force a recruit.","I will never call a meal \"pretty good.\"","I will eat loud. On purpose.","I will not ship a recipe that whispers.","The grandmother is law."];

const Mono=({children,className=""}:any)=><span className={className} style={{fontFamily:'"JetBrains Mono",ui-monospace,monospace',letterSpacing:"0.18em"}}>{children}</span>;
const Display=({children,className=""}:any)=><span className={className} style={{fontFamily:'"Big Shoulders Display","Inter",sans-serif',fontWeight:900}}>{children}</span>;
const LogoMark=({inverted=false,height=32}:{inverted?:boolean;height?:number})=><img src={inverted?"/logo-nommm-inverted.png":"/logo-nommm.png"} alt="NOMMM" style={{height,width:"auto",display:"block"}}/>;

export default function NommmFounding1000(){
  const [view,setView]=useState<"default"|"success"|"exit-modal">("default");
  const [count,setCount]=useState(247);
  const [founderLeft,setFounderLeft]=useState(47);
  const [scrolled,setScrolled]=useState(false);
  const [form,setForm]=useState({tenets:Array(6).fill(false),email:"",firstName:"",city:"",phone:"",submitting:false,errors:{} as any});
  useEffect(()=>{const f=()=>setScrolled(window.scrollY>80);window.addEventListener("scroll",f);return()=>window.removeEventListener("scroll",f)},[]);
  useEffect(()=>{if(view!=="default"||count>=1000)return; const id=setTimeout(()=>{setCount(c=>Math.min(1000,c+1));setFounderLeft(s=>Math.max(0,s-1));},9000+Math.random()*6000); return()=>clearTimeout(id)},[count,view]);
  const ready=useMemo(()=>form.tenets.every(Boolean)&&form.email&&form.firstName&&form.city&&!form.submitting,[form]);
  const submit=()=>{const e:any={};if(!form.email)e.email="We need an email. That is how the badge gets to you.";else if(!/^\S+@\S+\.\S+$/.test(form.email))e.email="That is not a real email. Try again.";if(!form.firstName)e.firstName="We need a name. The badge is yours, not 'anonymous.'";if(!form.city)e.city="City helps the welcome packet get to you.";if(Object.keys(e).length)return setForm({...form,errors:e});setForm({...form,submitting:true,errors:{}});document.documentElement.style.setProperty("--flash","1");setTimeout(()=>document.documentElement.style.setProperty("--flash","0"),200);setTimeout(()=>{setView("success");window.scrollTo({top:0})},350)};

  if(view==="success") return <div style={{minHeight:"100vh",background:C.nude,padding:32,textAlign:"center"}}><LogoMark inverted height={48}/><h1 className="stamp-anim" style={{fontFamily:'"Big Shoulders Display"',fontSize:64}}>WELCOME, OPERATIVE NOMMM-{count}.</h1></div>;

  return <main>
    <div style={{position:"fixed",inset:0,background:C.chart,pointerEvents:"none",opacity:"var(--flash)",transition:"opacity 200ms",zIndex:9999}}/>
    <nav style={{position:"fixed",top:0,left:0,right:0,height:56,background:`rgba(210,191,160,${scrolled?0.95:0.8})`,backdropFilter:"blur(8px)",borderBottom:`2px solid ${C.black}`,zIndex:30,display:"flex",justifyContent:"space-between",alignItems:"center",padding:"0 24px"}}><LogoMark inverted height={28}/><button style={{background:C.black,color:"white",padding:"10px 14px",border:"2px solid #0A0A0A"}}>GET SWORN IN</button></nav>
    <section style={{padding:"110px 24px 80px",background:C.pink,minHeight:"100vh"}}>
      <h1><Display className="" ><span style={{display:"block",fontSize:"clamp(56px,10vw,140px)",lineHeight:.9}}>HEALTHY WAS BLAND.</span><span style={{display:"block",fontSize:"clamp(56px,10vw,140px)",lineHeight:.9}}>TASTY WAS DIRTY.</span><span className="glitch-once" style={{display:"block",fontSize:"clamp(56px,10vw,140px)",lineHeight:.9,color:C.chart,textShadow:"5px 5px 0 #0A0A0A"}}>WE FIXED IT.</span></Display></h1>
      <p style={{maxWidth:680,fontSize:22}}>Protein puff snacks made from water lily seeds. Bold global flavor. Clean ingredients. Three nations launching together.</p>
      <div style={{display:"inline-block",background:C.chart,padding:"8px 12px",border:"2px solid #0A0A0A"}}><Mono>{count} / 1,000 SWORN IN</Mono></div>
      <p><Mono>{founderLeft} FOUNDER SEATS REMAINING</Mono></p>
      <button style={{marginRight:12,background:C.black,color:"white",padding:"14px 20px",border:"2px solid #0A0A0A"}}>GET SWORN IN →</button><button style={{background:"transparent",border:"2px solid #0A0A0A",padding:"14px 20px"}}>SEE THE PRODUCT</button>
    </section>
    <section id="oath" style={{background:C.pinkBg,padding:"80px 24px"}}>
      <h2 style={{fontFamily:'"Big Shoulders Display"',fontSize:64}}>Take the oath. <span style={{color:C.pink}}>Become Operative.</span></h2>
      {TENETS.map((t,i)=><button key={i} aria-pressed={form.tenets[i]} onClick={()=>{const a=[...form.tenets];a[i]=!a[i];setForm({...form,tenets:a});}} style={{display:"flex",alignItems:"center",gap:10,width:"100%",textAlign:"left",marginBottom:8,padding:12,border:"2px solid #0A0A0A",background:form.tenets[i]?C.chart:"#fff"}}><span style={{width:30,height:30,borderRadius:99,border:"2px solid #0A0A0A",background:form.tenets[i]?C.pink:C.nude,display:"inline-flex",alignItems:"center",justifyContent:"center"}}>{form.tenets[i]?"✓":i+1}</span>{t}</button>)}
      <input placeholder="Email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} style={{display:"block",width:"100%",height:56,border:`2px solid ${form.errors.email?C.pink:C.black}`,marginTop:16,padding:"0 12px"}}/>{form.errors.email&&<Mono style={{color:C.pink}}>{form.errors.email}</Mono>}
      <input placeholder="First Name" value={form.firstName} onChange={e=>setForm({...form,firstName:e.target.value})} style={{display:"block",width:"100%",height:56,border:`2px solid ${form.errors.firstName?C.pink:C.black}`,marginTop:16,padding:"0 12px"}}/>
      <input placeholder="City" value={form.city} onChange={e=>setForm({...form,city:e.target.value})} style={{display:"block",width:"100%",height:56,border:`2px solid ${form.errors.city?C.pink:C.black}`,marginTop:16,padding:"0 12px"}}/>
      <button disabled={!ready} onClick={submit} style={{marginTop:18,background:C.black,color:"white",padding:"16px 22px",border:"2px solid #0A0A0A",opacity:ready?1:.55}}>[ I SWEAR IT. ]</button>
      {!ready && <div><Mono>SIGN ALL SIX TENETS TO UNLOCK</Mono></div>}
    </section>
    <footer style={{background:C.black,color:"white",padding:"48px 24px"}}><p style={{color:C.pink,fontStyle:"italic"}}>"Born in mercados, sugar shacks, and buffalo wing joints."</p><LogoMark height={32}/><p>[Privacy] · [Terms] · [Contact] · © 2026 NOMMM Inc. · Bland is banned. Forever.</p></footer>
  </main>
}
