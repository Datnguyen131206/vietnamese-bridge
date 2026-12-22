import React from 'react';
import {Button} from '../core/Button.jsx';
import {LanguageSwitcher} from './LanguageSwitcher.jsx';
import {Wordmark} from '../brand/Wordmark.jsx';

const NAV=['Home','About','Gallery','Events','Contact'];
const EVENTS=['Weddings','Camping','Community'];

/**
 * Site header. Desktop: wordmark · nav · language · CTA. Mobile: wordmark · burger.
 * `Events` in `items` renders as a dropdown over `events`, matching the live site header.
 * Collapses to the burger layout on its own below `collapseAt` — the nav plus the language switcher
 * is wide and French runs 15–20% longer, so it cannot survive a narrow viewport.
 */
export function Header({items=NAV,events=EVENTS,active,onDark=false,overlay=false,sub,onNavigate,onBurger,compact,collapseAt=1080,style}){
  const [narrow,setNarrow]=React.useState(false);
  React.useEffect(()=>{
    const mq=window.matchMedia('(max-width:'+collapseAt+'px)');
    const on=()=>setNarrow(mq.matches);on();
    mq.addEventListener('change',on);return()=>mq.removeEventListener('change',on);
  },[collapseAt]);
  const isCompact=compact!==undefined?compact:narrow;
  return Render({items,events,active,onDark:onDark||overlay?onDark:false,overlay,sub,onNavigate,onBurger,compact:isCompact,style});
}

function Render({items,events,active,onDark,overlay,sub,onNavigate,onBurger,compact,style}){
  const fg=onDark?'#fff':'var(--ink)';
  const [evtOpen,setEvtOpen]=React.useState(false);
  return React.createElement('header',{style:{display:'flex',alignItems:'center',gap:'var(--s-6)',
    padding:overlay?'var(--s-5) var(--gutter)':'var(--s-4) var(--gutter)',
    background:(onDark||overlay)?'transparent':'var(--bg)',
    borderBottom:overlay?'none':(onDark?'1px solid rgba(255,255,255,.16)':'1px solid var(--border)'),...style}},
    React.createElement(Wordmark,{onDark,size:compact?14:17,sub}),
    compact?null:React.createElement('nav',{style:{display:'flex',gap:overlay?'2.1rem':'1.25rem',
      marginLeft:'auto',marginRight:overlay?'auto':0,whiteSpace:'nowrap'}},
      items.map(it=>{
        const linkStyle={color:fg,opacity:active===it?1:.72,fontSize:overlay?'var(--t-body)':'var(--t-body-sm)',
          fontWeight:'var(--w-medium)',textDecoration:'none',paddingBottom:overlay?7:2,
          borderBottom:active===it?'2px solid '+(onDark?'var(--sky-300)':'var(--action)'):'2px solid transparent'};
        if(it!=='Events'||!(events&&events.length))
          return React.createElement('a',{key:it,href:'#',onClick:e=>{e.preventDefault();onNavigate&&onNavigate(it);},style:linkStyle},it);
        return React.createElement('span',{key:it,style:{position:'relative',display:'inline-flex',alignItems:'center'}},
          React.createElement('button',{type:'button','aria-haspopup':'true','aria-expanded':evtOpen,
            onClick:()=>setEvtOpen(o=>!o),
            style:{...linkStyle,display:'inline-flex',alignItems:'center',gap:'.4rem',margin:0,padding:'0 0 '+(overlay?7:2)+'px',
              border:0,borderBottom:linkStyle.borderBottom,background:'none',font:'inherit',cursor:'pointer'}},it,
            React.createElement('svg',{viewBox:'0 0 256 256',fill:'currentColor','aria-hidden':'true',
              style:{width:'.72em',height:'.72em',flex:'0 0 auto',transform:evtOpen?'rotate(180deg)':'none',transition:'transform 220ms var(--e-arc)'}},
              React.createElement('path',{d:'M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z'}))),
          evtOpen?React.createElement('div',{role:'menu','aria-label':'Events',
            style:{position:'absolute',top:'calc(100% + .7rem)',left:'50%',transform:'translateX(-50%)',zIndex:120,
              display:'grid',gap:'.1rem',minWidth:'12.5rem',padding:'.35rem',background:'var(--surface)',
              border:'1px solid var(--border)',borderRadius:14,boxShadow:'var(--sh-md)',textAlign:'left'}},
            events.map(ev=>React.createElement('a',{key:ev,role:'menuitem',href:'#',
              onClick:e=>{e.preventDefault();setEvtOpen(false);onNavigate&&onNavigate(ev);},
              style:{display:'block',padding:'.55rem .8rem',borderRadius:10,color:'var(--ink)',
                fontSize:'var(--t-body-sm)',fontWeight:'var(--w-medium)',textDecoration:'none'}},ev))):null);
      })),
    React.createElement('div',{style:{display:'flex',alignItems:'center',gap:'var(--s-4)',marginLeft:compact?'auto':0}},
      (compact||overlay)?null:React.createElement(LanguageSwitcher,{onDark}),
      (overlay&&!compact)?React.createElement(Button,{variant:onDark?'inverse':'primary',size:'sm'},'Contact now'):null,
      (compact||overlay)
        ?React.createElement('button',{onClick:onBurger,'aria-label':'Open menu',
            style:{width:'var(--burger)',height:'var(--burger)',borderRadius:'var(--r-pill)',
              border:'1.5px solid '+(onDark?'var(--border-on-dark)':'var(--border-strong)'),
              background:onDark?'transparent':'var(--bg-alt)',color:fg,cursor:'pointer',
              display:'inline-flex',alignItems:'center',justifyContent:'center',flexDirection:'column',gap:4}},
            React.createElement('span',{style:{width:18,height:1.5,background:fg,display:'block'}}),
            React.createElement('span',{style:{width:18,height:1.5,background:fg,display:'block'}}))
        :React.createElement(Button,{variant:onDark?'inverse':'primary',size:'sm'},'Contact now')));
}
