/* ============ حكايات — تنبيه التحديث ============
   المشكلة: الـservice worker بيكاش الملفات، فمستخدم فتح التطبيق قبل كده ممكن يقعد
   على نسخة قديمة من غير ما يدري (شوف سكرين «2 قصة» اللي كان بيشوفه مستخدم على نسخة قديمة).
   الحل: نقارن رقم كاش السيرفر (sw.js → CACHE) بأقدم كاش شغال عند المستخدم،
   ولو السيرفر أحدث نظهر سطر واضح: «فيه تحديث — اضغط».
   الضغط بيطلب تحديث الـSW، والـSW بيعمل skipWaiting + clients.claim، وبعدها reload.
*/
(function () {
  var BAR_ID = 'hkUpdBar';
  var POLL_MS = 5 * 60 * 1000;
  var checked = 0;

  function serverVersion() {
    return fetch('sw.js?cb=' + Date.now(), { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.text() : null; })
      .then(function (txt) {
        if (!txt) { return null; }
        var m = txt.match(/CACHE\s*=\s*['"]hakayat-v(\d+)['"]/);
        return m ? Number(m[1]) : null;
      })
      .catch(function () { return null; });
  }

  function activeVersion() {
    if (!window.caches || !caches.keys) { return Promise.resolve(null); }
    return caches.keys().then(function (keys) {
      var nums = keys.map(function (k) {
        var m = String(k).match(/hakayat-v(\d+)/);
        return m ? Number(m[1]) : null;
      }).filter(function (n) { return n != null; });
      return nums.length ? Math.max.apply(null, nums) : null;
    }).catch(function () { return null; });
  }

  function show(server) {
    if (document.getElementById(BAR_ID)) { return; }
    /* مرة واحدة بس لكل نسخة — كان بيفضل على كل الشاشات وبياكل 62px من فوق */
    var seen = 0;
    try { seen = Number(localStorage.getItem('hk_upd_seen') || 0); } catch (e) {}
    if (server && seen >= server) { return; }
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
    bar.textContent = 'فيه تحديث جديد — اضغط للتحديث';
    bar.addEventListener('click', function () {
      bar.textContent = 'بنجدّد…';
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
    try { localStorage.setItem('hk_upd_seen', String(server || 0)); } catch (e) {}
    setTimeout(function () { if (bar && bar.parentNode) { bar.parentNode.removeChild(bar); } }, 8000);
  }

  function check() {
    if (!navigator.serviceWorker || !navigator.serviceWorker.controller) { return; }
    checked++;
    Promise.all([serverVersion(), activeVersion()]).then(function (r) {
      var server = r[0], active = r[1];
      if (server == null || active == null) { return; }
      if (server > active) { show(server); return; }
      /* النسخة اتحدّثت لوحدها؟ نخفي السطر بدل ما يفضل معلّق */
      var bar = document.getElementById(BAR_ID);
      if (bar && server != null && server <= active) { bar.parentNode.removeChild(bar); }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { setTimeout(check, 2500); });
  } else { setTimeout(check, 2500); }
  setInterval(check, POLL_MS);
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'visible' && checked < 50) { check(); }
  });
})();
