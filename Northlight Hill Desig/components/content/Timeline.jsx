import React from 'react';

/** Sample day schedule. Vertical on mobile, horizontal from md up. */
export function Timeline({items=[],horizontal=false,style}){
  return React.createElement('ol',{style:{listStyle:'none',margin:0,padding:0,display:horizontal?'grid':'flex',
    gridTemplateColumns:horizontal?'repeat('+items.length+',1fr)':undefined,
    flexDirection:horizontal?undefined:'column',gap:horizontal?'var(--s-4)':0,...style}},
    items.map((it,i)=>React.createElement('li',{key:i,style:horizontal
      ?{borderTop:'1.5px solid var(--sky-300)',paddingTop:'var(--s-4)'}
      :{display:'grid',gridTemplateColumns:'5.5rem 1fr',gap:'var(--s-4)',
        paddingBlock:'var(--s-4)',borderTop:i?'1px solid var(--border)':'1.5px solid var(--sky-300)'}},
      React.createElement('span',{className:'tabular',style:{fontWeight:'var(--w-semibold)',
        fontVariantNumeric:'tabular-nums',color:'var(--sky-700)',display:'block',
        marginBottom:horizontal?'.4rem':0}},it.time),
      React.createElement('span',null,
        React.createElement('span',{style:{display:'block',fontWeight:'var(--w-semibold)'}},it.title),
        it.note?React.createElement('span',{style:{display:'block',fontSize:'var(--t-body-sm)',color:'var(--fg-muted)'}},it.note):null))));
}
