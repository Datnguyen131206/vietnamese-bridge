import React from 'react';

/** Wide-tracked uppercase kicker above a section heading. Max 4 per page. */
export function Eyebrow({glyph,onDark=false,children,style,...rest}){
  return React.createElement('p',{style:{display:'flex',alignItems:'center',gap:'.6rem',
    fontSize:'var(--t-label)',fontWeight:'var(--w-semibold)',letterSpacing:'var(--tr-eyebrow)',
    textTransform:'uppercase',color:onDark?'var(--fg-on-dark-muted)':'var(--fg-muted)',
    margin:0,lineHeight:1.4,...style},...rest},
    glyph?React.createElement('span',{'aria-hidden':'true',style:{display:'inline-flex',color:onDark?'var(--sky-300)':'var(--sky-500)',letterSpacing:0}},glyph):null,
    React.createElement('span',null,children));
}
