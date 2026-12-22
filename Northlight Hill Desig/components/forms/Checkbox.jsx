import React from 'react';

/** Checkbox with a 44px tap target regardless of the 22px drawn box. */
export function Checkbox({label,description,checked,onChange,disabled=false,style,...rest}){
  return React.createElement('label',{style:{display:'flex',gap:'.85rem',alignItems:'flex-start',
    minHeight:'var(--tap-min)',padding:'.6rem 0',cursor:disabled?'not-allowed':'pointer',opacity:disabled?.5:1,...style}},
    React.createElement('input',{type:'checkbox',checked,onChange,disabled,
      style:{appearance:'none',WebkitAppearance:'none',flex:'0 0 auto',width:22,height:22,marginTop:2,
        borderRadius:'6px',border:'1.5px solid var(--border-strong)',background:checked?'var(--action)':'var(--surface)',
        boxShadow:checked?'inset 0 0 0 3px var(--surface)':'var(--sh-xs)',cursor:'inherit'},...rest}),
    React.createElement('span',null,
      React.createElement('span',{style:{fontSize:'var(--t-body)',color:'var(--ink)'}},label),
      description?React.createElement('span',{style:{display:'block',fontSize:'var(--t-body-sm)',color:'var(--fg-muted)'}},description):null));
}
