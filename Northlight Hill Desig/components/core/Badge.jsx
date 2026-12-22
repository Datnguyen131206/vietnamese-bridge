import React from 'react';

const TONES={
  neutral:{background:'var(--n-100)',color:'var(--n-700)',border:'var(--n-200)'},
  sky:{background:'var(--sky-100)',color:'var(--sky-700)',border:'var(--sky-200)'},
  available:{background:'var(--available-bg)',color:'var(--available)',border:'var(--available-bg)'},
  holding:{background:'var(--holding-bg)',color:'var(--holding)',border:'var(--holding-bg)'},
  booked:{background:'var(--booked-bg)',color:'var(--n-700)',border:'var(--booked-bg)'},
  closed:{background:'var(--n-100)',color:'var(--n-600)',border:'var(--n-200)'},
  error:{background:'var(--error-bg)',color:'var(--error)',border:'var(--error-bg)'},
  success:{background:'var(--success-bg)',color:'var(--success)',border:'var(--success-bg)'},
  peak:{background:'var(--ember-100)',color:'var(--ember-700)',border:'var(--ember-100)'},
  onDark:{background:'rgba(255,255,255,.14)',color:'#fff',border:'var(--border-on-dark)'},
};
const LINES={a:'var(--line-a)',b:'var(--line-b)',c:'var(--line-c)',d:'var(--line-d)'};

/** Small status/category pill. Always carries text — never colour alone. */
export function Badge({tone='neutral',line,dot=false,children,style,...rest}){
  const t=TONES[tone]||TONES.neutral;
  return React.createElement('span',{style:{display:'inline-flex',alignItems:'center',gap:'.4rem',
    padding:'.34rem .7rem',borderRadius:'var(--r-pill)',background:t.background,color:t.color,
    border:'1px solid '+t.border,fontSize:'var(--t-label)',fontWeight:'var(--w-semibold)',
    letterSpacing:'var(--tr-label)',textTransform:'uppercase',lineHeight:1.2,whiteSpace:'nowrap',...style},...rest},
    (dot||line)?React.createElement('span',{'aria-hidden':'true',style:{width:8,height:8,borderRadius:'var(--r-pill)',
      background:line?LINES[line]:'currentColor',flex:'0 0 auto'}}):null,
    children);
}
