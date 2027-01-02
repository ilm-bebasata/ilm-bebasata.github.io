/*!
 * حكايات — hk-level-exam.js v1
 * اختبار نهاية الجزء (Checkpoint · 5 أسئلة) + اختبار نهاية المستوى (20 سؤال).
 * ملف مستقل · ES5 · من غير مكتبات ولا شبكة · كل الحالة في مفتاح واحد hk_exam_v1.
 * مش بيكتب في أي مفتاح تاني غير hk_level_v1 (لما المستخدم يعدّي المستوى).
 */
(function () {
  'use strict';
  if (window.HKExam && window.HKExam.__v === 1) { return; }

  var VERSION = 1;
  var ORDER = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  var LNAME = { A1: 'مبتدئ', A2: 'ما قبل المتوسط', B1: 'متوسط', B2: 'فوق المتوسط', C1: 'متقدم', C2: 'إتقان' };
  var K_EXAM = 'hk_exam_v1';
  var K_LEVEL = 'hk_level_v1';
  var K_LAST = 'hk_last_level';

  var UNIT_SIZE = 5;     /* كل 5 قصص = جزء (Unit) */
  var CP_TOTAL = 5, CP_PASS = 4;    /* Checkpoint: 5 أسئلة، النجاح 4 */
  var LV_TOTAL = 20, LV_PASS = 14;  /* اختبار المستوى: 20 سؤال، النجاح 14 = 70% */

  /* ---------- أدوات ---------- */
  function rd(k) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : null; } catch (e) { return null; } }
  function wr(k, o) { try { localStorage.setItem(k, JSON.stringify(o)); return true; } catch (e) { return false; } }
  function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  /* لغة الواجهة (hk_lang_v1) */
  function enUI() {
    try { if (document.body && document.body.classList.contains('hk-en')) { return true; } } catch (e) {}
    try { return String(localStorage.getItem('hk_lang_v1') || '').toLowerCase() === 'en'; } catch (e) {}
    return false;
  }
  function T(ar, e) { return enUI() ? e : ar; }
  var LNAME_EN = { A1: 'Beginner', A2: 'Pre-intermediate', B1: 'Intermediate', B2: 'Upper intermediate', C1: 'Advanced', C2: 'Mastery' };
  function lname(lv) { return enUI() ? (LNAME_EN[lv] || lv) : (LNAME[lv] || lv); }
  /* أسئلة الاختبار بتتبني بنص عربي مرة واحدة، فبنتنرجمها وقت العرض */
  var QMAP = {
    'كلمة في جملة': 'Word in a sentence',
    'الكلمة الناقصة': 'Missing word',
    'رتّب الجملة': 'Order the sentence',
    'فهم من القصة': 'Story understanding'
  };
  function trQ(s) {
    if (!enUI() || !s) { return s; }
    if (QMAP[s]) { return QMAP[s]; }
    var m = /^إيه معنى «(.+)» في الجملة دي؟$/.exec(s);
    if (m) { return 'What does “' + m[1] + '” mean in this sentence?'; }
    if (s === 'اختار الكلمة اللي تكمّل الجملة') { return 'Choose the word that completes the sentence'; }
    if (s === 'دوس على الكلمات بالترتيب الصح') { return 'Tap the words in the right order'; }
    if (s === 'بعد الجملتين دول، إيه اللي جاي في القصة؟') { return 'After these two sentences, what comes next in the story?'; }
    if (s === 'الجملة دي من أنهي قصة؟') { return 'Which story is this sentence from?'; }
    m = /^الجملة اللي بعدها: (.+)$/.exec(s);
    if (m) { return 'Next sentence: ' + m[1]; }
    m = /^الجملة: (.+)$/.exec(s);
    if (m) { return 'Sentence: ' + m[1]; }
    m = /^من قصة: (.+)$/.exec(s);
    if (m) { return 'From the story: ' + m[1]; }
    return s;
  }
  /* اسم القصة زي كروت المكتبة: الإنجليزي الأول والعربي بعده */
  function storyLabel(s) {
    if (!s) { return ''; }
    var enT = esc(s.title || ''), arT = esc(s.titleAr || '');
    if (arT && enT && arT !== enT) {
      return '<bdi dir="ltr">' + enT + '</bdi> <span style="opacity:.55">/</span> <bdi dir="rtl">' + arT + '</bdi>';
    }
    return '<bdi dir="ltr">' + (enT || arT) + '</bdi>';
  }
  function rnd(n) { return Math.floor(Math.random() * n); }
  function pickOne(a) { return a.length ? a[rnd(a.length)] : null; }
  function shuffle(a) {
    var b = a.slice(), i, j, t;
    for (i = b.length - 1; i > 0; i--) { j = rnd(i + 1); t = b[i]; b[i] = b[j]; b[j] = t; }
    return b;
  }
  function uniq(a) { var o = {}, r = [], i; for (i = 0; i < a.length; i++) { var k = String(a[i]); if (!o[k]) { o[k] = 1; r.push(a[i]); } } return r; }
  function words(en) { return String(en || '').match(/[A-Za-z]+(?:['\u2019-][A-Za-z]+)*/g) || []; }
  function normWord(w) { return String(w || '').toLowerCase().replace(/[\u2019]/g, "'"); }
  function cleanSent(s) { return String(s || '').replace(/\s+/g, ' ').replace(/^\s+|\s+$/g, ''); }

  /* ---------- حالة المستوى ---------- */
  function currentLevel() {
    var v = lsGet(K_LEVEL);
    if (v && ORDER.indexOf(v) >= 0) { return v; }
    v = lsGet(K_LAST);
    if (v && ORDER.indexOf(v) >= 0) { return v; }
    return 'A1';
  }
  /* المستوى يتفتح بعد ما تخلص قصصه (أو تعدّي آخر Checkpoint) */
  /* ---------------- «أعلى مستوى مفتوح» (hk_unlocked_v1) ----------------
     النجاح في اختبار المستوى بيفتح اللي بعده، ومش بينقل المستخدم.
     hk_level_v1 بيفضل مكان المستخدم لحد ما هو نفسه يضغط «روح لـX». */
  var K_UNLOCKED = 'hk_unlocked_v1';
  function unlockedCode() {
    var v = null;
    try { v = String(lsGet(K_UNLOCKED) || '').toUpperCase(); } catch (e) { v = ''; }
    if (!v || ORDER.indexOf(v) < 0) { return null; }
    return v;
  }
  function setUnlocked(code) {
    if (!code || ORDER.indexOf(code) < 0) { return false; }
    var cur = unlockedCode() || currentLevel();
    if (ORDER.indexOf(code) <= ORDER.indexOf(cur)) { return false; }   /* مفيش رجوع لورا */
    lsSet(K_UNLOCKED, code);
    try { window.dispatchEvent(new CustomEvent('hk:level-unlocked', { detail: { level: code } })); } catch (e) {}
    try { if (typeof window.hkLevelLockRefresh === 'function') { window.hkLevelLockRefresh(); } } catch (e) {}
    try { if (typeof window.renderLevels === 'function') { window.renderLevels(); } } catch (e) {}
    return true;
  }
  function lastUnit(lv) { return Math.max(0, unitCount(lv) - 1); }
  function levelUnlocked(lv) {
    try {
      var st = levelStories(lv), read = readMap(), i, n = 0;
      for (i = 0; i < st.length; i++) { if (read[st[i].id]) { n++; } }
      if (st.length && n >= st.length) { return true; }
      if (unitPassed(lv, lastUnit(lv))) { return true; }
      return false;
    } catch (e) { return false; }
  }
  function storiesLeft(lv) {
    try {
      var st = levelStories(lv), read = readMap(), i, n = 0;
      for (i = 0; i < st.length; i++) { if (read[st[i].id]) { n++; } }
      return Math.max(0, st.length - n);
    } catch (e) { return 0; }
  }
  function nextLevel(lv) { var i = ORDER.indexOf(lv); return (i >= 0 && i < ORDER.length - 1) ? ORDER[i + 1] : null; }

  /* ---------- بيانات المستوى ---------- */
  var POOLC = {};
  /* القصص بس: مفيش كتب ومفيش حوارات (الحوارات في تاب «محادثات»)
     عشان أي عدّاد في المسار يطابق عدد قصص المستوى الحقيقي. */
  function levelStories(lv) {
    var all = window.STORIES || [], out = [], i, s;
    for (i = 0; i < all.length; i++) {
      s = all[i];
      if (!s || s.level !== lv) { continue; }
      if (s.kind === 'dialogue' || s.isBook || s.book) { continue; }
      out.push(s);
    }
    return out;
  }
  /* عدّ عربي: 1 مفرد · 2 مثنى · 3-10 جمع · 11+ مفرد */
  var F_STORY = ['قصة واحدة', 'قصتين', 'قصص', 'قصة'];
  function arCount(n, forms) {
    n = Math.round(Number(n) || 0);
    if (n === 1) { return forms[0]; }
    if (n === 2) { return forms[1]; }
    if (n >= 3 && n <= 10) { return n + ' ' + forms[2]; }
    return n + ' ' + forms[3];
  }
  function levelVocab(lv) {
    var v = window.VOCAB, b = window.VOCAB_B2, list = null;
    if (v && v[lv] && v[lv].length) { list = v[lv]; }
    else if (b && b[lv] && b[lv].length) { list = b[lv]; }
    if (!list) { return []; }
    var out = [], i, seen = {};
    for (i = 0; i < list.length; i++) {
      if (!list[i] || !list[i][0] || !list[i][1]) { continue; }
      var w = normWord(list[i][0]);
      if (seen[w]) { continue; }
      seen[w] = 1;
      out.push([w, String(list[i][1])]);
    }
    return out;
  }
  function pool(lv, stories) {
    var st = stories || levelStories(lv);
    var key = lv + '|' + (stories ? st.length + ':' + (st[0] ? st[0].id : '') : 'all');
    if (POOLC[key]) { return POOLC[key]; }
    var vocab = levelVocab(lv), vmap = {}, i, j, k;
    for (i = 0; i < vocab.length; i++) { vmap[vocab[i][0]] = vocab[i][1]; }
    var sents = [];
    for (i = 0; i < st.length; i++) {
      var chs = st[i].chapters || [];
      for (j = 0; j < chs.length; j++) {
        var ss = chs[j].sentences || [];
        for (k = 0; k < ss.length; k++) {
          if (!ss[k] || !ss[k].en) { continue; }
          var en = cleanSent(ss[k].en);
          if (words(en).length < 4) { continue; }
          sents.push({ en: en, ar: cleanSent(ss[k].ar || ''), sid: st[i].id, title: st[i].title, titleAr: st[i].titleAr || st[i].title, ch: j, si: k });
        }
      }
    }
    var p = { lv: lv, stories: st, vocab: vocab, vmap: vmap, sents: sents };
    POOLC[key] = p;
    return p;
  }
  function unitStories(lv, unitIdx) {
    var st = levelStories(lv), from = unitIdx * UNIT_SIZE;
    return st.slice(from, from + UNIT_SIZE);
  }
  function unitCount(lv) {
    var n = levelStories(lv).length;
    return Math.max(1, Math.ceil(n / UNIT_SIZE));
  }
  function readMap() {
    var s = window.S, m = {};
    if (s && s.read) { return s.read; }
    var raw = rd('ilm_hakayat_v1');
    return (raw && raw.read) ? raw.read : m;
  }
  function unitProgress(lv, unitIdx) {
    var st = unitStories(lv, unitIdx), read = readMap(), done = 0, i;
    for (i = 0; i < st.length; i++) { if (read[st[i].id]) { done++; } }
    return { done: done, total: st.length, complete: st.length > 0 && done >= st.length };
  }
  function checkpointUnit(lv) {
    var u = currentUnit(lv);
    if (unitProgress(lv, u).complete) { return u; }
    if (u > 0) {
      var pv = unitProgress(lv, u - 1);
      if (pv.complete && !unitPassed(lv, u - 1)) { return u - 1; }
    }
    return u;
  }
  function currentUnit(lv) {
    var st = levelStories(lv), read = readMap(), i;
    for (i = 0; i < st.length; i++) { if (!read[st[i].id]) { return Math.floor(i / UNIT_SIZE); } }
    return Math.max(0, Math.ceil(st.length / UNIT_SIZE) - 1);
  }

  /* ---------- حالة الاختبارات (hk_exam_v1) ---------- */
  function examState() {
    var s = rd(K_EXAM);
    if (!s || typeof s !== 'object' || s.v !== 1) { s = { v: 1, levels: {}, lastIds: {} }; }
    if (!s.levels) { s.levels = {}; }
    if (!s.lastIds) { s.lastIds = {}; }
    return s;
  }
  function levelRec(s, lv) {
    if (!s.levels[lv]) { s.levels[lv] = { passed: false, at: 0, score: 0, total: LV_TOTAL, best: 0, tries: 0, checkpoints: {} }; }
    var r = s.levels[lv];
    if (!r.checkpoints) { r.checkpoints = {}; }
    if (r.total == null) { r.total = LV_TOTAL; }
    return r;
  }
  function levelPassed(lv) {
    var s = examState(), r = s.levels[lv];
    return !!(r && r.passed);
  }
  function unitPassed(lv, unitIdx) {
    var s = examState(), r = s.levels[lv];
    if (!r || !r.checkpoints) { return false; }
    var c = r.checkpoints[String(unitIdx)];
    return !!(c && c.passed);
  }
  function saveExam(s) { wr(K_EXAM, s); }
  function nowISO() { return new Date().toISOString(); }

  function recordLevel(lv, score) {
    var s = examState(), r = levelRec(s, lv);
    r.tries = (r.tries || 0) + 1;
    r.score = score;
    r.total = LV_TOTAL;
    r.at = nowISO();
    if (score > (r.best || 0)) { r.best = score; }
    if (score >= LV_PASS) { r.passed = true; }
    saveExam(s);
    return r;
  }
  function recordUnit(lv, unitIdx, score) {
    var s = examState(), r = levelRec(s, lv);
    var k = String(unitIdx), c = r.checkpoints[k] || { passed: false, at: 0, score: 0, total: CP_TOTAL, tries: 0, best: 0 };
    c.tries = (c.tries || 0) + 1;
    c.score = score;
    c.total = CP_TOTAL;
    c.at = nowISO();
    if (score > (c.best || 0)) { c.best = score; }
    if (score >= CP_PASS) { c.passed = true; }
    r.checkpoints[k] = c;
    saveExam(s);
    return c;
  }
  function rememberIds(lv, scope, ids) {
    var s = examState();
    s.lastIds[scope === 'unit' ? lv + '#u' + ids.unit : lv] = ids.list;
    saveExam(s);
  }
  function lastIdsFor(lv, scope, unitIdx) {
    var s = examState();
    return s.lastIds[scope === 'unit' ? lv + '#u' + unitIdx : lv] || [];
  }

  /* ---------- بناء الأسئلة ---------- */
  function vocabWordsIn(p, sentence) {
    var ws = words(sentence), out = [], i, seen = {};
    for (i = 0; i < ws.length; i++) {
      var w = normWord(ws[i]);
      if (p.vmap[w] && !seen[w] && w.length >= 3 && !STOP[w]) { seen[w] = 1; out.push(w); }
    }
    return out;
  }

  var STOP = {a:1,an:1,the:1,and:1,or:1,but:1,is:1,are:1,was:1,were:1,be:1,been:1,to:1,of:1,in:1,on:1,at:1,it:1,he:1,she:1,they:1,we:1,you:1,i:1,this:1,that:1,these:1,those:1,his:1,her:1,their:1,my:1,your:1,our:1,its:1,do:1,does:1,did:1,have:1,has:1,had:1,not:1,no:1,yes:1,so:1,if:1,as:1,by:1,with:1,for:1,from:1,how:1,what:1,when:1,where:1,who:1,why:1,which:1,there:1,here:1,some:1,any:1,all:1,very:1,too:1,just:1,also:1,then:1,than:1,more:1,most:1,one:1,two:1,three:1,will:1,would:1,can:1,could:1,should:1,must:1,may:1,might:1,about:1,up:1,out:1,over:1,under:1,after:1,before:1,now:1,only:1,same:1,other:1,each:1,every:1,into:1,through:1,because:1,while:1,during:1,again:1,still:1,yet:1,ever:1,never:1,always:1,often:1,sometimes:1,soon:1,such:1,own:1,both:1,another:1,many:1,much:1,few:1,little:1,long:1,good:1,big:1,new:1,old:1,last:1,next:1,first:1,well:1,back:1,down:1,off:1,away:1,get:1,got:1,go:1,goes:1,went:1,come:1,came:1,say:1,said:1,make:1,made:1,take:1,took:1,see:1,saw:1,know:1,knew:1,think:1,thought:1,thing:1,time:1,day:1,way:1,man:1,woman:1,people:1,year:1,work:1,life:1,hand:1,part:1,place:1,week:1,case:1,point:1,number:1,world:1,lot:1,kind:1,sort:1,bit:1,end:1,home:1,house:1,room:1,side:1,put:1,tell:1,told:1,ask:1,asked:1,let:1,keep:1,kept:1,seem:1,feel:1,felt:1,try:1,tried:1,use:1,used:1,find:1,found:1,give:1,gave:1,want:1,wanted:1,need:1,look:1,looked:1,help:1,turn:1,start:1,show:1,hear:1,play:1,run:1,move:1,live:1,believe:1,bring:1,happen:1,sit:1,stand:1,lose:1,pay:1,meet:1,include:1,continue:1,set:1,learn:1,change:1,lead:1,understand:1,watch:1,follow:1,stop:1,create:1,speak:1,read:1,spend:1,grow:1,open:1,walk:1,win:1,offer:1,remember:1,love:1,consider:1,appear:1,buy:1,wait:1,serve:1,die:1,send:1,expect:1,build:1,stay:1,fall:1,cut:1,reach:1,kill:1,remain:1};
  function makeMeaning(p, used) {
    var tries = 0, s, cands, w;
    while (tries++ < 70) {
      s = pickOne(p.sents);
      if (!s) { return null; }
      cands = vocabWordsIn(p, s.en);
      if (!cands.length) { continue; }
      w = pickOne(cands);
      if (used['m:' + w]) { continue; }
      used['m:' + w] = 1;
      var right = p.vmap[w];
      var others = [], i;
      for (i = 0; i < p.vocab.length; i++) {
        if (p.vocab[i][0] !== w && p.vocab[i][1] !== right) { others.push(p.vocab[i][1]); }
      }
      others = uniq(shuffle(others)).slice(0, 3);
      if (others.length < 3) { return null; }
      var opts = shuffle([right].concat(others));
      return {
        key: 'm:' + w, type: 'meaning', kicker: 'كلمة في جملة',
        prompt: 'إيه معنى «' + w + '» في الجملة دي؟',
        passage: s.en, ltr: true,
        options: opts, answer: opts.indexOf(right),
        explain: '«' + w + '» = ' + right,
        sid: s.sid, word: w
      };
    }
    return null;
  }

  /* أنواع الكلمات + شكل التصريف: مشهد الفخ لازم يكون كلمة تنفع في نفس المكان،
     مش أي كلمة من المستوى. من غير الفلتر ده كانت الاختيارات عشوائية تمامًا
     (nine / travel / ear / hot) فالاختبار ما بيقيسش حاجة. */
  var NUMWORD = {one:1,two:1,three:1,four:1,five:1,six:1,seven:1,eight:1,nine:1,ten:1,eleven:1,twelve:1,twenty:1,thirty:1,hundred:1,thousand:1,first:1,second:1,third:1};
  var DETWORD = {a:1,an:1,the:1,this:1,that:1,these:1,those:1,my:1,his:1,her:1,their:1,our:1,your:1,some:1,any:1,every:1,no:1,each:1};
  function posOf(w) {
    try {
      var P = window.HK_POS || {};
      var v = P[w] || P[String(w).toLowerCase()] || "";
      return String(v).charAt(0);
    } catch (e) { return ""; }
  }
  function shapeOf(w) {
    if (/ing$/.test(w)) { return "ing"; }
    if (/ied$/.test(w) || /ed$/.test(w)) { return "ed"; }
    if (/[^s]s$/.test(w) && w.length > 3) { return "s"; }
    return "b";
  }
  function fitsSlot(ans, cand, prevWord) {
    var pa = posOf(ans), pc = posOf(cand);
    if (pa && pc && pa !== pc) { return false; }
    if (shapeOf(cand) !== shapeOf(ans)) { return false; }
    if (NUMWORD[ans] && !NUMWORD[cand]) { return false; }
    if (DETWORD[prevWord] && pc !== "n") { return false; }
    if (pa === "v" && !/^(i|you|we|they|he|she|it|to|can|could|will|would|should|must|may|might|do|does|did|not|don't|doesn't|didn't)$/.test(prevWord || "")) { return false; }
    return true;
  }

  function makeCloze(p, used) {
    var tries = 0, s, ws, idx, w;
    while (tries++ < 70) {
      s = pickOne(p.sents);
      if (!s) { return null; }
      ws = words(s.en);
      idx = rnd(ws.length);
      w = normWord(ws[idx]);
      if (w.length < 3 || !p.vmap[w]) { continue; }
      var count = 0, i;
      for (i = 0; i < ws.length; i++) { if (normWord(ws[i]) === w) { count++; } }
      if (count !== 1) { continue; }
      if (used['c:' + w]) { continue; }
      used['c:' + w] = 1;
      var blanked = s.en.replace(new RegExp('\\b' + ws[idx].replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b'), '____');
      var others = [], j;
      var prevW = idx > 0 ? normWord(ws[idx - 1]) : "";
      for (j = 0; j < p.vocab.length; j++) {
        var cw = p.vocab[j][0];
        if (cw === w) { continue; }
        if (new RegExp('\\b' + cw + '\\b', 'i').test(s.en)) { continue; }
        if (Math.abs(cw.length - w.length) > 3) { continue; }
        if (!fitsSlot(w, cw, prevW)) { continue; }
        others.push(cw);
      }
      others = uniq(shuffle(others)).slice(0, 3);
      if (others.length < 3) { continue; }
      var opts = shuffle([w].concat(others));
      return {
        key: 'c:' + w + ':' + s.sid, type: 'cloze', kicker: 'الكلمة الناقصة',
        prompt: 'اختار الكلمة اللي تكمّل الجملة',
        passage: blanked, ltr: true,
        options: opts, answer: opts.indexOf(w), ltrOpts: true,
        explain: 'الجملة: ' + s.en,
        sid: s.sid, word: w
      };
    }
    return null;
  }

  function makeOrder(p, used) {
    var tries = 0, s, ws;
    while (tries++ < 70) {
      s = pickOne(p.sents);
      if (!s) { return null; }
      ws = words(s.en);
      if (ws.length < 5 || ws.length > 10) { continue; }
      if (used['o:' + s.sid + ':' + s.ch + ':' + s.si]) { continue; }
      used['o:' + s.sid + ':' + s.ch + ':' + s.si] = 1;
      return {
        key: 'o:' + s.sid + ':' + s.si, type: 'order', kicker: 'رتّب الجملة',
        prompt: 'دوس على الكلمات بالترتيب الصح',
        tokens: ws, answerTokens: ws.slice(),
        explain: s.en, ar: s.ar, sid: s.sid, word: ''
      };
    }
    return null;
  }

  function makeNext(p, used) {
    var tries = 0, i, s, next, opts;
    while (tries++ < 70) {
      i = rnd(Math.max(0, p.sents.length - 1));
      s = p.sents[i];
      if (!s || used['n:' + s.sid + ':' + s.ch + ':' + s.si]) { continue; }
      /* الجملة اللي بعدها لازم تكون من نفس القصة والفصل */
      next = null;
      for (var j = i + 1; j < p.sents.length && j < i + 3; j++) {
        if (p.sents[j].sid === s.sid && p.sents[j].ch === s.ch && p.sents[j].si === s.si + 1) { next = p.sents[j]; break; }
      }
      if (!next || !next.ar) { continue; }
      used['n:' + s.sid + ':' + s.ch + ':' + s.si] = 1;
      var wrong = [];
      for (var k = 0; k < p.sents.length && wrong.length < 3; k++) {
        var c = p.sents[k];
        if (!c.ar || c.sid === s.sid) { continue; }
        if (Math.abs(c.ar.length - next.ar.length) > 26) { continue; }
        wrong.push(c.ar);
      }
      wrong = uniq(shuffle(wrong)).slice(0, 3);
      if (wrong.length < 3) { continue; }
      opts = shuffle([next.ar].concat(wrong));
      return {
        key: 'n:' + s.sid + ':' + s.si, type: 'next', kicker: 'فهم من القصة',
        prompt: 'بعد الجملتين دول، إيه اللي جاي في القصة؟',
        passage: s.en + ' ' + (p.sents[i + 1] && p.sents[i + 1].sid === s.sid ? p.sents[i + 1].en : ''),
        ltr: true,
        options: opts, answer: opts.indexOf(next.ar),
        explain: 'الجملة اللي بعدها: ' + next.en,
        sid: s.sid, word: ''
      };
    }
    return null;
  }

  function makeStoryQ(p, used) {
    if (p.stories.length < 4) { return null; }
    var tries = 0, s, title, opts, others;
    while (tries++ < 50) {
      s = pickOne(p.sents);
      if (!s || used['q:' + s.sid]) { continue; }
      title = s.titleAr || s.title;
      if (!title) { continue; }
      used['q:' + s.sid] = 1;
      others = [];
      for (var i = 0; i < p.stories.length; i++) {
        if (p.stories[i].id !== s.sid) { others.push(p.stories[i].titleAr || p.stories[i].title); }
      }
      others = uniq(shuffle(others)).slice(0, 3);
      if (others.length < 3) { return null; }
      opts = shuffle([title].concat(others));
      return {
        key: 'q:' + s.sid, type: 'story', kicker: 'فهم من القصة',
        prompt: 'الجملة دي من أنهي قصة؟',
        passage: s.en, ltr: true,
        options: opts, answer: opts.indexOf(title),
        explain: 'من قصة: ' + title,
        sid: s.sid, word: ''
      };
    }
    return null;
  }

  var MAKERS = { meaning: makeMeaning, cloze: makeCloze, order: makeOrder, next: makeNext, story: makeStoryQ };
  var FALLBACK = ['meaning', 'cloze', 'order', 'next', 'story'];

  function buildQuestions(p, plan) {
    var used = {}, out = [], i, j, q, guard;
    for (i = 0; i < plan.length; i++) {
      q = null; guard = 0;
      q = MAKERS[plan[i]](p, used);
      while (!q && guard++ < 5) {
        var alt = FALLBACK[(i + guard) % FALLBACK.length];
        q = MAKERS[alt](p, used);
      }
      if (q) { out.push(q); }
    }
    return out;
  }
  function planFor(total, scope) {
    if (total === CP_TOTAL) { return ['meaning', 'meaning', 'cloze', 'order', 'next']; }
    return ['meaning', 'meaning', 'meaning', 'meaning', 'meaning', 'meaning', 'meaning',
      'cloze', 'cloze', 'cloze', 'cloze', 'cloze',
      'order', 'order', 'order', 'order',
      'next', 'next', 'story', 'story'].slice(0, total);
  }

  /* ---------- CSS ---------- */
  var CSS = [
    '#hkexRoot{position:fixed;inset:0;z-index:999999;display:none;background:var(--ds-bg,var(--bg));color:var(--ds-ink,var(--brand));font-family:var(--ds-ar,Cairo,"Segoe UI",Tahoma,sans-serif);direction:rtl;overflow-y:auto;-webkit-overflow-scrolling:touch;}',
    '#hkexRoot.on{display:block;}',
    '#hkexRoot *{box-sizing:border-box;}',
    '.hkex-top{position:sticky;top:0;z-index:3;display:flex;align-items:center;gap:10px;padding:10px 14px;background:var(--ds-bg,var(--bg));border-bottom:1px solid var(--ds-border,var(--line));}',
    '.hkex-x{width:44px;height:44px;flex:0 0 auto;border-radius:12px;border:1px solid var(--ds-border,var(--line));background:var(--ds-surface,var(--surface-2));color:var(--ds-ink,var(--brand));font-size:20px;line-height:1;display:grid;place-items:center;font-family:inherit;cursor:pointer;}',
    '.hkex-ttl{flex:1;min-width:0;font-size:16px;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}',
    '.hkex-pad{padding:16px 14px 30px;max-width:620px;margin:0 auto;}',
    '.hkex-card{background:var(--ds-surface,var(--surface-2));border:1px solid var(--ds-border,var(--line));border-radius:16px;padding:16px;margin:0 0 12px;}',
    '.hkex-kick{font-size:12px;font-weight:800;color:var(--ds-accent,var(--brand));margin:0 0 8px;}',
    '.hkex-h1{font-size:21px;font-weight:800;margin:0 0 6px;line-height:1.4;}',
    '.hkex-sub{font-size:14px;color:var(--ink-2);margin:0 0 14px;line-height:1.7;}',
    '.hkex-bar{height:8px;border-radius:999px;background:var(--ds-raised,var(--surface-2));overflow:hidden;margin:0 0 8px;}',
    '.hkex-bar i{display:block;height:100%;background:var(--ds-accent,var(--brand));width:0;transition:width .25s ease;}',
    '.hkex-meta{display:flex;justify-content:space-between;font-size:12px;font-weight:700;color:var(--ink-2);margin:0 0 14px;}',
    '.hkex-pass{background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:12px 14px;font-size:15px;line-height:1.8;margin:0 0 12px;direction:ltr;text-align:left;font-family:Lora,Georgia,serif;color:var(--brand);}',
    '.hkex-pass b{color:var(--ds-accent,var(--brand));}',
    '.hkex-q{font-size:16px;font-weight:800;line-height:1.6;margin:0 0 12px;}',
    '.hkex-opt{display:flex;align-items:center;gap:10px;width:100%;min-height:54px;background:var(--ds-bg,var(--bg));border:1.5px solid var(--ds-border,var(--line));border-radius:14px;color:var(--ds-ink,var(--brand));font-family:inherit;font-size:16px;font-weight:700;padding:10px 14px;margin:0 0 10px;text-align:start;cursor:pointer;}',
    '.hkex-opt .n{flex:0 0 auto;width:26px;height:26px;border-radius:8px;background:var(--ds-raised,var(--surface-2));color:var(--ink-2);display:grid;place-items:center;font-size:13px;font-weight:800;}',
    '.hkex-opt .tx{flex:1;min-width:0;}',
    '.hkex-opt.ltr .tx{font-family:Lora,Georgia,serif;direction:ltr;unicode-bidi:isolate;text-align:left;}',
    '.hkex-opt.good{border-color:var(--line);background:var(--surface);}',
    '.hkex-opt.bad{border-color:var(--bad);background:var(--surface);}',
    '.hkex-opt.good .n{background:var(--ok);color:var(--on-ok);}',
    '.hkex-opt.bad .n{background:var(--bad);color:var(--on-bad);}',
    '.hkex-opt[disabled]{cursor:default;}',
    '.hkex-fb{min-height:22px;font-size:14px;font-weight:800;margin:4px 0 0;line-height:1.6;}',
    '.hkex-fb.good{color:var(--ok);}',
    '.hkex-fb.bad{color:var(--bad);}',
    '.hkex-slot{min-height:56px;display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:10px;border:1.5px dashed var(--ds-border,var(--line));border-radius:14px;margin:0 0 12px;background:var(--ds-bg,var(--bg));}',
    '.hkex-bank{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 12px;}',
    '.hkex-chip{min-height:44px;padding:8px 14px;border-radius:12px;border:1.5px solid var(--ds-border,var(--line));background:var(--ds-surface,var(--surface-2));color:var(--ds-ink,var(--brand));font-family:Lora,Georgia,serif;font-size:16px;font-weight:700;cursor:pointer;direction:ltr;}',
    '.hkex-chip.on{background:var(--ds-raised,var(--surface-2));border-color:var(--ds-accent,var(--brand));}',
    '.hkex-chip.used{opacity:.35;}',
    '.hkex-btn{display:block;width:100%;min-height:52px;border:none;border-radius:14px;background:var(--ds-accent,var(--brand));color:var(--on-brand);font-family:inherit;font-size:16px;font-weight:800;cursor:pointer;margin:0 0 10px;box-shadow:0 4px 0 var(--line);}',
    '.hkex-btn:active{transform:translateY(2px);box-shadow:0 2px 0 var(--line);}',
    '.hkex-btn.ghost{background:transparent;border:1.5px solid var(--ds-border,var(--line));color:var(--ds-ink,var(--brand));box-shadow:none;}',
    '.hkex-btn[disabled]{opacity:.45;box-shadow:none;cursor:default;}',
    '.hkex-note{font-size:12.5px;color:var(--ink-2);margin:10px 0 0;line-height:1.7;}',
    '.hkex-big{font-size:44px;font-weight:800;line-height:1;margin:6px 0 6px;letter-spacing:.5px;}',
    '.hkex-ok{color:var(--ok);}.hkex-no{color:var(--bad);}',
    '.hkex-wrong{list-style:none;margin:10px 0 0;padding:0;}',
    '.hkex-wrong li{border-top:1px solid var(--ds-border,var(--line));padding:10px 0;font-size:14px;line-height:1.7;}',
    '.hkex-wrong li:first-child{border-top:0;}',
    '.hkex-wrong .k{display:block;font-size:11.5px;font-weight:800;color:var(--bad);margin:0 0 2px;}',
    '.hkex-wrong .q{display:block;color:var(--brand);font-weight:700;}',
    '.hkex-wrong .a{display:block;color:var(--ok);font-weight:800;margin-top:2px;}',
    /* كارت آخر المسار */
    '.hkex-card-path[dir=ltr]{direction:ltr;text-align:left;}',
    '.hkex-card-path[dir=ltr] .tx,.hkex-card-path[dir=ltr] .k,.hkex-card-path[dir=ltr] .l,.hkex-card-path[dir=ltr] .t{text-align:left;}',
    '#hkexRoot[dir=ltr] .hkex-pad{direction:ltr;}',
    '#hkexRoot[dir=ltr] .hkex-card,#hkexRoot[dir=ltr] .hkex-h1,#hkexRoot[dir=ltr] .hkex-sub,',
    '#hkexRoot[dir=ltr] .hkex-note,#hkexRoot[dir=ltr] .hkex-kick,#hkexRoot[dir=ltr] .hkex-q,',
    '#hkexRoot[dir=ltr] .hkex-meta,#hkexRoot[dir=ltr] .hkex-fb,#hkexRoot[dir=ltr] .hkex-pass{text-align:left;direction:ltr;}',
    '#hkexRoot[dir=ltr] .hkex-top{direction:ltr;}',
    '.hkex-card-path{direction:rtl;background:var(--ds-surface,var(--surface-2));border:1px solid var(--ds-border,var(--line));border-radius:18px;padding:16px;margin:16px 0 6px;color:var(--ds-ink,var(--brand));font-family:var(--ds-ar,Cairo,"Segoe UI",Tahoma,sans-serif);}',
    '.hkex-card-path .row{display:flex;align-items:center;gap:10px;padding:10px 0;border-top:1px solid var(--ds-border,var(--line));}',
    '.hkex-card-path .row:first-of-type{border-top:0;padding-top:2px;}',
    '.hkex-card-path .row .tx{flex:1;min-width:0;}',
    '.hkex-card-path .row b{display:block;font-size:15px;font-weight:800;}',
    '.hkex-card-path .row span{display:block;font-size:12.5px;color:var(--ink-2);line-height:1.6;margin-top:2px;}',
    '.hkex-card-path .go{flex:0 0 auto;min-height:44px;padding:10px 16px;border-radius:12px;border:none;background:var(--ds-accent,var(--brand));color:var(--on-brand);font-family:inherit;font-size:14px;font-weight:800;cursor:pointer;}',
    '.hkex-card-path .go[disabled]{background:transparent;border:1.5px solid var(--ds-border,var(--line));color:var(--ink-3);cursor:default;}',
    '.hkex-card-path .go.done{background:transparent;border:1.5px solid var(--line);color:var(--ok);}',
    '.hkex-next{border-top:1px solid var(--ds-border,var(--line));margin-top:6px;padding-top:12px;}',
    '.hkex-next .k{font-size:12px;color:var(--ink-2);font-weight:700;}',
    '.hkex-next .t{font-size:15px;font-weight:800;margin:4px 0 2px;}',
    '.hkex-next .l{font-size:12.5px;color:var(--ink-2);}',
    '.hkex-chips{display:flex;gap:6px;margin-top:10px;flex-wrap:wrap;}',
    '.hkex-chips span{font-size:11.5px;font-weight:800;padding:4px 10px;border-radius:999px;border:1px solid var(--ds-border,var(--line));color:var(--ink-3);}',
    '.hkex-chips span.on{color:var(--on-brand);background:var(--ds-accent,var(--brand));border-color:var(--ds-accent,var(--brand));}',
    '.hkex-toast{position:fixed;bottom:24px;left:50%;transform:translateX(-50%);background:var(--ds-raised,var(--surface-2));color:var(--ds-ink,var(--brand));border:1px solid var(--ds-border,var(--line));border-radius:12px;padding:10px 16px;font-size:14px;font-weight:700;z-index:9995;max-width:90%;text-align:center;direction:rtl;}',
    '@media (max-width:360px){.hkex-h1{font-size:19px;}.hkex-q{font-size:15px;}.hkex-opt{font-size:15px;}.hkex-big{font-size:38px;}}'
  ].join('');

  function injectCSS() {
    if (document.getElementById('hkexCSS')) { return; }
    var s = document.createElement('style');
    s.id = 'hkexCSS';
    s.appendChild(document.createTextNode(CSS));
    (document.head || document.documentElement).appendChild(s);
  }

  /* ---------- DOM ---------- */
  var UI = { root: null, body: null, title: null, view: 'intro', ex: null, answered: false, timer: null, order: null, prevOverflow: '' };

  function mk(tag, cls, html) {
    var d = document.createElement(tag);
    if (cls) { d.className = cls; }
    if (html != null) { d.innerHTML = html; }
    return d;
  }
  function ensureRoot() {
    /* لو الروت اتشال من الصفحة (سكربت تاني نضّف body) نبنيه من جديد،
       عشان open() ما ترجعش true على أوفرلاي مش موجود في المستند. */
    if (UI.root && !document.body.contains(UI.root)) { UI.root = null; UI.body = null; UI.title = null; }
    if (UI.root) { return UI.root; }
    var r = mk('div', '');
    r.id = 'hkexRoot';
    r.setAttribute('role', 'dialog');
    r.setAttribute('aria-modal', 'true');
    r.setAttribute('dir', enUI() ? 'ltr' : 'rtl');
    var top = mk('div', 'hkex-top');
    var x = mk('button', 'hkex-x', '✕');
    x.type = 'button';
    x.setAttribute('aria-label', T('إغلاق', 'Close'));
    x.onclick = closeExam;
    var t = mk('div', 'hkex-ttl', T('اختبار', 'Test'));
    top.appendChild(x); top.appendChild(t);
    var pad = mk('div', 'hkex-pad');
    r.appendChild(top); r.appendChild(pad);
    document.body.appendChild(r);
    UI.root = r; UI.body = pad; UI.title = t;
    return r;
  }
  function openRoot() {
    var root = ensureRoot();
    UI.prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    root.classList.add('on');
    root.style.display = 'block';
    try { root.scrollTop = 0; } catch (e) {}
    return root;
  }
  function closeExam() {
    if (UI.timer) { clearTimeout(UI.timer); UI.timer = null; }
    if (UI.root) { UI.root.classList.remove('on'); UI.root.style.display = ''; }
    document.body.style.overflow = UI.prevOverflow || '';
    UI.answered = false;
    UI.ex = null;
  }
  function toast(msg) {
    var d = mk('div', 'hkex-toast', esc(msg));
    document.body.appendChild(d);
    setTimeout(function () { if (d.parentNode) { d.parentNode.removeChild(d); } }, 2200);
  }

  /* ---------- تشغيل اختبار ---------- */
  function startExam(scope, unitIdx) {
    try {
      if (scope === 'level' && !levelPassed(currentLevel()) && !levelUnlocked(currentLevel())) {
        toast(T('اختبار المستوى بيتفتح لما تخلص قصص المستوى — لسه فاضل ' + arCount(storiesLeft(currentLevel()), F_STORY),
          'The level test opens when you finish the level stories · ' + storiesLeft(currentLevel()) + ' left'));
        return false;
      }
    } catch (e) {}
    var lv = currentLevel();
    var stories = (scope === 'unit') ? unitStories(lv, unitIdx) : levelStories(lv);
    var p = pool(lv, stories);
    if (!p.sents.length) { toast(T('محتوى المستوى ده لسه بيجهّز 🦊 جرّب مستوى تاني دلوقتي', 'This level is still being prepared — try another level for now')); return false; }
    var total = (scope === 'unit') ? CP_TOTAL : LV_TOTAL;
    var qs = buildQuestions(p, planFor(total, scope));
    if (qs.length < 3) { toast(T('محتوى المستوى ده لسه بيجهّز 🦊 جرّب مستوى تاني دلوقتي', 'This level is still being prepared — try another level for now')); return false; }
    var prev = lastIdsFor(lv, scope, unitIdx);
    var ids = qs.map(function (q) { return q.key; }).join('|');
    if (prev === ids && qs.length === prev.split('|').length) { qs = buildQuestions(p, planFor(total, scope)); }
    UI.ex = { lv: lv, scope: scope, unit: unitIdx, qs: qs, i: 0, answers: [], done: false, result: null };
    UI.view = 'intro';
    UI.answered = false;
    UI.order = null;
    openRoot();
    render();
    return true;
  }

  function render() {
    if (!UI.root) { return; }
    try { UI.root.setAttribute('dir', enUI() ? 'ltr' : 'rtl'); } catch (e) {}
    if (UI.timer) { clearTimeout(UI.timer); UI.timer = null; }
    UI.root.scrollTop = 0;
    if (UI.view === 'intro') { viewIntro(); }
    else if (UI.view === 'q') { viewQ(); }
    else if (UI.view === 'result') { viewResult(); }
  }

  function viewIntro() {
    var ex = UI.ex;
    var lv = ex.lv, isUnit = ex.scope === 'unit';
    var passN = isUnit ? CP_PASS : LV_PASS, total = isUnit ? CP_TOTAL : LV_TOTAL;
    UI.title.textContent = isUnit
      ? T('اختبار الجزء ' + (ex.unit + 1), 'Part ' + (ex.unit + 1) + ' test')
      : T('اختبار ' + lv, lv + ' test');
    var h = '';
    h += '<div class="hkex-card">';
    h += '<p class="hkex-kick">' + (isUnit ? T('Checkpoint · آخر الجزء', 'Checkpoint · end of part') : T('آخر المستوى', 'Level test')) + '</p>';
    h += '<h1 class="hkex-h1">' + (isUnit
      ? T('اختبار الجزء ' + (ex.unit + 1), 'Part ' + (ex.unit + 1) + ' test')
      : T('اختبار ' + lv + ' · ' + LNAME[lv], lv + ' · ' + lname(lv) + ' test')) + '</h1>';
    h += '<p class="hkex-sub">' + (isUnit
      ? T('5 أسئلة من اللي قريته في الجزء ده بس. تعدّي ' + passN + ' من ' + total + ' وتفتح الجزء اللي بعده.',
          '5 questions from what you read in this part only. Pass ' + passN + ' of ' + total + ' to open the next part.')
      : T(total + ' سؤال من كل اللي في ' + lv + '. تعدّي ' + passN + ' من ' + total + ' (70%) وتفتح ' + (nextLevel(lv) || 'آخر مستوى') + '.',
          total + ' questions from all of ' + lv + '. Pass ' + passN + ' of ' + total + ' (70%) to open ' + (nextLevel(lv) || 'the last level') + '.')) + '</p>';
    h += '<p class="hkex-note" style="margin-top:0">' + T('مفيش قلوب · مفيش انتظار · تعدّي أو تغلط تقدر تعيد على طول',
      'No hearts · no waiting · pass or miss, you can retry right away') + '</p>';
    h += '</div>';
    h += '<button class="hkex-btn" id="hkexStart">' + T('ابدأ', 'Start') + '</button>';
    h += '<button class="hkex-btn ghost" id="hkexLater">' + T('مش دلوقتي', 'Not now') + '</button>';
    UI.body.innerHTML = h;
    document.getElementById('hkexStart').onclick = function () { UI.view = 'q'; UI.i = 0; UI.answered = false; render(); };
    document.getElementById('hkexLater').onclick = closeExam;
  }

  function viewQ() {
    var ex = UI.ex;
    if (!ex) { return; }
    if (ex.i >= ex.qs.length) { finish(); return; }
    var q = ex.qs[ex.i];
    var total = ex.qs.length;
    var pct = Math.round(ex.i / total * 100);
    UI.title.textContent = trQ(q.kicker);
    var h = '';
    h += '<div class="hkex-bar"><i style="width:' + pct + '%"></i></div>';
    h += '<div class="hkex-meta"><span>' + T('سؤال ' + (ex.i + 1) + ' من ' + total, 'Question ' + (ex.i + 1) + ' of ' + total) + '</span><span>' + esc(ex.lv) + '</span></div>';
    h += '<div class="hkex-card">';
    h += '<p class="hkex-kick">' + esc(trQ(q.kicker)) + '</p>';
    if (q.passage) { h += '<div class="hkex-pass">' + esc(q.passage).replace(/____/g, '<b>____</b>') + '</div>'; }
    h += '<p class="hkex-q">' + esc(trQ(q.prompt)) + '</p>';
    if (q.type === 'order') {
      h += '<div class="hkex-slot" id="hkexSlot"></div>';
      h += '<div class="hkex-bank" id="hkexBank"></div>';
      h += '<button class="hkex-btn" id="hkexCheck" disabled>' + T('تحقق', 'Check') + '</button>';
    } else {
      for (var i = 0; i < q.options.length; i++) {
        h += '<button class="hkex-opt' + (q.ltrOpts ? ' ltr' : '') + '" data-i="' + i + '">' +
          '<span class="n">' + (i + 1) + '</span><span class="tx">' + esc(q.options[i]) + '</span></button>';
      }
    }
    h += '<p class="hkex-fb" id="hkexFb" aria-live="polite"></p>';
    h += '</div>';
    UI.body.innerHTML = h;
    if (q.type === 'order') { setupOrder(q); }
    else {
      var opts = UI.body.querySelectorAll('.hkex-opt');
      for (var k = 0; k < opts.length; k++) {
        opts[k].onclick = (function (idx) { return function () { onPick(idx); }; })(k);
      }
    }
  }

  function setupOrder(q) {
    UI.order = { placed: [], bank: q.tokens.map(function (t, i) { return { t: t, id: i }; }) };
    UI.order.bank = shuffle(UI.order.bank);
    drawOrder();
  }
  function drawOrder() {
    var q = UI.ex.qs[UI.ex.i], o = UI.order;
    var slot = document.getElementById('hkexSlot'), bank = document.getElementById('hkexBank'), chk = document.getElementById('hkexCheck');
    if (!slot || !bank) { return; }
    var i, html = '';
    for (i = 0; i < o.placed.length; i++) {
      html += '<button class="hkex-chip on" data-p="' + i + '">' + esc(o.placed[i].t) + '</button>';
    }
    slot.innerHTML = html;
    html = '';
    for (i = 0; i < o.bank.length; i++) {
      if (o.bank[i].used) { continue; }
      html += '<button class="hkex-chip" data-b="' + i + '">' + esc(o.bank[i].t) + '</button>';
    }
    bank.innerHTML = html;
    var pb = slot.querySelectorAll('[data-p]');
    for (i = 0; i < pb.length; i++) {
      pb[i].onclick = (function (idx) { return function () {
        if (UI.answered) { return; }
        var it = UI.order.placed.splice(idx, 1)[0];
        for (var z = 0; z < UI.order.bank.length; z++) { if (UI.order.bank[z].id === it.id) { UI.order.bank[z].used = false; } }
        drawOrder();
      }; })(i);
    }
    var bb = bank.querySelectorAll('[data-b]');
    for (i = 0; i < bb.length; i++) {
      bb[i].onclick = (function (btn) { return function () {
        if (UI.answered) { return; }
        var idx = parseInt(btn.getAttribute('data-b'), 10);
        var it = UI.order.bank[idx];
        if (!it || it.used) { return; }
        it.used = true;
        UI.order.placed.push(it);
        drawOrder();
      }; })(bb[i]);
    }
    if (chk) {
      chk.disabled = UI.answered || UI.order.placed.length !== q.tokens.length;
      chk.onclick = checkOrder;
    }
  }

  function checkOrder() {
    if (UI.answered) { return; }
    var q = UI.ex.qs[UI.ex.i], o = UI.order;
    var mine = o.placed.map(function (x) { return normWord(x.t); }).join(' ');
    var right = q.answerTokens.map(normWord).join(' ');
    var ok = mine === right;
    UI.answered = true;
    var fb = document.getElementById('hkexFb');
    if (fb) {
      fb.className = 'hkex-fb ' + (ok ? 'good' : 'bad');
      fb.innerHTML = ok ? T('✓ تمام، كده صح', '✓ Correct') : (T('✗ الترتيب الصح: ', '✗ Correct order: ') + esc(trQ(q.explain)));
    }
    UI.ex.answers.push({ q: q, ok: ok, mine: o.placed.map(function (x) { return x.t; }).join(' '), right: q.explain });
    var chk = document.getElementById('hkexCheck');
    if (chk) { chk.disabled = true; }
    UI.timer = setTimeout(function () { UI.timer = null; UI.ex.i++; UI.answered = false; render(); }, ok ? 900 : 1900);
  }

  function onPick(i) {
    var ex = UI.ex;
    if (!ex || UI.answered) { return; }
    var q = ex.qs[ex.i];
    var ok = (i === q.answer);
    UI.answered = true;
    var opts = UI.body.querySelectorAll('.hkex-opt');
    for (var k = 0; k < opts.length; k++) {
      opts[k].disabled = true;
      if (k === q.answer) { opts[k].className += ' good'; }
      if (k === i && !ok) { opts[k].className += ' bad'; }
    }
    var fb = document.getElementById('hkexFb');
    if (fb) {
      fb.className = 'hkex-fb ' + (ok ? 'good' : 'bad');
      fb.innerHTML = ok ? T('✓ صح', '✓ Correct') : (T('✗ الصح: ', '✗ Right answer: ') + esc(q.options[q.answer]));
    }
    ex.answers.push({ q: q, ok: ok, mine: q.options[i], right: q.options[q.answer] });
    UI.timer = setTimeout(function () { UI.timer = null; ex.i++; UI.answered = false; render(); }, ok ? 850 : 1700);
  }

  /* ---------- النتيجة ---------- */
  function finish() {
    var ex = UI.ex;
    if (!ex || ex.done) { return; }
    var score = 0, i;
    for (i = 0; i < ex.answers.length; i++) { if (ex.answers[i].ok) { score++; } }
    var total = ex.qs.length;
    var pass = (ex.scope === 'unit') ? (score >= CP_PASS) : (score >= LV_PASS);
    ex.result = { score: score, total: total, pass: pass };
    ex.done = true;
    if (ex.scope === 'unit') { recordUnit(ex.lv, ex.unit, score); }
    else { recordLevel(ex.lv, score); }
    rememberIds(ex.lv, ex.scope, { unit: ex.unit, list: ex.qs.map(function (q) { return q.key; }) });
    if (pass && ex.scope === 'level') {
      var nx = nextLevel(ex.lv);
      /* بنفتح المستوى اللي بعده بس — من غير ما ننقل المستخدم من مكانه */
      if (nx) { ex.unlocked = setUnlocked(nx) ? nx : (unlockedCode() || ''); }
    }
    UI.view = 'result';
    render();
    refreshCard(true);
  }

  function applyLevel(next) {
    if (!next) { return; }
    /* المستوى بيتكتب من المصدر الرسمي HKLevel لو موجود، وإلا المفتاح مباشرة */
    var ok = false;
    try {
      if (window.HKLevel && typeof window.HKLevel.set === 'function') {
        window.HKLevel.set(next, 'exam-pass');
        ok = true;
      }
    } catch (e) { ok = false; }
    if (!ok) { lsSet(K_LEVEL, next); }
    try { window.libLevel = next; } catch (e) {}
    try { if (typeof window.renderPath === 'function') { window.renderPath(); } } catch (e) {}
    try { window.dispatchEvent(new CustomEvent('hk:level-change', { detail: { level: next } })); } catch (e) {}
    try { window.dispatchEvent(new CustomEvent('hk:level', { detail: { level: next } })); } catch (e) {}
    try { if (typeof window.hkLevelLockRefresh === 'function') { window.hkLevelLockRefresh(); } } catch (e) {}
    try { if (typeof window.renderLevels === 'function') { window.renderLevels(); } } catch (e) {}
    try { if (typeof window.renderLib === 'function') { window.renderLib(); } } catch (e) {}
  }

  function wrongList(ex) {
    var h = '', i, a, n = 0, shown = 0;
    for (i = 0; i < ex.answers.length; i++) {
      a = ex.answers[i];
      if (a.ok) { continue; }
      n++;
      if (shown >= 8) { continue; }
      shown++;
      h += '<li>';
      h += '<span class="k">' + esc(a.q.kicker) + '</span>';
      h += '<span class="q">' + esc(a.q.prompt) + '</span>';
      h += '<span class="a">' + T('الصح: ', 'Answer: ') + esc(a.right) + '</span>';
      h += '</li>';
    }
    if (!n) { return ''; }
    if (n > shown) {
      h += '<li style="color:var(--ink-2);font-weight:700">' + T('وكمان ' + (n - shown) + ' سؤال تاني',
        'and ' + (n - shown) + ((n - shown) === 1 ? ' more question' : ' more questions')) + '</li>';
    }
    return '<ul class="hkex-wrong">' + h + '</ul>';
  }
  function firstWrongSid(ex) {
    var i;
    for (i = 0; i < ex.answers.length; i++) { if (!ex.answers[i].ok && ex.answers[i].q.sid) { return ex.answers[i].q.sid; } }
    return null;
  }

  function viewResult() {
    var ex = UI.ex;
    if (!ex || !ex.result) { UI.view = 'intro'; render(); return; }
    var r = ex.result, isUnit = ex.scope === 'unit';
    var nx = nextLevel(ex.lv);
    UI.title.textContent = isUnit
      ? T('اختبار الجزء ' + (ex.unit + 1), 'Part ' + (ex.unit + 1) + ' test')
      : T('اختبار ' + ex.lv, ex.lv + ' test');
    var h = '';
    h += '<div class="hkex-card" style="text-align:center">';
    h += '<p class="hkex-kick">' + (r.pass ? (isUnit ? T('الجزء خلص', 'Part done') : T('المستوى خلص', 'Level done')) : T('قربت! 🦊', 'So close! 🦊')) + '</p>';
    h += '<div class="hkex-big ' + (r.pass ? 'hkex-ok' : 'hkex-no') + '"><span dir="ltr">' + r.score + ' / ' + r.total + '</span></div>';
    h += '<p class="hkex-sub" style="margin:0">' + (r.pass
      ? (isUnit ? T('عدّيت الجزء ' + (ex.unit + 1) + ' — الجزء اللي بعده اتفتح.',
            'You passed part ' + (ex.unit + 1) + ' — the next part is open.')
        : T('عدّيت ' + ex.lv + ' — ' + (nx ? (nx + ' اتفتح ✓ وتقدر تكمّل من مكانك هنا.') : 'ده آخر مستوى في التطبيق.'),
            'You passed ' + ex.lv + ' — ' + (nx ? (nx + ' is unlocked ✓. You can keep going where you are.') : 'this is the last level in the app.')))
      : T('محتاج ' + (isUnit ? CP_PASS : LV_PASS) + ' عشان تعدّي. جرب تاني على طول، مفيش انتظار.',
          'You need ' + (isUnit ? CP_PASS : LV_PASS) + ' to pass. Try again right away, there is no waiting.')) + '</p>';
    h += '</div>';
    if (!r.pass) {
      var wl = wrongList(ex);
      if (wl) {
        h += '<div class="hkex-card"><p class="hkex-kick" style="color:var(--bad)">' + T('اللي نراجعه مع بعض', 'What you missed') + '</p>' + wl + '</div>';
      }
    }
    if (r.pass) {
      h += '<button class="hkex-btn" id="hkexGo">' + (isUnit ? T('كمّل المسار', 'Continue the path') : (nx ? T('كمّل من مكاني', 'Stay where I am') : T('تمام', 'OK'))) + '</button>';
      if (!isUnit && nx && (unlockedCode() === nx || (ex.unlocked === nx))) {
        h += '<button class="hkex-btn ghost" id="hkexSwitch">' + T('روح لـ' + nx, 'Go to ' + nx) + '</button>';
      }
    } else {
      h += '<button class="hkex-btn" id="hkexAgain">' + T('جرب تاني', 'Try again') + '</button>';
      if (firstWrongSid(ex)) { h += '<button class="hkex-btn ghost" id="hkexReview">' + T('راجع اللي ضعيف فيه', 'Review your weak spots') + '</button>'; }
    }
    h += '<button class="hkex-btn ghost" id="hkexBack">' + T('رجّعني للمسار', 'Back to the path') + '</button>';
    UI.body.innerHTML = h;
    if (r.pass) {
      document.getElementById('hkexGo').onclick = function () { closeExam(); try { go('s-path'); } catch (e) {} };
      var sw = document.getElementById('hkexSwitch');
      if (sw) {
        sw.onclick = function () {
          /* الزرار بس هو اللي بينقل المستخدم — بيكتب hk_level_v1 عبر HKLevel.set */
          applyLevel(nx);
          closeExam();
          try { go('s-path'); } catch (e) {}
        };
      }
    } else {
      document.getElementById('hkexAgain').onclick = function () { startExam(ex.scope, ex.unit); };
      var rv = document.getElementById('hkexReview');
      if (rv) {
        rv.onclick = function () {
          var sid = firstWrongSid(ex);
          closeExam();
          try { if (typeof window.openStory === 'function') { window.openStory(sid); } } catch (e) {}
        };
      }
    }
    document.getElementById('hkexBack').onclick = function () { closeExam(); try { go('s-path'); } catch (e) {} };
  }

  /* ---------- كارت آخر المسار ---------- */
  function lockNextCard() {
    return document.querySelector('#hkNextLevelCard,#hkNextCard,#hkNextLvlCard,#hkLevelFixNext,[data-hk-next-level],.hk-next-level');
  }
  var cardSig = '';
  function refreshCard(force) {
    try {
      var host = document.querySelector('#s-path .pathwrap');
      if (!host) { return; }
      var lv = currentLevel();
      var st = levelStories(lv);
      if (!st.length) { return; }
      var read = readMap(), readCount = 0, i;
      for (i = 0; i < st.length; i++) { if (read[st[i].id]) { readCount++; } }
      var u = checkpointUnit(lv), up = unitProgress(lv, u), cp = unitPassed(lv, u), lp = levelPassed(lv);
      var sig = [lv, u, up.done, up.total, cp, lp, readCount, st.length, !!lockNextCard(), enUI() ? 'en' : 'ar'].join('|');
      if (!force && sig === cardSig && document.getElementById('hkExamCard')) { return; }
      cardSig = sig;
      var old = document.getElementById('hkExamCard');
      if (old && old.parentNode) { old.parentNode.removeChild(old); }
      var lock = lockNextCard();
      if (lock) {
        mountIn(lock);
        return;
      }
      var nx = nextLevel(lv);
      var h = '';
      h += '<div id="hkExamCard" class="hkex-card-path"' + (enUI() ? ' dir="ltr"' : '') + '>';
      h += '<div style="font-size:12px;font-weight:800;color:var(--ink-2);margin:0 0 6px">' +
        T('آخر المسار · قرأت ' + arCount(readCount, F_STORY) + ' من ' + arCount(st.length, F_STORY) + ' في ' + lv,
          'End of the path · read ' + readCount + ' of ' + st.length + ' stories in ' + lv) + '</div>';
      /* Checkpoint */
      h += '<div class="row"><div class="tx">';
      h += '<b>' + T('اختبار الجزء ' + (u + 1), 'Part ' + (u + 1) + ' test') + ' <span style="font-size:11px;color:var(--brand);font-weight:800">Checkpoint</span></b>';
      h += '<span>' + (cp ? T('عدّيته ✓', 'Passed ✓')
        : (up.complete ? T('5 أسئلة من الجزء ده · دقيقة واحدة · يفتح الجزء اللي بعده',
            '5 questions from this part · about a minute · opens the next part')
        : T('لسه فاضل ' + arCount(up.total - up.done, F_STORY) + ' في الجزء ده',
            (up.total - up.done) + ((up.total - up.done) === 1 ? ' story' : ' stories') + ' left in this part'))) + '</span>';
      h += '</div>';
      h += '<button class="go' + (cp ? ' done' : '') + '" id="hkexCpGo"' + ((!cp && !up.complete) ? ' disabled' : '') + '>' +
        (cp ? T('جرّب تاني', 'Retake') : (up.complete ? T('ابدأ', 'Start') : T('مقفول', 'Locked'))) + '</button>';
      h += '</div>';
      /* Level exam */
      h += '<div class="row"><div class="tx">';
      var unlocked = levelUnlocked(lv), left = storiesLeft(lv);
      var passTxt = '<span dir="ltr" style="unicode-bidi:isolate">14 (70%)</span>';
      var of20 = '<span dir="ltr" style="unicode-bidi:isolate">20</span>';
      h += '<b>' + T('اختبار ' + lv, lv + ' test') + '</b>';
      h += '<span>' + (lp
        ? T('عدّيت ' + lv + ' ✓ ' + '<span dir="ltr" style="unicode-bidi:isolate">' + (examState().levels[lv].best || '') + ' / 20</span>',
            'Passed ' + lv + ' ✓ ' + '<span dir="ltr" style="unicode-bidi:isolate">' + (examState().levels[lv].best || '') + ' / 20</span>')
        : (!unlocked
          ? T('مقفول لحد ما تخلص قصص المستوى · لسه فاضل ' + arCount(left, F_STORY),
              '\u2066Locked until you finish the level stories · ' + left + (left === 1 ? ' story' : ' stories') + ' left\u2069')
          : T(of20 + ' سؤال من كل المستوى · تعدّي ' + passTxt + (nx ? (' لتفتح ' + nx) : ''),
              of20 + ' questions from the whole level · pass ' + passTxt + (nx ? (' to open ' + nx) : '')))) + '</span>';
      h += '</div>';
      h += '<button class="go' + (lp ? ' done' : '') + '" id="hkexLvGo"' + ((!lp && !unlocked) ? ' disabled' : '') + '>' +
        (lp ? T('جرّب تاني', 'Retake') : (unlocked ? T('ابدأ', 'Start') : T('مقفول', 'Locked'))) + '</button>';
      h += '</div>';
      /* كارت المستوى اللي بعده (بيتعرض بس لو مفيش كارت من إيجنت القفل) */
      if (nx && !document.getElementById('hklNextCard')) {
        var nStories = levelStories(nx), first = nStories[0], second = nStories[1];
        h += '<div class="hkex-next">';
        h += '<div class="k">' + T('الجاي بعد ' + lv, 'Next after ' + lv) + '</div>';
        h += '<div class="t">' + nx + ' · ' + lname(nx) + ' <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="#8FA6B0" stroke-width="2" style="vertical-align:-2px"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg></div>';
        if (first) {
          var two = storyLabel(first) + (second ? (' · ' + storyLabel(second)) : '');
          h += '<div class="l">' + T('أول قصتين: ', 'First 2 stories: ') + two + '</div>';
        }
        h += '<div class="l" style="margin-top:4px">' + T('الباقي بيفتح لما تخلص ' + lv, 'The rest open when you finish ' + lv) + '</div>';
        h += '<div class="hkex-chips">';
        for (i = ORDER.indexOf(nx); i < ORDER.length; i++) {
          h += '<span class="' + (ORDER[i] === nx ? 'on' : '') + '">' + ORDER[i] + '</span>';
        }
        h += '</div></div>';
      }
      h += '</div>';
      var anchor = document.getElementById('pathList');
      var hostBox = (anchor && anchor.parentNode) || host;
      /* نمسح أي غلاف فاضي سايبه رسمة قديمة (كان بيسرّب <div> كل مرة) */
      try {
        var kids = hostBox.children, j;
        for (j = kids.length - 1; j >= 0; j--) {
          var k = kids[j];
          if (k && k.tagName === 'DIV' && !k.id && !k.childNodes.length) { hostBox.removeChild(k); }
        }
      } catch (e) {}
      var tmp = document.createElement('div');
      tmp.innerHTML = h;
      var cardEl = tmp.firstChild;
      if (anchor && anchor.parentNode && cardEl) { anchor.parentNode.insertBefore(cardEl, anchor.nextSibling); }
      else if (cardEl) { host.appendChild(cardEl); }
      var cpBtn = document.getElementById('hkexCpGo');
      if (cpBtn) { cpBtn.onclick = function () { startExam('unit', u); }; }
      var lvBtn = document.getElementById('hkexLvGo');
      if (lvBtn) { lvBtn.onclick = function () { startExam('level'); }; }
    } catch (e) {}
  }

  function mountIn(el) {
    try {
      if (!el || el.querySelector('#hkexLockBtn')) { return; }
      var lv = currentLevel();
      var b = mk('button', 'go', T('اعمل اختبار ' + lv, 'Take the ' + lv + ' test'));
      b.id = 'hkexLockBtn';
      b.type = 'button';
      b.style.marginTop = '10px';
      b.style.width = '100%';
      b.onclick = function (ev) { if (ev && ev.stopPropagation) { ev.stopPropagation(); } startExam('level'); };
      el.appendChild(b);
    } catch (e) {}
  }

  /* ---------- تشغيل ---------- */
  function hookPath() {
    if (typeof window.renderPath === 'function' && !window.renderPath.__hkex) {
      var orig = window.renderPath;
      var w = function () {
        var r = orig.apply(this, arguments);
        setTimeout(function () { refreshCard(true); }, 0);
        return r;
      };
      w.__hkex = 1;
      window.renderPath = w;
    }
  }
  function boot() {
    injectCSS();
    hookPath();
    /* تبديل اللغة: الكارت والشاشة المفتوحة يرجعوا يترسموا بالنص الصح */
    var _lg = enUI() ? 'en' : 'ar';
    setInterval(function () {
      var n = enUI() ? 'en' : 'ar';
      if (n === _lg) { return; }
      _lg = n;
      try { refreshCard(true); } catch (e) {}
      try { if (UI.root && UI.view) { render(); } } catch (e) {}
    }, 700);
    refreshCard(true);
    var n = 0;
    var iv = setInterval(function () {
      n++;
      hookPath();
      refreshCard(false);
      if (n > 8) { clearInterval(iv); }
    }, 1200);
    if (window.MutationObserver) {
      var t = null;
      var mo = new MutationObserver(function () {
        if (t) { return; }
        t = setTimeout(function () { t = null; hookPath(); refreshCard(false); }, 200);
      });
      var pathHost = document.querySelector('#s-path .pathwrap') || document.getElementById('pathList');
      mo.observe(pathHost || document.body, { childList: true, subtree: true });
    }
    window.addEventListener('storage', function (e) {
      if (e && (e.key === K_LEVEL || e.key === K_EXAM)) { refreshCard(true); }
    }, false);
    document.addEventListener('keydown', function (e) {
      if (e && e.key === 'Escape' && UI.root && UI.root.classList.contains('on')) { closeExam(); }
    }, false);
  }

  /* قبل ما نفتح الاختبار: نقفل أي أوفرلاي ظاهر (الدليل · المستويات الأقدم · المراجعة)
     عشان الاختبار يفتح من أي شاشة حتى لو فيه حاجة مفتوحة فوقها. */
  function clearOverlays() {
    var ids = ['hkGuide', 'hklOldSheet', 'hklOldBg', 'hksOv', 'hktOv', 'hkOverlay'];
    for (var i = 0; i < ids.length; i++) {
      var el = document.getElementById(ids[i]);
      if (!el) { continue; }
      try { el.classList.remove('on'); } catch (e) {}
      try { if (getComputedStyle(el).display !== 'none') { el.style.display = 'none'; } } catch (e2) {}
    }
    try { document.documentElement.classList.remove('hklk-lock', 'hkdc-lock'); } catch (e3) {}
    try { document.body.style.overflow = ''; } catch (e4) {}
  }
  function openExam(scope, unit) {
    clearOverlays();
    return startExam(scope, unit);
  }

  window.HKExam = {
    __v: VERSION,
    open: function () { return openExam('level'); },
    openLevel: function () { return openExam('level'); },
    openUnit: function (u) { return openExam('unit', (u == null) ? currentUnit(currentLevel()) : u); },
    mount: mountIn,
    passed: levelPassed,
    unitPassed: unitPassed,
    state: examState,
    level: currentLevel,
    next: nextLevel,
    refresh: function () { refreshCard(true); },
    _dbg: { pool: pool, build: buildQuestions, plan: planFor, ui: UI }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot, false);
  } else {
    boot();
  }
})();
