/* فحص كروت الدروس: أخطاء ميكانيكية بتظهر قبل النشر */
const fs = require('fs');
const path = require('path');
const cands = [process.argv[2], path.join(__dirname, '..', 'hk-dcards-data.js'), path.join(__dirname, 'hk-dcards-data.js'), path.join(__dirname, 'out/hk-dcards-data.js')].filter(Boolean);
const file = cands.find(f => fs.existsSync(f));
if (!file) { console.error('مفيش ملف hk-dcards-data.js'); process.exit(1); }
const src = fs.readFileSync(file, 'utf8');
const cards = JSON.parse(src.slice(src.indexOf('{'), src.lastIndexOf('}') + 1));
const problems = [];
function bad(id, msg) { problems.push(id + ': ' + msg); }
for (const [id, c] of Object.entries(cards)) {
  if (!c.rule || !c.rule.t) bad(id, 'مفيش قاعدة');
  if (!c.pattern) bad(id, 'مفيش قالب');
  if (!Array.isArray(c.listen) || c.listen.length < 3) bad(id, 'استماع قليل ' + (c.listen || []).length);
  if (!Array.isArray(c.drill) || c.drill.length < 2) bad(id, 'تدريب قليل ' + (c.drill || []).length);
  const seen = new Set();
  for (const d of c.drill || []) {
    if (d.t === 'build') {
      if (!d.a) bad(id, 'build من غير إجابة');
      if (!Array.isArray(d.words) || d.words.length < 3) bad(id, 'build كلمات قليلة');
      continue;
    }
    if (!d.q || d.q.indexOf('___') < 0) bad(id, 'سؤال من غير فراغ: ' + d.q);
    if (!Array.isArray(d.o) || d.o.length !== 3) bad(id, 'اختيارات مش 3: ' + d.q);
    if ((d.o || []).filter(o => o === d.a).length !== 1) bad(id, 'الإجابة مش مرة واحدة: ' + d.q);
    if (seen.has(d.q)) bad(id, 'سؤال مكرر: ' + d.q);
    seen.add(d.q);
    const rest = String(d.q).replace('___', ' ');
    const rx = new RegExp('\\b' + String(d.a).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b', 'i');
    if (rx.test(rest)) bad(id, 'الإجابة ظاهرة في السؤال: ' + d.q);
  }
  for (const l of c.listen || []) {
    if (!l.en) bad(id, 'جملة استماع فاضية');
    if (!l.ar) bad(id, 'من غير ترجمة: ' + l.en.slice(0, 40));
  }
}
const byLevel = {};
Object.values(cards).forEach(c => { byLevel[c.level] = (byLevel[c.level] || 0) + 1; });
console.log('cards', Object.keys(cards).length, JSON.stringify(byLevel));
console.log('problems', problems.length);
problems.slice(0, 40).forEach(p => console.log(' -', p));
fs.writeFileSync(path.join(__dirname, 'out-check.txt'), problems.join('\n'));
console.log('file', file);
