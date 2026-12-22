import React from 'react';

/** Radio row; same 44px touch guarantee as Checkbox. */
export function Radio({label,description,name,value,checked,onChange,disabled=false,style,...rest}){
  return React.createElement('label',{style:{display:'flex',gap:'.85rem',alignItems:'flex-start',
    minHeight:'var(--tap-min)',padding:'.6rem 0',cursor:disabled?'not-allowed':'pointer',opacity:disabled?.5:1,...style}},
    React.createElement('input',{type:'radio',name,value,checked,onChange,disabled,
      style:{appearance:'none',WebkitAppearance:'none',flex:'0 0 auto',width:22,height:22,marginTop:2,
        borderRadius:'var(--r-pill)',border:'1.5px solid var(--border-strong)',
        background:checked?'var(--action)':'var(--surface)',
        boxShadow:checked?'inset 0 0 0 4px var(--surface)':'var(--sh-xs)',cursor:'inherit'},...rest}),
    React.createElement('span',null,
      React.createElement('span',{style:{fontSize:'var(--t-body)',color:'var(--ink)'}},label),
      description?React.createElement('span',{style:{display:'block',fontSize:'var(--t-body-sm)',color:'var(--fg-muted)'}},description):null));
}
