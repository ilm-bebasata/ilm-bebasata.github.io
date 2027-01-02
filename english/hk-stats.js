/* ============================================================================
   حكايات · hk-stats.js · v1
   شاشة «إحصائياتك» الحقيقية (قرار محمد، 30 ديسمبر): السلسلة، الكلمات، الدروس،
   نشاط الأسبوع 7 أعمدة، ودقة الاختبارات — كلها من التخزين المحلي.
   - مفيش رقم مخترع: أي حاجة مش متخزنة بترجع صفر.
   - بنبدأ نسجّل نشاط يومي في hk_act_v1 من دلوقتي (مفيش باك-فيل).
   ES5 · ملف مستقل · من غير مكتبات ولا شبكة.
   ========================================================================== */
(function () {
  "use strict";
  if (window.HKSTATS && window.HKSTATS.v >= 1) { return; }
  var ACT = "hk_act_v1";
  var ID = "hkStats";

  function ls(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function j(k, d) { try { var o = JSON.parse(ls(k) || "null"); return o == null ? d : o; } catch (e) { return d; } }
  function key(d) { return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }
  function dayAt(off) { var d = new Date(); d.setDate(d.getDate() - off); return key(d); }
  function act() { var a = j(ACT, {}); return (a && typeof a === "object" && !Array.isArray(a)) ? a : {}; }
  function add(kind) {
    var a = act(), t = dayAt(0);
    /* Phase8 QA: يوم بشكل قديم (مصفوفة/نص/أرقام نصية) كان بيضيع أو يبقى "21" */
    if (!a[t] || typeof a[t] !== "object" || Array.isArray(a[t])) { a[t] = { w: 0, l: 0 }; }
    a[t].w = Math.max(0, Number(a[t].w) || 0); a[t].l = Math.max(0, Number(a[t].l) || 0);
    if (kind === "word") { a[t].w += 1; }
    else if (kind === "lesson") { a[t].l += 1; }
    var ks = Object.keys(a).sort();
    if (ks.length > 400) { var cut = {}; ks.slice(-400).forEach(function (k) { cut[k] = a[k]; }); a = cut; }
    try { localStorage.setItem(ACT, JSON.stringify(a)); } catch (e) {}
  }
  function ar(n) { n = Number(n) || 0; return String(n); }

  function data() {
    var S = window.S || {};
    var words = (S.words && typeof S.words === "object") ? Object.keys(S.words).length : 0;
    var read = (S.read && typeof S.read === "object")
      ? Object.keys(S.read).filter(function (k) { return S.read[k]; }).length : 0;
    /* الدروس = أيديهات مختلفة: STORIES فيها نسخ مكررة، والعدّ القديم كان بيزوّد 26 */
    var all = 0, seen = {};
    (window.STORIES || []).forEach(function (x) { if (x && x.id && !seen[x.id]) { seen[x.id] = 1; all++; } });
    var ps = (window.HKPractice && window.HKPractice.state) || null;
    var srs = (ps && ps.srs) || {};
    var due = 0, box = 0;
    Object.keys(srs).forEach(function (k) { var w = srs[k]; if (!w) { return; } if (w.box < 4) { box++; } if (w.due <= Date.now() && w.box < 4) { due++; } });
    var stats = (ps && ps.stats && typeof ps.stats === "object") ? ps.stats : { quizzes: 0, answered: 0, correct: 0 };
    stats = { quizzes: Math.max(0, Number(stats.quizzes) || 0),
              answered: Math.max(0, Number(stats.answered) || 0),
              correct: Math.max(0, Number(stats.correct) || 0) };
    if (stats.correct > stats.answered) { stats.correct = stats.answered; }
    var a = act(), week = [], wW = 0, wL = 0, i, d;
    for (i = 6; i >= 0; i--) {
      d = a[dayAt(i)];
      if (!d || typeof d !== "object" || Array.isArray(d)) { d = { w: 0, l: 0 }; }
      var dw = Math.max(0, Number(d.w) || 0), dl = Math.max(0, Number(d.l) || 0);
      wW += dw; wL += dl;
      week.push({ off: i, w: dw, l: dl });
    }
    return { words: words, read: read, all: all, left: Math.max(0, all - read), due: due, box: box,
      week: week, weekWords: wW, weekLessons: wL,
      quizzes: stats.quizzes || 0, answered: stats.answered || 0, correct: stats.correct || 0 };
  }

  function esc(x) { return String(x == null ? "" : x).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  var DAYS = ["أحد", "اثنين", "تلات", "أربع", "خميس", "جمعة", "سبت"];

  function css() {
    if (document.getElementById("hkStatsCSS")) { return; }
    var s = document.createElement("style");
    s.id = "hkStatsCSS";
    s.textContent = "" +
      "#" + ID + "{position:fixed;inset:0;z-index:100050;background:var(--bg);color:var(--brand);display:flex;flex-direction:column;direction:rtl;" +
        "font-family:Cairo,system-ui,sans-serif;overflow:hidden}" +
      "#" + ID + " .hks-top{display:flex;align-items:center;gap:10px;padding:calc(14px + env(safe-area-inset-top,0px)) 16px 10px;border-bottom:1px solid var(--line)}" +
      "#" + ID + " .hks-top h2{margin:0;font-size:18px;flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-align:right;padding-inline-start:6px}" +
      "#" + ID + " .hks-x{background:none;border:0;color:var(--ink-2);font-size:22px;line-height:1;padding:6px 10px;cursor:pointer}" +
      "#" + ID + " .hks-body{flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:12px 14px calc(24px + env(safe-area-inset-bottom,0px))}" +
      "#" + ID + " .hks-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:12px}" +
      "#" + ID + " .hks-card{background:var(--surface);border:1px solid var(--line);border-radius:16px;padding:13px}" +
      "#" + ID + " .hks-card b{display:block;font-size:22px;line-height:1.2}" +
      "#" + ID + " .hks-card span{display:block;font-size:12px;opacity:.75;margin-top:3px}" +
      "#" + ID + " .hks-sec{font-size:13px;font-weight:900;margin:14px 0 8px;color:var(--brand)}" +
      "#" + ID + " .hks-bars{display:flex;align-items:flex-end;gap:8px;height:120px;background:var(--surface);border:1px solid var(--line);border-radius:16px;padding:12px}" +
      "#" + ID + " .hks-b{flex:1;display:flex;flex-direction:column;align-items:center;gap:6px;height:100%;justify-content:flex-end}" +
      "#" + ID + " .hks-b i{display:block;width:100%;border-radius:8px 8px 4px 4px;background:var(--brand);min-height:3px}" +
      "#" + ID + " .hks-b u{font-size:10px;text-decoration:none;opacity:.7}" +
      "#" + ID + " .hks-b em{font-size:10px;font-style:normal;opacity:.9}" +
      "#" + ID + " .hks-empty{background:var(--surface);border:1px dashed var(--line);border-radius:16px;padding:22px 16px;text-align:center;font-size:13.5px;line-height:1.7;opacity:.9}";
    (document.head || document.documentElement).appendChild(s);
  }

  function render() {
    var d = data();
    var acc = d.answered ? Math.min(100, Math.round(d.correct / d.answered * 100)) : 0;
    var max = 1;
    d.week.forEach(function (x) { if (x.w + x.l > max) { max = x.w + x.l; } });
    var bars = d.week.map(function (x) {
      var v = x.w + x.l, h = Math.round(v / max * 100);
      var dd = new Date(); dd.setDate(dd.getDate() - x.off);
      return '<div class="hks-b" title="' + v + '"><em>' + (v || "") + '</em>' +
        '<i style="height:' + Math.max(3, h) + '%;opacity:' + (v ? 1 : .25) + '"></i>' +
        '<u>' + DAYS[dd.getDay()] + '</u></div>';
    }).join("");
    var empty = !d.words && !d.read && !d.answered && !d.weekWords && !d.weekLessons;
    return '' +
      '<div class="hks-top"><h2>إحصائياتك</h2><button class="hks-x" type="button" aria-label="إغلاق">✕</button></div>' +
      '<div class="hks-body">' +
        (empty ? '<div class="hks-empty">لسه بنبدأ 🦊 أول قصة تخلصها وهتبدأ الأرقام تظهر هنا.</div>' : '') +
        '<div class="hks-grid">' +
          '<div class="hks-card"><b>' + ar(d.words) + '</b><span>كلمة في مكتبتك</span></div>' +
          '<div class="hks-card"><b>' + ar(d.due) + '</b><span>كلمة مستنية المراجعة</span></div>' +
          '<div class="hks-card"><b>' + ar(d.read) + '</b><span>قصة خلصتها</span></div>' +
          '<div class="hks-card"><b>' + ar(d.left) + '</b><span>محتوى فاضل</span></div>' +
        '</div>' +
        '<div class="hks-sec">نشاط آخر 7 أيام</div>' +
        ((d.weekWords + d.weekLessons) ? ('<div class="hks-bars">' + bars + '</div>')
          : '<div class="hks-empty" style="padding:18px 14px">لسه مفيش نشاط الأسبوع ده 🦊 أول قصة وهتبدأ الأعمدة تظهر هنا.</div>') +
        '<div class="hks-grid" style="margin-top:10px">' +
          '<div class="hks-card"><b>' + ar(d.weekWords) + '</b><span>كلمة قابلتها الأسبوع ده</span></div>' +
          '<div class="hks-card"><b>' + ar(d.weekLessons) + '</b><span>قصة خلصتها الأسبوع ده</span></div>' +
        '</div>' +
        '<div class="hks-sec">دقة الاختبارات</div>' +
        '<div class="hks-grid">' +
          '<div class="hks-card"><b>' + (d.answered ? acc + "%" : "—") + '</b><span>' + (d.answered ? d.correct + ' صح من ' + d.answered : 'لسه مفيش اختبارات') + '</span></div>' +
          '<div class="hks-card"><b>' + ar(d.quizzes) + '</b><span>اختبار خلصته</span></div>' +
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
    var x = el.querySelector(".hks-x");
    if (x) { x.onclick = close; }
    el.style.display = "flex";
    try { if (typeof window.hkTrack === "function") { window.hkTrack("stats_open", {}); } } catch (e) {}
  }
  function close() { var el = document.getElementById(ID); if (el) { el.style.display = "none"; } }

  window.HKSTATS = { v: 1, open: open, close: close, add: add, data: data };
})();
