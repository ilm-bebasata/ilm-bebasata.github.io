/* حكايات · React loader — متولّد آليًا، متعدّلش بإيدك */
/* حزمة React (218 كيلو) مابتتحمّلش غير لما حد يطلبها بـ?react=1.
   قبل كده كانت بتتنزّل وتتنفّذ في كل فتحة، وكل استخدامها كان اختبار الدخان. */
if (/[?&]react=1/.test(location.search)) import("./assets/boot-C2ZwYFgj.js").then(function () {
  /* اختبار الدخان: ?react=1 بيركّب جزيرة React صغيرة فوق التطبيق للتأكد إن المسار شغّال */
  try {
    if (/[?&]react=1/.test(location.search) && window.HKReact) {
      var el = document.createElement("div");
      el.id = "hk-react-smoke";
      document.body.appendChild(el);
      window.HKReact.mount(el, "Smoke", {});
    }
  } catch (e) {}
}).catch(function (e) { try { console.warn("HKReact load failed", e); } catch (_) {} });
