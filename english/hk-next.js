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
    wrap.style.cssText = "position:fixed;inset:0;z-index:9999;background:rgba(8,12,16,.82);display:flex;align-items:flex-end;justify-content:center;padding:16px;backdrop-filter:blur(3px)";

    var card = document.createElement("div");
    card.style.cssText = "width:100%;max-width:460px;background:#101a20;border:1px solid rgba(31,191,160,.35);border-radius:20px;padding:18px 16px 16px;box-shadow:0 -8px 40px rgba(0,0,0,.5)";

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
      primary.onclick = function () { wrap.remove(); openStory(n.next.id); };
      secondary.onclick = function () { wrap.remove(); go("s-lib"); };
    } else {
      sub.textContent = "دي آخر قصة في المستوى — تقدر تفتح اللي بعده";
      var hasTest = typeof HKLevelTest !== "undefined" && HKLevelTest && typeof HKLevelTest.open === "function";
      primary.textContent = hasTest ? "🧪 اختبار المستوى" : "المستوى اللي بعده ›";
      secondary.textContent = "رجوع للمكتبة";
      primary.onclick = function () {
        wrap.remove();
        if (hasTest) { try { HKLevelTest.open("test"); return; } catch (e) {} }
        go("s-path");
      };
      secondary.onclick = function () { wrap.remove(); go("s-lib"); };
    }

    card.appendChild(title);
    card.appendChild(sub);
    card.appendChild(primary);
    card.appendChild(secondary);
    card.appendChild(auto);
    wrap.appendChild(card);
    document.body.appendChild(wrap);

    /* انتقال تلقائي بعد ٧ ثواني لو المستخدم سابه (بس لو في قصة بعدها) */
    if (n.next) {
      var left = 7;
      var tick = function () {
        auto.textContent = "هيفتح لوحده بعد " + left + " ثانية — أو دوس الزرار";
        if (left <= 0) { clearInterval(t); wrap.remove(); openStory(n.next.id); return; }
        left--;
      };
      tick();
      var t = setInterval(tick, 1000);
      wrap.addEventListener("click", function (e) { if (e.target === wrap) { clearInterval(t); wrap.remove(); } });
    }
  }

  var _finish = window.onChapterFinished;
  if (typeof _finish === "function") {
    window.onChapterFinished = function () {
      var st = window.R && R.story;
      var last = st && R.ch >= st.chapters.length - 1;
      if (!last) return _finish.apply(this, arguments);
      /* آخر فصل: نسجّل الإتمام بنفسنا ونعرض السلسلة بدل ما نروح لصفحة الكلمات */
      try {
        S.read[st.id] = true;
        S.pos[st.id] = st.chapters.length;
        S.lastStory = st.id;
        save();
        if (typeof renderHome === "function") renderHome();
        if (typeof celebrate === "function") celebrate(20, "خلصت «" + (st.titleAr || st.title) + "»", 3);
      } catch (e) {}
      setTimeout(function () { overlay(st); }, 900);
    };
  }
})();
