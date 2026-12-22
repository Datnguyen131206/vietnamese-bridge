import React from 'react';

/** Solid disc + bare label. For "watch / view" actions, not navigation. */
export function MediaButton({icon='\u25B6',children,onDark=false,onClick,style,...rest}){
  const [hot,setHot]=React.useState(false);
  return React.createElement('button',{onClick,onMouseEnter:()=>setHot(true),onMouseLeave:()=>setHot(false),
    style:{display:'inline-flex',alignItems:'center',gap:'.85rem',background:'none',border:0,padding:0,cursor:'pointer',
      color:onDark?'#fff':'var(--ink)',fontFamily:'var(--font-body)',fontSize:'var(--t-body)',fontWeight:'var(--w-semibold)',...style},...rest},
    React.createElement('span',{'aria-hidden':'true',style:{display:'inline-flex',alignItems:'center',justifyContent:'center',
      width:'44px',height:'44px',borderRadius:'var(--r-pill)',flex:'0 0 auto',fontSize:'.9rem',
      background:onDark?'#fff':'var(--ink)',color:onDark?'var(--sky-900)':'var(--bg)',
      transition:'transform var(--d-fast) var(--e-out)',transform:hot?'var(--disc-grow)':'none'}},icon),
    React.createElement('span',null,children));
}
