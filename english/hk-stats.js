/* ============================================================================
   حكايات · hk-stats.js · v2
   شاشة «إحصائياتك» الحقيقية (قرار محمد، ٣٠ ديسمبر): XP، الكلمات، القصص،
   نشاط الأسبوع ٧ أعمدة، ودقة الإجابات — كلها من التخزين المحلي.
   - مفيش رقم مخترع: أي حاجة مش متخزنة بترجع صفر.
   - بنبدأ نسجّل نشاط يومي في hk_act_v1 من دلوقتي (مفيش باك-فيل).
   - v2: XP ومستوى النقاط من نفس مصدر شريط الهيدر (hk_fun_v1)، والكلمات
     المستحقة من نفس مصدر شاشة المراجعة (hk_srs_v1)، والقصص من window.STORIES
     بس — عشان الأرقام هنا تطابق اللي المستخدم شايفه في باقي الشاشات.
   ES5 · ملف مستقل · من غير مكتبات ولا شبكة.
   ========================================================================== */
(function () {
  "use strict";
  if (window.HKSTATS && window.HKSTATS.v >= 2) { return; }
  var ACT = "hk_act_v1";
  var ID = "hkStats";
  var XP_LV = 120;                       /* نفس XP_LV اللي في hk-fun.js */

  function ls(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function j(k, d) { try { var o = JSON.parse(ls(k) || "null"); return o == null ? d : o; } catch (e) { return d; } }
  function key(d) { return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }
  function dayAt(off) { var d = new Date(); d.setDate(d.getDate() - off); return key(d); }
  function act() { return j(ACT, {}); }
  function add(kind) {
    var a = act(), t = dayAt(0);
    a[t] = a[t] || { w: 0, l: 0 };
    if (kind === "word") { a[t].w = (a[t].w || 0) + 1; }
    else if (kind === "lesson") { a[t].l = (a[t].l || 0) + 1; }
    var ks = Object.keys(a).sort();
    if (ks.length > 400) { var cut = {}; ks.slice(-400).forEach(function (k) { cut[k] = a[k]; }); a = cut; }
    try { localStorage.setItem(ACT, JSON.stringify(a)); } catch (e) {}
  }
  function ar(n) { n = Number(n) || 0; return String(n); }

  /* الكلمات المستحقة: نفس الرقم اللي شاشة المراجعة بتعرضه.
     بنقراه من hk_srs_v1 مباشرة عشان الإحصائيات تفتح صح حتى قبل ما srs.js يتحمّل. */
  function dueCount() {
    try { if (window.HK_SRS && typeof window.HK_SRS.dueCount === "function") { return window.HK_SRS.dueCount(); } } catch (e) {}
    var o = j("hk_srs_v1", null), cards = (o && o.cards) || {}, today = key(new Date()), n = 0;
    Object.keys(cards).forEach(function (k) {
      var c = cards[k];
      if (!c) { return; }
      if (!c.due || c.due <= today) { n++; }
    });
    return n;
  }

  function data() {
    var S = window.S || {};
    var stories = (window.STORIES && window.STORIES.length) ? window.STORIES : [];
    var ids = {}, i;
    for (i = 0; i < stories.length; i++) { if (stories[i] && stories[i].id) { ids[stories[i].id] = 1; } }
    var words = S.words ? Object.keys(S.words).length : 0;
    var read = 0;
    if (S.read) {
      Object.keys(S.read).forEach(function (k) { if (S.read[k] && ids[k]) { read++; } });
    }
    var all = stories.length;
    var fun = j("hk_fun_v1", {}) || {};
    var xp = Math.max(0, Number(fun.xp) || 0);
    var ok = Math.max(0, Number(fun.ok) || 0);
    var ans = Math.max(0, Number(fun.ans) || 0);
    var ps = (window.HKPractice && window.HKPractice.state) || null;
    var pstats = (ps && ps.stats) || j("hk_practice_v1", {}).stats || { quizzes: 0 };
    var a = act(), week = [], wW = 0, wL = 0, d;
    for (i = 6; i >= 0; i--) {
      d = a[dayAt(i)] || { w: 0, l: 0 };
      wW += d.w || 0; wL += d.l || 0;
      week.push({ off: i, w: d.w || 0, l: d.l || 0 });
    }
    return { words: words, read: read, all: all, left: Math.max(0, all - read),
      due: dueCount(),
      week: week, weekWords: wW, weekLessons: wL,
      xp: xp, level: Math.floor(xp / XP_LV + 1),
      ok: ok, ans: ans, quizzes: Number(pstats.quizzes) || 0 };
  }

  function esc(x) { return String(x == null ? "" : x).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  var DAYS = ["أحد", "اثنين", "تلات", "أربع", "خميس", "جمعة", "سبت"];
  var DAYS_EN = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  function isEn() { try { return String(localStorage.getItem("hk_lang_v1") || "").toLowerCase().indexOf("en") === 0; } catch (e) { return false; } }

  function css() {
    if (document.getElementById("hkStatsCSS")) { return; }
    var s = document.createElement("style");
    s.id = "hkStatsCSS";
    s.textContent = "" +
      "#" + ID + "{position:fixed;inset:0;z-index:100050;background:#0B1620;color:#EAF2F5;display:flex;flex-direction:column;direction:rtl;" +
        "font-family:Cairo,system-ui,sans-serif;overflow:hidden}" +
      "#" + ID + " .hks-top{display:flex;align-items:center;gap:10px;padding:calc(14px + env(safe-area-inset-top,0px)) 16px 10px;border-bottom:1px solid #1C2C38}" +
      "#" + ID + " .hks-top h2{margin:0;font-size:18px;flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-align:right;padding-inline-start:6px}" +
      "#" + ID + " .hks-x{background:none;border:0;color:#9FB4C0;font-size:22px;line-height:1;padding:6px 10px;cursor:pointer}" +
      "#" + ID + " .hks-body{flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:12px 14px calc(24px + env(safe-area-inset-bottom,0px))}" +
      "#" + ID + " .hks-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:12px}" +
      "#" + ID + " .hks-card{background:#13212C;border:1px solid #22333F;border-radius:16px;padding:13px;min-width:0}" +
      "#" + ID + " .hks-card b{display:block;font-size:22px;line-height:1.2;font-variant-numeric:tabular-nums}" +
      "#" + ID + " .hks-card span{display:block;font-size:12px;opacity:.75;margin-top:3px;line-height:1.45}" +
      "#" + ID + " .hks-sec{font-size:13px;font-weight:900;margin:14px 0 8px;color:#9FD8D0}" +
      "#" + ID + " .hks-bars{display:flex;align-items:flex-end;gap:8px;height:120px;background:#13212C;border:1px solid #22333F;border-radius:16px;padding:12px}" +
      "#" + ID + " .hks-b{flex:1;display:flex;flex-direction:column;align-items:center;gap:6px;height:100%;justify-content:flex-end;min-width:0}" +
      "#" + ID + " .hks-b i{display:block;width:100%;border-radius:8px 8px 4px 4px;background:#3FD4C0;min-height:3px}" +
      "#" + ID + " .hks-b u{font-size:10px;text-decoration:none;opacity:.7}" +
      "#" + ID + " .hks-b em{font-size:10px;font-style:normal;opacity:.9}" +
      "#" + ID + ".hks-en{direction:ltr}" +
      "#" + ID + ".hks-en .hks-top h2{text-align:left}" +
      "#" + ID + " .hks-empty{background:#13212C;border:1px dashed #2A3F4C;border-radius:16px;padding:22px 16px;text-align:center;font-size:13.5px;line-height:1.7;opacity:.9}";
    (document.head || document.documentElement).appendChild(s);
  }

  function render() {
    var d = data();
    var acc = d.ans ? Math.round(d.ok / d.ans * 100) : 0;
    var max = 1;
    d.week.forEach(function (x) { if (x.w + x.l > max) { max = x.w + x.l; } });
    var bars = d.week.map(function (x) {
      var v = x.w + x.l, h = Math.round(v / max * 100);
      var dd = new Date(); dd.setDate(dd.getDate() - x.off);
      return '<div class="hks-b" title="' + v + '"><em>' + (v || "") + '</em>' +
        '<i style="height:' + Math.max(3, h) + '%;opacity:' + (v ? 1 : .25) + '"></i>' +
        '<u>' + (isEn() ? DAYS_EN[dd.getDay()] : DAYS[dd.getDay()]) + '</u></div>';
    }).join("");
    var empty = !d.words && !d.read && !d.ans && !d.weekWords && !d.weekLessons && !d.xp;
    return '' +
      '<div class="hks-top"><h2>إحصائياتك</h2><button class="hks-x" type="button" aria-label="إغلاق">✕</button></div>' +
      '<div class="hks-body">' +
        (empty ? '<div class="hks-empty">لسه بدأت — أول درس وهتبدأ الأرقام تظهر هنا.</div>' : '') +
        '<div class="hks-grid">' +
          '<div class="hks-card"><b>' + ar(d.xp) + '</b><span>إجمالي XP</span></div>' +
          '<div class="hks-card"><b>' + ar(d.level) + '</b><span>مستوى النقاط</span></div>' +
          '<div class="hks-card"><b>' + ar(d.words) + '</b><span>كلمة في مكتبتك</span></div>' +
          '<div class="hks-card"><b>' + ar(d.due) + '</b><span>كلمة مستنية المراجعة</span></div>' +
          '<div class="hks-card"><b>' + ar(d.read) + '</b><span>قصة خلصتها</span></div>' +
          '<div class="hks-card"><b>' + ar(d.left) + '</b><span>قصة فاضلة</span></div>' +
        '</div>' +
        '<div class="hks-sec">نشاط آخر ٧ أيام</div>' +
        ((d.weekWords + d.weekLessons) ? ('<div class="hks-bars">' + bars + '</div>')
          : '<div class="hks-empty" style="padding:18px 14px">لسه مفيش نشاط الأسبوع ده — أول درس وهتبدأ تظهر هنا.</div>') +
        '<div class="hks-grid" style="margin-top:10px">' +
          '<div class="hks-card"><b>' + ar(d.weekWords) + '</b><span>كلمة اتلمست الأسبوع ده</span></div>' +
          '<div class="hks-card"><b>' + ar(d.weekLessons) + '</b><span>درس خلصته الأسبوع ده</span></div>' +
        '</div>' +
        '<div class="hks-sec">الإجابات</div>' +
        '<div class="hks-grid">' +
          '<div class="hks-card"><b>' + (d.ans ? acc + "%" : "—") + '</b><span>' + (d.ans ? (isEn() ? d.ok + ' correct of ' + d.ans : d.ok + ' صح من ' + d.ans) : 'لسه مفيش إجابات') + '</span></div>' +
          '<div class="hks-card"><b>' + ar(d.quizzes) + '</b><span>اختبار تدريب خلصته</span></div>' +
        '</div>' +
      '</div>';
  }

  function open() {
    css();
    var el = document.getElementById(ID);
    if (!el) {
      el = document.createElement("div");
      el.id = ID;
      document.body.appendChild(el);
    }
    el.innerHTML = render();
    el.className = isEn() ? "hks-en" : "";
    var x = el.querySelector(".hks-x");
    if (x) { x.onclick = close; }
    el.style.display = "flex";
    try { if (typeof window.hkTrack === "function") { window.hkTrack("stats_open", {}); } } catch (e) {}
  }
  function close() { var el = document.getElementById(ID); if (el) { el.style.display = "none"; } }

  window.HKSTATS = { v: 2, open: open, close: close, add: add, data: data };
})();
