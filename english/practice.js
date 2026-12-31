/* ============ حكايات — التدريب (practice) ============
   اختبار كلمات لكل درس · (بعدها) تحديد المستوى والمراجعة المتباعدة
   مستقل تمامًا: مش بيلمس ملفات التطبيق، وبيحفظ تقدمه في مفتاح localStorage لوحده. */
(function () {
  "use strict";

  var KEY = "hk_practice_v1";
  var DAY = 86400000;

  function def() {
    return { srs: {}, placement: null, stats: { quizzes: 0, answered: 0, correct: 0, reviews: 0 }, last: null };
  }
  function load() {
    try {
      var o = JSON.parse(localStorage.getItem(KEY) || "{}") || {};
      var d = def();
      for (var k in d) { if (!(k in o) || o[k] == null) o[k] = d[k]; }
      return o;
    } catch (e) { return def(); }
  }
  var PS = load();
  function save() { try { localStorage.setItem(KEY, JSON.stringify(PS)); } catch (e) {} }

  /* ---------- أدوات ---------- */
  function stories() {
    return (typeof window.STORIES !== "undefined" && Array.isArray(window.STORIES)) ? window.STORIES : [];
  }
  function levels() {
    var L = window.LEVELS;
    if (Array.isArray(L) && L.length) return L;
    return [{ code: "A1", name: "مبتدئ" }, { code: "A2", name: "ما قبل المتوسط" }, { code: "B1", name: "متوسط" }];
  }
  function nrm(w) { return String(w == null ? "" : w).replace(/[\u2019]/g, "'").toLowerCase().trim(); }
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  /* أي نص لاتيني جوّه جملة عربية يتلفّ في bdi عشان الأقواس والاتجاه */
  function lat(s) { return '<bdi dir="ltr">' + esc(s) + "</bdi>"; }
  function say(w) { if (typeof window.speak === "function") { try { window.speak(w, "en-US", 0.85); } catch (e) {} } }
  function toast(m) { if (typeof window.toast === "function") { try { window.toast(m); } catch (e) {} } }
  function shuffle(a) {
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }

  /* ---------- كلمات الدرس ---------- */
  function keyWords(st) {
    var out = [], seen = {};
    (st.key || []).forEach(function (k) {
      if (!k || !k.w) return;
      var key = nrm(k.w);
      if (!key || seen[key]) return;
      var ar = k.ar || (st.gloss && st.gloss[key]) || "";
      if (!ar) return;
      seen[key] = 1;
      out.push({ en: String(k.w), ar: String(ar), key: key });
    });
    return out;
  }
  function wordsOf(st) {
    var out = [], seen = {};
    function add(en, ar) {
      var k = nrm(en);
      if (!k || !ar || seen[k]) return;
      seen[k] = 1;
      out.push({ en: String(en), ar: String(ar), key: k });
    }
    (st.key || []).forEach(function (k) {
      if (k && k.w) add(k.w, k.ar || (st.gloss && st.gloss[nrm(k.w)]) || "");
    });
    if (out.length < 6 && st.gloss) {
      Object.keys(st.gloss).forEach(function (w) { add(w, st.gloss[w]); });
    }
    return out;
  }

  /* بنك المعاني: كلمات كل القصص + حصيلة المستويات — للاختيارات الغلط */
  var POOL = null;
  function pool() {
    if (POOL) return POOL;
    var arr = [];
    stories().forEach(function (st) {
      (st.key || []).forEach(function (k) { if (k && k.w && k.ar) arr.push({ en: k.w, ar: k.ar }); });
    });
    if (window.VOCAB) {
      levels().forEach(function (L) {
        (window.VOCAB[L.code] || []).forEach(function (p) {
          if (p && p[0] && p[1]) arr.push({ en: p[0], ar: p[1] });
        });
      });
    }
    POOL = arr;
    return POOL;
  }

  function takeDistinct(list, n, field, skip) {
    var out = [], used = {};
    used[nrm(skip)] = 1;
    shuffle(list.slice()).forEach(function (x) {
      if (out.length >= n) return;
      var t = nrm(x[field]);
      if (!t || used[t]) return;
      used[t] = 1;
      out.push(x);
    });
    return out;
  }

  /* ---------- بناء اختبار 5 أسئلة من كلمات درس ---------- */
  function buildQuiz(st) {
    var ws = keyWords(st);
    if (ws.length < 4) ws = wordsOf(st);
    if (ws.length < 4) return null;
    var picked = shuffle(ws.slice()).slice(0, Math.min(5, ws.length));
    var bank = pool();
    var items = [];
    picked.forEach(function (w, i) {
      var en2ar = (i % 2 === 0); /* نص الكلمات معنى، والنص التاني كلمة */
      var others = bank.filter(function (x) { return nrm(x.ar) !== nrm(w.ar) && nrm(x.en) !== w.key; });
      var picks = takeDistinct(others, 2, en2ar ? "ar" : "en", en2ar ? w.ar : w.en);
      var opts = picks.map(function (p) { return en2ar ? p.ar : p.en; });
      opts.push(en2ar ? w.ar : w.en);
      shuffle(opts);
      items.push({
        dir: en2ar ? "en2ar" : "ar2en",
        en: w.en,
        ar: w.ar,
        key: w.key,
        options: opts,
        answer: opts.indexOf(en2ar ? w.ar : w.en)
      });
    });
    return { storyId: st.id, title: st.title, titleAr: st.titleAr || st.title, level: st.level, items: items, i: 0, correct: 0, wrong: [] };
  }

  /* ---------- المراجعة المتباعدة (1 / 3 / 7 أيام) ---------- */
  function srsWrong(en, ar) {
    var k = nrm(en);
    if (!k) return;
    var cur = PS.srs[k];
    if (!cur) PS.srs[k] = { en: en, ar: ar || "", box: 1, due: Date.now() + DAY, wrong: 1, right: 0, at: Date.now() };
    else { cur.wrong = (cur.wrong || 0) + 1; cur.box = 1; cur.due = Date.now() + DAY; if (ar && !cur.ar) cur.ar = ar; }
    save();
  }
  function srsRight(en) {
    var cur = PS.srs[nrm(en)];
    if (!cur) return;
    cur.right = (cur.right || 0) + 1;
    cur.box = Math.min(4, (cur.box || 1) + 1);
    var days = cur.box >= 4 ? null : (cur.box === 2 ? 3 : cur.box === 3 ? 7 : 1);
    cur.due = Date.now() + (days == null ? 3650 * DAY : days * DAY);
    save();
  }
  function dueNow() {
    var now = Date.now(), out = [];
    Object.keys(PS.srs).forEach(function (k) {
      var w = PS.srs[k];
      if (w && w.box < 4 && w.due <= now) out.push(w);
    });
    return out.sort(function (a, b) { return a.due - b.due; });
  }

  /* ---------- هيكل الواجهة ---------- */
  var UI = null;
  function shell() {
    if (UI) return UI;
    var fab = document.createElement("button");
    fab.type = "button";
    fab.className = "hkp-fab";
    fab.id = "hkpFab";
    fab.setAttribute("aria-label", "التدريب: اختبار كلمات ومراجعة");
    fab.innerHTML = '<span class="hkp-ic">✎</span><span>تدريب</span><span class="hkp-badge" id="hkpBadge" hidden>0</span>';
    fab.addEventListener("click", open);

    var bg = document.createElement("div");
    bg.className = "hkp-bg";
    bg.id = "hkpBg";
    bg.addEventListener("click", function (e) { if (e.target === bg) { close(); } });

    var sheet = document.createElement("div");
    sheet.className = "hkp-sheet";
    sheet.id = "hkpSheet";
    sheet.setAttribute("role", "dialog");
    sheet.setAttribute("aria-modal", "true");
    sheet.innerHTML =
      '<div class="hkp-head">' +
        '<div class="hkp-title" id="hkpTitle">التدريب<small id="hkpSubTitle">اختبار كلمات لكل درس</small></div>' +
        '<button type="button" class="hkp-x" id="hkpX" aria-label="إغلاق">✕</button>' +
      "</div>" +
      '<div class="hkp-body" id="hkpBody"></div>';

    document.body.appendChild(bg);
    document.body.appendChild(sheet);
    document.body.appendChild(fab);
    /* أزرار الشيت كانت بتضيع: أي إعادة رسم بتشيل الهاندلر المباشر، وأي
       هاندلر عام على المستند بيقفل الشيت في نفس الضغطة. المستمع ده بيشتغل
       في مرحلة capture وبيمنع الانتشار، فالصفوف بتفتح اللي المفروض تفتحه. */
    document.addEventListener("click", function (e) {
      var t = e.target;
      if (!t || !t.closest) { return; }
      if (!t.closest("#hkpSheet")) { return; }
      var el = t.closest("[data-act],[data-lv],[data-story]");
      if (!el) { return; }
      e.preventDefault();
      e.stopPropagation();
      if (el.disabled) { return; }
      var a = el.getAttribute("data-act");
      if (a) {
        if (a === "wordtest") { renderPick(); }
        else if (a === "placement") { startPlacement(); }
        else if (a === "review") { renderReview(); }
        return;
      }
      var lv = el.getAttribute("data-lv");
      if (lv) { LV = lv; renderPick(); return; }
      var sid = el.getAttribute("data-story");
      if (sid) {
        /* الليستة بتترسم قبل ما القصص توصل أحياناً: الضغطة البدري كانت بتقفل
           الشيت من غير أي حاجة — بنقول «ثانية» ونرجّع الليستة. */
        if (!stories().length) {
          toast("الليستة لسه بتحمّل — جرّب بعد ثانية");
          setTimeout(function () { try { renderPick(); } catch (e) {} }, 500);
          return;
        }
        startQuiz(sid); return;
      }
    }, true);
    /* نسخ ثابتة جوه الصفحة (مش عايمة): المسار والمكتبة. الزرار العايم بيقعد فوق الكروت على الشاشة الضيقة */
    (function mountPathButton(){
      function mk(id, txtAr, txtEn){
        var b=document.createElement('button');
        b.type='button'; b.id=id; b.className='hkp-pathbtn';
        var EN=false; try{ EN = document.body.classList.contains('hk-en') || String(localStorage.getItem('hk_lang_v1')||'').toLowerCase()==='en'; }catch(e){}
        b.innerHTML='<span class="hkp-ic">✎</span><span>'+(EN?txtEn:txtAr)+'</span>';
        b.addEventListener('click', open);
        return b;
      }
      function put(){
        try{
          var EN=false; try{ EN = document.body.classList.contains('hk-en'); }catch(e){}
          var wrap=document.querySelector('#s-path .pathwrap');
          if(wrap && !document.getElementById('hkpPathBtn')){
            var b=mk('hkpPathBtn','تدريب: اختبار كلمات ومراجعة','Practice: word test and review');
            var mascot=wrap.querySelector('.mascotrow');
            if(mascot) wrap.insertBefore(b, mascot); else wrap.appendChild(b);
          }
          var lib=document.querySelector('#s-lib .wrap#libList');
          if(lib && !document.getElementById('hkpLibBtn')){
            var b2=mk('hkpLibBtn','تدريب: اختبار كلمات ومراجعة','Practice: word test and review');
            b2.style.margin='4px 0 14px';
            lib.parentNode.insertBefore(b2, lib);
          }
        }catch(e){}
      }
      put();
      setTimeout(put, 1200);
      setTimeout(put, 3000);
      /* المكتبة بتترسم بعد كده كمان (فلترة/تحديث) */
      document.addEventListener('click', function(){ setTimeout(put, 400); }, true);
    })();

    sheet.querySelector("#hkpX").addEventListener("click", close);
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });

    UI = { fab: fab, bg: bg, sheet: sheet, body: sheet.querySelector("#hkpBody"), title: sheet.querySelector("#hkpTitle"), sub: sheet.querySelector("#hkpSubTitle"), badge: fab.querySelector("#hkpBadge") };
    paintBadge();
    return UI;
  }
  /* الزرار العائم يختفي في الشاشات المليانة (القارئ والتمارين) عشان م يغطّيش أزرارها */
  var HIDE_ON = { "s-read": 1, "s-ex": 1, "s-quiz": 1, "s-result": 1, "s-celebrate": 1, "s-intro": 1, "s-talk": 1, "s-levels": 1, "s-words": 1, "s-cards": 1 };
  function syncFab() {
    if (!UI) return;
    var cur = window.current || "";
    if (!cur) { var se = document.querySelector(".screen.on"); cur = se ? se.id : ""; }
    UI.fab.hidden = !!HIDE_ON[cur];
  }
  function paintBadge() {
    if (!UI) return;
    syncFab();
    var n = dueNow().length;
    UI.badge.textContent = n > 99 ? "99+" : String(n);
    UI.badge.hidden = n === 0;
  }
  function open() {
    shell();
    UI.bg.classList.add("on");
    UI.sheet.classList.add("on");
    document.documentElement.style.overflow = "hidden";
    renderHome();
  }
  function close() {
    if (!UI) return;
    UI.bg.classList.remove("on");
    UI.sheet.classList.remove("on");
    document.documentElement.style.overflow = "";
  }
  function head(t, s) {
    if (!UI) return;
    UI.title.childNodes[0].nodeValue = t;
    UI.sub.textContent = s || "";
  }
  function body(html) { if (UI) UI.body.innerHTML = html; }

  /* ---------- الشاشة الرئيسية ---------- */
  var Q = null, LV = "all";

  function renderHome() {
    head("التدريب", "اختبر كلمات الدرس، وحدّد مستواك، وراجع اللي غلطت فيه");
    var due = dueNow().length;
    var h = "";
    h += '<div class="hkp-sub">التقدم كله محفوظ على جهازك. الاختبار 5 أسئلة من كلمات الدرس نفسه.</div>';
    h += tile("wordtest", "✎", "اختبار كلمات الدرس", "اختار درس واختبر 5 كلمات منه — تصحيح فوري ونتيجة");
    h += tile("placement", "◎", "اختبار تحديد المستوى", PS.placement ? ("مستواك الحالي: " + PS.placement.level + " · تقدر تعيده") : "20 سؤال من A1 لـ C2 يقولك تبدأ منين");
    h += tile("review", "🔁", "المراجعة المتباعدة", due ? (due + " كلمة مستنية المراجعة دلوقتي") : "الكلمات اللي بتغلط فيها بترجع بعد 1 و3 و7 أيام");
    if (PS.stats.quizzes) {
      h += '<div class="hkp-card hkp-row"><div class="hkp-grow"><div class="hkp-en" style="font-size:13.5px">اختباراتك: ' + PS.stats.quizzes +
        '</div><div class="hkp-ar">' + PS.stats.correct + " صح من " + PS.stats.answered + " سؤال</div></div>" +
        '<span class="hkp-chip g">' + (PS.stats.answered ? Math.round(PS.stats.correct / PS.stats.answered * 100) : 0) + "%</span></div>";
    }
    h += '<div class="hkp-foot">حكايات · علم ببساطة</div>';
    body(h);
  }
  function tile(act, ic, t, s) {
    return '<button type="button" class="hkp-tile" data-act="' + act + '">' +
      '<span class="hkp-tile-ic">' + ic + "</span>" +
      '<span class="hkp-tile-t"><b>' + esc(t) + "</b><span>" + esc(s) + "</span></span>" +
      '<span class="hkp-arrow">‹</span></button>';
  }
  function bindHome() {
    if (!UI) return;
    UI.body.querySelectorAll("[data-act]").forEach(function (b) {
      b.addEventListener("click", function () {
        var a = b.getAttribute("data-act");
        if (a === "wordtest") renderPick();
        else if (a === "placement") startPlacement();
        else if (a === "review") renderReview();
      });
    });
  }

  /* ---------- اختيار الدرس ---------- */
  function renderPick() {
    head("اختبار كلمات الدرس", "5 أسئلة من كلمات الدرس نفسه");
    var all = stories();
    if (!all.length) {
      body('<div class="hkp-empty">القصص لسه بتحمّل… جرّب تاني بعد ثانية.</div>');
      setTimeout(function () { try { if (!document.querySelector('#hkpBody [data-story]')) { renderPick(); } } catch (e) {} }, 450);
      return;
    }
    var lvls = levels().map(function (L) { return L.code; });
    var h = '<div class="hkp-levelrow">' + '<button type="button" class="hkp-lv' + (LV === "all" ? " on" : "") + '" data-lv="all">كل المستويات</button>';
    lvls.forEach(function (c) { h += '<button type="button" class="hkp-lv' + (LV === c ? " on" : "") + '" data-lv="' + esc(c) + '">' + esc(c) + "</button>"; });
    h += "</div>";

    var seen = {}, uniq = [];
    all.forEach(function (s) { if (!s || !s.id) { return; } if (seen[s.id]) { return; } seen[s.id] = 1; uniq.push(pickStory(s.id)); });
    var list = uniq.filter(function (s) { return s && (LV === "all" || s.level === LV); });
    h += '<div class="hkp-sub">' + list.length + " درس متاح</div>";
    list.forEach(function (s) {
      var kk = keyWords(s).length, ww = (typeof wordsOf === 'function' ? wordsOf(s).length : 0);
      var n = Math.min(5, Math.max(kk, ww, 4));
      h += '<button type="button" class="hkp-card hkp-tile" style="margin-bottom:9px" data-story="' + esc(s.id) + '">' +
        '<span class="hkp-tile-t"><b>' + lat(s.title) + "</b>" +
        '<span>' + esc(s.titleAr || "") + "</span></span>" +
        '<span class="hkp-chip">' + esc(s.level || "") + "</span>" +
        '<span class="hkp-due">' + (s.hasText === 0 ? "بينزل…" : n + " أسئلة") + "</span></button>";
    });
    body(h);
  }

  /* ---------- تشغيل الاختبار ---------- */
  /* القصة ممكن تكون موجودة مرتين في STORIES: stub من غير chapters الأول
     والنسخة الكاملة بعده. بنختار اللي فيها فصول، وإلا الاختبار بيتبني من stub. */
  function pickStory(storyId) {
    var list = stories().filter(function (s) { return s.id === storyId; });
    for (var i = 0; i < list.length; i++) { if (list[i].chapters && list[i].chapters.length) { return list[i]; } }
    return list[0] || null;
  }
  function startQuiz(storyId, tries) {
    var st = pickStory(storyId);
    if (!st) { toast("الدرس مش موجود"); return; }
    /* النص ممكن يكون لسه ما نزلش (كان بينزل A1 بس). بنجيب مستوى الدرس
       ونحاول تاني بدل ما نقول «مفيش كلمات» وهو موجود. */
    tries = tries || 0;
    if (st.hasText === 0 && tries < 2 && window.HKStoryLoader && HKStoryLoader.load) {
      toast("بنجهّز الدرس…");
      HKStoryLoader.load(st.level, function () { startQuiz(storyId, tries + 1); });
      return;
    }
    var q = buildQuiz(st);
    if (!q) { toast("الدرس ده مفيهوش كلمات كفاية للاختبار"); return; }
    Q = q;
    renderQuiz();
  }

  function renderQuiz() {
    if (!Q) { renderHome(); return; }
    head("اختبار: " + (Q.titleAr || Q.title), Q.level + " · 5 أسئلة");
    var it = Q.items[Q.i];
    var pct = Math.round((Q.i / Q.items.length) * 100);
    var h = '<div class="hkp-bar"><i style="width:' + pct + '%"></i></div>';
    h += '<div class="hkp-meta"><span>سؤال <b>' + (Q.i + 1) + "</b> من " + Q.items.length + "</span><span>✓ <b>" + Q.correct + "</b></span></div>";

    if (it.dir === "en2ar") {
      h += '<div class="hkp-q">إيه معنى الكلمة دي؟<span class="hkp-big">' + lat(it.en) + "</span></div>";
      h += '<div class="hkp-qsub">اختار المعنى العربي الصح</div>';
    } else {
      h += '<div class="hkp-q">أنهي كلمة إنجليزي معناها:<span class="hkp-big">' + esc(it.ar) + "</span></div>";
      h += '<div class="hkp-qsub">اختار الكلمة الصح</div>';
    }
    it.options.forEach(function (o, i) {
      var txt = it.dir === "en2ar" ? esc(o) : lat(o);
      h += '<button type="button" class="hkp-opt" data-i="' + i + '"><span class="hkp-mark"></span><span class="hkp-grow">' + txt + "</span></button>";
    });
    h += '<div id="hkpFb"></div><div id="hkpNext"></div>';
    body(h);

    UI.body.querySelectorAll(".hkp-opt").forEach(function (b) {
      b.addEventListener("click", function () { answer(parseInt(b.getAttribute("data-i"), 10)); });
    });
  }

  function answer(i) {
    var it = Q.items[Q.i];
    var ok = i === it.answer;
    var opts = UI.body.querySelectorAll(".hkp-opt");
    opts.forEach(function (b, idx) {
      b.disabled = true;
      if (idx === it.answer) { b.classList.add("hkp-ok"); b.querySelector(".hkp-mark").textContent = "✓"; }
      else if (idx === i) { b.classList.add("hkp-bad"); b.querySelector(".hkp-mark").textContent = "✕"; }
      else b.classList.add("hkp-dim");
    });
    PS.stats.answered++;
    if (ok) { Q.correct++; PS.stats.correct++; }
    else { Q.wrong.push({ en: it.en, ar: it.ar }); srsWrong(it.en, it.ar); }
    save();
    say(it.en);

    var fb = document.getElementById("hkpFb");
    if (fb) {
      fb.innerHTML = '<div class="hkp-fb ' + (ok ? "hkp-good" : "hkp-bad") + '">' +
        '<span class="hkp-fbt">' + (ok ? "✓ صح" : "✗ مش صح") + "</span>" +
        "<span>" + lat(it.en) + " = " + esc(it.ar) + "</span>" +
        (ok ? "" : '<span class="hkp-fbm"><br>اتضافت للمراجعة — هترجعلك بكرة.</span>') + "</div>";
    }
    var last = Q.i >= Q.items.length - 1;
    var nx = document.getElementById("hkpNext");
    if (nx) {
      nx.innerHTML = '<button type="button" class="hkp-btn" id="hkpGo">' + (last ? "شوف النتيجة" : "السؤال اللي بعده") + "</button>";
      document.getElementById("hkpGo").addEventListener("click", function () {
        if (last) { renderResult(); } else { Q.i++; renderQuiz(); }
      });
    }
    paintBadge();
  }

  function renderResult() {
    try { if (window.HKSTREAK) { HKSTREAK.mark(); } } catch (e) {}
    var total = Q.items.length, c = Q.correct;
    var pct = Math.round((c / total) * 100);
    head("نتيجة الاختبار", Q.titleAr || Q.title);
    var msg = c === total ? "ممتاز! كل الإجابات صح." : (c >= Math.ceil(total * 0.6) ? "كويس، شوية مراجعة وتثبت." : "محتاج مراجعة، والكلمات الصعبة اتسجلت.");
    var h = '<div class="hkp-card hkp-score"><div class="n"><bdi dir="ltr">' + c + " / " + total + "</bdi></div>" +
      '<div class="t">' + pct + "% · " + esc(msg) + "</div></div>";
    if (Q.wrong.length) {
      h += '<div class="hkp-sub" style="margin-top:6px">الكلمات اللي غلطت فيها</div>';
      Q.wrong.forEach(function (w) {
        h += '<div class="hkp-card hkp-row"><div class="hkp-grow"><div class="hkp-en">' + lat(w.en) + '</div><div class="hkp-ar">' + esc(w.ar) + "</div></div>" +
          '<button type="button" class="hkp-spk" data-say="' + esc(w.en) + '">🔊</button></div>';
      });
    }
    h += '<button type="button" class="hkp-btn" id="hkpAgain">اختبار تاني لنفس الدرس</button>';
    h += '<button type="button" class="hkp-btn2" id="hkpOther">اختار درس تاني</button>';
    h += '<button type="button" class="hkp-btn3" id="hkpHome">رجوع للتدريب</button>';
    body(h);
    PS.stats.quizzes++;
    PS.last = { story: Q.storyId, at: Date.now(), score: c, total: total };
    save();
    paintBadge();
    document.getElementById("hkpAgain").addEventListener("click", function () { startQuiz(Q.storyId); });
    document.getElementById("hkpOther").addEventListener("click", renderPick);
    document.getElementById("hkpHome").addEventListener("click", renderHome);
    UI.body.querySelectorAll("[data-say]").forEach(function (b) {
      b.addEventListener("click", function () { say(b.getAttribute("data-say")); });
    });
  }

  /* ---------- اختبار تحديد المستوى ---------- */
  var PLQ = [
    { lv: "A1", q: "She ___ a teacher.", o: ["is", "are", "am"], a: 0, why: "مع she / he / it بنستخدم is." },
    { lv: "A1", q: "I have two ___.", o: ["brother", "brothers", "brother's"], a: 1, why: "بعد الأرقام الاسم بيبقى جمع: two brothers." },
    { lv: "A1", q: "What does “hungry” mean?", o: ["جعان", "عطشان", "نايم"], a: 0, why: "hungry = جعان، thirsty = عطشان." },
    { lv: "A1", q: "We ___ to school every day.", o: ["go", "goes", "going"], a: 0, why: "مع we بنستخدم الفعل زي ما هو: we go." },
    { lv: "A1", q: "___ is your name?", o: ["What", "Who", "Where"], a: 0, why: "بنسأل عن الاسم بـ What." },
    { lv: "A2", q: "I ___ in Cairo since 2019.", o: ["live", "have lived", "lived"], a: 1, why: "مع since بنستخدم المضارع التام: have lived." },
    { lv: "A2", q: "If it rains, we ___ at home.", o: ["stay", "will stay", "stayed"], a: 1, why: "الشرط الأول: if + مضارع، والنتيجة will + فعل." },
    { lv: "A2", q: "“Borrow” means:", o: ["يستلف", "يُقرض", "يشتري"], a: 0, why: "borrow = يستلف، lend = يُقرض." },
    { lv: "A2", q: "She is ___ than her sister.", o: ["tall", "taller", "tallest"], a: 1, why: "مع than بنستخدم المقارنة: taller." },
    { lv: "A2", q: "I'm looking ___ my keys.", o: ["for", "after", "at"], a: 0, why: "look for = يدوّر على حاجة." },
    { lv: "B1", q: "By the time we arrived, the film ___.", o: ["started", "had started", "has started"], a: 1, why: "حدث قبل حدث ماضي تاني: had started." },
    { lv: "B1", q: "He said he ___ finish the report by Friday.", o: ["will", "would", "would have"], a: 1, why: "كلام غير مباشر: will بتتحول would." },
    { lv: "B1", q: "“Reliable” is closest in meaning to:", o: ["dependable", "expensive", "talkative"], a: 0, why: "reliable = dependable = تعتمد عليه." },
    { lv: "B1", q: "The meeting was put ___ until Monday.", o: ["off", "out", "up"], a: 0, why: "put off = يأجّل." },
    { lv: "B1", q: "Despite ___ hard, he didn't pass.", o: ["study", "studying", "studied"], a: 1, why: "بعد despite بنستخدم اسم/فعل + ing." },
    { lv: "B2", q: "The proposal was turned ___ because of the budget.", o: ["down", "off", "up"], a: 0, why: "turn down = يرفض." },
    { lv: "B2", q: "Hardly ___ the room when the phone rang.", o: ["he had entered", "had he entered", "he entered"], a: 1, why: "بعد Hardly في أول الجملة بنقلب الترتيب: had he entered." },
    { lv: "C1", q: "“Ambiguous” most nearly means:", o: ["open to more than one meaning", "extremely clear", "carefully planned"], a: 0, why: "ambiguous = له أكتر من معنى / غامض." },
    { lv: "C1", q: "Had I known, I ___ differently.", o: ["would act", "would have acted", "acted"], a: 1, why: "الشرط الثالث: had + التالت، والنتيجة would have + التالت." },
    { lv: "C2", q: "The committee's decision was tantamount ___ a rejection.", o: ["to", "for", "of"], a: 0, why: "tantamount to = بيعادل / زي." }
  ];
  var PL = null;

  function startPlacement() {
    PL = { i: 0, correct: 0, band: { A1: 0, A2: 0, B1: 0 } };
    renderPlQ();
  }

  function renderPlQ() {
    head("اختبار تحديد المستوى", PLQ.length + " سؤال من A1 لـ C2 — مش محتاج تجيب كل حاجة صح");
    var it = PLQ[PL.i];
    var pct = Math.round((PL.i / PLQ.length) * 100);
    var h = '<div class="hkp-bar"><i style="width:' + pct + '%"></i></div>';
    h += '<div class="hkp-meta"><span>سؤال <b>' + (PL.i + 1) + "</b> من " + PLQ.length + '</span><span class="hkp-chip">' + esc(it.lv) + "</span></div>";
    h += '<div class="hkp-q">' + lat(it.q) + "</div>";
    h += '<div class="hkp-qsub">اختار الإجابة الصح</div>';
    it.o.forEach(function (o, i) {
      var txt = /[\u0600-\u06FF]/.test(o) ? esc(o) : lat(o);
      h += '<button type="button" class="hkp-opt" data-i="' + i + '"><span class="hkp-mark"></span><span class="hkp-grow">' + txt + "</span></button>";
    });
    h += '<div id="hkpFb"></div><div id="hkpNext"></div>';
    body(h);
    UI.body.querySelectorAll(".hkp-opt").forEach(function (b) {
      b.addEventListener("click", function () { plAnswer(parseInt(b.getAttribute("data-i"), 10)); });
    });
  }

  function plAnswer(i) {
    var it = PLQ[PL.i];
    var ok = i === it.a;
    var opts = UI.body.querySelectorAll(".hkp-opt");
    opts.forEach(function (b, idx) {
      b.disabled = true;
      if (idx === it.a) { b.classList.add("hkp-ok"); b.querySelector(".hkp-mark").textContent = "✓"; }
      else if (idx === i) { b.classList.add("hkp-bad"); b.querySelector(".hkp-mark").textContent = "✕"; }
      else b.classList.add("hkp-dim");
    });
    if (ok) { PL.correct++; PL.band[it.lv]++; }
    var fb = document.getElementById("hkpFb");
    if (fb) {
      fb.innerHTML = '<div class="hkp-fb ' + (ok ? "hkp-good" : "hkp-bad") + '">' +
        '<span class="hkp-fbt">' + (ok ? "✓ صح" : "✗ الإجابة الصح: " + esc(it.o[it.a])) + "</span>" +
        '<span class="hkp-fbm">' + esc(it.why) + "</span></div>";
    }
    var last = PL.i >= PLQ.length - 1;
    var nx = document.getElementById("hkpNext");
    if (nx) {
      nx.innerHTML = '<button type="button" class="hkp-btn" id="hkpGo">' + (last ? "شوف مستواك" : "السؤال اللي بعده") + "</button>";
      document.getElementById("hkpGo").addEventListener("click", function () {
        if (last) renderPlResult(); else { PL.i++; renderPlQ(); }
      });
    }
  }

  function suggestLevel(band) {
    if (band.A1 >= 4 && band.A2 >= 3 && band.B1 >= 3) return "B1";
    if (band.A1 >= 3 && band.A2 >= 3) return "A2";
    return "A1";
  }

  function renderPlResult() {
    try { if (window.HKSTREAK) { HKSTREAK.mark(); } } catch (e) {}
    var lv = suggestLevel(PL.band);
    head("نتيجة تحديد المستوى", "المستوى اللي تبدأ منه");
    var names = { A1: "مبتدئ", A2: "ما قبل المتوسط", B1: "متوسط" };
    var h = '<div class="hkp-card hkp-score"><div class="n"><bdi dir="ltr">' + lv + "</bdi></div>" +
      '<div class="t">' + esc(names[lv] || "") + " · " + PL.correct + " من " + PLQ.length + " صح</div></div>";
    h += '<div class="hkp-sub">تفصيل الأسئلة</div>';
    ["A1", "A2", "B1"].forEach(function (c) {
      var n = PL.band[c];
      h += '<div class="hkp-card hkp-row"><div class="hkp-grow"><div class="hkp-en" style="font-size:13.5px">أسئلة ' + c + '</div></div>' +
        '<span class="hkp-chip' + (n >= 3 ? " g" : "") + '"><bdi dir="ltr">' + n + " / 5</bdi></span></div>";
    });
    h += '<div class="hkp-sub">ابدأ من مستوى ' + lv + '، ولو حسّيته سهل جرّب اللي بعده.</div>';
    h += '<button type="button" class="hkp-btn" id="hkpGoLv">افتح مستوى ' + lv + "</button>";
    h += '<button type="button" class="hkp-btn2" id="hkpRetryPl">أعد الاختبار</button>';
    h += '<button type="button" class="hkp-btn3" id="hkpHome">رجوع للتدريب</button>';
    body(h);
    PS.placement = { level: lv, score: PL.correct, total: PLQ.length, band: PL.band, at: Date.now() };
    save();
    try { window.libLevel = lv; if (typeof window.renderPath === "function") window.renderPath(); } catch (e) {}
    document.getElementById("hkpGoLv").addEventListener("click", function () {
      close();
      try {
        if (typeof window.openLevel === "function") window.openLevel(lv);
        else if (typeof window.go === "function") window.go("s-lib");
      } catch (e) {}
    });
    document.getElementById("hkpRetryPl").addEventListener("click", startPlacement);
    document.getElementById("hkpHome").addEventListener("click", renderHome);
  }

  /* ---------- المراجعة المتباعدة ---------- */
  var RV = null;

  function fmtWhen(ts) {
    var d = Math.round((ts - Date.now()) / DAY);
    if (d <= 0) return "دلوقتي";
    if (d === 1) return "بكرة";
    return "بعد " + d + " يوم";
  }

  function renderReview() {
    head("المراجعة المتباعدة", "الكلمات الصعبة ترجع بعد 1 و3 و7 أيام");
    var due = dueNow();
    var all = Object.keys(PS.srs).map(function (k) { return PS.srs[k]; });
    if (!due.length) {
      var h = '<div class="hkp-card hkp-score"><div class="n">0</div><div class="t">مفيش حاجة مستنية المراجعة دلوقتي</div></div>';
      if (!all.length) {
        h += '<div class="hkp-empty">لسه مفيش كلمات مسجلة. اعمل اختبار كلمات، وأي كلمة تغلط فيها هتتسجل هنا وتجيلك للمراجعة.</div>';
      } else {
        var soon = all.slice().sort(function (a, b) { return a.due - b.due; }).slice(0, 6);
        h += '<div class="hkp-sub">أقرب كلمات جاية</div>';
        soon.forEach(function (w) {
          h += '<div class="hkp-card hkp-row"><div class="hkp-grow"><div class="hkp-en">' + lat(w.en) + '</div><div class="hkp-ar">' + esc(w.ar) + "</div></div>" +
            '<span class="hkp-due">' + fmtWhen(w.due) + "</span></div>";
        });
      }
      h += '<button type="button" class="hkp-btn2" id="hkpHome">رجوع</button>';
      body(h);
      document.getElementById("hkpHome").addEventListener("click", renderHome);
      return;
    }
    RV = { list: due, i: 0, known: 0, again: 0 };
    renderRevCard();
  }

  function renderRevCard() {
    if (RV.i >= RV.list.length) return revDone();
    var w = RV.list[RV.i];
    head("المراجعة", "كارت " + (RV.i + 1) + " من " + RV.list.length);
    var pct = Math.round((RV.i / RV.list.length) * 100);
    var h = '<div class="hkp-bar"><i style="width:' + pct + '%"></i></div>';
    h += '<div class="hkp-meta"><span>✓ عرفتها <b>' + RV.known + "</b></span><span>لسه صعبة <b>" + RV.again + "</b></span></div>";
    h += '<div class="hkp-rev"><div class="w">' + lat(w.en) + '</div><div id="hkpMean" class="hint">اضغط "شوف المعنى" الأول</div>' +
      '<div style="margin-top:12px"><button type="button" class="hkp-spk" id="hkpSay">🔊</button></div></div>';
    h += '<div id="hkpRevBtns"><button type="button" class="hkp-btn" id="hkpReveal">شوف المعنى</button></div>';
    body(h);
    document.getElementById("hkpSay").addEventListener("click", function () { say(w.en); });
    document.getElementById("hkpReveal").addEventListener("click", function () { revealRev(w); });
    say(w.en);
  }

  function revealRev(w) {
    var m = document.getElementById("hkpMean");
    if (m) { m.className = "m"; m.textContent = w.ar || "—"; }
    var box = document.getElementById("hkpRevBtns");
    if (box) {
      box.innerHTML = '<button type="button" class="hkp-btn" id="hkpKnown">أعرفها ✓</button>' +
        '<button type="button" class="hkp-btn2" id="hkpAgain">لسه صعبة</button>';
      document.getElementById("hkpKnown").addEventListener("click", function () { srsRight(w.en); RV.known++; RV.i++; renderRevCard(); });
      document.getElementById("hkpAgain").addEventListener("click", function () { srsWrong(w.en, w.ar); RV.again++; RV.i++; renderRevCard(); });
    }
  }

  function revDone() {
    try { if (window.HKSTREAK) { HKSTREAK.mark(); } } catch (e) {}
    head("خلصت المراجعة", "النتيجة");
    PS.stats.reviews += RV.list.length;
    save();
    paintBadge();
    var h = '<div class="hkp-card hkp-score"><div class="n"><bdi dir="ltr">' + RV.known + " / " + RV.list.length + "</bdi></div>" +
      '<div class="t">عرفت ' + RV.known + " كلمة، و" + RV.again + " هترجعلك بكرة</div></div>";
    h += '<div class="hkp-sub">اللي عرفتها هترجع بعد 3 أيام، وبعدها 7 أيام.</div>';
    h += '<button type="button" class="hkp-btn2" id="hkpHome">رجوع للتدريب</button>';
    body(h);
    document.getElementById("hkpHome").addEventListener("click", renderHome);
  }

  /* ---------- التشغيل ---------- */
  function boot() {
    try { shell(); } catch (e) {}
    setInterval(function () { try { syncFab(); } catch (e) {} }, 800);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();

  window.HKPractice = {
    open: open,
    close: close,
    start: startQuiz,
    placement: startPlacement,
    review: renderReview,
    pick: renderPick,
    state: PS,
    due: dueNow,
    words: wordsOf,
    reset: function () { PS = def(); save(); paintBadge(); renderHome(); }
  };
})();
