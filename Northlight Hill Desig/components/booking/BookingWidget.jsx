import React from 'react';
import {Button} from '../core/Button.jsx';
import {Icon} from '../core/Icon.jsx';

const DOW=['S','M','T','W','T','F','S'];

/**
 * Floating date-picker card that hangs over the hero photograph. A corner disc
 * badge marks it as a tool rather than prose. Read-only preview of the calendar
 * — the real four-state grid is `AvailabilityCalendar`.
 */
export function BookingWidget({month='June 2026',days=30,startDow=1,selected=13,unavailable=[6,7,20,21,27,28],
  title='Check your date',text='One event per day. We will tell you the truth about it.',
  action='Choose date & time',onSelect,onAction,style}){
  const cells=[...Array(startDow).fill(null),...Array.from({length:days},(_,i)=>i+1)];
  return React.createElement('div',{style:{position:'relative',width:'min(430px,86vw)',background:'var(--surface)',
    borderRadius:'var(--r-card)',boxShadow:'var(--sh-lg)',padding:'var(--s-5)',display:'grid',
    gridTemplateColumns:'1fr 1.15fr',gap:'var(--s-5)',...style}},
    React.createElement('span',{style:{position:'absolute',top:'-22px',left:'var(--s-5)',width:44,height:44,
      borderRadius:'var(--r-pill)',background:'var(--sky-600)',color:'#fff',display:'inline-flex',
      alignItems:'center',justifyContent:'center',boxShadow:'var(--sh-sm)'}},
      React.createElement(Icon,{name:'calendar-days',size:20})),
    React.createElement('div',{style:{display:'flex',flexDirection:'column',gap:'.5rem',paddingTop:'1.1rem'}},
      React.createElement('h3',{style:{margin:0,fontSize:'var(--t-h4)',fontFamily:'var(--font-display)',
        fontWeight:'var(--w-semibold)'}},title),
      React.createElement('p',{style:{margin:0,fontSize:'var(--t-body-sm)',color:'var(--fg-muted)'}},text),
      React.createElement('div',{style:{marginTop:'auto',paddingTop:'var(--s-4)'}},
        React.createElement(Button,{size:'sm',onClick:onAction,style:{minWidth:0,fontSize:'var(--t-label)'}},action))),
    React.createElement('div',null,
      React.createElement('div',{style:{display:'flex',alignItems:'center',justifyContent:'space-between',
        marginBottom:'.5rem'}},
        React.createElement('span',{'aria-hidden':'true',style:{color:'var(--fg-subtle)'}},'\u2039'),
        React.createElement('span',{style:{fontSize:'var(--t-body-sm)',fontWeight:'var(--w-semibold)'}},month),
        React.createElement('span',{'aria-hidden':'true',style:{color:'var(--fg-subtle)'}},'\u203a')),
      React.createElement('div',{style:{display:'grid',gridTemplateColumns:'repeat(7,1fr)',gap:'2px',
        fontVariantNumeric:'tabular-nums'}},
        DOW.map((d,i)=>React.createElement('span',{key:'h'+i,style:{textAlign:'center',fontSize:'10px',
          letterSpacing:'.08em',color:'var(--fg-subtle)',paddingBottom:'2px'}},d)),
        cells.map((d,i)=>{
          if(d===null)return React.createElement('span',{key:'e'+i});
          const off=unavailable.includes(d), on=selected===d;
          return React.createElement('button',{key:d,onClick:()=>!off&&onSelect&&onSelect(d),disabled:off,
            'aria-label':month+' '+d+(off?' — booked':' — available'),
            style:{aspectRatio:'1/1',border:0,borderRadius:'var(--r-pill)',cursor:off?'not-allowed':'pointer',
              background:on?'var(--sky-600)':'transparent',color:on?'#fff':(off?'var(--n-300)':'var(--ink)'),
              fontFamily:'var(--font-body)',fontSize:'11px',fontWeight:on?'var(--w-semibold)':'var(--w-body)',
              textDecoration:off?'line-through':'none'}},d);}))));
}
