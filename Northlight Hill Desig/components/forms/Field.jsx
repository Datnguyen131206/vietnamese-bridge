import React from 'react';

/** Label + control + hint/error wrapper. Labels are always visible above. */
export function Field({label,htmlFor,hint,error,required=false,children,style,...rest}){
  return React.createElement('div',{style:{display:'flex',flexDirection:'column',gap:'.4rem',...style},...rest},
    React.createElement('label',{htmlFor,style:{fontSize:'var(--t-label)',fontWeight:'var(--w-semibold)',
      letterSpacing:'var(--tr-label)',textTransform:'uppercase',color:'var(--fg-muted)'}},label,
      required?React.createElement('span',{style:{color:'var(--error)',marginLeft:4}},'*'):null),
    children,
    error?React.createElement('p',{style:{display:'flex',gap:'.4rem',alignItems:'flex-start',color:'var(--error)',
      fontSize:'var(--t-body-sm)',margin:0}},
      React.createElement('span',{'aria-hidden':'true'},'\u26A0'),React.createElement('span',null,error))
    :(hint?React.createElement('p',{style:{color:'var(--fg-muted)',fontSize:'var(--t-body-sm)',margin:0}},hint):null));
}
