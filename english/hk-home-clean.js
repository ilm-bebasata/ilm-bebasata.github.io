/* ============================================================================
   حكايات · hk-home-clean.js · v1
   تنضيف الشاشة الرئيسية (قرار محمد، ٢٣ ديسمبر):
   - أول شاشة من غير سحب: «كمّل قراءة» + هدف اليوم + مستواك. بس.
   - يتشال: الستريك · سطر «اقرا قصة كمان» · «مفيش كلمات مستحقة» ·
     كارت Checkpoint المقفول · «تدريب» · صف المستويات · سطر «كمّل! كلمات جديدة».
   - «دليل» بيتشال من سطر الوحدة (مكانه شيت المزيد).
   - السحب لأسفل ميعملش تحديث للصفحة (overscroll-behavior).
   كل الدوال الأصلية زي ما هي — بنخفي عناصر بس، مفيش أي منطق بيتغير.
   ES5 · ملف مستقل · من غير مكتبات ولا شبكة.
   ========================================================================== */
(function () {
  'use strict';
  if (window.__hkhc) { return; }
  window.__hkhc = 1;

  /* عناصر بتتشال من الرئيسية بالـid أو الكلاس */
  var HIDE = [
    '#hkplPath',        /* «اقرا قصة كمان عشان أحسبلك تاريخ التخلص» */
    '#hksf-card',       /* الستريك */
    '#hkExamCard',      /* Checkpoint / آخر المسار */
    '#hkpPathBtn',      /* تدريب: اختبار كلمات ومراجعة */
    '#hklNextCard',     /* صف المستويات «الجاي بعد A1» */
    '.mascotrow',       /* «كمّل! 84 كلمة جديدة في 4 دقايق» */
    '.hkf-xp'           /* عدّاد XP/النجمة في الهيدر (قرار محمد) */
  ];

  function css() {
    if (document.getElementById('hkhcCSS')) { return; }
    var st = document.createElement('style');
    st.id = 'hkhcCSS';
    st.textContent =
      'html,body{overscroll-behavior-y:contain}' +
      '.hk-hc-hide{display:none!important}';
    (document.head || document.documentElement).appendChild(st);
  }

  function hide(el) {
    if (!el || el.classList.contains('hk-hc-hide')) { return; }
    el.classList.add('hk-hc-hide');
  }

  /* عدّاد العملات/XP في الهيدر — ملوش مصرف، بيتشال (قرار محمد) */
  function killXp() {
    var head = document.querySelector('#s-path .ptop') || document.querySelector('.ptop');
    if (!head) { return; }
    var kids = head.querySelectorAll('button,span,div');
    for (var i = 0; i < kids.length; i++) {
      var e = kids[i];
      if (e.children.length > 1) { continue; }
      var t = (e.textContent || '').replace(/[\s\u00a0]/g, '');
      if (/^[0-9]{1,6}$/.test(t)) { hide(e); }
      else if (/^[★☆✦✧⭐]+[0-9]{1,6}$/.test(t)) { hide(e); }
    }
  }

  /* «دليل» جوّه سطر الوحدة — يتشال من غير ما نلمس باقي السطر */
  function killGuide() {
    var b = document.querySelector('#s-path .unitbanner');
    if (!b) { return; }
    var kids = b.querySelectorAll('button,a,span');
    for (var i = 0; i < kids.length; i++) {
      var t = (kids[i].textContent || '').replace(/\s+/g, ' ').trim();
      if (t === 'دليل' || t === 'Guide') { hide(kids[i]); }
    }
  }

  function run() {
    for (var i = 0; i < HIDE.length; i++) {
      var els = document.querySelectorAll(HIDE[i]);
      for (var j = 0; j < els.length; j++) { hide(els[j]); }
    }
    killGuide();
    killXp();
  }

  function boot() {
    try { css(); } catch (e) {}
    try { run(); } catch (e) {}
    try {
      if (window.MutationObserver) {
        var mo = new MutationObserver(function () { try { run(); } catch (e) {} });
        mo.observe(document.body, { childList: true, subtree: true });
      }
    } catch (e) {}
    setInterval(function () { try { run(); } catch (e) {} }, 900);
  }

  window.HKHomeClean = { run: run, HIDE: HIDE };
  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', boot); }
  else { boot(); }
})();
