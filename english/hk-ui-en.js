/* ============================================================================
   حكايات · hk-ui-en.js — آخر نصوص الواجهة اللي كانت عربية في وضع الإنجليزي
   ----------------------------------------------------------------------------
   ملف واحد مستقل (ES5 · من غير مكتبات · من غير شبكة).

   بيعمل حاجتين:
   1) في وضع الإنجليزي (hk_lang_v1 = en) بيكتب النصوص الثابتة والأرقام في
      الرئيسية والمسار والكروت والمحادثات وحصيلتي وكلماتي بالإنجليزي، بنفس
      الأرقام والجمع الصح. في العربي ما بيلمسش أي حاجة، ولو المستخدم رجّع
      اللغة العربي بيرجّع النص الأصلي زي ما كان.
   2) توست إضافة الكلمات في شاشة الكروت بيطلع فوق زر «غرفة B1» العايم
      (كان بيتقطع وراه).

   مش بيلمس: معاني الكلمات · عناوين القصص · نصوص الأسئلة والجمل · منطق أي
   حاجة (قفل · ترتيب · خلفيات · شريط تحميل · غرف).
   ========================================================================== */
(function () {
  "use strict";
  if (window.HKUIEN) { return; }

  var V = "1.0.0";

  /* ---------------- اللغة ---------------- */
  function en() {
    try { if (document.body && document.body.classList.contains("hk-en")) { return true; } } catch (e) {}
    try { return String(localStorage.getItem("hk_lang_v1") || "").toLowerCase() === "en"; } catch (e) {}
    return false;
  }

  var LV_EN = {
    "مبتدئ": "Beginner",
    "مبتدئ خالص": "Beginner",
    "ما قبل المتوسط": "Pre-intermediate",
    "متوسط": "Intermediate",
    "فوق المتوسط": "Upper intermediate",
    "متقدم": "Advanced",
    "إتقان": "Mastery"
  };
  function lv(t) { return LV_EN[String(t || "").trim()] || t; }

  /* ---------------- أدوات ---------------- */
  var SAVED = [];                       /* [{el, ar}] نرجّعها لو اللغة رجعت عربي */
  function remember(el, ar) {
    for (var i = 0; i < SAVED.length; i++) { if (SAVED[i].el === el) { return; } }
    SAVED.push({ el: el, ar: ar });
  }
  function txt(el, s) {
    if (!el) { return; }
    var cur = el.textContent;
    if (cur === s) { return; }
    if (cur && /\S/.test(cur)) { remember(el, cur); }
    el.textContent = s;
  }
  function each(sel, fn) {
    var list;
    try { list = document.querySelectorAll(sel); } catch (e) { return; }
    for (var i = 0; i < list.length; i++) { try { fn(list[i]); } catch (e) {} }
  }
  /* نص ثابت: يكتب بس لو العنصر لسه بالنص العربي */
  function fixed(sel, ar, e) {
    each(sel, function (el) {
      if (String(el.textContent).trim() === ar) { txt(el, e); }
    });
  }
  /* نص ثابت بس لو العنصر *جواه* النص العربي (مع أي أيقونة أو سهم) */
  function has(sel, ar, e) {
    each(sel, function (el) {
      var t = String(el.textContent);
      if (t.indexOf(ar) > -1 && t.indexOf(e) < 0) {
        el.textContent = e;
        remember(el, t);
      }
    });
  }
  /* نص بنمط (أرقام): بياخد النص الحالي ويرجّع الإنجليزي أو null */
  function pattern(sel, re, fn) {
    each(sel, function (el) {
      var t = String(el.textContent).trim();
      var m = re.exec(t);
      if (!m) { return; }
      var out = fn(m);
      if (out) { txt(el, out); }
    });
  }
  function restore() {
    for (var i = 0; i < SAVED.length; i++) {
      try { if (SAVED[i].el && SAVED[i].el.textContent !== SAVED[i].ar) { SAVED[i].el.textContent = SAVED[i].ar; } } catch (e) {}
    }
    SAVED.length = 0;
  }

  /* ---------------- القواعد ---------------- */
  function pass() {
    if (!en()) { return; }

    /* ===== الرئيسية / كارت التقدم ===== */
    fixed(".hkd-go", "التقدم", "Progress");
    pattern(".hkd-cs", /^هدف اليوم\s+(.+)\s+دقيقة$/, function (m) { return "Today's goal · " + m[1] + " min"; });
    pattern(".hkd-cs", /^دقيقة$/, function () { return "min"; });
    pattern(".hkd-cs", /^(.*\d+)\s+دقيقة$/, function (m) { return m[1] + " min"; });
    fixed("#hkxGoTopics", "مواضيع حرة", "Free topics");
    fixed("#hkxGoWrite", "كتابة اليوم", "Today's writing");
    pattern(".hkl-elvl", /^مستواك الحالي:\s*(.*)$/, function (m) { return "Your level: " + (m[1] || "—"); });
    fixed(".ql-about.hk-priv", "الخصوصية", "Privacy");

    /* كارت المستوى: الاسم + الوصف + العدّاد */
    each("#levelsList .card.lvl", function (card) {
      var h = card.querySelector("h3");
      if (h) { var n = lv(h.textContent); if (n !== h.textContent) { txt(h, n); } }
      var p = card.querySelector("p");
      if (p) {
        var raw = String(p.textContent);
        if (/[\u0600-\u06FF]/.test(raw)) {
          var parts = raw.split("·");
          if (parts.length > 1) {
            var head = descEn(parts[0]);
            parts[0] = head;
            txt(p, parts.join("·"));
          } else {
            txt(p, descEn(raw));
          }
        }
      }
      var meta = card.querySelector(".lvlmeta");
      if (meta) {
        var mm = /^(\d+)\s+من\s+(\d+)\s+كلمة\s*·\s*(\d+)%$/.exec(String(meta.textContent).trim());
        if (mm) { txt(meta, mm[1] + " of " + mm[2] + " words · " + mm[3] + "%"); }
      }
    });

    /* ===== المسار ===== */
    has("#hkCont", "كمّل من حيث وقفت", "Continue where you left off");
    fixed("#pUnit", "اختار مستواك الأول", "Choose your first level");
    fixed("#pMeta", "لسه مفيش مستوى متحفظ", "No level saved yet");

    /* كارت الستريك */
    fixed(".hksf-unit", "يوم متواصل", "day streak");
    pattern(".hksf-rem-t", /^·\s*تذكير\s*(\d{1,2}:\d{2})?$/, function (m) { return "· reminder " + (m[1] || ""); });
    fixed(".hksf-rem-lab", "تذكير يومي", "Daily reminder");
    fixed(".hksf-note", "اختار وقت، ولمّا تشغّل التذكير هنطلب إذن التنبيهات.",
      "Pick a time. When you turn the reminder on, we'll ask for notification permission.");
    has(".hksf-line span", "مفيش يوم راحة محجوز", "No rest day booked");
    has(".hksf-line span", "استرجاع الستريك", "Streak restore");
    has(".hksf-line b", "مش متاح دلوقتي", "Not available now");

    /* فقاعة الثعلب في الحالة الهادية */
    each("#foxMsg", function (f) {
      var t = String(f.textContent);
      if (!/[\u0600-\u06FF]/.test(t)) { return; }
      if (t.indexOf("أهلاً") > -1) { txt(f, "Hi! Let's start your first lesson."); }
    });

    /* ===== الكروت ===== */
    fixed("#cardsSub", "راجع كلماتك واحدة واحدة", "Review your words one by one");
    pattern(".hks-count, .hks-due, #s-cards .brand", /^مراجعة\s+(\d+)\s+كلمة$/, function (m) { return "Review " + m[1] + " words"; });
    pattern("#s-cards .hks-pos, #s-cards .hks-meta", /^كارت\s+(\d+)\s+من\s+(\d+)$/, function (m) { return "Card " + m[1] + " of " + m[2]; });

    /* وصف المستوى: نستبدل القطعة العربي جوه عقد النص (من غير ما نلمس العدّاد) */
    each("#levelsList", function (box) {
      if (!window.NodeFilter) { return; }
      var w = document.createTreeWalker(box, NodeFilter.SHOW_TEXT, null, false), t;
      while ((t = w.nextNode())) {
        var v = String(t.nodeValue), changed = false;
        for (var k in DESC_EN) {
          if (Object.prototype.hasOwnProperty.call(DESC_EN, k) && v.indexOf(k) > -1) {
            v = v.split(k).join(DESC_EN[k]);
            changed = true;
          }
        }
        if (changed) { t.nodeValue = v; }
      }
    });
    /* وصف المستوى: القطع العربي جوه سطر الكارت */
    has("#levelsList .card.lvl p", "جمل قصيرة وكلمات أساسية", "Short sentences and core words");
    has("#levelsList .card.lvl p", "جمل أطول وحوارات بسيطة", "Longer sentences and simple dialogues");
    has("#levelsList .card.lvl p", "قصة أطول وجمل مركبة", "A longer story with compound sentences");
    has("#levelsList .card.lvl p", "قصص أطول بلغة طبيعية", "Longer stories in natural English");
    has("#levelsList .card.lvl p", "لغة أدبية وتعبيرات", "Literary language and expressions");
    has("#levelsList .card.lvl p", "نصوص أصلية كاملة", "Full original texts");
    has("#s-talk .meta span", "تعبير", "expression");

    /* ===== كلماتي ===== */
    each("#s-mine .empty", function (box) {
      if (!window.NodeFilter) { return; }
      var w = document.createTreeWalker(box, NodeFilter.SHOW_TEXT, null, false), t;
      while ((t = w.nextNode())) {
        var v = String(t.nodeValue);
        if (v.indexOf("مكتبتك فاضية") > -1) { t.nodeValue = "Your library is empty."; }
        else if (v.indexOf("افتح قصة") > -1) { t.nodeValue = "Open a story, tap any hard word, and tap"; }
        else if (v.replace(/\s+/g, " ").trim() === "أضف الكلمة") { t.nodeValue = "Add word"; }
      }
    });
    pattern("#s-mine .brand, #s-mine .appname, #s-mine .hintline", /^(\d+)\s+كلمة محفوظة$/, function (m) { return m[1] + " saved words"; });

    /* ===== حصيلتي ===== */
    pattern("#hkLvBtn, #vocabSub, #s-vocab .brand", /^حصيلة\s+([A-C][12])\s*·\s*([\d,]+)\s+كلمة أساسية$/, function (m) {
      return m[1] + " word list · " + m[2] + " core words";
    });
    pattern("#hkLvBtn", /^المستوى:\s*([A-C][12])\s*·\s*(.+?)\s*·\s*(\d+)%$/, function (m) {
      return "Level: " + m[1] + " · " + lv(m[2]) + " · " + m[3] + "%";
    });
    pattern("#vocabLevels .lvchip", /^([A-C][12])\s*·\s*(.+?)\s*(\d+)%$/, function (m) {
      return m[1] + " · " + lv(m[2]) + " " + m[3] + "%";
    });
    fixed("#s-vocab .hintline .more, #vocabMore", "اقرأ قصة", "Read a story");
    fixed("#vocabReview, #s-vocab .go", "راجع كلماتك", "Review your words");

    /* ===== محادثات ===== */
    fixed("#s-talk .brand", "محادثات", "Chats");
    fixed("#s-talk .appname", "محادثات من الشارع", "Street chats");
    pattern("#s-talk .brand span, #s-talk .brand", /^(\d+)\s+حوار قصير في\s+(\d+)\s+مواقف$/, function (m) {
      return m[1] + " short dialogues in " + m[2] + " situations";
    });
    fixed("#s-talk .brand span", "المستوى على الكارت بيقول صعوبة التعبيرات",
      "The level on each card shows how hard the expressions are");
    each("#s-talk .sec-title span", function (sp) {
      var g = GROUP_EN[String(sp.textContent).trim()];
      if (g) { txt(sp, g); }
    });
    each("#talkWrap [data-talk] .meta span", function (sp) {
      if (String(sp.textContent).trim() === "تعبير") { txt(sp, "expression"); }
    });

    /* ===== شاشة القصة ===== */
    fixed("#rKnow, #s-read .rknow", "أعرفها", "I know it");
    fixed("#rLearn, #s-read .rlearn", "هتعلمها", "I'll learn it");
  }

  var GROUP_EN = {
    "مواصلات": "Transport",
    "تسوق وخدمات": "Shopping and services",
    "سكن": "Housing",
    "مطاعم وكافيهات": "Cafés and restaurants",
    "اجتماعي": "Social",
    "صحة وصيدلية": "Health and pharmacy",
    "بنك وفلوس": "Bank and money",
    "خدمات وميكانيكا": "Services and repairs",
    "شغل": "Work"
  };
  var DESC_EN = {
    "جمل قصيرة وكلمات أساسية": "Short sentences and core words",
    "جمل أطول وحوارات بسيطة": "Longer sentences and simple dialogues",
    "قصة أطول وجمل مركبة": "A longer story with compound sentences",
    "قصص أطول بلغة طبيعية": "Longer stories in natural English",
    "لغة أدبية وتعبيرات": "Literary language and expressions",
    "نصوص أصلية كاملة": "Full original texts"
  };
  function descEn(t) {
    var k = String(t || "").trim();
    return DESC_EN[k] || k;
  }

  /* ---------------- توست الكروت فوق زر الغرفة ---------------- */
  function css() {
    if (document.getElementById("hkui-en-css")) { return; }
    var st = document.createElement("style");
    st.id = "hkui-en-css";
    st.textContent = [
      /* التوست في شاشة الكروت: فوق زر «غرفة المستوى» العايم */
      "#s-cards.on ~ .hkg-pop,#s-cards.on ~ #toast,#s-cards.on ~ #hkToast{",
      "bottom:calc(150px + env(safe-area-inset-bottom))!important;z-index:9999!important}",
      ".hkg-pop{max-width:calc(100% - 120px)}"
    ].join("");
    (document.head || document.documentElement).appendChild(st);
  }

  /* توست الكروت فوق زر «غرفة المستوى» العايم (شغال في اللغتين) */
  function liftToast() {
    try {
      var on = document.getElementById("s-cards");
      if (!on || (" " + on.className + " ").indexOf(" on ") < 0) { return; }
      var els = document.querySelectorAll(".hkg-pop, #toast, #hkToast, #hktToast, .hkx-toast, .hkex-toast");
      for (var i = 0; i < els.length; i++) {
        var e = els[i];
        if (!e || !e.getBoundingClientRect().height) { continue; }
        e.style.setProperty("bottom", "150px", "important");
        e.style.setProperty("z-index", "9999", "important");
      }
    } catch (e) {}
  }

  /* ---------------- التشغيل ---------------- */
  var lastLang = null;
  function tick() {
    try {
      var now = en();
      if (lastLang === null) { lastLang = now; }
      if (now !== lastLang) {
        lastLang = now;
        if (!now) { restore(); return; }
      }
      liftToast();
      if (!now) { return; }
      pass();
    } catch (e) {}
  }

  function boot() {
    try { css(); } catch (e) {}
    tick();
    try {
      var t = null;
      new MutationObserver(function () {
        clearTimeout(t);
        t = setTimeout(tick, 150);
      }).observe(document.body, { childList: true, subtree: true });
    } catch (e) {}
    try { setInterval(tick, 900); } catch (e) {}
    try { window.addEventListener("load", tick); } catch (e) {}
  }

  if (document.readyState === "loading") { document.addEventListener("DOMContentLoaded", boot); }
  else { boot(); }

  window.HKUIEN = { version: V, pass: tick, en: en };
})();
