import React from 'react';

/** Tick grid of add-ons with prices shown up front. Feeds the calculator. */
export function AddOnPicker({options=[],value=[],onChange,style}){
  const toggle=id=>{const set=new Set(value);set.has(id)?set.delete(id):set.add(id);onChange&&onChange([...set]);};
  return React.createElement('div',{style:{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))',
    gap:'var(--s-3)',...style}},
    options.map(o=>{const on=value.includes(o.id);
      return React.createElement('button',{key:o.id,onClick:()=>toggle(o.id),'aria-pressed':on,
        style:{display:'flex',alignItems:'center',gap:'.85rem',textAlign:'left',cursor:'pointer',
          minHeight:'var(--tap-min)',padding:'var(--s-4)',borderRadius:'var(--r-card)',
          background:on?'var(--sky-100)':'var(--surface)',
          border:'1.5px solid '+(on?'var(--action)':'var(--border)'),
          fontFamily:'var(--font-body)',color:'var(--ink)',
          transition:'background var(--d-fast) var(--e-out),border-color var(--d-fast) var(--e-out)'}},
        React.createElement('span',{'aria-hidden':'true',style:{flex:'0 0 auto',width:22,height:22,borderRadius:6,
          border:'1.5px solid '+(on?'var(--action)':'var(--border-strong)'),background:on?'var(--action)':'transparent',
          color:'#fff',display:'inline-flex',alignItems:'center',justifyContent:'center',fontSize:'.75rem'}},on?'\u2713':''),
        React.createElement('span',{style:{display:'flex',flexDirection:'column',gap:'.15rem',minWidth:0}},
          React.createElement('span',{style:{fontWeight:'var(--w-semibold)',fontSize:'var(--t-body-sm)'}},o.label),
          React.createElement('span',{className:'tabular',style:{fontSize:'var(--t-body-sm)',color:'var(--fg-muted)',
            fontVariantNumeric:'tabular-nums'}},o.price)));}));
}
