import React from 'react';

/** Pill select with a CSS chevron — the native arrow breaks the shape system. */
export function Select({options=[],error=false,disabled=false,style,...rest}){
  return React.createElement('div',{style:{position:'relative',width:'100%'}},
    React.createElement('select',{disabled,'aria-invalid':error||undefined,
      style:{appearance:'none',WebkitAppearance:'none',width:'100%',height:'var(--ctl-h)',
        padding:'0 3rem 0 1.25rem',borderRadius:'var(--r-pill)',background:'var(--surface)',color:'var(--ink)',
        fontFamily:'var(--font-body)',fontSize:'var(--t-body)',
        border:'1.5px solid '+(error?'var(--error)':'var(--border-strong)'),
        boxShadow:'var(--sh-xs)',opacity:disabled?.5:1,cursor:disabled?'not-allowed':'pointer',...style},...rest},
      options.map(o=>{const v=typeof o==='string'?o:o.value,l=typeof o==='string'?o:o.label;
        return React.createElement('option',{key:v,value:v},l);})),
    React.createElement('span',{'aria-hidden':'true',style:{position:'absolute',right:'1.4rem',top:'50%',
      width:9,height:9,marginTop:-6,borderRight:'1.5px solid var(--ink)',borderBottom:'1.5px solid var(--ink)',
      transform:'rotate(45deg)',pointerEvents:'none'}}));
}
