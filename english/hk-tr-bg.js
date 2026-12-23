/* ============================================================================
   حكايات · hk-tr-bg.js · v1
   ترجمة تكمّل لوحدها في الخلفية بعد حفظ الدرس (قرار محمد، ٢٣ ديسمبر):
   - الاستيراد بيخلص في وقته ويحفظ. بعدها ده بيكمّل الجمل اللي من غير ترجمة،
     على دفعات، ويحفظ كل شوية — فمفيش درس بيتسلّم ناقص من غير ما يقول.
   - شيب صغير على الشاشة: «الترجمة 68% — بنكمّل» وبيختفي لما تخلص.
   - HKTrBg.status(id) · HKTrBg.run(id) · HKTrBg.runAll()
   ES5 · ملف مستقل · من غير مكتبات.
   ========================================================================== */
(function () {
  'use strict';
  if (window.__hktrbg) { return; }
  window.__hktrbg = 1;

  var GAP = 250;          /* فاصل بين الجمل */
  var SAVE_EVERY = 6;     /* نحفظ كل كام جملة */
  var running = false, current = null;

  function st() { return (window.HKImport && HKImport._state) || {}; }

  function liveStories() { return window.STORIES || []; }
  function byId(id) {
    var a = liveStories();
    for (var i = 0; i < a.length; i++) { if (a[i] && a[i].id === id) { return a[i]; } }
    return null;
  }
  function importedList() {
    try { return (window.HKImport && HKImport.load) ? HKImport.load() : []; } catch (e) { return []; }
  }

  function counts(story) {
    var total = 0, done = 0;
    (story.chapters || []).forEach(function (ch) {
      (ch.sentences || []).forEach(function (s) { total++; if (s.ar) { done++; } });
    });
    return { total: total, done: done };
  }

  /* كل جملة ناقصة في كل الكتب المرفوعة */
  function pending() {
    var out = [];
    importedList().forEach(function (rec) {
      var s = byId(rec.id) || rec;
      (s.chapters || []).forEach(function (ch, ci) {
        (ch.sentences || []).forEach(function (sn, si) {
          if (sn && sn.en && !sn.ar) { out.push({ id: s.id, ci: ci, si: si }); }
        });
      });
    });
    return out;
  }

  function fetchAr(text) {
    var url = 'https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=ar&dt=t&q=' + encodeURIComponent(text);
    var ac = (typeof AbortController !== 'undefined') ? new AbortController() : null;
    var to = setTimeout(function () { try { if (ac) { ac.abort(); } } catch (e) {} }, 9000);
    var opt = ac ? { signal: ac.signal } : {};
    return fetch(url, opt).then(function (r) { clearTimeout(to); return r.json(); }).then(function (j) {
      var t = j && j[0] && j[0][0] && j[0][0][0];
      return t ? String(t).trim() : '';
    }, function (e) { clearTimeout(to); return ''; });
  }

  function persist(id) {
    var live = byId(id);
    if (!live || !window.HKImport || !HKImport.save) { return; }
    var all = importedList();
    for (var i = 0; i < all.length; i++) {
      if (all[i].id === id) {
        all[i].chapters = live.chapters;
        all[i].key = live.key || all[i].key;
        all[i].gloss = live.gloss || all[i].gloss;
        break;
      }
    }
    try { HKImport.save(all); } catch (e) {}
  }

  /* شيب الحالة */
  function chip() {
    var el = document.getElementById('hktrChip');
    if (!el) {
      el = document.createElement('div');
      el.id = 'hktrChip';
      el.style.cssText = 'position:fixed;bottom:12px;left:12px;z-index:9998;background:#12202e;color:#DCE6ED;' +
        'border:1px solid #2b4358;border-radius:999px;padding:7px 12px;font:800 12px/1.2 Cairo,system-ui,sans-serif;display:none';
      document.body.appendChild(el);
    }
    return el;
  }
  function showChip(txt) {
    try { var c = chip(); if (txt) { c.textContent = txt; c.style.display = 'block'; } else { c.style.display = 'none'; } } catch (e) {}
  }

  function status(id) {
    var s = byId(id);
    if (!s) { return null; }
    var c = counts(s);
    return { total: c.total, done: c.done, pct: c.total ? Math.round(c.done / c.total * 100) : 100, running: running && current === id };
  }

  function run() {
    if (running) { return Promise.resolve(); }
    var jobs = pending();
    if (!jobs.length) { showChip(''); return Promise.resolve(); }
    running = true;
    var i = 0, sinceSave = 0;
    function step() {
      if (i >= jobs.length) {
        jobs.forEach(function (j) { persist(j.id); });
        running = false; current = null; showChip('');
        return Promise.resolve();
      }
      var job = jobs[i++];
      var s = byId(job.id);
      var sn = s && s.chapters && s.chapters[job.ci] && s.chapters[job.ci].sentences && s.chapters[job.ci].sentences[job.si];
      if (!sn || sn.ar) { return step(); }
      current = job.id;
      var c = counts(s);
      showChip('الترجمة ' + Math.round(c.done / Math.max(1, c.total) * 100) + '% — بنكمّل');
      return fetchAr(sn.en).then(function (ar) {
        if (ar) { sn.ar = ar; }
        sinceSave++;
        if (sinceSave >= SAVE_EVERY) { sinceSave = 0; persist(job.id); }
        return new Promise(function (r) { setTimeout(r, GAP); }).then(step);
      });
    }
    return step();
  }

  function boot() {
    /* بنبدأ بعد ما التطبيق يستقر، وبنحترم إن الجهاز مش على النت */
    setTimeout(function () {
      try {
        if (navigator && navigator.onLine === false) { return; }
        if (pending().length) { run(); }
      } catch (e) {}
    }, 4000);
  }

  window.HKTrBg = { run: run, status: status, pending: function () { return pending().length; } };
  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', boot); }
  else { boot(); }
})();
