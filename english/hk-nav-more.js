/* ============================================================================
   حكايات · hk-nav-more.js · v1
   تبويبات ٤ + شيت «المزيد» (قرار محمد، ٢٣ ديسمبر):
   - التبويبات: المسار · المكتبة · كلماتي · المزيد.
   - «مراجعة» و«محادثات» بيتشالوا من الشريط؛ المراجعة بقت جوّه «كلماتي».
   - شيت المزيد: ارفع كتاب · الأذكار · المراجعة · إحصائياتك · الإعدادات · عن التطبيق.
   - عناصر الرئيسية اللي اتفصلت (تذكير يومي · تدريب · صف المستويات) بترجع مكانها
     من الشيت بدل ما تختفي.
   ES5 · ملف مستقل · من غير مكتبات ولا شبكة.
   ========================================================================== */
(function () {
  'use strict';
  if (window.__hknav) { return; }
  window.__hknav = 1;

  var SHEET_ID = 'hkMoreSheet';

  function css() {
    if (document.getElementById('hknavCSS')) { return; }
    var st = document.createElement('style');
    st.id = 'hknavCSS';
    st.textContent =
      '#hkMoreSheet{position:fixed;inset:0;z-index:100002;display:none}' +
      '#hkMoreSheet.on{display:block}' +
      '#hkMoreSheet .bg{position:absolute;inset:0;background:rgba(3,10,16,.62)}' +
      '#hkMoreSheet .box{position:absolute;left:0;right:0;bottom:0;background:#0F1B24;border-top-left-radius:22px;' +
        'border-top-right-radius:22px;padding:16px 14px calc(26px + env(safe-area-inset-bottom,0px));' +
        'max-height:calc(100dvh - 110px);overflow:auto;-webkit-overflow-scrolling:touch;direction:rtl;' +
        'font-family:Cairo,system-ui,sans-serif;color:#E8EEF5}' +
      '#hkMoreSheet h3{margin:2px 0 12px;font-size:17px}' +
      '#hkMoreSheet .grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}' +
      '#hkMoreSheet .it{display:flex;flex-direction:column;align-items:flex-start;gap:6px;background:#16242F;' +
        'border:1px solid #26384A;border-radius:16px;padding:14px 12px;color:#E8EEF5;font:800 14px/1.2 Cairo,system-ui,sans-serif;' +
        'cursor:pointer;text-align:right;min-height:76px}' +
      '#hkMoreSheet .it i{font-style:normal;font-size:22px}' +
      '#hkMoreSheet .it small{font-weight:600;font-size:11.5px;opacity:.72}' +
      '#hkMoreSheet .x{position:absolute;top:10px;left:12px;background:none;border:0;color:#9FB4C0;font-size:20px;cursor:pointer}' +
      '.hk-nav-more{position:relative}';
    (document.head || document.documentElement).appendChild(st);
  }

  function tabs() {
    var nav = document.querySelector('.nav');
    if (!nav) { return []; }
    return [].slice.call(nav.querySelectorAll('button'));
  }

  function labelOf(b) { return (b.textContent || '').replace(/\s+/g, ' ').trim(); }

  /* 1) الشريط: ٤ تبويبات */
  function fixTabs() {
    var list = tabs();
    if (!list.length) { return; }
    var review = null, talk = null, mine = null;
    list.forEach(function (b) {
      var t = labelOf(b);
      var oc = b.getAttribute('onclick') || '';
      if (t === 'مراجعة' || oc.indexOf("s-cards") >= 0) { review = b; }
      if (t === 'محادثات') { talk = b; }
      if (t === 'كلماتي') { mine = b; }
    });
    if (review) { review.style.display = 'none'; }
    if (talk) { talk.style.display = 'none'; }

    var nav = document.querySelector('.nav');
    /* الزرار بقى ثابت في HTML (التاب الرابع) — هنا بنضمن إن معالجه مربوط
       ومفيش نسخة تانية بتتضاف. قبل كده كان بيتضاف بعد التحميل، فكان المستخدم
       بيلاقي «مراجعة» في نفس المكان ويضغط عليها بالغلط */
    var have = document.getElementById('hkNavMore');
    if (have) {
      if (have.onclick !== openSheet) { have.onclick = openSheet; }
      if (have.parentNode !== nav && nav) { nav.appendChild(have); }
    } else if (nav) {
      var b = document.createElement('button');
      b.id = 'hkNavMore';
      b.className = 'hk-nav-more';
      b.innerHTML = '<span aria-hidden="true">⋯</span><span>المزيد</span>';
      b.onclick = openSheet;
      nav.appendChild(b);
    }
  }

  /* 2) شيت المزيد */
  /* طبقة قديمة اترمت مخفية بتخلّي الدالة ترجع فوراً (settings مثلاً بترجع لو
     .hkf-set موجود) — فالزرار يبقى ميت. بنشيل المخفي قبل النداء. */
  function clearStale(sel) {
    try {
      var ns = document.querySelectorAll(sel), i, n, cs;
      for (i = 0; i < ns.length; i++) {
        n = ns[i]; cs = getComputedStyle(n);
        if (cs.display === 'none' || cs.visibility === 'hidden' || n.getBoundingClientRect().height === 0) {
          if (n.parentNode) { n.parentNode.removeChild(n); }
        }
      }
    } catch (e) {}
  }
  function visibleNow(sel) {
    try {
      var ns = document.querySelectorAll(sel), i, n, r;
      for (i = 0; i < ns.length; i++) {
        n = ns[i]; r = n.getBoundingClientRect();
        if (r.height > 40 && r.width > 40 && getComputedStyle(n).display !== 'none') { return true; }
      }
    } catch (e) {}
    return false;
  }
  /* لو الإجراء مفتحش حاجة: نقول للمستخدم بدل السكوت، ونطبع السبب في الكونسول */
  function failed(title, err) {
    try { console.warn('[more] ' + title + ' did not open', err || ''); } catch (e) {}
    try {
      if (typeof window.toastMsg === 'function') { window.toastMsg('«' + title + '» مش راضي يفتح — جرّب تاني'); }
      else if (typeof window.toast === 'function') { window.toast('«' + title + '» مش راضي يفتح — جرّب تاني'); }
    } catch (e) {}
  }

  function item(icon, title, sub, fn) {
    var b = document.createElement('button');
    b.className = 'it';
    b.type = 'button';
    b.innerHTML = '<i aria-hidden="true">' + icon + '</i><span>' + title + '</span>' + (sub ? '<small>' + sub + '</small>' : '');
    b.onclick = function () { closeSheet(); try { fn(); } catch (e) {} };
    return b;
  }

  function buildSheet() {
    if (document.getElementById(SHEET_ID)) { return; }
    var w = document.createElement('div');
    w.id = SHEET_ID;
    w.setAttribute('dir', 'rtl');
    w.innerHTML = '<div class="bg"></div><div class="box"><button class="x" type="button" aria-label="اقفل">✕</button>' +
      '<h3>المزيد</h3><div class="grid"></div><div class="extra"></div></div>';
    document.body.appendChild(w);
    var grid = w.querySelector('.grid');

    grid.appendChild(item('⬆️', 'ارفع كتاب', 'حوّل PDF لدرس كامل', function () {
      if (window.HKImport) { HKImport.open(); }
    }));
    grid.appendChild(item('☾', 'الأذكار', 'صباح ومساء وبعد الصلاة', function () {
      if (window.HKAzkar) { HKAzkar.open(); }
    }));
    grid.appendChild(item('💬', 'المحادثات', '26 موقف من الحياة اليومية', function () {
      var b = document.querySelector('.nav [data-nav="s-talk"]');
      if (b) { b.click(); return; }
      if (typeof window.go === 'function') { go('s-talk'); }
    }));
    grid.appendChild(item('🔁', 'المراجعة', 'الكلمات المستحقة', function () {
      if (typeof window.go === 'function') { go('s-cards'); }
    }));
    grid.appendChild(item('📊', 'إحصائياتك', 'تقدمك وكلماتك', function () {
      closeSheet();                                   /* اقفل شيت المزيد الأول */
      /* كان بيدوس على زرار «المزيد» نفسه، فالشيت يقفل ويفتح تاني ومفيش شاشة إحصائيات */
      setTimeout(function () {
        var err = null;
        clearStale('[class*=dash],#hkDash,#dashRoot');
        if (window.DASHBOARD && typeof DASHBOARD.open === 'function') { try { DASHBOARD.open(); } catch (e) { err = e; } }
        if (visibleNow('[class*=dash],#hkDash,#dashRoot')) { return; }
        if (typeof window.go === 'function') { go('s-mine'); }
        if (!visibleNow('#s-mine.on')) { failed('إحصائياتك', err); }
      }, 140);
    }));
    grid.appendChild(item('⚙️', 'الإعدادات', 'الصوت والتنبيهات', function () {
      clearStale('.hkf-set');
      var e1 = null;
      if (window.HKFUN && HKFUN.settings) { try { HKFUN.settings(); } catch (e) { e1 = e; } }
      if (!visibleNow('.hkf-set')) { failed('الإعدادات', e1); }
    }));
    grid.appendChild(item('ℹ️', 'عن التطبيق', 'مجاني بالكامل', function () {
      if (typeof window.go === 'function') { go('s-about'); }
    }));
    grid.appendChild(item('🎚️', 'المستويات', 'A1 → C2 · اختار مستواك', function () {
      if (typeof window.go === 'function') { go('s-levels'); }
    }));
    /* «غيّر مستواي»: اختبار المستوى كان مدفون — مكانه الطبيعي هنا وفي «التقدم» */
    grid.appendChild(item('🎯', 'غيّر مستواي', 'اختبار 20 سؤال يحدد مستواك', function () {
      closeSheet();
      setTimeout(function () {
        var err = null;
        if (window.HKLevelTest && typeof HKLevelTest.open === 'function') { try { HKLevelTest.open(); } catch (e) { err = e; } }
        if (visibleNow('#hklRoot')) { return; }
        if (typeof window.go === 'function') { go('s-levels'); }
        if (!visibleNow('#s-levels.on')) { failed('غيّر مستواي', err); }
      }, 140);
    }));
    grid.appendChild(item('✎', 'تدريب', 'اختبار كلمات ومراجعة', function () {
      if (window.HKPractice && typeof HKPractice.open === 'function') {
        try { HKPractice.open(); } catch (e) {}
        if (visibleNow('#hkpSheet.on') || visibleNow('#hkpBg.on')) { return; }
      }
      var b = document.getElementById('hkpPathBtn') || document.getElementById('hkpFab');
      if (b) { b.click(); return; }
      if (typeof window.go === 'function') { go('s-cards'); }
    }));

    /* «تذكير يومي» بننقله من كارت الستريك (اللي اتشال) للشيت — نفس العنصر
       وبنفس معالجاتها، مش نسخة جديدة. */
    var rem = w.querySelector('.extra');
    var src = document.querySelector('#hksf-card .hksf-rem');
    if (rem && src && !rem.querySelector('.hksf-rem')) {
      var ttl = document.createElement('div');
      ttl.style.cssText = 'margin:16px 2px 6px;font:800 13px/1.3 Cairo,system-ui,sans-serif;opacity:.85';
      ttl.textContent = 'تذكير يومي';
      rem.appendChild(ttl);
      rem.appendChild(src);
    }

    w.querySelector('.x').onclick = closeSheet;
    w.querySelector('.bg').onclick = closeSheet;
  }

  function openSheet() {
    buildSheet();
    var w = document.getElementById(SHEET_ID);
    if (w) { w.classList.add('on'); }
  }
  function closeSheet() {
    var w = document.getElementById(SHEET_ID);
    if (w) { w.classList.remove('on'); }
  }

  /* 3) «المراجعة» جوّه «كلماتي» */
  function reviewInMine() {
    var mine = document.getElementById('s-mine');
    if (!mine || mine.querySelector('#hkMineReview')) { return; }
    var b = document.createElement('button');
    b.id = 'hkMineReview';
    b.className = 'play';
    b.type = 'button';
    b.style.cssText = 'margin:10px 0;width:100%';
    b.textContent = '🔁 المراجعة — الكلمات المستحقة';
    b.onclick = function () { if (typeof window.go === 'function') { go('s-cards'); } };
    mine.insertBefore(b, mine.firstChild ? mine.firstChild.nextSibling : null);
  }

  function run() {
    try { fixTabs(); } catch (e) {}
    try { reviewInMine(); } catch (e) {}
  }

  function boot() {
    try { css(); } catch (e) {}
    run();
    try {
      if (window.MutationObserver) {
        var mo = new MutationObserver(function () { run(); });
        mo.observe(document.body, { childList: true, subtree: true });
      }
    } catch (e) {}
    setInterval(run, 1200);
  }

  window.HKNavMore = { open: openSheet, close: closeSheet, run: run };
  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', boot); }
  else { boot(); }
})();
