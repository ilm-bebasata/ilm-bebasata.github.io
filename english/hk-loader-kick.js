/* شبكة أمان: نص القصص لازم ينزل لكل المستويات بعد التحميل.
   على 106 كان A1 بس اللي بينزل، فباقي المستويات بتفضل metadata من غير نص
   واختبار الكلمات بيرمي «مفيش كلمات» وهو غلط. start() آمن لو اتنادى أكتر من مرة. */
(function () {
  if (window.__hkLoaderKick) { return; }
  window.__hkLoaderKick = 1;
  function kick() {
    try { if (window.HKStoryLoader && typeof HKStoryLoader.start === "function") { HKStoryLoader.start(); } } catch (e) {}
  }
  if (document.readyState === "complete") { setTimeout(kick, 2500); }
  else { window.addEventListener("load", function () { setTimeout(kick, 2500); }); }
})();
