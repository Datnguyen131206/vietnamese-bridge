import React from 'react';

/**
 * Sun-outdoors ↔ rain-in-the-glasshouse slider. The strongest USP component on
 * the site: same angle, two weathers. Handle is the ONE documented 2px radius.
 */
export function ComparisonSlider({beforeSrc,afterSrc,beforeLabel='Clear day, outdoors',afterLabel='Rain, glasshouse',ratio='var(--ar-wide)',style}){
  const [pos,setPos]=React.useState(50);
  const pane=(src,label,clip,side)=>React.createElement('div',{style:{position:'absolute',inset:0,
    clipPath:clip,background:'var(--n-200)',display:'flex',alignItems:'flex-end'}},
    src?React.createElement('img',{src,alt:label,style:{position:'absolute',inset:0,width:'100%',height:'100%',objectFit:'cover'}})
      :React.createElement('span',{style:{position:'absolute',inset:0,display:'flex',alignItems:'center',
        justifyContent:'center',color:'var(--n-400)',fontSize:'var(--t-label)',letterSpacing:'var(--tr-label)',
        textTransform:'uppercase',background:side==='l'?'var(--sky-100)':'var(--n-100)'}},label),
    React.createElement('span',{style:{position:'relative',margin:'var(--s-4)',padding:'.4rem .9rem',
      borderRadius:'var(--r-pill)',background:'rgba(10,46,61,.90)',color:'#fff',fontSize:'var(--t-label)',
      letterSpacing:'var(--tr-label)',textTransform:'uppercase',fontWeight:'var(--w-semibold)',
      marginLeft:side==='l'?'var(--s-4)':'auto'}},label));
  return React.createElement('div',{style:{position:'relative',width:'100%',aspectRatio:ratio,
    borderRadius:'var(--r-card)',overflow:'hidden',...style}},
    pane(beforeSrc,beforeLabel,'inset(0 '+(100-pos)+'% 0 0)','l'),
    pane(afterSrc,afterLabel,'inset(0 0 0 '+pos+'%)','r'),
    React.createElement('span',{'aria-hidden':'true',style:{position:'absolute',top:0,bottom:0,left:pos+'%',
      width:2,marginLeft:-1,background:'#fff',boxShadow:'var(--sh-md)'}}),
    React.createElement('span',{'aria-hidden':'true',style:{position:'absolute',top:'50%',left:pos+'%',
      transform:'translate(-50%,-50%)',width:44,height:44,borderRadius:'var(--r-grip)',background:'#fff',
      boxShadow:'var(--sh-md)',display:'flex',alignItems:'center',justifyContent:'center',
      color:'var(--ink)',fontSize:'.9rem',letterSpacing:'-.1em'}},'\u25C0\u25B6'),
    React.createElement('input',{type:'range',min:0,max:100,value:pos,
      'aria-label':'Compare '+beforeLabel+' with '+afterLabel,
      onChange:e=>setPos(Number(e.target.value)),
      style:{position:'absolute',inset:0,width:'100%',height:'100%',opacity:0,cursor:'ew-resize',margin:0}}));
}
