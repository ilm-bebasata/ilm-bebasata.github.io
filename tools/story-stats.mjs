// tools/story-stats.mjs — writes english/stats.json from the app's real STORIES.
// Needs jsdom (dev only):  npm i jsdom && node tools/story-stats.mjs
// It loads english/index.html exactly like the browser does, so the counts match
// what every screen shows. Never type these numbers by hand.
import fs from 'node:fs';
import path from 'node:path';
import {JSDOM, VirtualConsole} from 'jsdom';

const root = process.cwd();
const url = 'file://' + path.join(root, 'english', 'index.html');
const vc = new VirtualConsole();

const dom = await JSDOM.fromFile(path.join(root, 'english', 'index.html'), {
  runScripts: 'dangerously',
  resources: 'usable',
  pretendToBeVisual: true,
  virtualConsole: vc
});

// استنى لحد ما القصص تبطّل تزيد (الملفات بتتحمّل بالتدريج، والانتظار الثابت
// كان بيسيب قصص/حوارات بره العدّ فيطلع الرقم مختلف عن اللي الطالب بيشوفه).
let prev = -1, stable = 0;
for (let i = 0; i < 60 && stable < 4; i++) {
  await new Promise(r => setTimeout(r, 1000));
  const n = (dom.window.STORIES || []).length;
  if (n === prev && n > 0) { stable++; } else { stable = 0; }
  prev = n;
}

const list = dom.window.STORIES || [];
const last = {};
list.forEach((s, i) => { if (s && s.id) last[s.id] = i; });
const uniq = list.filter((s, i) => !s || !s.id || last[s.id] === i);

const isBook = s => !!(s && (s.isBook || s.book));
const isDialogue = s => !!(s && s.kind === 'dialogue');

const levels = {};
let totS = 0, totB = 0, totD = 0;
for (const s of uniq) {
  const k = s.level || '?';
  levels[k] = levels[k] || {stories: 0, books: 0, dialogues: 0, total: 0};
  levels[k].total++;
  if (isBook(s)) levels[k].books++;
  else if (isDialogue(s)) levels[k].dialogues++;
  else levels[k].stories++;
}
for (const k of Object.keys(levels)) { totS += levels[k].stories; totB += levels[k].books; totD += levels[k].dialogues; }

const out = {stories: totS, books: totB, dialogues: totD, total: uniq.length, levels};
fs.writeFileSync(path.join(root, 'english', 'stats.json'), JSON.stringify(out, null, 1) + '\n');
console.log(JSON.stringify(out, null, 1));
process.exit(0);
