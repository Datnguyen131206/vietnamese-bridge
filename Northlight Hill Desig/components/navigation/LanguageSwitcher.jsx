import React from 'react';

const LANGS=[{code:'en',label:'English'},{code:'fr',label:'Fran\u00e7ais'},{code:'vi',label:'Ti\u1ebfng Vi\u1ec7t'},{code:'zh',label:'\u4e2d\u6587'}];

/** Language names are written in their own language. Never flags. */
export function LanguageSwitcher({value='en',onChange,onDark=false,style}){
  return React.createElement('div',{role:'group','aria-label':'Language',
    style:{display:'flex',alignItems:'center',gap:'.55rem',...style}},
    LANGS.map((l,i)=>React.createElement(React.Fragment,{key:l.code},
      i?React.createElement('span',{'aria-hidden':'true',style:{color:onDark?'rgba(255,255,255,.35)':'var(--n-300)'}},'\u00b7'):null,
      React.createElement('button',{onClick:()=>onChange&&onChange(l.code),lang:l.code,
        style:{background:'none',border:0,padding:'.25rem 0',cursor:'pointer',fontFamily:'var(--font-body)',
          fontSize:'var(--t-body-sm)',color:onDark?'#fff':'var(--ink)',whiteSpace:'nowrap',
          opacity:value===l.code?1:.6,fontWeight:value===l.code?'var(--w-semibold)':'var(--w-body)',
          textDecoration:value===l.code?'underline':'none',textUnderlineOffset:'.2em'}},l.label))));
}
