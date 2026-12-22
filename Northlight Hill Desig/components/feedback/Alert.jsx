import React from 'react';

const KINDS={
  info:{bg:'var(--sky-100)',fg:'var(--sky-700)',bd:'var(--sky-200)',mark:'i'},
  success:{bg:'var(--success-bg)',fg:'var(--success)',bd:'var(--success-bg)',mark:'\u2713'},
  warning:{bg:'var(--warning-bg)',fg:'var(--warning)',bd:'var(--warning-bg)',mark:'\u26A0'},
  error:{bg:'var(--error-bg)',fg:'var(--error)',bd:'var(--error-bg)',mark:'\u2715'},
};

/** Inline alert / toast body. Icon plus text — colour is never the only signal. */
export function Alert({kind='info',title,onDismiss,children,style}){
  const k=KINDS[kind]||KINDS.info;
  return React.createElement('div',{role:kind==='error'?'alert':'status',
    style:{display:'grid',gridTemplateColumns:'1.75rem 1fr auto',gap:'.85rem',alignItems:'start',
      background:k.bg,border:'1px solid '+k.bd,borderRadius:'var(--r-card)',padding:'var(--s-4)',...style}},
    React.createElement('span',{'aria-hidden':'true',style:{width:'1.75rem',height:'1.75rem',
      borderRadius:'var(--r-pill)',background:k.fg,color:'#fff',display:'inline-flex',
      alignItems:'center',justifyContent:'center',fontSize:'.85rem',fontWeight:'var(--w-bold)'}},k.mark),
    React.createElement('div',null,
      title?React.createElement('p',{style:{margin:0,fontWeight:'var(--w-semibold)',color:k.fg}},title):null,
      children?React.createElement('p',{style:{margin:title?'.2rem 0 0':0,fontSize:'var(--t-body-sm)',
        color:'var(--ink-soft)'}},children):null),
    onDismiss?React.createElement('button',{onClick:onDismiss,'aria-label':'Dismiss',
      style:{background:'none',border:0,cursor:'pointer',color:'var(--fg-muted)',fontSize:'1rem',
        minWidth:'var(--tap-min)',minHeight:'var(--tap-min)'}},'\u2715'):null);
}
