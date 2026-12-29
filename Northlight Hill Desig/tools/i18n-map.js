// Pairs each rewritten key in vi.json with the HTML string it replaced,
// scoring by shared word sequence so nothing is matched by guesswork.
const fs=require('fs');
const keys=JSON.parse(fs.readFileSync('tools/_strings.json','utf8'));
const d=JSON.parse(fs.readFileSync('assets/i18n/vi.json','utf8'));
const KEEP=new Set(['English','Français','Tiếng Việt','中文','Menu','Facebook','Email',
 'Bridging Grounds Society','© 2026 Bridging Grounds Society','Sturgeon County · AB','Sturgeon County, AB','hello@vbedmonton.ca',
 '#4 24311 Twp Rd 552','#4 24311 Twp Rd 552, Sturgeon County,']);
const missing=keys.filter(k=>!KEEP.has(k)&&!d[k]);
const stale=Object.keys(d).filter(k=>!keys.includes(k));
const toks=s=>s.toLowerCase().replace(/[^a-z0-9à-ỹ ]/gi,' ').split(/\s+/).filter(Boolean);
function score(a,b){
  const A=toks(a),B=toks(b);const setB=new Set(B);
  let shared=0;for(const t of new Set(A)) if(setB.has(t)) shared++;
  const dice=2*shared/(new Set(A).size+new Set(B).size);
  let pre=0;while(pre<A.length&&pre<B.length&&A[pre]===B[pre])pre++;
  return dice+ (pre/Math.max(A.length,B.length))*0.5;
}
const rows=stale.map(s=>{
  const ranked=missing.map(m=>({m,sc:score(s,m)})).sort((a,b)=>b.sc-a.sc);
  const best=ranked[0]||{m:'',sc:0},next=ranked[1]||{sc:0};
  return {newEn:s,oldEn:best.m,sc:+best.sc.toFixed(3),runnerUp:+next.sc.toFixed(3)};
});
rows.sort((a,b)=>a.sc-b.sc);
fs.writeFileSync('tools/_map.json',JSON.stringify(rows,null,1));
for(const r of rows){
  const gap=(r.sc-r.runnerUp).toFixed(2);
  console.log((r.sc>=0.55&&r.sc-r.runnerUp>0.12?'OK  ':'?? ')+' score '+r.sc+' (gap '+gap+')');
  console.log('   cu : '+r.oldEn.slice(0,110));
  console.log('   moi: '+r.newEn.slice(0,110));
}
const unmatched=missing.filter(m=>!rows.some(r=>r.oldEn===m));
console.log('\n--- cau trong HTML khong duoc ghep voi ban viet lai nao ('+unmatched.length+') ---');
unmatched.forEach(u=>console.log(' • '+u.slice(0,120)));
