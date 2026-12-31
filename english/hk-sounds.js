/* حكايات — صوت النقر
   نقرة قصيرة (540 بايت، محزومة في التطبيق) لكل زرار وتحويل، مع زرار إطفاء في «المزيد».
   الافتراضي شغال. بتتقفل تلقائيًا لو الجهاز في وضع الصامت (بنحاول نقلل الصوت
   وبنستخدم مسار الميديا القصيرة بدل الصوت الكامل). */
(function () {
  var KEY = "hk_snd_v1";
  var buf = null, ctx = null, last = 0;

  function on() {
    try { return localStorage.getItem(KEY) !== "0"; } catch (e) { return true; }
  }
  function set(v) {
    try { localStorage.setItem(KEY, v ? "1" : "0"); } catch (e) {}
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

  /* زرار الإطفاء جوه «المزيد» */
  function paintToggle(el) {
    if (!el) return;
    var isOn = on();
    /* التسمية كانت «الأصوات» فالناس تفتكرها اختيار صوت الراوي — هي مفتاح كتم بس */
    /* أيقونة SVG بدل 🔔/🔕: الإيموجي مش مضمون على كل الأجهزة (كان بيطلع مربع فاضي) */
    var sv = 'viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"';
    var bell = isOn
      ? '<svg ' + sv + '><path d="M18 15V10a6 6 0 10-12 0v5l-1.6 2.2h15.2L18 15z"/><path d="M10 19.5a2.2 2.2 0 004 0"/></svg>'
      : '<svg ' + sv + '><path d="M18 15V10a6 6 0 10-12 0v5l-1.6 2.2h15.2L18 15z"/><path d="M10 19.5a2.2 2.2 0 004 0"/><path d="M3.5 3.5l17 17"/></svg>';
    el.innerHTML = '<i aria-hidden="true">' + bell + "</i><span>الصوت والمؤثرات</span><small>" +
      (isOn ? "مفتوح — دوس تكتمه" : "مكتوم — دوس تفتحه") + "</small>";
  }

  function inject() {
    var sheet = document.getElementById("hkMoreSheet");
    if (!sheet) return;
    var grid = sheet.querySelector(".grid");
    if (!grid || grid.querySelector("#hkSndToggle")) return;
    var b = document.createElement("button");
    b.type = "button";
    b.className = "it";
    b.id = "hkSndToggle";
    b.onclick = function () {
      set(!on());
      paintToggle(b);
      if (on()) { last = 0; play(); }
    };
    paintToggle(b);
    /* مكانه جنب «الإعدادات» عشان يبان من غير ما المستخدم ينزل لآخر الشيت */
    var items = Array.from(grid.querySelectorAll("button.it"));
    var setBtn = items.filter(function (x) { return /الإعدادات/.test(x.textContent || ""); })[0];
    if (setBtn && setBtn.parentNode) { setBtn.parentNode.insertBefore(b, setBtn.nextSibling); }
    else { grid.appendChild(b); }
  }

  var mo = new MutationObserver(function () { inject(); });
  try { mo.observe(document.body, { childList: true, subtree: false }); } catch (e) {}
  if (document.readyState !== "loading") inject();
  else document.addEventListener("DOMContentLoaded", inject);

  window.HKSnd = { play: play, on: on, set: set, state: function () { return ctx ? ctx.state : null; }, decoded: function () { return !!buf; } };
})();
