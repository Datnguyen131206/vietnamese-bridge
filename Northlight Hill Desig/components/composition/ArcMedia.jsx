import React from 'react';

const ARCS={left:'var(--r-arc-left)',right:'var(--r-arc-right)',top:'var(--r-arc-top)',
  soft:'var(--r-arc-soft)',leaf:'var(--r-arc-leaf)',hero:'var(--r-hero-arc)'};

/**
 * A photograph behind one swept edge. The arc is the system's signature shape and
 * this is the only sanctioned way to apply it: an image, a locked ratio token, a
 * radius token. Text containers never take an arc.
 */
export function ArcMedia({src,alt='',arc='soft',ratio='var(--ar-wide)',overlay=null,
  caption,label='Photograph',children,style,...rest}){
  const frame={position:'relative',aspectRatio:ratio,overflow:'hidden',background:'var(--n-200)',
    borderRadius:ARCS[arc]||ARCS.soft,...style};
  return React.createElement('figure',{style:{margin:0},...rest},
    React.createElement('div',{style:frame},
      src?React.createElement('img',{src,alt,loading:'lazy',
        style:{width:'100%',height:'100%',objectFit:'cover'}})
       :React.createElement('span',{style:{position:'absolute',inset:0,display:'flex',alignItems:'center',
        justifyContent:'center',color:'var(--n-500)',fontFamily:'var(--font-mono)',fontSize:'var(--t-label)',
        letterSpacing:'var(--tr-label)',textTransform:'uppercase'}},label),
      overlay?React.createElement('span',{'aria-hidden':'true',
        style:{position:'absolute',inset:0,background:overlay}}):null,
      children),
    caption?React.createElement('figcaption',{style:{marginTop:'var(--s-3)',fontSize:'var(--t-body-sm)',
      color:'var(--fg-muted)'}},caption):null);
}
