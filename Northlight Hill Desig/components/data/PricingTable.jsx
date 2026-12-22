import React from 'react';

/** Season × day-of-week price matrix. Peak cells wash --ember-100. +GST is stated. */
export function PricingTable({seasons=[],days=[],prices={},peak=[],note='All rates +GST. One event per day.',style}){
  const cell={padding:'.9rem 1rem',fontSize:'var(--t-body-sm)',borderBottom:'1px solid var(--border)'};
  return React.createElement('div',{style},
    React.createElement('table',{style:{width:'100%',borderCollapse:'collapse',borderRadius:'var(--r-flat)'}},
      React.createElement('thead',null,React.createElement('tr',null,
        React.createElement('th',{style:{...cell,textAlign:'left',fontSize:'var(--t-label)',
          letterSpacing:'var(--tr-label)',textTransform:'uppercase',color:'var(--fg-muted)',
          borderBottom:'1.5px solid var(--ink)'}},'Season'),
        days.map(d=>React.createElement('th',{key:d,scope:'col',style:{...cell,textAlign:'right',
          fontSize:'var(--t-label)',letterSpacing:'var(--tr-label)',textTransform:'uppercase',
          color:'var(--fg-muted)',borderBottom:'1.5px solid var(--ink)',whiteSpace:'nowrap'}},d)))),
      React.createElement('tbody',null,
        seasons.map(s=>React.createElement('tr',{key:s},
          React.createElement('th',{scope:'row',style:{...cell,textAlign:'left',fontWeight:'var(--w-semibold)'}},s),
          days.map(d=>{const isPeak=peak.some(p=>p[0]===s&&p[1]===d);
            return React.createElement('td',{key:d,className:'tabular',
              style:{...cell,textAlign:'right',fontVariantNumeric:'tabular-nums',
                fontWeight:'var(--w-semibold)',background:isPeak?'var(--ember-100)':'transparent',
                color:isPeak?'var(--ember-700)':'var(--ink)'}},prices[s+'|'+d]||'\u2014');}))))),
    note?React.createElement('p',{style:{margin:'.9rem 0 0',fontSize:'var(--t-body-sm)',color:'var(--fg-muted)'}},note):null);
}
