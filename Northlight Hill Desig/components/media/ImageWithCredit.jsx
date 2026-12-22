import React from 'react';
import {Photo} from './Photo.jsx';

/** Photo plus vendor credit — ethical, good for internal links, and vendors reshare it. */
export function ImageWithCredit({src,alt,ratio='wide',caption,credits=[],style}){
  return React.createElement('figure',{style:{margin:0,display:'flex',flexDirection:'column',gap:'.65rem',...style}},
    React.createElement(Photo,{src,alt,ratio}),
    React.createElement('figcaption',{style:{fontSize:'var(--t-body-sm)',color:'var(--fg-muted)',lineHeight:1.6}},
      caption?React.createElement('span',{style:{display:'block',color:'var(--ink)'}},caption):null,
      credits.length?React.createElement('span',null,credits.map((c,i)=>React.createElement(React.Fragment,{key:i},
        i?' \u00b7 ':'',c.role+': ',React.createElement('a',{href:c.href||'#'},c.name)))):null));
}
