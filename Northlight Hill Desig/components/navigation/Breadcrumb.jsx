import React from 'react';

/** Trail on every page except home. */
export function Breadcrumb({items=[],onDark=false,style}){
  return React.createElement('nav',{'aria-label':'Breadcrumb',style:{display:'flex',flexWrap:'wrap',gap:'.5rem',
    alignItems:'center',fontSize:'var(--t-body-sm)',color:onDark?'var(--fg-on-dark-muted)':'var(--fg-muted)',...style}},
    items.map((it,i)=>React.createElement(React.Fragment,{key:i},
      i?React.createElement('span',{'aria-hidden':'true'},'/'):null,
      i===items.length-1
        ?React.createElement('span',{'aria-current':'page',style:{color:onDark?'#fff':'var(--ink)'}},it.label)
        :React.createElement('a',{href:it.href||'#',style:{color:'inherit'}},it.label))));
}
