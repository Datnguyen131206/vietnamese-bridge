import React from 'react';

const OVERLAYS={bottom:'var(--ov-scrim-bottom)',side:'var(--ov-scrim-side)',full:'var(--ov-scrim-full)'};

/**
 * Full-bleed hero. Overlay is mandatory: guest-submitted and winter photography
 * is unpredictably bright, and a flat 52% scrim only measures 1.90:1 over snow.
 * Use `plate` for snow and white-sky frames.
 */
export function Hero({src,alt='',overlay='bottom',align='left',minHeight='clamp(520px,72vh,760px)',children,style}){
  const plate=overlay==='plate';
  return React.createElement('div',{style:{position:'relative',minHeight,display:'flex',
    alignItems:align==='center'?'center':'flex-end',borderRadius:'var(--r-flat)',overflow:'hidden',
    background:'var(--n-200)',...style}},
    src?React.createElement('img',{src,alt,style:{position:'absolute',inset:0,width:'100%',height:'100%',objectFit:'cover'}})
      :React.createElement('span',{style:{position:'absolute',inset:0,display:'flex',alignItems:'center',
        justifyContent:'center',color:'var(--n-400)',fontSize:'var(--t-label)',letterSpacing:'var(--tr-label)',
        textTransform:'uppercase'}},'Hero photograph'),
    plate?null:React.createElement('span',{'aria-hidden':'true',style:{position:'absolute',inset:0,background:OVERLAYS[overlay]||OVERLAYS.bottom}}),
    React.createElement('div',{style:{position:'relative',width:'100%',maxWidth:'var(--w-content)',
      margin:'0 auto',padding:'var(--s-8) var(--gutter)',
      display:'flex',justifyContent:align==='center'?'center':'flex-start'}},
      React.createElement('div',{style:{maxWidth:'46rem',color:plate?'var(--ink)':'var(--fg-on-dark)',
        textAlign:align==='center'?'center':'left',
        ...(plate?{background:'var(--ov-plate-bg)',padding:'var(--s-6)',borderRadius:'var(--r-card)',
          boxShadow:'var(--sh-md)'}:null)}},children)));
}
