/*!
 * hk-build.js — بصمة النسخة + تجهيز النسخة الأوفلاين + تنبيه «مفيش نت».
 *
 * ليه: التطبيق بيشتغل جوه WebView، والـservice worker بيحتفظ بملفات النسخة القديمة
 * في كاش المتصفح. لو الكاش القديم فضل شغال، المستخدم بيفضل يشوف النسخة القديمة
 * مهما نزّل APK جديد. الملف ده بيقارن رقم البيلد المحفوظ باللي جوه الحزمة، ولو
 * اتغير بيمسح تسجيل الـSW ويعمل reload مرة واحدة.
 *
 * مهم (31/12): مبنمسحش الكاش خلاص. مسحه كان معناه إن كل بيلد بيرجّع المستخدم
 * ينزّل ~100 ملف من الأول، وإن أي فتح من غير نت بعد التحديث يطلع شاشة مكسورة.
 * الملفات بتتحدّث لوحدها (الـSW بيجيب HTML/JS/CSS من الشبكة الأول)، والصوت
 * (hk-audio-*) بيفضل زي ما هو. الـSW الجديد هو اللي بينضّف الكاشات القديمة.
 */
(function () {
  'use strict';
  var BUILD = '1.0.69 · build 232 · 2027-01-02';           /* بيتغير مع كل بيلد: <versionName>-<versionCode> */
  var KEY = 'hk_build';
  var WARM_KEY = 'hk_warm_build';
  window.HK_BUILD = BUILD;

  var online = true;
  try { online = (navigator.onLine !== false); } catch (e) {}

  /* بنفصل الـSW بس (مش الكاش) عند تغيير البيلد: يضمن إن مفيش SW قديم عالق،
     والملفات المحفوظة (وصوت القصص) بتفضل مكانها فالفتح من غير نت لسه شغال. */
  function refresh(done) {
    var jobs = [];
    try {
      if (navigator.serviceWorker && navigator.serviceWorker.getRegistrations) {
        jobs.push(navigator.serviceWorker.getRegistrations().then(function (rs) {
          return Promise.all(rs.map(function (r) { return r.unregister(); }));
        }).catch(function () {}));
      }
    } catch (e) {}
    Promise.all(jobs).then(function () { if (done) done(); }, function () { if (done) done(); });
  }

  var prev = null;
  try { prev = localStorage.getItem(KEY); } catch (e) {}
  if (prev !== BUILD) {
    try { localStorage.setItem(KEY, BUILD); } catch (e) {}
    /* حارس ضد اللف: لو ملف البيلد نفسه جاي من كاش المتصفح (رقم قديم) بعد reload،
       مينفعش نفضل نعمل reload ورا بعضه. مرتين في الجلسة وبس. */
    var tries = 0;
    try { tries = Number(sessionStorage.getItem('hk_build_reload') || 0) || 0; } catch (e) {}
    if (prev && online && tries < 2) {
      /* أول تشغيل بعد تحديث والنت شغال: شيل الـSW القديم وارجع حمّل من جديد */
      try { sessionStorage.setItem('hk_build_reload', String(tries + 1)); } catch (e) {}
      refresh(function () { try { location.reload(); } catch (e) {} });
      return;
    }
    /* من غير نت: مبنلمسش حاجة. المستخدم بيكمّل بالنسخة المحفوظة، وأول ما النت
       يرجع الصفحة الجديدة تاخد مكانها لوحدها. */
  } else {
    try { sessionStorage.removeItem('hk_build_reload'); } catch (e) {}
  }

  /* ===== تنبيه «مفيش نت» =====
     الشاشة الفاضية من غير كلمة كانت أسوأ حاجة في الفتح من غير نت. التنبيه بيظهر
     مرة، بيقفل لوحده، وبيتشال أول ما النت يرجع. */
  function offlineBar() {
    if (!document.body || document.getElementById('hkOffBar')) { return; }
    var b = document.createElement('div');
    b.id = 'hkOffBar';
    b.setAttribute('dir', 'rtl');
    b.setAttribute('role', 'status');
    b.textContent = 'مفيش نت · التطبيق شغال من النسخة المحفوظة';
    /* الشريط بقى في مسار الصفحة مش فوقها: كان position:fixed بيغطي هيدر التطبيق */
    b.style.cssText = 'position:relative;margin:8px 10px 0;'
      + 'padding:10px 14px;border-radius:14px;background:#233A40;color:#BFE9E1;'
      + 'border:1px solid rgba(63,212,192,.35);font:700 13px/1.45 Cairo,"Segoe UI",sans-serif;'
      + 'text-align:center;box-shadow:0 6px 18px rgba(0,0,0,.35);direction:rtl;cursor:pointer;flex:0 0 auto';
    b.addEventListener('click', function () { if (b.parentNode) { b.parentNode.removeChild(b); } });
    document.body.insertBefore(b, document.body.firstChild);
    setTimeout(function () { if (b.parentNode) { b.parentNode.removeChild(b); } }, 8000);
  }
  function netWatch() {
    if (navigator.onLine === false) { offlineBar(); }
    window.addEventListener('offline', function () { offlineBar(); });
    window.addEventListener('online', function () {
      var b = document.getElementById('hkOffBar');
      if (b && b.parentNode) { b.parentNode.removeChild(b); }
    });
  }

  /* ===== تجهيز النسخة الأوفلاين =====
     بنبعت للـSW قائمة ملفات الصفحة بعد ما تحمّل، وهو بينزّل الباقي في الخلفية
     (مرة واحدة لكل بيلد). من غير كده أول فتح من غير نت بعد زيارة قصيرة بيطلع
     هيكل ناقص: السكربتات اللي الشاشات التانية بتستخدمها لسه متخزنتش. */
  function warm() {
    if (!navigator.serviceWorker) { return; }
    var seen = null;
    try { seen = localStorage.getItem(WARM_KEY); } catch (e) {}
    if (seen === BUILD) { return; }
    var c = navigator.connection;
    if (c && (c.saveData || /^(slow-)?2g$/.test(c.effectiveType || ''))) { return; }
    var urls = [], n = document.querySelectorAll('script[src],link[rel="stylesheet"][href],img[src]');
    for (var i = 0; i < n.length; i++) {
      var v = n[i].src || n[i].href;
      if (v) { urls.push(v); }
    }
    urls.push('manifest.webmanifest');
    var ctrl = navigator.serviceWorker.controller;
    if (!ctrl) {
      /* أول زيارة: الـSW لسه بياخد التحكم — نستنى controllerchange مرة واحدة */
      navigator.serviceWorker.addEventListener('controllerchange', function () { setTimeout(warm, 1000); });
      return;
    }
    /* العلم بيتسجّل لما الـSW يرد إن التجهيز خلص — لو النت قطع في النص،
       الزيارة الجاية بتحاول تاني بدل ما تفتكر إنها خلصت وهي ناقصة. */
    try {
      navigator.serviceWorker.addEventListener('message', function (ev) {
        var d = ev.data || {};
        if (d.type === 'hk-warm-done') { try { localStorage.setItem(WARM_KEY, BUILD); } catch (e) {} }
      });
    } catch (e) {}
    try { ctrl.postMessage({ type: 'hk-warm', urls: urls, build: BUILD }); } catch (e) {}
  }

  function stamp() {
    if (document.getElementById('hkBuildStamp')) { return; }
    var d = document.createElement('div');
    d.id = 'hkBuildStamp';
    d.textContent = 'نسخة ' + BUILD;
    d.style.cssText = 'position:fixed;bottom:2px;left:8px;font:700 9px/1.2 Cairo,"Segoe UI",sans-serif;color:#54757C;z-index:9998;pointer-events:none;opacity:.85;direction:ltr';
    document.body.appendChild(d);
  }
  /* شريط النسخة الثابت اتشال من الشاشات: كان بيتقطع وبيتداخل مع زرار «اسمع القصة»
     وأسماء التابات. رقم النسخة ظاهر في «عن التطبيق» بس (about() تحت). */
  window.hkBuildStamp = stamp;   /* متاح لو حاجة احتاجته */

  /* سطر واضح في «عن التطبيق» لو الشاشة موجودة */
  function about() {
    var box = document.getElementById('s-about') || document.querySelector('#s-about');
    if (!box || box.querySelector('.hk-build-line')) { return; }
    var p = document.createElement('div');
    p.className = 'hk-build-line';
    p.textContent = 'النسخة: ' + BUILD;
    p.style.cssText = 'margin-top:8px;font:700 12px/1.4 Cairo,sans-serif;color:#8FB0B7;direction:ltr;text-align:center';
    box.appendChild(p);
  }

  function boot() {
    netWatch();
    setTimeout(about, 800);
    window.addEventListener('load', function () { setTimeout(warm, 4000); });
    if (document.readyState === 'complete') { setTimeout(warm, 4000); }
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();

/* retrigger pages build 232 */
