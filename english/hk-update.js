/* ============ حكايات — تنبيه التحديث ============
   المشكلة: المستخدم ممكن يقعد على نسخة قديمة من غير ما يدري.
   الحل: نقارن رقم البيلد اللي الصفحة شغالة بيه (HK_BUILD) برقم البيلد اللي على
   السيرفر (hk-build.js)، ولو السيرفر أحدث نظهر سطر واضح: «فيه تحديث — اضغط».
   ليه مش مقارنة الكاشات؟ لأن الـSW بينزّل كاش النسخة الجديدة في الخلفية قبل ما
   الصفحة تتحدّث، فمقارنة «أكبر كاش» كانت بتقول «إنت محدّث» والصفحة لسه قديمة.
   الضغط بيطلب تحديث الـSW، ويستنى الـSW الجديد ياخد التحكم، وبعدها reload.
*/
(function () {
  var BAR_ID = 'hkUpdBar';
  var POLL_MS = 2 * 60 * 1000;
  var KEY_SEEN = 'hk_upd_seen_v2';        /* مفتاح جديد: الأرقام القديمة كانت أرقام كاش */
  var checked = 0;

  function log() {
    try {
      var a = ['[hk-update]'];
      for (var i = 0; i < arguments.length; i++) { a.push(arguments[i]); }
      console.log.apply(console, a);
    } catch (e) {}
  }

  function num(re, txt) {
    var m = String(txt || '').match(re);
    return m ? Number(m[1]) : null;
  }

  function serverBuild() {
    return fetch('hk-build.js?cb=' + Date.now(), { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.text() : null; })
      .then(function (t) { return t ? num(/build\s+(\d+)/, t) : null; })
      .catch(function () { return null; });
  }

  function pageBuild() {
    return num(/build\s+(\d+)/, window.HK_BUILD);
  }

  /* احتياطي: أكبر رقم كاش شغال — بنستخدمه بس لو رقم البيلد مش معروف */
  function cacheVersion() {
    if (!window.caches || !caches.keys) { return Promise.resolve(null); }
    return caches.keys().then(function (keys) {
      var nums = [];
      for (var i = 0; i < keys.length; i++) {
        var n = num(/hakayat-v(\d+)/, keys[i]);
        if (n != null) { nums.push(n); }
      }
      return nums.length ? Math.max.apply(null, nums) : null;
    }).catch(function () { return null; });
  }

  function show(server) {
    if (document.getElementById(BAR_ID)) { return; }
    var seen = 0;
    try { seen = Number(localStorage.getItem(KEY_SEEN) || 0); } catch (e) {}
    if (server && seen >= server) { log('already seen', server); return; }
    var bar = document.createElement('button');
    bar.type = 'button';
    bar.id = BAR_ID;
    bar.setAttribute('dir', 'rtl');
    bar.style.cssText = [
      'position:fixed', 'left:8px', 'right:8px', 'top:8px', 'z-index:2147483000',
      'display:flex', 'align-items:center', 'justify-content:center', 'gap:8px',
      'min-height:48px', 'padding:10px 14px', 'border:0', 'border-radius:14px',
      'background:#3FD4C0', 'color:#07201D', 'font:800 16px/1.5 "Nunito","Cairo",system-ui,sans-serif',
      'box-shadow:0 8px 24px rgba(0,0,0,.35)', 'cursor:pointer'
    ].join(';');
    bar.textContent = 'فيه تحديث جديد — دوس عشان تحدّث 🦊';
    bar.addEventListener('click', function () {
      bar.textContent = 'بنحدّث…';
      var done = false;
      function reload() { if (done) { return; } done = true; location.reload(); }
      try {
        /* نستنى الـSW الجديد ياخد التحكم (skipWaiting + clients.claim) قبل الـreload،
           وإلا الصفحة بترجع تتحمّل من النسخة القديمة وتفضل على نفس البيلد. */
        navigator.serviceWorker.addEventListener('controllerchange', function () { setTimeout(reload, 500); });
        navigator.serviceWorker.getRegistration().then(function (reg) {
          var p = reg && reg.update ? reg.update() : Promise.resolve();
          p.then(function () { setTimeout(reload, 2500); }).catch(reload);
        }).catch(reload);
      } catch (e) { reload(); }
      setTimeout(reload, 6000);
    });
    document.body.appendChild(bar);
    try { localStorage.setItem(KEY_SEEN, String(server || 0)); } catch (e) {}
    setTimeout(function () { if (bar && bar.parentNode) { bar.parentNode.removeChild(bar); } }, 8000);
  }

  function check() {
    checked++;
    var page = pageBuild();
    var ctrl = !!(navigator.serviceWorker && navigator.serviceWorker.controller);
    Promise.all([serverBuild(), cacheVersion()]).then(function (r) {
      var server = r[0], cache = r[1];
      var decision = 'unknown';
      if (server != null && page != null) {
        decision = server > page ? 'update' : 'current';
      } else if (server != null && cache != null) {
        decision = server > cache ? 'update(cache)' : 'current(cache)';
      }
      log('page=' + page, 'server=' + server, 'cache=' + cache, 'controller=' + ctrl, '->', decision);
      if (decision === 'update' || decision === 'update(cache)') { show(server); return; }
      var bar = document.getElementById(BAR_ID);
      if (bar && decision.indexOf('current') === 0) { bar.parentNode.removeChild(bar); }
    });
  }

  /* تريجر يدوي للاختبار: window.__hkUpdateCheck() */
  window.__hkUpdateCheck = check;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { setTimeout(check, 2500); });
  } else { setTimeout(check, 2500); }
  setInterval(check, POLL_MS);
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'visible' && checked < 50) { check(); }
  });
  window.addEventListener('focus', function () { if (checked < 50) { check(); } });
})();
