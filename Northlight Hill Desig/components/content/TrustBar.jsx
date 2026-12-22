import React from 'react';
import {Icon} from '../core/Icon.jsx';

/**
 * Filled pill bar of four facts, divided by hairlines. Sits under the hero copy
 * or overlapping the hero edge. Labels stay on one line.
 */
export function TrustBar({items=[],tone='sky',overlap=false,style}){
  const dark=tone==='dark';
  return React.createElement('div',{style:{position:'relative',zIndex:2,
    marginTop:overlap?'-3rem':0,maxWidth:'var(--w-content)',marginInline:overlap?'auto':undefined,
    background:dark?'var(--sky-700)':'var(--surface)',color:dark?'var(--fg-on-dark)':'var(--fg)',
    borderRadius:'var(--r-pill)',boxShadow:dark?'none':'var(--sh-md)',
    display:'flex',flexWrap:'wrap',padding:'.9rem 1.5rem',...style}},
    items.map((it,i)=>React.createElement('div',{key:i,style:{flex:'1 1 180px',display:'flex',alignItems:'center',
      gap:'.8rem',padding:'.55rem 1.25rem',
      borderLeft:i?'1px solid '+(dark?'rgba(255,255,255,.28)':'var(--border)'):'none'}},
      it.icon?React.createElement('span',{style:{color:dark?'#fff':'var(--sky-600)',display:'inline-flex'}},
        React.createElement(Icon,{name:it.icon,size:24})):null,
      React.createElement('span',{style:{fontSize:'var(--t-body-sm)',fontWeight:'var(--w-semibold)',
        whiteSpace:'nowrap'}},it.label))));
}
