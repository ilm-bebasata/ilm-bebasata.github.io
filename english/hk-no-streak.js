/* ============================================================================
   حكايات · hk-no-streak.js · v1
   إزالة الاستريك بالكامل (قرار محمد، ٢٣ ديسمبر): مفيش عدّاد أيام متتالية
   في أي شاشة، ولا في رسالة احتفال، ولا في التخزين.
   - بيخفي أي كارت/زرار/سطر فيه كلمة «ستريك» أو «Streak».
   - بيصفّر S.streak ويوقف touchStreak (العدّاد مش بيتزود تاني).
   - بيمسح أي مفتاح تخزين فيه streak.
   ES5 · ملف مستقل · من غير مكتبات ولا شبكة.
   ========================================================================== */
(function () {
  'use strict';
  if (window.__hkns) { return; }
  window.__hkns = 1;

  var WORDS = ['ستريك', 'Streak', 'streak'];

  function css() {
    if (document.getElementById('hknsCSS')) { return; }
    var st = document.createElement('style');
    st.id = 'hknsCSS';
    st.textContent = '.hk-ns-hide{display:none!important}';
    (document.head || document.documentElement).appendChild(st);
  }

  /* بندوّر على أصغر عنصر «كارت/زرار/سطر» فيه كلمة ستريك ونخفيه */
  function hideNodes() {
    var sel = 'button,.card,li,div[class*="card"],div[class*="row"],div[class*="streak"],span[class*="streak"]';
    var els = document.querySelectorAll(sel);
    for (var i = 0; i < els.length; i++) {
      var e = els[i];
      if (!e || e.classList.contains('hk-ns-hide')) { continue; }
      var t = (e.textContent || '');
      if (t.length > 160) { continue; }              /* مش كارت صغير */
      var hit = false;
      for (var k = 0; k < WORDS.length; k++) { if (t.indexOf(WORDS[k]) >= 0) { hit = true; break; } }
      if (!hit) { continue; }
      /* لو جوه عنصر أصغر بيحمل نفس النص، نخفي الأصغر */
      var inner = e.querySelector('.hk-ns-hide');
      if (!inner) { e.classList.add('hk-ns-hide'); }
    }
  }

  /* تصفير العدّاد وإيقاف زيادته */
  function killLogic() {
    try { if (typeof window.touchStreak === 'function' && !window.touchStreak.__hkns) {
      var w = function () { return; }; w.__hkns = 1; window.touchStreak = w;
    } } catch (e) {}
    try {
      if (window.S && window.S.streak) { window.S.streak = { last: '', n: 0 }; }
    } catch (e) {}
  }

  /* مسح مفاتيح التخزين المرتبطة بالاستريك */
  function killStorage() {
    try {
      var kill = [];
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (k && k.toLowerCase().indexOf('streak') >= 0) { kill.push(k); }
      }
      kill.forEach(function (k) { try { localStorage.removeItem(k); } catch (e) {} });
      var raw = localStorage.getItem('ilm_hakayat_v1');
      if (raw) {
        var o = JSON.parse(raw);
        if (o && o.streak && (o.streak.n || o.streak.last)) {
          o.streak = { last: '', n: 0 };
          localStorage.setItem('ilm_hakayat_v1', JSON.stringify(o));
        }
      }
    } catch (e) {}
  }

  /* شيب الستريك جوه كارت «التقدم» كان بيفلت من hideNodes لأنه جزء من كارت أكبر:
     «ستريك · 11 يوم» + سطر استرجاع الستريك. بيتشال هو بس، والكارت يفضل شغال. */
  function hideChip() {
    var els = document.querySelectorAll('.hksf-top, .hksf-num, .hksf-unit, .hksf-restore, .hksf-line, [class*="hksf-streak"]');
    for (var i = 0; i < els.length; i++) {
      var e = els[i];
      if (!e || e.classList.contains('hk-ns-hide')) { continue; }
      var t = (e.textContent || '');
      if (t.indexOf('ستريك') < 0 && t.indexOf('Streak') < 0) { continue; }
      e.classList.add('hk-ns-hide');
    }
  }
  function run() {
    try { hideNodes(); } catch (e) {}
    try { hideChip(); } catch (e) {}
    try { killLogic(); } catch (e) {}
  }

  function boot() {
    try { css(); } catch (e) {}
    try { killStorage(); } catch (e) {}
    run();
    try {
      if (window.MutationObserver) {
        var mo = new MutationObserver(function () { run(); });
        mo.observe(document.body, { childList: true, subtree: true });
      }
    } catch (e) {}
    setInterval(run, 1000);
  }

  window.HKNoStreak = { run: run, killStorage: killStorage };
  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', boot); }
  else { boot(); }
})();
