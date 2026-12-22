// Collects every author-written string from the page templates.
// Keys are the English source text exactly as the DOM will report it,
// so the runtime can match text nodes without any markup changes.
const fs = require('fs');

const PAGES = {
  home: 'templates/home/Home.dc.html',
  about: 'templates/about/About.dc.html',
  events: 'templates/events/Events.dc.html',
  gallery: 'templates/gallery/Gallery.dc.html',
  contact: 'templates/contact/Contact.dc.html',
};
const ATTRS = ['alt', 'aria-label', 'placeholder', 'title'];

const strip = h => h
  .replace(/<style[\s\S]*?<\/style>/gi, '')
  .replace(/<script[\s\S]*?<\/script>/gi, '')
  .replace(/<svg[\s\S]*?<\/svg>/gi, '')
  .replace(/<!--[\s\S]*?-->/g, '');

const decode = s => s
  .replace(/&nbsp;/g, ' ').replace(/&mdash;/g, '—').replace(/&ndash;/g, '–')
  .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
  .replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&hellip;/g, '…');

const clean = s => decode(s).replace(/\s+/g, ' ').trim();
const skipStr = s => !s || s.includes('{{') || !/[a-zA-ZÀ-ỹ]/.test(s) || s.length < 2;

const seen = new Map(); // string -> { pages:Set, kind }
function add(v, page, kind) {
  const s = clean(v);
  if (skipStr(s)) return;
  if (!seen.has(s)) seen.set(s, { pages: new Set(), kind });
  seen.get(s).pages.add(page);
}

for (const [page, file] of Object.entries(PAGES)) {
  const h = strip(fs.readFileSync(file, 'utf8'));
  for (const m of h.matchAll(/>([^<>]+)</g)) add(m[1], page, 'text');
  for (const a of ATTRS) {
    const re = new RegExp('\\s' + a + '="([^"]+)"', 'g');
    for (const m of h.matchAll(re)) add(m[1], page, 'attr');
  }
}

const rows = [...seen.entries()]
  .map(([s, info]) => ({ s, pages: [...info.pages].sort().join(','), kind: info.kind }))
  .sort((a, b) => a.s.length - b.s.length);

fs.writeFileSync('tools/_strings.json', JSON.stringify(rows.map(r => r.s), null, 1));
fs.writeFileSync('tools/_strings-meta.json', JSON.stringify(rows, null, 1));
console.log('unique strings:', rows.length, '| words:', rows.map(r => r.s).join(' ').split(/\s+/).length);
console.log('text:', rows.filter(r => r.kind === 'text').length, '| attr:', rows.filter(r => r.kind === 'attr').length);
