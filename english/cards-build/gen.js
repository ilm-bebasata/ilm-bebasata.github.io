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
function ingForm(b) {
  if (b === 'be') return 'being';
  if (/ie$/.test(b)) return b.slice(0, -2) + 'ying';
  if (/e$/.test(b) && !/ee$/.test(b)) return b.slice(0, -1) + 'ing';
  if (/[^aeiou][aeiou][bdgklmnprt]$/.test(b) && b.length <= 5) return b + b.slice(-1) + 'ing';
  return b + 'ing';
}
function edForm(b) {
  if (/e$/.test(b)) return b + 'd';
  if (/[^aeiou]y$/.test(b)) return b.slice(0, -1) + 'ied';
  if (/[^aeiou][aeiou][bdgklmnprt]$/.test(b) && b.length <= 5) return b + b.slice(-1) + 'ed';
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

function isRealOption(opt, answer, fam) {
  const s = String(opt == null ? '' : opt).trim().replace(/\s+/g, ' ');
  if (!s) { return false; }
  if (s !== String(opt).trim()) { return false; }              /* مسافات زيادة */
  const words = s.toLowerCase().split(' ');
  if (words.length === 1) {
    const w = words[0];
    if (ALL_FORMS.has(w) || FUNC_WORDS.has(w)) { return true; }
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

const WORD_FAMS = {
  relative: ['who', 'which', 'that', 'whose', 'where'],
  reported: ['said', 'told', 'says'],
  wish: ['wish', 'wished', 'hope'],
  whoever: ['whoever', 'whatever', 'whichever', 'whenever'],
  purpose: ['to', 'so', 'that'],
  reason: ['because', 'since', 'as'],
  result: ['that', 'so', 'such'],
  concession: ['though', 'although', 'however'],
  time: ['before', 'after', 'when', 'while', 'until'],
  adverbs: ['always', 'often', 'sometimes', 'never', 'usually'],
  articles: ['a', 'an', 'the'],
  prep: ['in', 'on', 'at', 'by', 'with', 'for'],
  quant: ['much', 'many', 'both', 'neither', 'less', 'enough', 'few', 'little'],
  possessive: ['my', 'your', 'his', 'her', 'its', 'their', 'him', 'them', 'himself'],
  one_others: ['one', 'others', 'other'],
  hedge: ['perhaps', 'probably', 'maybe', 'sometimes'],
  prep_word: ['about', 'against', 'of', 'for', 'at']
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
const VERB_KINDS = {
  pres3: ['s'], pres_base: ['base'], pres_any: ['s', 'base'], past: ['past'],
  pres_perf: ['pp'], past_perf: ['pp'], passive: ['pp'], passive_perfect: ['pp'],
  deduction: ['pp'], pres_cont: ['ing'], past_cont: ['ing'], past_perf_cont: ['ing'],
  future_will: ['base'], would: ['base'], modal: ['base'], after_not: ['base'],
  used_to: ['base'], want_to: ['base'], imperative: ['base'], conditional: ['base', 'pp']
};
function answerKind(ans) {
  var low = String(ans || '').toLowerCase().trim();
  if (V.pp[low]) { return 'pp'; }
  if (V.past[low]) { return 'past'; }
  if (V.s[low]) { return 's'; }
  if (V.ing[low]) { return 'ing'; }
  if (V.base.has(low)) { return 'base'; }
  return 'word';
}
/* السؤال لازم يختبر القاعدة اللي على الكارت — مش أي حاجة تانية */
function testsRule(ans, fam, ruleToks) {
  var low = String(ans || '').toLowerCase().trim();
  var kinds = VERB_KINDS[fam.id];
  if (kinds && kinds.length) {
    var k = answerKind(low);
    if (kinds.indexOf(k) < 0) { return false; }
    /* القاعدة اللي فيها كلمة إنجليزي زيادة (so / every / since) لازم السؤال يذكرها */
    return true;
  }
  var list = WORD_FAMS[fam.id] || WORD_EXTRA[fam.id] || [];
  if (!list.length) { return false; }
  if (list.indexOf(low) < 0) { return false; }
  if (ruleToks && ruleToks.length) {
    var hit = ruleToks.filter(function (w) { return list.indexOf(w) >= 0; });
    if (hit.length && hit.indexOf(low) < 0) { return false; }
  }
  return true;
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
  /* مفيش مطابقة في العنوان → نجرّب العنوان + الشرح */
  const tb = (title || '') + ' ' + (body || '');
  for (const f of FAMILIES) {
    if (f.skip) continue;
    if ((f.t || []).some(re => re.test(tb))) return f;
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
const CONNECTORS = ['before', 'after', 'when', 'while', 'until', 'because', 'since', 'so', 'that',
  'will', 'would', 'if', 'unless', 'though', 'although', 'however', 'who', 'which', 'whose',
  'where', 'whoever', 'whatever', 'whenever', 'never', 'rarely', 'seldom', 'there', 'used',
  'wish', 'said', 'told', 'much', 'many', 'less', 'enough', 'as'];
function mustHaveTokens(rule, fam) {
  var toks = tokens(rule.t || '').map(t => t.low);
  var own = (fam && (WORD_FAMS[fam.id] || WORD_EXTRA[fam.id])) || [];
  var out = [];
  for (var i = 0; i < toks.length; i++) {
    var w = toks[i];
    if (CONNECTORS.indexOf(w) < 0) { continue; }
    /* لو الكلمة نفسها هي اللي العائلة بتدرّسها (that في this/that/these/those) مش شرط */
    if (own.indexOf(w) >= 0) { continue; }
    if (out.indexOf(w) < 0) { out.push(w); }
  }
  return out;
}

function gatherPool(st, rule, fam) {
  let test = TESTS_MAP[fam.test];
  if (!test) return null;
  if (WORD_FAMS[fam.id]) {
    const full = WORD_FAMS[fam.id];
    const inRule = tokens(rule.t + ' ' + (rule.b || '')).map(t => t.low).filter(w => full.includes(w));
    if (inRule.length) test = TESTS.word(inRule, full);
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
  const rules = ((st.lesson && st.lesson.grammar) || []).filter(x => x && x.t && isRuleTitle(x.t));
  if (!rules.length) return { skip: 'مفيش قواعد' };
  const sents = sentencesOf(st);

  let chosen = null, firstFam = null, firstRule = null;
  for (const rule of rules) {
    const fam = pickFamily(rule.t, rule.b);
    if (!fam) continue;
    if (!firstFam) { firstFam = fam; firstRule = rule; }
    const pool = gatherPool(st, rule, fam);
    if (pool && pool.length >= 3) { chosen = { rule, fam, pool }; break; }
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
  if (drill.length < 3) return exFallback(st, rule, fam, sents, drill.length);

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
    if (n < 4 || n > 18 || lSeen.has(s.en)) continue;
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

/* ---------- 7ب) بديل: تمارين الدرس المكتوبة ---------- */
function exFallback(st, rule, fam, sents, poolLen) {
  const allEx = (st.lesson && st.lesson.ex) || [];
  const ruleWords = tokens((rule.t || '') + ' ' + (rule.b || '')).map(t => t.low).filter(w => w.length > 2);
  const relevant = (e) => {
    if (!ruleWords.length) return true;
    const hay = ((e.q || '') + ' ' + (e.why || '') + ' ' + (e.answer || '')).toLowerCase();
    return ruleWords.some(w => hay.indexOf(w) >= 0);
  };
  const ruleToks = tokens(rule.t || '').map(t => t.low);
  const must = mustHaveTokens(rule, fam);
  const ex = allEx.filter(e => e && Array.isArray(e.options) && e.options.length >= 3 && /___/.test(e.q || '') && relevant(e)
    && testsRule(e.options[e.answer] != null ? e.options[e.answer] : e.options[0], fam, ruleToks)
    && (!must.length || must.some(w => (' ' + String(e.q || '').toLowerCase() + ' ').indexOf(' ' + w) >= 0)));
  const orders = allEx.filter(e => e && e.type === 'order' && e.answer && Array.isArray(e.words) && e.words.length >= 4 && relevant(e));
  if (ex.length + orders.length < 2) return { skip: 'جُمل القاعدة ' + poolLen + ' + مفيش تمارين: ' + rule.t };
  const drill = [], seen = new Set();
  for (const e of ex) {
    if (drill.length >= 5) break;
    const q = String(e.q).trim();
    if (seen.has(q)) continue;
    seen.add(q);
    const ans = e.options[e.answer] != null ? e.options[e.answer] : e.options[0];
    const others = e.options.filter(o => o !== ans).slice(0, 2);
    const opts2 = cleanOptions([ans].concat(others), ans, fam);
    if (!opts2) continue;
    const rest = q.replace(/___/g, ' ');
    const rx = new RegExp('\\b' + String(ans).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b', 'i');
    if (rx.test(rest)) continue;
    drill.push({ q, a: ans, o: opts2, ar: '', hint: '', why: whyFor(fam, ans, '') });
  }
  for (const o of orders) {
    if (drill.length >= 5) break;
    const words = o.words.slice();
    const key = 'build:' + o.answer;
    if (seen.has(key)) continue;
    seen.add(key);
    drill.push({ q: 'رتّب الجملة', t: 'build', words: shuffleWords(words), a: String(o.answer).trim(), o: [], ar: '', hint: '', why: whyFor(fam, '', '') });
  }
  if (drill.length < 2) return { skip: 'مفيش تمارين كفاية: ' + rule.t };
  const listen = [];
  for (const s of sents) {
    if (listen.length >= 5) break;
    const n = tokens(s.en).length;
    if (n < 4 || n > 18) continue;
    listen.push({ en: s.en, ar: s.ar });
  }
  if (listen.length < 3) return { skip: 'استماع قليل' };
  return {
    card: {
      id: st.id, level: st._L, title: st.titleAr || st.title || st.id,
      rule: { t: rule.t, b: rule.b || '' },
      fam: fam.id, src: 'ex',
      pattern: fam.pattern, formula: fam.formula || '',
      listen, drill
    }
  };
}

/* ---------- 8) التشغيل ---------- */
const cards = {}, report = [];
let made = 0, skipped = 0;
for (const st of stories) {
  const r = buildCard(st);
  if (r.card) { cards[st.id] = r.card; made++; }
  else { skipped++; report.push(st._L + '\t' + st.id + '\t' + (r.skip || '?')); }
}

/* حارس: ممنوع المولّد يكتب ملف فيه كروت أقل من اللي على القرص.
   كان بيقصّ المجموعة بصمت (150 → 112 → 102) وده اللي ضيّع 48 كارت. */
(function guardNoShrink() {
  const liveFile = path.join(APP, 'hk-dcards-data.js');
  if (!fs.existsSync(liveFile)) { return; }
  let liveKeys = [];
  try {
    const m = fs.readFileSync(liveFile, 'utf8').match(/window\.HK_DCARDS\s*=\s*(\{[\s\S]*\})/);
    if (m) { liveKeys = Object.keys(JSON.parse(m[1])); }
  } catch (e) { liveKeys = []; }
  if (!liveKeys.length) { return; }
  const newKeys = Object.keys(cards);
  const lost = liveKeys.filter(k => newKeys.indexOf(k) === -1);
  if (lost.length) {
    throw new Error('REFUSED: gen.js هيكتب ' + newKeys.length + ' كارت بدل ' + liveKeys.length + ' — كروت ضايعة: ' + lost.join(', '));
  }
})();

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
  if (bad) { badCards++; if (badSample.length < 8) badSample.push(id + ' (' + bad + ') ' + c.rule.t); }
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
