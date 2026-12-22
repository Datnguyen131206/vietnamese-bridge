import React from 'react';

/** Dialog with Esc-to-close, scroll lock and focus return. */
export function Modal({open,title,onClose,width='560px',children,footer}){
  const ref=React.useRef(null);
  React.useEffect(()=>{
    if(!open)return;
    const prev=document.activeElement;
    const onKey=e=>{if(e.key==='Escape')onClose&&onClose();};
    document.addEventListener('keydown',onKey);
    const overflow=document.body.style.overflow;document.body.style.overflow='hidden';
    if(ref.current)ref.current.focus();
    return()=>{document.removeEventListener('keydown',onKey);document.body.style.overflow=overflow;
      if(prev&&prev.focus)prev.focus();};
  },[open,onClose]);
  if(!open)return null;
  return React.createElement('div',{onClick:onClose,
    style:{position:'fixed',inset:0,zIndex:80,background:'rgba(10,46,61,.62)',display:'flex',
      alignItems:'center',justifyContent:'center',padding:'var(--gutter)'}},
    React.createElement('div',{role:'dialog','aria-modal':'true','aria-label':title,tabIndex:-1,ref,
      onClick:e=>e.stopPropagation(),
      style:{width:'min('+width+',100%)',maxHeight:'86vh',overflow:'auto',background:'var(--surface)',
        borderRadius:'var(--r-card)',boxShadow:'var(--sh-lg)',padding:'var(--s-6)',
        display:'flex',flexDirection:'column',gap:'var(--s-4)'}},
      React.createElement('div',{style:{display:'flex',justifyContent:'space-between',alignItems:'start',gap:'var(--s-4)'}},
        React.createElement('h3',{style:{margin:0}},title),
        React.createElement('button',{onClick:onClose,'aria-label':'Close',
          style:{background:'none',border:'1.5px solid var(--border-strong)',borderRadius:'var(--r-pill)',
            width:40,height:40,cursor:'pointer',color:'var(--ink)',flex:'0 0 auto'}},'\u2715')),
      React.createElement('div',null,children),
      footer?React.createElement('div',{style:{display:'flex',gap:'var(--s-4)',justifyContent:'flex-end',
        flexWrap:'wrap'}},footer):null));
}
