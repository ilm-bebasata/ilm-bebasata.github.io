// tools/level-page-counts.mjs — يكتب أعداد القصص في صفحات المستويات من english/stats.json.
// stats.json نفسه بيتولّد من window.STORIES بـ tools/story-stats.mjs.
// الترتيب:  story-stats.mjs  ثم  level-page-counts.mjs  (مفيش رقم مكتوب بالإيد).
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const stats = JSON.parse(fs.readFileSync(path.join(root, 'english', 'stats.json'), 'utf8'));
const LEVELS = ['a1', 'a2', 'b1', 'b2', 'c1', 'c2'];
const AR = (n) => (n <= 10 ? 'قصص' : 'قصة');   // 3–10 جمع، 11+ مفرد

let changed = 0;
for (const lv of LEVELS) {
  const code = lv.toUpperCase();
  const n = stats.levels && stats.levels[code] ? stats.levels[code].stories : null;
  if (n == null) { console.log('skip', code, '(no stats)'); continue; }
  const file = path.join(root, 'english', 'levels', lv, 'index.html');
  if (!fs.existsSync(file)) { console.log('skip', lv, '(no page)'); continue; }
  const before = fs.readFileSync(file, 'utf8');
  const after = before.replace(/(\d+)\s*(قصص|قصة)/g, (_m, _d, w) => n + ' ' + AR(n));
  if (after !== before) {
    fs.writeFileSync(file, after);
    const hits = (before.match(/(\d+)\s*(قصص|قصة)/g) || []).length;
    console.log(lv.toUpperCase(), '->', n, '(' + hits + ' موضع)');
    changed++;
  } else {
    console.log(lv.toUpperCase(), 'already', n);
  }
}
console.log('pages changed:', changed);
