/* ============================================================
   حكايات · hk-story-loader.js · v1
   السرعة: ميتاداتا القصص بس في أول تحميل (٤٣ كيلو)، ونص القصص
   بيتحمّل مستوى مستوى لما يحتاجه المستخدم.

   قبل كده: ١٧ ملف قصص = ٢.٤ ميجا خام (٦١٦ كيلو مضغوط) بتتحمّل كلها
   قبل ما حد يفتح قصة واحدة.

   الطريقة:
   - index.html بيحمّل stories-meta.js (id/level/title/art/minutes) بس.
   - المستوى اللي المستخدم واقف عليه بيتحمّل فوراً، والباقي في الخلفية
     بالترتيب (أول ما المتصفح يفضى).
   - openStory(id) بيتأكد إن مستوى القصة اتحمّل قبل ما يفتحها.
   ============================================================ */
(function () {
  "use strict";
  if (window.HKStoryLoader && window.HKStoryLoader.v >= 1) { return; }

  var LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"];
  var state = {};          /* level -> "loading" | "done" */
  var waiting = {};        /* level -> [callbacks] */
  var PREFIX = "stories-text-";
  var VER = "?v=1";

  function metaList() { return window.HK_STORY_META || []; }
  function texts() { return window.HK_STORY_TEXT || (window.HK_STORY_TEXT = {}); }

  /* القصص = ميتاداتا + (نص لما يتحمّل) */
  function rebuild() {
    var tx = texts(), out = [];
    metaList().forEach(function (m) {
      var full = null;
      var arr = tx[m.level] || [];
      for (var i = 0; i < arr.length; i++) { if (arr[i] && arr[i].id === m.id) { full = arr[i]; break; } }
      out.push(full || m);
    });
    window.STORIES = out;
    return out;
  }

  function refreshUI() {
    try { if (typeof window.renderPath === "function") { window.renderPath(); } } catch (e) {}
    try { if (typeof window.renderHome === "function") { window.renderHome(); } } catch (e) {}
    try { if (typeof window.renderLevels === "function") { window.renderLevels(); } } catch (e) {}
    try { if (window.HK && typeof window.HK.refresh === "function") { window.HK.refresh(); } } catch (e) {}
    try { document.dispatchEvent(new CustomEvent("hk-stories-loaded")); } catch (e) {}
  }

  function levelDone(L) {
    state[L] = "done";
    rebuild();
    refreshUI();
    var q = waiting[L] || [];
    waiting[L] = [];
    q.forEach(function (cb) { try { cb(); } catch (e) {} });
  }

  function loadLevel(L, cb) {
    if (!L) { if (cb) { cb(); } return; }
    if (state[L] === "done") { if (cb) { cb(); } return; }
    if (cb) { (waiting[L] = waiting[L] || []).push(cb); }
    if (state[L] === "loading") { return; }
    state[L] = "loading";
    var s = document.createElement("script");
    s.src = PREFIX + L + ".js" + VER;
    s.async = true;
    s.onload = function () { levelDone(L); };
    s.onerror = function () { state[L] = "err"; levelDone(L); };
    document.head.appendChild(s);
  }

  /* المستوى الحالي */
  function currentLevel() {
    var L = "";
    try { L = (typeof window.currentLevel === "function") ? window.currentLevel() : ""; } catch (e) {}
    if (!L) { try { L = localStorage.getItem("hk_level_v1") || ""; } catch (e) {} }
    if (!L) { try { L = (window.libLevel || "") + ""; } catch (e) {} }
    return LEVELS.indexOf(L) >= 0 ? L : "A1";
  }

  function idle(fn) {
    if (window.requestIdleCallback) { window.requestIdleCallback(fn, { timeout: 2500 }); }
    else { setTimeout(fn, 1200); }
  }

  function boot() {
    rebuild();
    var cur = currentLevel();
    loadLevel(cur);
    /* الباقي في الخلفية — بالترتيب، واحد ورا التاني */
    var rest = LEVELS.filter(function (L) { return L !== cur; });
    var i = 0;
    (function next() {
      if (i >= rest.length) { return; }
      idle(function () { loadLevel(rest[i++], function () { setTimeout(next, 400); }); });
    })();
  }

  /* openStory لازم يتأكد إن نص القصة اتحمّل */
  var origOpen = window.openStory;
  if (typeof origOpen === "function") {
    window.openStory = function (id) {
      var sid = (id && typeof id === "object") ? id.id : id;
      var meta = null;
      metaList().forEach(function (m) { if (m.id === sid) { meta = m; } });
      if (meta && state[meta.level] !== "done") {
        var self = this, args = arguments;
        loadLevel(meta.level, function () {
          try { origOpen.apply(self, args); } catch (e) {}
        });
        return null;
      }
      return origOpen.apply(this, arguments);
    };
  }

  window.HKStoryLoader = {
    v: 1, boot: boot, loadLevel: loadLevel, state: function () { return state; },
    loaded: function (L) { return state[L] === "done"; }
  };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () { setTimeout(boot, 0); });
  } else { setTimeout(boot, 0); }
})();
