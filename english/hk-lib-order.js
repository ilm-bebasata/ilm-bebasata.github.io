/* =====================================================================
   حكايات · hk-lib-order.js · v1
   ترتيب المكتبة: قصص المستوى الأول، وبعدها «قصص كلماتك الناقصة»،
   وبعدها الكتب في آخر القايمة. (كانت الكتب وقصص المستويات التانية
   فوق قصص المستوى نفسه، فالمستخدم بيعمل سكرول شاشتين قبل ما يشوف قصصه.)
   بيمشي بعد أي رسم للمكتبة — renderLib · hk-books-shelf · hk-ngsl-stories.
   ===================================================================== */
(function () {
  "use strict";

  var BUSY = false;

  function txt(el) { return (el && el.textContent || "").replace(/\s+/g, " ").trim(); }

  function findBlock(list, words) {
    var kids = [].slice.call(list.children);
    for (var i = 0; i < kids.length; i++) {
      var k = kids[i];
      if (k.classList && k.classList.contains("card")) continue;
      var t = txt(k).slice(0, 40);
      for (var j = 0; j < words.length; j++) {
        if (t.indexOf(words[j]) === 0) return k;
      }
    }
    return null;
  }

  function leftStories(n) {
    if (n === 1) return "قصة واحدة فاضلة";
    if (n === 2) return "قصتان فاضلتان";
    if (n >= 3 && n <= 10) return n + " قصص فاضلة";
    return n + " قصة فاضلة";
  }

  var LIB_PAGE = 20, libExpanded = false;
  function paginate(list, storyCards) {
    if (!storyCards.length) return;
    var limit = libExpanded ? storyCards.length : LIB_PAGE;
    storyCards.forEach(function (c, i) { c.style.display = (i < limit) ? "" : "none"; });
    var old = document.getElementById("hkLibMore");
    if (old && old.parentNode) old.parentNode.removeChild(old);
    if (storyCards.length > limit && storyCards[limit]) {
      var b = document.createElement("button");
      b.id = "hkLibMore"; b.className = "ghost";
      b.style.cssText = "width:100%;margin:10px 0 4px";
      b.textContent = "شوف المزيد (" + leftStories(storyCards.length - limit) + ")";
      b.onclick = function () { libExpanded = true; reorder(); };
      storyCards[limit].parentNode.insertBefore(b, storyCards[limit]);
    }
  }

  function reorder() {
    var list = document.getElementById("libList");
    if (!list || BUSY) return;
    var kids = [].slice.call(list.children);
    if (kids.length < 3) return;

    var storiesHead = list.querySelector(".hkbs-sec");
    var storyCards = kids.filter(function (k) { return k.classList && k.classList.contains("card"); });
    if (!storiesHead || !storyCards.length) return;

    var books = findBlock(list, ["كتب"]);
    var missing = findBlock(list, ["قصص كلماتك الناقصة", "Stories for your missing"]);
    var bar = list.querySelector(".hkx-bar");

    /* نضّف أي زرار «شوف المزيد» مكرر (كان كل لفة ترتيب تسيب واحد زيادة في الآخر) */
    [].slice.call(list.querySelectorAll(".ghost")).filter(function (b) {
      return /شوف المزيد/.test(b.textContent || "");
    }).forEach(function (b) { if (b.parentNode) b.parentNode.removeChild(b); });

    /* نعيد قراءة العناصر بعد التنضيف — القايمة القديمة كانت لسه فيها الأزرار
       اللي اتشالت، فترجع تتضاف تاني في الآخر كل لفة (11 زرار مرة واحدة) */
    kids = [].slice.call(list.children);

    /* الترقيم الأول، عشان زرار «شوف المزيد» يبقى موجود قبل الترتيب
       (كان بيطلع فوق خالص قبل عنوان «قصص» لأنه ماكانش جوه قايمة الترتيب) */
    paginate(list, storyCards);

    /* الترتيب المطلوب */
    var want = [storiesHead].concat(storyCards);
    var moreBtn = document.getElementById("hkLibMore");
    if (moreBtn) want.push(moreBtn);
    if (bar) want.push(bar);
    if (missing) want.push(missing);
    if (books) want.push(books);

    /* أي عنصر تاني يفضل في آخره */
    kids.forEach(function (k) { if (want.indexOf(k) < 0) want.push(k); });

    var same = want.length === kids.length && want.every(function (el, i) { return el === kids[i]; });
    if (same) return;

    BUSY = true;
    try {
      var frag = document.createDocumentFragment();
      want.forEach(function (el) { frag.appendChild(el); });
      list.appendChild(frag);
    } catch (e) {} finally {
      setTimeout(function () { BUSY = false; }, 60);
    }
  }

  function boot() {
    reorder();
    try {
      var t = null;
      new MutationObserver(function () {
        if (BUSY) return;
        clearTimeout(t);
        t = setTimeout(reorder, 140);
      }).observe(document.body, { childList: true, subtree: true });
    } catch (e) {}
    try {
      var orig = window.renderLib;
      if (typeof orig === "function" && !orig.__hklo) {
        var wrapped = function () { var r = orig.apply(this, arguments); setTimeout(reorder, 0); setTimeout(reorder, 350); return r; };
        wrapped.__hklo = 1;
        window.renderLib = wrapped;
      }
    } catch (e) {}
    setInterval(reorder, 1500);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
