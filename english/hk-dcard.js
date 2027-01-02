/* ============================================================================
   حكايات · كارت الدرس اليومي (hk-dcard.js) v1
   ----------------------------------------------------------------------------
   الكارت بيتبني من قاعدة الدرس نفسها (lesson.grammar) والجُمل من نص القصة:
     ١) اسمع وكرر — ٥ جُمل من الدرس (بصوت الأب)
     ٢) القالب — جُمل الدرس بنفس القاعدة والفعل متشال (٣ اختيارات)
     ٣) اتكلم — القالب + ٣ أسئلة، والتصحيح في مدرب الكلام
   شاشة واحدة، مفيش تاب جديد. الحالة في localStorage بمفتاح hk_dcard_v1.
   ES5 · بدون مكتبات · بدون شبكة · بيشتغل جوّه أي هيكل (React أو غيره)
   لأن كل اللي بيعمله إنه بيرسم في عنصر واحد وبيقرأ من window.HK_DCARDS.
   ========================================================================== */
(function () {
  "use strict";
  if (window.HKDCARD && window.HKDCARD.v) { return; }

  var V = 1;
  var K = "hk_dcard_v1";
  var D = { id: null, step: 1, item: 0, answered: false, picks: [], build: [] };

  function el(id) { return document.getElementById(id); }
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function today() { var d = new Date(); return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
  function cards() { return window.HK_DCARDS || {}; }
  function cardOf(id) { var c = cards(); return (id && c[id]) ? c[id] : null; }

  function load() { try { return JSON.parse(localStorage.getItem(K) || "{}") || {}; } catch (e) { return {}; } }
  function save(o) { try { localStorage.setItem(K, JSON.stringify(o)); } catch (e) { } }
  function en() { try { return String(localStorage.getItem("hk_lang_v1") || "").toLowerCase() === "en"; } catch (e) { return false; } }
  function T(ar, e) { return en() ? e : ar; }

  function level() {
    try { if (typeof window.currentLevel === "function") { var l = window.currentLevel(); if (l) { return l; } } } catch (e) { }
    try { return localStorage.getItem("hk_level_v1") || "A1"; } catch (e) { return "A1"; }
  }

  /* الدرس اللي هو فيه دلوقتي: أول قصة في مستواه لسه مخلصهاش */
  function currentLessonId() {
    var arr = [];
    try { arr = (typeof window.STORIES !== "undefined" && window.STORIES) ? window.STORIES : []; } catch (e) { arr = []; }
    var lv = level(), c = cards(), i, st, step;
    var inLevel = arr.filter(function (s) { return s && s.id && s.level === lv && c[s.id]; });
    if (!inLevel.length) {
      /* مفيش كارت في مستواه → أي قصة في المستوى، وبعدها أي كارت */
      inLevel = arr.filter(function (s) { return s && s.id && s.level === lv; });
    }
    for (i = 0; i < inLevel.length; i++) {
      st = inLevel[i];
      try { step = (typeof window.hkStepOf === "function") ? window.hkStepOf(st.id) : 0; } catch (e) { step = 0; }
      if (step < 4) { return st.id; }
    }
    for (i = 0; i < inLevel.length; i++) { if (c[inLevel[i].id]) { return inLevel[i].id; } }
    var keys = Object.keys(c);
    return keys.length ? keys[0] : null;
  }

  function todayCard() {
    var st = load();
    if (st.date === today() && st.id && cardOf(st.id)) { return st; }
    var id = currentLessonId();
    st = { date: today(), id: id, s1: { ticks: [] }, s2: { done: 0, wrong: [] }, s3: { done: false, base: -1 } };
    save(st);
    return st;
  }

  function doneAll(st) {
    var c = cardOf(st.id); if (!c) { return false; }
    return (st.s1 && st.s1.ticks && st.s1.ticks.length >= Math.min(3, c.listen.length)) &&
      (st.s2 && st.s2.done >= c.drill.length) && (st.s3 && st.s3.done);
  }

  /* ---------- CSS ---------- */
  function css() {
    if (el("hkdcCSS")) { return; }
    var s = document.createElement("style");
    s.id = "hkdcCSS";
    s.textContent = [
      "#s-dcard{position:relative;z-index:2;background:#0E1B20;min-height:100dvh}",
      "#s-dcard .dc-wrap{padding:0 16px 120px;position:relative;z-index:2}",
      /* خلفية كلمات الأب (hkWbg) ز-index:0 وبتترسم فوق أي عنصر مش متحدد موضعه —
         فالكارت لازم يبقى فوقها بخلفية صلبة عشان مفيش كلمة تبان من وراه */
      ".dc-card,.dc-home{position:relative;z-index:3;background-color:#17292F;background-image:none;isolation:isolate}",
      ".dc-home{background-image:linear-gradient(135deg,#123037,#17292F)}",
      ".dc-card{background:#17292F;border:1px solid #223C45;border-radius:18px;padding:14px;margin:0 0 12px}",
      ".dc-rule{font:800 17px/1.5 inherit;color:#EAF2F5}",
      ".dc-ruleAr{font:400 14px/1.8 inherit;color:#A9BDC4;margin-top:6px}",
      ".dc-pat{background:#0E1B20;border:1px dashed #3FD4C0;border-radius:14px;padding:12px;margin-top:10px;direction:ltr;text-align:left;font:700 16px/1.5 inherit;color:#3FD4C0}",
      ".dc-form{font:400 13px/1.7 inherit;color:#A9BDC4;margin-top:8px}",
      ".dc-steps{display:flex;gap:6px;margin:0 0 12px}",
      ".dc-step{flex:1;height:6px;border-radius:99px;background:#223C45}",
      ".dc-step.on{background:#3FD4C0}",
      ".dc-step.done{background:#58CC02}",
      ".dc-h{font:800 15px/1.4 inherit;color:#EAF2F5;margin:0 0 4px}",
      ".dc-s{font:400 12px/1.6 inherit;color:#8FA6AD;margin:0 0 10px}",
      ".dc-row{display:flex;align-items:flex-start;gap:8px;padding:10px 0;border-bottom:1px solid #1E353D}",
      ".dc-row:last-child{border-bottom:0}",
      ".dc-en{flex:1;min-width:0;font:600 15px/1.5 inherit;color:#EAF2F5;direction:ltr;text-align:left}",
      ".dc-ar{font:400 13px/1.7 inherit;color:#A9BDC4;margin-top:4px}",
      ".dc-btn{border:1px solid #223C45;background:#1B3138;color:#EAF2F5;border-radius:12px;padding:9px 12px;font:700 14px/1 inherit;cursor:pointer}",
      ".dc-btn.pri{background:#3FD4C0;border-color:#3FD4C0;color:#07201D}",
      ".dc-btn.ok{background:#58CC02;border-color:#58CC02;color:#0B2100}",
      ".dc-btn.no{background:#FF4B4B;border-color:#FF4B4B;color:#2B0000}",
      ".dc-btn:disabled{opacity:.5}",
      ".dc-opts{display:flex;flex-direction:column;gap:8px;margin-top:12px}",
      ".dc-opt{text-align:left;direction:ltr;padding:12px;border-radius:12px;border:1px solid #223C45;background:#1B3138;color:#EAF2F5;font:600 15px/1.3 inherit;cursor:pointer}",
      ".dc-q{direction:ltr;text-align:left;font:700 17px/1.6 inherit;color:#EAF2F5;overflow-wrap:anywhere}",
      /* زرار «تدريب» العايم بيغطي نص الكارت على ٣٦٠ — بيتشال وهو جوه الكارت */
      "body:has(#s-dcard.on) #hkpFab{display:none!important}",
      ".dc-q u{color:#3FD4C0;text-decoration:none;border-bottom:2px solid #3FD4C0;padding:0 10px}",
      ".dc-fb{margin-top:10px;font:600 13px/1.7 inherit;border-radius:12px;padding:10px}",
      ".dc-fb.ok{background:#12351A;color:#9CE86B}",
      ".dc-fb.no{background:#3A1414;color:#FFB4A2}",
      ".dc-chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px;direction:ltr}",
      ".dc-chip{border:1px solid #223C45;background:#1B3138;color:#EAF2F5;border-radius:10px;padding:8px 10px;font:600 14px/1 inherit;cursor:pointer}",
      ".dc-chip.used{opacity:.25}",
      ".dc-line{min-height:44px;border-bottom:1px dashed #223C45;direction:ltr;text-align:left;color:#3FD4C0;font:700 16px/1.6 inherit;padding:8px 0}",
      ".dc-home{background:linear-gradient(135deg,#123037,#17292F);border:1px solid #2A4A54;border-radius:18px;padding:14px;margin:0 0 12px;cursor:pointer}",
      ".dc-home .t{font:800 15px/1.4 inherit;color:#EAF2F5}",
      ".dc-home .r{font:400 12.5px/1.7 inherit;color:#A9BDC4;margin-top:4px}",
      ".dc-home .dots{display:flex;gap:6px;margin-top:10px}",
      ".dc-home .dot{width:8px;height:8px;border-radius:99px;background:#2A4A54}",
      ".dc-home .dot.on{background:#3FD4C0}",
      ".dc-home .go{flex:0 0 auto;background:#3FD4C0;color:#07201D;border:0;border-radius:12px;padding:11px 14px;font:800 13px/1 inherit}",
      ".dc-introbtn{width:100%;margin:10px 0 0;background:#17292F;border:1px solid #3FD4C0;color:#3FD4C0;border-radius:14px;padding:13px;font:800 14px/1.2 inherit;cursor:pointer}",
      ".dc-prompt{background:#0E1B20;border:1px solid #223C45;border-radius:14px;padding:12px;margin:8px 0}",
      ".dc-prompt .a{font:600 14px/1.6 inherit;color:#EAF2F5}",
      ".dc-prompt .b{font:400 12.5px/1.6 inherit;color:#8FA6AD;margin-top:4px}"
    ].join("\n");
    (document.head || document.documentElement).appendChild(s);
  }

  /* ---------- الشاشة ---------- */
  function screen() {
    var sec = el("s-dcard");
    if (sec) { return sec; }
    sec = document.createElement("section");
    sec.id = "s-dcard";
    sec.className = "screen";
    sec.innerHTML = '<div class="top" style="padding-bottom:8px">' +
      '<button class="iconbtn light" id="dcBack">‹</button>' +
      '<div class="appname" style="font-size:20px;margin-top:8px">' + T("كارت الدرس", "Lesson card") + "</div>" +
      '<div class="brand" id="dcSub" style="margin-top:2px"></div></div>' +
      '<div class="wrap dc-wrap" id="dcBody"></div>';
    (el("s-path") && el("s-path").parentNode || document.body).appendChild(sec);
    var b = el("dcBack");
    if (b) { b.onclick = function () { go(D.back || "s-path"); }; }
    try { if (window.hkRegisterScreen) { window.hkRegisterScreen("s-dcard", "s-path"); } } catch (e) { }
    return sec;
  }

  function steps(st) {
    var c = cardOf(st.id); if (!c) { return ""; }
    var p1 = (st.s1.ticks || []).length >= Math.min(3, c.listen.length);
    var p2 = st.s2.done >= c.drill.length;
    var p3 = !!st.s3.done;
    var cur = D.step;
    var out = '<div class="dc-steps">';
    for (var i = 1; i <= 3; i++) {
      var cls = (i === cur) ? "on" : ((i === 1 ? p1 : i === 2 ? p2 : p3) ? "done" : "");
      out += '<div class="dc-step ' + cls + '"></div>';
    }
    return out + "</div>";
  }

  function render() {
    var st = todayCard();
    var c = cardOf(st.id);
    var body = el("dcBody"), sub = el("dcSub");
    if (!body) { return; }
    if (!c) {
      body.innerHTML = '<div class="dc-card"><div class="dc-rule">' + T("مفيش كارت للدرس ده لسه", "No card for this lesson yet") + "</div>" +
        '<div class="dc-ruleAr">' + T("الكارت بيتبني من قاعدة الدرس، والدرس ده لسه ما اتعملوش كارت. جرّب درس تاني دلوقتي وارجع له بعدين 🦊", "Cards are built from the lesson rule, and this lesson has no card yet. Try another lesson for now and come back later.") + "</div></div>";
      if (sub) { sub.textContent = ""; }
      return;
    }
    if (sub) { sub.textContent = c.title + " · " + (c.level || ""); }

    var html = steps(st);
    html += '<div class="dc-card"><div class="dc-rule">' + mix(c.rule.t) + "</div>" +
      (c.rule.b ? '<div class="dc-ruleAr">' + mix(c.rule.b) + "</div>" : "") +
      (c.pattern ? '<div class="dc-pat">' + esc(c.pattern) + "</div>" : "") +
      (c.formula ? '<div class="dc-form">' + mix(c.formula) + "</div>" : "") + "</div>";

    if (D.step === 1) { html += step1(st, c); }
    else if (D.step === 2) { html += step2(st, c); }
    else if (D.step === 3) { html += step3(st, c); }
    else { html += summary(st, c); }
    body.innerHTML = html;
    wire(st, c);
  }

  /* النص المخلوط عربي/إنجليزي: نستخدم هيلبر الأب لو موجود */
  function mix(x) {
    try { if (typeof window.hkSegText === "function") { return window.hkSegText(x); } } catch (e) { }
    return esc(x);
  }
  function esc(x) { return String(x == null ? "" : x).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }

  /* ---------- ١) اسمع وكرر ---------- */
  function step1(st, c) {
    var need = Math.min(3, c.listen.length);
    var html = '<div class="dc-card"><div class="dc-h">' + T("١ · اسمع وكرر", "1 · Listen and repeat") + "</div>" +
      '<div class="dc-s">' + T("دوس على الجملة تسمعها، ودوس على العربي لو احتجت. علّم على كل واحدة قلتها.", "Tap to hear it, tap for Arabic. Tick each one you said.") + "</div>";
    for (var i = 0; i < c.listen.length; i++) {
      var l = c.listen[i];
      var ticked = (st.s1.ticks || []).indexOf(i) >= 0;
      html += '<div class="dc-row"><div class="dc-en">' + esc(l.en) +
        (l.ar ? '<div class="dc-ar" id="dcAr' + i + '" style="display:none">' + esc(l.ar) + "</div>" : "") + "</div>" +
        '<button class="dc-btn" data-say="' + i + '">🔊</button>' +
        '<button class="dc-btn ' + (ticked ? "ok" : "") + '" data-tick="' + i + '">' + (ticked ? "✓" : "قلتها") + "</button></div>";
    }
    html += '<div class="dc-s" style="margin-top:10px">' + T("لازم " + need + " على الأقل", "At least " + need) + "</div>";
    html += '<button class="dc-btn pri" data-next="1" style="width:100%;margin-top:6px">' + T("التالي · القالب", "Next · the pattern") + "</button></div>";
    return html;
  }

  /* ---------- ٢) القالب ---------- */
  function step2(st, c) {
    var i = D.item;
    if (i >= c.drill.length) { return drillDone(st, c); }
    var d = c.drill[i];
    var html = '<div class="dc-card"><div class="dc-h">' + T("٢ · القالب", "2 · The pattern") + "</div>" +
      '<div class="dc-s">' + T("كمّل الجملة بالشكل الصح", "Complete the sentence") + ' · <span dir="ltr">' + (i + 1) + " / " + c.drill.length + "</span></div>";
    if (d.t === "build") {
      html += '<div class="dc-line" id="dcLine">' + D.build.map(function (w) { return esc(w); }).join(" ") + "</div>" +
        '<div class="dc-chips">';
      for (var k = 0; k < d.words.length; k++) {
        html += '<button class="dc-chip' + (D.build.indexOf(d.words[k]) >= 0 ? " used" : "") + '" data-chip="' + k + '">' + esc(d.words[k]) + "</button>";
      }
      html += "</div>" + (D.answered ? feedback(d) : "") +
        '<button class="dc-btn pri" data-check="1" style="width:100%;margin-top:12px">' + T("تحقق", "Check") + "</button>";
    } else {
      var q = esc(d.q).replace("___", "<u>&nbsp;</u>");
      html += '<div class="dc-q">' + q + "</div>" + (d.hint ? '<div class="dc-form">(' + esc(d.hint) + ")</div>" : "");
      html += '<div class="dc-opts">';
      for (var j = 0; j < d.o.length; j++) {
        var cls = "dc-opt";
        if (D.answered) {
          if (d.o[j] === d.a) { cls += " ok"; }
          else if (D.picks[i] === d.o[j]) { cls += " no"; }
        }
        html += '<button class="' + cls + '" data-opt="' + j + '">' + esc(d.o[j]) + "</button>";
      }
      html += "</div>" + (D.answered ? feedback(d) : "");
      if (D.answered) {
        html += '<button class="dc-btn pri" data-nextitem="1" style="width:100%;margin-top:12px">' + T("التالي", "Next") + "</button>";
      }
    }
    return html + "</div>";
  }

  function feedback(d) {
    var right = D.right;
    if (d.t === "build") {
      return '<div class="dc-fb ' + (right ? "ok" : "no") + '">' + (right ? "✓ " + T("صح", "Correct") : "✗ " + T("الصح: ", "Correct: ") + esc(d.a)) + "</div>";
    }
    return '<div class="dc-fb ' + (right ? "ok" : "no") + '">' + (right ? "✓ " + T("صح", "Correct") : "✗ " + T("الصح: ", "Correct: ") + esc(d.a)) +
      (d.why ? '<div style="margin-top:6px;font-weight:400">' + esc(d.why) + "</div>" : "") + "</div>";
  }

  function drillDone(st, c) {
    return '<div class="dc-card"><div class="dc-h">' + T("خلصت القالب", "Pattern done") + "</div>" +
      '<div class="dc-s">' + T("صح " + st.s2.done + " من " + c.drill.length, st.s2.done + " / " + c.drill.length + " correct") + "</div>" +
      '<button class="dc-btn pri" data-next="3" style="width:100%">' + T("التالي · اتكلم", "Next · speak") + "</button></div>";
  }

  /* ---------- ٣) اتكلم ---------- */
  function step3(st, c) {
    var prompts = [
      { a: "قول ٣ جُمل عن يومك بالقالب ده.", b: "Use the pattern about your own day." },
      { a: "استخدم كلمة من كلمات الدرس في كل جملة.", b: "Use one lesson word in each sentence." },
      { a: "اسأل سؤال واحد بالقالب ده.", b: "Ask one question with the pattern." }
    ];
    var html = '<div class="dc-card"><div class="dc-h">' + T("٣ · اتكلم", "3 · Speak") + "</div>" +
      '<div class="dc-s">' + T("اتكلم بصوت عالي، وبعدين افتح مدرب الكلام وهيصحح لك جوه التطبيق.", "Say it out loud, then open the speaking coach for corrections.") + "</div>";
    if (c.pattern) { html += '<div class="dc-pat">' + esc(c.pattern) + "</div>"; }
    for (var i = 0; i < prompts.length; i++) {
      html += '<div class="dc-prompt"><div class="a">' + esc(T(prompts[i].a, prompts[i].b)) + "</div></div>";
    }
    html += '<button class="dc-btn pri" id="dcTalk" style="width:100%;margin-top:10px">' + T("افتح مدرب الكلام", "Open the speaking coach") + "</button>";
    if (st.s3.done) { html += '<div class="dc-fb ok" style="margin-top:10px">✓ ' + T("اتكلمت النهاردة", "You spoke today") + "</div>"; }
    html += '<button class="dc-btn" data-next="4" style="width:100%;margin-top:10px">' + T("خلصت الكارت", "Finish the card") + "</button></div>";
    return html;
  }

  function summary(st, c) {
    return '<div class="dc-card"><div class="dc-h">' + T("كارت النهاردة خلص", "Today\u2019s card is done") + "</div>" +
      '<div class="dc-s">' + esc(c.rule.t) + "</div>" +
      '<div class="dc-s">' + T("صح " + st.s2.done + " من " + c.drill.length, st.s2.done + " / " + c.drill.length + " correct") + "</div>" +
      '<button class="dc-btn pri" onclick="go(\'s-path\')" style="width:100%">' + T("ارجع للرئيسية", "Back home") + "</button></div>";
  }

  /* ---------- الأحداث ---------- */
  function wire(st, c) {
    var body = el("dcBody"); if (!body) { return; }
    body.onclick = function (ev) {
      var t = ev.target;
      while (t && t !== body && !t.getAttribute) { t = t.parentNode; }
      if (!t || t === body) { return; }
      var say = t.getAttribute("data-say"), tick = t.getAttribute("data-tick"),
        next = t.getAttribute("data-next"), opt = t.getAttribute("data-opt"),
        chip = t.getAttribute("data-chip"), chk = t.getAttribute("data-check"),
        ni = t.getAttribute("data-nextitem");

      if (say !== null && say !== undefined) {
        var l = c.listen[+say];
        if (l && typeof window.speak === "function") { window.speak(l.en, "en-US", 0.85); }
        var ar = el("dcAr" + say); if (ar && ar.style.display === "none") { ar.style.display = "block"; }
        return;
      }
      if (tick !== null && tick !== undefined) {
        var k = +tick, arr = st.s1.ticks || [];
        var at = arr.indexOf(k);
        if (at >= 0) { arr.splice(at, 1); } else { arr.push(k); }
        st.s1.ticks = arr; save(st); render(); return;
      }
      if (next) {
        if (+next === 1) {
          var need = Math.min(3, c.listen.length);
          if ((st.s1.ticks || []).length < need) { toastDC(T("علّم على " + need + " جُمل الأول", "Tick " + need + " first")); return; }
          D.step = 2; D.item = 0; D.answered = false; D.picks = []; D.build = []; render(); return;
        }
        if (+next === 3) { D.step = 3; render(); return; }
        if (+next === 4) { D.step = 4; save(st); render(); return; }
      }
      if (opt !== null && opt !== undefined) {
        if (D.answered) { return; }
        var d = c.drill[D.item];
        D.picks[D.item] = d.o[+opt];
        D.answered = true;
        D.right = (d.o[+opt] === d.a);
        if (D.right) { st.s2.done = Math.max(st.s2.done, 0) + 1; }
        else { st.s2.wrong = (st.s2.wrong || []).concat([D.item]); }
        save(st); render(); return;
      }
      if (ni) {
        D.item++; D.answered = false; D.build = []; render(); return;
      }
      if (chip !== null && chip !== undefined) {
        var dd = c.drill[D.item];
        var w = dd.words[+chip];
        if (D.build.indexOf(w) >= 0) { return; }
        D.build.push(w); render(); return;
      }
      if (chk) {
        var d2 = c.drill[D.item];
        var ok = D.build.join(" ").replace(/\s+/g, " ").trim() === String(d2.a).replace(/\s+/g, " ").trim();
        D.answered = true; D.right = ok;
        if (ok) { st.s2.done = st.s2.done + 1; } else { st.s2.wrong = (st.s2.wrong || []).concat([D.item]); }
        save(st); render(); return;
      }
      if (t.id === "dcTalk") {
        try {
          if (window.HK_TALK && window.HK_TALK.openChat) {
            st.s3.base = (window.HK_TALK.state() && window.HK_TALK.state().msgs) ? window.HK_TALK.state().msgs.length : 0;
            save(st);
            window.HK_TALK.openChat(level());
          } else if (window.HK_TALK && window.HK_TALK.open) { window.HK_TALK.open(); }
          else { toastDC(T("مدرب الكلام لسه بيجهّز — جرّب تاني بعد ثواني 🦊", "The speaking coach is still loading — try again in a few seconds")); }
        } catch (e) { }
        watchTalk(st);
        return;
      }
    };
  }

  var talkTimer = null;
  function watchTalk(st) {
    if (talkTimer) { return; }
    talkTimer = setInterval(function () {
      try {
        if (!window.HK_TALK || !window.HK_TALK.state) { return; }
        var n = (window.HK_TALK.state().msgs || []).length;
        var base = st.s3.base < 0 ? 0 : st.s3.base;
        if (n - base >= 2) {
          st.s3.done = true; save(st);
          clearInterval(talkTimer); talkTimer = null;
          if (el("s-dcard") && el("s-dcard").classList.contains("on")) { render(); }
          paintHome();
        }
      } catch (e) { }
    }, 4000);
  }

  function toastDC(msg) {
    try { if (typeof window.toast === "function") { window.toast(msg); return; } } catch (e) { }
    var t = el("hkdcToast");
    if (!t) {
      t = document.createElement("div");
      t.id = "hkdcToast";
      t.style.cssText = "position:fixed;left:50%;transform:translateX(-50%);bottom:96px;background:#0E1B20;color:#EAF2F5;border:1px solid #223C45;border-radius:12px;padding:10px 14px;font:700 13px/1.3 inherit;z-index:9999";
      document.body.appendChild(t);
    }
    t.textContent = msg;
    clearTimeout(t._t); t._t = setTimeout(function () { if (t.parentNode) { t.parentNode.removeChild(t); } }, 2200);
  }

  /* ---------- كارت الرئيسية ---------- */
  var lastHomeSig = "";
  function paintHome() {
    var host = document.querySelector("#s-path .pathwrap") || el("pathList");
    if (!host) { return; }
    var st = todayCard(), c = cardOf(st.id);
    if (!c) { var old0 = el("hkdcHome"); if (old0 && old0.parentNode) { old0.parentNode.removeChild(old0); } return; }
    var sig = st.date + "|" + st.id + "|" + (st.s1.ticks || []).length + "|" + st.s2.done + "|" + (st.s3.done ? 1 : 0);
    if (sig === lastHomeSig && el("hkdcHome")) { return; }
    lastHomeSig = sig;
    var box = el("hkdcHome");
    if (!box) {
      box = document.createElement("div");
      box.id = "hkdcHome";
      box.className = "dc-home";
      if (host.firstChild) { host.insertBefore(box, host.firstChild); } else { host.appendChild(box); }
    }
    var done = doneAll(st);
    var p1 = (st.s1.ticks || []).length >= Math.min(3, c.listen.length);
    var p2 = st.s2.done >= c.drill.length;
    box.innerHTML = '<div style="display:flex;gap:10px;align-items:center">' +
      '<div style="flex:1;min-width:0">' +
      '<div class="t">' + T("كارت النهاردة · ١٥ دقيقة", "Today\u2019s card · 15 min") + "</div>" +
      '<div class="r">' + mix(c.rule.t) + " · " + esc(c.title) + "</div>" +
      '<div class="dots"><span class="dot ' + (p1 ? "on" : "") + '"></span><span class="dot ' + (p2 ? "on" : "") + '"></span><span class="dot ' + (st.s3.done ? "on" : "") + '"></span>' +
      (done ? '<span style="font:700 12px/1 inherit;color:#58CC02;margin-inline-start:8px">✓ ' + T("خلصت النهاردة", "Done today") + "</span>" : "") + "</div></div>" +
      '<button class="go">' + (done ? T("افتح", "Open") : (p1 || p2 ? T("كمّل", "Continue") : T("ابدأ", "Start"))) + "</button></div>";
    box.onclick = function () { open(st.id); };
  }

  /* ---------- زرار جوّه مقدمة الدرس ---------- */
  function paintIntro() {
    var sec = el("s-intro");
    if (!sec || !sec.classList.contains("on")) { return; }
    var body = el("introBody");
    if (!body) { return; }
    var old = el("hkdcIntroBtn");
    var sid = null;
    try { sid = (window.LES && window.LES.story) ? window.LES.story.id : null; } catch (e) { sid = null; }
    if (!sid || !cardOf(sid)) { if (old && old.parentNode) { old.parentNode.removeChild(old); } return; }
    if (old) { return; }
    var b = document.createElement("button");
    b.id = "hkdcIntroBtn";
    b.className = "dc-introbtn";
    b.textContent = T("كارت الدرس · ١٥ دقيقة على قاعدة الدرس", "Lesson card · 15 min on this rule");
    b.onclick = function () { open(sid); };
    var nav = body.querySelector(".chapnav");
    if (nav && nav.parentNode) { nav.parentNode.insertBefore(b, nav); } else { body.appendChild(b); }
  }

  /* زرار تدريب العايم: يختفي وهو جوه الكارت (والمتصفحات اللي مفيهاش :has) */
  function syncFab() {
    var fab = el("hkpFab");
    if (!fab) { return; }
    var onCard = false;
    try { onCard = !!(el("s-dcard") && el("s-dcard").classList.contains("on")); } catch (e) { }
    fab.style.display = onCard ? "none" : "";
  }

  /* ---------- فتح الكارت ---------- */
  function open(id) {
    try { screen(); } catch (e) { }
    var c = cardOf(id);
    if (!c) { toastDC(T("مفيش كارت للدرس ده لسه", "No card for this lesson yet")); return; }
    var st = todayCard();
    if (st.id !== id) {
      /* كارت درس تاني غير كارت النهاردة: بنفتحه من غير ما نغيّر سجل النهاردة */
      D.id = id; D.step = 1; D.item = 0; D.answered = false; D.picks = []; D.build = [];
      D.back = "s-path";
      D.temp = true;
      renderTemp(id);
      try { go("s-dcard"); } catch (e) { }
      return;
    }
    D.id = id; D.step = 1; D.item = 0; D.answered = false; D.picks = []; D.build = [];
    D.back = "s-path"; D.temp = false;
    try { go("s-dcard"); } catch (e) { }
    render();
    syncFab();
  }

  /* كارت درس مش بتاع النهاردة: عرض للقراءة والتكرار، من غير ما يلمس سجل النهاردة */
  function renderTemp(id) {
    var c = cardOf(id);
    var body = el("dcBody"), sub = el("dcSub");
    if (!body || !c) { return; }
    if (sub) { sub.textContent = c.title + " · " + (c.level || ""); }
    var html = '<div class="dc-card"><div class="dc-rule">' + esc(c.rule.t) + "</div>" +
      (c.rule.b ? '<div class="dc-ruleAr">' + esc(c.rule.b) + "</div>" : "") +
      (c.pattern ? '<div class="dc-pat">' + esc(c.pattern) + "</div>" : "") +
      (c.formula ? '<div class="dc-form">' + esc(c.formula) + "</div>" : "") + "</div>" +
      '<div class="dc-card"><div class="dc-h">' + T("جُمل الدرس", "Lesson sentences") + "</div>";
    for (var i = 0; i < c.listen.length; i++) {
      html += '<div class="dc-row"><div class="dc-en">' + esc(c.listen[i].en) +
        (c.listen[i].ar ? '<div class="dc-ar">' + esc(c.listen[i].ar) + "</div>" : "") + "</div>" +
        '<button class="dc-btn" data-temp-say="' + i + '">🔊</button></div>';
    }
    html += "</div>";
    body.innerHTML = html;
    body.onclick = function (ev) {
      var t = ev.target;
      while (t && t !== body && !t.getAttribute) { t = t.parentNode; }
      var k = t && t.getAttribute("data-temp-say");
      if (k !== null && k !== undefined && typeof window.speak === "function") {
        window.speak(c.listen[+k].en, "en-US", 0.85);
      }
    };
  }

  /* ---------- تشغيل ---------- */
  function boot() {
    try { css(); } catch (e) { }
    try { screen(); } catch (e) { }
    try { paintHome(); } catch (e) { }
    try {
      if (window.MutationObserver) {
        var mo = new MutationObserver(function () { try { paintHome(); paintIntro(); } catch (e) { } });
        mo.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["class"] });
      }
    } catch (e) { }
    setInterval(function () { try { paintHome(); paintIntro(); syncFab(); } catch (e) { } }, 1200);
  }

  window.HKDCARD = {
    v: V,
    open: open,
    render: function () { render(); },
    paintHome: function () { paintHome(); },
    today: function () { return todayCard(); },
    done: function () { return doneAll(todayCard()); },
    paint: function () { paintHome(); paintIntro(); syncFab(); },
    state: function () { return { d: D, st: todayCard() }; }
  };

  if (document.readyState === "loading") { document.addEventListener("DOMContentLoaded", boot); }
  else { boot(); }
})();
