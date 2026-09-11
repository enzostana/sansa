"use client";
import { useEffect } from "react";
import { animate, inView, useReducedMotion } from "framer-motion";

export function MotionEffects(){
 const reduced=useReducedMotion();
 useEffect(()=>{
  if(reduced)return;
  const running: Array<{stop:()=>void}>=[];
  const hero=document.querySelector<HTMLElement>('.hero-content');
  if(hero)running.push(animate(hero,{opacity:[0,1],y:[18,0]},{duration:.9,ease:[.22,1,.36,1]}));
  const stop=inView('.manifesto,.section-heading,.product-card,.tech,.principle,.about,.contact',(el)=>{
   running.push(animate(el,{opacity:[.2,1],y:[24,0]},{duration:.8,ease:[.22,1,.36,1]}));
  },{amount:.12});
  let frame=0;
  const parallax=()=>{
   if(frame)return;
   frame=requestAnimationFrame(()=>{
    document.querySelectorAll<HTMLElement>('.app-window').forEach(el=>{
     const rect=el.getBoundingClientRect();
     const offset=Math.max(-10,Math.min(10,(rect.top-window.innerHeight/2)*.025));
     el.style.translate=`0 ${offset}px`;
    });frame=0;
   });
  };
  const target=document.querySelector<HTMLElement>('.hero');
  const glow=document.querySelector<HTMLElement>('.hero-glow');
  const pointer=(event:PointerEvent)=>{
   if(event.pointerType!=='mouse'||!target||!glow)return;
   const rect=target.getBoundingClientRect();
   glow.style.background=`radial-gradient(ellipse at ${(event.clientX-rect.left)/rect.width*100}% ${(event.clientY-rect.top)/rect.height*100}%,#58309930,transparent 52%)`;
  };
  window.addEventListener('scroll',parallax,{passive:true});target?.addEventListener('pointermove',pointer);
  return()=>{stop();running.forEach(a=>a.stop());cancelAnimationFrame(frame);window.removeEventListener('scroll',parallax);target?.removeEventListener('pointermove',pointer)};
 },[reduced]);
 return null;
}
