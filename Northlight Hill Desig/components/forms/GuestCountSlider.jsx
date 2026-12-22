import React from 'react';

/** Guest slider that warns the moment the rain plan stops seating everyone. */
export function GuestCountSlider({value=120,min=20,max=250,step=10,seatedCap=160,onChange,style}){
  const over=value>seatedCap, pct=((value-min)/(max-min))*100;
  return React.createElement('div',{style:{display:'flex',flexDirection:'column',gap:'.75rem',...style}},
    React.createElement('div',{style:{display:'flex',justifyContent:'space-between',alignItems:'baseline'}},
      React.createElement('span',{style:{fontSize:'var(--t-label)',fontWeight:'var(--w-semibold)',
        letterSpacing:'var(--tr-label)',textTransform:'uppercase',color:'var(--fg-muted)'}},'Guest count'),
      React.createElement('span',{className:'tabular',style:{fontFamily:'var(--font-body)',fontSize:'1.75rem',
        fontWeight:'var(--w-bold)',fontVariantNumeric:'tabular-nums',lineHeight:1}},value)),
    React.createElement('input',{type:'range',min,max,step,value,
      onChange:e=>onChange&&onChange(Number(e.target.value)),
      style:{width:'100%',accentColor:'var(--action)',height:'var(--tap-min)',
        background:'linear-gradient(90deg,var(--sky-200) '+pct+'%,var(--n-200) '+pct+'%)',
        borderRadius:'var(--r-pill)',appearance:'auto'}}),
    React.createElement('p',{style:{margin:0,fontSize:'var(--t-body-sm)',
      color:over?'var(--warning)':'var(--fg-muted)',display:'flex',gap:'.4rem'}},
      over?React.createElement('span',{'aria-hidden':'true'},'\u26A0'):null,
      React.createElement('span',null,over
        ?'Above '+seatedCap+' guests, the rain plan is standing-room only.'
        :'Seated indoors and out. Rain plan seats everyone.')));
}
