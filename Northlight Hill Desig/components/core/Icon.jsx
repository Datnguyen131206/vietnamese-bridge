import React from 'react';

/**
 * Lucide glyph wrapper. Lucide is loaded from CDN (see readme § ICONOGRAPHY);
 * this component just places the placeholder and asks Lucide to draw it.
 * Stroke is locked to 1.5 and colour follows currentColor.
 */
export function Icon({name,size=20,strokeWidth=1.5,style,...rest}){
  const ref=React.useRef(null);
  React.useEffect(()=>{
    const draw=()=>{const el=ref.current;
      if(el&&window.lucide&&el.getAttribute('data-lucide'))window.lucide.createIcons({attrs:{'stroke-width':strokeWidth},nameAttr:'data-lucide'});};
    draw();
    if(!window.lucide){const t=setInterval(()=>{if(window.lucide){draw();clearInterval(t);}},120);
      return()=>clearInterval(t);}
  },[name,strokeWidth]);
  return React.createElement('i',{ref,'data-lucide':name,'aria-hidden':'true',
    style:{display:'inline-flex',width:size,height:size,flex:'0 0 auto',...style},...rest});
}
