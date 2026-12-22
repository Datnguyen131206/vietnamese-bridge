import React from 'react';
import {Button} from '../core/Button.jsx';

/** Empty result state. Always offers the next action, never just "no results". */
export function EmptyState({title,text,action,onAction,style}){
  return React.createElement('div',{style:{textAlign:'center',padding:'var(--s-8) var(--s-5)',
    background:'var(--bg-alt)',borderRadius:'var(--r-card)',display:'flex',flexDirection:'column',
    alignItems:'center',gap:'var(--s-4)',...style}},
    React.createElement('h3',{style:{margin:0,fontSize:'var(--t-h3)'}},title),
    text?React.createElement('p',{style:{margin:0,maxWidth:'40ch',color:'var(--fg-muted)'}},text):null,
    action?React.createElement(Button,{variant:'secondary',onClick:onAction},action):null);
}
