import React from 'react';
import {Icon} from '../core/Icon.jsx';

/**
 * Facts in ONE row, in ONE card, divided by hairlines — never four detached
 * cards. v2.0 sets the numbers at --t-data-lg and gives the card the float
 * shadow, because this is the card that most often hangs off the hero.
 */
export function FactsCard({items=[],tone='surface',float=false,style}){
  const dark=tone==='dark';
  return React.createElement('div',{style:{display:'flex',flexWrap:'nowrap',
    background:dark?'var(--bg-dark)':'var(--surface)',color:dark?'var(--fg-on-dark)':'var(--fg)',
    borderRadius:'var(--r-card)',boxShadow:dark?'none':(float?'var(--sh-float)':'var(--sh-md)'),
    padding:'var(--s-6) var(--s-4)',...style}},
    items.map((it,i)=>React.createElement('div',{key:i,style:{flex:'1 1 0',minWidth:0,
      padding:'0 var(--s-5)',textAlign:'center',
      borderLeft:i?'1px solid '+(dark?'rgba(255,255,255,.20)':'var(--border)'):'none'}},
      it.icon?React.createElement('span',{style:{display:'flex',justifyContent:'center',marginBottom:'.7rem',
        color:dark?'var(--sky-300)':'var(--sky-600)'}},React.createElement(Icon,{name:it.icon,size:26})):null,
      React.createElement('div',{className:'tabular',style:{fontFamily:'var(--font-display)',
        fontSize:'var(--t-data-lg)',fontWeight:'var(--w-display)',lineHeight:.95,
        letterSpacing:'var(--tr-display)',fontVariantNumeric:'tabular-nums',
        fontVariationSettings:'var(--vf-display)'}},it.value),
      React.createElement('div',{style:{marginTop:'.65rem',fontSize:'var(--t-body-sm)',
        lineHeight:1.35,color:dark?'var(--fg-on-dark-muted)':'var(--fg-muted)'}},it.label))));
}
