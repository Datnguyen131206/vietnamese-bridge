import React from 'react';

/** Us-versus-them sales table. Our column is washed sky-100. */
export function ComparisonTable({rows=[],columns=['Vietnamese Bridge Edmonton','Banquet hall','Out-of-town venue'],ourIndex=0,style}){
  const cell={padding:'.9rem 1rem',fontSize:'var(--t-body-sm)',borderBottom:'1px solid var(--border)',verticalAlign:'top'};
  return React.createElement('table',{style:{width:'100%',borderCollapse:'collapse',...style}},
    React.createElement('thead',null,React.createElement('tr',null,
      React.createElement('th',{style:{...cell,borderBottom:'1.5px solid var(--ink)'}}),
      columns.map((c,i)=>React.createElement('th',{key:c,scope:'col',
        style:{...cell,textAlign:'left',borderBottom:'1.5px solid var(--ink)',
          background:i===ourIndex?'var(--sky-100)':'transparent',
          fontFamily:'var(--font-display)',fontSize:'var(--t-h4)',fontWeight:'var(--w-semibold)'}},c)))),
    React.createElement('tbody',null,
      rows.map((r,i)=>React.createElement('tr',{key:i},
        React.createElement('th',{scope:'row',style:{...cell,textAlign:'left',fontSize:'var(--t-label)',
          letterSpacing:'var(--tr-label)',textTransform:'uppercase',color:'var(--fg-muted)',whiteSpace:'nowrap'}},r.label),
        r.values.map((v,j)=>React.createElement('td',{key:j,
          style:{...cell,background:j===ourIndex?'var(--sky-100)':'transparent',
            fontWeight:j===ourIndex?'var(--w-semibold)':'var(--w-body)'}},v))))));
}
