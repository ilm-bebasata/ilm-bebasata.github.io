/* ============================================================
   حكايات · hk-defer.js · v1
   سرعة أول فتحة: موديولات الشاشات اللي مش أول شاشة بتتحمّل بعد ما
   التطبيق يرسم (requestIdleCallback)، بنفس الترتيب اللي كانت بيه.

   مفيش أي موديول اتشال من الكود — كله بيتحمّل، بس مش على المسار الحرج.
   ============================================================ */
(function () {
  "use strict";
  if (window.HKDefer && window.HKDefer.v >= 1) { return; }

  /* (الملف، النسخة) — بنفس ترتيب index.html */
  var LIST = [
    ["reading.js", 2],
    ["explain.js", 2],
    ["practice.js", 11],
    ["auth.js", 7],
    ["groupchat.js", 4],
    ["platform.js", 6],
    /* leveltest.js بقى محمّل مرة واحدة من index.html — شيلناه من هنا عشان مايتحمّلش مرتين */
    ["streakfreeze.js", 3],
    ["dashboard.js", 10],
    ["talker.js", 5],
    ["azkar.js", 4],
    ["listenbook.js", 4],
    ["srs.js", 3],
    ["hk-level-exam.js", 10],
    ["hk-lv-explain.js", 2],
    ["hk-import.js", 54],
    ["hk-reminder.js", 3]
  ];

  var started = false;

  function inject(i) {
    if (i >= LIST.length) { return; }
    var s = document.createElement("script");
    s.src = LIST[i][0] + "?v=" + LIST[i][1];
    s.async = false;
    s.onload = s.onerror = function () { inject(i + 1); };
    document.head.appendChild(s);
  }

  function start() {
    if (started) { return; }
    started = true;
    inject(0);
  }

  function idle() {
    if (window.requestIdleCallback) {
      window.requestIdleCallback(start, { timeout: 2000 });
    } else {
      setTimeout(start, 900);
    }
  }

  if (document.readyState === "complete") { idle(); }
  else { window.addEventListener("load", function () { setTimeout(idle, 150); }); }

  window.HKDefer = { v: 1, list: LIST, start: start, started: function () { return started; } };
})();
