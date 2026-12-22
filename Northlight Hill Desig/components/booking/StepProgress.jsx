import React from 'react';

/** Four-step booking progress. The running total sits beside it, never hidden. */
export function StepProgress({steps=[],current=0,total,onStep,style}){
  return React.createElement('div',{style:{display:'flex',alignItems:'center',gap:'var(--s-5)',
    flexWrap:'wrap',justifyContent:'space-between',...style}},
    React.createElement('ol',{style:{listStyle:'none',display:'flex',gap:'var(--s-4)',margin:0,padding:0,flexWrap:'wrap'}},
      steps.map((s,i)=>React.createElement('li',{key:s,style:{display:'flex',alignItems:'center',gap:'.6rem'}},
        React.createElement('button',{onClick:()=>onStep&&onStep(i),'aria-current':i===current?'step':undefined,
          style:{display:'flex',alignItems:'center',gap:'.6rem',background:'none',border:0,padding:0,
            cursor:onStep?'pointer':'default',fontFamily:'var(--font-body)'}},
          React.createElement('span',{style:{width:30,height:30,borderRadius:'var(--r-pill)',flex:'0 0 auto',
            display:'inline-flex',alignItems:'center',justifyContent:'center',fontSize:'var(--t-label)',
            fontWeight:'var(--w-semibold)',fontVariantNumeric:'tabular-nums',
            background:i<=current?'var(--action)':'var(--n-100)',color:i<=current?'#fff':'var(--fg-muted)'}},i+1),
          React.createElement('span',{style:{fontSize:'var(--t-body-sm)',whiteSpace:'nowrap',
            fontWeight:i===current?'var(--w-semibold)':'var(--w-body)',
            color:i===current?'var(--ink)':'var(--fg-muted)'}},s)),
        i<steps.length-1?React.createElement('span',{'aria-hidden':'true',
          style:{width:24,height:1,background:'var(--border)'}}):null))),
    total!=null?React.createElement('span',{className:'tabular',style:{fontFamily:'var(--font-body)',
      fontSize:'var(--t-h3)',fontWeight:'var(--w-bold)',fontVariantNumeric:'tabular-nums'}},total):null);
}
