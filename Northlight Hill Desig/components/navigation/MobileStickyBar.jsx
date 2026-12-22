import React from 'react';

/** Three equal actions pinned to the bottom on mobile. Tier-one component. */
export function MobileStickyBar({actions=[{label:'Message'},{label:'Call'},{label:'Book now',primary:true}],onAction,style}){
  return React.createElement('div',{style:{display:'flex',gap:'.5rem',padding:'.6rem',background:'var(--surface)',
    boxShadow:'var(--sh-sticky)',borderTop:'1px solid var(--border)',...style}},
    actions.map(a=>React.createElement('button',{key:a.label,onClick:()=>onAction&&onAction(a.label),
      style:{flex:1,minHeight:'var(--tap-min)',height:'var(--tap-min)',borderRadius:'var(--r-pill)',
        border:a.primary?'1.5px solid var(--action)':'1.5px solid var(--border-strong)',
        background:a.primary?'var(--action)':'transparent',color:a.primary?'#fff':'var(--ink)',
        fontFamily:'var(--font-body)',fontSize:'var(--t-body-sm)',fontWeight:'var(--w-semibold)',cursor:'pointer',
        whiteSpace:'nowrap',padding:'0 .5rem'}},a.label)));
}
