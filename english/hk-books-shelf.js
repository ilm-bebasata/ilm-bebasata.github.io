/* ==========================================================================
   حكايات — رف الكتب  ·  hk-books-shelf.js  (ملف جديد، مستقل)
   الكتب (BOOKS_A1 / BOOKS_A2 / BOOKS_B1) كانت بتظهر ككارت قصة وسط القصص.
   الملف ده بيعمل رف «كتب» فوق القصص في شاشة المكتبة، بيشيل الكتب من قائمة
   القصص، وكارت الكتاب بيفتح نفس شاشة مقدمة الكتاب الموجودة (openStory).
   مش بيلمس أي ملف قديم: بيغلّف renderLib ويزوّد الرف بعده.
   ========================================================================== */
(function () {
  "use strict";
  if (window.HKBS && window.HKBS.v) return;

  var V = "1";
  var CSS_ID = "hkbs-css";
  var SHELF_ID = "hkbsShelf";
  var SEC_ID = "hkbsSec";

  var CSS = [
    "#hkbsShelf{display:block;margin:2px 0 2px}",
    ".hkbs-head{display:flex;align-items:center;gap:8px;margin:2px 2px 10px}",
    ".hkbs-head h3,.hkbs-sec h3{margin:0;font-family:var(--ds-ar,'Cairo',sans-serif);font-size:17px;font-weight:800;line-height:1.3;color:var(--ds-ink,#EAF2F5)}",
    ".hkbs-pill{font-family:var(--ds-ar,'Cairo',sans-serif);font-size:11px;font-weight:700;line-height:1.4;color:var(--ds-warm,#F2A03D);background:var(--ds-warm-08,rgba(242,160,61,.12));border:1px solid var(--ds-warm-32,rgba(242,160,61,.34));border-radius:999px;padding:3px 9px;white-space:nowrap}",
    ".hkbs-book{box-sizing:border-box;display:flex;gap:12px;width:100%;max-width:100%;min-height:120px;margin:0 0 10px;padding:10px;border-radius:16px;background:var(--ds-surface,#17292F);border:1px solid var(--ds-raised,#223C45);box-shadow:var(--ds-e1,0 1px 0 rgba(0,0,0,.35));color:var(--ds-ink,#EAF2F5);font-family:var(--ds-ar,'Cairo',sans-serif);text-align:start;cursor:pointer;appearance:none;-webkit-appearance:none;-webkit-tap-highlight-color:transparent;overflow:hidden}",
    ".hkbs-book:active{transform:scale(.995)}",
    ".hkbs-book:focus-visible{outline:2px solid var(--ds-warm,#F2A03D);outline-offset:2px}",
    ".hkbs-cv{position:relative;flex:0 0 84px;width:84px;height:112px;border-radius:10px;overflow:hidden;background:var(--ds-raised,#223C45);border:1px solid rgba(242,160,61,.42);box-shadow:inset 0 0 0 1px rgba(0,0,0,.25)}",
    ".hkbs-cv svg{display:block;width:100%;height:100%}",
    ".hkbs-cv:after{content:'';position:absolute;top:0;bottom:0;inset-inline-end:0;width:7px;background:linear-gradient(to left,rgba(0,0,0,.55),rgba(0,0,0,0))}",
    ".hkbs-tag{position:absolute;top:6px;inset-inline-start:6px;background:var(--ds-warm,#F2A03D);color:var(--ds-on-warm,#241503);font-size:10px;font-weight:800;line-height:1.3;padding:3px 7px;border-radius:999px}",
    ".hkbs-lv{position:absolute;bottom:6px;inset-inline-start:6px;background:rgba(11,22,26,.82);color:var(--ds-ink,#EAF2F5);font-size:10px;font-weight:800;line-height:1.3;padding:3px 6px;border-radius:6px;unicode-bidi:isolate}",
    ".hkbs-bd{flex:1;min-width:0;display:flex;flex-direction:column;justify-content:center;gap:4px}",
    ".hkbs-en{font-family:var(--ds-lat,'Nunito',sans-serif);font-size:15px;font-weight:800;line-height:1.25;color:var(--ds-ink,#EAF2F5);direction:ltr;text-align:right;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}",
    ".hkbs-ar{font-size:12.5px;font-weight:600;line-height:1.3;color:var(--ds-ink-2,#A9BDC4);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
    ".hkbs-meta{font-size:12px;font-weight:600;line-height:1.45;color:var(--ds-ink-2,#A9BDC4);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
    ".hkbs-meta b{font-weight:800;color:var(--ds-ink,#EAF2F5)}",
    ".hkbs-foot{display:flex;align-items:center;gap:8px;margin-top:2px;min-width:0}",
    ".hkbs-bar{flex:1;min-width:36px;height:5px;border-radius:999px;background:var(--ds-raised,#223C45);overflow:hidden}",
    ".hkbs-bar i{display:block;height:100%;border-radius:999px;background:var(--ds-warm,#F2A03D)}",
    ".hkbs-st{flex:0 0 auto;font-size:11.5px;font-weight:800;line-height:1.4;color:var(--ds-warm,#F2A03D);white-space:nowrap}",
    ".hkbs-st.ok{color:var(--ds-accent,#3FD4C0)}",
    ".hkbs-sec{display:flex;align-items:center;gap:8px;margin:18px 2px 10px}",
    ".hkbs-sec .hkbs-pill{color:var(--ds-ink-2,#A9BDC4);background:var(--ds-ink-06,rgba(234,242,245,.06));border-color:var(--ds-raised,#223C45)}",
    "/* على شاشة المكتبة بس: أي زر تحكم يبقى هدفه 44×44 */",
    "#s-lib .iconbtn,#s-lib .hkx-act,#s-lib .hkx-act[role=button]{min-width:44px;min-height:44px}",
    "body.hk-en .hkbs-en{text-align:left}",
    "body.hk-en .hkbs-ar{text-align:left}",
    "@media (max-width:344px){.hkbs-cv{flex-basis:72px;width:72px;height:96px}.hkbs-en{font-size:14px}.hkbs-book{gap:10px;padding:9px}}",
    "@media (prefers-reduced-motion:reduce){.hkbs-book:active{transform:none}}"
  ].join("\n");

  function css() {
    if (document.getElementById(CSS_ID)) return;
    var st = document.createElement("style");
    st.id = CSS_ID;
    st.appendChild(document.createTextNode(CSS));
    (document.head || document.documentElement).appendChild(st);
  }

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  /* لغة الواجهة (hk_lang_v1) — نفس المفتاح اللي بيستخدمه باقي التطبيق */
  function EN() {
    try { if (document.body && document.body.classList.contains("hk-en")) return true; } catch (e) {}
    try { return String(localStorage.getItem("hk_lang_v1") || "").toLowerCase() === "en"; } catch (e) {}
    return false;
  }
  function L(ar, en) { return EN() ? en : ar; }
  function num(n) {
    return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  }
  function allBooks() {
    var out = [], list = window.STORIES || [], i;
    for (i = 0; i < list.length; i++) if (list[i] && (list[i].isBook || list[i].book)) out.push(list[i]);
    return out;
  }
  function isBookId(id) {
    var bs = allBooks(), i;
    for (i = 0; i < bs.length; i++) if (bs[i].id === id) return true;
    return false;
  }
  function idOfCard(card) {
    var m = /openStory\('([^']+)'\)/.exec(card.getAttribute("onclick") || "");
    return m ? m[1] : "";
  }
  function chaptersOf(st) {
    return (st && st.chapters && st.chapters.length) || 0;
  }
  var WC = {};                       /* عدد الكلمات بيتحسب مرة واحدة لكل كتاب */
  function wordsOf(st) {
    if (st && st.id && WC[st.id] != null) return WC[st.id];
    var n = 0, i, j, ch = (st && st.chapters) || [];
    for (i = 0; i < ch.length; i++) {
      var ss = ch[i].sentences || [];
      for (j = 0; j < ss.length; j++) {
        var t = (ss[j] && ss[j].en) || "";
        var w = t.split(/\s+/);
        for (var k = 0; k < w.length; k++) if (w[k]) n++;
      }
    }
    if (st && st.id) WC[st.id] = n;
    return n;
  }
  function progressOf(st) {
    var pos = (window.S && S.pos && S.pos[st.id]) || 0;
    var read = !!(window.S && S.read && S.read[st.id]);
    var tot = chaptersOf(st) || 1;
    if (pos > tot) pos = tot;
    return { pos: pos, read: read, pct: read ? 100 : Math.round((pos / tot) * 100) };
  }

  /* غلاف افتراضي: كتب مالهاش ART كانت بتطلع مربع لون فاضي */
  function fbArt(st) {
    var id = String(st.id || st.title || "book");
    var h = 0;
    for (var i = 0; i < id.length; i++) { h = (h * 31 + id.charCodeAt(i)) % 360; }
    var c1 = "hsl(" + h + ",42%,34%)", c2 = "hsl(" + ((h + 28) % 360) + ",48%,22%)";
    var t = esc(String(st.title || st.titleAr || "").slice(0, 16));
    return '<svg viewBox="0 0 84 112" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">' +
      '<defs><linearGradient id="hkg' + h + '" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0" stop-color="' + c1 + '"/><stop offset="1" stop-color="' + c2 + '"/></linearGradient></defs>' +
      '<rect width="84" height="112" fill="url(#hkg' + h + ')"/>' +
      '<rect x="0" y="0" width="5" height="112" fill="rgba(0,0,0,.38)"/>' +
      '<text x="46" y="60" text-anchor="middle" font-size="10.5" fill="rgba(255,255,255,.9)" font-family="Cairo,Tahoma,sans-serif">' + t + '</text>' +
      '</svg>';
  }

  /* ---------- كارت كتاب ---------- */
  function bookCard(st, code) {
    var pr = progressOf(st), tot = chaptersOf(st), words = wordsOf(st);
    var el = document.createElement("button");
    el.type = "button";
    el.className = "hkbs-book";
    el.setAttribute("onclick", "openStory('" + st.id + "')");
    el.setAttribute("aria-label", L("كتاب " + (st.titleAr || st.title || "") + " — " + tot + " فصول",
      "Book: " + (st.title || st.titleAr || "") + ", " + tot + (tot === 1 ? " chapter" : " chapters")));
    /* غلاف الكتاب: تصميمنا لو موجود، وإلا رسمة القصة، وإلا الغلاف الافتراضي */
    var art = (window.HK_BOOK_COVERS && window.HK_BOOK_COVERS[st.id]) || (window.ART && ART[st.art]) || fbArt(st);
    var stt = pr.read ? L("خلصت الكتاب ✓", "Book finished ✓")
      : (pr.pos > 0 ? L("كمّل من الفصل " + (pr.pos + 1) + " ›", "Continue from chapter " + (pr.pos + 1) + " ›")
      : L("اقرا الكتاب ›", "Read the book ›"));
    el.innerHTML =
      '<span class="hkbs-cv">' + art +
        '<span class="hkbs-tag">' + L("كتاب", "Book") + '</span>' +
        '<span class="hkbs-lv">' + esc(st.level || code) + '</span>' +
      '</span>' +
      '<span class="hkbs-bd">' +
        '<span class="hkbs-en">' + esc(st.title || "") + '</span>' +
        '<span class="hkbs-ar">' + esc(st.titleAr || "") + '</span>' +
        '<span class="hkbs-meta"><b>' + tot + '</b> ' + L("فصول", "chapters") +
          ' · <b>' + num(words) + '</b> ' + L("كلمة", "words") + '</span>' +
        '<span class="hkbs-foot">' +
          '<span class="hkbs-bar"><i style="width:' + pr.pct + '%"></i></span>' +
          '<span class="hkbs-st' + (pr.read ? " ok" : "") + '">' + stt + '</span>' +
        '</span>' +
      '</span>';
    return el;
  }

  /* ---------- الرسم ---------- */
  function paint(force) {
    var list = document.getElementById("libList");
    if (!list || !window.STORIES) return;
    var code = window.libLevel || "A1";
    var bs = allBooks(), i;

    /* 1) الكتب تخرج من قائمة القصص (مفيش تكرار) */
    var cards = list.querySelectorAll(".card.story");
    for (i = cards.length - 1; i >= 0; i--) {
      if (isBookId(idOfCard(cards[i]))) cards[i].parentNode.removeChild(cards[i]);
    }

    var oldShelf = document.getElementById(SHELF_ID);
    var oldSec = document.getElementById(SEC_ID);
    if (!bs.length) {
      if (oldShelf && oldShelf.parentNode) oldShelf.parentNode.removeChild(oldShelf);
      if (oldSec && oldSec.parentNode) oldSec.parentNode.removeChild(oldSec);
      return;
    }

    /* ترتيب الرف: كتاب المستوى اللي إنت فيه الأول */
    bs = bs.slice().sort(function (a, b) {
      var sa = a.level === code ? 0 : 1, sb = b.level === code ? 0 : 1;
      if (sa !== sb) return sa - sb;
      return String(a.level || "").localeCompare(String(b.level || ""));
    });

    var key = (EN() ? "en" : "ar") + "|" + code + "|" + bs.map(function (b) {
      var p = progressOf(b);
      return b.id + ":" + p.pos + (p.read ? "r" : "");
    }).join(",") + "|" + list.querySelectorAll(".card.story").length;
    if (!force && list._hkbsKey === key && oldShelf) return;
    list._hkbsKey = key;

    var shelf = document.createElement("div");
    shelf.id = SHELF_ID;
    var head = document.createElement("div");
    head.className = "hkbs-head";
    head.innerHTML = '<h3>' + L("قراءة حرة", "Free reading") + '</h3><span class="hkbs-pill">' +
      L(bs.length + ' كتب', bs.length + (bs.length === 1 ? ' book' : ' books')) + '</span>';
    shelf.appendChild(head);
    for (i = 0; i < bs.length; i++) shelf.appendChild(bookCard(bs[i], code));
    if (oldShelf && oldShelf.parentNode) oldShelf.parentNode.removeChild(oldShelf);
    list.insertBefore(shelf, list.firstChild);

    /* 2) قسم «قصص» بعد الرف */
    if (oldSec && oldSec.parentNode) oldSec.parentNode.removeChild(oldSec);
    var first = list.querySelector(".card.story");
    var nStories = list.querySelectorAll(".card.story").length;
    if (nStories) {
      var sec = document.createElement("div");
      sec.id = SEC_ID;
      sec.className = "hkbs-sec";
      sec.innerHTML = '<h3>' + L("قصص", "Stories") + '</h3><span class="hkbs-pill">' +
        L(nStories + ' قصة', nStories + (nStories === 1 ? ' story' : ' stories')) + '</span>';
      list.insertBefore(sec, first);
    }
  }

  /* ---------- التركيب ---------- */
  function install() {
    try { css(); } catch (e) {}
    if (typeof window.renderLib === "function" && !window.renderLib._hkbs) {
      var orig = window.renderLib;
      var wrapped = function () {
        var r = orig.apply(this, arguments);
        try { paint(); } catch (e) {}
        return r;
      };
      wrapped._hkbs = 1;
      if (orig._hkx) wrapped._hkx = orig._hkx;
      window.renderLib = wrapped;
    }
    var list = document.getElementById("libList");
    if (list && window.MutationObserver && !list._hkbsMo) {
      var mo = new MutationObserver(function () { try { paint(); } catch (e) {} });
      mo.observe(list, { childList: true });
      list._hkbsMo = mo;
    }
    try { paint(true); } catch (e) {}
  }

  function boot() {
    if (!window.STORIES || !window.go) return false;
    install();
    return true;
  }

  window.HKBS = {
    v: V,
    paint: function () { paint(true); },
    books: allBooks,
    isBookId: isBookId
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();

  var tries = 0;
  var timer = setInterval(function () {
    tries++;
    if (boot() || tries > 25) clearInterval(timer);
  }, 400);

  /* تبديل اللغة: الرف يرسم تاني بالنص الصح */
  var lg = EN() ? "en" : "ar";
  setInterval(function () {
    var n = EN() ? "en" : "ar";
    if (n === lg) return;
    lg = n;
    try { paint(true); } catch (e) {}
  }, 700);
})();
