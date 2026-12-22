import React from 'react';

/** Policies/FAQ accordion. Anchor ids per item, +/− affordance, multi-open. */
export function Accordion({items=[],defaultOpen=[],style}){
  const [open,setOpen]=React.useState(()=>new Set(defaultOpen));
  const toggle=id=>setOpen(prev=>{const n=new Set(prev);n.has(id)?n.delete(id):n.add(id);return n;});
  return React.createElement('div',{style:{borderTop:'1px solid var(--border)',...style}},
    items.map(it=>{const isOpen=open.has(it.id);
      return React.createElement('div',{key:it.id,id:it.id,style:{borderBottom:'1px solid var(--border)'}},
        React.createElement('h4',{style:{margin:0}},
          React.createElement('button',{onClick:()=>toggle(it.id),'aria-expanded':isOpen,
            style:{width:'100%',display:'flex',alignItems:'center',gap:'var(--s-4)',justifyContent:'space-between',
              background:'none',border:0,padding:'1.15rem 0',cursor:'pointer',textAlign:'left',
              fontFamily:'var(--font-body)',fontSize:'var(--t-h4)',fontWeight:'var(--w-bold)',color:'var(--ink)'}},
            React.createElement('span',null,it.q),
            React.createElement('span',{'aria-hidden':'true',style:{flex:'0 0 auto',width:32,height:32,
              borderRadius:'var(--r-pill)',border:'1.5px solid var(--border-strong)',display:'inline-flex',
              alignItems:'center',justifyContent:'center',fontSize:'1.1rem',lineHeight:1}},isOpen?'\u2212':'+'))),
        isOpen?React.createElement('div',{style:{paddingBottom:'1.25rem',maxWidth:'var(--w-prose)',
          color:'var(--fg-muted)',fontSize:'var(--t-body)'}},it.a):null);}));
}
