/* حارس الكروت: أي مفتاح في keys-baseline.txt لازم يكون موجود في hk-dcards-data.js.
   السبب: المولّد قصّ المجموعة من 150 لـ102 بصمت وضيّع 48 كارت (بيلد 88 → 102). */
const fs = require('fs');
const vm = require('vm');
const path = require('path');

const dataFile = process.argv[2] || path.join(__dirname, '..', 'hk-dcards-data.js');
const baseFile = process.argv[3] || path.join(__dirname, 'keys-baseline.txt');

const ctx = { window: {} };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(dataFile, 'utf8'), ctx, { filename: dataFile });
const cards = ctx.window.HK_DCARDS || {};
const liveKeys = Object.keys(cards);

const baseline = fs.readFileSync(baseFile, 'utf8').split('\n').map(s => s.trim()).filter(Boolean);
const missing = baseline.filter(k => liveKeys.indexOf(k) === -1);

if (missing.length) {
  console.error('HK_DCARDS LOST CARDS: ' + missing.length + ' missing (' + liveKeys.length + ' live, baseline ' + baseline.length + ')');
  console.error(missing.join(', '));
  process.exit(1);
}
console.log('cards ok: ' + liveKeys.length + ' live, baseline ' + baseline.length + ', none missing');
