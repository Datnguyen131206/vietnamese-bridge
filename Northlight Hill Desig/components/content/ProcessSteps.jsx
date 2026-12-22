import React from 'react';

/** Numbered how-it-works row. Big numeral, title, one line. */
export function ProcessSteps({steps=[],onDark=false,style}){
  return React.createElement('ol',{style:{listStyle:'none',margin:0,padding:0,display:'grid',
    gridTemplateColumns:'repeat(auto-fit,minmax(200px,1fr))',gap:'var(--s-6)',...style}},
    steps.map((s,i)=>React.createElement('li',{key:i,style:{display:'flex',flexDirection:'column',gap:'.55rem'}},
      React.createElement('span',{className:'tabular',style:{fontFamily:'var(--font-display)',fontSize:'2.25rem',
        fontWeight:'var(--w-semibold)',lineHeight:1,color:onDark?'var(--sky-300)':'var(--sky-400)',
        fontVariantNumeric:'tabular-nums'}},String(i+1).padStart(2,'0')),
      React.createElement('h4',{style:{margin:0,color:onDark?'#fff':'var(--ink)'}},s.title),
      React.createElement('p',{style:{margin:0,fontSize:'var(--t-body-sm)',
        color:onDark?'var(--fg-on-dark-muted)':'var(--fg-muted)'}},s.text))));
}
