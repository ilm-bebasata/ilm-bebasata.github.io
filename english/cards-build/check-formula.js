/* فحص القالب: كلمات «القالب / formula» لازم تظهر في قاعدة الكارت نفسه.
   السبب: القالب كان بيتاخد من عائلة الدرس، فـ28 كارت كانوا بيعرضوا قاعدة درس تاني. */
const fs = require('fs'), vm = require('vm'), path = require('path');
const file = process.argv[2] || path.join(__dirname, '..', 'hk-dcards-data.js');
const ctx = { window: {} }; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(file, 'utf8'), ctx, { filename: file });
const cards = ctx.window.HK_DCARDS || {};
/* ممنوع نحط كلمات ممكن تكون هي نفسها قاعدة الكارت (for / with / that) — كانت بتعمل إنذار كاذب على كارت library */
const STOP = new Set(['the','and','this','من','في','على','مع','اللي','الى','إلى','او','أو','هو','هي']);
function toks(s) {
  return (String(s || '').toLowerCase().match(/[a-z']{2,}|[\u0600-\u06FF]{3,}/g) || []).filter(x => !STOP.has(x));
}
const bad = [];
for (const id of Object.keys(cards)) {
  const c = cards[id];
  const f = String(c.formula || '');
  if (!f) continue;
  const ruleToks = new Set(toks((c.rule && c.rule.t) + ' ' + (c.rule && c.rule.b)));
  const fToks = toks(f);
  if (!fToks.length) continue;
  if (!fToks.some(t => ruleToks.has(t))) bad.push(id);
}
if (bad.length) {
  console.error('FORMULA MISMATCH: ' + bad.length + ' cards — ' + bad.join(', '));
  process.exit(1);
}
console.log('formula ok: every card formula shares wording with its own rule (' + Object.keys(cards).length + ' cards)');
