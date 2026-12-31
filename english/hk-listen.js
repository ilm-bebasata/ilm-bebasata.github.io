/* ============================================================
   حكايات · hk-listen.js · v2
   فرق 1 مع دولينجو: «الاستماع والتهجئة».
   التطبيق بينطق الكلمة (نفس محرّك الصوت في التطبيق) والطالب بيكتبها،
   وبيتصحح على التهجئة بس — الكابيتال والمسافات وعلامات الترقيم مش بتغلّط.

   مستقل تماماً: أوفرلاي بتاعه، شاشاته، وكلماته. مش بيلمس أي شاشة موجودة
   غير إنه بيحط زرار «استماع وتهجئة» في مقدمة الدرس.
   بيكلّم window.hkTrack لو موجود (طبقة الأناليتكس) — ولو مش موجود، مفيش ضرر.
   ============================================================ */
(function () {
  "use strict";
  if (window.HKListen && window.HKListen.v >= 2) { return; }

  var ROUND = 5;
  var CSS_ID = "hkListenCSS";
  var OV_ID = "hkListenOv";

  function track(name, props) {
    try { if (typeof window.hkTrack === "function") { window.hkTrack(name, props || {}); } } catch (e) {}
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c];
    });
  }
  /* مطابقة التهجي: الأبستروف والفرق البريطاني-الأمريكي مش غلطة (نفس قاعدة hk-ex-types) */
  var SPELL_VAR = { colour: "color", centre: "center", theatre: "theater", metre: "meter", litre: "liter",
    favourite: "favorite", neighbour: "neighbor", behaviour: "behavior", flavour: "flavor", humour: "humor",
    labour: "labor", honour: "honor", jewellery: "jewelry", defence: "defense", offence: "offense",
    licence: "license", practise: "practice", programme: "program", catalogue: "catalog", dialogue: "dialog",
    judgement: "judgment", fulfil: "fulfill", enrol: "enroll", travelled: "traveled", travelling: "traveling",
    cancelled: "canceled", realise: "realize", organise: "organize", apologise: "apologize",
    recognise: "recognize", analyse: "analyze", grey: "gray", towards: "toward", learnt: "learned" };
  function norm(s) {
    var out = String(s == null ? "" : s).toLowerCase().replace(/[\u2018\u2019']/g, "")
      .replace(/[^a-z ]/g, " ").replace(/\s+/g, " ").trim();
    return out.split(" ").map(function (w) { return SPELL_VAR[w] || w; }).join(" ");
  }
  function storyById(id) {
    var S = window.STORIES || [];
    for (var i = 0; i < S.length; i++) { if (S[i] && S[i].id === id) { return S[i]; } }
    return null;
  }
  function currentStory() {
    try {
      if (window.LES && window.LES.story) { return window.LES.story; }
      if (window.R && window.R.story) { return window.R.story; }
    } catch (e) {}
    return null;
  }

  /* كلمات مش بتتكتب كإملاء: أدوات وحروف جر وضمائر — الطفل بيعرفها مش بيتعلمها */
  var SKIP = {};
  ("a an the and or but if so to of in on at by for with from as is are was were be been being am do does did " +
   "have has had i you he she it we they me him her us them my your his its our their this that these those " +
   "there here not no yes very just then than when what which who how why where all any some more most other " +
   "into over under about after before again also because while would could should can will shall may might must " +
   "one two three said says say").split(/\s+/).forEach(function (w) { if (w) { SKIP[w] = 1; } });

  /* كلمات الجولة: من كلمات الدرس (نفس اللي الطالب شافها)، وإلا من gloss القصة */
  function wordsOf(st) {
    var out = [], seen = {};
    function add(w, ar) {
      w = String(w || "").trim();
      if (!w || seen[w.toLowerCase()]) { return; }
      if (!/^[A-Za-z][A-Za-z' -]*$/.test(w)) { return; }
      if (w.replace(/[^A-Za-z]/g, "").length < 3) { return; }   /* a · an · to مش إملاء */
      if (SKIP[w.toLowerCase()]) { return; }
      seen[w.toLowerCase()] = 1;
      out.push({ w: w, ar: ar || "" });
    }
    try {
      if (st && window.__hkPick) {
        (window.__hkPick(st) || []).forEach(function (x) {
          if (typeof x === "string") { add(x, (st.gloss || {})[x] || ""); } else { add(x.w, x.ar); }
        });
      }
    } catch (e) {}
    if (st && st.gloss) {
      Object.keys(st.gloss).forEach(function (k) { add(k, st.gloss[k]); });
    }
    return out;
  }

  function styles() {
    if (document.getElementById(CSS_ID)) { return; }
    var c = document.createElement("style");
    c.id = CSS_ID;
    c.textContent = ""
      + "#" + OV_ID + "{position:fixed;inset:0;z-index:9998;background:rgba(8,12,16,.86);display:flex;align-items:center;justify-content:center;padding:16px;direction:rtl}"
      + "#" + OV_ID + " .hkl-card{width:100%;max-width:390px;background:#121A20;border:1px solid #22303A;border-radius:18px;padding:18px 16px 16px;color:#EAF2F5;box-shadow:0 18px 50px rgba(0,0,0,.5)}"
      + "#" + OV_ID + " .hkl-top{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px}"
      + "#" + OV_ID + " .hkl-ttl{font-size:15px;font-weight:800}"
      + "#" + OV_ID + " .hkl-cnt{font-size:12px;font-weight:800;color:#9FB4BE;direction:ltr}"
      + "#" + OV_ID + " .hkl-x{background:transparent;border:0;color:#9FB4BE;font-size:20px;line-height:1;cursor:pointer;padding:4px 6px}"
      + "#" + OV_ID + " .hkl-bar{height:6px;border-radius:99px;background:#1E2A33;overflow:hidden;margin:6px 0 14px}"
      + "#" + OV_ID + " .hkl-bar i{display:block;height:100%;background:#2FD3B0;width:0;transition:width .25s}"
      + "#" + OV_ID + " .hkl-play{display:flex;align-items:center;justify-content:center;gap:10px;margin:4px 0 12px}"
      + "#" + OV_ID + " .hkl-spk{width:64px;height:64px;border-radius:50%;border:0;background:#2FD3B0;color:#06231D;font-size:26px;cursor:pointer;box-shadow:0 6px 0 #1EA98C}"
      + "#" + OV_ID + " .hkl-spk:active{transform:translateY(3px);box-shadow:0 3px 0 #1EA98C}"
      + "#" + OV_ID + " .hkl-hint{background:transparent;border:1px solid #2A3A45;color:#9FB4BE;border-radius:99px;padding:7px 12px;font-size:12px;cursor:pointer}"
      + "#" + OV_ID + " .hkl-in{width:100%;box-sizing:border-box;background:#0C1419;border:1px solid #2A3A45;border-radius:12px;padding:13px 14px;color:#EAF2F5;font-size:19px;text-align:center;letter-spacing:.5px;direction:ltr;outline:none}"
      + "#" + OV_ID + " .hkl-in:focus{border-color:#2FD3B0}"
      + "#" + OV_ID + " .hkl-btn{display:block;width:100%;margin-top:12px;height:46px;border:0;border-radius:12px;background:#2FD3B0;color:#06231D;font-size:15px;font-weight:800;cursor:pointer}"
      + "#" + OV_ID + " .hkl-btn[disabled]{opacity:.45;cursor:default}"
      + "#" + OV_ID + " .hkl-fb{margin-top:12px;font-size:14px;line-height:1.7;min-height:22px;padding-inline:14px;text-wrap:balance}"
      + "#" + OV_ID + " .hkl-ok{color:#2FD3B0;font-weight:800}"
      + "#" + OV_ID + " .hkl-no{color:#FF8A7A;font-weight:800}"
      + "#" + OV_ID + " .hkl-word{direction:ltr;font-weight:800}"
      + "#" + OV_ID + " .hkl-ar{color:#9FB4BE;font-size:13px}"
      + "#" + OV_ID + " .hkl-score{text-align:center;padding:6px 0 2px}"
      + "#" + OV_ID + " .hkl-big{font-size:34px;font-weight:800;direction:ltr}"
      + "#" + OV_ID + " .hkl-sub{color:#9FB4BE;font-size:13px;margin-top:4px}"
      + ".hkl-open{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;min-height:52px;margin:0 0 10px;padding:0 16px;border-radius:14px;border:0;background:#1FBFA0;color:#06251F;font-size:15px;font-weight:800;cursor:pointer;box-shadow:0 6px 16px rgba(31,191,160,.28)}"
      + ".hkl-open:active{transform:scale(.99)}";
        c.textContent += "#hkListenOv .hkl-card *{box-sizing:border-box;overflow-wrap:anywhere;word-break:break-word;max-width:100%}";
    c.textContent += "#hkListenOv .hkl-card{overflow:visible;padding-bottom:20px}";
    document.head.appendChild(c);
  }

  var S = { st: null, list: [], i: 0, ok: 0, answered: false };

  function close() {
    var ov = document.getElementById(OV_ID);
    if (ov && ov.parentNode) { ov.parentNode.removeChild(ov); }
  }
  function say(text) {
    try {
      if (typeof window.speak === "function") { window.speak(text, "en-US", 0.82); return; }
    } catch (e) {}
    try {
      if (window.speechSynthesis) {
        var u = new SpeechSynthesisUtterance(text);
        u.lang = "en-US"; u.rate = 0.82;
        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(u);
      }
    } catch (e) {}
  }

  function render() {
    var ov = document.getElementById(OV_ID);
    if (!ov) { return; }
    var card = ov.querySelector(".hkl-card");
    if (S.i >= S.list.length) { return renderEnd(card); }
    var it = S.list[S.i];
    S.answered = false;
    card.innerHTML = ""
      + '<div class="hkl-top"><div class="hkl-ttl">🎧 استماع وتهجئة</div>'
      + '<div class="hkl-cnt">' + (S.i + 1) + " / " + S.list.length + "</div>"
      + '<button class="hkl-x" type="button" aria-label="قفل">✕</button></div>'
      + '<div class="hkl-bar"><i style="width:' + Math.round((S.i / S.list.length) * 100) + '%"></i></div>'
      + '<div class="hkl-play"><button class="hkl-spk" type="button" aria-label="اسمع">🔊</button>'
      + '<button class="hkl-hint" type="button">المعنى</button></div>'
      + '<input class="hkl-in" type="text" dir="ltr" autocapitalize="off" autocomplete="off" spellcheck="false" placeholder="اكتب الكلمة اللي سمعتها">'
      + '<div class="hkl-fb"></div>'
      + '<button class="hkl-btn" type="button">تحقق</button>';
    var spk = card.querySelector(".hkl-spk");
    spk.onclick = function () { say(it.w); };
    var hint = card.querySelector(".hkl-hint");
    hint.onclick = function () {
      var fb = card.querySelector(".hkl-fb");
      fb.innerHTML = '<span class="hkl-ar">' + esc(it.ar || "مفيش معنى محفوظ") + "</span>";
    };
    var input = card.querySelector(".hkl-in");
    var btn = card.querySelector(".hkl-btn");
    function check() {
      if (S.answered) { S.i++; render(); return; }
      var typed = norm(input.value);
      if (!typed) { input.focus(); return; }
      S.answered = true;
      var ok = typed === norm(it.w);
      if (ok) { S.ok++; }
      var fb = card.querySelector(".hkl-fb");
      fb.innerHTML = ok
        ? '<span class="hkl-ok">✔ صح</span> · <span class="hkl-word">' + esc(it.w) + '</span>' + (it.ar ? ' <span class="hkl-ar">· ' + esc(it.ar) + "</span>" : "")
        : '<span class="hkl-no">✘ التهجئة الصح:</span> <span class="hkl-word">' + esc(it.w) + "</span>" + (it.ar ? ' <span class="hkl-ar">· ' + esc(it.ar) + "</span>" : "");
      input.disabled = true;
      btn.textContent = S.i + 1 >= S.list.length ? "شوف النتيجة ›" : "اللي بعده ›";
      try { say(it.w); } catch (e) {}
      track("listen_answer", { ok: ok });
    }
    btn.onclick = check;
    input.onkeydown = function (e) { if (e.key === "Enter") { check(); } };
    setTimeout(function () { say(it.w); try { input.focus(); } catch (e) {} }, 260);
  }

  function renderEnd(card) {
    var pct = Math.round((S.ok / S.list.length) * 100);
    card.innerHTML = ""
      + '<div class="hkl-top"><div class="hkl-ttl">🎧 استماع وتهجئة</div>'
      + '<button class="hkl-x" type="button" aria-label="قفل">✕</button></div>'
      + '<div class="hkl-score"><div class="hkl-big">' + S.ok + " / " + S.list.length + "</div>"
      + '<div class="hkl-sub">' + pct + '% تهجئة صح</div></div>'
      + '<button class="hkl-btn" type="button">جولة تانية</button>'
      + '<button class="hkl-hint" type="button" style="width:100%;margin-top:10px;height:40px">اقفل</button>';
    card.querySelector(".hkl-x").onclick = close;
    card.querySelectorAll(".hkl-btn")[0].onclick = function () { open(S.st && S.st.id); };
    card.querySelectorAll(".hkl-hint")[0].onclick = close;
    track("listen_done", { ok: S.ok, total: S.list.length });
  }

  function open(storyId) {
    styles();
    var st = storyId ? storyById(storyId) : currentStory();
    if (!st) { return false; }
    var all = wordsOf(st);
    if (!all.length) { return false; }
    /* 5 كلمات عشوائية من كلمات الدرس */
    var pool = all.slice();
    for (var i = pool.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = pool[i]; pool[i] = pool[j]; pool[j] = t; }
    S = { st: st, list: pool.slice(0, Math.min(ROUND, pool.length)), i: 0, ok: 0, answered: false };

    close();
    var ov = document.createElement("div");
    ov.id = OV_ID;
    ov.innerHTML = '<div class="hkl-card"></div>';
    document.body.appendChild(ov);
    ov.addEventListener("click", function (e) { if (e.target === ov) { close(); } });
    var x = ov.querySelector(".hkl-x");
    if (x) { x.onclick = close; }
    render();
    track("listen_start", { story: st.id, words: S.list.length });
    return true;
  }

  /* زرار الدخول في مقدمة الدرس */
  /* التمرين مش بيظهر غير بعد ما القصة تتقرا — قرار 26/12:
     مينفعش نسأل الطالب عن كلمات لسه ما شافهاش. */
  function storyRead(st) {
    try { var ap = window.S; if (ap && ap.read && st && ap.read[st.id]) { return true; } } catch (e) {}
    try { if (window.LES && window.LES.step && st && window.LES.step[st.id] >= 3) { return true; } } catch (e) {}
    return false;
  }

  function addIntroButton() {
    var host = document.getElementById("introBody");
    if (!host) { return; }
    /* الزرار لازم يفضل أول حاجة فوق الطية — أي إعادة رسم بتزقّه لتحت،
       فبنعيد تثبيته في مكانه مع كل نبضة (رخيصة وآمنة) */
    var existing = host.querySelector(".hkl-open");
    if (existing) {
      if (host.firstElementChild !== existing) { host.insertBefore(existing, host.firstElementChild); }
      return;
    }
    var st = currentStory();
    if (!st || !storyRead(st)) { return; }
    var b = document.createElement("button");
    b.type = "button";
    b.className = "hkl-open";
    b.textContent = "🎧 استماع وتهجئة — 5 كلمات من الدرس";
    b.onclick = function () { open(st.id); };
    /* فوق الطية: فوق محتوى المقدمة، مش آخر حاجة بعد سكرول */
    host.insertBefore(b, host.firstChild);
  }
  /* ستايل زرار المقدمة لازم يكون موجود من أول ما الصفحة تفتح — كان بيتحقن
     جوه open() بس، فزرار «استماع وتهجئة» كان بيظهر من غير خلفية ولا حدود */
  try { styles(); } catch (e) {}
  try {
    var mo = new MutationObserver(function () { addIntroButton(); });
    mo.observe(document.documentElement, { childList: true, subtree: true });
  } catch (e) {}
  setInterval(addIntroButton, 1200);

  window.HKListen = { v: 2, open: open, close: close, words: wordsOf };
})();
