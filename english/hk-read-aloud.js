/* ============================================================
   حكايات · hk-read-aloud.js · v2
   فرق 3 مع دولينجو: «القراءة بصوت عالي».
   بيطلع جملة من القصة، بينطقها، والطالب يقراها في المايك —
   والمتصفح يرجع النص المسموع، وبنقارنه بكلمات الجملة (نسبة التطابق).

   لو المتصفح مش بيدعم التعرّف على الكلام (Safari/iOS أو مفيش صلاحية
   مايك): بنقولها بصراحة ونحوّل المسار لـ«اسمع واقرا، وبعدين علّم إنك
   قريتها» — من غير أي ادّعاء إن فيه تقييم صوتي.

   مستقل: أوفرلاي بتاعه. بيحط زرار في مقدمة أي قصة.
   ============================================================ */
(function () {
  "use strict";
  if (window.HKRead && window.HKRead.v >= 2) { return; }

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
  function SR() {
    return window.SpeechRecognition || window.webkitSpeechRecognition || null;
  }

  /* جمل قصيرة نسبياً: أسهل في القراءة وأدق في التقييم */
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
      + "#" + OV_ID + " .hkr-mid{color:#FFC36B;font-weight:800}"
      + "#" + OV_ID + " .hkr-no{color:#FF8A7A;font-weight:800}"
      + "#" + OV_ID + " .hkr-miss{color:#9FB4BE;font-size:12px;direction:ltr;text-align:left;margin-top:4px}"
      + "#" + OV_ID + " .hkr-btn{display:block;width:100%;margin-top:10px;height:46px;border:0;border-radius:12px;background:#2FD3B0;color:#06231D;font-size:15px;font-weight:800;cursor:pointer}"
      + "#" + OV_ID + " .hkr-score{text-align:center;padding:6px 0 2px}"
      + "#" + OV_ID + " .hkr-big{font-size:34px;font-weight:800;direction:ltr}"
      + "#" + OV_ID + " .hkr-sub{color:#9FB4BE;font-size:13px;margin-top:4px}"
      + ".hkr-open{display:block;width:100%;margin:10px 0 0;height:44px;border-radius:12px;border:1px dashed #FFC36B;background:transparent;color:#FFC36B;font-size:14px;font-weight:800;cursor:pointer}";
        c.textContent += "#hkReadOv .hkr-card *{box-sizing:border-box;overflow-wrap:anywhere;word-break:break-word;max-width:100%}";
    c.textContent += "#hkReadOv .hkr-card{overflow:visible;padding-bottom:20px}";
    document.head.appendChild(c);
  }

  var S = { st: null, list: [], i: 0, ok: 0, done: false, rec: null, supported: true };

  function close() {
    try { if (S.rec) { S.rec.abort(); } } catch (e) {}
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
      + '<button class="hkr-mic" type="button">🎤 اقراها في المايك</button></div>'
      + '<div class="hkr-fb"></div>'
      + '<button class="hkr-btn" type="button" style="display:none">اللي بعده ›</button>';

    var fb = card.querySelector(".hkr-fb");
    var mic = card.querySelector(".hkr-mic");
    var next = card.querySelector(".hkr-btn");
    card.querySelector(".hkr-spk").onclick = function () { say(it.en); };
    card.querySelector(".hkr-x").onclick = close;

    if (!S.supported) {
      mic.textContent = "✅ قريتها بصوت عالي";
      fb.innerHTML = '<span class="hkr-miss">المتصفح ده مش بيدعم التعرّف على الكلام — اسمع الجملة، اقراها بصوت عالي، وبعدين علّم إنك قريتها.</span>';
      mic.onclick = function () {
        if (S.done) { return; }
        S.done = true; S.ok++;
        fb.innerHTML = '<span class="hkr-ok">تمام 👍</span>';
        next.style.display = "block";
        next.textContent = S.i + 1 >= S.list.length ? "شوف النتيجة ›" : "اللي بعده ›";
        track("read_self_marked");
      };
      next.onclick = function () { S.i++; render(); };
      setTimeout(function () { say(it.en); }, 260);
      return;
    }

    mic.onclick = function () {
      if (S.done) { return; }
      var Rec = SR();
      if (!Rec) { return; }
      mic.disabled = true;
      mic.textContent = "🎙️ بسمعك…";
      fb.innerHTML = "";
      var rec;
      try {
        rec = new Rec();
      } catch (e) {
        mic.disabled = false; mic.textContent = "🎤 اقراها في المايك";
        fb.innerHTML = '<span class="hkr-miss">مش قادر أفتح المايك — اتأكد من صلاحية المايك في المتصفح.</span>';
        return;
      }
      S.rec = rec;
      rec.lang = "en-US";
      rec.interimResults = false;
      rec.maxAlternatives = 1;
      var finished = false;
      var guard = null;
      function finish(txt, err) {
        if (finished) { return; }
        finished = true;
        if (guard) { clearTimeout(guard); guard = null; }
        mic.disabled = false;
        mic.textContent = "🎤 جرّب تاني";
        if (err || !txt) {
          var why = err === "timeout" ? "المايك ماردّش." : err === "not-allowed" ? "المايك مش مسموح." : "مسمعتش حاجة.";
          fb.innerHTML = '<span class="hkr-no">' + why + '</span> <span class="hkr-miss">اتأكد إنه شغال ومسموح، وجرب تاني.</span>';
          track("read_error", { err: String(err || "no-speech") });
          return;
        }
        var target = normWords(it.en), got = normWords(txt), hit = 0, missed = [];
        target.forEach(function (w) {
          if (got.indexOf(w) >= 0) { hit++; } else { missed.push(w); }
        });
        var pct = Math.round((hit / target.length) * 100);
        S.done = true;
        var cls = pct >= 80 ? "hkr-ok" : pct >= 50 ? "hkr-mid" : "hkr-no";
        var label = pct >= 80 ? "واضح 👏" : pct >= 50 ? "قريب — جرّب تاني" : "مش واضح";
        if (pct >= 80) { S.ok++; }
        fb.innerHTML = '<span class="' + cls + '">' + label + " · " + pct + "%</span>"
          + (missed.length ? '<div class="hkr-miss">كلمات مسمعتهاش: ' + esc(missed.join(" · ")) + "</div>" : "")
          + '<div class="hkr-miss">سمعت: ' + esc(txt) + "</div>";
        next.style.display = "block";
        next.textContent = S.i + 1 >= S.list.length ? "شوف النتيجة ›" : "اللي بعده ›";
        track("read_try", { pct: pct });
      }
      rec.onresult = function (e) {
        var txt = "";
        try { txt = e.results[0][0].transcript || ""; } catch (x) {}
        finish(txt, null);
      };
      rec.onerror = function (e) { finish(null, (e && e.error) || "error"); };
      rec.onend = function () { if (!finished) { finish(null, "no-speech"); } };
      try { rec.start(); } catch (e) { finish(null, "start-failed"); }
      /* شبكة أمان: لو المتصفح سكت (مفيش مايك/صلاحية معلّقة) الزرار ميفضلش
         عالق على «بسمعك…» للأبد — بنقفل المحاولة ونقول السبب. */
      guard = setTimeout(function () {
        try { if (rec) { rec.stop(); } } catch (e) {}
        finish(null, "timeout");
      }, 8000);
    };
    next.onclick = function () { S.i++; render(); };
    setTimeout(function () { say(it.en); }, 260);
  }

  function renderEnd(card) {
    var pct = Math.round((S.ok / S.list.length) * 100);
    card.innerHTML = ""
      + '<div class="hkr-top"><div class="hkr-ttl">🗣️ اقرأ بصوت عالي</div>'
      + '<button class="hkr-x" type="button" aria-label="قفل">✕</button></div>'
      + '<div class="hkr-score"><div class="hkr-big">' + S.ok + " / " + S.list.length + "</div>"
      + '<div class="hkr-sub">' + (S.supported ? pct + "% جمل واضحة" : "جمل اتدربت عليها") + "</div></div>"
      + '<button class="hkr-btn" type="button">جولة تانية</button>'
      + '<button class="hkr-x" type="button" style="width:100%;margin-top:10px;font-size:13px;color:#9FB4BE">اقفل</button>';
    var btns = card.querySelectorAll("button");
    btns[0].onclick = close;
    btns[1].onclick = function () { open(S.st && S.st.id); };
    btns[2].onclick = close;
    track("read_done", { ok: S.ok, total: S.list.length, supported: S.supported });
  }

  function open(storyId) {
    styles();
    var st = storyId ? storyById(storyId) : currentStory();
    if (!st) { return false; }
    var all = sentencesOf(st);
    if (!all.length) { return false; }
    var picked = shuffle(all.slice()).slice(0, Math.min(ROUND, all.length));
    S = { st: st, list: picked, i: 0, ok: 0, done: false, rec: null, supported: !!SR() };

    close();
    var ov = document.createElement("div");
    ov.id = OV_ID;
    ov.innerHTML = '<div class="hkr-card"></div>';
    document.body.appendChild(ov);
    ov.addEventListener("click", function (e) { if (e.target === ov) { close(); } });
    render();
    track("read_start", { story: st.id, items: S.list.length, supported: S.supported });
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
    if (!host || host.querySelector(".hkr-open")) { return; }
    var st = currentStory();
    if (!st || !storyRead(st) || !sentencesOf(st).length) { return; }
    var b = document.createElement("button");
    b.type = "button";
    b.className = "hkr-open";
    b.textContent = "🗣️ اقرأ بصوت عالي — 3 جمل";
    b.onclick = function () { open(st.id); };
    host.appendChild(b);
  }
  try {
    var mo = new MutationObserver(function () { addIntroButton(); });
    mo.observe(document.documentElement, { childList: true, subtree: true });
  } catch (e) {}
  setInterval(addIntroButton, 1200);

  window.HKRead = { v: 2, open: open, close: close, supported: function () { return !!SR(); } };
})();
