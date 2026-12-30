/* ============================================================
   حكايات · hk-read-aloud.js · v3
   «القراءة بصوت عالي» — تمرين قراءة، مش تقييم نطق.
   بيطلع جملة من القصة، بينطقها بصوت التطبيق، والطالب يقراها بصوت عالي،
   وبعدين يعلّم إنه قراها. مفيش مايك، مفيش تسجيل، مفيش نسبة تطابق —
   الصوت مبيخرجش من الجهاز ومفيش أي خدمة خارجية.

   قرار 26/12: مسار المايك اتشال بالكامل (كان بيستخدم SpeechRecognition
   في كروم، اللي بيبعت الصوت لخدمة جوجل). التمرين بقى: اسمع → اقرا → علّم.

   مستقل: أوفرلاي بتاعه. بيحط زرار في مقدمة أي قصة.
   ============================================================ */
(function () {
  "use strict";
  if (window.HKRead && window.HKRead.v >= 3) { return; }

  var ROUND = 3;
  var CSS_ID = "hkReadCSS";
  var OV_ID = "hkReadOv";

  function track(name, props) {
    try { if (typeof window.hkTrack === "function") { window.hkTrack(name, props || {}); } } catch (e) {}
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c];
    });
  }
  function normWords(s) {
    return String(s || "").toLowerCase().replace(/[^a-z' ]/g, " ").split(/\s+/).filter(Boolean);
  }
  function shuffle(a) {
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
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

  /* جمل قصيرة نسبياً: أسهل في القراءة */
  function sentencesOf(st) {
    var out = [];
    (st.chapters || []).forEach(function (c) {
      (c.sentences || []).forEach(function (x) {
        var en = String(x.en || "").trim();
        var n = normWords(en).length;
        if (en && n >= 4 && n <= 16) { out.push({ en: en, ar: x.ar || "" }); }
      });
    });
    return out;
  }

  function styles() {
    if (document.getElementById(CSS_ID)) { return; }
    var c = document.createElement("style");
    c.id = CSS_ID;
    c.textContent = ""
      + "#" + OV_ID + "{position:fixed;inset:0;z-index:9998;background:rgba(8,12,16,.86);display:flex;align-items:center;justify-content:center;padding:16px;direction:rtl}"
      + "#" + OV_ID + " .hkr-card{display:block!important;width:100%;max-width:390px;background:#121A20;border:1px solid #22303A;border-radius:18px;padding:18px 16px 16px;color:#EAF2F5;box-shadow:0 18px 50px rgba(0,0,0,.5)}"
      + "#" + OV_ID + " .hkr-card>*{display:block;width:auto}"
      /* الشريط كان بارتفاع ثابت 56px و overflow:hidden، فصف الأزرار (50px)
         كان بيتقص من تحت والنص بيتقطع. بنخلي الارتفاع تلقائي + أمان الشاشة. */
      + "body #s-read .controls{height:auto!important;min-height:52px!important;overflow:visible!important;"
      + "padding-bottom:calc(10px + env(safe-area-inset-bottom,0px))!important;bottom:0!important}"
      + "body #s-read .controls #rPlay,body #s-read .controls #rReadAloud{height:44px!important;min-height:44px!important;max-height:44px!important}"
      + "body #s-read .controls #hkPlayRow{flex-wrap:nowrap!important}"
      /* الزرار كان نصّه رمادي فاتح على تيل = تباين 1.06:1 (مش باين). نفس ألوان الزرار اللي جنبه. */
      + "body #s-read .controls #rReadAloud{background:#3FD4C0!important;color:#07201D!important;border-color:#3FD4C0!important;font-weight:800!important}"
      + "#" + OV_ID + " .hkr-top{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px}"
      + "#" + OV_ID + " .hkr-ttl{font-size:15px;font-weight:800}"
      + "#" + OV_ID + " .hkr-cnt{font-size:12px;font-weight:800;color:#9FB4BE;direction:ltr}"
      + "#" + OV_ID + " .hkr-x{background:transparent;border:0;color:#9FB4BE;font-size:20px;line-height:1;cursor:pointer;padding:4px 6px}"
      + "#" + OV_ID + " .hkr-bar{height:6px;border-radius:99px;background:#1E2A33;overflow:hidden;margin:6px 0 14px}"
      + "#" + OV_ID + " .hkr-bar i{display:block;height:100%;background:#FFC36B;width:0;transition:width .25s}"
      + "#" + OV_ID + " .hkr-sent{background:#0C1419;border:1px solid #22303A;border-radius:12px;padding:12px 13px;direction:ltr;text-align:left;font-size:17px;line-height:1.55}"
      + "#" + OV_ID + " .hkr-ar{font-size:12px;color:#9FB4BE;margin-top:6px;direction:rtl;text-align:right}"
      + "#" + OV_ID + " .hkr-row{display:flex;gap:8px;margin-top:12px}"
      + "#" + OV_ID + " .hkr-spk{flex:0 0 56px;height:56px;border-radius:50%;border:0;background:#22303A;color:#EAF2F5;font-size:22px;cursor:pointer}"
      + "#" + OV_ID + " .hkr-mic{flex:1;height:56px;border-radius:14px;border:0;background:#FFC36B;color:#241703;font-size:15px;font-weight:800;cursor:pointer}"
      + "#" + OV_ID + " .hkr-mic[disabled]{opacity:.5}"
      + "#" + OV_ID + " .hkr-fb{margin-top:12px;font-size:12.5px;line-height:1.65;min-height:20px;padding-inline:14px;text-wrap:balance}"
      + "#" + OV_ID + " .hkr-ok{color:#2FD3B0;font-weight:800}"
      + "#" + OV_ID + " .hkr-miss{color:#9FB4BE;font-size:12px;direction:rtl;text-align:right;margin-top:4px}"
      + "#" + OV_ID + " .hkr-btn{display:block;width:100%;margin-top:10px;height:46px;border:0;border-radius:12px;background:#2FD3B0;color:#06231D;font-size:15px;font-weight:800;cursor:pointer}"
      + "#" + OV_ID + " .hkr-score{text-align:center;padding:6px 0 2px}"
      + "#" + OV_ID + " .hkr-big{font-size:34px;font-weight:800;direction:ltr}"
      + "#" + OV_ID + " .hkr-sub{color:#9FB4BE;font-size:13px;margin-top:4px}"
      + ".hkr-open{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;min-height:52px;margin:0 0 10px;padding:0 16px;border-radius:14px;border:0;background:#F5A524;color:#2A1A00;font-size:15px;font-weight:800;cursor:pointer;box-shadow:0 6px 16px rgba(245,165,36,.26)}"
      + ".hkr-open:active{transform:scale(.99)}";
    c.textContent += "#hkReadOv .hkr-card *{box-sizing:border-box;overflow-wrap:anywhere;word-break:break-word;max-width:100%}";
    c.textContent += "#hkReadOv .hkr-card{overflow:visible;padding-bottom:20px}";
    document.head.appendChild(c);
  }

  var S = { st: null, list: [], i: 0, ok: 0, done: false };

  function close() {
    var ov = document.getElementById(OV_ID);
    if (ov && ov.parentNode) { ov.parentNode.removeChild(ov); }
  }
  function say(text) {
    try {
      if (typeof window.speak === "function") { window.speak(text, "en-US", 0.85); return; }
    } catch (e) {}
    try {
      if (window.speechSynthesis) {
        var u = new SpeechSynthesisUtterance(text);
        u.lang = "en-US"; u.rate = 0.85;
        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(u);
      }
    } catch (e) {}
  }

  function render() {
    var ov = document.getElementById(OV_ID);
    if (!ov) { return; }
    var card = ov.querySelector(".hkr-card");
    if (S.i >= S.list.length) { return renderEnd(card); }
    var it = S.list[S.i];
    S.done = false;

    card.innerHTML = ""
      + '<div class="hkr-top"><div class="hkr-ttl">🗣️ اقرأ بصوت عالي</div>'
      + '<div class="hkr-cnt">' + (S.i + 1) + " / " + S.list.length + "</div>"
      + '<button class="hkr-x" type="button" aria-label="قفل">✕</button></div>'
      + '<div class="hkr-bar"><i style="width:' + Math.round((S.i / S.list.length) * 100) + '%"></i></div>'
      + '<div class="hkr-sent">' + esc(it.en) + (it.ar ? '<div class="hkr-ar">' + esc(it.ar) + "</div>" : "") + "</div>"
      + '<div class="hkr-row"><button class="hkr-spk" type="button" aria-label="اسمع">🔊</button>'
      + '<button class="hkr-mic" type="button">✅ قريتها بصوت عالي</button></div>'
      + '<div class="hkr-fb"><span class="hkr-miss">اسمع الجملة، اقراها بصوت عالي، وبعدين علّم إنك قريتها. مفيش تسجيل ومفيش تقييم صوتي.</span></div>'
      + '<button class="hkr-btn" type="button" style="display:none">اللي بعده ›</button>';

    var fb = card.querySelector(".hkr-fb");
    var mark = card.querySelector(".hkr-mic");
    var next = card.querySelector(".hkr-btn");
    card.querySelector(".hkr-spk").onclick = function () { say(it.en); };
    card.querySelector(".hkr-x").onclick = close;

    mark.onclick = function () {
      if (S.done) { return; }
      S.done = true; S.ok++;
      mark.disabled = true;
      fb.innerHTML = '<span class="hkr-ok">تمام 👍</span>';
      next.style.display = "block";
      next.textContent = S.i + 1 >= S.list.length ? "شوف النتيجة ›" : "اللي بعده ›";
      track("read_self_marked");
    };
    next.onclick = function () { S.i++; render(); };
    setTimeout(function () { say(it.en); }, 260);
  }

  function renderEnd(card) {
    card.innerHTML = ""
      + '<div class="hkr-top"><div class="hkr-ttl">🗣️ اقرأ بصوت عالي</div>'
      + '<button class="hkr-x" type="button" aria-label="قفل">✕</button></div>'
      + '<div class="hkr-score"><div class="hkr-big">' + S.ok + " / " + S.list.length + "</div>"
      + '<div class="hkr-sub">جمل اتدربت عليها</div></div>'
      + '<button class="hkr-btn" type="button">جولة تانية</button>'
      + '<button class="hkr-x" type="button" style="width:100%;margin-top:10px;font-size:13px;color:#9FB4BE">اقفل</button>';
    var btns = card.querySelectorAll("button");
    btns[0].onclick = close;
    btns[1].onclick = function () { open(S.st && S.st.id); };
    btns[2].onclick = close;
    track("read_done", { ok: S.ok, total: S.list.length });
  }

  function open(storyId) {
    styles();
    var st = storyId ? storyById(storyId) : currentStory();
    if (!st) { return false; }
    var all = sentencesOf(st);
    if (!all.length) { return false; }
    var picked = shuffle(all.slice()).slice(0, Math.min(ROUND, all.length));
    S = { st: st, list: picked, i: 0, ok: 0, done: false };

    close();
    var ov = document.createElement("div");
    ov.id = OV_ID;
    ov.innerHTML = '<div class="hkr-card"></div>';
    document.body.appendChild(ov);
    ov.addEventListener("click", function (e) { if (e.target === ov) { close(); } });
    render();
    track("read_start", { story: st.id, items: S.list.length });
    return true;
  }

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
    var have = host.querySelector(".hkr-open");
    if (have) {
      /* يفضل بعد زرار الاستماع مباشرة، وفوق الطية */
      var l0 = host.querySelector(".hkl-open");
      var want = l0 ? l0.nextElementSibling : host.firstElementChild;
      if (want !== have) { host.insertBefore(have, l0 ? l0.nextSibling : host.firstElementChild); }
      return;
    }
    var st = currentStory();
    if (!st || !storyRead(st) || !sentencesOf(st).length) { return; }
    var b = document.createElement("button");
    b.type = "button";
    b.className = "hkr-open";
    b.textContent = "🗣️ اقرا بصوت عالي — 3 جمل";
    b.onclick = function () { open(st.id); };
    /* فوق الطية، وبعد «استماع وتهجئة» مباشرة: الكلمات الأول وبعدها القراية */
    var listen = host.querySelector(".hkl-open");
    if (listen && listen.nextSibling) { host.insertBefore(b, listen.nextSibling); }
    else if (listen) { host.appendChild(b); }
    else { host.insertBefore(b, host.firstChild); }
  }
  /* ستايل زرار المقدمة من أول التحميل — كان بيتحقن جوه open() بس */
  try { styles(); } catch (e) {}
  try {
    var mo = new MutationObserver(function () { addIntroButton(); });
    mo.observe(document.documentElement, { childList: true, subtree: true });
  } catch (e) {}
  setInterval(addIntroButton, 1200);

  /* مدخل تاني: المقدمة بتتخطى لما القصة تفتح من المكتبة أو من المسار،
     فالتمرين كان موجود ومفيش طريق ليه. زرار 🗣 في شريط القارئ جنب «▶ اتكلم». */
  function addReaderButton() {
    var play = document.getElementById("rPlay");
    if (!play || !play.parentNode) { return; }
    /* صف واحد ظاهر: «▶ اتكلم» + «🗣 اقرا بصوت عالي» جنب بعض — قبل كده
       الزرار كان بينزل سطر تحت وبيطلع برّه الشاشة (y=853 على 844). */
    var row = document.getElementById("hkPlayRow");
    if (!row) {
      row = document.createElement("div");
      row.id = "hkPlayRow";
      /* مسافة سفلية: الزرار كان آخره عند 839 من 844، وشريط تنقّل الموبايل بيغطيه */
      row.style.cssText = "display:flex;gap:8px;align-items:stretch;flex:1 1 auto;min-width:0";
      play.parentNode.insertBefore(row, play);
      row.appendChild(play);
      play.style.flex = "1 1 auto";
      play.style.minWidth = "0";
    }
    var b = document.getElementById("rReadAloud");
    if (!b) {
      b = document.createElement("button");
      b.type = "button";
      b.id = "rReadAloud";
      b.className = "play";
      b.textContent = "🗣 اقرا بصوت عالي";
      b.style.cssText = "flex:0 0 auto;white-space:nowrap";
      row.appendChild(b);
    } else if (b.parentNode !== row) {
      row.appendChild(b);
    }
    var cur = (window.R && R.story && R.story.id) || "";
    if (cur && b.getAttribute("data-sid") !== cur) {
      b.setAttribute("data-sid", cur);
      b.onclick = function () { open(cur); };
    }
    b.style.display = cur ? "" : "none";
  }
  setInterval(addReaderButton, 900);
  try {
    var mo2 = new MutationObserver(function () { addReaderButton(); });
    mo2.observe(document.documentElement, { childList: true, subtree: true });
  } catch (e) {}

  /* supported() بترجع false دايماً: مفيش تعرّف على الكلام في التطبيق خلاص */
  window.HKRead = { v: 3, open: open, close: close, supported: function () { return false; } };
})();
