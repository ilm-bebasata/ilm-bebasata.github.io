/* ============================================================
   حكايات · hk-dialogue-fill.js · v7
   فرق 2 مع دولينجو: «إكمال الحوار».
   بيعرض سطر من الحوار ناقص + السطر اللي قبله كسياق، والطالب يختار
   السطر الصح من 3 اختيارات (الصح + 2 من حوارات تانية بنفس المستوى).
   بعد كل إجابة: السطر الصح + ترجمته العربية.

   مستقل: أوفرلاي بتاعه، ومش بيلمس أي شاشة موجودة غير إنه بيحط زرار
   «أكمل الحوار» في مقدمة الحوارات بس (kind === "dialogue").
   ============================================================ */
(function () {
  "use strict";
  if (window.HKDlgFill && window.HKDlgFill.v >= 7) { return; }

  var ROUND = 5;
  var CSS_ID = "hkDlgCSS";
  var OV_ID = "hkDlgOv";

  function track(name, props) {
    try { if (typeof window.hkTrack === "function") { window.hkTrack(name, props || {}); } } catch (e) {}
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c];
    });
  }
  function shuffle(a) {
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function allStories() { return window.STORIES || []; }
  function storyById(id) {
    var S = allStories();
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
  function isDialogue(st) { return !!(st && st.kind === "dialogue"); }
  function words(s) { return (String(s || "").match(/[A-Za-z']+/g) || []).length; }
  function norm(s) { return String(s || "").toLowerCase().replace(/[^a-z0-9' ]/g, " ").replace(/\s+/g, " ").trim(); }

  /* كل سطور الحوارات — للسياق وللاختيارات الغلط */
  function linePool(level) {
    var pool = [], sameLevel = [];
    allStories().forEach(function (st) {
      if (!isDialogue(st)) { return; }
      var to = (st.level === level) ? sameLevel : pool;
      (st.chapters || []).forEach(function (c) {
        (c.sentences || []).forEach(function (x) {
          var en = String(x.en || "").trim();
          if (en && words(en) >= 4) { to.push({ en: en, ar: x.ar || "", sp: x.sp || "", story: st.id }); }
        });
      });
    });
    /* الاختيارات الغلط من نفس المستوى الأول (نفس الأسلوب) — وإلا من كل الحوارات */
    return sameLevel.length >= 8 ? sameLevel : pool.concat(sameLevel);
  }

  /* أسئلة الجولة من الحوار الحالي: سطر + اللي قبله */
  function buildItems(st) {
    var items = [];
    var last = null;                       /* السطر اللي قبله — بيمتد بين الفصول */
    (st.chapters || []).forEach(function (c) {
      var ss = c.sentences || [];
      for (var i = 0; i < ss.length; i++) {
        var x = ss[i];
        var en = String(x.en || "").trim();
        if (!en) { continue; }
        /* سؤال من غير سطر سياق = سؤال مش له معنى — مش بنسأله */
        if (last && words(en) >= 4) {
          if (/\bmilk\b/i.test(en) && /\bsugar\b/i.test(en)) { last = x; continue; }   /* الدور المقلوب (لبن/سكر) مستبعد */
          items.push({
            en: en, ar: x.ar || "", sp: x.sp || "", story: st.id,
            prevEn: String(last.en || "").trim(),
            prevAr: last.ar || "",
            prevSp: last.sp || ""
          });
        }
        last = x;
      }
    });
    return items;
  }

  function styles() {
    if (document.getElementById(CSS_ID)) { return; }
    var c = document.createElement("style");
    c.id = CSS_ID;
    c.textContent = ""
      + "#" + OV_ID + "{position:fixed;inset:0;z-index:9998;background:rgba(8,12,16,.86);display:flex;align-items:center;justify-content:center;padding:16px;direction:rtl}"
      + "#" + OV_ID + " .hkd-card{display:block!important;flex-direction:column;width:100%;max-width:390px;background:#121A20;border:1px solid #22303A;border-radius:18px;padding:18px 16px 16px;color:#EAF2F5;box-shadow:0 18px 50px rgba(0,0,0,.5)}"
      + "#" + OV_ID + " .hkd-card>*{display:block;width:auto}"
      + "#" + OV_ID + " .hkd-top{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px}"
      + "#" + OV_ID + " .hkd-ttl{font-size:15px;font-weight:800}"
      + "#" + OV_ID + " .hkd-cnt{font-size:12px;font-weight:800;color:#9FB4BE;direction:ltr}"
      + "#" + OV_ID + " .hkd-x{background:transparent;border:0;color:#9FB4BE;font-size:20px;line-height:1;cursor:pointer;padding:4px 6px}"
      + "#" + OV_ID + " .hkd-bar{height:6px;border-radius:99px;background:#1E2A33;overflow:hidden;margin:6px 0 14px}"
      + "#" + OV_ID + " .hkd-bar i{display:block;height:100%;background:#7CB8FF;width:0;transition:width .25s}"
      + "#" + OV_ID + " .hkd-ctx{background:#0C1419;border:1px solid #22303A;border-radius:12px;padding:10px 12px;margin-bottom:10px}"
      + "#" + OV_ID + " .hkd-sp{font-size:11px;font-weight:800;color:#7CB8FF;margin-bottom:3px;direction:ltr;text-align:left}"
      + "#" + OV_ID + " .hkd-en{direction:ltr;text-align:left;font-size:14px;line-height:1.5}"
      + "#" + OV_ID + " .hkd-ar{font-size:12px;color:#9FB4BE;margin-top:3px}"
      + "#" + OV_ID + " .hkd-q{font-size:13px;color:#9FB4BE;margin:2px 0 10px}"
      + "#" + OV_ID + " .hkd-opt{display:block;width:100%;text-align:left;direction:ltr;background:#0F181E;border:1px solid #2A3A45;border-radius:12px;padding:12px 13px;color:#EAF2F5;font-size:14px;line-height:1.45;margin-bottom:8px;cursor:pointer}"
      + "#" + OV_ID + " .hkd-opt:active{transform:translateY(1px)}"
      + "#" + OV_ID + " .hkd-opt.ok{border-color:#2FD3B0;background:#0E2A25}"
      + "#" + OV_ID + " .hkd-opt.bad{border-color:#FF8A7A;background:#2A1512}"
      + "#" + OV_ID + " .hkd-opt[disabled]{cursor:default;opacity:.9}"
      + "#" + OV_ID + " .hkd-fb{margin-top:8px;font-size:12.5px;line-height:1.65;min-height:20px;padding-inline:14px;text-wrap:balance}"
      + "#" + OV_ID + " .hkd-ok{color:#2FD3B0;font-weight:800}"
      + "#" + OV_ID + " .hkd-no{color:#FF8A7A;font-weight:800}"
      + "#" + OV_ID + " .hkd-btn{display:block;width:100%;margin-top:10px;height:46px;border:0;border-radius:12px;background:#7CB8FF;color:#07131F;font-size:15px;font-weight:800;cursor:pointer}"
      + "#" + OV_ID + " .hkd-score{text-align:center;padding:6px 0 2px}"
      + "#" + OV_ID + " .hkd-big{font-size:34px;font-weight:800;direction:ltr}"
      + "#" + OV_ID + " .hkd-sub{color:#9FB4BE;font-size:13px;margin-top:4px}"
      + ".hkd-open{display:block;width:100%;margin:10px 0 0;height:44px;border-radius:12px;border:1px dashed #7CB8FF;background:transparent;color:#7CB8FF;font-size:14px;font-weight:800;cursor:pointer}";
        c.textContent += "#hkDlgOv .hkd-card *{box-sizing:border-box;overflow-wrap:anywhere;word-break:break-word;max-width:100%}";
    c.textContent += "#hkDlgOv .hkd-card{overflow:visible;padding-bottom:20px}";
    document.head.appendChild(c);
  }

  var S = { st: null, items: [], i: 0, ok: 0, answered: false, pool: [] };

  function close() {
    S = { st: null, items: [], i: 0, ok: 0, answered: false, pool: [] };
    var ov = document.getElementById(OV_ID);
    if (ov && ov.parentNode) { ov.parentNode.removeChild(ov); }
  }

  function render() {
    var ov = document.getElementById(OV_ID);
    if (!ov) { return; }
    var card = ov.querySelector(".hkd-card");
    if (S.i >= S.items.length) { return renderEnd(card); }
    var it = S.items[S.i];
    S.answered = false;

    /* 3 اختيارات: الصح + 2 من حوارات تانية.
       شروط الخيار الغلط: مش من نفس الحوار (سطر تاني من نفس الحوار ممكن يكون
       إجابة صح كمان)، ومش قريب من الإجابة في الكلمات (عشان الاختيار يبان غلط
       بجد)، ومش مكرر. */
    var opts = [it.en];
    var seen = {};
    seen[norm(it.en)] = 1;
    var ansWords = norm(it.en).split(" ").filter(function (w) { return w.length > 2; });
    var ctxWords = norm(it.prevEn || "").split(" ").filter(function (w) { return w.length > 2; });
    function closeEnough(a, b) {
      var hit = 0;
      a.forEach(function (w) { if (b.indexOf(w) >= 0) { hit++; } });
      return hit >= 2;                     /* كلمتين مشتركتين = خيار مضلّل */
    }
    var guard = 0;
    while (opts.length < 3 && guard++ < 400) {
      var cand = S.pool[Math.floor(Math.random() * S.pool.length)];
      if (!cand || !cand.en) { continue; }
      if (cand.story === it.story) { continue; }          /* نفس الحوار */
      var k = norm(cand.en);
      if (seen[k]) { continue; }
      if (words(cand.en) > words(it.en) + 6) { continue; }
      var cw = k.split(" ").filter(function (w) { return w.length > 2; });
      if (closeEnough(cw, ansWords) || closeEnough(cw, ctxWords)) { continue; }
      seen[k] = 1;
      opts.push(cand.en);
    }
    if (opts.length < 3) {                                   /* وسّع الشرط بدل ما نعدّي السؤال */
      guard = 0;
      while (opts.length < 3 && guard++ < 400) {
        var c2 = S.pool[Math.floor(Math.random() * S.pool.length)];
        if (!c2 || !c2.en) { continue; }
        if (c2.story === it.story) { continue; }
        var k2 = norm(c2.en);
        if (seen[k2]) { continue; }
        if (words(c2.en) > words(it.en) + 6) { continue; }
        seen[k2] = 1;
        opts.push(c2.en);
      }
    }
    if (opts.length < 3) { S.i++; return render(); }
    opts = shuffle(opts.slice());

    var html = ""
      + '<div class="hkd-top"><div class="hkd-ttl">💬 أكمل الحوار</div>'
      + '<div class="hkd-cnt">' + (S.i + 1) + " / " + S.items.length + "</div>"
      + '<button class="hkd-x" type="button" aria-label="قفل">✕</button></div>'
      + '<div class="hkd-bar"><i style="width:' + Math.round((S.i / S.items.length) * 100) + '%"></i></div>';
    if (it.prevEn) {
      html += '<div class="hkd-ctx">' + (it.prevSp ? '<div class="hkd-sp">' + esc(it.prevSp) + "</div>" : "")
        + '<div class="hkd-en">' + esc(it.prevEn) + "</div>"
        + (it.prevAr ? '<div class="hkd-ar">' + esc(it.prevAr) + "</div>" : "") + "</div>";
    }
    html += '<div class="hkd-q">' + (it.sp ? "إيه السطر اللي بعده من " + esc(it.sp) + " في الحوار ده؟" : "إيه السطر اللي بعده في الحوار ده؟") + "</div>";
    opts.forEach(function (o, k) {
      html += '<button class="hkd-opt" type="button" data-o="' + k + '">' + esc(o) + "</button>";
    });
    html += '<div class="hkd-fb"></div><button class="hkd-btn" type="button" style="display:none">اللي بعده ›</button>';
    card.innerHTML = html;

    var fb = card.querySelector(".hkd-fb");
    var next = card.querySelector(".hkd-btn");
    card.querySelectorAll(".hkd-opt").forEach(function (b) {
      b.onclick = function () {
        if (S.answered) { return; }
        S.answered = true;
        var pick = b.textContent;
        var ok = pick === it.en;
        if (ok) { S.ok++; }
        card.querySelectorAll(".hkd-opt").forEach(function (x) {
          x.disabled = true;
          if (x.textContent === it.en) { x.classList.add("ok"); }
        });
        if (!ok) { b.classList.add("bad"); }
        fb.innerHTML = (ok ? '<span class="hkd-ok">✔ صح</span>' : '<span class="hkd-no">✘ الصح:</span> <bdi dir="ltr">' + esc(it.en) + "</bdi>")
          + (it.ar ? '<div class="hkd-ar">' + esc(it.ar) + "</div>" : "");
        next.style.display = "block";
        next.textContent = S.i + 1 >= S.items.length ? "شوف النتيجة ›" : "اللي بعده ›";
        try { if (typeof window.speak === "function") { window.speak(it.en, "en-US", 0.85); } } catch (e) {}
        track("dlg_answer", { ok: ok });
      };
    });
    next.onclick = function () { S.i++; render(); };
    card.querySelector(".hkd-x").onclick = close;
  }

  function renderEnd(card) {
    var pct = Math.round((S.ok / S.items.length) * 100);
    card.innerHTML = ""
      + '<div class="hkd-top"><div class="hkd-ttl">💬 أكمل الحوار</div>'
      + '<button class="hkd-x" type="button" aria-label="قفل">✕</button></div>'
      + '<div class="hkd-score"><div class="hkd-big">' + S.ok + " / " + S.items.length + "</div>"
      + '<div class="hkd-sub">' + pct + "% إجابات صح</div></div>"
      + '<button class="hkd-btn" type="button">جولة تانية</button>'
      + '<button class="hkd-x" type="button" style="width:100%;margin-top:10px;font-size:13px;color:#9FB4BE">اقفل</button>';
    var btns = card.querySelectorAll("button");
    btns[0].onclick = close;
    btns[1].onclick = function () { open(S.st && S.st.id); };
    btns[2].onclick = close;
    track("dlg_done", { ok: S.ok, total: S.items.length });
  }

  function open(storyId) {
    styles();
    var st = storyId ? storyById(storyId) : currentStory();
    if (!isDialogue(st)) { return false; }
    var all = buildItems(st);
    if (all.length < 3) { return false; }
    var picked = shuffle(all.slice()).slice(0, Math.min(ROUND, all.length));
    S = { st: st, items: picked, i: 0, ok: 0, answered: false, pool: linePool(st.level) };

    close();
    var ov = document.createElement("div");
    ov.id = OV_ID;
    ov.innerHTML = '<div class="hkd-card"></div>';
    document.body.appendChild(ov);
    ov.addEventListener("click", function (e) { if (e.target === ov) { close(); } });
    render();
    track("dlg_start", { story: st.id, items: S.items.length });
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
    if (!host || host.querySelector(".hkd-open")) { return; }
    var st = currentStory();
    if (!isDialogue(st) || !storyRead(st)) { return; }
    if (!buildItems(st).length) { return; }
    var b = document.createElement("button");
    b.type = "button";
    b.className = "hkd-open";
    b.textContent = "💬 أكمل الحوار — 5 فراغات";
    b.onclick = function () { open(st.id); };
    host.appendChild(b);
  }

  /* مدخل تاني: جوه القارئ نفسه. المستخدم اللي بيفتح الحوار من المكتبة/المحادثات
     بيروح على القارئ على طول ومش بيشوف مقدمة الدرس — فالزرار لازم يكون هنا كمان. */
  function readerStory() {
    try { if (window.R && R.story) { return R.story; } } catch (e) {}
    try { if (window.LES && LES.story) { return LES.story; } } catch (e) {}
    return null;
  }
  function addReaderButton() {
    var row = document.querySelector("#s-read .controls");
    if (!row || row.querySelector(".hkd-rd")) { return; }
    var st = readerStory();
    if (!isDialogue(st) || !buildItems(st).length) { return; }
    var b = document.createElement("button");
    b.type = "button";
    b.className = "ctl hkd-rd";
    b.textContent = "💬 أكمل الحوار";
    b.setAttribute("aria-label", "أكمل الحوار");
    /* بنقرا القصة وقت الضغط — مش وقت تركيب الزرار. الزرار بيفضل في الشريط
       لما المستخدم يغيّر القصة، ولو قفلنا على القصة القديمة بيطلع حوار غلط. */
    b.onclick = function () {
      var now = readerStory();
      if (!isDialogue(now)) { return; }
      open(now.id);
    };
    row.insertBefore(b, row.firstChild);
  }

  /* لو المستخدم غيّر القصة والتمرين لسه مفتوح: نقفله. مفيش تمرين لحوار مش مفتوح. */
  function isolate() {
    var ov = document.getElementById(OV_ID);
    if (!ov) { return; }
    var now = readerStory();
    if (!now) { return; }                    /* القارئ مش مفتوح: مش بنقفل */
    if (!S.st || now.id !== S.st.id) { close(); }
  }
  function tick() {
    try { addIntroButton(); } catch (e) {}
    try { addReaderButton(); } catch (e) {}
    try { isolate(); } catch (e) {}
  }
  try {
    var mo = new MutationObserver(function () { tick(); });
    mo.observe(document.documentElement, { childList: true, subtree: true });
  } catch (e) {}
  setInterval(tick, 1200);

  window.HKDlgFill = { v: 7, open: open, close: close, items: buildItems };
})();
