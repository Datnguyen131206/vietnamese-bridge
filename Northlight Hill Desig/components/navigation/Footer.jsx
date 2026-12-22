import React from 'react';
import {LanguageSwitcher} from './LanguageSwitcher.jsx';
import {Wordmark} from '../brand/Wordmark.jsx';

const COLS=[
  {title:'Explore',items:['Home','Weddings','Camping','Community','About','Contact']},
  {title:'Visit',items:['Vietnamese Community Bridge Society of Edmonton','#4 24311 Twp Rd 552','Sturgeon County, AB','Site visits by appointment']},
  {title:'Good to Know',items:['Booking & Deposits','Cancellation & Weather','Accessibility','Privacy','FAQ']},
  {title:'Contact',items:['hello@vbedmonton.ca','780 555 0142']},
];

/** Four-column dark footer. */
export function Footer({columns=COLS,lang='en',onLang,style}){
  const link={color:'var(--fg-on-dark-muted)',textDecoration:'none',fontSize:'var(--t-body-sm)',lineHeight:1.9,display:'block'};
  return React.createElement('footer',{style:{background:'var(--bg-dark)',color:'var(--fg-on-dark)',
    padding:'var(--s-8) var(--gutter) var(--s-6)',...style}},
    React.createElement('div',{style:{maxWidth:'var(--w-content)',margin:'0 auto',display:'grid',
      gridTemplateColumns:'repeat(auto-fit,minmax(180px,1fr))',gap:'var(--s-6)'}},
      columns.map(c=>React.createElement('div',{key:c.title},
        React.createElement('p',{style:{fontSize:'var(--t-label)',letterSpacing:'var(--tr-eyebrow)',
          textTransform:'uppercase',color:'var(--sky-300)',margin:'0 0 .8rem',fontWeight:'var(--w-semibold)'}},c.title),
        c.items.map(i=>React.createElement('a',{key:i,href:'#',style:link},i)))),
      React.createElement('div',null,
        React.createElement('p',{style:{fontSize:'var(--t-label)',letterSpacing:'var(--tr-eyebrow)',
          textTransform:'uppercase',color:'var(--sky-300)',margin:'0 0 .8rem',fontWeight:'var(--w-semibold)'}},'Newsletter'),
        React.createElement('p',{style:{...link,marginBottom:'1rem'}},'Dates, weather notes, and open Saturdays. Once a month.'),
        React.createElement(LanguageSwitcher,{value:lang,onChange:onLang,onDark:true}))),
    React.createElement('div',{style:{maxWidth:'var(--w-content)',margin:'var(--s-6) auto 0',paddingTop:'var(--s-4)',
      borderTop:'1px solid rgba(255,255,255,.16)',display:'flex',justifyContent:'space-between',
      alignItems:'center',flexWrap:'wrap',gap:'1rem'}},
      React.createElement(Wordmark,{onDark:true,size:13}),
      React.createElement('span',{style:{fontSize:'var(--t-body-sm)',color:'var(--fg-on-dark-muted)'}},
        '\u00a9 2026 Vietnamese Community Bridge Society of Edmonton \u00b7 Treaty 6 Territory')));
}
