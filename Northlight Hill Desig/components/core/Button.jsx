import React from 'react';

const VARIANTS={
  primary:{pill:{background:'var(--sky-600)',color:'#fff',border:'1.5px solid var(--sky-600)'},pillHover:{background:'var(--sky-700)',borderColor:'var(--sky-700)'},badge:{background:'#fff',color:'var(--sky-600)'}},
  secondary:{pill:{background:'transparent',color:'var(--ink)',border:'1.5px solid var(--border-strong)'},pillHover:{background:'var(--n-100)',borderColor:'var(--ink)'},badge:{background:'var(--ink)',color:'var(--bg)'}},
  ghost:{pill:{background:'transparent',color:'var(--action)',border:'1.5px solid transparent'},pillHover:{background:'var(--sky-100)'},badge:{background:'var(--action)',color:'#fff'}},
  inverse:{pill:{background:'#fff',color:'var(--sky-900)',border:'1.5px solid #fff'},pillHover:{background:'var(--sky-50)',borderColor:'var(--sky-50)'},badge:{background:'var(--sky-900)',color:'#fff'}},
  onDark:{pill:{background:'transparent',color:'#fff',border:'1.5px solid var(--border-on-dark)'},pillHover:{background:'rgba(255,255,255,.10)',borderColor:'#fff'},badge:{background:'#fff',color:'var(--sky-900)'}},
  danger:{pill:{background:'var(--error)',color:'#fff',border:'1.5px solid var(--error)'},pillHover:{filter:'brightness(.9)'},badge:{background:'#fff',color:'var(--error)'}},
};
const SIZES={sm:{h:'var(--ctl-h-sm)',fs:'var(--t-body-sm)',px:'1.25rem'},md:{h:'var(--ctl-h)',fs:'var(--t-body)',px:'var(--ctl-px)'},lg:{h:'var(--ctl-h-lg)',fs:'var(--t-lead)',px:'2.5rem'}};

/** Pill button with the signature trailing badge disc. */
export function Button({variant='primary',size='md',icon='\u2192',showBadge=true,disabled=false,fullWidth=false,as='button',href,onClick,children,style,...rest}){
  const v=VARIANTS[variant]||VARIANTS.primary, s=SIZES[size]||SIZES.md;
  const [hot,setHot]=React.useState(false);
  const h=s.h, discSize='calc('+h+' * var(--badge-ratio))';
  const Tag=href?'a':as;
  const pill={display:'inline-flex',alignItems:'center',gap:'.9rem',minWidth:'11ch',height:h,
    paddingLeft:s.px,paddingRight:showBadge?'calc('+h+' * .18)':s.px,
    borderRadius:'var(--r-pill)',fontFamily:'var(--font-body)',fontSize:s.fs,fontWeight:'var(--w-semibold)',
    lineHeight:1,textDecoration:'none',cursor:disabled?'not-allowed':'pointer',opacity:disabled?.45:1,
    width:fullWidth?'100%':undefined,justifyContent:fullWidth?'space-between':undefined,
    transition:'background var(--d-fast) var(--e-out),border-color var(--d-fast) var(--e-out),color var(--d-fast) var(--e-out)',
    ...v.pill,...(hot&&!disabled?v.pillHover:null),...style};
  const badge={display:'inline-flex',alignItems:'center',justifyContent:'center',flex:'0 0 auto',
    width:discSize,height:discSize,borderRadius:'var(--r-pill)',fontSize:'calc('+h+' * .28)',
    transition:'transform var(--d-fast) var(--e-out)',transform:hot&&!disabled?'var(--badge-nudge)':'none',...v.badge};
  return React.createElement(Tag,{href,onClick,disabled:Tag==='button'?disabled:undefined,style:pill,
    onMouseEnter:()=>setHot(true),onMouseLeave:()=>setHot(false),...rest},
    React.createElement('span',{style:{whiteSpace:'nowrap'}},children),
    showBadge?React.createElement('span',{style:badge,'aria-hidden':'true'},icon):null);
}
