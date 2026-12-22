import React from 'react';

/** Single-line text input. Pill radius, n-500 border (3:1 minimum). */
export function Input({error=false,disabled=false,style,...rest}){
  return React.createElement('input',{disabled,'aria-invalid':error||undefined,style:{width:'100%',height:'var(--ctl-h)',padding:'0 1.25rem',borderRadius:'var(--r-pill)',background:'var(--surface)',color:'var(--ink)',fontFamily:'var(--font-body)',fontSize:'var(--t-body)',border:'1.5px solid '+(error?'var(--error)':'var(--border-strong)'),boxShadow:'var(--sh-xs)',opacity:disabled?.5:1,transition:'border-color var(--d-fast) var(--e-out)'},...rest});
}
