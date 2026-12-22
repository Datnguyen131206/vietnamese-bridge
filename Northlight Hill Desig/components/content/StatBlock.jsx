import React from 'react';

/** Big tabular number + small label. Numbers earn trust faster than adjectives. */
export function StatBlock({value,label,note,onDark=false,align='left',style}){
  return React.createElement('div',{style:{textAlign:align,...style}},
    React.createElement('div',{style:{fontFamily:'var(--font-display)',fontSize:'var(--t-data-lg)',
      fontWeight:'var(--w-semibold)',lineHeight:1,letterSpacing:'var(--tr-display)',
      fontVariantNumeric:'tabular-nums',color:onDark?'#fff':'var(--ink)'}},value),
    React.createElement('div',{style:{marginTop:'.5rem',fontSize:'var(--t-label)',letterSpacing:'var(--tr-label)',
      textTransform:'uppercase',fontWeight:'var(--w-semibold)',color:onDark?'var(--sky-300)':'var(--fg-muted)'}},label),
    note?React.createElement('div',{style:{marginTop:'.3rem',fontSize:'var(--t-body-sm)',
      color:onDark?'var(--fg-on-dark-muted)':'var(--fg-muted)'}},note):null);
}
