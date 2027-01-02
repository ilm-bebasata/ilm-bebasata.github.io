/* ============================================================================
   حكايات · hk-exercise-pro.js · Phase 5 — تمارين متوازنة من أي قصة
   ----------------------------------------------------------------------------
   مولّد قوالب (template generator) بيشتق مجموعة تمارين متوازنة من بيانات
   القصة نفسها — من غير أي محتوى مؤلَّف جديد ومن غير لمس بيانات القصص:

     vocab-context   كلمة مفتاحية محذوفة من جملة حقيقية من القصة → اختارها
     vocab-meaning   كلمة مفتاحية → معناها العربي (مشتتات من نفس القصة)
     listen-word     اسمع الكلمة بسرعة المستوى → اختارها مكتوبة
     listen-sentence اسمع جملة من القصة → اختار ترجمتها العربية
     dictation       اسمع الكلمة → اكتبها
     ordering        رتّب كلمات جملة حقيقية من القصة
     matching        طابق كلمات القصة الحالية بمعانيها (مش كلمات عشوائية)
     production      اكتب بنفسك مستخدمًا كلمات القصة + قائمة مراجعة عربية

   ضمانات المولّد (verify() بيفحصها، وأي عنصر يفشل بيترمي):
     - مفتاح الإجابة متحقق منه ضد نص القصة (الكلمة/الجملة موجودة فعلًا)
     - الخيارات فريدة بعد التطبيع، والإجابة الصحيحة واحدة بس، ومخلّطة
       ببذرة ثابتة من معرّف القصة (نفس القصة = نفس المجموعة، مواضع متوازنة)
     - المشتتات من نفس القصة ومش موجودة في جملة السؤال (vocab-context)
     - الصوت: مصدر واحد دايمًا (إلغاء TTS + إيقاف أي <audio> + stopPlay)
       وبسرعة المستوى من hk-voice (A1 .78 … C2 1.10)، واختيار المستخدم
       hkRateOverride بيكسب زي باقي التطبيق.

   أخطاء للمراجعة (mistake-review queue):
     - أي إجابة غلط هنا بتتسجل في localStorage «hkMistakesV1» مع العنصر
       كاملًا، وبتظهر في «أخطائي» من الجلسة اللي بعدها (sessionStorage
       بيعرّف الجلسة الحالية) — ومن غير ضغط: مفيش قلوب ولا عدّ تنازلي.
     - أخطاء دروس lesson.js (LES.wrong) بتتلقط تلقائيًا وتدخل نفس الطابور.
     - الإجابة الصح في المراجعة بتشيل العنصر من الطابور.

   الربط: زرار «تمارين متوازنة» + «أخطائي» بيتحقنوا في صندوق مهام النهاردة
   (#hkQuests) من غير تعديل hk-quests.js. API: window.HKExercisePro
   { build, verify, open, openMatching, openMistakes, mistakes,
     recordMistake, clearMistake, matchingPairs, speak, RATES, TYPES }
   ES5 · أوفلاين · من غير حساب/إعلانات/شبكة. بيشتغل في Node للاختبار
   (module.exports) من غير DOM.
   ========================================================================== */
(function (root) {
  'use strict';
  if (root && root.HKExercisePro) return;

  var RATES = { A1: 0.78, A2: 0.85, B1: 0.92, B2: 1.0, C1: 1.05, C2: 1.1 };
  var PAUSES = { A1: 650, A2: 540, B1: 450, B2: 380, C1: 320, C2: 280 };
  var TYPES = ['vocab-context', 'vocab-meaning', 'listen-word', 'listen-sentence',
               'dictation', 'ordering', 'matching', 'production'];
  /* ترتيب المجموعة المتوازنة: فهم في سياق ← استماع ← ترتيب ← معنى ←
     استماع كلمة ← إملاء ← مطابقة ← إنتاج حر في الآخر */
  var SET_ORDER = ['vocab-context', 'listen-sentence', 'ordering', 'vocab-meaning',
                   'listen-word', 'dictation', 'matching', 'production'];

  /* ---------- أدوات نقية (تشتغل في المتصفح وNode) ---------- */
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }
  function norm(s) {
    return String(s || '').toLowerCase().replace(/[’‘]/g, "'")
      .replace(/[^a-z0-9' ]/g, ' ').replace(/\s+/g, ' ').replace(/^\s+|\s+$/g, '');
  }
  function normAr(s) { return String(s || '').replace(/\s+/g, ' ').replace(/^\s+|\s+$/g, ''); }
  function hashSeed(str) {
    var h = 2166136261, i;
    str = String(str || 'hekayat');
    for (i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = (h * 16777619) >>> 0; }
    return h >>> 0;
  }
  function rng(seed) { /* mulberry32 — خلط قابل لإعادة الإنتاج */
    var a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      var t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function shuffle(arr, rand) {
    var a = arr.slice(), i, j, t;
    for (i = a.length - 1; i > 0; i--) {
      j = Math.floor(rand() * (i + 1)); t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function uniqBy(arr, keyFn) {
    var seen = {}, out = [];
    arr.forEach(function (x) {
      var k = keyFn(x);
      if (k && !seen[k]) { seen[k] = 1; out.push(x); }
    });
    return out;
  }

  /* ---------- استخراج مادة القصة ---------- */
  function keywords(story) {
    var key = (story && Array.isArray(story.key)) ? story.key : [];
    var gloss = (story && story.gloss && typeof story.gloss === 'object') ? story.gloss : {};
    var out = key.filter(function (k) { return k && k.w && k.ar; })
      .map(function (k) { return { w: String(k.w).trim(), ar: normAr(k.ar) }; });
    if (out.length < 4) { /* احتياطي: gloss نفسه */
      Object.keys(gloss).forEach(function (w) {
        if (/^[A-Za-z][A-Za-z'-]{2,}$/.test(w) && /[؀-ۿ]/.test(gloss[w] || '') &&
            String(gloss[w]).length <= 40) out.push({ w: w, ar: normAr(gloss[w]) });
      });
    }
    return uniqBy(out, function (k) { return norm(k.w); })
      .filter(function (k) { return k.w.indexOf(' ') < 0; });
  }
  function sentences(story) {
    var out = [];
    ((story && Array.isArray(story.chapters)) ? story.chapters : []).forEach(function (ch, ci) {
      ((ch && Array.isArray(ch.sentences)) ? ch.sentences : []).forEach(function (s) {
        if (!s || !s.en) return;
        var en = String(s.en).replace(/[“”«»]/g, '').replace(/\s+/g, ' ').trim();
        var words = en.split(/\s+/).filter(Boolean);
        if (words.length >= 3) out.push({ en: en, ar: normAr(s.ar || ''), words: words, chapter: ci });
      });
    });
    return out;
  }
  function wordRe(w) {
    return new RegExp('\\b' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') +
      "(s|es|d|ed|ing)?\\b", 'i');
  }
  function findContext(kw, sents, rand) {
    var exact = [], stem = [], re = wordRe(kw.w);
    sents.forEach(function (s) {
      var m = s.en.match(re);
      if (!m) return;
      if (norm(m[0]) === norm(kw.w)) exact.push({ s: s, form: m[0] });
      else stem.push({ s: s, form: m[0] });
    });
    var pool = exact.length ? exact : stem;
    if (!pool.length) return null;
    /* جملة قصيرة نسبيًا أوضح للتمرين */
    pool.sort(function (a, b) { return a.s.words.length - b.s.words.length; });
    return pool[Math.floor(rand() * Math.min(pool.length, 3))];
  }

  /* ---------- بناة الأنواع (كل واحد بيرجع عنصر أو null) ---------- */
  function base(story, type, skill, target) {
    return {
      id: story.id + ':' + type + ':' + norm(target || ''),
      storyId: story.id, level: story.level || 'A1',
      titleAr: story.titleAr || story.title || '',
      type: type, skill: skill, target: target || ''
    };
  }
  function mcq(item, options, answerText, rand) {
    var opts = shuffle(uniqBy(options, function (o) { return norm(o) || normAr(o); }), rand);
    item.options = opts;
    item.answer = opts.indexOf(answerText);
    item.answerText = answerText;
    return item.answer >= 0 && opts.length >= 3 ? item : null;
  }
  function distractors(keys, notW, n, rand, field) {
    var pool = keys.filter(function (k) { return norm(k.w) !== norm(notW); });
    return shuffle(pool, rand).slice(0, n).map(function (k) { return k[field || 'w']; });
  }

  function buildVocabContext(story, keys, sents, rand, used) {
    var order = shuffle(keys.filter(function (k) { return !used[k.w]; }), rand), i, ctx;
    for (i = 0; i < order.length; i++) {
      ctx = findContext(order[i], sents, rand);
      if (!ctx) continue;
      var kw = order[i];
      /* مشتتات مش موجودة في الجملة عشان الإجابة تبقى واحدة بجد */
      var dis = keys.filter(function (k) {
        return norm(k.w) !== norm(kw.w) && !wordRe(k.w).test(ctx.s.en);
      });
      if (dis.length < 2) continue;
      var item = base(story, 'vocab-context', 'vocab', kw.w);
      item.promptAr = 'اختار الكلمة اللي تكمل الجملة من القصة:';
      item.sentence = ctx.s.en;
      item.blankSentence = ctx.s.en.replace(new RegExp(wordRe(kw.w).source, 'gi'), '_____');
      item.sentenceAr = ctx.s.ar;
      item.why = kw.w + ' = ' + kw.ar;
      used[kw.w] = 1;
      return mcq(item, [ctx.form].concat(shuffle(dis, rand).slice(0, 3)
        .map(function (k) { return k.w; })), ctx.form, rand);
    }
    return null;
  }
  function buildVocabMeaning(story, keys, sents, rand, used) {
    var order = shuffle(keys.filter(function (k) { return !used[k.w]; }), rand);
    if (!order.length) return null;
    var kw = order[0];
    var dis = uniqBy(keys.filter(function (k) {
      return norm(k.w) !== norm(kw.w) && normAr(k.ar) !== normAr(kw.ar);
    }), function (k) { return normAr(k.ar); });
    if (dis.length < 2) return null;
    var item = base(story, 'vocab-meaning', 'vocab', kw.w);
    item.promptAr = 'إيه معنى الكلمة دي؟';
    item.promptEn = kw.w;
    item.say = kw.w;
    item.why = kw.w + ' = ' + kw.ar;
    used[kw.w] = 1;
    return mcq(item, [kw.ar].concat(shuffle(dis, rand).slice(0, 3)
      .map(function (k) { return k.ar; })), kw.ar, rand);
  }
  function buildListenWord(story, keys, sents, rand, used) {
    var order = shuffle(keys.filter(function (k) { return !used[k.w]; }), rand);
    if (!order.length || keys.length < 4) return null;
    var kw = order[0];
    var item = base(story, 'listen-word', 'listening', kw.w);
    item.promptAr = 'اسمع الكلمة واختارها مكتوبة:';
    item.say = kw.w;
    item.why = kw.w + ' = ' + kw.ar;
    used[kw.w] = 1;
    return mcq(item, [kw.w].concat(distractors(keys, kw.w, 3, rand)), kw.w, rand);
  }
  function buildListenSentence(story, keys, sents, rand) {
    /* سقف طول الجملة بيكبر مع المستوى: جمل C2 الطويلة هي التمرين نفسه */
    var cap = { A1: 14, A2: 16, B1: 20, B2: 24, C1: 28, C2: 32 }[story.level] || 20;
    var pool = sents.filter(function (s) {
      return s.ar && s.words.length >= 4 && s.words.length <= cap;
    });
    if (pool.length < 4) return null;
    var pick = shuffle(pool, rand);
    var s = pick[0];
    var dis = uniqBy(pick.slice(1).filter(function (x) { return normAr(x.ar) !== normAr(s.ar); }),
      function (x) { return normAr(x.ar); }).slice(0, 3);
    if (dis.length < 2) return null;
    var item = base(story, 'listen-sentence', 'listening', s.en.slice(0, 40));
    item.promptAr = 'اسمع الجملة واختار معناها:';
    item.say = s.en;
    item.sentence = s.en;
    item.why = s.en + ' — ' + s.ar;
    return mcq(item, [s.ar].concat(dis.map(function (x) { return x.ar; })), s.ar, rand);
  }
  function buildDictation(story, keys, sents, rand, used) {
    var order = shuffle(keys.filter(function (k) {
      return !used[k.w] && /^[A-Za-z][A-Za-z'-]+$/.test(k.w);
    }), rand);
    if (!order.length) return null;
    var kw = order[0];
    var item = base(story, 'dictation', 'listening', kw.w);
    item.promptAr = 'اسمع الكلمة واكتبها بالإنجليزي:';
    item.say = kw.w;
    item.answerText = kw.w;
    item.why = kw.w + ' = ' + kw.ar;
    used[kw.w] = 1;
    return item;
  }
  function buildOrdering(story, keys, sents, rand) {
    var pool = sents.filter(function (s) {
      return s.words.length >= 4 && s.words.length <= 14 &&
        !/[“”«»]/.test(s.en) && s.en.indexOf('—') < 0;
    });
    if (!pool.length) {
      pool = sents.filter(function (s) { return s.words.length >= 4 && s.words.length <= 18; });
    }
    if (!pool.length) { /* قصص C2 جملها طويلة أصلًا: أقصر جملة هي التمرين */
      pool = sents.filter(function (s) { return s.words.length >= 4 && s.words.length <= 22; });
    }
    if (!pool.length) return null;
    /* الأقصر أوضح، مع تنويع بسيط بالبذرة */
    pool.sort(function (a, b) { return a.words.length - b.words.length; });
    var s = pool[Math.floor(rand() * Math.min(pool.length, 5))];
    var chips = shuffle(s.words, rand), tries = 0;
    while (chips.join(' ') === s.words.join(' ') && tries++ < 8) chips = shuffle(s.words, rand);
    var item = base(story, 'ordering', 'grammar', s.en.slice(0, 40));
    item.promptAr = 'رتّب الكلمات عشان تعمل جملة صح من القصة:';
    item.words = chips;
    item.answerText = s.en;
    item.sentenceAr = s.ar;
    item.why = s.en + (s.ar ? ' — ' + s.ar : '');
    return item;
  }
  function matchingPairs(story, n, rand) {
    var keys = keywords(story);
    rand = rand || rng(hashSeed((story && story.id) + ':match'));
    /* أزواج فريدة بالكلمة والمعنى معًا عشان مفيش مطابقة مزدوجة */
    var picked = [], seenAr = {};
    shuffle(keys, rand).forEach(function (k) {
      if (picked.length >= (n || 5)) return;
      if (seenAr[normAr(k.ar)]) return;
      seenAr[normAr(k.ar)] = 1;
      picked.push({ w: k.w, ar: k.ar });
    });
    return picked;
  }
  function buildMatching(story, keys, sents, rand) {
    var pairs = matchingPairs(story, 5, rand);
    if (pairs.length < 3) return null;
    var item = base(story, 'matching', 'vocab', pairs.map(function (p) { return p.w; }).join(','));
    item.promptAr = 'طابق كلمات القصة بمعانيها:';
    item.pairs = pairs;
    item.answerText = pairs.map(function (p) { return p.w + ' = ' + p.ar; }).join(' · ');
    item.why = item.answerText;
    return item;
  }
  var PRODUCTION = {
    A1: 'Write 3 sentences about the story. Who is in it? What happens?',
    A2: 'Write 4–5 sentences: tell the story in your own words. What happened first, then, and at the end?',
    B1: 'Write a short paragraph (6–8 sentences): retell the story and say what you think about the main character.',
    B2: 'Write a paragraph (8–10 sentences): retell the key events and explain the character\u2019s choice. Would you do the same?',
    C1: 'Write 10–12 sentences: analyse the turning point of the story and how the language creates its effect.',
    C2: 'Write a short critical response (12+ sentences): evaluate the story\u2019s themes, style, and ending.'
  };
  function buildProduction(story, keys, sents, rand) {
    if (keys.length < 2) return null;
    var targets = shuffle(keys, rand).slice(0, 3);
    var item = base(story, 'production', 'writing',
      targets.map(function (k) { return k.w; }).join(','));
    item.promptAr = 'اكتب بنفسك عن القصة، واستخدم الكلمات دي:';
    item.promptEn = PRODUCTION[story.level] || PRODUCTION.A2;
    item.targets = targets;
    item.answerText = targets.map(function (k) { return k.w; }).join(', ');
    /* نموذج من القصة نفسها: جملة فيها كلمة مستهدفة */
    var ctx = findContext(targets[0], sents, rand);
    item.model = ctx ? ctx.s.en : '';
    item.why = 'كلماتك المستهدفة: ' + targets.map(function (k) {
      return k.w + ' = ' + k.ar;
    }).join(' · ');
    return item;
  }

  var BUILDERS = {
    'vocab-context': buildVocabContext, 'vocab-meaning': buildVocabMeaning,
    'listen-word': buildListenWord, 'listen-sentence': buildListenSentence,
    'dictation': buildDictation, 'ordering': buildOrdering,
    'matching': buildMatching, 'production': buildProduction
  };

  /* المجموعة المتوازنة لقصة: عنصر من كل نوع متاح، بترتيب SET_ORDER.
     opts: {seed, types} — الافتراضي بذرة من معرّف القصة. */
  function build(story, opts) {
    opts = opts || {};
    if (!story || !story.id) return [];
    var keys = keywords(story), sents = sentences(story);
    if (keys.length < 3 || !sents.length) return [];
    var rand = rng(hashSeed(story.id + ':' + (opts.seed == null ? 'v1' : opts.seed)));
    var used = {}, out = [];
    (opts.types || SET_ORDER).forEach(function (type) {
      var fn = BUILDERS[type];
      if (!fn) return;
      var item = null;
      try { item = fn(story, keys, sents, rand, used); } catch (e) { item = null; }
      if (item && verify(item, story)) out.push(item);
    });
    return out;
  }

  /* فحص مفتاح الإجابة ضد بيانات القصة — بوابة القبول لأي عنصر */
  function verify(item, story) {
    try { return verifyInner(item, story); } catch (e) { return false; }
  }
  function verifyInner(item, story) {
    if (!item || !story || !item.type) return false;
    var keys = keywords(story), sents = sentences(story);
    var keySet = {}, i;
    keys.forEach(function (k) { keySet[norm(k.w)] = k; });
    function optionsOk() {
      if (!item.options || item.options.length < 3) return false;
      var seen = {}, hits = 0;
      for (i = 0; i < item.options.length; i++) {
        var k = norm(item.options[i]) || normAr(item.options[i]);
        if (seen[k]) return false;
        seen[k] = 1;
        if (item.options[i] === item.answerText) hits++;
      }
      return hits === 1 && item.options[item.answer] === item.answerText;
    }
    switch (item.type) {
      case 'vocab-context':
        return optionsOk() && !!item.sentence &&
          sents.some(function (s) { return s.en === item.sentence; }) &&
          wordRe(item.target).test(item.sentence) &&
          !!item.blankSentence && item.blankSentence.indexOf('_____') >= 0 &&
          !wordRe(item.target).test(item.blankSentence) &&
          item.options.every(function (o, idx) {
            return idx === item.answer || !wordRe(o).test(item.sentence);
          });
      case 'vocab-meaning':
        return optionsOk() && !!keySet[norm(item.target)] &&
          normAr(keySet[norm(item.target)].ar) === normAr(item.answerText);
      case 'listen-word':
        return optionsOk() && !!keySet[norm(item.say)] &&
          norm(item.answerText) === norm(item.say);
      case 'listen-sentence':
        return optionsOk() && sents.some(function (s) {
          return s.en === item.say && normAr(s.ar) === normAr(item.answerText);
        });
      case 'dictation':
        return !!keySet[norm(item.say)] && norm(item.answerText) === norm(item.say);
      case 'ordering': {
        var orig = sents.filter(function (s) { return s.en === item.answerText; })[0];
        if (!orig || !item.words) return false;
        var a = item.words.slice().sort().join(' '),
            b = orig.words.slice().sort().join(' ');
        return a === b && item.words.join(' ') !== orig.words.join(' ');
      }
      case 'matching':
        return !!item.pairs && item.pairs.length >= 3 && item.pairs.every(function (p) {
          return keySet[norm(p.w)] && normAr(keySet[norm(p.w)].ar) === normAr(p.ar);
        });
      case 'production':
        return !!item.targets && item.targets.length >= 2 && item.targets.every(function (t) {
          return !!keySet[norm(t.w)];
        });
      default: return false;
    }
  }

  /* ---------- طابور أخطاء المراجعة ---------- */
  var LS_KEY = 'hkMistakesV1';
  var memStore = null; /* بديل Node/الاختبار */
  function storage() {
    try { if (typeof localStorage !== 'undefined') return localStorage; } catch (e) {}
    if (!memStore) {
      var data = {};
      memStore = {
        getItem: function (k) { return k in data ? data[k] : null; },
        setItem: function (k, v) { data[k] = String(v); },
        removeItem: function (k) { delete data[k]; }
      };
    }
    return memStore;
  }
  function sessionId() {
    try {
      if (typeof sessionStorage !== 'undefined') {
        var id = sessionStorage.getItem('hkExSession');
        if (!id) {
          id = 's' + Date.now().toString(36) + Math.floor(Math.random() * 1e6).toString(36);
          sessionStorage.setItem('hkExSession', id);
        }
        return id;
      }
    } catch (e) {}
    /* sessionStorage مش متاح: معرّف ثابت لمدة تحميل الصفحة بس،
       عشان أخطاء الجلسة دي تبقى مستحقة الجلسة الجاية فعلًا */
    if (!memSession) memSession = 's' + Date.now().toString(36) + Math.floor(Math.random() * 1e6).toString(36);
    return memSession;
  }
  var memSession = null;
  function readQueue() {
    try {
      var v = JSON.parse(storage().getItem(LS_KEY) || '[]');
      if (!Array.isArray(v)) return [];
      /* تنضيف: عناصر تالفة/ناقصة بتترمي بدل ما تكسر المراجعة */
      return v.filter(function (m) {
        return m && typeof m === 'object' && m.id && m.item &&
          typeof m.item === 'object' && m.item.id && m.item.type;
      });
    } catch (e) { return []; }
  }
  var queueQuotaWarned = false;
  function writeQueue(q) {
    try {
      storage().setItem(LS_KEY, JSON.stringify(q.slice(0, 200)));
      queueQuotaWarned = false;
    } catch (e) {
      /* Phase8 QA: الغلطة كانت بتضيع بصمت لو التخزين مليان */
      if (!queueQuotaWarned) {
        queueQuotaWarned = true;
        if (typeof toast === 'function') {
          toast('مساحة الجهاز مليانة — أخطاء المراجعة مش بتتحفظ دلوقتي. فضّي شوية وجرّب تاني');
        }
      }
    }
  }
  /* تسجيل غلطة: العنصر كاملًا عشان يتعاد زي ما هو في المراجعة */
  function recordMistake(item, given) {
    if (!item || !item.id) return null;
    var q = readQueue(), found = null;
    q.forEach(function (m) { if (m.id === item.id) found = m; });
    if (found) {
      q = q.filter(function (m) { return m !== found; });
      q.unshift(found); /* الأحدث غلطًا في الأول: سقف الطابور مش بيضيّعه */
      found.misses = (found.misses || 1) + 1;
      found.given = given == null ? found.given : String(given);
      found.ts = Date.now(); found.session = sessionId();
    } else {
      found = {
        id: item.id, storyId: item.storyId, level: item.level, type: item.type,
        item: item, given: given == null ? '' : String(given),
        correct: item.answerText || '', misses: 1,
        ts: Date.now(), session: sessionId()
      };
      q.unshift(found);
    }
    writeQueue(q);
    return found;
  }
  function clearMistake(id) {
    writeQueue(readQueue().filter(function (m) { return m.id !== id; }));
  }
  /* dueOnly: أخطاء جلسات فاتت بس (بتظهر «الجلسة الجاية» زي ما اتطلب) */
  function mistakes(opts) {
    var q = readQueue();
    if (opts && opts.dueOnly) {
      var cur = sessionId();
      q = q.filter(function (m) { return m.session !== cur; });
    }
    return q;
  }

  /* الاستماع اختياري دايمًا: تخطيه مش غلطة ومش بيقفل أي تقدم */
  function isListeningType(type) {
    return type === 'listen-word' || type === 'listen-sentence' || type === 'dictation';
  }
  function summarize(items, correct, skipped) {
    var total = Math.max(0, (items || []).length - (skipped || 0));
    return { correct: correct || 0, total: total, skipped: skipped || 0,
             complete: true };
  }
  var api = {
    build: build, verify: verify, matchingPairs: matchingPairs,
    isListeningType: isListeningType, summarize: summarize,
    recordMistake: recordMistake, clearMistake: clearMistake, mistakes: mistakes,
    keywords: keywords, sentences: sentences,
    RATES: RATES, PAUSES: PAUSES, TYPES: TYPES, SET_ORDER: SET_ORDER
  };
  if (typeof module !== 'undefined' && module.exports) { module.exports = api; }
  if (!root || typeof document === 'undefined') return;
  root.HKExercisePro = api;

  /* ================= واجهة المتصفح ================= */
  function $(id) { return document.getElementById(id); }
  function lsGet(k, d) {
    try { var v = JSON.parse(localStorage.getItem(k) || 'null'); return v == null ? d : v; }
    catch (e) { return d; }
  }
  /* مصدر صوت واحد: وقّف كل حاجة قبل أي نطق، بسرعة المستوى من hk-voice */
  function stopAudio() {
    try { if (window.speechSynthesis) speechSynthesis.cancel(); } catch (e) {}
    try {
      var as = document.querySelectorAll('audio');
      for (var i = 0; i < as.length; i++) as[i].pause();
    } catch (e) {}
    try { if (typeof window.stopPlay === 'function') window.stopPlay(); } catch (e) {}
  }
  function rateFor(level) {
    try {
      var ov = parseFloat(localStorage.getItem('hkRateOverride') || '');
      if (ov > 0) return Math.min(1.5, Math.max(0.5, ov)); /* اختيار المستخدم بيكسب، بحدود آمنة */
      if (window.HKVoice && HKVoice.LEVEL_RATE && HKVoice.LEVEL_RATE[level]) {
        return Math.min(1.5, Math.max(0.5, HKVoice.LEVEL_RATE[level]));
      }
    } catch (e) {}
    return RATES[level] || 0.9;
  }
  function speak(text, level, slow) {
    if (!window.speechSynthesis || !text) return;
    stopAudio();
    var accent = 'en-US';
    try { accent = localStorage.getItem('hkAccent') || 'en-US'; } catch (e) {}
    var u = new SpeechSynthesisUtterance(text);
    u.lang = accent;
    u.rate = rateFor(level) * (slow ? 0.65 : 1);
    try { if (window.HKVoice && HKVoice.best) u.voice = HKVoice.best(accent); } catch (e) {}
    speechSynthesis.speak(u);
  }
  api.speak = speak; api.stopAudio = stopAudio; api.rateFor = rateFor;

  /* القصة الحالية: القارئ ← الدرس ← آخر قصة مخلصة ← أول قصة في مستواك.
     النص بيتحمّل عند الطلب بـHKStoryLoader لو لسه ميتاداتا بس. */
  function currentStory() {
    try { if (window.R && R.story && R.story.chapters) return R.story; } catch (e) {}
    try { if (window.LES && LES.story && LES.story.chapters) return LES.story; } catch (e) {}
    var all = window.STORIES || [];
    var done = lsGet('hkDone', {});
    if (!done || typeof done !== 'object' || Array.isArray(done)) done = {};
    var doneIds = Object.keys(done);
    var i, s;
    for (i = doneIds.length - 1; i >= 0; i--) {
      s = all.filter(function (x) { return x && x.id === doneIds[i]; })[0];
      if (s) return s;
    }
    var lv = 'A1';
    try { lv = localStorage.getItem('hk_level_v1'); if (['A1','A2','B1','B2','C1','C2'].indexOf(lv) < 0) lv = localStorage.getItem('hkLevel'); if (['A1','A2','B1','B2','C1','C2'].indexOf(lv) < 0) lv = 'A1'; } catch (e) {} /* Phase8 QA */
    return all.filter(function (x) { return x && x.level === lv; })[0] || all.filter(Boolean)[0] || null;
  }
  function withStory(story, cb) {
    if (!story) { if (typeof toast === 'function') toast('افتح قصة الأول 🦊'); return; }
    if (story.chapters && story.chapters.length) { cb(story); return; }
    if (window.HKStoryLoader && HKStoryLoader.load) {
      if (typeof toast === 'function') toast('بنجهّز تمارين قصتك… 🦊');
      HKStoryLoader.load(story.level, function () {
        var full = (window.STORIES || []).filter(function (x) { return x && x.id === story.id; })[0];
        if (full && full.chapters) cb(full);
        else if (typeof toast === 'function') toast('القصة لسه بتتحمّل، جرّب تاني بعد ثواني');
      });
      return;
    }
    if (typeof toast === 'function') toast('افتح القصة الأول عشان نجهّز تمارينها 🦊');
  }

  var rootEl = null;
  function close() { stopAudio(); if (window.HKA11Y && rootEl) HKA11Y.release(rootEl); if (rootEl) { rootEl.remove(); rootEl = null; } }
  api.close = close;

  /* جلسة تمارين: عناصر جاهزة (مجموعة قصة أو طابور أخطاء) */
  function runSession(items, title, opts) {
    opts = opts || {};
    close();
    if (!items.length) {
      if (typeof toast === 'function') toast('مفيش تمارين جاهزة دلوقتي 🦊 افتح قصة وخلّص فصل، وهنجهّز تمارينها');
      return;
    }
    var idx = 0, correct = 0, skipped = 0, missed = [], judgedThis = false;
    if (!document.getElementById('hkExProWrapCSS')) {
      var wst = document.createElement('style'); wst.id = 'hkExProWrapCSS';
      wst.textContent = '#hkExPro *{overflow-wrap:break-word}';
      (document.head || document.documentElement).appendChild(wst);
    }
    /* الستايل لازم يتأكد إنه متحمّل قبل الرسم: الملف كان مش مربوط في index.html
       فالعنصر كان بيتحط static آخر الصفحة (y=4525) والمستخدم مش شايف حاجة. */
    if (!document.getElementById('hkExProCSS')) {
      var lk = document.createElement('link');
      lk.id = 'hkExProCSS'; lk.rel = 'stylesheet'; lk.href = 'hk-exercise-pro.css?v=2';
      (document.head || document.documentElement).appendChild(lk);
    }
    rootEl = document.createElement('div');
    rootEl.id = 'hkExPro'; rootEl.dir = 'rtl';
    rootEl.innerHTML = '<div class="hkxp-card" role="dialog" aria-modal="true" aria-label="' + esc(title) + '">' +
      '<button class="hkxp-x" aria-label="إغلاق">✕</button>' +
      '<h3>' + esc(title) + '</h3><div class="hkxp-bar"><i></i></div>' +
      '<div class="hkxp-meta"></div><div class="hkxp-body"></div></div>';
    document.body.appendChild(rootEl);
    /* احتياط لو الستايل اتأخر: نضمن إن العنصر ظاهر ومتثبت على الشاشة */
    try {
      rootEl.style.position = 'fixed';
      rootEl.style.inset = '0';
      rootEl.style.zIndex = '1300';
      rootEl.style.display = 'flex';
      rootEl.style.alignItems = 'flex-end';
      rootEl.style.justifyContent = 'center';
    } catch (e) {}
    setTimeout(function () {
      try {
        var rr = rootEl.getBoundingClientRect();
        if (rr.top > (window.innerHeight || 800) - 40 || rr.bottom < 40) {
          rootEl.style.position = 'fixed'; rootEl.style.inset = '0';
          try { rootEl.scrollIntoView({ block: 'end', behavior: 'smooth' }); } catch (e2) { rootEl.scrollIntoView(false); }
        }
      } catch (e3) {}
    }, 40);
    if (window.HKA11Y) HKA11Y.trap(rootEl, { close: close }); /* Phase8 a11y */
    rootEl.querySelector('.hkxp-x').onclick = close;
    rootEl.addEventListener('click', function (e) { if (e.target === rootEl) close(); });
    var body = rootEl.querySelector('.hkxp-body');
    var meta = rootEl.querySelector('.hkxp-meta');
    var bar = rootEl.querySelector('.hkxp-bar i');

    function btn(label, cls, fn) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'hkxp-btn ' + (cls || '');
      b.textContent = label; b.onclick = fn; return b;
    }
    function finish() {
      if (opts.onFinish) { var cb = opts.onFinish; opts.onFinish = null; try { cb(); } catch (e) {} }
      bar.style.width = '100%';
      meta.textContent = '';
      var sum = summarize(items, correct, skipped);
      var msg = sum.total && correct === sum.total ? 'مجموعة كاملة من غير غلطة! 🌟' :
        sum.total && correct >= sum.total * 0.6 ? 'شغل جميل! الغلطات اتسجلت عشان تراجعها الجلسة الجاية.' :
        'بداية شجاعة 🦊 — الغلطات دي هي خطة جلستك الجاية.';
      body.innerHTML = '<div class="hkxp-fb good">🦊 ' + esc(msg) +
        '<br><b>' + correct + ' / ' + sum.total + '</b> صح' +
        (skipped ? '<br>تخطيت ' + skipped + ' استماع — الاستماع اختياري، من غير أي عقاب 💛' : '') + '</div>';
      if (missed.length && !opts.isReview) {
        body.appendChild(btn('📌 راجع غلطاتك دلوقتي (' + missed.length + ')', 'teal', function () {
          runSession(missed.slice(), '📌 مراجعة أخطائك', { isReview: true });
        }));
      }
      var due = mistakes({ dueOnly: true }).length;
      if (due && !opts.isReview) {
        body.appendChild(btn('🗂 أخطاء جلسات فاتت (' + due + ')', 'ghost', function () { openMistakes(); }));
      }
      body.appendChild(btn('اقفل', 'ghost', close));
    }
    function next() { idx++; if (idx >= items.length) finish(); else show(); }
    function judged(item, ok, given, fbEl) {
      if (judgedThis) return;
      judgedThis = true;
      if (ok) {
        correct++;
        if (opts.isReview) clearMistake(item.id);
      } else {
        missed.push(item);
        recordMistake(item, given);
      }
      /* إكمال آخر عنصر = إنجاز فعلي (مهمة المطابقة) حتى قبل شاشة النتيجة */
      if (idx + 1 >= items.length && opts.onFinish) {
        var cb2 = opts.onFinish; opts.onFinish = null;
        try { cb2(); } catch (e) {}
      }
      fbEl.className = 'hkxp-fb ' + (ok ? 'good' : 'bad');
      fbEl.innerHTML = (ok ? '✓ صح! ' : '✗ مش صح — عادي، هتتثبت في المراجعة. ') +
        '<span dir="auto">' + esc(item.why || item.answerText || '') + '</span>';
      var cont = btn(idx + 1 >= items.length ? 'شوف النتيجة ›' : 'كمّل ›', '', function () {
        if (cont.disabled) return; /* ضغط سريع على «كمّل» مش بيعدّي تمرين */
        cont.disabled = true; next();
      });
      body.appendChild(cont);
      cont.focus();
    }
    function listenRow(item) {
      var row = document.createElement('div');
      row.appendChild(btn('🔊 اسمع (' + rateFor(item.level).toFixed(2) + '×)', 'teal',
        function () { speak(item.say, item.level, false); }));
      row.appendChild(btn('🐢 بالراحة', 'ghost',
        function () { speak(item.say, item.level, true); }));
      return row;
    }
    function show() {
      judgedThis = false;
      var item = items[idx];
      bar.style.width = Math.round(idx / items.length * 100) + '%';
      meta.textContent = (idx + 1) + ' / ' + items.length + ' · ' + item.level +
        (item.titleAr ? ' · ' + item.titleAr : '');
      body.innerHTML = '<p class="hkxp-q">' + esc(item.promptAr) + '</p>';
      var fb = document.createElement('div');
      if (item.promptEn && item.type !== 'production') {
        body.insertAdjacentHTML('beforeend',
          '<p class="hkxp-en" dir="ltr">' + esc(item.promptEn) + '</p>');
      }
      if (item.type === 'vocab-context') {
        body.insertAdjacentHTML('beforeend',
          '<p class="hkxp-en" dir="ltr">' + esc(item.blankSentence) + '</p>');
      }
      if (item.say) {
        body.appendChild(listenRow(item));
        if (item.type.indexOf('listen') === 0) {
          var myIdx = idx, myRoot = rootEl;
          setTimeout(function () {
            if (rootEl && rootEl === myRoot && idx === myIdx && !judgedThis) speak(item.say, item.level, false);
          }, 250);
        }
      }
      if (item.options) { showMcq(item, fb); }
      else if (item.type === 'dictation') { showDictation(item, fb); }
      else if (item.type === 'ordering') { showOrdering(item, fb); }
      else if (item.type === 'matching') { showMatching(item, fb); }
      else if (item.type === 'production') { showProduction(item, fb); }
      body.appendChild(fb);
      if (isListeningType(item.type)) {
        body.appendChild(btn('تخطي — الاستماع اختياري 💛', 'ghost', function () {
          if (judgedThis) return;
          judgedThis = true; skipped++; stopAudio();
          if (idx + 1 >= items.length && opts.onFinish) {
            var cb3 = opts.onFinish; opts.onFinish = null;
            try { cb3(); } catch (e) {}
          }
          next();
        }));
      }
    }
    function showMcq(item, fb) {
      var picked = null, wrap = document.createElement('div');
      item.options.forEach(function (o, i) {
        var b = btn(o, 'opt', function () {
          if (b.disabled) return;
          wrap.querySelectorAll('.opt').forEach(function (x) { x.classList.remove('sel'); });
          b.classList.add('sel'); picked = i; check.disabled = false;
        });
        if (/[A-Za-z]/.test(o) && !/[؀-ۿ]/.test(o)) b.dir = 'ltr';
        wrap.appendChild(b);
      });
      body.appendChild(wrap);
      var check = btn('تحقق', '', function () {
        if (picked == null) return;
        var ok = picked === item.answer;
        wrap.querySelectorAll('.opt').forEach(function (x, i) {
          x.disabled = true; x.classList.remove('sel');
          if (i === item.answer) x.classList.add('ok');
          else if (i === picked) x.classList.add('bad');
        });
        check.remove();
        if (item.sentence) speak(item.sentence, item.level, false);
        else if (item.say) speak(item.say, item.level, false);
        judged(item, ok, item.options[picked], fb);
      });
      check.disabled = true;
      body.appendChild(check);
    }
    function showDictation(item, fb) {
      var inp = document.createElement('input');
      inp.className = 'hkxp-in'; inp.dir = 'ltr'; inp.autocomplete = 'off';
      inp.placeholder = 'Write the word…';
      body.appendChild(inp);
      var check = btn('تحقق', '', function () {
        if (!inp.value.trim()) {
          if (typeof toast === 'function') toast('اكتب الكلمة اللي سمعتها الأول 🦊');
          inp.focus(); return;
        }
        var ok = norm(inp.value) === norm(item.answerText);
        inp.disabled = true; check.remove();
        speak(item.say, item.level, false);
        judged(item, ok, inp.value, fb);
      });
      body.appendChild(check);
      inp.focus();
    }
    function showOrdering(item, fb) {
      var line = document.createElement('div');
      line.className = 'hkxp-line'; line.dir = 'ltr';
      body.appendChild(line);
      var picked = [], wrap = document.createElement('div');
      item.words.forEach(function (w) {
        var b = btn(w, 'chip', function () {
          if (b.disabled) return;
          b.disabled = true; b.classList.add('used');
          picked.push(w); line.textContent = picked.join(' ');
          undo.disabled = false; check.disabled = picked.length !== item.words.length;
        });
        b.dir = 'ltr'; wrap.appendChild(b);
      });
      body.appendChild(wrap);
      var undo = btn('↩ امسح آخر كلمة', 'ghost', function () {
        var w = picked.pop();
        line.textContent = picked.join(' ');
        wrap.querySelectorAll('.chip').forEach(function (x) {
          if (x.disabled && x.textContent === w) { x.disabled = false; x.classList.remove('used'); w = null; }
        });
        undo.disabled = !picked.length;
        check.disabled = true;
      });
      undo.disabled = true;
      var check = btn('تحقق', '', function () {
        var ok = norm(picked.join(' ')) === norm(item.answerText);
        wrap.querySelectorAll('.chip').forEach(function (x) { x.disabled = true; });
        undo.remove(); check.remove();
        speak(item.answerText, item.level, false);
        judged(item, ok, picked.join(' '), fb);
      });
      check.disabled = true;
      body.appendChild(undo); body.appendChild(check);
    }
    function showMatching(item, fb) {
      var rand = rng(hashSeed(item.id + ':' + Date.now()));
      var cards = shuffle(item.pairs.map(function (p) { return { t: p.w, id: p.w, en: 1 }; })
        .concat(item.pairs.map(function (p) { return { t: p.ar, id: p.w, en: 0 }; })), rand);
      var grid = document.createElement('div'); grid.className = 'hkxp-grid';
      var sel = null, got = 0, errors = 0;
      cards.forEach(function (c) {
        var b = btn(c.t, 'opt', function () {
          if (b.disabled) return;
          if (c.en) speak(c.t, item.level, false);
          if (!sel) { sel = { b: b, c: c }; b.classList.add('sel'); return; }
          if (sel.b === b) { b.classList.remove('sel'); sel = null; return; }
          if (sel.c.id === c.id && sel.c.en !== c.en) {
            sel.b.classList.add('ok'); b.classList.add('ok');
            sel.b.disabled = b.disabled = true; got++;
            if (got === item.pairs.length) judged(item, errors === 0, errors + ' محاولات غلط', fb);
          } else {
            errors++;
            b.classList.add('bad'); sel.b.classList.add('bad');
            var s2 = sel;
            setTimeout(function () {
              b.classList.remove('bad'); s2.b.classList.remove('bad');
              if (!sel || sel.b !== b) b.classList.remove('sel');
              if (!sel || sel.b !== s2.b) s2.b.classList.remove('sel');
            }, 650);
          }
          sel = null;
        });
        if (c.en) b.dir = 'ltr';
        grid.appendChild(b);
      });
      body.appendChild(grid);
    }
    function showProduction(item, fb) {
      body.insertAdjacentHTML('beforeend',
        '<p class="hkxp-en" dir="ltr">' + esc(item.promptEn) + '</p>' +
        '<p class="hkxp-targets">' + item.targets.map(function (t) {
          return '<bdi dir="ltr"><b>' + esc(t.w) + '</b></bdi> = ' + esc(t.ar);
        }).join(' · ') + '</p>');
      var ta = document.createElement('textarea');
      ta.className = 'hkxp-ta'; ta.dir = 'ltr'; ta.rows = 6;
      ta.placeholder = 'Write here…';
      var saveKey = 'hkExProd_' + item.storyId;
      try { ta.value = localStorage.getItem(saveKey) || ''; } catch (e) {}
      var count = document.createElement('div');
      count.className = 'hkxp-meta';
      function refresh() {
        var text = ' ' + norm(ta.value) + ' ';
        var usedN = item.targets.filter(function (t) {
          /* كلمة كاملة (أو تصريفها) مش مجرد بداية كلمة تانية: cat مش catalog */
          var w = norm(t.w).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
          return new RegExp(' ' + w + '(s|es|d|ed|ing)? ').test(text);
        }).length;
        var words = ta.value.trim() ? ta.value.trim().split(/\s+/).length : 0;
        count.textContent = words + ' كلمة · استخدمت ' + usedN + ' من ' +
          item.targets.length + ' كلمات مستهدفة';
        try { localStorage.setItem(saveKey, ta.value); } catch (e) {}
        return usedN;
      }
      ta.addEventListener('input', refresh);
      body.appendChild(ta); body.appendChild(count); refresh();
      ['بدأت بجملة واضحة؟', 'استخدمت روابط (because / but / then)؟',
       'راجعت زمن الأفعال؟', 'قريتها بصوت عالٍ؟'].forEach(function (c) {
        var l = document.createElement('label');
        l.className = 'hkxp-check';
        l.innerHTML = '<input type="checkbox"> ' + esc(c);
        body.appendChild(l);
      });
      if (item.model) {
        var modelBtn = btn('👀 جملة من القصة كمثال', 'ghost', function () {
          modelBtn.remove();
          body.insertAdjacentHTML('beforeend',
            '<p class="hkxp-en" dir="ltr">' + esc(item.model) + '</p>');
          speak(item.model, item.level, false);
        });
        body.appendChild(modelBtn);
      }
      var done = btn('خلصت — قيّم كتابتي', '', function () {
        if (!ta.value.trim()) {
          if (typeof toast === 'function') toast('اكتب جملة واحدة على الأقل الأول 🦊');
          ta.focus(); return;
        }
        var usedN = refresh();
        var ok = usedN >= 2 && ta.value.trim().split(/\s+/).length >= 8;
        done.remove();
        judged(item, ok, ta.value.slice(0, 120), fb);
      });
      body.appendChild(done);
      ta.focus();
    }
    show();
  }

  function open(story) {
    withStory(story && story.id ? story : currentStory(), function (full) {
      var items = build(full);
      runSession(items, '🧩 تمارين متوازنة — ' + (full.titleAr || full.title || ''));
    });
  }
  function openMatching(story, onComplete) {
    if (typeof story === 'function') { onComplete = story; story = null; }
    withStory(story && story.id ? story : currentStory(), function (full) {
      var item = build(full, { types: ['matching'] })[0];
      if (item) runSession([item], '🃏 مطابقة كلمات قصتك', { onFinish: onComplete });
      else if (typeof toast === 'function') toast('افتح قصة الأول عشان نجمع كلماتها 🦊');
    });
  }
  function openMistakes(all) {
    var q = mistakes(all ? null : { dueOnly: true });
    if (!q.length && !all) q = mistakes(); /* مفيش مستحق؟ اعرض الكل بدل طريق مسدود */
    if (!q.length) {
      if (typeof toast === 'function') toast('مفيش أخطاء مسجلة — برافو! 🦊🎉');
      return;
    }
    runSession(q.map(function (m) { return m.item; }),
      '📌 مراجعة أخطائك (' + q.length + ')', { isReview: true });
  }
  api.open = open; api.openMatching = openMatching; api.openMistakes = openMistakes;
  api.currentStory = currentStory;

  /* التقاط أخطاء lesson.js (LES.wrong / LES.all.wrong) في نفس الطابور */
  var seenLesson = {}, seenLessonCount = 0;
  function importLessonMistakes() {
    try {
      var les = window.LES;
      if (!les) return;
      var list = (les.all && les.all.wrong) || les.wrong || [];
      if (!Array.isArray(list)) return;
      /* درس جديد قائمته أقصر: ننسى البصمات عشان غلطة متكررة تتسجل تاني */
      if (list.length < seenLessonCount) seenLesson = {};
      seenLessonCount = list.length;
      var story = les.story || currentStory();
      list.forEach(function (w) {
        if (!w || !w.ex) return;
        var fp = (story && story.id) + '|' + (w.q || w.word || '') + '|' + (w.correct || '');
        if (seenLesson[fp]) return;
        seenLesson[fp] = 1;
        var ex = w.ex, item = null;
        if (ex.options && typeof ex.answer === 'number' && ex.options[ex.answer] != null) {
          item = {
            id: ((story && story.id) || 'lesson') + ':lesson:' + norm(w.q || w.word || ''),
            storyId: story && story.id, level: (story && story.level) || 'A1',
            titleAr: story && (story.titleAr || story.title),
            type: 'vocab-meaning', skill: 'vocab', target: w.word || '',
            promptAr: w.q || 'راجع السؤال ده:', options: ex.options.slice(),
            answer: ex.answer, answerText: String(ex.options[ex.answer]),
            why: w.why || String(ex.options[ex.answer])
          };
        }
        if (item) recordMistake(item, w.given || '');
      });
    } catch (e) {}
  }

  /* حقن زرار الدخول في مهام النهاردة (hk-quests بيعيد الرسم فبنعيد الحقن) */
  function injectEntry() {
    var box = $('hkQuests');
    if (!box || $('hkExProEntry')) return;
    var due = mistakes({ dueOnly: true }).length;
    var row = document.createElement('div');
    row.id = 'hkExProEntry';
    row.innerHTML = '<button id="hkxpOpen" type="button">🧩 تمارين متوازنة من قصتي</button>' +
      '<button id="hkxpMatch" type="button">🃏 مطابقة كلمات قصتي</button>' +
      (due ? '<button id="hkxpMistakes" type="button" class="alt">📌 أخطائي المستحقة (' + due + ')</button>' : '');
    var why = box.querySelector('.why');
    if (why) box.insertBefore(row, why); else box.appendChild(row);
    $('hkxpOpen').onclick = function () { open(); };
    $('hkxpMatch').onclick = function () { openMatching(); };
    var mb = $('hkxpMistakes');
    if (mb) mb.onclick = function () { openMistakes(); };
  }
  setInterval(function () { injectEntry(); importLessonMistakes(); }, 900);
  injectEntry();
})(typeof window !== 'undefined' ? window : null);
