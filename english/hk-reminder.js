/* حكايات — التذكير اليومي: صف واحد في شيت «المزيد» (سويتش + وقت + نص واضح).
   قبل كده العنصر كان موجود جوه كارت مخفي (0×0) ومفيش أي طريق للمستخدم يوصله. */
(function () {
  var K = "hk_reminder_v1";
  function get() { try { return JSON.parse(localStorage.getItem(K) || "{}") || {}; } catch (e) { return {}; } }
  function set(o) { try { localStorage.setItem(K, JSON.stringify(o)); } catch (e) {} }
  function say(m) {
    try { if (typeof window.toastMsg === "function") { window.toastMsg(m); return; } } catch (e) {}
    try { if (typeof window.toast === "function") { window.toast(m); } } catch (e) {}
  }
  function permState() {
    try { return (window.Notification && window.Notification.permission) || "unsupported"; } catch (e) { return "unsupported"; }
  }
  function deniedHint() { return "مقفول — الإشعارات مرفوضة. افتحها من إعدادات الجهاز، ثم التطبيقات، ثم حكايات، ثم الإشعارات، وبعدها فعّل التذكير"; }
  function label(on, t) {
    if (on) { return "هيفكرك تقرا كل يوم الساعة " + t; }
    if (permState() === "denied") { return deniedHint(); }
    return "مقفول — فعّله وهيفكرك كل يوم";
  }

  function build() {
    var st = get(), on = !!st.on, t = st.time || "20:00";
    var d = document.createElement("div");
    d.id = "hkRemRow";
    d.style.cssText = "grid-column:1/-1;margin-top:10px;padding:12px 14px;border-radius:14px;background:#16262e;border:1px solid #24343c;color:#EAF2F5;font:700 14px/1.5 Cairo,system-ui,sans-serif;direction:rtl";
    d.innerHTML =
      '<div style="display:flex;align-items:center;justify-content:space-between;gap:12px">' +
        '<div style="min-width:0"><div>تذكير يومي</div>' +
        '<div id="hkRemSub" style="font-weight:600;font-size:12.5px;color:#9FB6BE;margin-top:2px">' + label(on, t) + '</div></div>' +
        '<button id="hkRemSw" type="button" style="flex:0 0 auto;min-width:76px;min-height:40px;border-radius:12px;border:1px solid ' + (on ? '#3FD4C0' : '#3a4d57') + ';background:' + (on ? '#3FD4C0' : 'transparent') + ';color:' + (on ? '#07201D' : '#CFE7E2') + ';font:800 13px/1 Cairo,sans-serif;cursor:pointer">' + (on ? 'مفتوح' : 'مقفول') + '</button>' +
      '</div>' +
      '<div id="hkRemTimeWrap" style="margin-top:10px;display:' + (on ? 'flex' : 'none') + ';align-items:center;gap:10px">' +
        '<span style="font-weight:600;font-size:12.5px;color:#9FB6BE">الوقت</span>' +
        '<input id="hkRemTime" type="time" value="' + t + '" style="padding:8px 10px;border-radius:10px;border:1px solid #2b3d46;background:#0e1a20;color:#EAF2F5;font:700 14px/1 Cairo,sans-serif">' +
      '</div>';

    var sw = d.querySelector("#hkRemSw");
    var sub = d.querySelector("#hkRemSub");
    var wrap = d.querySelector("#hkRemTimeWrap");
    var time = d.querySelector("#hkRemTime");

    function paint(on2, t2) {
      sw.textContent = on2 ? "مفتوح" : "مقفول";
      sw.style.background = on2 ? "#3FD4C0" : "transparent";
      sw.style.color = on2 ? "#07201D" : "#CFE7E2";
      sw.style.borderColor = on2 ? "#3FD4C0" : "#3a4d57";
      sub.textContent = label(on2, t2);
      wrap.style.display = on2 ? "flex" : "none";
      time.value = t2;
    }

    sw.onclick = function () {
      var cur = get(), t2 = cur.time || "20:00";
      function off() { set({ on: false, time: t2 }); paint(false, t2); say("التذكير اتقفل"); }
      function on()  { set({ on: true, time: t2 });  paint(true, t2);  say("التذكير اتفعّل — هيفكرك كل يوم الساعة " + t2); }
      /* ممنوع السويتش يتفتح والإشعارات مرفوضة: كان بيتفتح وبيتحفظ on:true
         والتذكير مستحيل يوصل. دلوقتي بنستنى نتيجة الإذن الأول. */
      function blocked() { set({ on: false, time: t2 }); paint(false, t2); say(deniedHint()); }
      if (cur.on) { off(); return; }
      var perm = permState();
      if (perm === "granted") { on(); return; }
      if (perm === "denied" || perm === "unsupported") { blocked(); return; }
      try {
        /* الطلب لازم يتنادى جوه الضغطة نفسها (المتصفحات بترفض من غير gesture) */
        Notification.requestPermission().then(function (p2) {
          if (p2 === "granted") { on(); } else { blocked(); }
        }).catch(function () { blocked(); });
      } catch (e) { blocked(); }
    };

    time.onchange = function () {
      var v = time.value || "20:00";
      var cur = get();
      set({ on: !!cur.on, time: v });
      sub.textContent = label(!!cur.on, v);
      say("وقت التذكير بقى " + v);
    };

    return d;
  }

  function inject() {
    var sheet = document.getElementById("hkMoreSheet");
    if (!sheet || document.getElementById("hkRemRow")) { return; }
    var grid = sheet.querySelector(".grid") || sheet.querySelector(".box");
    if (!grid) { return; }
    grid.appendChild(build());
  }

  /* أي صف قديم (نسخة سابقة من الشيت) بيتشال وبيتبني من الحالة المحفوظة */
  function resync() {
    var st = get(), sub = document.getElementById("hkRemSub"), sw = document.getElementById("hkRemSw"), tw = document.getElementById("hkRemTimeWrap"), ti = document.getElementById("hkRemTime");
    if (!sub || !sw) { return; }
    var t = st.time || "20:00", on = !!st.on;
    sub.textContent = label(on, t);
    sw.textContent = on ? "مفتوح" : "مقفول";
    sw.style.background = on ? "#3FD4C0" : "transparent";
    sw.style.color = on ? "#07201D" : "#CFE7E2";
    sw.style.borderColor = on ? "#3FD4C0" : "#3a4d57";
    if (tw) { tw.style.display = on ? "flex" : "none"; }
    if (ti && ti.value !== t) { ti.value = t; }
  }

  if (document.readyState === "loading") { document.addEventListener("DOMContentLoaded", inject); } else { inject(); }
  setInterval(function () { inject(); try { resync(); } catch (e) {} }, 1500);
  window.HKReminder = { get: get, set: set, refresh: inject };
})();
