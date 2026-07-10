"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { experiences, type ExperienceKey } from "./experience-data";

const routeOrder: ExperienceKey[] = ["aether", "verdant", "kinetic", "nocturne", "playform", "abyss", "chronos", "neon-drift", "paper-moon", "signal-noise"];

function CanvasField({ mode }: { mode: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current; if (!canvas) return;
    const ctx = canvas.getContext("2d"); if (!ctx) return;
    let frame = 0, raf = 0, w = 0, h = 0;
    const dots = Array.from({ length: 72 }, (_, i) => ({ x: (i * 47.13) % 100 / 100, y: (i * 31.77) % 100 / 100, s: 0.4 + (i % 7) / 5 }));
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const resize = () => { const dpr = Math.min(devicePixelRatio, 2); w = canvas.clientWidth; h = canvas.clientHeight; canvas.width = w * dpr; canvas.height = h * dpr; ctx.setTransform(dpr,0,0,dpr,0,0); };
    resize(); window.addEventListener("resize", resize);
    const draw = () => {
      frame++; ctx.clearRect(0,0,w,h);
      if (mode === "abyss") {
        dots.forEach((d,i) => { const y = (d.y*h + frame*d.s*.08) % h; const x = d.x*w + Math.sin(frame*.005+i)*22; ctx.beginPath(); ctx.fillStyle = `rgba(${i%3?"92,255,227":"94,160,255"},${.08+d.s*.06})`; ctx.arc(x,y,d.s,0,Math.PI*2); ctx.fill(); });
        for(let i=0;i<5;i++){ const y=h*(.2+i*.16); ctx.beginPath(); ctx.strokeStyle=`rgba(69,210,202,${.03+i*.006})`; ctx.moveTo(0,y); for(let x=0;x<w;x+=20)ctx.lineTo(x,y+Math.sin(x*.008+frame*.008+i)*10); ctx.stroke(); }
      } else if (mode === "signal") {
        ctx.strokeStyle="rgba(0,255,136,.16)"; ctx.lineWidth=1;
        for(let r=0;r<14;r++){ctx.beginPath(); for(let x=0;x<w;x+=7){const y=h*(r+1)/15+Math.sin(x*.016+r+frame*.025)*(4+r*.6)+Math.sin(x*.047-frame*.012)*3; if(x)ctx.lineTo(x,y);else ctx.moveTo(x,y)}ctx.stroke();}
        for(let i=0;i<40;i++){const x=(i*97+frame*.35)%w;ctx.fillStyle=i%5===0?"#00ff88":"rgba(255,255,255,.15)";ctx.fillRect(x,(i*53)%h,1,i%5===0?18:5)}
      }
      if (!reduced && !document.hidden) raf=requestAnimationFrame(draw);
    }; draw();
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, [mode]);
  return <canvas className="field-canvas" ref={ref} aria-hidden="true"/>;
}

function Scene({ theme, active }: { theme: string; active: boolean }) {
  if (theme === "aether") return <div className="aether-scene" aria-hidden="true"><div className="orbit orbit-a"/><div className="orbit orbit-b"/><div className="orb"><span/></div><div className="aether-shadow"/></div>;
  if (theme === "verdant") return <div className="verdant-scene" aria-hidden="true"><div className="sun-disc"/><div className="leaf leaf-a"/><div className="leaf leaf-b"/><div className="leaf leaf-c"/><div className="flower"><i/><i/><i/><b/></div></div>;
  if (theme === "kinetic") return <div className="kinetic-scene" aria-hidden="true"><span>W</span><span>O</span><span>R</span><span>D</span></div>;
  if (theme === "nocturne") return <div className={`record-scene ${active?"is-playing":""}`} aria-hidden="true"><div className="record"><div className="record-label">N°4<small>NOCTURNE</small></div></div><div className="tonearm"/><div className="equalizer">{Array.from({length:22},(_,i)=><i key={i}/>)}</div></div>;
  if (theme === "playform") return <div className="play-scene" aria-hidden="true"><div className="shape square"/><div className="shape circle"/><div className="shape triangle"/><div className="shape capsule"/><span>MOVE IT!</span></div>;
  if (theme === "abyss") return <div className="abyss-scene" aria-hidden="true"><CanvasField mode="abyss"/><div className="jelly"><div className="jelly-cap"/>{Array.from({length:7},(_,i)=><i key={i}/>)}</div><div className="depth-line"/></div>;
  if (theme === "chronos") return <div className="watch-scene" aria-hidden="true"><div className="watch-ring"><div className="watch-face">{Array.from({length:12},(_,i)=><i key={i} style={{transform:`rotate(${i*30}deg)`}}/>)}<span className="hand hour"/><span className="hand minute"/><span className="hand second"/><b>CHRONOS<small>GENÈVE</small></b></div></div><div className="crown"/></div>;
  if (theme === "neon") return <div className="neon-scene" aria-hidden="true"><div className="neon-sun"/><div className="grid-floor"/><div className="speed-lines">{Array.from({length:18},(_,i)=><i key={i}/>)}</div><div className="neon-car"><span/><i/><i/></div></div>;
  if (theme === "paper") return <div className="paper-scene" aria-hidden="true"><div className="moon-photo"><div className="moon-art"/></div><div className="paper-label">OBJECTS<br/>IN ORBIT</div><div className="paper-tape"/><div className="paper-star">✦</div></div>;
  return <div className="signal-scene" aria-hidden="true"><CanvasField mode="signal"/><div className="signal-core"><span>∿</span></div><div className="scanline"/></div>;
}

export function Experience({ slug }: { slug: ExperienceKey }) {
  const item = experiences[slug]; const index = routeOrder.indexOf(slug);
  const [active, setActive] = useState(false);
  const [time, setTime] = useState("00:00:00");
  const ref = useRef<HTMLElement>(null);
  useEffect(() => { const tick=()=>setTime(new Date().toLocaleTimeString("en-GB")); tick(); const id=setInterval(tick,1000); return()=>clearInterval(id); },[]);
  const next = useMemo(() => routeOrder[(index+1)%routeOrder.length], [index]);
  const pointer = (e: React.PointerEvent<HTMLElement>) => { const r=ref.current?.getBoundingClientRect(); if(!r)return; ref.current?.style.setProperty("--mx",`${(e.clientX-r.left)/r.width*100}%`);ref.current?.style.setProperty("--my",`${(e.clientY-r.top)/r.height*100}%`); };
  return (
    <main className={`experience theme-${item.theme} ${active ? "is-active" : ""}`} ref={ref} onPointerMove={pointer}>
      <nav className="site-nav"><Link href="/" className="site-mark" aria-label="Back to exhibition">T/T</Link><div className="site-nav__meta"><span>{item.number} / 10</span><span className="site-nav__line"/><Link href="/guide">ABOUT THE BUILD</Link></div><button type="button" className="nav-dot" aria-label="Toggle experience state" aria-pressed={active} onClick={()=>setActive(!active)}><i/></button></nav>
      <section className="experience-copy">
        <p className="experience-kicker">{item.kicker}</p>
        <h1>{item.title.split("\n").map((line,i)=><span key={line} data-line={i}>{line}</span>)}</h1>
        <p className="experience-subtitle">{item.subtitle}</p>
        <button type="button" className="experience-cta" onClick={()=>setActive(!active)} aria-pressed={active}><span aria-live="polite">{active ? (item.theme==="nocturne"?"PAUSE TRANSMISSION":"SYSTEM ACTIVE") : item.cta}</span><i>↗</i></button>
      </section>
      <Scene theme={item.theme} active={active}/>
      <aside className="experience-note"><span>✦</span><p>{item.note}</p></aside>
      <div className="experience-detail">{item.theme === "chronos" ? `${time} · ${item.detail}` : item.detail}</div>
      <div className="experience-stats">{item.stats.map(x=><span key={x}>{x}</span>)}</div>
      <Link className="next-world" href={`/${next}`} aria-label={`Next: ${experiences[next].title.replace("\n"," ")}`}><small>NEXT WORLD</small><span>→</span></Link>
      <div className="noise" aria-hidden="true"/>
    </main>
  );
}
