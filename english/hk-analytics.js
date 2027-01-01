/* ============================================================
   حكايات · hk-analytics.js · v1
   طبقة أحداث صغيرة للأناليتكس — مجاني، بدون كوكيز، وبدون أي معرّف شخصي.

   المزوّد: GoatCounter (غير تجاري، مجاني، بدون كوكيز).
   التركيب: حط كود الموقع في HK_ANALYTICS.site تحت (مثال: "hakayat")،
   وساعتها الملف بيحمّل سكربت GoatCounter الرسمي ويبعت الأحداث.
   طول ما هو فاضي: مفيش أي طلب شبكة خالص — الأحداث بتتسجل في
   window.__hkEvents بس (للتجربة والقياس).

   الأحداث: visit · story_open · story_done · signup · listen_start ·
            listen_answer · listen_done
   مفيش أي بيانات شخصية: لا اسم، لا إيميل، لا معرّف جهاز، ولا محتوى.
   ============================================================ */
(function () {
  "use strict";
  if (window.HKAnalytics && window.HKAnalytics.v >= 1) { return; }

  var CFG = { site: "ilm-bebasata", path: "/english" };   /* site = كود GoatCounter */

  var buf = (window.__hkEvents = window.__hkEvents || []);
  var seen = {};

  function send(name) {
    if (!CFG.site) { return; }
    try {
      if (window.goatcounter && typeof window.goatcounter.count === "function") {
        window.goatcounter.count({ path: name, title: name, event: true });
      }
    } catch (e) {}
  }

  function track(name, props) {
    try {
      buf.push({ e: name, t: Date.now(), p: props || null });
      if (buf.length > 200) { buf.shift(); }
    } catch (e) {}
    send(name);
  }

  function once(name, props) {
    if (seen[name]) { return; }
    seen[name] = 1;
    track(name, props);
  }

  /* ---------------- تحميل سكربت المزوّد ---------------- */
  function boot() {
    if (!CFG.site) { return; }
    try {
      var s = document.createElement("script");
      s.async = true;
      s.src = "https://gc.zgo.at/count.js";
      s.setAttribute("data-goatcounter", "https://" + CFG.site + ".goatcounter.com/count");
      document.head.appendChild(s);
    } catch (e) {}
    once("visit");
  }

  /* ---------------- فتح قصة ---------------- */
  var origOpen = window.openStory;
  if (typeof origOpen === "function") {
    window.openStory = function (id) {
      var sid = (id && typeof id === "object") ? id.id : id;
      var r = origOpen.apply(this, arguments);
      try { track("story_open", { story: sid || null }); } catch (e) {}
      return r;
    };
  }

  /* ---------------- خلص قصة (شاشة النتيجة) ---------------- */
  function resultShown() {
    var box = document.getElementById("resultArea");
    if (!box) { return false; }
    var t = box.innerText || "";
    return t.indexOf("نتيجة الدرس") >= 0 || /دقة\s*\d+%/.test(t);
  }
  try {
    var mo = new MutationObserver(function () {
      if (!resultShown()) { return; }
      var sid = null;
      try { sid = (window.LES && window.LES.story && window.LES.story.id) || null; } catch (e) {}
      track("story_done", { story: sid });
    });
    mo.observe(document.documentElement, { childList: true, subtree: true, characterData: true });
  } catch (e) {}

  /* ---------------- حساب جديد (Supabase auth token ظهر أول مرة) ---------------- */
  function checkSignup() {
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (k && k.indexOf("auth-token") >= 0) { once("signup"); return; }
      }
    } catch (e) {}
  }
  setInterval(checkSignup, 4000);

  window.HKAnalytics = { v: 1, cfg: CFG, track: track, boot: boot };
  window.hkTrack = track;
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else { boot(); }
})();
