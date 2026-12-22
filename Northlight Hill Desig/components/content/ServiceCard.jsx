import React from 'react';
import {Photo} from '../media/Photo.jsx';
import {Badge} from '../core/Badge.jsx';

const LINES={a:'var(--line-a)',b:'var(--line-b)',c:'var(--line-c)',d:'var(--line-d)'};

/** Image + line accent + name + one line + starting price, shown on the card. */
export function ServiceCard({line='a',title,blurb,from,src,tag,href='#',style}){
  const [hot,setHot]=React.useState(false);
  return React.createElement('a',{href,onMouseEnter:()=>setHot(true),onMouseLeave:()=>setHot(false),
    style:{display:'flex',flexDirection:'column',gap:'var(--s-4)',textDecoration:'none',color:'inherit',
      background:'var(--surface)',borderRadius:'var(--r-card)',padding:'var(--s-4)',
      border:'1px solid var(--border)',boxShadow:hot?'var(--sh-md)':'var(--sh-sm)',
      transform:hot?'var(--lift)':'none',transition:'box-shadow var(--d-base) var(--e-out),transform var(--d-base) var(--e-out)',...style}},
    React.createElement(Photo,{src,ratio:'wide',alt:title}),
    React.createElement('div',{style:{display:'flex',flexDirection:'column',gap:'.6rem',padding:'0 .35rem .35rem'}},
      React.createElement('span',{'aria-hidden':'true',style:{width:40,height:3,background:LINES[line],borderRadius:'var(--r-pill)'}}),
      tag?React.createElement('span',null,React.createElement(Badge,{line},tag)):null,
      React.createElement('h3',{style:{margin:0}},title),
      React.createElement('p',{style:{margin:0,color:'var(--fg-muted)',fontSize:'var(--t-body-sm)'}},blurb),
      from?React.createElement('p',{className:'tabular',style:{margin:'.25rem 0 0',fontWeight:'var(--w-semibold)',
        fontVariantNumeric:'tabular-nums'}},'from '+from):null));
}
