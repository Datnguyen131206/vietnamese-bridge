import React from 'react';
import {Button} from '../core/Button.jsx';
import {Eyebrow} from '../core/Eyebrow.jsx';

/** One primary CTA per page. Three placements, same content model. */
export function CTABlock({variant='full',eyebrow,title,text,action='Book a tour',secondary,onAction,style}){
  const dark=variant==='full';
  return React.createElement('div',{style:{background:dark?'var(--bg-dark)':'var(--bg-alt)',
    color:dark?'var(--fg-on-dark)':'var(--fg)',
    borderRadius:variant==='compact'?'var(--r-card)':'var(--r-flat)',
    padding:variant==='compact'?'var(--s-6)':'var(--s-8) var(--gutter)',...style}},
    React.createElement('div',{style:{maxWidth:'var(--w-content)',margin:'0 auto',display:'flex',
      flexWrap:'wrap',gap:'var(--s-6)',alignItems:'center',justifyContent:'space-between'}},
      React.createElement('div',{style:{maxWidth:'34rem',display:'flex',flexDirection:'column',gap:'.7rem'}},
        eyebrow?React.createElement(Eyebrow,{onDark:dark},eyebrow):null,
        React.createElement('h2',{style:{margin:0,color:'inherit'}},title),
        text?React.createElement('p',{style:{margin:0,color:dark?'var(--fg-on-dark-muted)':'var(--fg-muted)',
          fontSize:'var(--t-lead)'}},text):null),
      React.createElement('div',{style:{display:'flex',gap:'var(--s-4)',flexWrap:'wrap'}},
        React.createElement(Button,{variant:dark?'inverse':'primary',size:'lg',onClick:onAction},action),
        secondary?React.createElement(Button,{variant:dark?'onDark':'secondary',size:'lg',showBadge:false},secondary):null)));
}
