// Re-points the dictionaries at the new English keys and fixes the
// Vietnamese entries that broke when phrases were shortened.
const fs = require('fs');

const EDITS = JSON.parse(fs.readFileSync('tools/_edits.json', 'utf8'));
const keys = JSON.parse(fs.readFileSync('tools/_strings.json', 'utf8'));

// --- Vietnamese for the English that changed in this pass ---------------------
const NEW_VI = {
  // the four "real person / same day" rewrites
  "We'll write back": "Chúng tôi sẽ hồi âm",
  "Every message reaches the team.": "Mọi lời nhắn đều đến được với chúng tôi.",
  "Curious about an event, want to volunteer, or thinking about bringing your group here? Write a line or two — we read every message that comes in.":
    "Bạn tò mò về một sự kiện, muốn đi tình nguyện, hay đang tính đưa nhóm của mình tới đây? Viết vài dòng thôi — chúng tôi đọc mọi lời nhắn gửi đến.",
  "Write to us and we'll write back. Tell us who you are, or don't — either way, we'll tell you what's coming up next and save you a seat.":
    "Nhắn cho chúng tôi và chúng tôi sẽ hồi âm. Bạn muốn giới thiệu mình cũng được, không cũng chẳng sao — dù thế nào chúng tôi cũng sẽ báo bạn sắp có gì và giữ cho bạn một chỗ ngồi.",
};

// --- Vietnamese entries that need correcting ---------------------------------
const FIXES = {
  // "A place where you already" + "belong" + "." must read as one sentence
  "A place where you already": "Một nơi bạn vốn đã",
  // "Come to the next" + "one" + "."
  "Come to the next": "Hẹn gặp bạn ở buổi",
  // "downtown" is the city centre, not "địa điểm"
  "Alberta T8T 1P5 · 22 min from downtown": "Alberta T8T 1P5 · cách trung tâm thành phố 22 phút",
  "Twenty-two minutes from downtown Edmonton.": "Cách trung tâm Edmonton hai mươi hai phút.",
  // typo
  "Open-Air Evenings": "Những buổi tối ngoài trời",
};

const KEEP = new Set(['English', 'Français', 'Tiếng Việt', '中文', 'Menu', 'Facebook', 'Email',
  'Vietnamese Bridge Edmonton', 'Sturgeon County · AB', 'Sturgeon County, AB', 'hello@vbedmonton.ca',
  '#4 24311 Twp Rd 552', '#4 24311 Twp Rd 552, Sturgeon County,']);

const vi = JSON.parse(fs.readFileSync('assets/i18n/vi.json', 'utf8'));

// 1. carry each translation over to the key the HTML now uses
let moved = 0;
for (const [oldEn, newEn] of EDITS) {
  if (oldEn === newEn) continue;
  if (vi[oldEn] !== undefined && vi[newEn] === undefined) { vi[newEn] = vi[oldEn]; moved++; }
  delete vi[oldEn];
}
// entries whose key was already rewritten by hand keep their value; nothing to do

// 2. new + corrected Vietnamese
Object.assign(vi, NEW_VI, FIXES);

// 3. drop anything the pages no longer contain
const live = new Set(keys);
let dropped = 0;
for (const k of Object.keys(vi)) if (!live.has(k)) { delete vi[k]; dropped++; }

// 4. write back in the page order the extractor produced, so the file stays browsable
const out = {};
for (const k of keys) if (vi[k] !== undefined) out[k] = vi[k];
fs.writeFileSync('assets/i18n/vi.json', JSON.stringify(out, null, 2) + '\n');

// 5. regenerate the empty French / Chinese skeletons against the new key set
const skeleton = {};
for (const k of keys) if (!KEEP.has(k)) skeleton[k] = '';
for (const code of ['fr', 'zh']) {
  const p = 'assets/i18n/' + code + '.json';
  const prev = fs.existsSync(p) ? JSON.parse(fs.readFileSync(p, 'utf8')) : {};
  const merged = {};
  for (const k of Object.keys(skeleton)) merged[k] = prev[k] || '';
  fs.writeFileSync(p, JSON.stringify(merged, null, 2) + '\n');
}

console.log('keys re-pointed:', moved, '| stale removed:', dropped, '| vi entries:', Object.keys(out).length);
