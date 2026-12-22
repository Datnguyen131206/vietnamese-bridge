import React from 'react';

/** Multi-line input. Uses the CONTAINER radius, not pill. */
export function Textarea({error=false,disabled=false,rows=4,style,...rest}){
  return React.createElement('textarea',{rows,disabled,'aria-invalid':error||undefined,
    style:{width:'100%',padding:'1rem 1.25rem',borderRadius:'var(--r-card)',background:'var(--surface)',
      color:'var(--ink)',fontFamily:'var(--font-body)',fontSize:'var(--t-body)',lineHeight:'var(--lh-body)',
      border:'1.5px solid '+(error?'var(--error)':'var(--border-strong)'),boxShadow:'var(--sh-xs)',
      opacity:disabled?.5:1,resize:'vertical',...style},...rest});
}
