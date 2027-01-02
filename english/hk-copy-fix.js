/* =====================================================================
   حكايات · hk-copy-fix.js · v1.0.0
   ملف واحد مستقل (ES5 · من غير مكتبات · من غير شبكة)

   بيعمل 4 حاجات:
   1) نص «عن التطبيق» جديد ودقيق: مجاني · شغال من غير حساب · الحساب بيفتح
      الغرف · السن 10 للتعلم و13 للغرف.
   2) كارت «الخصوصية والبيانات» جوه نفس الشاشة (بدل الجملة القديمة اللي
      كانت بتقول «ولا تسجيل حساب» و«كل حاجة على جهازك»).
   3) كل الأرقام من مصدر واحد (window.STORIES): عدد القصص لكل مستوى،
      والكتب بتتعدّ لوحدها. مفيش رقم مكتوب بالإيد في أي مكان.
   4) عدّ عربي مظبوط (3–10 جمع، 11+ مفرد، 2 مثنى) في كروت القصص
      وبار التحميل وحصيلتي، وأسماء المستويات الموحّدة في شيت الشات.

   التركيب: سطر واحد قبل </body> في english/index.html
     <script src="hk-copy-fix.js?v=1"></script>
   (ولو عايزه يشتغل أوفلاين: زوّد './hk-copy-fix.js' في SHELL جوه sw.js
    وارفع رقم CACHE)
   ===================================================================== */
(function () {
  "use strict";

  var V = "v1.0.0";

  /* ================= 0) أدوات صغيرة ================= */
  function en() {
    try { return document.body.classList.contains("hk-en"); } catch (e) { return false; }
  }
  function txt(el, s) { if (el && el.textContent !== s) el.textContent = s; }

  /* ================= 1) مصدر واحد للأرقام ================= */
  function allStories() {
    return (window.STORIES && window.STORIES.length) ? window.STORIES : [];
  }
  function isBook(s) { return !!(s && (s.isBook || s.book)); }
  /* الحوارات بقت في تاب «محادثات» — مش بتتحسب قصص في أي عدّاد */
  function isDialogue(s) { return !!(s && s.kind === "dialogue"); }

  function levelStats(code) {
    var a = allStories(), i, books = 0, stories = 0;
    for (i = 0; i < a.length; i++) {
      if (!a[i] || a[i].level !== code) continue;
      if (isBook(a[i])) books++;
      else if (!isDialogue(a[i])) stories++;
    }
    return { all: stories + books, books: books, stories: stories };
  }

  /* عدّ عربي: 1 مفرد · 2 مثنى · 3–10 جمع · 11+ مفرد */
  var FORMS = {
    story: ["قصة واحدة", "قصتين", "قصص", "قصة"],
    book: ["كتاب", "كتابين", "كتب", "كتاب"],
    min: ["دقيقة واحدة", "دقيقتين", "دقايق", "دقيقة"],
    chap: ["فصل واحد", "فصلين", "فصول", "فصل"],
    sent: ["جملة واحدة", "جملتين", "جمل", "جملة"],
    file: ["ملف واحد", "ملفين", "ملفات", "ملف"]
  };
  var EN_NAME = { A1: "Beginner", A2: "Pre-intermediate", B1: "Intermediate", B2: "Upper intermediate", C1: "Advanced", C2: "Mastery" };
  var EN_FORMS = {
    story: ["story", "stories"], book: ["book", "books"],
    min: ["min", "min"], chap: ["chapter", "chapters"], sent: ["sentence", "sentences"]
  };

  function count(n, kind) {
    /* عدد القصص من الدالة الوحيدة في hk-levels-lock.js */
    if (kind === "story" && typeof window.hkStoryCount === "function") return window.hkStoryCount(n);
    var f = FORMS[kind] || FORMS.story;
    if (n === 1) return f[0];
    if (n === 2) return f[1];
    if (n >= 3 && n <= 10) return n + " " + f[2];
    return n + " " + f[3];
  }
  function countEn(n, kind) {
    var f = EN_FORMS[kind] || EN_FORMS.story;
    return n + " " + (n === 1 ? f[0] : f[1]);
  }
  function num(n, kind) { return en() ? countEn(n, kind) : count(n, kind); }

  /* "44 قصة + كتاب" · "10 قصص" · "44 stories + 1 book" */
  /* العدّاد = قصص بس: الحوارات ليها تاب لوحدها، والكتب بتروح رفّ الكتب.
     ده نفس اللي بيترسم كروت في المكتبة، فالرقم مايختلفش عن الشاشة. */
  function dataCount(code) {
    var a = allStories(), n = 0, i;
    for (i = 0; i < a.length; i++) {
      if (!a[i] || a[i].level !== code) continue;
      /* عدّ محتوى المستوى = كل حاجة مش كتاب مرفوع من جهاز المستخدم.
         الحوارات والكتب المبنية جزء من محتوى المستوى (قرار محمد، جدول 23 ديسمبر). */
      if (a[i].imported) continue;                        /* مرفوع — قسمه لوحده */
      if (a[i].kind === "dialogue") continue;             /* حوار — قسمه لوحده */
      if (a[i].isBook || a[i].book) continue;             /* قراءة حرة — قسمها لوحدها */
      n++;
    }
    return n;
  }
  /* عدد الكروت اللي مرسومة فعلاً في المكتبة — ده الرقم الوحيد المسموح يظهر */
  function drawnCount() {
    try {
      var box = document.getElementById("libList");
      if (!box) return 0;
      return box.querySelectorAll(".card.story").length;
    } catch (e) { return 0; }
  }
  /* المكتبة مخفية أغلب الوقت، و#libList بيحتفظ بآخر رسم (كتب · حوارات · مستوى تاني)،
     فمينفعش ناخد الرقم منه إلا لو المكتبة ظاهرة فعلاً وعلى نفس المستوى.
     غير كده الرقم من البيانات نفسها. (كان بيطلع «26 قصة» لمستوى فيه 40) */
  function libShown() {
    try {
      var s = document.getElementById("s-lib");
      if (!s || s.hidden || s.offsetParent === null) return false;
      var cs = getComputedStyle(s);
      return cs.display !== "none" && cs.visibility !== "hidden";
    } catch (e) { return false; }
  }
  function levelLabel(code) {
    /* لو المكتبة معروضة على نفس المستوى، الرقم = الكروت المرسومة بالعدّ */
    var n = (window.libLevel === code && libShown()) ? drawnCount() : 0;
    return num(n || dataCount(code), "story");
  }
  /* لو الرسم القديم لسه في #libList ومش مطابق للبيانات، نعيد رسمه مرة واحدة */
  function syncLib() {
    try {
      if (!window.renderLib) return;
      var code = window.libLevel || "A1";
      var want = dataCount(code);
      if (!want) return;
      if (drawnCount() === want) return;
      if (window.__hkcfLibSync === code + ":" + want) return;
      window.__hkcfLibSync = code + ":" + want;
      window.renderLib();
    } catch (e) {}
  }

  function findStory(id) {
    var a = allStories(), i;
    for (i = 0; i < a.length; i++) if (a[i] && a[i].id === id) return a[i];
    return null;
  }

  /* ================= 2) النصوص الجديدة ================= */
  var ABOUT = {
    ar:
      '<p class="aboutp">حكايات تطبيق صغير عمله فريق <b>علم ببساطة</b> عشان تتعلم إنجليزي بالطريقة اللي بتعلّم فعلاً: تقرا قصة على مقاس مستواك، تسمعها، وتدوس على أي كلمة صعبة تفهمها وتسمع نطقها.</p>' +
      '<p class="aboutp">القصص كلها مكتوبة عندنا، مش من كتب محمية، وكل مستوى له حصيلة كلمات واضحة تعرف منها إنت فين.</p>' +
      '<p class="aboutp" style="font-size:12px;opacity:.75">مستويات الكلمات على معيار Cambridge. وحصيلة القصص على قايمة NGSL 1.2 (Browne, Culligan &amp; Phillips — CC BY-SA 4.0).</p>' +
      '<p class="aboutp">التطبيق مجاني بالكامل: مفيش اشتراك، ولا حد يومي، ولا إعلانات. وتقدر تستخدمه من غير حساب — القصص والصوت وحصيلة الكلمات والفلاش كاردز شغالين كلهم من غير تسجيل.</p>' +
      '<p class="aboutp">ولو عملت حساب (بالإيميل أو بجوجل) بتقدر تدخل غرف الشات وتتكلم مع اللي في مستواك، وتختار اسم مستعار يظهر للناس بدل إيميلك.</p>' +
      '<p class="aboutp">التعلم مناسب من 10 سنين، والغرف والتسجيل من 13 سنة.</p>' +
      '<p class="aboutp">لو حابب تتابعنا أو تسأل عن حاجة:</p>',
    en:
      '<p class="aboutp">Hakayat is a small app built by the <b>Ilm Bebasata</b> team to teach English the way it actually sticks: read a story at your level, listen to it, and tap any hard word to see what it means and hear it said.</p>' +
      '<p class="aboutp">Every story is written by us, not taken from copyrighted books, and each level has a clear word list so you know where you are.</p>' +
      '<p class="aboutp" style="font-size:12px;opacity:.75">Word levels follow the Cambridge scale. Story word lists use the NGSL 1.2 (Browne, Culligan &amp; Phillips — CC BY-SA 4.0).</p>' +
      '<p class="aboutp">The app is completely free: no subscription, no daily limit, no ads. You can use it without an account - stories, audio, the level word list and flashcards all work without signing up.</p>' +
      '<p class="aboutp">If you make an account (with email or Google) you can join the level chat rooms and talk to learners at your level, and pick a nickname that shows instead of your email.</p>' +
      '<p class="aboutp">Learning is for ages 10 and up. Chat rooms and accounts are 13+.</p>' +
      '<p class="aboutp">Want to follow us or ask something:</p>'
  };

  var PRIV = {
    ar:
      '<div class="sec-title" style="margin:0 0 6px">الخصوصية والبيانات</div>' +
      '<p class="aboutp">من غير حساب: كلماتك وتقدمك على جهازك بس، ومفيش اسم ولا إيميل ولا رقم تليفون عندنا.</p>' +
      '<p class="aboutp">لو عملت حساب: بنحفظ إيميلك (للدخول بس) + اسم مستعار تختاره + مستواك + الرسايل اللي بتكتبها في الغرف. مفيش اسم حقيقي ولا رقم تليفون ولا صورة ولا بيانات دفع.</p>' +
      '<p class="aboutp">أي رسالة فيها لينك أو رقم تليفون أو حساب تواصل بتترفض تلقائيًا، وفي زرار «إبلاغ» على كل رسالة.</p>' +
      '<p class="aboutp">تقدر تطلب مسح حسابك وكل رسايلك في أي وقت من صفحة سياسة الخصوصية.</p>' +
      '<p class="aboutp">مفيش إعلانات. فيه بس عدّ مجهول لزيارات التطبيق واستخدامه العام (من غير كوكيز، ومن غير اسم ولا إيميل ولا محتوى) عشان نعرف نطوّره.</p>' +
      '<p class="aboutp" style="font-size:12.5px"><a href="https://ilm-bebasata.github.io/privacy/" target="_blank" rel="noopener" style="color:var(--org2);font-weight:800;display:inline-flex;align-items:center;min-height:44px;padding:6px 0">سياسة الخصوصية الكاملة ↗</a> · <a href="https://ilm-bebasata.github.io/terms/" target="_blank" rel="noopener" style="color:var(--org2);font-weight:800;display:inline-flex;align-items:center;min-height:44px;padding:6px 0">شروط الاستخدام ↗</a></p>',
    en:
      '<div class="sec-title" style="margin:0 0 6px">Privacy and data</div>' +
      '<p class="aboutp">Without an account: your words and progress stay on your device only - no name, no email, no phone number stored on our side.</p>' +
      '<p class="aboutp">With an account we store: your email (sign-in only), a nickname you choose, your level, and the messages you post in the rooms. No real name, no phone number, no photo, no payment data.</p>' +
      '<p class="aboutp">Any message with a link, phone number or social handle is rejected automatically, and every message has a Report button.</p>' +
      '<p class="aboutp">You can ask us to delete your account and all your messages at any time from the privacy policy page.</p>' +
      '<p class="aboutp">No ads. We only count anonymous visits and general usage (no cookies, no name, no email, no content) so we can improve the app.</p>' +
      '<p class="aboutp" style="font-size:12.5px"><a href="https://ilm-bebasata.github.io/privacy/" target="_blank" rel="noopener" style="color:var(--org2);font-weight:800;display:inline-flex;align-items:center;min-height:44px;padding:6px 0">Full privacy policy ↗</a> · <a href="https://ilm-bebasata.github.io/terms/" target="_blank" rel="noopener" style="color:var(--org2);font-weight:800;display:inline-flex;align-items:center;min-height:44px;padding:6px 0">Terms of use ↗</a></p>'
  };

  var HINT = {
    ar: "من غير اشتراك ولا حد يومي ولا إعلانات، ومن غير حساب كمان. القصص بتتفتح مستوى مستوى مع تقدمك، وكلها مجانية.",
    en: "No subscription, no daily limit, no ads, and no account needed. Stories open level by level as you progress, and every one is free."
  };

  var HINT_ABOUT = { ar: "التطبيق هدية من علم ببساطة.", en: "The app is a gift from Ilm Bebasata." };

  /* ================= 3) عن التطبيق + الخصوصية ================= */
  function patchAbout() {
    var sec = document.getElementById("s-about");
    if (!sec) return;
    var wrap = sec.querySelector(".wrap");
    if (!wrap) return;
    var card = wrap.querySelector(".card");
    var mark = V + ":" + (en() ? "en" : "ar");

    if (card && card.getAttribute("data-hkcopy") !== mark) {
      card.innerHTML = en() ? ABOUT.en : ABOUT.ar;
      card.setAttribute("data-hkcopy", mark);
    }

    var priv = document.getElementById("hkPrivCard");
    if (!priv) {
      priv = document.createElement("div");
      priv.id = "hkPrivCard";
      priv.className = "card";
      priv.style.cssText = "padding:18px;margin-top:14px";
      var hint = wrap.querySelector(".hintline");
      if (hint) wrap.insertBefore(priv, hint); else wrap.appendChild(priv);
    }
    if (priv.getAttribute("data-hkcopy") !== mark) {
      priv.innerHTML = en() ? PRIV.en : PRIV.ar;
      priv.setAttribute("data-hkcopy", mark);
    }
  }

  /* ================= 4) الأرقام: شاشة المستويات ================= */
  function patchLevelCards() {
    var box = document.getElementById("levelsList");
    if (!box || !window.LEVELS) return;
    var cards = box.querySelectorAll(".card.lvl");
    var i;
    for (i = 0; i < cards.length; i++) {
      var card = cards[i];
      var m = /(?:^|\s)lvl\s+([a-c][12])(?:\s|$)/i.exec(" " + card.className + " ");
      var code = m ? m[1].toUpperCase() : "";
      if (!code) continue;
      var p = card.querySelector("p");
      if (!p) continue;
      var parts = p.textContent.split(" · ");
      if (parts.length < 2) continue;
      /* الرقم ممكن يبقى مش آخر جزء (بعده «N كتاب») — بنستبدل الجزء اللي شكله «N قصة» بس */
      var idx = -1;
      for (var k = parts.length - 1; k >= 0; k--) {
        if (/^\s*\d+\s*(قصة|قصتين)\s*$/.test(parts[k])) { idx = k; break; }
      }
      if (idx < 0) continue;
      parts[idx] = levelLabel(code);
      var want = parts.join(" · ");
      if (p.textContent !== want) p.textContent = want;
    }
  }

  /* ================= 5) الأرقام: المكتبة ================= */
  function patchLibSub() {
    var sub = document.getElementById("libSub");
    if (!sub || !window.LEVELS) return;
    var code = window.libLevel || "A1";
    var LV = null, i;
    for (i = 0; i < LEVELS.length; i++) if (LEVELS[i].code === code) LV = LEVELS[i];
    if (!LV) return;
    var nm = en() ? (EN_NAME[code] || LV.name) : LV.name;
    /* الرقم من الكروت اللي على الشاشة نفسها، مش من حساب */
    var drawn = drawnCount();
    /* نفس صيغة كارت المستوى: «40 قصة · 1 كتاب» — الرقمين لازم يتكلموا بنفس اللغة */
    var booksN = 0;
    try {
      var allB = allStories();
      for (var bi2 = 0; bi2 < allB.length; bi2++) {
        var sb = allB[bi2];
        if (sb && sb.level === code && !sb.imported && (sb.isBook || sb.book)) { booksN++; }
      }
    } catch (e2) {}
    var lineSub = code + " · " + nm + " · " + num(drawn || dataCount(code), "story");
    if (booksN > 0) {
      lineSub += " · " + (en() ? (booksN + (booksN === 1 ? " book" : " books")) : (booksN + " " + (booksN === 1 ? "كتاب" : "كتب")));
    }
    txt(sub, lineSub);
    /* عنوان شاشة المكتبة: «مكتبة متوسط» / «Intermediate library» */
    var ttl = document.getElementById("libTitle");
    if (ttl) txt(ttl, en() ? ((EN_NAME[code] || LV.name) + " library") : ("مكتبة " + LV.name));
  }

  /* ================= 6) الأرقام: بار «تحميل المستوى» ================= */
  function patchBars() {
    var hs = document.querySelectorAll(".hkx-bar h4");
    var i;
    for (i = 0; i < hs.length; i++) {
      var h = hs[i];
      var m = /([A-C][12])/.exec(h.textContent || "");
      if (!m) continue;
      var code = m[1];
      txt(h, (en() ? "Download level " : "تحميل المستوى ") + code + " · " + levelLabel(code));
    }
  }

  /* ================= 7) الأرقام: «حصص المستوى (N قصة)» ================= */
  function patchCovline() {
    var el = document.querySelector("#vocabCard .covline");
    if (!el) return;
    var code = window.vocabLevel || "A1";
    var cov = (typeof window.storyCoverage === "function") ? window.storyCoverage(code) : null;
    if (!cov) return;
    var label = levelLabel(code);
    var html = en()
      ? "📚 Level stories (" + label + ") cover <b>" + cov.covered + "</b> words from the list"
      : "📚 قصص المستوى (" + label + ") بتغطي <b>" + cov.covered + "</b> كلمة من الحصيلة";
    if (el.innerHTML !== html) el.innerHTML = html;
  }

  /* ================= 8) كروت القصص: عدّ عربي صح + شارة «كتاب» ================= */
  function setSpan(span, s) {
    if (!span) return;
    var icon = span.firstElementChild;
    if (icon && (icon.tagName === "I" || icon.tagName === "SVG")) {
      if (span.textContent.replace(icon.textContent, "") === s) return;
      var keep = icon.cloneNode(true);
      span.textContent = "";
      span.appendChild(keep);
      span.appendChild(document.createTextNode(" " + s));
    } else if (span.textContent !== s) {
      span.textContent = s;
    }
  }

  function patchStoryCards() {
    var cards = document.querySelectorAll("#libList .story");
    var i;
    for (i = 0; i < cards.length; i++) {
      var card = cards[i];
      var oc = card.getAttribute("onclick") || "";
      var m = /openStory\('([^']+)'\)/.exec(oc);
      if (!m) continue;
      var s = findStory(m[1]);
      if (!s) continue;

      var sentences = 0, k;
      for (k = 0; k < (s.chapters || []).length; k++) {
        sentences += (s.chapters[k].sentences || []).length;
      }
      var meta = card.querySelector(".meta");
      if (meta) {
        var sp = meta.querySelectorAll("span");
        if (sp[0]) setSpan(sp[0], "⏱ " + num(s.minutes || 0, "min"));
        if (sp[1]) setSpan(sp[1], num((s.chapters || []).length, "chap"));
        if (sp[2]) setSpan(sp[2], num(sentences, "sent"));
      }
      var chip = card.querySelector(".cover .chip");
      if (chip && isBook(s)) txt(chip, s.level + (en() ? " · book" : " · كتاب"));
    }
  }

  /* ================= 9) سطر «مجاني بالكامل» على الرئيسية ================= */
  function patchHint() {
    var hl = document.querySelector("#s-levels .hintline");
    if (!hl) return;
    var n = hl.lastChild;
    if (n && n.nodeType === 3) {
      var want = en() ? HINT.en : HINT.ar;
      if (n.nodeValue.replace(/\s+/g, " ").trim() !== want) n.nodeValue = want;
    }
  }

  /* الدليل بيقول «Review» والزرار في الشريط اسمه «مراجعة» */
  function patchGuide() {
    var g = document.getElementById("s-guide");
    if (!g || en() || !window.NodeFilter) return;
    var w = document.createTreeWalker(g, NodeFilter.SHOW_TEXT, null, false), n;
    while ((n = w.nextNode())) {
      if (n.nodeValue && n.nodeValue.indexOf("Review") > -1) {
        n.nodeValue = n.nodeValue.replace(/«Review»/g, "«مراجعة»").replace(/Review/g, "مراجعة");
      }
    }
  }

  function patchAboutHint() {
    var hl = document.querySelector("#s-about .hintline");
    if (!hl) return;
    txt(hl, en() ? HINT_ABOUT.en : HINT_ABOUT.ar);
  }

  /* ================= 10) شيت الشات: أسماء المستويات + السن ================= */
  function patchChat() {
    var body = document.getElementById("hkBody");
    if (!body) return;

    var chips = body.querySelectorAll(".hk-chip");
    var i;
    for (i = 0; i < chips.length; i++) {
      var code = chips[i].getAttribute("data-lv");
      if (!code || !window.LEVELS) continue;
      var name = "";
      for (var j = 0; j < LEVELS.length; j++) if (LEVELS[j].code === code) name = LEVELS[j].name;
      var small = chips[i].querySelector("small");
      if (name && small) txt(small, name);
    }

    var age = document.getElementById("hkAge");
    var note = body.querySelector(".hk-note");
    if (age && note) {
      var want = en()
        ? "We store your email (sign-in only) + a nickname you choose + your messages in the rooms. No real name, no phone, no photo. Chat rooms and accounts are 13+."
        : "بنحفظ الإيميل (للدخول) + اسم مستعار تختاره + رسايلك في الغرف. مفيش اسم حقيقي ولا رقم تليفون ولا صورة. والغرف والتسجيل من 13 سنة.";
      txt(note, want);
    }
  }

  /* ================= 11) منع التمرير الأفقي ================= */
  /* القارئ أحيانًا بيعمل scrollIntoView على كلمة فتزحّ الصفحة أفقيًا
     (RTL بتتحرك لـ -89px) وتفضل زايحة على الرئيسية. بنقفل المحور الأفقي. */
  function lockX() {
    try {
      if (document.documentElement.scrollLeft !== 0 || window.scrollX !== 0) {
        window.scrollTo(0, window.pageYOffset || 0);
      }
    } catch (e) {}
  }
  function injectCSS() {
    if (document.getElementById("hkcfCSS")) return;
    var st = document.createElement("style");
    st.id = "hkcfCSS";
    st.textContent = "html,body{overflow-x:hidden}" +
      "@supports (overflow:clip){html,body{overflow-x:clip}}";
    (document.head || document.documentElement).appendChild(st);
  }

  /* ================= 12) التشغيل ================= */
  function pass() {
    var jobs = [patchAbout, patchAboutHint, patchGuide, lockX, patchLevelCards, patchLibSub, patchBars, patchCovline, patchStoryCards, patchHint, patchChat];
    for (var i = 0; i < jobs.length; i++) {
      try { jobs[i](); } catch (e) { /* سطر واحد فشل ميعطّلش الباقي */ }
    }
  }

  function wrapGlobal(name, after) {
    var orig = window[name];
    if (typeof orig !== "function" || orig.__hkcf) return;
    var wrapped = function () {
      var r = orig.apply(this, arguments);
      try { after(); } catch (e) {}
      return r;
    };
    wrapped.__hkcf = 1;
    window[name] = wrapped;
  }
  function patchLibAll() { patchLibSub(); patchBars(); patchStoryCards(); }

  function boot() {
    injectCSS();
    pass();
    /* عشان الرقم يبقى صح من أول لحظة الرسم، مش بعد نص ثانية */
    wrapGlobal("renderLib", patchLibAll);
    wrapGlobal("openLevel", patchLibAll);
    wrapGlobal("renderVocab", patchCovline);
    wrapGlobal("renderLevels", patchLevelCards);
    try { window.addEventListener("load", function () { pass(); syncLib(); }); } catch (e) {}
    try { setTimeout(syncLib, 1800); } catch (e) {}
    /* أي رسم جديد في الصفحة (بار التحميل · شيت الشات · تبديل اللغة) */
    try {
      var t = null;
      new MutationObserver(function () {
        clearTimeout(t);
        t = setTimeout(pass, 120);
      }).observe(document.body, { childList: true, subtree: true, characterData: true });
    } catch (e) {}
    /* شبكة أمان: بيكتب بس لو النص اتغيّر */
    try { setInterval(pass, 900); } catch (e) {}
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();

  window.HKCopyFix = { version: V, pass: pass, levelLabel: levelLabel, levelStats: levelStats };
})();
