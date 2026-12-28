/* حكايات — شبكة أمان للأزرار الأساسية
   لو أي زرار في الأونبوردنج ما اتبرمجش (ترتيب سكربتات اتغيّر، سكربت وقع، ربط اتلغى)،
   بنديله سلوك افتراضي معقول بدل ما يبقى ميت. مابيلمسش أي زرار اشتغل خلاص. */
(function () {
  var IDS = ["obGo", "obGo2", "obGo3", "obTest", "obKnow", "obHave", "obSkip", "obQNext"];

  function revealLevels() {
    var lv = document.getElementById("obLv");
    var nx = document.getElementById("obQNext");
    if (lv) lv.style.display = "";
    if (nx) nx.style.display = "";
  }

  function fallback(b) {
    if (!b) return;
    if (b.id === "obTest") {
      var T0 = window.HKLevelTest;
      if (T0 && typeof T0.open === "function") {
        try { T0.open("test"); return; } catch (e) {}
      }
      revealLevels();
      return;
    }
    if (b.id === "obKnow") { revealLevels(); return; }
    if (b.id === "obSkip") {
      try { localStorage.setItem("hk_onb_v1", JSON.stringify({ done: 1, step: 9 })); } catch (e) {}
      var onb = document.getElementById("hkOnb");
      if (onb) onb.style.display = "none";
      document.body.classList.remove("hkonb-on");
      try { if (typeof window.go === "function") go("s-path"); } catch (e) {}
      return;
    }
    /* obGo/obGo2/obGo3/obHave/obQNext: نجرّب نظهر الاختيار بدل ما الشاشة تفضل ساكتة */
    revealLevels();
  }

  function guard(b) {
    if (!b || b.getAttribute("data-hk-safe")) return;
    b.setAttribute("data-hk-safe", "1");
    if (typeof b.onclick === "function") {
      var f = b.onclick;
      b.onclick = function (ev) {
        try { return f.call(this, ev); }
        catch (err) {
          try { console.warn("hk-safe:", b.id, err && err.message); } catch (e) {}
          fallback(b);
        }
      };
    } else {
      b.onclick = function () { fallback(b); };
    }
  }

  function sweep() {
    for (var i = 0; i < IDS.length; i++) guard(document.getElementById(IDS[i]));
  }

  /* لو الربط اتعمل بعد كده (hk-onb بيرسم ويربط)، بنلقطه عند أول ضغطة */
  document.addEventListener("click", function (e) {
    var b = e.target && e.target.closest ? e.target.closest("#obGo,#obGo2,#obGo3,#obTest,#obKnow,#obHave,#obSkip,#obQNext") : null;
    if (!b) return;
    var f = b.onclick;
    if (typeof f !== "function") {
      /* مفيش هاندلر خالص: نشغّل السلوك الافتراضي في نفس الضغطة */
      try { fallback(b); } catch (err) {}
      b.onclick = function () { fallback(b); };
      b.setAttribute("data-hk-safe", "1");
      return;
    }
    if (f.__hkSafe) return;
    /* بنغلّف الهاندلر الحالي (حتى لو اتغيّر بعدنا) عشان أي خطأ ما يسيبش الزرار ميت */
    var wrapped = function (ev) {
      try { return f.call(this, ev); }
      catch (err) {
        try { console.warn("hk-safe:", b.id, err && err.message); } catch (e2) {}
        try { fallback(b); } catch (e3) {}
      }
    };
    wrapped.__hkSafe = 1;
    b.onclick = wrapped;
    b.setAttribute("data-hk-safe", "1");
  }, true);

  var mo = null;
  try {
    mo = new MutationObserver(function () { sweep(); });
    mo.observe(document.documentElement, { childList: true, subtree: true });
    setTimeout(function () { try { mo.disconnect(); } catch (e) {} }, 15000);
  } catch (e) {}

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () { sweep(); setTimeout(sweep, 600); setTimeout(sweep, 2000); });
  } else {
    sweep(); setTimeout(sweep, 600); setTimeout(sweep, 2000);
  }
})();
