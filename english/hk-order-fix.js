/* ============================================================
   حكايات — hk-order-fix.js
   إصلاح تمرين الترتيب (رتّب الكلمات جملة صحيحة):
   الضغط على كلمة موجودة في سطر الإجابة يشيلها وترجّعها لمكانها
   الأصلي في الخيارات، عشان الطالب يتأكد من إجابته قبل «تحقق».

   - الخيارات نفسها مبتتحركش من مكانها: بتترجّع مفعّلة في نفس
     ترتيبها الأصلي، مش آخر القايمة.
   - «تحقق» بيتقفل وطول ما مفيش كلمة في الإجابة.
   - التحقق والنتيجة وXP ودفتر الأخطاء زي ما هما (نفس دالة feedback
     ونفس nextExercise ونفس تحديث LES).

   ملف واحد · ES5 · من غير مكتبات · بيتحمّل بعد lesson.js
   بيلمس: DOM تمرين الترتيب بس. مفيش أي كتابة في التخزين.
   ============================================================ */
(function () {
  "use strict";

  if (window.__HK_ORDER_FIX) return;
  window.__HK_ORDER_FIX = 1;

  var VER = 1;
  var CSS_ID = "hko-css";
  var LINE_CLS = "hko-line";
  var TOK_CLS = "hko-tok";
  var OFF_CLS = "hko-off";

  /* ---------------- ستايل ---------------- */
  function injectCSS() {
    if (document.getElementById(CSS_ID)) return;
    var st = document.createElement("style");
    st.id = CSS_ID;
    st.appendChild(document.createTextNode([
      /* سطر الإجابة: يلفّ بدل ما يمدّ */
      "." + LINE_CLS + "{display:flex;flex-wrap:wrap;gap:6px;align-items:flex-start;",
      "min-height:48px;padding:9px;direction:ltr;text-align:left}",
      "." + LINE_CLS + ":empty::after{content:'';display:block;height:28px}",
      /* الكلمة جوه الإجابة: واضح إنها زرار */
      "." + TOK_CLS + "{appearance:none;-webkit-appearance:none;display:inline-flex;",
      "align-items:center;gap:7px;min-height:46px;max-width:100%;",
      "padding:7px 10px 7px 12px;border-radius:12px;",
      "border:2px solid rgba(73,192,248,.60);background:#1E3038;color:#F1F7FB;",
      "font:700 14px/1.25 \"Lora\",Georgia,serif;cursor:pointer;",
      "direction:ltr;text-align:left;word-break:break-word;",
      "-webkit-tap-highlight-color:transparent}",
      "." + TOK_CLS + " .hko-w{overflow-wrap:anywhere}",
      "." + TOK_CLS + " .hko-x{font:800 12px/1 \"Cairo\",system-ui,sans-serif;",
      "color:#9BD9F7;background:rgba(73,192,248,.16);border-radius:99px;",
      "width:18px;height:18px;display:inline-flex;align-items:center;justify-content:center;flex:0 0 auto}",
      "." + TOK_CLS + ":active{transform:translateY(2px);background:#27414E}",
      "." + TOK_CLS + ":focus-visible{outline:3px solid #49C0F8;outline-offset:2px}",
      /* زر التحقق وهو مقفول */
      ".checkbtn." + OFF_CLS + "{opacity:.45;box-shadow:none!important;filter:saturate(.5)}",
      "@media (prefers-reduced-motion:reduce){." + TOK_CLS + ":active{transform:none}}"
    ].join("")));
    (document.head || document.documentElement).appendChild(st);
  }

  /* ---------------- أدوات ---------------- */
  function byId(id) { return document.getElementById(id); }
  function txt(el) { return el ? String(el.textContent == null ? "" : el.textContent) : ""; }
  function wordOf(chip) {
    var w = chip.getAttribute("data-w");
    return w == null ? txt(chip) : w;
  }

  /* عنصر التمرين الحالي (اللي فيه زر «تحقق») */
  function currentItem() {
    try {
      var LES = window.LES;
      if (LES && LES.ex && LES.qi != null && LES.ex[LES.qi]) return LES.ex[LES.qi];
    } catch (e) {}
    return null;
  }

  /* ---------------- الحالة ---------------- */
  /* كل رندر جديد بيجيب عنصر #checkOrder جديد، فبنربط الحالة بالعنصر نفسه */
  function stateOf(check) { return check ? check.__hkoState : null; }

  function buildState(box, line, check) {
    var st = {
      box: box,
      line: line,
      check: check,
      chips: [],
      picked: [],      /* [{word, chip}] بالترتيب اللي الطالب اختاره */
      orig: check.onclick,
      ver: VER
    };
    return st;
  }

  /* ---------------- الرسم ---------------- */
  function paint(st) {
    var line = st.line;
    if (!line) return;
    if (!line.classList.contains(LINE_CLS)) line.classList.add(LINE_CLS);
    line.innerHTML = "";
    for (var i = 0; i < st.picked.length; i++) {
      (function (entry) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = TOK_CLS;
        b.setAttribute("data-w", entry.word);
        var w = document.createElement("span");
        w.className = "hko-w";
        w.appendChild(document.createTextNode(entry.word));
        var x = document.createElement("span");
        x.className = "hko-x";
        x.setAttribute("aria-hidden", "true");
        x.appendChild(document.createTextNode("\u2715"));
        b.appendChild(w);
        b.appendChild(x);
        b.addEventListener("click", function (ev) {
          if (ev && ev.preventDefault) ev.preventDefault();
          /* التركيز يرجع للخيار بس لو الضغط من الكيبورد، عشان اللمس
             ميسيبش إطار تركيز على شاشة الموبايل */
          removeEntry(st, entry, !ev || ev.detail === 0);
        }, false);
        line.appendChild(b);
      })(st.picked[i]);
    }
    paintCheck(st);
  }

  function paintCheck(st) {
    var check = st.check;
    if (!check) return;
    var empty = st.picked.length === 0;
    check.disabled = empty;
    if (empty) {
      check.classList.add(OFF_CLS);
      check.setAttribute("aria-disabled", "true");
    } else {
      check.classList.remove(OFF_CLS);
      check.removeAttribute("aria-disabled");
    }
  }

  /* ---------------- الحركة ---------------- */
  function addChip(st, chip) {
    if (!chip || chip.disabled) return;
    if (chip.classList && chip.classList.contains("used")) return;
    st.picked.push({ word: wordOf(chip), chip: chip });
    chip.disabled = true;
    if (chip.classList) chip.classList.add("used");
    paint(st);
  }

  function removeEntry(st, entry, fromKeyboard) {
    var i = -1;
    for (var k = 0; k < st.picked.length; k++) {
      if (st.picked[k] === entry) { i = k; break; }
    }
    if (i < 0) return;
    st.picked.splice(i, 1);
    var chip = entry.chip;
    if (chip) {
      chip.disabled = false;
      if (chip.classList) chip.classList.remove("used");
    }
    paint(st);
    /* التركيز يرجع للخيار اللي رجع، لو الجهاز بيدعمه */
    if (fromKeyboard) {
      try { if (chip && chip.focus) chip.focus({ preventScroll: true }); } catch (e) {}
    }
  }

  /* ---------------- التحقق ---------------- */
  function checkAnswer(st) {
    var it = currentItem();
    if (!it || it.type !== "order") {
      if (typeof st.orig === "function") { try { return st.orig.call(st.check); } catch (e) {} }
      return;
    }
    if (!st.picked.length) return;   /* مفيش إجابة = مفيش تحقق */

    var ans = "";
    for (var i = 0; i < st.picked.length; i++) ans += (i ? " " : "") + st.picked[i].word;
    ans = ans.replace(/\s+/g, " ").trim();

    var target = String(it.answer == null ? "" : it.answer).replace(/\s+/g, " ").trim();
    var ok = (ans.toLowerCase() === target.toLowerCase());

    try { if (typeof window.feedback === "function") window.feedback(ok, it.why || "", st.box); } catch (e) {}

    try {
      var LES = window.LES;
      if (LES) {
        /* العدّاد الكلي: lesson.js بيعده جوه مسار الترتيب بتاعه، وهنا إحنا واخدين مكانه
           (اعترضنا onclick الزرار) — من غير السطرين دول سؤال الترتيب بيختفي
           من «X من Y» في النتيجة (3+5=8 وكانت بتطلع 7). */
        LES.all = LES.all || { correct: 0, total: 0, wrong: [] };
        LES.all.total++;
        if (ok) { LES.correct++; LES.all.correct++; }
        else { if (LES.wrong) LES.wrong.push({ word: it.answer, why: "ترتيب الجملة", ex: it, q: "رتّب الكلمات عشان تعمل جملة صح", given: ans, correct: it.answer }); }
      }
    } catch (e) {}

    st.picked = [];
    /* زي باقي الأسئلة: «تحقق» بيتحول «كمّل» — مفيش تقدّم أوتوماتيك */
    try {
      if (typeof window.continueBtn === "function") { window.continueBtn(st.box); return; }
    } catch (e) {}
    try { if (typeof window.nextExercise === "function") setTimeout(window.nextExercise, ok ? 800 : 1600); } catch (e) {}
  }

  /* ---------------- التركيب على تمرين واحد ---------------- */
  function enhance() {
    var check = byId("checkOrder");
    if (!check || check.__hkoState) return false;

    var box = check.parentNode;
    if (!box) return false;
    var line = box.querySelector(".line");
    var chipEls = box.querySelectorAll(".chip2");
    if (!line || !chipEls || !chipEls.length) return false;

    injectCSS();

    var st = buildState(box, line, check);

    for (var i = 0; i < chipEls.length; i++) {
      (function (chip) {
        st.chips.push(chip);
        chip.onclick = function (ev) {
          if (ev && ev.preventDefault) ev.preventDefault();
          addChip(st, chip);
        };
      })(chipEls[i]);
    }

    check.__hkoState = st;
    check.onclick = function (ev) {
      if (ev && ev.preventDefault) ev.preventDefault();
      checkAnswer(st);
    };

    paint(st);
    return true;
  }

  /* ---------------- اعتراض الرندر ---------------- */
  var origRender = window.renderExercise;
  if (typeof origRender === "function") {
    window.renderExercise = function () {
      var out = origRender.apply(this, arguments);
      try { enhance(); } catch (e) {}
      return out;
    };
  }

  /* شبكة أمان: أي تمرين ترتيب يظهر بأي طريقة تانية */
  var queued = false;
  function soon() {
    if (queued) return;
    queued = true;
    var run = function () {
      queued = false;
      try { enhance(); } catch (e) {}
    };
    if (window.requestAnimationFrame) window.requestAnimationFrame(run);
    else setTimeout(run, 16);
  }

  if (window.MutationObserver && document.body) {
    try {
      new MutationObserver(soon).observe(document.body, { childList: true, subtree: true });
    } catch (e) {}
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", soon);
  else soon();

  /* ---------------- للاختبار ---------------- */
  window.HKOrder = {
    version: VER,
    enhance: function () { return enhance(); },
    state: function () {
      var c = byId("checkOrder");
      var st = stateOf(c);
      if (!st) return null;
      return {
        picked: st.picked.map(function (p) { return p.word; }),
        empty: st.picked.length === 0,
        checkDisabled: !!c.disabled
      };
    }
  };
})();
