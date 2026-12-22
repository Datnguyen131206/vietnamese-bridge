import React from 'react';

const TONES={
  default:{background:'var(--bg)',color:'var(--fg)'},
  alt:{background:'var(--bg-alt)',color:'var(--fg)'},
  sky:{background:'var(--bg-sky)',color:'var(--fg)'},
  dark:{background:'var(--bg-dark)',color:'var(--fg-on-dark)'},
  darkest:{background:'var(--bg-darkest)',color:'var(--fg-on-dark)'},
};

/** Full-bleed band. Sections are separated by alternating tone, never by a rule. */
export function Section({tone='default',width='content',flush=false,children,style,...rest}){
  const w={prose:'var(--w-prose)',content:'var(--w-content)',wide:'var(--w-wide)',full:'100%'}[width]||'var(--w-content)';
  return React.createElement('section',{style:{...(TONES[tone]||TONES.default),
    paddingBlock:flush?0:'var(--section-y)',paddingInline:'var(--gutter)',borderRadius:'var(--r-flat)',...style},...rest},
    React.createElement('div',{style:{maxWidth:w,margin:'0 auto'}},children));
}
