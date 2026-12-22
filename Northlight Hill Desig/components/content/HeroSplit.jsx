import React from 'react';

const CLIP_ID='nlh-hero-sweep';
/** Leftmost point of the sweep, in fractions of the hero width. */
const SWEEP_WAIST=0.395;

/**
 * Split hero: copy on a light field at left, a full-height photograph swept in
 * from the right behind a single S-curve. The curve is an SVG clip path in
 * objectBoundingBox units, so it holds its shape at any width — the photograph
 * is masked, the band itself is still structurally flat.
 *
 * The copy column is capped at 36% so it can never cross the sweep's waist
 * (`SWEEP_WAIST` = 0.395); below `stackAt` the two stop competing entirely and
 * the layout becomes a photo band above the copy. Copy therefore never lands on
 * the photograph and no scrim is needed — which is the whole premise of this
 * pattern. Use `Hero` when copy must sit ON an image; that case needs a scrim.
 *
 * The header belongs INSIDE this component (`header` prop) so it sits on the
 * photograph rather than above it.
 */
export function HeroSplit({src,alt='',minHeight='clamp(660px,92vh,1000px)',overlay=null,
  header,children,aside,footerBar,arrows=false,stackAt=1100,style}){
  const [stacked,setStacked]=React.useState(false);
  React.useEffect(()=>{
    const mq=window.matchMedia('(max-width:'+stackAt+'px)');
    const on=()=>setStacked(mq.matches);on();
    mq.addEventListener('change',on);return()=>mq.removeEventListener('change',on);
  },[stackAt]);

  const defs=React.createElement('svg',{width:0,height:0,'aria-hidden':'true',style:{position:'absolute'}},
    React.createElement('defs',null,
      React.createElement('clipPath',{id:CLIP_ID,clipPathUnits:'objectBoundingBox'},
        React.createElement('path',{d:'M1,0 L0.575,0 C0.505,0.10 0.398,0.22 '+SWEEP_WAIST+',0.415 C0.392,0.605 0.487,0.755 0.532,1 L1,1 Z'}))));

  const photo=(clip)=>React.createElement('div',{style:{position:'absolute',inset:0,
    clipPath:clip?'url(#'+CLIP_ID+')':undefined,background:'var(--n-200)'}},
    src?React.createElement('img',{src,alt,style:{width:'100%',height:'100%',objectFit:'cover'}})
      :React.createElement('span',{style:{position:'absolute',inset:0,display:'flex',alignItems:'center',
        justifyContent:clip?'flex-end':'center',paddingRight:clip?'8%':0,color:'var(--n-400)',
        fontSize:'var(--t-label)',letterSpacing:'var(--tr-label)',textTransform:'uppercase'}},'Hero photograph'),
    overlay?React.createElement('span',{'aria-hidden':'true',style:{position:'absolute',inset:0,background:overlay}}):null);

  const rail=arrows?React.createElement('div',{style:{position:'absolute',right:'clamp(.75rem,1.6vw,1.5rem)',
    top:'50%',transform:'translateY(-50%)',zIndex:3,display:'flex',flexDirection:'column',gap:'.6rem'}},
    [['\u2191','Previous'],['\u2193','Next']].map(([g,l])=>React.createElement('button',{key:l,'aria-label':l,
      style:{width:52,height:52,borderRadius:'var(--r-pill)',border:'1.5px solid rgba(255,255,255,.65)',
        background:'rgba(255,255,255,.14)',color:'#fff',cursor:'pointer',fontSize:'1.1rem'}},g))):null;

  if(stacked){
    return React.createElement('div',{style:{background:'var(--bg)',borderRadius:'var(--r-flat)',...style}},
      defs,
      header?React.createElement('div',{style:{position:'relative',zIndex:4}},header):null,
      React.createElement('div',{style:{position:'relative',width:'100%',aspectRatio:'var(--ar-hero)',
        maxHeight:'52vh',overflow:'hidden'}},
        photo(false),rail,
        aside?React.createElement('div',{style:{position:'absolute',right:'var(--s-4)',bottom:'var(--s-4)',
          zIndex:3}},aside):null),
      React.createElement('div',{style:{maxWidth:'var(--w-content)',margin:'0 auto',
        padding:'var(--s-7) var(--gutter) var(--s-6)'}},children),
      footerBar?React.createElement('div',{style:{maxWidth:'var(--w-content)',margin:'0 auto',
        padding:'0 var(--gutter) var(--s-7)'}},footerBar):null);
  }

  return React.createElement('div',{style:{position:'relative',minHeight,background:'var(--bg)',
    borderRadius:'var(--r-flat)',overflow:'hidden',...style}},
    defs,photo(true),
    aside?React.createElement('div',{style:{position:'absolute',right:'clamp(1rem,3vw,3rem)',
      bottom:'clamp(1.5rem,5vh,4rem)',zIndex:3}},aside):null,
    rail,
    header?React.createElement('div',{style:{position:'absolute',top:0,left:0,right:0,zIndex:4}},header):null,
    React.createElement('div',{style:{position:'relative',zIndex:2,maxWidth:'var(--w-wide)',margin:'0 auto',
      padding:'clamp(7rem,13vh,10.5rem) var(--gutter) var(--s-9)',minHeight,display:'flex',
      flexDirection:'column',justifyContent:'center',pointerEvents:'none'}},
      React.createElement('div',{style:{maxWidth:'min(42rem,36%)',pointerEvents:'auto'}},children)),
    footerBar?React.createElement('div',{style:{position:'absolute',left:0,bottom:'clamp(1rem,3vh,2.5rem)',
      zIndex:3,width:'min(52%,760px)',paddingLeft:'var(--gutter)',pointerEvents:'auto'}},footerBar):null);
}
