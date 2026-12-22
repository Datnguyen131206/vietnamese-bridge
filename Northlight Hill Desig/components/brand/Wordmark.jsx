import React from 'react';

/**
 * Type-only wordmark. No drawn logo was supplied with the brief, so the brand
 * name is set in Bricolage Grotesque 600 at wdth 92 / opsz 14, tracking .12em —
 * the only place that family is used, loaded as a ~3 KB `?text=` subset.
 * Replace with the real mark when it exists — see readme.md § Brand assets.
 */
export function Wordmark({onDark=false,size=13,sub,children='VIETNAMESE BRIDGE EDMONTON',style,...rest}){
  const name=React.createElement('span',{style:{fontFamily:'var(--font-brand)',fontWeight:600,
    fontVariationSettings:'var(--vf-wordmark)',fontSize:size,letterSpacing:'var(--tr-wordmark)',
    textTransform:'uppercase',color:onDark?'#fff':'var(--ink)',whiteSpace:'nowrap',lineHeight:1,display:'block'}},children);
  if(!sub)return React.createElement('span',{style:{display:'inline-block',...style},...rest},name);
  return React.createElement('span',{style:{display:'inline-flex',flexDirection:'column',gap:size*0.34,...style},...rest},
    name,
    React.createElement('span',{style:{display:'block',paddingTop:size*0.3,
      borderTop:'1px solid '+(onDark?'rgba(255,255,255,.45)':'var(--n-300)'),
      fontFamily:'var(--font-body)',fontSize:Math.max(9,size*0.52),fontWeight:'var(--w-medium)',
      letterSpacing:'.22em',textTransform:'uppercase',whiteSpace:'nowrap',lineHeight:1,
      color:onDark?'rgba(255,255,255,.78)':'var(--fg-muted)'}},sub));
}
