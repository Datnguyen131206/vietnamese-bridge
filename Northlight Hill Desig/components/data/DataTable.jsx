import React from 'react';

/**
 * Technical spec table. Zebra rows, no vertical rules, sticky header, tabular
 * numerals, square corners (STRUCTURAL tier). On mobile it becomes stacked
 * label/value pairs — never a horizontal scroller.
 */
export function DataTable({columns=[],rows=[],stacked=false,caption,style}){
  if(stacked){
    return React.createElement('div',{style:{display:'flex',flexDirection:'column',gap:'var(--s-4)',...style}},
      rows.map((r,i)=>React.createElement('div',{key:i,style:{background:i%2?'var(--bg-alt)':'transparent',
        padding:'var(--s-4)',borderTop:'1px solid var(--border)'}},
        columns.map((c,j)=>React.createElement('div',{key:j,style:{display:'flex',justifyContent:'space-between',
          gap:'var(--s-4)',paddingBlock:'.3rem'}},
          React.createElement('span',{style:{fontSize:'var(--t-label)',letterSpacing:'var(--tr-label)',
            textTransform:'uppercase',color:'var(--fg-muted)'}},c.label),
          React.createElement('span',{className:'tabular',style:{fontWeight:'var(--w-semibold)',textAlign:'right'}},r[c.key]))))));
  }
  return React.createElement('table',{style:{width:'100%',borderCollapse:'collapse',borderRadius:'var(--r-flat)',...style}},
    caption?React.createElement('caption',{style:{textAlign:'left',fontSize:'var(--t-body-sm)',
      color:'var(--fg-muted)',paddingBottom:'.75rem'}},caption):null,
    React.createElement('thead',null,React.createElement('tr',null,
      columns.map(c=>React.createElement('th',{key:c.key,scope:'col',
        style:{position:'sticky',top:0,background:'var(--bg)',textAlign:c.numeric?'right':'left',
          padding:'.85rem 1rem',fontSize:'var(--t-label)',letterSpacing:'var(--tr-label)',
          textTransform:'uppercase',color:'var(--fg-muted)',borderBottom:'1.5px solid var(--ink)',
          whiteSpace:'nowrap'}},c.label)))),
    React.createElement('tbody',null,
      rows.map((r,i)=>React.createElement('tr',{key:i,style:{background:i%2?'var(--bg-alt)':'transparent'}},
        columns.map(c=>React.createElement('td',{key:c.key,
          style:{padding:'.85rem 1rem',textAlign:c.numeric?'right':'left',
            fontVariantNumeric:c.numeric?'tabular-nums':'normal',
            fontWeight:c.numeric?'var(--w-semibold)':'var(--w-body)',
            fontSize:'var(--t-body-sm)',borderBottom:'1px solid var(--border)'}},r[c.key]))))));
}
