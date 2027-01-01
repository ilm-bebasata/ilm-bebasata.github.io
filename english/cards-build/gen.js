/* ============================================================
   حكايات · مولّد كروت الدروس (build-time)
   بيقرأ نصوص القصص (stories-text-*.js) + قواعد الدرس (lesson.grammar)
   + POS/تصريفات الأفعال، ويطلع out/hk-dcards-data.js + out/report.txt
   التشغيل: node gen.js
   ============================================================ */
'use strict';
const fs = require('fs');
const vm = require('vm');
const path = require('path');

const APP = (function () {
  if (process.env.HK_APP) { return process.env.HK_APP; }
  const cands = [path.join(__dirname, 'app'), path.join(__dirname, '..'), __dirname];
  for (const c of cands) { if (fs.existsSync(path.join(c, 'stories-text-A1.js'))) { return c; } }
  return path.join(__dirname, 'app');
})();
const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

/* ---------- 1) بيانات التطبيق ---------- */
function loadCtx(files) {
  const ctx = { window: {}, console };
  vm.createContext(ctx);
  for (const f of files) {
    const p = path.join(APP, f);
    if (!fs.existsSync(p)) continue;
    try { vm.runInContext(fs.readFileSync(p, 'utf8'), ctx, { filename: f }); } catch (e) { }
  }
  return ctx;
}
const ctx = loadCtx(['hk-vocab-forms.js', 'hk-word-pos.js', 'hk-word-pos-extra.js']);
const POS = Object.assign({}, ctx.window.HK_POS || {});

/* ---------- 2) صندوق الأفعال ---------- */
const IRREG_RAW = (() => {
  const s = fs.readFileSync(path.join(APP, 'hk-vocab-forms.js'), 'utf8');
  const m = s.match(/var IRREG\s*=\s*\[([\s\S]*?)\];/);
  if (!m) return [];
  return (m[1].match(/"[^"]+"/g) || []).map(x => x.slice(1, -1));
})();

const V = { s: {}, past: {}, pp: {}, ing: {}, base: new Set(), ppOf: {}, pastOf: {} };

const S_IRREG = { have: 'has', be: 'is', do: 'does', go: 'goes', say: 'says', do_: 'does' };
function sForm(b) {
  if (S_IRREG[b]) return S_IRREG[b];
  if (/(s|x|z|ch|sh|o)$/.test(b)) return b + 'es';
  if (/[^aeiou]y$/.test(b)) return b.slice(0, -1) + 'ies';
  return b + 's';
}
const ING_IRREG = { be: 'being', see: 'seeing', flee: 'fleeing', die: 'dying', lie: 'lying', tie: 'tying' };
function ingForm(b) {
  if (ING_IRREG[b]) return ING_IRREG[b];
  if (/ie$/.test(b)) return b.slice(0, -2) + 'ying';
  if (/e$/.test(b) && !/ee$/.test(b)) return b.slice(0, -1) + 'ing';
  /* مضاعفة الحرف الأخير لكلمة من مقطع واحد بس (stop → stopping، ومش open → openning) */
  if (/[^aeiou][aeiou][bdgklmnprt]$/.test(b) && !/[aeiou]/.test(b.slice(0, -3))) return b + b.slice(-1) + 'ing';
  return b + 'ing';
}
function edForm(b) {
  if (/e$/.test(b)) return b + 'd';
  if (/[^aeiou]y$/.test(b)) return b.slice(0, -1) + 'ied';
  if (/[^aeiou][aeiou][bdgklmnprt]$/.test(b) && !/[aeiou]/.test(b.slice(0, -3))) return b + b.slice(-1) + 'ed';
  return b + 'ed';
}
function addVerb(base, past, pp) {
  base = (base || '').trim(); past = (past || '').trim(); pp = (pp || '').trim();
  if (!base || !past || !pp) return;
  V.base.add(base);
  V.past[past] = base; V.pastOf[base] = past;
  V.pp[pp] = base; V.ppOf[base] = pp;
  V.s[sForm(base)] = base;
  V.ing[ingForm(base)] = base;
}
for (const line of IRREG_RAW) {
  const p = line.split(/\s+/);
  if (p.length >= 3) addVerb(p[0], p[1], p[p.length - 1]);
}
for (const w of Object.keys(POS)) {
  if (!POS[w].includes('v')) continue;
  if (V.base.has(w) || V.past[w] || V.pp[w] || V.s[w] || V.ing[w]) continue;
  if (w.length < 3) continue;
  addVerb(w, edForm(w), edForm(w));
}

/* كل صيغ الكلمات المعروفة — عشان مفيش اختيار يبقى كلمة مش موجودة (haves · can not to) */
const ALL_FORMS = (function () {
  const set = new Set();
  V.base.forEach(b => set.add(b));
  [V.s, V.past, V.pp, V.ing].forEach(m => Object.keys(m).forEach(k => set.add(k)));
  return set;
})();
const FUNC_WORDS = new Set(['as', 'if', 'not', 'to', 'so', 'that', 'the', 'a', 'an', 'is', 'are', 'was', 'were', 'be',
  'been', 'do', 'does', 'did', 'have', 'has', 'had', 'will', 'would', 'can', 'cannot', 'could', 'must', 'may', 'might',
  'should', 'there', 'who', 'which', 'whose', 'where', 'before', 'after', 'when', 'while', 'until', 'because', 'since',
  'though', 'although', 'however', 'never', 'rarely', 'seldom', 'much', 'many', 'both', 'neither', 'less', 'enough',
  'few', 'little', 'always', 'often', 'sometimes', 'usually', 'my', 'your', 'his', 'her', 'its', 'their', 'our',
  'him', 'them', 'himself', 'one', 'others', 'other', 'this', 'these', 'those', 'it', 'they', 'wish', 'wished',
  'hope', 'said', 'told', 'says', 'whoever', 'whatever', 'whichever', 'whenever', 'perhaps', 'probably', 'maybe',
  'about', 'against', 'of', 'for', 'at', 'in', 'on', 'by', 'with', 'like', 'one']);

/* أصل الكلمة في القاموس؟ (higher → high · books → book · waited → wait) */
function baseInPOS(w) {
  var cands = [w.replace(/iest$/, 'y'), w.replace(/ier$/, 'y'), w.replace(/est$/, ''), w.replace(/er$/, ''),
    w.replace(/ies$/, 'y'), w.replace(/es$/, ''), w.replace(/s$/, ''), w.replace(/ed$/, ''), w.replace(/ing$/, ''),
    w.replace(/ing$/, 'e'), w.replace(/ed$/, 'e'), w.replace(/d$/, ''),
    w.replace(/([bdgklmnprt])\1(ing|ed)$/, '$1')];
  for (var i = 0; i < cands.length; i++) {
    if (cands[i] && cands[i] !== w && POS[cands[i]]) { return true; }
    if (cands[i] && cands[i] !== w && V.base.has(cands[i])) { return true; }
  }
  return false;
}

function isRealOption(opt, answer, fam) {
  const s = String(opt == null ? '' : opt).trim().replace(/\s+/g, ' ');
  if (!s) { return false; }
  if (s !== String(opt).trim()) { return false; }              /* مسافات زيادة */
  const words = s.toLowerCase().split(' ');
  if (words.length === 1) {
    const w = words[0];
    /* قاموس الأب هو الحكم: أي كلمة موجودة في POS أو أصلها موجود = كلمة حقيقية */
    if (POS[w] || FUNC_WORDS.has(w) || ALL_FORMS.has(w) || baseInPOS(w)) { return true; }
    if (false) { return true; }
    const own = WORD_FAMS[fam && fam.id] || WORD_EXTRA[fam && fam.id] || [];
    return own.indexOf(w) >= 0;
  }
  /* عبارة (as if) مسموحة لو كل كلمة فيها معروفة، والإجابة نفسها عبارة */
  if (words.length > 3) { return false; }
  if (String(answer).indexOf(' ') < 0) { return false; }
  return words.every(w => ALL_FORMS.has(w) || FUNC_WORDS.has(w));
}

/* اختيارات: ٣ مختلفة، كلها صيغ حقيقية، والإجابة مرة واحدة — وإلا السؤال بيتشال */
function cleanOptions(options, answer, fam) {
  const out = [];
  const push = (o) => {
    const s = String(o == null ? '' : o).trim().replace(/\s+/g, ' ');
    if (!s) { return; }
    if (out.some(x => x.toLowerCase() === s.toLowerCase())) { return; }
    if (!isRealOption(s, answer, fam)) { return; }
    out.push(s);
  };
  push(answer);
  (options || []).forEach(push);
  if (out.length < 3) { return null; }
  /* الإجابة مش في الخانة الأولى */
  const rest = out.filter(x => x !== out[0]);
  const res = [rest[0], out[0], rest[1]];
  return res;
}

/* ---------- 3) القصص ---------- */
const S = { window: { HK_STORY_TEXT: {} }, console };
vm.createContext(S);
let stories = [];
for (const L of LEVELS) {
  const p = path.join(APP, 'stories-text-' + L + '.js');
  if (!fs.existsSync(p)) continue;
  try { vm.runInContext(fs.readFileSync(p, 'utf8'), S, { filename: p }); } catch (e) { }
  stories = stories.concat(((S.window.HK_STORY_TEXT || {})[L] || []).map(x => Object.assign({}, x, { _L: L })));
}

function sentencesOf(st) {
  const out = [];
  (st.chapters || []).forEach((ch, ci) => {
    (ch.sentences || []).forEach((s, si) => {
      if (!s || !s.en) return;
      out.push({ en: String(s.en).trim(), ar: String(s.ar || '').trim(), ci, si });
    });
  });
  return out;
}

/* ---------- 4) أدوات ---------- */
const WORD_RE = /[A-Za-z][A-Za-z'’-]*/g;
function tokens(en) {
  const out = []; let m;
  WORD_RE.lastIndex = 0;
  while ((m = WORD_RE.exec(en)) !== null) {
    out.push({ w: m[0], start: m.index, end: m.index + m[0].length, low: m[0].toLowerCase().replace(/[’]/g, "'") });
  }
  return out;
}
function subjectBefore(toks, i) {
  for (let k = i - 1; k >= 0 && k >= i - 4; k--) {
    const w = toks[k].low;
    if (['he', 'she', 'it', 'they', 'we', 'i', 'you'].includes(w)) return w;
  }
  return null;
}
const AUX = ['will', 'would', 'can', 'could', 'must', 'may', 'might', 'should', 'do', 'does', 'did', 'not', 'to'];
function blank(en, tok) { return en.slice(0, tok.start) + '___' + en.slice(tok.end); }
function countWord(toks, low) { return toks.filter(t => t.low === low).length; }

/* ---------- 5) المختبرات ---------- */
const TESTS = {
  pres3(en, toks) {
    for (let i = 0; i < toks.length; i++) {
      const t = toks[i], base = V.s[t.low];
      if (!base || V.base.has(t.low)) continue;      /* لازم تكون صيغة s */
      if (countWord(toks, t.low) > 1) continue;
      const subj = subjectBefore(toks, i);
      if (subj && ['he', 'she', 'it'].includes(subj)) return mkVerb(t, base, [t.w, base, ingForm(base)]);
      if (!subj) {
        const prev = i > 0 ? toks[i - 1].low : '';
        if (prev && !AUX.includes(prev) && !['i', 'we', 'they', 'you'].includes(prev) && !V.base.has(prev)) {
          return mkVerb(t, base, [t.w, base, ingForm(base)]);
        }
      }
    }
    return null;
  },
  pres_base(en, toks) {
    for (let i = 0; i < toks.length; i++) {
      const t = toks[i];
      if (!V.base.has(t.low) || countWord(toks, t.low) > 1) continue;
      const prev = i > 0 ? toks[i - 1].low : '';
      if (AUX.includes(prev)) continue;
      const subj = subjectBefore(toks, i);
      if (subj && ['i', 'we', 'they', 'you'].includes(subj)) return mkVerb(t, t.low, [t.w, sForm(t.low), edForm(t.low)]);
    }
    return null;
  },
  past(en, toks) {
    let fallback = null;
    for (const t of toks) {
      const base = V.past[t.low];
      if (!base || countWord(toks, t.low) > 1) continue;
      if (['be', 'have', 'do'].includes(base)) { if (!fallback) fallback = mkVerb(t, base, null); continue; }
      return mkVerb(t, base, null);
    }
    return fallback;
  },
  pp_after(auxes) {
    return function (en, toks) {
      for (let i = 0; i < toks.length - 1; i++) {
        if (!auxes.includes(toks[i].low)) continue;
        let j = i + 1;
        if (j + 1 < toks.length && ['not', 'never', 'just', 'already', 'also', 'only'].includes(toks[j].low)) j++;
        const nx = toks[j], base = V.pp[nx.low];
        if (!base || countWord(toks, nx.low) > 1) continue;
        const alt = V.pastOf[base] && V.pastOf[base] !== nx.low ? V.pastOf[base] : edForm(base);
        return mkVerb(nx, base, [nx.w, alt, base]);
      }
      return null;
    };
  },
  ing_after(auxes) {
    return function (en, toks) {
      for (let i = 0; i < toks.length - 1; i++) {
        if (!auxes.includes(toks[i].low)) continue;
        const nx = toks[i + 1], base = V.ing[nx.low];
        if (!base || countWord(toks, nx.low) > 1) continue;
        return mkVerb(nx, base, [nx.w, base, sForm(base)]);
      }
      return null;
    };
  },
  passive(en, toks) {
    for (let i = 0; i < toks.length - 1; i++) {
      if (!['is', 'are', 'was', 'were', 'be', 'been'].includes(toks[i].low)) continue;
      const nx = toks[i + 1], base = V.pp[nx.low];
      if (!base || countWord(toks, nx.low) > 1) continue;
      return mkVerb(nx, base, [nx.w, edForm(base), base]);
    }
    return null;
  },
  base_after(auxes) {
    return function (en, toks) {
      for (let i = 0; i < toks.length - 1; i++) {
        if (!auxes.includes(toks[i].low)) continue;
        const nx = toks[i + 1];
        if (!V.base.has(nx.low) || countWord(toks, nx.low) > 1) continue;
        return mkVerb(nx, nx.low, [nx.w, sForm(nx.low), edForm(nx.low)]);
      }
      return null;
    };
  },
  used_to(en, toks) {
    for (let i = 0; i < toks.length - 2; i++) {
      if (toks[i].low !== 'used' || toks[i + 1].low !== 'to') continue;
      const nx = toks[i + 2];
      if (!V.base.has(nx.low)) continue;
      return mkVerb(nx, nx.low, [nx.w, sForm(nx.low), edForm(nx.low)]);
    }
    return null;
  },
  conditional(en, toks) {
    for (let i = 0; i < toks.length; i++) {
      const t = toks[i];
      if (!['would', 'had', 'were'].includes(t.low)) continue;
      const nx = toks[i + 1];
      if (!nx) continue;
      if (t.low === 'had' && V.pp[nx.low]) return mkVerb(nx, V.pp[nx.low], [nx.w, edForm(V.pp[nx.low]), V.pp[nx.low]]);
      if (['would', 'had'].includes(t.low) && V.base.has(nx.low)) return mkVerb(nx, nx.low, [nx.w, sForm(nx.low), edForm(nx.low)]);
    }
    return null;
  },
  imperative(en, toks) {
    for (let i = 0; i < Math.min(toks.length, 3); i++) {
      const t = toks[i];
      if (!V.base.has(t.low) || countWord(toks, t.low) > 1) continue;
      const prev = i > 0 ? en.slice(0, t.start).trim() : '';
      if (i === 0 || /["'“”]$/.test(prev) || /^[\-–—]$/.test(prev)) return mkVerb(t, t.low, null);
    }
    return null;
  },
  there_be(en, toks) {
    for (let i = 0; i < toks.length - 1; i++) {
      if (toks[i].low !== 'there') continue;
      const nx = toks[i + 1];
      if (nx.low === 'is' || nx.low === 'are') return mkWord(nx, [nx.w, nx.low === 'is' ? 'are' : 'is', 'be']);
    }
    return null;
  },
  question(en, toks) {
    for (const t of toks.slice(0, 3)) {
      if (['do', 'does', 'did'].includes(t.low)) return mkWord(t, [t.w, t.low === 'do' ? 'does' : 'do', 'did']);
    }
    return null;
  },
  inversion(en, toks) {
    if (!toks.length) return null;
    if (!['never', 'rarely', 'seldom'].includes(toks[0].low)) return null;
    for (let i = 1; i < Math.min(4, toks.length); i++) {
      if (['did', 'was', 'were', 'had', 'have'].includes(toks[i].low)) return mkWord(toks[i], [toks[i].w, 'did', 'was']);
    }
    return null;
  },
  word(list, optList) {
    const opts = optList || list;
    return function (en, toks) {
      for (const t of toks) {
        if (!list.includes(t.low)) continue;
        if (countWord(toks, t.low) > 1) continue;
        /* as well / as if / such as مش معناها السبب */
        if (t.low === 'as') {
          const nx = toks[toks.indexOf(t) + 1];
          const pv = toks[toks.indexOf(t) - 1];
          if (nx && ['well', 'if', 'such', 'much', 'soon'].includes(nx.low)) continue;
          if (pv && ['such', 'as', 'so'].includes(pv.low)) continue;
        }
        return mkWord(t, [t.w].concat(opts.filter(x => x !== t.low).slice(0, 2)));
      }
      return null;
    };
  },
  demonstrative(en, toks) {
    for (const t of toks) {
      if (['this', 'that', 'these', 'those'].includes(t.low)) return mkWord(t, ['this', 'that', 'these', 'those']);
    }
    return null;
  },
  like_ing(en, toks) {
    for (let i = 0; i < toks.length - 1; i++) {
      if (!['like', 'likes', 'liked', 'love', 'loves', 'loved', 'enjoy', 'enjoys'].includes(toks[i].low)) continue;
      for (let j = i + 1; j < Math.min(i + 3, toks.length); j++) {
        const base = V.ing[toks[j].low];
        if (base) return mkVerb(toks[j], base, null);
      }
    }
    return null;
  },
  want_to(en, toks) {
    for (let i = 0; i < toks.length - 2; i++) {
      if (!['want', 'wants', 'wanted', 'need', 'needs', 'needed', 'promise', 'promised', 'hope', 'hoped', 'try', 'tried'].includes(toks[i].low)) continue;
      for (let j = i + 1; j < Math.min(i + 3, toks.length); j++) {
        if (toks[j].low !== 'to') continue;
        const nx = toks[j + 1];
        if (nx && V.base.has(nx.low) && countWord(toks, nx.low) === 1) return mkVerb(nx, nx.low, null);
      }
    }
    return null;
  },
  pronoun_it(en, toks) {
    for (const t of toks) {
      if (['it', 'they', 'them', 'its'].includes(t.low) && countWord(toks, t.low) === 1) {
        return mkWord(t, ['it', 'they', 'them', 'its']);
      }
    }
    return null;
  },
  was_were(en, toks) {
    for (const t of toks) {
      if (t.low === 'was' || t.low === 'were') return mkWord(t, ['was', 'were', 'is', 'are']);
    }
    return null;
  },
  comparison(en, toks) {
    for (const t of toks) {
      if (!/(er|est)$/.test(t.low) || t.low.length < 5) continue;
      const base = t.low.replace(/est$/, '').replace(/er$/, '');
      if (!POS[base] || !POS[base].includes('a')) continue;
      const other = /est$/.test(t.low) ? base + 'er' : base + 'est';
      return mkWord(t, [t.w, base, other]);
    }
    return null;
  }
};

function verbOpts(base, correct) {
  const cands = [base, sForm(base), ingForm(base), edForm(base), V.ppOf[base]];
  const uniq = [];
  for (const c of cands) { if (c && c !== correct && !uniq.includes(c)) uniq.push(c); }
  return [correct].concat(uniq.slice(0, 2));
}
function mkVerb(tok, base, _ignored) {
  return { tok, answer: tok.w, base, options: verbOpts(base, tok.w), hint: base };
}
function mkWord(tok, options) {
  const uniq = [];
  for (const o of options) { if (o && o !== tok.w && !uniq.includes(o)) uniq.push(o); }
  return { tok, answer: tok.w, base: tok.low, options: [tok.w].concat(uniq.slice(0, 2)), hint: null };
}

/* مفاتيح الخريطة دي لازم تطابق ids العائلات في families.js */
const WORD_FAMS = {
  relative: ['who', 'which', 'that', 'whose', 'where'],
  reported: ['said', 'told', 'says', 'that'],
  wish: ['wish', 'wished', 'hope'],
  whoever: ['whoever', 'whatever', 'whichever', 'whenever'],
  purpose: ['to', 'so', 'that'],
  reason: ['because', 'since', 'as', 'so'],
  result: ['that', 'so', 'such'],
  concession: ['though', 'although', 'however', 'but'],
  time_clauses: ['before', 'after', 'when', 'while', 'until'],
  adverbs_freq: ['always', 'often', 'sometimes', 'never', 'usually'],
  articles: ['a', 'an', 'the'],
  prep: ['in', 'on', 'at', 'by', 'with', 'for'],
  quant: ['much', 'many', 'both', 'neither', 'less', 'enough', 'few', 'little'],
  possessive: ['my', 'your', 'his', 'her', 'its', 'their', 'him', 'them', 'himself', 'it', 'they', 'one', 'our', 'us'],
  one_others: ['one', 'others', 'other'],
  hedge: ['perhaps', 'probably', 'maybe', 'sometimes'],
  prep_word: ['about', 'against', 'of', 'for', 'at', 'like']
};

const WORD_EXTRA = {
  there_be: ['is', 'are', 'be'],
  question: ['do', 'does', 'did'],
  inversion: ['did', 'was', 'were', 'had', 'have'],
  demonstrative: ['this', 'that', 'these', 'those'],
  pronoun_it: ['it', 'they', 'them', 'its'],
  was_were: ['was', 'were', 'is', 'are'],
  as_if: ['as if', 'as', 'like'],
  like_ing: [],
  comparison: []
};
/* مفاتيح الخريطة دي لازم تطابق ids العائلات في families.js */
const VERB_KINDS = {
  pres3: ['s'],
  pres_plural: ['base'],
  pres_simple: ['s', 'base'],
  pres_neg: ['base'],
  past_simple: ['past'],
  past_neg: ['base'],
  pres_perf: ['pp'],
  past_perf: ['pp'],
  past_perf_cont: ['ing'],
  pres_cont: ['ing'],
  past_cont: ['ing'],
  passive: ['pp'],
  passive_perfect: ['pp'],
  deduction: ['pp'],
  future_will: ['base'],
  would: ['base'],
  modal: ['base'],
  used_to: ['base'],
  want_to: ['base'],
  imperative: ['base'],
  conditional: ['base', 'pp'],
  like_ing: ['ing']
};
function answerKinds(ans) {
  var low = String(ans || '').toLowerCase().trim();
  var out = [];
  var add = function (k) { if (out.indexOf(k) < 0) { out.push(k); } };
  /* عبارة فعلية: الصيغة بتتحدد من آخر كلمة (is shining · has gone · did not go) */
  if (low.indexOf(' ') >= 0) {
    var parts = low.split(/\s+/);
    low = parts[parts.length - 1];
  }
  if (V.base.has(low)) { add('base'); }
  if (V.s[low]) { add('s'); }
  if (V.past[low]) { add('past'); }
  if (V.pp[low]) { add('pp'); }
  if (V.ing[low]) { add('ing'); }
  if (!out.length) { add('word'); }
  return out;
}

/* السؤال لازم يختبر القاعدة اللي على الكارت — مش أي حاجة تانية */
function testsRule(ans, fam, ruleToks) {
  var low = String(ans || '').toLowerCase().trim();
  var kinds = VERB_KINDS[fam.id];
  if (kinds && kinds.length) {
    var got = answerKinds(low);
    for (var i = 0; i < got.length; i++) { if (kinds.indexOf(got[i]) >= 0) { return true; } }
    return false;
  }
  /* المقارنة: الإجابة لازم تكون صفة مقارنة/تفضيل */
  if (fam.id === 'comparison') {
    if (/(er|est)$/.test(low) && low.length > 4) { return true; }
    var b = low.replace(/est$/, '').replace(/er$/, '');
    return !!(POS[b] && POS[b].indexOf('a') >= 0);
  }
  var list = WORD_FAMS[fam.id] || WORD_EXTRA[fam.id] || [];
  if (!list.length) { return false; }
  /* عائلة كلمات: الإجابة من كلمات العائلة كفاية (them / him / his كلهم نفس القاعدة) */
  return list.indexOf(low) >= 0;
}

const TESTS_MAP = {
  pres3: TESTS.pres3,
  pres_base: TESTS.pres_base,
  pres_any: function (en, toks) { return TESTS.pres3(en, toks) || TESTS.pres_base(en, toks); },
  past: TESTS.past,
  pp_after_have: TESTS.pp_after(['has', 'have']),
  pp_after_had: TESTS.pp_after(['had']),
  pp_after_been: TESTS.pp_after(['been']),
  ing_after_be: TESTS.ing_after(['am', 'is', 'are']),
  ing_after_waswere: TESTS.ing_after(['was', 'were']),
  ing_after_been: TESTS.ing_after(['been']),
  passive: TESTS.passive,
  used_to: TESTS.used_to,
  conditional: TESTS.conditional,
  will: TESTS.base_after(['will']),
  would: TESTS.base_after(['would']),
  modal: TESTS.base_after(['can', 'cannot', "can't", 'cant', 'could', 'must', 'may', 'might', 'should']),
  after_not: TESTS.base_after(['not']),
  imperative: TESTS.imperative,
  there_be: TESTS.there_be,
  question: TESTS.question,
  inversion: TESTS.inversion,
  relative: TESTS.word(WORD_FAMS.relative),
  reported: TESTS.word(WORD_FAMS.reported),
  as_if: function (en, toks) {
    const low = en.toLowerCase();
    const at = low.indexOf('as if');
    if (at < 0) return null;
    const tok = { w: en.substr(at, 5), start: at, end: at + 5, low: 'as if' };
    return { tok, answer: tok.w, base: 'as if', options: [tok.w, 'as', 'like'], hint: null };
  },
  wish: TESTS.word(WORD_FAMS.wish),
  whoever: TESTS.word(WORD_FAMS.whoever),
  purpose: TESTS.word(WORD_FAMS.purpose),
  reason: TESTS.word(WORD_FAMS.reason),
  result: TESTS.word(WORD_FAMS.result),
  concession: TESTS.word(WORD_FAMS.concession),
  time: TESTS.word(WORD_FAMS.time),
  adverbs: TESTS.word(WORD_FAMS.adverbs),
  articles: TESTS.word(WORD_FAMS.articles),
  prep: TESTS.word(WORD_FAMS.prep),
  quant: TESTS.word(WORD_FAMS.quant),
  possessive: TESTS.word(WORD_FAMS.possessive),
  comparison: TESTS.comparison,
  demonstrative: TESTS.demonstrative,
  like_ing: TESTS.like_ing,
  want_to: TESTS.want_to,
  pronoun_it: TESTS.pronoun_it,
  was_were: TESTS.was_were,
  one_others: TESTS.word(WORD_FAMS.one_others),
  hedge: TESTS.word(WORD_FAMS.hedge),
  prep_word: TESTS.word(WORD_FAMS.prep_word)
};

/* ---------- 6) العائلات ---------- */
const FAMILIES = require('./families.js');
function pickFamily(title, body) {
  const t = title || '';

  for (const f of FAMILIES) {
    if (f.skip) continue;
    if ((f.t || []).some(re => re.test(t))) return f;
  }
  /* عنوان قصير (كلمة أو كلمتين): خريطة مباشرة */
  const words = tokens(t).map(x => x.low).filter(w => w.length > 1);
  if (words.length <= 2) {
    for (const w of words) {
      const fid = SIMPLE_TITLE_FAMS[w];
      if (!fid) { continue; }
      for (const f of FAMILIES) { if (f.id === fid && !f.skip) { return f; } }
    }
  }
  /* عنوان إنجليزي فيه be + تصريف تالت = مبني للمجهول */
  const ws = tokens(t).map(x => x.low);
  for (let i = 0; i < ws.length - 1; i++) {
    if (['is', 'are', 'was', 'were', 'be', 'been'].indexOf(ws[i]) >= 0 && V.pp[ws[i + 1]]) {
      for (const f of FAMILIES) { if (f.id === 'passive' && !f.skip) { return f; } }
    }
  }
  return null;
}

/* الشرح بيتكتب من السؤال نفسه: القاعدة اللي العائلة بتدرّسها + الصيغة اللي اتشالت */
function whyFor(fam, answer, hint) {
  var base = fam.formula || '';
  var tail = '';
  if (hint && String(answer).toLowerCase() !== String(hint).toLowerCase()) {
    tail = hint + ' → ' + answer;
  }
  if (base && tail) { return base + ' · ' + tail; }
  return base || tail || '';
}

/* عنوان القاعدة لازم يبقى قاعدة، مش جملة من القصة (C1/C2 فيهم عناوين وصفية) */
function isRuleTitle(t) {
  var ar = /[\u0600-\u06FF]/.test(t);
  if (ar) { return true; }
  var words = String(t).split(/\s+/).filter(Boolean);
  return words.length <= 6;
}

/* ---------- 7) توليد الكارت ---------- */
function orderedOptions(options, answer) {
  const uniq = [];
  for (const o of options) if (o && !uniq.includes(o)) uniq.push(o);
  if (!uniq.includes(answer)) uniq.unshift(answer);
  const i = uniq.indexOf(answer);
  /* الإجابة في النص مش في الأول (كان بند حقيقي في بنك الأسئلة) */
  const out = uniq.slice(0, 3);
  const j = out.indexOf(answer);
  if (j === 0 && out.length > 1) { out[0] = out[1]; out[1] = answer; }
  return out;
}

/* الكلمات الإنجليزية في عنوان القاعدة اللي لازم السؤال يذكرها
   (before / after / will / because …) — من غير أسماء الأزمنة والضمائر */
/* الكلمات اللي لو ظهرت في عنوان القاعدة لازم السؤال يذكرها فعلاً
   (روابط وأدوات بتغيّر معنى الجملة) — مش أسماء أزمنة ولا ضمائر ولا أمثلة */
/* روابط قوية: لو ظهرت في عنوان القاعدة لازم السؤال يذكرها فعلاً */
const STRONG = ['before', 'after', 'when', 'while', 'until', 'because', 'since', 'so', 'that',
  'will', 'would', 'if', 'unless', 'though', 'although', 'however', 'who', 'which', 'whose',
  'where', 'whoever', 'whatever', 'whenever', 'never', 'rarely', 'seldom', 'there', 'used',
  'wish', 'said', 'told', 'much', 'many', 'less', 'enough', 'than', 'both', 'neither'];
/* كلمات مش بتفرض شرط (شائعة جدًا) — بس بتتستخدم في مطابقة عائلات الكلمات */
const SOFT = ['for', 'just', 'already', 'ever', 'yet', 'ago', 'every', 'some', 'any', 'all', 'most',
  'please', 'against', 'about', 'but', 'it', 'as'];
const CONNECTORS = STRONG.concat(SOFT);

function mustHaveTokens(rule, fam) {
  var toks = tokens(rule.t || '').map(t => t.low);
  var own = (fam && (WORD_FAMS[fam.id] || WORD_EXTRA[fam.id])) || [];
  var out = [];
  if (own.length) {
    /* عائلة كلمات: مفيش شرط على وجود كلمة بعينها — المطلوب إن الإجابة نفسها
       تكون من كلمات العائلة (وده بيتحقق في testsRule) */
    return out;
  }
  var strongHits = [];
  var softHits = [];
  for (var j = 0; j < toks.length; j++) {
    var v = toks[j];
    if (STRONG.indexOf(v) >= 0 && strongHits.indexOf(v) < 0) { strongHits.push(v); }
    if (SOFT.indexOf(v) >= 0 && softHits.indexOf(v) < 0) { softHits.push(v); }
  }
  /* لو القاعدة سمّت رابط قوي + كلمة ضعيفة معاه (since و for) الاتنين مقبولين */
  if (strongHits.length) { return strongHits.concat(softHits); }
  return out;
}

/* عناوين قاعدة من كلمة واحدة أو كلمتين: بنوجّهها لعائلة مباشرة
   (but · so · for · please · near / behind · less / the least · it seems) */
const SIMPLE_TITLE_FAMS = {
  'so': 'reason', 'but': 'concession', 'for': 'prep', 'please': 'imperative',
  'against': 'prep_word', 'about': 'prep_word', 'near': 'prep', 'behind': 'prep',
  'it': 'deduction', 'less': 'comparison', 'least': 'comparison', 'most': 'comparison',
  'much': 'quant', 'many': 'quant', 'both': 'quant', 'neither': 'quant',
  'like': 'like_ing', 'look': 'prep_word', 'seems': 'deduction', 'seem': 'deduction'
};

function gatherPool(st, rule, fam) {
  let test = TESTS_MAP[fam.test];
  if (!test) return null;
  if (WORD_FAMS[fam.id]) {
    const full = WORD_FAMS[fam.id];
    const inRule = tokens(rule.t || '').map(t => t.low).filter(w => full.includes(w));
    /* المطابقة على قايمة العائلة كلها (القاعدة بتسمّي أمثلة، مش شرط واحد) */
    test = TESTS.word(full, full);
  }
  const sents = sentencesOf(st);
  const must = mustHaveTokens(rule, fam);
  const pool = [];
  for (const s of sents) {
    const toks = tokens(s.en);
    if (toks.length < 4 || toks.length > 32) continue;
    /* الجملة لازم تذكر الكلمة اللي القاعدة اسمها (before / after / will …) */
    if (must.length) {
      const low = ' ' + s.en.toLowerCase() + ' ';
      let ok = false;
      for (const w of must) { if (low.indexOf(' ' + w) >= 0) { ok = true; break; } }
      if (!ok) continue;
    }
    let hit = null;
    try { hit = test(s.en, toks); } catch (e) { hit = null; }
    if (!hit || !hit.options || hit.options.length < 3) continue;
    const opts = cleanOptions(hit.options, hit.answer, fam);
    if (!opts) continue;
    /* الإجابة ظاهرة تاني في نفس الجملة → السؤال بيبقى سهل غلط */
    const rest = s.en.slice(0, hit.tok.start) + ' ' + s.en.slice(hit.tok.end);
    const rx = new RegExp('\\b' + String(hit.answer).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b', 'i');
    if (rx.test(rest)) continue;
    pool.push({ s, hit, opts });
  }
  pool.sort((a, b) => tokens(a.s.en).length - tokens(b.s.en).length);
  return pool;
}

function buildCard(st) {
  const allRules = ((st.lesson && st.lesson.grammar) || []).filter(x => x && x.t);
  /* القواعد اللي عنوانها قاعدة حقيقية الأول، وبعدها العناوين الوصفية (C1/C2) — بس مفيش درس يتشال */
  const rules = allRules.filter(x => isRuleTitle(x.t)).concat(allRules.filter(x => !isRuleTitle(x.t)));
  if (!rules.length) return { skip: 'مفيش قواعد' };
  const sents = sentencesOf(st);

  let chosen = null, firstFam = null, firstRule = null;
  for (const rule of rules) {
    const fam = pickFamily(rule.t, rule.b);
    if (!fam) continue;
    if (!firstFam) { firstFam = fam; firstRule = rule; }
    const pool = gatherPool(st, rule, fam);
    if (pool && pool.length >= 2) { chosen = { rule, fam, pool }; break; }
  }
  if (!chosen) {
    /* مفيش قاعدة في الدرس عندها ٣ جُمل في النص → نجرّب تمارين الدرس المكتوبة،
       ونجرّب كل قاعدة في الدرس لحد ما نلاقي قاعدة التمارين بتختبرها فعلاً */
    let lastSkip = { skip: 'مفيش قالب للقاعدة' };
    for (const rule of rules) {
      const fam = pickFamily(rule.t, rule.b);
      if (!fam) continue;
      const r = exFallback(st, rule, fam, sents, 0);
      if (r && r.card) return r;
      lastSkip = r || lastSkip;
    }
    return lastSkip;
  }

  const { rule, fam, pool } = chosen;
  const drill = [], seen = new Set();
  for (const p of pool) {
    if (drill.length >= 5) break;
    const q = blank(p.s.en, p.hit.tok);
    if (seen.has(q)) continue;
    seen.add(q);
    drill.push({
      q, a: p.hit.answer, o: p.opts, ar: p.s.ar, hint: p.hit.hint || '',
      why: whyFor(fam, p.hit.answer, p.hit.hint)
    });
  }
  if (drill.length < 2) return exFallback(st, rule, fam, sents, drill.length);

  const listen = [], lSeen = new Set();
  for (const p of pool) {
    if (listen.length >= 5) break;
    if (lSeen.has(p.s.en)) continue;
    lSeen.add(p.s.en);
    listen.push({ en: p.s.en, ar: p.s.ar });
  }
  if (listen.length < 3) return { skip: 'استماع قليل' };
  for (const s of sents) {
    if (listen.length >= 5) break;
    const n = tokens(s.en).length;
    if (n < 3 || n > 30 || lSeen.has(s.en)) continue;
    lSeen.add(s.en);
    listen.push({ en: s.en, ar: s.ar });
  }

  return {
    card: {
      id: st.id,
      level: st._L,
      title: st.titleAr || st.title || st.id,
      rule: { t: rule.t, b: rule.b || '' },
      fam: fam.id,
      pattern: fam.pattern,
      formula: fam.formula || '',
      listen,
      drill
    }
  };
}

function shuffleWords(words) {
  const a = words.slice();
  for (let i = 0; i < a.length; i++) {
    const j = (i * 7 + 3) % a.length;
    const t = a[i]; a[i] = a[j]; a[j] = t;
  }
  return a;
}

/* تدريب من تمارين الدرس المكتوبة — بيمر على نفس البوابات (القاعدة + صيغ حقيقية) */
function exDrill(st, rule, fam, limit) {
  const allEx = (st.lesson && st.lesson.ex) || [];
  const ruleWords = tokens((rule.t || '') + ' ' + (rule.b || '')).map(t => t.low).filter(w => w.length > 2);
  const relevant = (e) => {
    if (!ruleWords.length) { return true; }
    const hay = ((e.q || '') + ' ' + (e.why || '') + ' ' + (e.answer || '')).toLowerCase();
    return ruleWords.some(w => hay.indexOf(w) >= 0);
  };
  const ruleToks = tokens(rule.t || '').map(t => t.low);
  const must = mustHaveTokens(rule, fam);
  const okItem = (e) => e && Array.isArray(e.options) && e.options.length >= 3 && /___/.test(e.q || '') && relevant(e)
    && testsRule(e.options[e.answer] != null ? e.options[e.answer] : e.options[0], fam, ruleToks)
    && (!must.length || must.some(w => (' ' + String(e.q || '').toLowerCase() + ' ').indexOf(' ' + w) >= 0));
  const gap = allEx.filter(okItem);
  const orders = allEx.filter(e => e && e.type === 'order' && e.answer && Array.isArray(e.words) && e.words.length >= 4 && relevant(e));

  const out = [], seen = new Set();
  for (const e of gap) {
    if (out.length >= (limit || 5)) { break; }
    const q = String(e.q).trim();
    if (seen.has(q)) { continue; }
    const ans = e.options[e.answer] != null ? e.options[e.answer] : e.options[0];
    const others = e.options.filter(o => o !== ans).slice(0, 2);
    const opts2 = cleanOptions([ans].concat(others), ans, fam);
    if (!opts2) { continue; }
    const rest = q.replace(/___/g, ' ');
    const rx = new RegExp('\\b' + String(ans).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b', 'i');
    if (rx.test(rest)) { continue; }
    seen.add(q);
    out.push({ q, a: ans, o: opts2, ar: '', hint: '', why: whyFor(fam, ans, '') });
  }
  for (const o of orders) {
    if (out.length >= (limit || 5)) { break; }
    const key = 'build:' + o.answer;
    if (seen.has(key)) { continue; }
    seen.add(key);
    out.push({ q: 'رتّب الجملة', t: 'build', words: shuffleWords(o.words.slice()), a: String(o.answer).trim(), o: [], ar: '', hint: '', why: whyFor(fam, '', '') });
  }
  return out;
}

/* عنصر «رتّب الجملة» من جملة في الدرس نفسها بتحتوي القاعدة —
   بيختبر ترتيب التركيب نفسه (الفعل المساعد قبل الفعل، الرابط في مكانه) */
function buildFromSentence(s, fam, rule, used) {
  if (!s || !s.en) { return null; }
  const toks = tokens(s.en);
  if (toks.length < 4 || toks.length > 24) { return null; }
  if (used.has(s.en)) { return null; }
  const must = mustHaveTokens(rule, fam);
  const own = WORD_FAMS[fam.id] || WORD_EXTRA[fam.id] || [];
  const lows = toks.map(t => t.low);
  const hasToken = (must.length ? must.some(w => lows.indexOf(w) >= 0)
    : own.length ? own.some(w => lows.indexOf(w) >= 0) : true);
  if (!hasToken) { return null; }
  return {
    q: 'رتّب الجملة', t: 'build',
    words: shuffleWords(toks.map(t => t.w)),
    a: String(s.en).trim(),
    o: [], ar: s.ar || '', hint: '',
    why: whyFor(fam, '', '')
  };
}

/* دروس القاعدة المكتوبة فيها مش موجودة في نصها: بنستخدم القاعدة اللي النص
   بيوضّحها فعلاً (كل واحدة معاها الجملة الدليل من نفس الدرس) */
/* كروت اتشالت من التوليد في build 217: قاعدتها مالهاش عائلة بتحقن تدريب
   على نفس القاعدة، فأي كارت ليها كان هيسأل على حاجة تانية (قررنا نسيبها بره) */
const DROP_CARDS = new Set(['cold', 'c1-the-ferry', 'c2n-beast-jungle', 'c2-the-harbour-master']);

const RULE_OVERRIDES = {
  /* ---- build 217: القالب والصيغة كانوا من عائلة الدرس مش من قاعدته ---- */
  'fish': {
    t: 'near / behind',
    b: 'near معناها «جنب أو قريب»، و behind معناها «ورا»: near the rock / behind the river.',
    pattern: 'The boy sits ___ the rock.',
    formula: 'near / behind = جنب أو قريب / ورا',
    fam: 'prep',
    evidence: 'near the rock / behind the river'
  },
  'library': {
    t: 'for',
    b: 'for معناها «لـ» أو «عشان»: books for young boys / he reads for one hour.',
    pattern: 'These books are ___ young boys.',
    formula: 'for = لـ / عشان',
    fam: 'prep_word',
    evidence: 'books for young boys'
  },
  'market': {
    t: 'less than (مقارنة بالعكس)',
    b: 'less than معناها «أقل من»: she pays less than in the big shop. عكسها more than.',
    pattern: 'She pays ___ than in the big shop.',
    formula: 'less than / more than = أقل من / أكتر من',
    fam: 'comparison',
    evidence: 'she pays less than in the big shop'
  },
  'shopnextdoor': {
    t: 'for + السعر',
    b: 'بنستخدم for مع السعر أو المقابل: for half the price = بنص السعر، for ten pounds = بعشرة جنيه.',
    pattern: 'He sold it ___ half the price.',
    formula: 'for + السعر = مقابل كام',
    fam: 'prep_word',
    evidence: 'for half the price'
  },
  'letterfar': {
    t: 'for + مدة',
    b: 'for + المدة: for two more years = لمدة سنتين كمان. و since + بداية الوقت: since 2020.',
    pattern: 'He stayed there ___ two more years.',
    formula: 'for + المدة = لمدة · since + بداية الوقت',
    fam: 'prep_word',
    evidence: 'for two more years'
  },
  'dog': {
    t: "its / it's",
    b: "its معناها «بتاعه» لحاجة مش عاقل: one of its legs was hurt. أما it's فهي اختصار it is.",
    pattern: 'The dog hurt one of ___ legs.',
    formula: "its = بتاعه · it's = it is",
    fam: 'possessive',
    evidence: 'one of its legs was hurt'
  },
  'plans': {
    t: 'المضارع البسيط للجدول والمواعيد',
    b: 'لما نتكلم عن مواعيد ثابتة في جدول بنستخدم المضارع البسيط: The bus leaves at nine.',
    pattern: 'The bus ___ at nine.',
    formula: 'المضارع البسيط للجدول: the bus leaves at nine',
    fam: 'pres_simple',
    evidence: 'The bus leaves at nine'
  },
  'c1-veto': {
    t: 'السبب والنتيجة بـ so / such',
    b: 'she was so lonely that she stopped sleeping / it was such a marriage that he refused. so + صفة، و such + اسم، وبعدها that + النتيجة.',
    pattern: 'She was ___ lonely that she stopped sleeping.',
    formula: 'so + صفة + that · such + اسم + that = للنتيجة',
    fam: 'result',
    evidence: 'she was so lonely that she stopped sleeping'
  },
  'c2n-blue-carbuncle': {
    t: 'الجملة الموصولة غير المحددة (non-defining relative clause)',
    b: 'الاسم المعترض بين فاصلتين بيضيف معلومة مش لازمة لتحديد الاسم: Holmes, however, handled it with the reverence of a scholar.',
    pattern: 'Holmes, ___ handled it, was calm.',
    formula: 'who / which بين فاصلتين = معلومة زيادة مش لازمة',
    fam: 'relative',
    evidence: 'Holmes, however, handled it'
  },
  'haircut': {
    t: 'look like / feel like + اسم',
    b: 'look like و feel like معناهم «شكله زي» و«حاسس إنه زي»: الفعل + like + اسم. You look like a new man / I feel like a cold man.',
    fam: 'prep_word',
    evidence: 'At the wedding his uncle says: "You look like a new man."'
  },
  'garden': {
    t: 'المضارع البسيط مع he / she / it',
    b: 'لما الفاعل مفرد (هو / هي) الفعل بياخد s: the neighbour waters / Hana watches / the plant grows.',
    fam: 'pres3',
    evidence: 'An old neighbor waters it every morning before the sun.'
  },
  'printernight': {
    t: 'المضارع البسيط للحكي مع he / she / it',
    b: 'الحكي في المضارع البسيط: الفعل بياخد s مع الفاعل المفرد — the printer makes / Rami works / the copies come.',
    fam: 'pres3',
    evidence: 'The printer makes a strange noise and gives him two white pages.'
  },
  'cl-jumping-frog-a2': {
    t: 'المقارنة (er + than)',
    b: 'المقارنة القصيرة: صفة + er + than — higher than / older than / stronger than.',
    fam: 'comparison',
    evidence: '"My frog can jump higher than your frog," the stranger said.'
  },
  'cl-jumping-frog-b1': {
    t: 'المقارنة والتفضيل (more … than / higher than)',
    b: 'المقارنة: er + than أو more + صفة + than — higher than any frog / won more races than any other.',
    fam: 'comparison',
    evidence: 'the frog could jump higher than any frog in Calaveras County'
  },
  'b2-broken-window': {
    t: 'الماضي التام (had + التصريف التالت)',
    b: 'الماضي التام: had + التصريف التالت لحاجة حصلت قبل حاجة تانية — he had been afraid / the ball had been his.',
    fam: 'past_perf',
    evidence: 'Youssef heard the sound he had been afraid of all afternoon.'
  },
  'c1-the-quiet-room': {
    t: 'المبني للمجهول في الحكي (was / had been + التصريف التالت)',
    b: 'المبني للمجهول في السرد: be (was / were / had been) + التصريف التالت — was tiled / had been removed / had been told.',
    fam: 'passive',
    evidence: 'the space where it had stood was tiled over'
  },
  'doctor': {
    t: 'have / has + اسم (الملكية)',
    b: 'have مع I / you / we / they · has مع he / she / it — Ali has a fever / I have a headache.',
    fam: 'pres3',
    evidence: "Ali has a bad fever, and the doctor's door is closed."
  },
  'familyrecipe': {
    t: 'الماضي التام (had + التصريف التالت)',
    b: 'had + التصريف التالت لحاجة حصلت قبل حاجة تانية في الماضي — had cooked / had learned / had written.',
    fam: 'past_perf',
    evidence: 'His grandfather had cooked in a small restaurant for forty years.'
  },
  'phone': {
    t: 'الحكي في المضارع البسيط (he / she / it + s)',
    b: 'الحكي في المضارع البسيط: الفعل بياخد s مع الفاعل المفرد — Khaled writes / the phone rings / a van stops.',
    fam: 'pres3',
    evidence: 'Khaled writes the room number on his hand with a pen, puts on a coat, and runs down four floors.'
  },
  'c2n-garden-party': {
    t: 'so + صفة + that (النتيجة)',
    b: 'so + صفة + that + النتيجة — so perfect that … / so lavish that …',
    fam: 'result',
    evidence: 'The weather was so perfect that the garden party could not possibly be cancelled.'
  },
  'c2n-the-dead': {
    t: 'الجملة الموصولة (that / who) في الوصف',
    b: 'الجملة الموصولة بتوصف الاسم اللي قبلها: a narrow house that smelled of polish / a comfort that shamed him.',
    fam: 'relative',
    evidence: 'The Misses Morkan gave their annual dance in a narrow house that smelled of polish.'
  },
  'c1-the-lost-minute': {
    t: 'المبني للمجهول (was + التصريف التالت)',
    b: 'المبني للمجهول: was / were + التصريف التالت — was checked / was written / was set by the trains.',
    fam: 'passive',
    evidence: "The station's clock was checked against the national signal every morning."
  }
};

/* ---------- 7ب) بناء الكارت ---------- */
/* أول جملة من شرح القاعدة: تتسخدم كصيغة لو القاعدة جاية من RULE_OVERRIDES
   (عائلة القاعدة مش عائلة الدرس، فصيغة العائلة بتطلع قاعدة تانية خالص) */
function firstClause(b) {
  var t = String(b || '').split(/[.؟!]/)[0].trim();
  if (t.length > 110) { t = t.slice(0, 110).trim(); }
  return t;
}

function cardOf(st, rule, fam, drill, listen, src) {
  /* القاعدة اللي الكارت بيطبعها هي اللي بتحدد الصيغة والقالب.
     قبل كده كانوا بيتاخدوا من العائلة، فلما القاعدة تيجي من override
     كان القالب بيطلع قاعدة درس تاني (fish: near/behind و قالبها in/on/at). */
  const overridden = !!rule._ov;
  const pattern = overridden ? (rule.pattern || rule.t) : fam.pattern;
  const formula = overridden ? (rule.formula || firstClause(rule.b) || rule.t) : (fam.formula || '');
  return {
    id: st.id, level: st._L, title: st.titleAr || st.title || st.id,
    rule: { t: rule.t, b: rule.b || '' },
    fam: fam.id, src: src,
    pattern: pattern, formula: formula,
    listen, drill,
    short: drill.length < 2 ? 1 : 0
  };
}

function buildCard(st) {
  const ov = RULE_OVERRIDES[st.id];
  /* لو فيه override، قاعدته هي اللي تتاخد — مش قاعدة الدرس اللي بنفس العنوان */
  const lessonRules = ((st.lesson && st.lesson.grammar) || []).filter(x => x && x.t && !(ov && x.t === ov.t));
  const allRules = ov ? [{ t: ov.t, b: ov.b, _fam: ov.fam, _ov: 1, pattern: ov.pattern, formula: ov.formula }].concat(lessonRules) : lessonRules;
  if (!allRules.length) { return { skip: 'مفيش قواعد' }; }
  /* القواعد اللي عنوانها قاعدة حقيقية الأول، وبعدها العناوين الوصفية (C1/C2) */
  const rules = allRules.filter(x => isRuleTitle(x.t)).concat(allRules.filter(x => !isRuleTitle(x.t)));
  const sents = sentencesOf(st);

  /* ١) أفضل قاعدة عندها جُمل في نص الدرس */
  let best = null;
  for (const rule of rules) {
    const fam = rule._fam ? FAMILIES.find(f => f.id === rule._fam) : pickFamily(rule.t, rule.b);
    if (!fam) { continue; }
    const pool = gatherPool(st, rule, fam);
    if (pool && pool.length && (!best || pool.length > best.pool.length)) { best = { rule, fam, pool }; }
  }

  if (best) {
    const { rule, fam, pool } = best;
    const drill = [], seen = new Set();
    for (const p of pool) {
      if (drill.length >= 5) { break; }
      const q = blank(p.s.en, p.hit.tok);
      if (seen.has(q)) { continue; }
      seen.add(q);
      drill.push({ q, a: p.hit.answer, o: p.opts, ar: p.s.ar, hint: p.hit.hint || '', why: whyFor(fam, p.hit.answer, p.hit.hint), src: p.s.en });
    }
    /* ٢) لو التدريب أقل من ٣، نكمّله من تمارين الدرس (بعد نفس البوابات) */
    if (drill.length < 3) {
      for (const d of exDrill(st, rule, fam, 5 - drill.length)) {
        if (seen.has(d.q)) { continue; }
        seen.add(d.q);
        drill.push(d);
      }
    }
    /* ٣) لو التدريب لسه أقل من ٢: نضيف «رتّب الجملة» من جملة تانية في الدرس
       بتحتوي نفس التركيب (مش جملة مؤلَّفة، ومش قاعدة تانية) */
    if (drill.length < 2) {
      for (const s2 of sents) {
        if (drill.length >= 3) { break; }
        const b = buildFromSentence(s2, fam, rule, seen);
        if (!b) { continue; }
        seen.add(s2.en);
        drill.push(b);
      }
    }
    /* لسه واحد؟ نضيف «رتّب» لنفس الجملة اللي السؤال اتاخد منها (نفس التركيب) */
    if (drill.length < 2 && drill[0] && drill[0].src) {
      const b2 = buildFromSentence({ en: drill[0].src, ar: drill[0].ar }, fam, rule, new Set());
      if (b2) { drill.push(b2); }
    }
    /* كارت بعنصر تدريب واحد مسموح بس لو الاستماع ٤ جُمل على الأقل */
    if (drill.length >= 2 || (drill.length === 1 && pool.length >= 1)) {
      const listen = [], lSeen = new Set();
      for (const p of pool) {
        if (listen.length >= 5) { break; }
        if (lSeen.has(p.s.en)) { continue; }
        lSeen.add(p.s.en);
        listen.push({ en: p.s.en, ar: p.s.ar });
      }
      for (const s of sents) {
        if (listen.length >= 5) { break; }
        const n = tokens(s.en).length;
        if (n < 3 || n > 30 || lSeen.has(s.en)) { continue; }
        lSeen.add(s.en);
        listen.push({ en: s.en, ar: s.ar });
      }
      if (listen.length >= (drill.length === 1 ? 4 : 3)) {
        return { card: cardOf(st, rule, fam, drill, listen, drill.some(d => d.t === 'build' || d.ar === '') ? 'ex' : undefined) };
      }
    }
  }

  /* ٣) مفيش جُمل كفاية: نجرب تمارين الدرس على كل قاعدة في الدرس */
  let lastSkip = { skip: 'مفيش جمل ولا تمارين كفاية' };
  for (const rule of rules) {
    const fam = rule._fam ? FAMILIES.find(f => f.id === rule._fam) : pickFamily(rule.t, rule.b);
    if (!fam) { continue; }
    const drill = exDrill(st, rule, fam, 5);
    if (drill.length < 2) { continue; }
    const listen = [];
    for (const s of sents) {
      if (listen.length >= 5) { break; }
      const n = tokens(s.en).length;
      if (n < 3 || n > 30) { continue; }
      listen.push({ en: s.en, ar: s.ar });
    }
    if (listen.length < 3) { lastSkip = { skip: 'استماع قليل' }; continue; }
    return { card: cardOf(st, rule, fam, drill, listen, 'ex') };
  }
  return lastSkip;
}

/* ---------- 8) التشغيل ---------- */
function main() {
const cards = {}, report = [];
let made = 0, skipped = 0;
for (const st of stories) {
  if (DROP_CARDS.has(st.id)) { skipped++; report.push(st._L + '\t' + st.id + '\tcard dropped: rule has no matching family'); continue; }
  const r = buildCard(st);
  if (r.card) { cards[st.id] = r.card; made++; }
  else { skipped++; report.push(st._L + '\t' + st.id + '\t' + (r.skip || '?')); }
}

const outDir = path.join(APP, 'out');
fs.mkdirSync(outDir, { recursive: true });
/* ملف الداتا بيتكتب في جذر الأب (english/) عشان هو اللي بيتحمّل في index.html */
fs.writeFileSync(path.join(APP, 'hk-dcards-data.js'),
  '/* حكايات · كروت الدروس — متولّد من gen.js. متعدّلش بإيدك. */\n' +
  'window.HK_DCARDS=' + JSON.stringify(cards) + ';\n');
fs.writeFileSync(path.join(outDir, 'report.txt'),
  'stories\t' + stories.length + '\ncards\t' + made + '\nskipped\t' + skipped + '\n\n' + report.join('\n'));

/* ---------- 9) فحص: كل سؤال بيختبر القاعدة اللي على الكارت؟ ---------- */
const FAM_BY_ID = {};
FAMILIES.forEach(f => { if (f.id) FAM_BY_ID[f.id] = f; });
let badCards = 0, badItems = 0, allItems = 0, exCards = 0;
const badSample = [];
Object.keys(cards).forEach(id => {
  const c = cards[id];
  const fam = FAM_BY_ID[c.fam] || { id: c.fam };
  const must = mustHaveTokens({ t: c.rule.t }, fam);
  let bad = 0;
  if (c.src === 'ex') exCards++;
  (c.drill || []).forEach(d => {
    if (d.t === 'build') {
      if (!d.a || !Array.isArray(d.words) || d.words.length < 3) { bad++; badItems++; }
      return;
    }
    allItems++;
    const low = ' ' + String(d.q || '').toLowerCase() + ' ';
    let ok = !must.length || must.some(w => low.indexOf(' ' + w) >= 0);
    if (ok) {
      const ruleToks = tokens(c.rule.t || '').map(x => x.low);
      if (!testsRule(d.a, fam, ruleToks)) { ok = false; }
    }
    /* الاختيارات: ٣ مختلفة، صيغ حقيقية، والإجابة مرة واحدة */
    if (ok) {
      const o = d.o || [];
      if (o.length !== 3) { ok = false; }
      else if (new Set(o.map(x => String(x).toLowerCase())).size !== 3) { ok = false; }
      else if (o.filter(x => x === d.a).length !== 1) { ok = false; }
      else if (!o.every(x => isRealOption(x, d.a, { id: c.fam }))) { ok = false; }
    }
    /* الشرح موجود ومكتوب من السؤال */
    if (ok && !d.why) { ok = false; }
    if (!ok) { bad++; badItems++; }
  });
  if (bad) {
    badCards++;
    if (badSample.length < 8) {
      badSample.push(id + ' (' + bad + ') ' + c.rule.t + ' | fam=' + c.fam + ' must=' + must.join(','));
      if (process.env.HK_DEBUG) {
        (c.drill || []).forEach(d => {
          if (d.t === 'build') return;
          const low = ' ' + String(d.q || '').toLowerCase() + ' ';
          const ruleToks2 = tokens(c.rule.t || '').map(x => x.low);
          if ((must.length && !must.some(w => low.indexOf(' ' + w) >= 0)) || !testsRule(d.a, fam, ruleToks2)) {
            console.log('   BAD ITEM', id, '| fam=' + c.fam + ' |', d.q, '| ans', d.a, '| kind', answerKinds(d.a).join('+'));
          }
        });
      }
    }
  }
});
fs.writeFileSync(path.join(outDir, 'audit.txt'),
  'cards\t' + Object.keys(cards).length +
  '\nbad_cards\t' + badCards + '\nbad_items\t' + badItems + '\nall_items\t' + allItems +
  '\nex_cards\t' + exCards + '\n\n' + badSample.join('\n'));
if (badCards || badItems) {
  console.error('AUDIT FAILED — المولّد أنتج كروت فيها أسئلة مش بتختبر قاعدتها. مش هينشر.');
  process.exitCode = 1;
}
console.log('AUDIT: cards', Object.keys(cards).length, '| bad cards', badCards, '| bad items', badItems, '/', allItems, '| ex-sourced', exCards);
badSample.forEach(x => console.log('  -', x));

const byLevel = {};
Object.values(cards).forEach(c => { byLevel[c.level] = (byLevel[c.level] || 0) + 1; });
const famCount = {};
Object.values(cards).forEach(c => { famCount[c.fam] = (famCount[c.fam] || 0) + 1; });
console.log('stories', stories.length, '| cards', made, '| skipped', skipped);
console.log('by level', JSON.stringify(byLevel));
console.log('families', JSON.stringify(famCount, null, 0));
const first = Object.values(cards)[0];
console.log('--- sample card ---');
console.log(JSON.stringify(first, null, 1).slice(0, 1200));
}

if (require.main === module) { main(); }

module.exports = {
  stories, buildCard, pickFamily, mustHaveTokens, gatherPool, sentencesOf, tokens,
  TESTS_MAP, WORD_FAMS, WORD_EXTRA, V, POS, isRuleTitle, isRealOption, cleanOptions,
  FAMILIES, whyFor
};
