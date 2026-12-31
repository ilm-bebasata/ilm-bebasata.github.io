/* حكايات · React loader — متولّد آليًا، متعدّلش بإيدك */
import("./assets/boot-C2ZwYFgj.js").then(function () {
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
