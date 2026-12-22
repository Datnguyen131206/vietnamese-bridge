// Applies English copy changes to the page templates, in both plain and
// entity-encoded form, then reports anything it could not find.
const fs = require('fs');

const PAGES = [
  'templates/home/Home.dc.html',
  'templates/about/About.dc.html',
  'templates/events/Events.dc.html',
  'templates/gallery/Gallery.dc.html',
  'templates/contact/Contact.dc.html',
];

// [ English currently in the HTML , English it should become ]
const EDITS = [
  // the ecosystem heading
  ["One centre, many ways in.", "A place for everyone, every generation."],

  // "centre" drops out of the copy everywhere it names the place
  ["Community Centre", "Community"],
  ["A community centre", "Community"],
  ["Using the centre for our group", "Using the space for our group"],
  ["The community centre is the hub. Everything below runs through it, and most of it overlaps.",
   "The community is the hub. Everything below runs through it, and most of it overlaps."],
  ["Youth groups, seniors' clubs, student associations, language classes, choirs, newcomer meet-ups — the centre exists to be used for all.",
   "Youth groups, seniors' clubs, student associations, language classes, choirs, newcomer meet-ups — the space exists to be used for all."],
  ["To build, run and keep open a community centre and the spaces around it — safe, welcoming, accessible places for social, cultural, educational, recreational, wellness, spiritual and intergenerational life.",
   "To build, run and keep open a community space and the areas around it — safe, welcoming, accessible places for social, cultural, educational, recreational, wellness, spiritual and intergenerational life."],
];

const enc = s => s.replace(/&/g, '&amp;');

let applied = 0;
const notFound = [];
for (const [oldEn, newEn] of EDITS) {
  let hit = 0;
  for (const f of PAGES) {
    let s = fs.readFileSync(f, 'utf8');
    const before = s;
    for (const [a, b] of [[oldEn, newEn], [enc(oldEn), enc(newEn)]]) {
      if (a !== b && s.includes(a)) s = s.split(a).join(b);
    }
    if (s !== before) { fs.writeFileSync(f, s); hit++; }
  }
  if (hit) applied++; else notFound.push(oldEn.slice(0, 78));
}

console.log('edits applied:', applied, 'of', EDITS.length);
if (notFound.length) {
  console.log('NOT FOUND in any page:');
  notFound.forEach(n => console.log('  • ' + n));
}
