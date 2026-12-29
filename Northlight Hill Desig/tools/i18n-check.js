// Reports which extracted strings still have no translation, per language.
const fs=require('fs');
const keys=JSON.parse(fs.readFileSync('tools/_strings.json','utf8'));
// strings built by page scripts, so the extractor never sees them in markup
const RUNTIME=['Thanks — that reached us. We will write back.'];
for(const r of RUNTIME) if(!keys.includes(r)) keys.push(r);
const KEEP=new Set(['English','Français','Tiếng Việt','中文','Menu','Facebook','Email',
 'Bridging Grounds Society','© 2026 Bridging Grounds Society','Sturgeon County · AB','Sturgeon County, AB','hello@vbedmonton.ca',
 '#4 24311 Twp Rd 552','#4 24311 Twp Rd 552, Sturgeon County,']);
for(const code of ['vi','fr','zh']){
  const p='assets/i18n/'+code+'.json';
  if(!fs.existsSync(p)){console.log(code,'— no dictionary yet');continue;}
  const d=JSON.parse(fs.readFileSync(p,'utf8'));
  const total=keys.filter(k=>!KEEP.has(k)).length;
  const missing=keys.filter(k=>!KEEP.has(k)&&!d[k]);
  const stale=Object.keys(d).filter(k=>!keys.includes(k));
  console.log(code+': '+(total-missing.length)+'/'+total+' translated'
    +(missing.length?'  | missing '+missing.length:'')+(stale.length?'  | stale keys '+stale.length:''));
  if(missing.length) console.log('   missing:',JSON.stringify(missing.slice(0,12),null,0));
  if(stale.length) console.log('   stale  :',JSON.stringify(stale.slice(0,6),null,0));
}
