import React from 'react';

/**
 * The two-line hero headline. One word — and only one — is set in Newsreader's
 * drawn italic in sky-700 to carry the emphasis. Never a second family, never a
 * script face, never a fake slant.
 */
export function DisplayHeadline({lead,accent,trail,as='h1',size='var(--t-display)',
  align='start',tone='ink',style,...rest}){
  const dark=tone==='dark';
  return React.createElement(as,{style:{fontFamily:'var(--font-display)',fontSize:size,
    lineHeight:'var(--lh-display)',letterSpacing:'var(--tr-display)',
    fontWeight:'var(--w-display)',fontVariationSettings:'var(--vf-display)',
    color:dark?'var(--fg-on-dark)':'var(--fg)',textAlign:align,textWrap:'balance',
    margin:0,maxWidth:'16ch',...style},...rest},
    lead,
    accent?React.createElement('span',{style:{fontWeight:'var(--w-display-accent)',
      fontStyle:'italic',fontVariationSettings:'var(--vf-display-accent)',
      color:dark?'var(--sky-300)':'var(--sky-700)'}},' '+accent):null,
    trail?' '+trail:null);
}
