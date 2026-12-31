/* ============================================================
   حكايات · hk-story-loader.js · v2
   ميتاداتا القصص بس في أول تحميل، والنص بينزل مستوى مستوى.
   آمن: مفيش قصة تختفي — الميتاداتا تتدفع في STORIES، والنص
   بيستبدل في نفس الفهرس لما ينزل. وopenStory بتستنى النص لو لسه.
   ============================================================ */
(function () {
  "use strict";
  if (window.HKStoryLoader && window.HKStoryLoader.v >= 2) { return; }
  var LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"];
  var state = {}, waiting = {}, VER = "?v=33", started = false;
  function meta() { return window.HK_STORY_META || []; }
  function texts() { return window.HK_STORY_TEXT || (window.HK_STORY_TEXT = {}); }
  function S() { return (typeof STORIES !== "undefined" && STORIES) ? STORIES : null; }

  function pushMeta() {
    var arr = S(); if (!arr) { return false; }
    var have = {}, i, m = meta();
    for (i = 0; i < arr.length; i++) { if (arr[i] && arr[i].id) { have[arr[i].id] = 1; } }
    for (i = 0; i < m.length; i++) {
      var e = m[i];
      if (!e || !e.id || have[e.id]) { continue; }
      e.hasText = 0;
      arr.push(e); have[e.id] = 1;
    }
    return true;
  }

  function applyLevels(list) {
    var map = window.hkStoryLevels;
    if (!map || !list) { return; }
    for (var i = 0; i < list.length; i++) {
      var lv = list[i] && map[list[i].id];
      if (lv) { list[i].level = lv; }
    }
  }

  function mergeLevel(L) {
    var arr = S(); if (!arr) { return; }
    var list = texts()[L] || [], idx = {}, k;
    applyLevels(list);
    for (k = 0; k < arr.length; k++) { if (arr[k] && arr[k].id) { idx[arr[k].id] = k; } }
    for (k = 0; k < list.length; k++) {
      var full = list[k]; if (!full || !full.id) { continue; }
      full.hasText = 1;
      if (idx[full.id] !== undefined) { arr[idx[full.id]] = full; }
      else { arr.push(full); idx[full.id] = arr.length - 1; }
    }
  }

  function refresh() {
    try { if (typeof window.renderPath === "function") { window.renderPath(); } } catch (e) {}
    try { if (typeof window.renderHome === "function") { window.renderHome(); } } catch (e) {}
    try { if (typeof window.renderLevels === "function") { window.renderLevels(); } } catch (e) {}
    try { document.dispatchEvent(new CustomEvent("hk-stories-loaded")); } catch (e) {}
  }

  function levelDone(L, failed) {
    /* مستوى بيفشل أو entry وحش ما يوقفش السلسلة: الكولباكات بتشتغل في كل
       الحالات، وأي مستوى يخلص بنضمن إن الـprefetch ماشي. */
    state[L] = failed ? "error" : "done";
    try { if (!failed) { mergeLevel(L); } } catch (e) { state[L] = "error"; }
    try { refresh(); } catch (e) {}
    var q = waiting[L] || []; waiting[L] = [];
    for (var i = 0; i < q.length; i++) { try { q[i](); } catch (e) {} }
    try { if (!started) { start(); } } catch (e) {}
  }

  function loadLevel(L, cb) {
    if (!L || LEVELS.indexOf(L) < 0) { if (cb) { cb(); } return; }
    if (state[L] === "done") { if (cb) { cb(); } return; }
    if (cb) { (waiting[L] = waiting[L] || []).push(cb); }
    if (state[L] === "loading") { return; }
    state[L] = "loading";
    var s = document.createElement("script");
    s.src = "stories-text-" + L + ".js" + VER;
    s.async = true;
    s.onload = function () { levelDone(L, false); };
    s.onerror = function () { setTimeout(function () { levelDone(L, true); }, 0); };
    document.head.appendChild(s);
  }

  function currentLevel() {
    var L = "";
    try { L = (typeof window.currentLevel === "function") ? window.currentLevel() : ""; } catch (e) {}
    if (!L) { try { L = localStorage.getItem("hk_level_v1") || ""; } catch (e) {} }
    if (!L) { try { L = (window.libLevel || "") + ""; } catch (e) {} }
    return LEVELS.indexOf(L) >= 0 ? L : "A1";
  }

  /* القصة اللي نصها لسه ما نزلش: نستنى المستوى قبل ما نفتح */
  function hookOpen() {
    if (window.__hkOpenHooked) { return; }
    var orig = window.openStory;
    if (typeof orig !== "function") { return; }
    window.__hkOpenHooked = 1;
    window.openStory = function (id) {
      var arr = S(), st = null, i;
      if (arr) { for (i = 0; i < arr.length; i++) { if (arr[i] && arr[i].id === id) { st = arr[i]; break; } } }
      if (st && st.hasText === 0 && LEVELS.indexOf(st.level) >= 0) {
        loadLevel(st.level, function () { orig(id); });
        return;
      }
      return orig(id);
    };
  }

  function background() {
    var cur = currentLevel();
    loadLevel(cur, function () {
      var rest = LEVELS.filter(function (x) { return x !== cur; });
      var i = 0;
      (function next() {
        if (i >= rest.length) { return; }
        var L = rest[i++];
        loadLevel(L, function () { setTimeout(next, 60); });
      })();
    });
  }

  function start() { if (started) { return; } started = true; background(); }

  function boot() {
    pushMeta();
    applyLevels(S());
    hookOpen();
    refresh();
    /* مستوى المستخدم الحالي بس. قبل كده كنا بننزّل نصوص الستة مستويات (2.5 ميجا)
     في الخلفية مع أول فتحة — على نت الموبايل ده استهلاك باقة كبير من غير طلب.
     أي مستوى تاني بينزل عند أول قصة منه (hookOpen بيستنى التحميل). */
  loadLevel(currentLevel());
  }

  window.HKStoryLoader = {
    v: 2, list: LEVELS, start: start, load: loadLevel, merge: mergeLevel, pushMeta: pushMeta,
    state: function () { return { state: state, started: started }; }
  };

  if (document.readyState === "complete") { setTimeout(boot, 0); }
  else { window.addEventListener("load", function () { setTimeout(boot, 150); }); }
})();
