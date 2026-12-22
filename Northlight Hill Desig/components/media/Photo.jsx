import React from 'react';

const AR={hero:'var(--ar-hero)',wide:'var(--ar-wide)',square:'var(--ar-square)',
  portrait:'var(--ar-portrait)',tall:'var(--ar-tall)',pano:'var(--ar-pano)'};

/**
 * Ratio-locked image frame — the site's main CLS defence. With no `src` it
 * renders a labelled reservation block; Vietnamese Bridge Edmonton ships only real photos
 * of the property, so the placeholder is a build-time state, never a shipped one.
 */
export function Photo({src,alt='',ratio='wide',radius='var(--r-card)',label='Photo',cover=true,style,...rest}){
  return React.createElement('div',{style:{position:'relative',width:'100%',aspectRatio:AR[ratio]||ratio,
    borderRadius:radius,overflow:'hidden',background:'var(--n-100)',...style},...rest},
    src?React.createElement('img',{src,alt,loading:'lazy',
      style:{width:'100%',height:'100%',objectFit:cover?'cover':'contain'}})
      :React.createElement('span',{style:{position:'absolute',inset:0,display:'flex',alignItems:'center',
        justifyContent:'center',gap:'.5rem',color:'var(--n-400)',fontSize:'var(--t-label)',
        letterSpacing:'var(--tr-label)',textTransform:'uppercase',
        border:'1px dashed var(--n-300)',borderRadius:'inherit'}},label));
}
