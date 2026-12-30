/* ============================================================================
   حكايات · hk-streak.js · v1
   عدّاد الأيام المتواصلة «🔥 X يوم متواصل» (طلب محمد، ٣٠ ديسمبر).
   - بيتحسب من الأيام اللي فيها درس مكتمل أو مراجعة — مش من عدّاد الضغطات.
   - لو اليوم فات من غير نشاط، السلسلة بتبدأ من أول وجديد (بترجع 0).
   - بيانات مستقلة في hk_days_v1 (مش S.streak) عشان hk-no-streak مايمسحهاش.
   ES5 · ملف مستقل · من غير مكتبات ولا شبكة.
   ========================================================================== */
(function () {
  "use strict";
  if (window.HKSTREAK) { return; }
  var KEY = "hk_days_v1";

  function key(d) {
    return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2);
  }
  function dayAt(off) { var d = new Date(); d.setDate(d.getDate() - off); return key(d); }
  function load() {
    try { var o = JSON.parse(localStorage.getItem(KEY) || "{}"); return (o && typeof o === "object") ? o : {}; }
    catch (e) { return {}; }
  }
  function store(o) {
    try {
      var ks = Object.keys(o).sort();
      if (ks.length > 400) { var cut = {}; ks.slice(-400).forEach(function (k) { cut[k] = 1; }); o = cut; }
      localStorage.setItem(KEY, JSON.stringify(o));
    } catch (e) {}
  }
  function mark() {
    var o = load(), t = dayAt(0);
    if (!o[t]) { o[t] = 1; store(o); }
    paint();
    return count();
  }
  /* عدد الأيام المتواصلة: بنحسب من النهارده لو فيه نشاط، وإلا من إمبارح */
  function count() {
    var o = load(), start = -1;
    if (o[dayAt(0)]) { start = 0; }
    else if (o[dayAt(1)]) { start = 1; }
    if (start < 0) { return 0; }
    var n = 0;
    while (o[dayAt(start + n)]) { n++; }
    return n;
  }
  function longest() {
    var o = load(), ks = Object.keys(o).sort(), best = 0, run = 0, prev = null;
    ks.forEach(function (k) {
      if (prev) {
        var a = new Date(prev + "T00:00:00"), b = new Date(k + "T00:00:00");
        run = (Math.round((b - a) / 86400000) === 1) ? run + 1 : 1;
      } else { run = 1; }
      if (run > best) { best = run; }
      prev = k;
    });
    return best;
  }
  function arDay(n) {
    if (n === 1) { return "يوم واحد"; }
    if (n === 2) { return "يومين"; }
    if (n >= 3 && n <= 10) { return n + " أيام"; }
    return n + " يوم";
  }

  /* الشيب اللي فوق المسار: 🔥 <رقم> + «يوم متواصل» */
  function paintChip(n) {
    var b = document.getElementById("pStreak");
    if (!b) { return; }
    var v = String(n);
    if (b.textContent !== v) { b.textContent = v; }
    var chip = b.parentNode;
    if (chip && !chip.querySelector(".hkst-u")) {
      var u = document.createElement("span");
      u.className = "hkst-u";
      u.style.cssText = "font-size:11px;font-weight:700;opacity:.9;margin-inline-start:3px;white-space:nowrap";
      u.textContent = "يوم متواصل";
      chip.appendChild(u);
    }
  }
  /* كارت في «مكتبتي» (الإحصائيات) */
  function paintCard(n) {
    var host = document.getElementById("s-mine");
    if (!host) { return; }
    var wrap = host.querySelector(".wrap");
    if (!wrap) { return; }
    var card = document.getElementById("hkstCard");
    if (!card) {
      card = document.createElement("div");
      card.id = "hkstCard";
      card.className = "card";
      card.style.cssText = "margin:0 0 12px;padding:14px;display:flex;align-items:center;gap:12px";
      var srch = wrap.querySelector(".search");
      if (srch && srch.parentNode === wrap) { wrap.insertBefore(card, srch); } else { wrap.insertBefore(card, wrap.firstChild); }
    }
    var html = '<div style="font-size:26px;line-height:1">🔥</div>' +
      '<div style="flex:1;min-width:0">' +
        '<div style="font-weight:900;font-size:16px">' + (n ? arDay(n) + " متواصل" : "لسه مفيش سلسلة") + '</div>' +
        '<div style="opacity:.8;font-size:12.5px;margin-top:2px">' +
          (n ? "كمّل درس النهارده عشان السلسلة تزيد" : "خلص درس أو مراجعة النهارده وتبدأ السلسلة") +
          (longest() > n ? " · أطول سلسلة: " + arDay(longest()) : "") +
        '</div>' +
      '</div>';
    if (card.innerHTML !== html) { card.innerHTML = html; }
  }
  /* شريط في المسار — الهيدر القديم (الشيب) بيتشال على الموبايل، فالشريط ده
     هو اللي بيبان دايماً: 🔥 3 يوم متواصل · أطول سلسلة 5 */
  function paintStrip(n) {
    var host = document.getElementById("s-path");
    if (!host) { return; }
    var wrap = host.querySelector(".pathwrap");
    if (!wrap) { return; }
    var el = document.getElementById("hkstStrip");
    if (!el) {
      el = document.createElement("div");
      el.id = "hkstStrip";
      el.className = "hkst-strip";
      el.style.cssText = "display:flex;align-items:center;gap:8px;margin:0 0 12px;padding:10px 13px;border-radius:14px;" +
        "background:rgba(255,150,0,.12);border:1px solid rgba(255,150,0,.35);font-weight:800;font-size:13.5px;line-height:1.3";
      wrap.insertBefore(el, wrap.firstChild);
    }
    var best = longest();
    var html = '<span style="font-size:17px;line-height:1">🔥</span>' +
      '<span style="flex:1;min-width:0">' + (n ? arDay(n) + " متواصل" : "ابدأ سلسلتك النهارده") +
      '<span style="display:block;font-weight:600;font-size:11.5px;opacity:.8;margin-top:2px">' +
      (n ? "خلّي السلسلة مكمّلة: درس أو مراجعة كل يوم" : "خلص درس أو مراجعة النهارده") +
      (best > n ? " · أطول سلسلة: " + arDay(best) : "") + '</span></span>';
    if (el.innerHTML !== html) { el.innerHTML = html; }
  }
  function paint() {
    var n = count();
    try { paintStrip(n); } catch (e) {}
    try { paintChip(n); } catch (e) {}
    try { paintCard(n); } catch (e) {}
  }

  window.HKSTREAK = { mark: mark, n: count, longest: longest, paint: paint, days: load };

  function boot() {
    paint();
    setInterval(paint, 1500);
    document.addEventListener("click", function () { setTimeout(paint, 80); }, true);
  }
  if (document.readyState === "loading") { document.addEventListener("DOMContentLoaded", boot); }
  else { boot(); }
})();
