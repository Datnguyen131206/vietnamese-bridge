import React from 'react';

const CORNERS={
  'bottom-right':{pos:{right:'var(--float-md)',bottom:'calc(var(--float-md) * -1)'},overhang:'bottom'},
  'bottom-left':{pos:{left:'var(--float-md)',bottom:'calc(var(--float-md) * -1)'},overhang:'bottom'},
  'top-right':{pos:{right:'var(--float-md)',top:'calc(var(--float-md) * -1)'},overhang:'top'},
  'inset-right':{pos:{right:'var(--float-md)',bottom:'var(--float-md)'},overhang:null},
  'inset-left':{pos:{left:'var(--float-md)',bottom:'var(--float-md)'},overhang:null},
};

/**
 * The composition law of v2.0: a block of media with exactly ONE card breaking
 * into its edge. One float per composition — two makes clutter, not confidence.
 * An overhanging corner reserves matching margin so the card never collides with
 * the section above or below. Below `stackAt` the float unhooks and the card
 * drops under the media, because an overlapping card on a phone is unreadable.
 */
export function FloatStack({media,card,corner='bottom-right',width='var(--float-card-w)',
  stackAt=860,gap='var(--s-6)',style}){
  const [stacked,setStacked]=React.useState(false);
  React.useEffect(()=>{
    const mq=window.matchMedia('(max-width:'+stackAt+'px)');
    const on=()=>setStacked(mq.matches);on();
    mq.addEventListener('change',on);return()=>mq.removeEventListener('change',on);
  },[stackAt]);
  if(stacked) return React.createElement('div',
    {style:{display:'flex',flexDirection:'column',gap,...style}},media,card);
  const c=CORNERS[corner]||CORNERS['bottom-right'];
  return React.createElement('div',{style:{position:'relative',
    marginBottom:card&&c.overhang==='bottom'?'var(--float-md)':undefined,
    marginTop:card&&c.overhang==='top'?'var(--float-md)':undefined,...style}},
    media,
    card?React.createElement('div',{style:{position:'absolute',width,maxWidth:'86%',zIndex:2,...c.pos}},card):null);
}
