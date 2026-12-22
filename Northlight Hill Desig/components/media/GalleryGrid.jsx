import React from 'react';
import {Photo} from './Photo.jsx';

/** Masonry-ish gallery with a keyboard-navigable lightbox. */
export function GalleryGrid({items=[],columns=3,style}){
  const [open,setOpen]=React.useState(-1);
  React.useEffect(()=>{
    if(open<0)return;
    const h=e=>{if(e.key==='Escape')setOpen(-1);
      if(e.key==='ArrowRight')setOpen(i=>(i+1)%items.length);
      if(e.key==='ArrowLeft')setOpen(i=>(i-1+items.length)%items.length);};
    window.addEventListener('keydown',h);return()=>window.removeEventListener('keydown',h);
  },[open,items.length]);
  return React.createElement('div',null,
    React.createElement('div',{style:{display:'grid',gridTemplateColumns:'repeat('+columns+',1fr)',gap:'var(--s-3)',...style}},
      items.map((it,i)=>React.createElement('button',{key:i,onClick:()=>setOpen(i),'aria-label':'Open '+(it.alt||'image'),
        style:{padding:0,border:0,background:'none',cursor:'pointer',borderRadius:'var(--r-card)',overflow:'hidden'}},
        React.createElement(Photo,{src:it.src,alt:it.alt,ratio:it.ratio||'square',label:it.label||'Photo'})))),
    open>=0?React.createElement('div',{role:'dialog','aria-modal':'true',onClick:()=>setOpen(-1),
      style:{position:'fixed',inset:0,background:'rgba(10,46,61,.94)',zIndex:60,display:'flex',
        flexDirection:'column',alignItems:'center',justifyContent:'center',gap:'var(--s-4)',padding:'var(--gutter)'}},
      React.createElement('div',{style:{width:'min(900px,90vw)'}},
        React.createElement(Photo,{src:items[open].src,alt:items[open].alt,ratio:'wide',label:'Photo'})),
      React.createElement('p',{style:{color:'var(--fg-on-dark-muted)',fontSize:'var(--t-body-sm)',margin:0}},
        (items[open].caption||items[open].alt||'')+'  \u00b7  '+(open+1)+' / '+items.length+'  \u00b7  Esc to close')):null);
}
