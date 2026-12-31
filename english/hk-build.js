/*!
 * hk-build.js — بصمة النسخة + تصفير الكاش مرة واحدة عند كل بيلد جديد.
 *
 * ليه: التطبيق بيشتغل جوه WebView، والـservice worker بيحتفظ بملفات النسخة القديمة
 * في كاش المتصفح. لو الكاش القديم فضل شغال، المستخدم بيفضل يشوف النسخة القديمة
 * مهما نزّل APK جديد. الملف ده بيقارن رقم البيلد المحفوظ باللي جوه الحزمة، ولو
 * اتغير بيمسح كل الكاشات ويشيل تسجيل الـSW ويعمل reload مرة واحدة.
 */
(function () {
  'use strict';
  var BUILD = '1.0.16 · build 96 · 2026-12-31';           /* بيتغير مع كل بيلد: <versionName>-<versionCode> */
  var KEY = 'hk_build';
  window.HK_BUILD = BUILD;

  function wipe(done) {
    var jobs = [];
    try {
      if (window.caches && caches.keys) {
        jobs.push(caches.keys().then(function (keys) {
          return Promise.all(keys.map(function (k) {
            /* كاش الصوت بيتحفظ بين البيلدات: كان بيتشال مع كل نسخة، فالمستخدم
               بيعيد تحميل كل حاجة سمعها. الملفات نفسها بتتحكم في نسختها. */
            if (k.indexOf('hk-audio-') === 0) { return Promise.resolve(); }
            return caches.delete(k);
          }));
        }).catch(function () {}));
      }
    } catch (e) {}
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
    if (prev) {
      /* أول تشغيل بعد تحديث: امسح الكاش القديم وارجع حمّل من ملفات الحزمة الجديدة */
      wipe(function () { try { location.reload(); } catch (e) {} });
      return;
    }
    wipe();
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
  document.addEventListener('DOMContentLoaded', function () { setTimeout(about, 800); });
})();
