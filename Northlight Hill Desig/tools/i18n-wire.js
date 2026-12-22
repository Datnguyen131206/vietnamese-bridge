const fs=require('fs');
const PAGES=['templates/home/Home.dc.html','templates/about/About.dc.html',
 'templates/events/Events.dc.html','templates/gallery/Gallery.dc.html','templates/contact/Contact.dc.html'];
const BTN_STYLE='border:none;cursor:pointer;white-space:nowrap;padding:.45rem .85rem;border-radius:var(--r-pill);font-family:var(--font-body);font-size:.75rem;font-weight:var(--w-medium);background:transparent;color:var(--fg-muted);transition:background var(--d-fast) var(--e-out),color var(--d-fast) var(--e-out)';
const LANGS=[['en','English'],['fr','Français'],['vi','Tiếng Việt'],['zh','中文']];
const buttons=LANGS.map(([c,label])=>
  `<button type="button" data-lang="${c}" lang="${c}" aria-current="${c==='en'?'true':'false'}" style="${BTN_STYLE}">${label}</button>`
).join('');

for(const f of PAGES){
  let s=fs.readFileSync(f,'utf8');
  // 1. real buttons in place of the design-canvas placeholder loop
  const re=/<sc-for list="\{\{ langs \}\}"[\s\S]*?<\/sc-for>/;
  if(!re.test(s)) throw new Error('lang placeholder not found in '+f);
  s=s.replace(re,buttons);
  // 2. load the switcher alongside the design-system bootstrap
  if(!s.includes('assets/i18n/i18n.js')){
    const anchor='<script src="./ds-base.js"></script>';
    if(!s.includes(anchor)) throw new Error('ds-base not found in '+f);
    s=s.replace(anchor, anchor+'\n<script src="../../assets/i18n/i18n.js" defer></script>');
  }
  fs.writeFileSync(f,s);
  console.log('wired',f);
}
