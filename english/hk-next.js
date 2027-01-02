/* حكايات — سلسلة القصص: بعد إتمام قصة، «القصة اللي بعدها» على طول بدون رجوع للمكتبة.
   آخر قصة في المستوى: اختبار المستوى (لو متاح) أو المستوى اللي بعده. */
(function () {
  /* نفس ترتيب المكتبة (hk-lib-v2.storiesOf): آخر نسخة من كل id،
     بدون المحتوى المرفوع والكتب والديالوجات. */
  function levelStories(st) {
    var all = window.STORIES || [], last = {}, i, out = [];
    for (i = 0; i < all.length; i++) { if (all[i] && all[i].id) last[all[i].id] = i; }
    for (i = 0; i < all.length; i++) {
      var s = all[i];
      if (!s || !s.id || last[s.id] !== i) continue;
      if (s.level !== st.level) continue;
      if (s.imported || s.isBook || s.book || s.kind === 'dialogue') continue;
      out.push(s);
    }
    return out;
  }

  function nextOf(st) {
    var list = levelStories(st);
    var i = list.findIndex(function (x) { return x.id === st.id; });
    if (i < 0) return { next: null, isLast: true };
    return { next: list[i + 1] || null, isLast: i === list.length - 1 };
  }

  function overlay(st) {
    var n = nextOf(st);
    var old = document.getElementById("hkNextWrap");
    if (old) old.remove();

    var wrap = document.createElement("div");
    wrap.id = "hkNextWrap";
    /* شيت صغير تحت، من غير تعتيم كامل: الاحتفال (XP والدقة والنجوم) لازم يبان.
       وبيظهر بعد ثانيتين عشان المستخدم يشوف إنجازه الأول. */
    wrap.style.cssText = "position:fixed;left:0;right:0;bottom:0;z-index:9999;background:transparent;display:flex;align-items:flex-end;justify-content:center;padding:10px 12px 14px;pointer-events:none";

    var card = document.createElement("div");
    card.style.cssText = "width:100%;max-width:420px;background:#101a20;border:1px solid rgba(31,191,160,.35);border-radius:18px;padding:12px 14px 12px;box-shadow:0 -6px 28px rgba(0,0,0,.42);pointer-events:auto";

    var title = document.createElement("div");
    title.style.cssText = "font-weight:800;font-size:18px;color:#EAF6F3;margin-bottom:6px;text-align:center";
    title.textContent = "خلصت «" + (st.titleAr || st.title) + "» ✓";

    var sub = document.createElement("div");
    sub.style.cssText = "font-size:13.5px;color:#8FB0AB;text-align:center;line-height:1.7;margin-bottom:14px";

    var primary = document.createElement("button");
    primary.style.cssText = "width:100%;padding:14px;border:0;border-radius:14px;background:#1FBFA0;color:#04120F;font-weight:800;font-size:15.5px;margin-bottom:8px";
    primary.id = "hkNextGo";

    var secondary = document.createElement("button");
    secondary.style.cssText = "width:100%;padding:12px;border:1px solid rgba(255,255,255,.16);border-radius:14px;background:transparent;color:#CFE7E2;font-weight:700;font-size:14px";
    secondary.id = "hkNextAlt";

    var auto = document.createElement("div");
    auto.style.cssText = "font-size:12px;color:#6F8C88;text-align:center;margin-top:10px";

    if (n.next) {
      sub.textContent = "القصة اللي بعدها جاهزة";
      primary.textContent = "القصة اللي بعدها: " + (n.next.titleAr || n.next.title) + " ›";
      secondary.textContent = "رجوع للمكتبة";
      primary.onclick = function () { wrap.remove(); if (typeof openStory === "function") openStory(n.next.id); };
      secondary.onclick = function () { wrap.remove(); if (typeof go === "function") go("s-lib"); };
    } else {
      sub.textContent = "دي آخر قصة في المستوى — تقدر تفتح اللي بعده";
      var hasTest = typeof HKLevelTest !== "undefined" && HKLevelTest && typeof HKLevelTest.open === "function";
      primary.textContent = hasTest ? "🧪 اختبار المستوى" : "المستوى اللي بعده ›";
      secondary.textContent = "رجوع للمكتبة";
      primary.onclick = function () {
        wrap.remove();
        if (hasTest) { try { HKLevelTest.open("test"); return; } catch (e) {} }
        if (typeof go === "function") go("s-path");
      };
      secondary.onclick = function () { wrap.remove(); if (typeof go === "function") go("s-lib"); };
    }

    card.appendChild(title);
    card.appendChild(sub);
    card.appendChild(primary);
    card.appendChild(secondary);
    card.appendChild(auto);
    wrap.appendChild(card);
    wrap.style.opacity = "0";
    document.body.appendChild(wrap);
    setTimeout(function () {
      try { wrap.style.transition = "opacity .25s ease"; wrap.style.opacity = "1"; } catch (e) {}
    }, 2000);

    /* مفيش انتقال تلقائي: المستخدم هو اللي يختار (كان بيفرض القصة اللي بعدها
       حتى لو اختار يراجع كلماته). الكارت بيقفل بأي اختيار أو ضغطة برّه. */
    auto.textContent = "خد وقتك — اختار لما تكون جاهز";
    var close = document.createElement("button");
    close.textContent = "✕";
    close.setAttribute("aria-label", "إغلاق");
    close.style.cssText = "position:absolute;top:8px;inset-inline-end:10px;background:transparent;border:0;color:#8FB0AB;font-size:16px;cursor:pointer";
    card.style.position = "relative";
    close.onclick = function () { wrap.remove(); };
    card.appendChild(close);
  }

  /* خلص قصة من أي مسار (قراءة / كلمات / كويز): علامة واحدة + كارت «القصة اللي بعدها» */
  var lastMarked = null, lastMarkedAt = 0;
  function markDone(id) {
    var st = (window.STORIES || []).filter(function (x) { return x && x.id === id; })[0];
    if (!st) return;
    /* مراقب النتيجة بينده كذا مرة لنفس الإتمام: علامة وكارت مرة واحدة */
    var nowMs = Date.now();
    if (lastMarked === id && nowMs - lastMarkedAt < 10000) return;
    lastMarked = id; lastMarkedAt = nowMs;
    try {
      if (!window.S) return;
      S.read = S.read || {}; S.pos = S.pos || {};
      S.read[id] = true;
      S.pos[id] = Math.max(0, (st.chapters ? st.chapters.length : 1) - 1);
      S.lastStory = id;
      save();
      if (typeof renderHome === "function") renderHome();
      if (typeof renderPath === "function") renderPath();
    } catch (e) {}
    overlay(st);
  }

  /* قصة خلصت قبل كده بتفتح من الأول، مش على آخر فصل */
  var _open = window.openStory;
  if (typeof _open === "function") {
    window.openStory = function (id) {
      var out = _open.apply(this, arguments);
      try {
        if (window.S && S.read && S.read[id] && window.R && R.story && R.story.id === id) {
          var last = R.story.chapters.length - 1;
          if (R.ch >= last) { R.ch = 0; if (typeof renderChapter === "function") renderChapter(); }
        }
      } catch (e) {}
      return out;
    };
  }

  /* شاشة نتيجة الدرس (كلمات/كويز) = القصة خلصت: نعرض «القصة اللي بعدها» */
  function watchResult() {
    var box = document.getElementById("resultArea");
    if (!box || box.__hkWatch) return;
    box.__hkWatch = 1;
    var mo = new MutationObserver(function () {
      var t = (box.textContent || "");
      if (t.indexOf("نتيجة الدرس") >= 0 || t.indexOf("من") >= 0 && t.indexOf("صح") >= 0) {
        var id = (window.LES && LES.story && LES.story.id) || (window.R && R.story && R.story.id);
        if (id) { setTimeout(function () { markDone(id); }, 1200); }
      }
    });
    mo.observe(box, { childList: true, subtree: true });
  }
  document.addEventListener("DOMContentLoaded", function () { setTimeout(watchResult, 1500); });
  setTimeout(watchResult, 2000);

  window.HKNext = { show: overlay, markDone: markDone, nextOf: nextOf };

  var _finish = window.onChapterFinished;
  if (typeof _finish === "function") {
    window.onChapterFinished = function () {
      var st = window.R && R.story;
      var last = st && st.chapters && st.chapters.length && R.ch >= st.chapters.length - 1;
      if (!last) return _finish.apply(this, arguments);
      /* آخر فصل: الإتمام والتصفيق بس لو القصة اتقرت/اتسمعت فعلًا أو المستخدم أكّد صراحة.
         التخطي لآخر فصل وتشغيله لوحده مش إكمال. */
      var genuine = (window.HKFUN && HKFUN.genuineStory && HKFUN.genuineStory(st)) ||
        window.__hkExplicitFinish === st.id;
      if (!genuine) {
        try {
          if (typeof toastMsg === 'function') toastMsg('وصلت لآخر فصل، بس لسه مخلصتش القصة — كمّل قراءة أو استماع 🦊');
          else if (typeof toast === 'function') toast('لسه مخلصتش القصة — كمّل قراءة أو استماع 🦊');
        } catch (e) {}
        return;
      }
      try {
        if (!window.S) throw new Error('no state');
        S.read = S.read || {}; S.pos = S.pos || {};
        S.read[st.id] = true;
        S.pos[st.id] = Math.max(0, st.chapters.length - 1);
        S.lastStory = st.id;
        save();
        if (typeof renderHome === "function") renderHome();
        if (typeof celebrate === "function") celebrate(20, "خلصت «" + (st.titleAr || st.title) + "»", 3);
      } catch (e) {}
      setTimeout(function () { overlay(st); }, 900);
    };
  }
})();
