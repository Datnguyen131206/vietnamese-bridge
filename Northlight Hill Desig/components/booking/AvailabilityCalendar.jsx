import React from 'react';

const STATES={
  available:{bg:'var(--available-bg)',fg:'var(--available)',label:'Available',mark:'\u25CB'},
  holding:{bg:'var(--holding-bg)',fg:'var(--holding)',label:'On hold',mark:'\u25D1'},
  booked:{bg:'var(--booked-bg)',fg:'var(--n-700)',label:'Booked',mark:'\u25CF'},
  closed:{bg:'var(--n-50)',fg:'var(--closed)',label:'Closed',mark:'\u2014'},
};
const DOW=['Mo','Tu','We','Th','Fr','Sa','Su'];

/** Month grid. Every state carries colour AND a label AND a glyph. */
export function AvailabilityCalendar({month='June 2026',startDow=0,days=30,statuses={},onSelect,selected,style}){
  const cells=[...Array(startDow).fill(null),...Array.from({length:days},(_,i)=>i+1)];
  return React.createElement('div',{style:{...style}},
    React.createElement('div',{style:{display:'flex',justifyContent:'space-between',alignItems:'center',
      marginBottom:'var(--s-4)'}},
      React.createElement('h3',{style:{margin:0,fontSize:'var(--t-h4)',fontFamily:'var(--font-display)'}},month),
      React.createElement('div',{style:{display:'flex',gap:'1rem',flexWrap:'wrap'}},
        Object.entries(STATES).map(([k,s])=>React.createElement('span',{key:k,
          style:{display:'inline-flex',alignItems:'center',gap:'.35rem',fontSize:'var(--t-label)',
            color:'var(--fg-muted)',textTransform:'uppercase',letterSpacing:'var(--tr-label)'}},
          React.createElement('span',{'aria-hidden':'true',style:{color:s.fg}},s.mark),s.label)))),
    React.createElement('div',{role:'grid',style:{display:'grid',gridTemplateColumns:'repeat(7,1fr)',gap:'.35rem'}},
      DOW.map(d=>React.createElement('div',{key:d,role:'columnheader',
        style:{textAlign:'center',fontSize:'var(--t-label)',letterSpacing:'var(--tr-label)',
          textTransform:'uppercase',color:'var(--fg-muted)',paddingBottom:'.35rem'}},d)),
      cells.map((d,i)=>{
        if(d===null)return React.createElement('div',{key:'e'+i});
        const st=STATES[statuses[d]||'available'], on=selected===d;
        return React.createElement('button',{key:d,onClick:()=>onSelect&&onSelect(d),
          'aria-label':d+' \u2014 '+st.label,'aria-pressed':on,
          style:{minHeight:'var(--tap-min)',borderRadius:'var(--r-card)',background:st.bg,color:st.fg,
            border:on?'2px solid var(--action)':'1px solid transparent',cursor:'pointer',
            display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',gap:'.1rem',
            fontFamily:'var(--font-body)',fontVariantNumeric:'tabular-nums',padding:'.4rem .2rem'}},
          React.createElement('span',{style:{fontSize:'var(--t-body-sm)',fontWeight:'var(--w-semibold)'}},d),
          React.createElement('span',{'aria-hidden':'true',style:{fontSize:'.6rem',lineHeight:1}},st.mark));})));
}
