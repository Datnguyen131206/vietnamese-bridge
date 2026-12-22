import React from 'react';

/** Quote + who, what event, when, and where the review came from. */
export function TestimonialCard({quote,name,event,date,source,style}){
  return React.createElement('figure',{style:{margin:0,background:'var(--surface)',border:'1px solid var(--border)',
    borderRadius:'var(--r-card)',padding:'var(--s-5)',display:'flex',flexDirection:'column',gap:'var(--s-4)',
    boxShadow:'var(--sh-sm)',...style}},
    React.createElement('blockquote',{style:{margin:0,fontFamily:'var(--font-display)',fontSize:'var(--t-h3)',
      lineHeight:'var(--lh-h3)',fontWeight:'var(--w-medium)',fontVariationSettings:'var(--vf-heading)'}},quote),
    React.createElement('figcaption',{style:{fontSize:'var(--t-body-sm)',color:'var(--fg-muted)',
      display:'flex',flexWrap:'wrap',gap:'.4rem',marginTop:'auto'}},
      React.createElement('span',{style:{color:'var(--ink)',fontWeight:'var(--w-semibold)'}},name),
      React.createElement('span',null,'\u00b7 '+event),
      React.createElement('span',null,'\u00b7 '+date),
      source?React.createElement('span',null,'\u00b7 '+source):null));
}
