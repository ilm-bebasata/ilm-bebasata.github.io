/* حكايات — شاشة الترحيب القديمة (#onb) لازم تختفي نهائيًا
   الأونبوردنج الجديد (#hkOnb) كان بيخفيها بـbody.hkonb-on، ولما يقفل الكلاس بيتشال
   فالشاشة القديمة ترجع فوق التطبيق (z-index 300) وتاكل كل اللمسات:
   التمارين مش بتتقدم، الأزرار ميتة، والهايلايت واقف. */
(function () {
  function kill() {
    var old = document.getElementById("onb");
    if (!old) return;
    try { old.style.display = "none"; } catch (e) {}
    try { old.style.pointerEvents = "none"; } catch (e) {}
    try { old.classList.add("hk-legacy-hide"); } catch (e) {}
  }

  var st = document.createElement("style");
  st.textContent = "#onb.hk-legacy-hide{display:none!important;pointer-events:none!important}";
  (document.head || document.documentElement).appendChild(st);

  kill();
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", kill);
  setTimeout(kill, 400);
  setTimeout(kill, 1500);

  /* لو أي حاجة رجّعتها تاني: نراقب إضافتها من جديد بس (مش أي تغيير سمة، عشان مايبقاش فيه لوب) */
  try {
    var mo = new MutationObserver(function (recs) {
      for (var i = 0; i < recs.length; i++) {
        var n = recs[i];
        for (var j = 0; j < n.addedNodes.length; j++) {
          var a = n.addedNodes[j];
          if (a && a.id === "onb") { kill(); }
        }
      }
    });
    mo.observe(document.body, { childList: true });
  } catch (e) {}
})();
