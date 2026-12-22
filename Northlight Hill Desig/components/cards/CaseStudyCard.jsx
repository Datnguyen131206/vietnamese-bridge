import React from 'react';
import {Photo} from '../media/Photo.jsx';

/** Real-wedding card: cover, couple, guest count, season, indoor/outdoor. */
export function CaseStudyCard({title,src,guests,season,setting,href='#',style}){
  const [hot,setHot]=React.useState(false);
  return React.createElement('a',{href,onMouseEnter:()=>setHot(true),onMouseLeave:()=>setHot(false),
    style:{display:'flex',flexDirection:'column',gap:'.85rem',textDecoration:'none',color:'inherit',...style}},
    React.createElement('div',{style:{borderRadius:'var(--r-card)',overflow:'hidden',
      boxShadow:hot?'var(--sh-md)':'var(--sh-sm)',transform:hot?'var(--lift)':'none',
      transition:'box-shadow var(--d-base) var(--e-out),transform var(--d-base) var(--e-out)'}},
      React.createElement(Photo,{src,ratio:'portrait',alt:title,radius:'var(--r-card)'})),
    React.createElement('h3',{style:{margin:0,fontSize:'var(--t-h4)',fontFamily:'var(--font-display)'}},title),
    React.createElement('p',{className:'tabular',style:{margin:0,fontSize:'var(--t-body-sm)',color:'var(--fg-muted)',
      fontVariantNumeric:'tabular-nums'}},[guests&&guests+' guests',season,setting].filter(Boolean).join(' \u00b7 ')));
}
