import React from 'react';

/** Two-column what's-in / what's-not list. Dispute-prevention component. */
export function IncludeExcludeTable({included=[],excluded=[],includedLabel='Included',excludedLabel='Not included',style}){
  const col=(title,items,mark,color)=>React.createElement('div',null,
    React.createElement('p',{style:{fontSize:'var(--t-label)',letterSpacing:'var(--tr-eyebrow)',textTransform:'uppercase',
      fontWeight:'var(--w-semibold)',color:'var(--fg-muted)',margin:'0 0 .9rem'}},title),
    React.createElement('ul',{style:{listStyle:'none',margin:0,padding:0}},
      items.map((it,i)=>React.createElement('li',{key:i,style:{display:'grid',gridTemplateColumns:'1.5rem 1fr',
        gap:'.7rem',padding:'.65rem 0',borderTop:'1px solid var(--border)',fontSize:'var(--t-body-sm)'}},
        React.createElement('span',{'aria-hidden':'true',style:{color,fontWeight:'var(--w-bold)'}},mark),
        React.createElement('span',null,it)))));
  return React.createElement('div',{style:{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(240px,1fr))',
    gap:'var(--s-6)',...style}},
    col(includedLabel,included,'\u2713','var(--success)'),
    col(excludedLabel,excluded,'\u2715','var(--n-500)'));
}
