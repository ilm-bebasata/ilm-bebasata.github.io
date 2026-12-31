/* حكايات — صوت النقر
   نقرة قصيرة (540 بايت، محزومة في التطبيق) لكل زرار وتحويل، مع زرار إطفاء في «المزيد».
   الافتراضي شغال. بتتقفل تلقائيًا لو الجهاز في وضع الصامت (بنحاول نقلل الصوت
   وبنستخدم مسار الميديا القصيرة بدل الصوت الكامل). */
(function () {
  var KEY = "hk_snd_v1";
  var buf = null, ctx = null, last = 0;

  /* مفتاح الصوت واحد في التطبيق كله: hk_snd_v1 (النقرة) + hk_fun_v1.mute
     (أصوات صح/غلط/إنجاز في الإعدادات). أي واحد منهم مقفول = مفيش صوت. */
  function funMute() {
    try {
      var f = JSON.parse(localStorage.getItem("hk_fun_v1") || "{}");
      return !!(f && f.mute);
    } catch (e) { return false; }
  }
  function on() {
    try {
      if (funMute()) { return false; }
      var v = localStorage.getItem(KEY);
      if (v !== null) { return v !== "0"; }
    } catch (e) {}
    return true;
  }
  function set(v) {
    try { localStorage.setItem(KEY, v ? "1" : "0"); } catch (e) {}
    try {
      var f = JSON.parse(localStorage.getItem("hk_fun_v1") || "{}") || {};
      f.mute = !v;
      localStorage.setItem("hk_fun_v1", JSON.stringify(f));
    } catch (e) {}
  }

  function ensureCtx() {
    if (ctx) return ctx;
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    } catch (e) { ctx = null; }
    return ctx;
  }

  function decode() {
    if (buf || !ctx) return;
    fetch("hk-snd-tap.mp3").then(function (r) { return r.arrayBuffer(); })
      .then(function (b) { return ctx.decodeAudioData(b); })
      .then(function (d) { buf = d; })
      .catch(function () {});
  }

  function play() {
    window.__hkPlays = (window.__hkPlays || 0) + 1;
    if (!on()) return;
    var t = Date.now();
    if (t - last < 70) return;      /* ما يبقاش متكرر بسرعة */
    last = t;
    var c = ensureCtx();
    if (!c) return;
    if (c.state === "suspended") { try { c.resume(); } catch (e) {} }
    if (!buf) { decode(); return; }
    try {
      var src = c.createBufferSource();
      var g = c.createGain();
      g.gain.value = 0.22;           /* خفيف */
      src.buffer = buf;
      src.connect(g); g.connect(c.destination);
      src.start(0);
    } catch (e) {}
  }

  /* أي زرار أو لينك أو تاب */
  document.addEventListener("pointerdown", function (e) {
    var el = e.target && e.target.closest ? e.target.closest("button, a, .nav button, .hl2-row, [role=button]") : null;
    if (!el) return;
    play();
  }, true);

  /* نفكّ ترميز الملف قبل أول لمسة (فك الترميز مش محتاج لمسة، التشغيل بس) */
  function prefetch() {
    try { ensureCtx(); decode(); } catch (e) {}
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { setTimeout(prefetch, 1200); });
  else setTimeout(prefetch, 1200);

  /* مفتاح الصوت بقى في «الإعدادات» بس — شيلنا النسخة اللي كانت في شيت «المزيد» */
  function refresh() {}
  window.HKSnd = { play: play, on: on, set: set, refresh: refresh, state: function () { return ctx ? ctx.state : null; }, decoded: function () { return !!buf; } };
})();
