/*!
 * حكايات — hk-level-fix.js v1
 * مصدر حقيقة واحد للمستوى، من غير أي تعديل على ملفات الموقع الموجودة.
 *
 * المشكلة: المستوى كان متخزن في أكتر من مكان، وكل شاشة كانت بتقرا من مكان مختلف:
 *   hk_level_v1 (اختبار المستوى) · hk_last_level (آخر قصة اتفتحت) ·
 *   hk_onb_v1.level (اختيار الأونبوردنغ) · ilm_hakayat_v1.level (قديم) ·
 *   hk_practice_v1.placement.level (نتيجة التدريب) ·
 *   libLevel / vocabLevel الافتراضيين "A1" في app.v5.js و progress.js.
 *   فالنتيجة إن الرئيسية والمسار والغرفة والمكتبة وحصيلتي كانوا بيقولوا مستويات مختلفة.
 *
 * اللي بيعمله:
 *   1) مفتاح رسمي واحد: hk_level_v1 — وقراءة واحدة: HKLevel.get().
 *   2) ترحيل مرة واحدة: يلم كل المستويات المتخزنة، عند التعارض ياخد الأعلى،
 *      يكتبه في المفتاح الرسمي، وينضّف المفاتيح التانية (يمسحها أو يشيل منها المستوى).
 *   3) أي كتابة للمستوى من أي ملف (زي HKLevelTest.changeLevel) بتتظبط على نفس المصدر.
 *   4) مفيش مستوى مختار؟ يوديه شاشة اختيار المستوى، ومش بيفترض A1.
 *   5) أي تغيير مستوى بيحدّث كل الشاشات على طول.
 *
 * عشان يشتغل: لازم <script src="hk-level-fix.js?v=1"></script> في index.html
 * بعد باقي سكربتات التطبيق. الملف مش بيعتمد على أي مكتبة ومش بيعدّل أي ملف تاني.
 */
(function () {
  'use strict';

  var VERSION = 1;
  if (window.HKLevel && window.HKLevel.__v >= VERSION) return;
  var KEY    = 'hk_level_v1';        /* المصدر الرسمي الوحيد */
  var LEGACY = 'hk_last_level';      /* المفتاح القديم المتضارب */
  var ONB    = 'hk_onb_v1';          /* فيه level زيادة */
  var PRACT  = 'hk_practice_v1';     /* فيه placement.level */
  var APP    = 'ilm_hakayat_v1';     /* فيه level قديم مش مستخدم */
  var TEST   = 'hk_leveltest_v1';    /* سجل اختيارات الاختبار */
  var MIG    = 'hk_level_mig_v1';    /* تقرير الترحيل (مرة واحدة) */
  var ORDER  = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

  var ls    = window.localStorage;
  var proto = window.Storage && window.Storage.prototype;
  var rawGet = proto ? proto.getItem : null;
  var rawSet = proto ? proto.setItem : null;
  var rawDel = proto ? proto.removeItem : null;

  function read(k) { try { return rawGet.call(ls, k); } catch (e) { return null; } }
  function write(k, v) { try { rawSet.call(ls, k, v); } catch (e) {} }
  function del(k) { try { rawDel.call(ls, k); } catch (e) {} }
  function parse(k) {
    var s = read(k), o;
    if (s == null) return null;
    try { o = JSON.parse(s); } catch (e) { return null; }
    return (o && typeof o === 'object') ? o : null;
  }
  function store(k, o) { try { write(k, JSON.stringify(o)); } catch (e) {} }

  function valid(c) { return typeof c === 'string' && ORDER.indexOf(c) > -1; }
  function rank(c) { return valid(c) ? ORDER.indexOf(c) : -1; }
  function best(a, b) { return rank(b) > rank(a) ? b : a; }

  /* ---------- القراءة الرسمية الوحيدة ---------- */
  /* بترجع كود المستوى (A1..C2)، أو null لو المستخدم لسه مختارش مستوى. */
  function get() {
    var v = read(KEY);
    return valid(v) ? v : null;
  }
  function has() { return get() !== null; }

  /* ---------- لمّ كل المستويات المتخزنة (قبل الترحيل) ---------- */
  function evidence() {
    var out = [], onb, app, pr, test, h, i;
    if (valid(read(KEY))) out.push({ src: KEY, level: read(KEY) });
    if (valid(read(LEGACY))) out.push({ src: LEGACY, level: read(LEGACY) });
    onb = parse(ONB);
    if (onb && valid(onb.level)) out.push({ src: ONB + '.level', level: onb.level });
    app = parse(APP);
    if (app && valid(app.level)) out.push({ src: APP + '.level', level: app.level });
    pr = parse(PRACT);
    if (pr && pr.placement && valid(pr.placement.level)) {
      out.push({ src: PRACT + '.placement.level', level: pr.placement.level });
    }
    /* مفيش أي مستوى متخزن؟ آخر اختيار متسجل في اختبار المستوى هو الدليل الوحيد */
    if (!out.length) {
      test = parse(TEST);
      if (test && test.history && test.history.length) {
        for (i = 0; i < test.history.length; i++) {
          h = test.history[i];
          if (h && h.kind === 'level' && valid(h.to)) {
            out.push({ src: TEST + '.history', level: h.to });
            break;
          }
        }
      }
    }
    return out;
  }

  /* ---------- تنضيف المفاتيح المتضاربة ---------- */
  /* المستوى بيتشال من كل مكان غير المفتاح الرسمي. باقي بيانات المفتاح بتفضل زي ما هي. */
  function cleanup(chosen) {
    var removed = [], onb, app, pr;
    if (read(LEGACY) !== null) { del(LEGACY); removed.push(LEGACY); }
    onb = parse(ONB);
    if (onb && onb.level !== undefined) {
      delete onb.level;
      store(ONB, onb);
      removed.push(ONB + '.level');
    }
    app = parse(APP);
    if (app && app.level !== undefined) {
      delete app.level;
      store(APP, app);
      removed.push(APP + '.level');
    }
    pr = parse(PRACT);
    if (pr && pr.placement && pr.placement.level !== undefined && pr.placement.level !== chosen) {
      pr.placement.level = chosen;
      store(PRACT, pr);
      removed.push(PRACT + '.placement.level');
    }
    return removed;
  }

  /* ---------- الترحيل: مرة واحدة وبعدها مفيش تعارض ---------- */
  function migrate() {
    var ev = evidence(), chosen = null, rep, i;
    for (i = 0; i < ev.length; i++) chosen = best(chosen, ev[i].level);
    if (chosen) write(KEY, chosen);
    rep = {
      at: Date.now(),
      chosen: chosen,
      from: ev,
      removed: cleanup(chosen),
      version: VERSION
    };
    store(MIG, rep);
    return rep;
  }

  /* ---------- توزيع المستوى على الشاشات ---------- */
  function call(name) {
    var f = window[name];
    if (typeof f !== 'function') return;
    try { f(); } catch (e) {}
  }

  /* بياخد المستوى الرسمي ويحطه في متغيرات الشاشات ويظبط النصوص الثابتة */
  function apply() {
    var lv = get();
    /* libLevel: المسار + المكتبة + تغطية الحصيلة (app.v5.js, platform.js, groupchat.js, auth.js) */
    try { window.libLevel = lv; } catch (e) {}
    /* vocabLevel: شاشة «حصيلتي» بتفتح على المستوى ده (progress.js) */
    if (lv) { try { window.vocabLevel = lv; } catch (e) {} }
    /* كارت «مستواك الحالي» فوق قائمة المستويات */
    var el = document.querySelector('#hklEntry .hkl-elvl');
    if (el) el.textContent = 'مستواك الحالي: ' + (lv || '—');
    /* زر الغرفة العايم */
    var fab = document.getElementById('gcFabLv');
    if (fab) fab.textContent = lv || '—';
    return lv;
  }

  /* إعادة رسم كل الشاشات اللي بتعرض المستوى */
  function repaint() {
    var lv = apply();
    call('renderPath');
    call('renderHome');
    call('renderLevels');
    call('renderVocab');
    if (lv) call('renderLib');
    return lv;
  }

  /* ---------- تغيير المستوى من أي مكان ---------- */
  function set(code, why) {
    if (!valid(code)) return null;
    var from = get();
    write(KEY, code);
    cleanup(code);
    repaint();
    if (from !== code) {
      try {
        window.dispatchEvent(new CustomEvent('hk:level', {
          detail: { from: from, to: code, why: why || 'manual' }
        }));
      } catch (e) {}
    }
    return code;
  }

  /* ---------- مفيش مستوى مختار؟ شاشة الاختيار بدل افتراض A1 ---------- */
  /* الأونبوردنغ لسه شغّال؟ (شاشة الترحيب أو حالة مش مكتملة) */
  function onbBlocking() {
    try { if (window.HKONB && typeof HKONB.active === 'function' && HKONB.active()) return true; } catch (e) {}
    try {
      var ob = document.getElementById('hkOnb');
      if (ob && !ob.classList.contains('hide') && getComputedStyle(ob).display !== 'none') return true;
    } catch (e) {}
    try {
      var onbS = JSON.parse(localStorage.getItem('hk_onb_v1') || 'null');
      if (!onbS || !onbS.done) return true;
    } catch (e) {}
    return false;
  }

  function gate() {
    if (get()) { gate._sent = false; return false; }
    /* الأونبوردنج ممكن يسلّم مستوى في حالته من غير ما يكتب المفتاح الأساسي
       (ده اللي كان بيحصل مع «تخطّي دلوقتي»): نتبنّاه بدل ما نلفّ المستخدم على شاشة المستوى. */
    try {
      var obS = JSON.parse(localStorage.getItem('hk_onb_v1') || 'null');
      if (obS && obS.done && obS.level && /^(A1|A2|B1|B2|C1|C2)$/.test(String(obS.level).toUpperCase())) {
        try { set(String(obS.level).toUpperCase(), 'onboarding'); } catch (e0) {}
        if (get()) { gate._sent = false; return false; }
      }
    } catch (e1) {}
    /* نلفّ المستخدم على شاشة المستوى مرة واحدة بس — قبل كده كان بيتنادى كل ثانية
       (من renderPath) فالصفحة ترجع لفوق والمكتبة وكلماتي يقفلوا في أقل من ثانية. */
    if (gate._sent) return true;
    /* الأونبوردنغ نفسه بيسأل عن المستوى (سؤال 1 من 2)، فمينفعش نقلب الشاشة
       لـ«اختار مستواك» وهو لسه شغّال — ده كان بيخلي التطبيق يفتح على شاشة
       المستوى ورا شاشة الترحيب بدل ما يفتح على المسار. */
    try { if (window.HKONB && typeof HKONB.active === 'function' && HKONB.active()) return false; } catch (e) {}
    try {
      var ob = document.getElementById('hkOnb');
      if (ob && !ob.classList.contains('hide') && getComputedStyle(ob).display !== 'none') return false;
    } catch (e) {}
    try {
      var onbS = JSON.parse(localStorage.getItem('hk_onb_v1') || 'null');
      if (!onbS || !onbS.done) return false;
    } catch (e) {}
    gate._sent = true;
    try {
      var cur = document.querySelector('section.screen.on');
      if (!cur || cur.id !== 's-levels') { if (typeof window.go === 'function') window.go('s-levels'); }
    } catch (e) {}
    return true;
  }
  function emptyPath() {
    var box = document.getElementById('pathList');
    if (box) box.innerHTML = '';
    var u = document.getElementById('pUnit');
    if (u) u.textContent = 'اختار مستواك الأول';
    var m = document.getElementById('pMeta');
    if (m) m.textContent = 'لسه مفيش مستوى متحفظ';
  }
  var pathWrapped = false;
  function wrapPath() {
    var orig = window.renderPath;
    if (pathWrapped || typeof orig !== 'function') return;
    pathWrapped = true;
    window.renderPath = function () {
      if (gate()) { emptyPath(); return; }
      return orig.apply(this, arguments);
    };
  }
  wrapPath();

  /* ---------- اختيار المستوى من شاشة «اختار مستواك» = اختيار بيتحفظ ---------- */
  /* الضغط على كارت مستوى كان بيفتح المكتبة بس من غير ما يحفظ المستوى. */
  document.addEventListener('click', function (e) {
    var t = e.target, card, code, oc, m, b;
    if (!t || !t.closest) return;
    card = t.closest('#levelsList .card.lvl');
    if (!card) return;
    oc = card.getAttribute('onclick') || '';
    m = /openLevel\('([A-Za-z0-9]+)'\)/.exec(oc);
    code = m ? m[1] : '';
    if (!valid(code)) {
      b = card.querySelector('.badge');
      code = b ? String(b.textContent).replace(/\s+/g, '') : '';
    }
    if (!valid(code)) return;
    /* بعد ما التطبيق يفتح المكتبة، نحفظ الاختيار */
    setTimeout(function () { set(code, 'picker'); }, 0);
  }, true);

  /* ---------- أي ملف بيقرا أو بيكتب المستوى بيرجع للمصدر الواحد ---------- */
  /* المفتاح القديم ممنوع يرجع تاني، وأي مستوى جوه JSON بيتشال أو يتظبط. */
  function stripLevels(k, v) {
    var s = String(v == null ? '' : v), o;
    if (k !== ONB && k !== PRACT && k !== APP) return v;
    if (s.indexOf('"level"') < 0) return v;
    try { o = JSON.parse(s); } catch (e) { return v; }
    if (!o || typeof o !== 'object') return v;
    if (k === ONB && o.level !== undefined) delete o.level;
    if (k === APP && o.level !== undefined) delete o.level;
    if (k === PRACT && o.placement && o.placement.level !== undefined) {
      o.placement.level = get() || o.placement.level;
    }
    return JSON.stringify(o);
  }

  var pending = null;
  function externalSet() {
    if (pending) clearTimeout(pending);
    pending = setTimeout(function () {
      pending = null;
      cleanup(get());
      repaint();
    }, 0);
  }

  if (proto && rawGet && rawSet) {
    var hookGet = proto.getItem, hookSet = proto.setItem;
    proto.getItem = function (k) {
      if (this === ls) {
        if (k === KEY || k === LEGACY) return get();
      }
      return hookGet.call(this, k);
    };
    proto.setItem = function (k, v) {
      if (this === ls) {
        if (k === LEGACY) return;                 /* ممنوع يتكتب من جديد */
        if (k === KEY) {
          if (!valid(v)) return;
          hookSet.call(this, k, v);
          if (ready) externalSet();
          return;
        }
        v = stripLevels(k, v);
      }
      return hookSet.call(this, k, v);
    };
  }

  /* ---------- التشغيل ---------- */
  var ready = false;

  function boot() {
    window.HKLevel.migration = migrate();
    wrapPath();
    ready = true;
    repaint();
    if (!get()) {
      setTimeout(function () {
        if (get()) return;
        if (onbBlocking()) return;
        try { if (typeof window.go === 'function') window.go('s-levels'); } catch (e) {}
        try { if (typeof window.toastMsg === 'function') window.toastMsg('اختار مستواك الأول عشان نبدأ من مكانك الصح'); } catch (e) {}
      }, 60);
    }
    /* بعض الموديولات بتبني واجهتها بعدنا — نعيد التطبيق كام مرة قصيرة */
    var later = [250, 900, 2000];
    for (var i = 0; i < later.length; i++) {
      setTimeout(function () { repaint(); }, later[i]);
    }
  }

  window.HKLevel = {
    __v: VERSION,
    KEY: KEY,
    order: ORDER.slice(),
    get: get,
    has: has,
    set: set,
    refresh: repaint,
    evidence: evidence,
    migration: null,
    debug: function () {
      var pr = parse(PRACT) || {};
      return {
        level: get(),
        migration: window.HKLevel.migration,
        stored: {
          hk_level_v1: read(KEY),
          hk_last_level: read(LEGACY),
          onb: parse(ONB),
          placement: pr.placement || null
        }
      };
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot, false);
  } else {
    boot();
  }
})();
