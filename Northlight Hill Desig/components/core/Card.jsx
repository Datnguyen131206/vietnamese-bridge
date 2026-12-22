import React from 'react';

/** 20px container. Optional corner badge marks it as a tool rather than prose. */
export function Card({tone='surface',badge,interactive=false,padding='var(--s-5)',children,style,...rest}){
  const [hot,setHot]=React.useState(false);
  const tones={surface:{background:'var(--surface)',border:'1px solid var(--border)'},
    alt:{background:'var(--bg-alt)',border:'1px solid transparent'},
    sky:{background:'var(--sky-100)',border:'1px solid var(--sky-200)'},
    dark:{background:'var(--sky-800)',border:'1px solid transparent',color:'#fff'}};
  return React.createElement('div',{onMouseEnter:()=>setHot(true),onMouseLeave:()=>setHot(false),
    style:{position:'relative',borderRadius:'var(--r-card)',padding,
      boxShadow:interactive&&hot?'var(--sh-md)':'var(--sh-sm)',
      transform:interactive&&hot?'var(--lift)':'none',
      transition:'box-shadow var(--d-base) var(--e-out),transform var(--d-base) var(--e-out)',
      ...(tones[tone]||tones.surface),...style},...rest},
    badge?React.createElement('span',{'aria-hidden':'true',style:{position:'absolute',top:'calc(var(--s-5) * -0.5)',right:'var(--s-5)',
      width:44,height:44,borderRadius:'var(--r-pill)',background:'var(--ink)',color:'var(--bg)',
      display:'inline-flex',alignItems:'center',justifyContent:'center',fontSize:'1rem',boxShadow:'var(--sh-sm)'}},badge):null,
    children);
}
