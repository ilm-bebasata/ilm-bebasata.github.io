/* ============================================================
   حكايات — تسجيل الدخول وغرف الشات لكل مستوى
   ملف مستقل: english/auth.js  (+ english/chat.css)
   مفيش أي مكتبات خارجية على الصفحة — fetch بس.
   supabase-js بيتحمّل بس لما حد يدوس «كمّل بحساب جوجل»،
   عشان نستخدم supabase.auth.signInWithOAuth الرسمي من غير تقل الصفحة.
   البيانات: Supabase (Auth + Postgres REST).

   v2 (22/12):
   - زرار الحساب بقى عنصر جوه .nav (مش FAB عايم): مش بيغطي محتوى،
     وبيظهر في المسار/المكتبة/كلماتي بس (نفس شاشات الـnav)،
     وبيختفي لوحده في القارئ والاختبارات.
   - مش متسجل: «سجّل دخول». متسجل: صورته الأولى + اسمه.
   - جوه اللوحة: «كمّل بحساب جوجل» + «كمّل من غير حساب».
   - بوابة 13+ للغرف شغالة زي ما هي (وبتسأل السن لو الحساب جاي من جوجل).
   ============================================================ */
(function () {
  "use strict";

  /* لو الملف اتحمّل مرتين (hk-defer + طلب من الأونبوردنج) منعملش نسختين من الزرار واللوحة */
  if (window.HKAuth) { return; }

  /* ---------- الإعدادات ---------- */
  var CFG = {
    url: "https://ejsupkzkhelutmaumpqr.supabase.co",
    key: "sb_publishable_rzrj97-rxbYATDgQX4x_kg_BmW3Q2Y0",
    google: true,     /* زرار جوجل */
    supabaseCdn: "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.js",
    facebook: false,  /* زرار فيسبوك — بيتشغّل بس لو الـprovider متفعّل في Supabase */
    pollMs: 6000,     /* تحديث الشات كل 6 ثواني وهو مفتوح بس */
    maxLen: 300,
    levels: ["A1", "A2", "B1", "B2", "C1", "C2"],
    levelNames: { A1: "مبتدئ", A2: "أساسي", B1: "متوسط", B2: "متوسط عالي", C1: "متقدم", C2: "إتقان" }
  };

  var LS_KEY = "hk_auth_v1";   /* مفتاح مستقل عن ilm_hakayat_v1 */

  /* ---------- التطبيق الأندرويد (Capacitor) ----------
     جوه الـAPK الأوريجن https://localhost، وجوجل بترفض OAuth جوه WebView،
     وسوبابيز مش بتقبل https://localhost في قائمة الرجوع. فالدخول بره: متصفح
     النظام + رجوع بـdeep link على scheme التطبيق. على الويب كل ده متجاهل. */
  var NATIVE = (function () {
    try { return !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform()); } catch (e) { return false; }
  })();
  var DEEP_SCHEME = "com.basata.hakayat2";
  var DEEP_URL = DEEP_SCHEME + "://auth-callback";
  /* صفحة الرجوع بعد جوجل: لازم تفضل على أوريجن مسموح في سوبابيز، والصفحة
     نفسها بتحوّل التوكن للتطبيق بالـdeep link (سكريبت hkAppAuthBounce). */
  var APP_RETURN = "https://ilm-bebasata.github.io/english/index.html?from=app";

  /* شاشة اختيار اللغة (#hkLang, z-index 100001) والأونبوردنج (#onb) بيترسموا
     فوق لوحة الحساب، فلما الدخول يرجع من جوجل أو من لينك استرجاع على جهاز جديد
     اللوحة بتفتح تحتهم ومش بتتبان. بنشيلهم بس في لحظة الرجوع دي. */
  function dismissOnboarding() {
    try {
      ["onb", "hkLang"].forEach(function (id) {
        var o = document.getElementById(id);
        if (o) { o.style.display = "none"; o.classList.remove("on"); }
      });
      document.body.classList.remove("onb", "hk-picking");
    } catch (e) {}
  }

  function capPlugin(name) {
    try {
      var C = window.Capacitor;
      if (C && C.Plugins && C.Plugins[name]) return C.Plugins[name];
      if (C && typeof C.registerPlugin === "function") return C.registerPlugin(name);
    } catch (e) {}
    return null;
  }
  var ST = {
    session: null,
    profile: null,
    level: null,
    view: "login",     /* login | signup | chat | account */
    email: "",
    messages: [],
    lastId: 0,
    timer: null,
    sending: false,
    lastSendAt: 0,
    reports: {},
    sbLoading: null
  };

  /* ---------- اللغة: اللوحة بتتبع لغة الواجهة ---------- */
  function uiEn() {
    try { if (document.body && document.body.classList.contains("hk-en")) { return true; } } catch (e) {}
    try { return String(localStorage.getItem("hk_lang_v1") || "").toLowerCase() === "en"; } catch (e) {}
    return false;
  }
  function T(ar, en) { return uiEn() ? en : ar; }

  /* ---------- أدوات صغيرة ---------- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function ready(fn) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fn);
    else fn();
  }
  function toast(msg) {
    var el = document.getElementById("toast");
    if (el) {
      el.textContent = msg;
      el.classList.add("on");
      clearTimeout(el._t);
      el._t = setTimeout(function () { el.classList.remove("on"); }, 2200);
      return;
    }
    var hk = document.getElementById("hkToast");
    if (!hk) { hk = document.createElement("div"); hk.id = "hkToast"; document.body.appendChild(hk); }
    hk.textContent = msg; hk.classList.add("on");
    clearTimeout(hk._t);
    hk._t = setTimeout(function () { hk.classList.remove("on"); }, 2400);
  }

  /* ---------- الجلسة ---------- */
  function jwtPayload(tok) {
    try {
      var p = tok.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
      return JSON.parse(decodeURIComponent(escape(atob(p))));
    } catch (e) { return {}; }
  }
  function saveSession(s) {
    ST.session = s;
    try { localStorage.setItem(LS_KEY, JSON.stringify(s)); } catch (e) {}
  }
  function loadSession() {
    try {
      var s = JSON.parse(localStorage.getItem(LS_KEY) || "null");
      if (s && s.access_token) { ST.session = s; return true; }
    } catch (e) {}
    return false;
  }
  function clearSession() {
    ST.session = null; ST.profile = null; ST.messages = []; ST.lastId = 0;
    try { localStorage.removeItem(LS_KEY); } catch (e) {}
  }
  function userId() {
    if (!ST.session) return null;
    if (ST.session.user_id) return ST.session.user_id;
    var p = jwtPayload(ST.session.access_token);
    ST.session.user_id = p.sub || null;
    return ST.session.user_id;
  }
  function userEmail() {
    if (!ST.session) return "";
    if (ST.session.email) return ST.session.email;
    var p = jwtPayload(ST.session.access_token);
    ST.session.email = p.email || "";
    return ST.session.email;
  }

  function makeSession(j) {
    var s = {
      access_token: j.access_token,
      refresh_token: j.refresh_token,
      expires_at: Date.now() + ((j.expires_in || 3600) * 1000) - 30000
    };
    var p = jwtPayload(s.access_token);
    s.user_id = p.sub || (j.user && j.user.id) || null;
    s.email = (j.user && j.user.email) || p.email || "";
    return s;
  }

  function refreshSession() {
    if (!ST.session || !ST.session.refresh_token) return Promise.reject(new Error("no session"));
    return fetch(CFG.url + "/auth/v1/token?grant_type=refresh_token", {
      method: "POST",
      headers: { apikey: CFG.key, "Content-Type": "application/json" },
      body: JSON.stringify({ refresh_token: ST.session.refresh_token })
    }).then(function (r) {
      /* 401 عشان loadAll يمسح الجلسة الميتة ويرجّع شاشة الدخول بدل ما يفضل معلّق */
      if (!r.ok) { var rf = new Error("refresh failed"); rf.status = 401; throw rf; }
      return r.json();
    }).then(function (j) { saveSession(makeSession(j)); return ST.session; });
  }

  function ensureToken() {
    if (!ST.session) { var noSess = new Error("not signed in"); noSess.status = 401; return Promise.reject(noSess); }
    if (ST.session.expires_at && ST.session.expires_at > Date.now()) return Promise.resolve(ST.session);
    return refreshSession();
  }

  /* ---------- نداءات Supabase ---------- */
  function authCall(path, body) {
    return fetch(CFG.url + path, {
      method: "POST",
      headers: { apikey: CFG.key, "Content-Type": "application/json" },
      body: JSON.stringify(body || {})
    }).then(function (r) {
      return r.text().then(function (t) {
        var j = null;
        try { j = t ? JSON.parse(t) : null; } catch (e) {}
        if (!r.ok) {
          var msg = (j && (j.msg || j.message || j.error_description || j.error)) || ("HTTP " + r.status);
          var err = new Error(msg); err.status = r.status; err.code = j && (j.error_code || j.code); throw err;
        }
        return j;
      });
    });
  }

  function db(method, path, body, extraHeaders) {
    return ensureToken().then(function (s) {
      var h = {
        apikey: CFG.key,
        Authorization: "Bearer " + s.access_token,
        "Content-Type": "application/json"
      };
      if (extraHeaders) for (var k in extraHeaders) h[k] = extraHeaders[k];
      return fetch(CFG.url + "/rest/v1" + path, {
        method: method,
        headers: h,
        body: body ? JSON.stringify(body) : undefined
      }).then(function (r) {
        return r.text().then(function (t) {
          var j = null;
          try { j = t ? JSON.parse(t) : null; } catch (e) {}
          if (!r.ok) {
            var msg = (j && (j.message || j.hint || j.details)) || ("HTTP " + r.status);
            var err = new Error(msg); err.status = r.status; throw err;
          }
          return j;
        });
      });
    });
  }

  /* ---------- فلاتر الإشراف (قبل الإرسال) ---------- */
  var LINK_RE = /(https?:\/\/|www\.|\b[a-z0-9-]{2,}\.(com|net|org|io|me|ly|co|info|xyz|link|app|dev|edu|gov|tv|shop|site|online|store|blog|eg|sa|uk)\b)/i;
  var PHONE_RE = /(\+?\d[\d\s\-().]{7,}\d)|([0-9][\s\-().]{0,3}){8,}/;
  var CONTACT_RE = /(whats\s*app|whatsapp|واتس|تلجرام|تيليجرام|telegram|t\.me|instagram|انستجرام|سناب|snapchat|@[a-z0-9_.]{3,})/i;
  var BAD_RE = /(كلب|حمار|غبي|تافه|خر[اي]|شرموط|قحب|كس|طيز|زبي|nigg|fuck|shit|bitch|asshole|porn)/i;

  function checkMessage(text) {
    var t = String(text || "").trim();
    if (!t) return { ok: false, why: "اكتب رسالة الأول" };
    if (t.length > CFG.maxLen) return { ok: false, why: "الرسالة أطول من " + CFG.maxLen + " حرف" };
    if (LINK_RE.test(t)) return { ok: false, why: "ممنوع اللينكات هنا" };
    if (PHONE_RE.test(t)) return { ok: false, why: "ممنوع أرقام تليفونات أو أرقام تواصل" };
    if (CONTACT_RE.test(t)) return { ok: false, why: "ممنوع حسابات تواصل اجتماعي أو يوزرنيمات" };
    if (BAD_RE.test(t)) return { ok: false, why: "الكلام ده مرفوض هنا، خلينا محترمين" };
    if (t.replace(/[^\u0600-\u06FFa-zA-Z]/g, "").length < 2) return { ok: false, why: "رسالة قصيرة أوي" };
    return { ok: true };
  }

  /* ---------- الحالة الأولية ---------- */
  function detectLevel() {
    var lv = (typeof window.libLevel === "string" && window.libLevel) ? window.libLevel : null;
    if (lv && CFG.levels.indexOf(lv) > -1) return lv;
    try {
      var s = JSON.parse(localStorage.getItem("ilm_hakayat_v1") || "{}");
      if (s && s.level && CFG.levels.indexOf(s.level) > -1) return s.level;
    } catch (e) {}
    return "A1";
  }

  function randomNick() {
    var n = 1000 + Math.floor(Math.random() * 9000);
    return "متعلم " + n;
  }

  /* ---------- الواجهة ---------- */
  var UI = {};

  /* ---------- زرار الحساب ---------- */
  var ACCT_ID = "hkFab";   /* نفس الـid القديم: أي كود في التطبيق بيدوس عليه يفضل شغال */
  var PERSON_SVG = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" ' +
    'stroke-width="2" stroke-linecap="round" aria-hidden="true">' +
    '<circle cx="12" cy="8.4" r="3.5"/><path d="M4.9 20c1.4-3.5 4.1-5.3 7.1-5.3s5.7 1.8 7.1 5.3"/></svg>';

  function imp(el, prop, val) {
    try { el.style.setProperty(prop, val, "important"); } catch (e) { el.style[prop] = val; }
  }

  function buildAcctBtn() {
    var b = document.createElement("button");
    b.id = ACCT_ID;
    b.type = "button";
    b.className = "hk-navacct";
    b.setAttribute("data-hk-acct", "1");
    b.innerHTML = '<span class="hk-navacct-av" id="hkAcctAv"></span>' +
                  '<span class="hk-navacct-t" id="hkAcctT">سجّل دخول</span>';
    b.addEventListener("click", openPanel);

    /* جوه الـnav = نفس مكان بقية التبويبات: مش بيغطي محتوى ومش بيتعارض معاها
       (وgo() بيخفي الـnav كله في القارئ والاختبارات فالزرار بيختفي معاه) */
    /* مكان الحساب: شاشة «عن التطبيق» — مش شريط التابات */
    var host = document.querySelector("#s-about .wrap");
    if (host) {
      b.className = "hk-aboutacct";
      host.appendChild(b);
      imp(b, "display", "flex");
      imp(b, "width", "100%");
      imp(b, "min-height", "52px");
      imp(b, "margin-top", "12px");
      imp(b, "border-radius", "14px");
      imp(b, "border", "1px solid #223C45");
      imp(b, "background", "#17292F");
      imp(b, "color", "#EAF2F5");
      imp(b, "font-size", "14px");
      imp(b, "font-weight", "800");
      imp(b, "gap", "8px");
    } else {
      document.body.appendChild(b);
      imp(b, "position", "fixed");
      imp(b, "inset-inline-end", "12px");
      imp(b, "bottom", "calc(84px + env(safe-area-inset-bottom))");
      imp(b, "z-index", "310");
      imp(b, "border-radius", "999px");
      imp(b, "padding", "10px 14px");
      imp(b, "background", "linear-gradient(160deg,#ff9d55,#f4701f)");
      imp(b, "color", "#20140a");
      imp(b, "box-shadow", "0 10px 24px rgba(244,112,31,.35)");
    }

    /* index.html بيخفي #hkFab بـdisplay:none!important — الإنلاين أهم من الورقة */
    imp(b, "display", "flex");
    imp(b, "flex", "1 1 0");
    imp(b, "min-width", "0");
    imp(b, "flex-direction", "column");
    imp(b, "align-items", "center");
    imp(b, "justify-content", "center");
    imp(b, "gap", "2px");
    imp(b, "padding", "4px 0");
    imp(b, "border", "0");
    imp(b, "background", "transparent");
    imp(b, "font-family", "inherit");
    imp(b, "font-size", "10.5px");
    imp(b, "font-weight", "800");
    imp(b, "line-height", "1.1");
    imp(b, "border-radius", "12px");
    imp(b, "cursor", "pointer");
    imp(b, "-webkit-tap-highlight-color", "transparent");
    imp(b, "position", "relative");
    imp(b, "left", "auto");
    imp(b, "bottom", "auto");
    imp(b, "inset-inline-end", "auto");
    imp(b, "z-index", "auto");
    imp(b, "box-shadow", "none");

    var av = document.getElementById("hkAcctAv");
    imp(av, "display", "grid");
    imp(av, "place-items", "center");
    imp(av, "width", "22px");
    imp(av, "height", "22px");
    imp(av, "border-radius", "50%");
    imp(av, "font-size", "11.5px");
    imp(av, "font-weight", "900");
    imp(av, "line-height", "1");
    imp(av, "overflow", "hidden");

    var tx = document.getElementById("hkAcctT");
    imp(tx, "max-width", "100%");
    imp(tx, "overflow", "hidden");
    imp(tx, "text-overflow", "ellipsis");
    imp(tx, "white-space", "nowrap");

    UI.acct = b;
    syncAcct();
  }

  /* ---------- مصدر واحد للحقيقة: متسجل ولا لأ ----------
     الزرار واللوحة والغرفة كلهم بيقروا من هنا، مش من متغير داخلي ممكن يبقى
     قديم (الجلسة بتتكتب في localStorage من auth.js ومن groupchat.js). */
  function isSignedIn() {
    if (!ST.session) { try { loadSession(); } catch (e) {} }
    if (!ST.session && window.HKAuth && typeof window.HKAuth.session === "function") {
      try { var s = window.HKAuth.session(); if (s && s.access_token) { ST.session = s; } } catch (e) {}
    }
    return !!(ST.session && ST.session.access_token);
  }

  function syncAcct() {
    var b = UI.acct || document.getElementById(ACCT_ID);
    if (!b) return;
    var av = document.getElementById("hkAcctAv");
    var tx = document.getElementById("hkAcctT");
    if (!av || !tx) return;
    var signed = isSignedIn();
    /* الشاشات اللي التطبيق نفسه بيعتبرها "شاشة واحدة، شغل واحد":
       الأونبوردنج — الزرار يستخبى معاه */
    var busy = document.body.classList.contains("onb");
    imp(b, "display", busy ? "none" : "flex");

    var label = T("سجّل دخول", "Sign in");
    if (signed) {
      var nm = ((ST.profile && ST.profile.nick) || "").replace(/^\s+|\s+$/g, "");
      label = nm || T("حسابي", "My account");
      var initial = esc((nm || userEmail() || "?").charAt(0).toUpperCase());
      if (av.getAttribute("data-kind") !== "letter") {
        av.innerHTML = "<b>" + initial + "</b>";
        av.setAttribute("data-kind", "letter");
      } else {
        var bb = av.firstChild;
        if (bb && bb.textContent !== initial) bb.textContent = initial;
      }
      imp(av, "background", "linear-gradient(160deg,#ff9d55,#f4701f)");
      imp(av, "color", "#20140a");
      imp(tx, "color", "#F1F7FB");
    } else {
      if (av.getAttribute("data-kind") !== "icon") {
        av.innerHTML = PERSON_SVG;
        av.setAttribute("data-kind", "icon");
      }
      imp(av, "background", "transparent");
      imp(av, "color", "#f4701f");
      imp(tx, "color", "#f4701f");
    }
    if (tx.textContent !== label) tx.textContent = label;
    av.setAttribute("aria-hidden", "true");
    b.setAttribute("aria-label", signed ? (T("حسابي — ", "My account — ") + label) : T("سجّل دخول أو اعمل حساب", "Sign in or create an account"));
    b.setAttribute("data-signed", signed ? "1" : "0");
  }

  function buildShell() {
    buildAcctBtn();

    var ov = document.createElement("div");
    ov.id = "hkOverlay";
    ov.className = "hk-hide";
    ov.innerHTML =
      '<div id="hkPanel" role="dialog" aria-modal="true" aria-label="غرف الشات">' +
        '<div class="hk-head">' +
          '<button class="hk-x" id="hkClose" type="button" aria-label="قفل">✕</button>' +
          '<div class="hk-title" id="hkTitle">غرف الشات</div>' +
          '<button class="hk-acct" id="hkAcct" type="button" aria-label="حسابي">' + PERSON_SVG + '</button>' +
        '</div>' +
        '<div class="hk-body" id="hkBody"></div>' +
      '</div>';
    document.body.appendChild(ov);

    /* app.v5.js بيعمل #hkToast عند أول رسالة — نستخدمه بدل ما نعمل واحد تاني بنفس الـid */
    var t = document.getElementById("hkToast");
    if (!t) { t = document.createElement("div"); t.id = "hkToast"; document.body.appendChild(t); }

    /* اللوحة مودال: لازم تبقى فوق أي زرار عايم في التطبيق (#hkgFab z-index:700) */
    imp(ov, "z-index", "900");
    UI.overlay = ov; UI.body = $("#hkBody", ov); UI.title = $("#hkTitle", ov);
    $("#hkClose", ov).addEventListener("click", closePanel);
    $("#hkAcct", ov).addEventListener("click", function () {
      if (!isSignedIn()) return render();
      ST.view = "account"; render();
    });
    ov.addEventListener("click", function (e) { if (e.target === ov) closePanel(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") closePanel(); });
  }

  function openPanel() {
    UI.overlay.classList.remove("hk-hide");
    document.documentElement.classList.add("hk-lock");
    if (isSignedIn()) {
      /* متسجل: اللوحة بتفتح على الحساب (خروج + مدخل الغرف) */
      ST.view = "account";
      try { loadAll().catch(function () {}); } catch (e) {}
    } else if (ST.view === "chat" || ST.view === "account" || ST.view === "age") {
      ST.view = "login";
    }
    render();
  }
  /* فتح ورقة الحساب على طول (من جوه الغرفة) */
  function openAccount() {
    UI.overlay.classList.remove("hk-hide");
    document.documentElement.classList.add("hk-lock");
    ST.view = "account";
    render();
  }
  function closePanel() {
    UI.overlay.classList.add("hk-hide");
    document.documentElement.classList.remove("hk-lock");
    stopPoll();
    syncAcct();
  }

  /* ---- السن من الـJWT (نفس اللي groupchat.js بيقراه) ---- */
  function metaOf(tok) {
    var p = jwtPayload(tok || "");
    return (p && p.user_metadata) || {};
  }
  function myAge() {
    if (!ST.session) return null;
    var a = metaOf(ST.session.access_token).age;
    if (a == null) a = (ST.session.meta && ST.session.meta.age);
    if (a == null) return null;
    var n = parseInt(a, 10);
    return isNaN(n) ? null : n;
  }

  function render() {
    if (!UI.body) return;
    if (!isSignedIn()) {
      if (ST.view === "forgot") {
        UI.title.textContent = T("نسيت كلمة السر", "Forgot password");
        UI.body.innerHTML = viewForgot();
        bindForgot();
        syncAcct();
        return;
      }
      UI.title.textContent = ST.view === "signup" ? T("حساب جديد", "New account") : T("دخول", "Sign in");
      UI.body.innerHTML = viewAuth();
      bindAuth();
      syncAcct();
      return;
    }
    /* رجوع من لينك استرجاع كلمة السر: الجلسة موجودة، بس محتاجين كلمة سر جديدة */
    if (ST.view === "newpass") {
      UI.title.textContent = T("كلمة سر جديدة", "New password");
      UI.body.innerHTML = viewNewPass();
      bindNewPass();
      syncAcct();
      return;
    }
    var age = myAge();
    /* السن مطلوب للغرفة بس؛ لوحة الحساب بتتفتح دايماً */
    if (ST.view === "chat") {
      if (age === null) {
        UI.title.textContent = T("قبل ما ندخل", "One thing first");
        UI.body.innerHTML = viewAge();
        bindAge();
        syncAcct();
        return;
      }
      if (age >= 13 && window.GROUPCHAT && typeof window.GROUPCHAT.open === "function") {
        closePanel();
        window.GROUPCHAT.open();
        return;
      }
    }
    UI.title.textContent = T("حسابي", "My account");
    UI.body.innerHTML = viewAccount();
    bindAccount();
    syncAcct();
  }

  /* ---- شاشة الدخول / حساب جديد ---- */
  var GOOGLE_SVG = '<svg viewBox="0 0 48 48" width="18" height="18"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9 3.5l6.7-6.7C35.6 2.5 30.2 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.8 6.1C12.3 13.2 17.6 9.5 24 9.5z"/><path fill="#4285F4" d="M46.1 24.6c0-1.6-.1-2.8-.4-4.1H24v8.4h12.5c-.3 2.1-1.6 5.2-4.6 7.3l7.6 5.9c4.5-4.2 6.6-10.3 6.6-17.5z"/><path fill="#FBBC05" d="M10.4 28.7a14.5 14.5 0 0 1 0-9.4l-7.8-6.1a24 24 0 0 0 0 21.6l7.8-6.1z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.9l-7.6-5.9c-2.1 1.4-4.9 2.4-8.3 2.4-6.4 0-11.7-3.7-13.6-9.9l-7.8 6.1C6.5 42.6 14.6 48 24 48z"/></svg>';

  function viewAuth() {
    var isSignup = ST.view === "signup";
    var g = CFG.google
      ? '<button class="hk-oauth hk-g" type="button" data-act="google">' +
          '<span class="hk-oauth-ic" aria-hidden="true">' + GOOGLE_SVG + '</span>' +
          T("كمّل بحساب جوجل", "Continue with Google") + '</button>'
      : "";
    var f = CFG.facebook
      ? '<button class="hk-oauth hk-f" type="button" data-act="facebook">' +
          '<span class="hk-oauth-ic" aria-hidden="true" style="font-weight:900;color:#1877F2">f</span>' +
          T("الدخول بفيسبوك", "Continue with Facebook") + '</button>'
      : "";
    return '' +
      '<div class="hk-hero hk-hero-sm">' +
        '<h3>' + T("دخول الحساب", "Sign in") + '</h3>' +
        '<p>' + T("الحساب بيفتح غرفة مستواك (A1 → C2). مفيش اسم حقيقي ولا رقم تليفون — الإيميل للدخول بس.",
                  "An account opens the room for your level (A1 to C2). No real name, no phone number - the email is only for signing in.") + '</p>' +
      '</div>' +
      (g || f ? '<div class="hk-oauth-wrap">' + g + f + '</div><div class="hk-or"><span>' + T("أو بالإيميل", "or with email") + '</span></div>' : '') +
      '<form id="hkAuthForm" class="hk-form">' +
        '<label class="hk-lbl" for="hkEmail">' + T("الإيميل", "Email") + '</label>' +
        '<input id="hkEmail" class="hk-input" type="email" inputmode="email" autocomplete="email" ' +
          'dir="ltr" placeholder="you@example.com" value="' + esc(ST.email) + '" required>' +
        '<label class="hk-lbl" for="hkPass">' + T("كلمة السر", "Password") + '</label>' +
        '<input id="hkPass" class="hk-input" type="password" autocomplete="' + (isSignup ? "new-password" : "current-password") + '" ' +
          'dir="ltr" placeholder="' + (isSignup ? T("8 حروف على الأقل", "8 characters or more") : "••••••••") + '" minlength="8" required>' +
        (isSignup ? '<label class="hk-lbl" for="hkAge">' + T("سنك", "Your age") + '</label>' +
          '<input id="hkAge" class="hk-input" type="number" inputmode="numeric" min="1" max="99" dir="ltr" placeholder="14" required>' : '') +
        '<button class="hk-btn" type="submit" id="hkGo">' + (isSignup ? T("اعمل حساب", "Create account") : T("دخول", "Sign in")) + '</button>' +
      '</form>' +
      (isSignup ? '' : '<button class="hk-link" type="button" data-act="forgot" style="margin-top:6px">' + T("نسيت كلمة السر؟", "Forgot your password?") + '</button>') +
      '<button class="hk-btn hk-ghost hk-skip" type="button" data-act="skip" style="margin-top:10px">' + T("كمّل من غير حساب", "Continue without an account") + '</button>' +
      '<button class="hk-link" type="button" data-act="' + (isSignup ? "toLogin" : "toSignup") + '">' +
        (isSignup ? T("عندك حساب؟ ادخل", "Already have an account? Sign in") : T("معندكش حساب؟ اعمل واحد", "No account? Create one")) + '</button>' +
      '<p class="hk-note">' + T("القصص والكروت والقواميس شغالة من غير حساب خالص. الحساب بس لو عايز غرفة مستواك. بنحفظ الإيميل (للدخول) + اسم مستعار تختاره + رسايلك في الغرف — مفيش اسم حقيقي ولا رقم تليفون ولا صورة.",
        "Stories, cards and the word lists work with no account at all. The account is only for the room at your level. We store your email (sign-in only), a nickname you choose, and your room messages - no real name, no phone number, no photo.") + '</p>';
  }

  /* ---- نسيت كلمة السر ---- */
  function backUrl() {
    /* جوه التطبيق لينك الاسترجاع لازم يرجع بـdeep link، مش https://localhost */
    return NATIVE ? APP_RETURN : (location.origin + location.pathname);
  }

  function viewForgot() {
    return '' +
      '<div class="hk-hero hk-hero-sm">' +
        '<h3>' + T("نسيت كلمة السر؟", "Forgot your password?") + '</h3>' +
        '<p>' + T("اكتب إيميلك وهنبعتلك لينك تكتب بيه كلمة سر جديدة.", "Type your email and we will send you a link to set a new password.") + '</p>' +
      '</div>' +
      '<form id="hkForgotForm" class="hk-form">' +
        '<label class="hk-lbl" for="hkForgotEmail">' + T("الإيميل", "Email") + '</label>' +
        '<input id="hkForgotEmail" class="hk-input" type="email" inputmode="email" autocomplete="email" dir="ltr" placeholder="you@example.com" value="' + esc(ST.email) + '" required>' +
        '<button class="hk-btn" type="submit" id="hkForgotGo">' + T("ابعت اللينك", "Send the link") + '</button>' +
      '</form>' +
      '<button class="hk-link" type="button" data-act="toLogin">' + T("رجعت أفتكرها — ادخل", "I remember it - sign in") + '</button>' +
      '<p class="hk-note">' + T("اللينك بيوصل من noreply@mail.app.supabase.io. لو ملقيتوش، بص في السبام.", "The link comes from noreply@mail.app.supabase.io. If you cannot find it, check spam.") + '</p>';
  }

  function bindForgot() {
    var f = $("#hkForgotForm");
    if (f) f.addEventListener("submit", function (e) {
      e.preventDefault();
      var email = ($("#hkForgotEmail").value || "").trim().toLowerCase();
      var b = $("#hkForgotGo");
      if (!/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(email)) { toast("اكتب إيميل صح"); return; }
      b.disabled = true; b.textContent = T("بنبعت…", "Sending…");
      ST.email = email;
      authCall("/auth/v1/recover", { email: email, redirect_to: backUrl() }).then(function () {
        b.disabled = false; b.textContent = T("ابعت اللينك", "Send the link");
        toast("لو الإيميل ده معمول بيه حساب، اللينك في السكة");
        ST.view = "login"; render();
      }).catch(function (err) {
        b.disabled = false; b.textContent = T("ابعت اللينك", "Send the link");
        toast(/rate|too many/i.test(err.message || "") ? "طلبات كتير، استنى شوية وجرب تاني" : ("مش قادر أبعت: " + (err.message || "خطأ")));
      });
    });
    UI.body.querySelectorAll("[data-act]").forEach(function (btn) {
      if (btn.getAttribute("data-act") === "toLogin") btn.addEventListener("click", function () { ST.view = "login"; render(); });
    });
  }

  /* ---- كلمة سر جديدة (بعد الرجوع من لينك الاسترجاع) ---- */
  function viewNewPass() {
    return '' +
      '<div class="hk-hero hk-hero-sm">' +
        '<h3>' + T("كلمة سر جديدة", "New password") + '</h3>' +
        '<p>' + T("اكتب كلمة السر الجديدة مرتين.", "Type the new password twice.") + '</p>' +
      '</div>' +
      '<form id="hkNewPassForm" class="hk-form">' +
        '<label class="hk-lbl" for="hkNewPass1">' + T("كلمة السر الجديدة", "New password") + '</label>' +
        '<input id="hkNewPass1" class="hk-input" type="password" autocomplete="new-password" dir="ltr" minlength="8" placeholder="' + T("8 حروف على الأقل", "8 characters or more") + '" required>' +
        '<label class="hk-lbl" for="hkNewPass2">' + T("تاني مرة", "Again") + '</label>' +
        '<input id="hkNewPass2" class="hk-input" type="password" autocomplete="new-password" dir="ltr" minlength="8" required>' +
        '<button class="hk-btn" type="submit" id="hkNewPassGo">' + T("احفظ", "Save") + '</button>' +
      '</form>';
  }

  function bindNewPass() {
    var f = $("#hkNewPassForm");
    if (!f) return;
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var p1 = $("#hkNewPass1").value || "";
      var p2 = $("#hkNewPass2").value || "";
      var b = $("#hkNewPassGo");
      if (p1.length < 8) { toast("كلمة السر 8 حروف على الأقل"); return; }
      if (p1 !== p2) { toast("الكلمتين مش زي بعض"); return; }
      b.disabled = true; b.textContent = T("بنحفظ…", "Saving…");
      ensureToken().then(function (s) {
        return fetch(CFG.url + "/auth/v1/user", {
          method: "PUT",
          headers: { apikey: CFG.key, Authorization: "Bearer " + s.access_token, "Content-Type": "application/json" },
          body: JSON.stringify({ password: p1 })
        }).then(function (r) {
          if (!r.ok) {
            return r.text().then(function (t) {
              var j = null; try { j = JSON.parse(t); } catch (x) {}
              var err = new Error((j && (j.msg || j.message || j.error_description)) || ("HTTP " + r.status));
              err.status = r.status; throw err;
            });
          }
          return r.json();
        });
      }).then(function () {
        b.disabled = false; b.textContent = T("احفظ", "Save");
        toast("كلمة السر اتغيرت ✅");
        return loadAll().then(function () { ST.view = "account"; render(); })
          .catch(function () { ST.view = "account"; render(); });
      }).catch(function (err) {
        b.disabled = false; b.textContent = T("احفظ", "Save");
        toast(/rate|too many/i.test(err.message || "") ? "محاولات كتير، استنى شوية" : ("مش قادر أحفظ: " + (err.message || "خطأ")));
      });
    });
  }

  /* ---- خطوة السن (لحساب جاي من جوجل، مفيش معاه سن) ---- */
  function viewAge() {
    return '' +
      '<div class="hk-hero hk-hero-sm">' +
        '<div class="hk-hero-ic">🔒</div>' +
        '<h3>' + T("الغرف من 13 سنة", "Rooms are 13+") + '</h3>' +
        '<p>' + T("حسابك اتفعّل. قولنا سنك مرة واحدة بس، عشان نفتح غرفة مستواك — والباقي شغال عادي من غير أي حاجة.",
                  "Your account is active. Tell us your age once so we can open the room for your level - everything else already works.") + '</p>' +
      '</div>' +
      '<form id="hkAgeForm" class="hk-form">' +
        '<label class="hk-lbl" for="hkAgeOnly">' + T("سنك", "Your age") + '</label>' +
        '<input id="hkAgeOnly" class="hk-input" type="number" inputmode="numeric" min="1" max="99" dir="ltr" placeholder="14" required>' +
        '<button class="hk-btn" type="submit" id="hkAgeGo">' + T("كمّل", "Continue") + '</button>' +
      '</form>' +
      '<button class="hk-btn hk-ghost hk-skip" type="button" data-act="skip" style="margin-top:10px">' + T("كمّل من غير غرف (الغرف هتفضل مقفولة)", "Continue without rooms (rooms stay locked)") + '</button>' +
      '<p class="hk-note">' + T("القصص والكروت والقواميس مش محتاجة سن ولا حساب — بتفتح عادي.",
        "Stories, cards and the word lists need no age and no account - they open as usual.") + '</p>';
  }

  /* ---- الشات ---- */
  function viewChat() {
    var lv = ST.level || detectLevel();
    ST.level = lv;
    var chips = CFG.levels.map(function (c) {
      return '<button class="hk-chip' + (c === lv ? " on" : "") + '" type="button" data-lv="' + c + '">' +
        c + '<small>' + CFG.levelNames[c] + '</small></button>';
    }).join("");
    return '' +
      '<div class="hk-chips" role="tablist">' + chips + '</div>' +
      '<div class="hk-msgs" id="hkMsgs">' + viewMessages() + '</div>' +
      '<div class="hk-compose">' +
        '<textarea id="hkInput" class="hk-input hk-ta" rows="1" maxlength="' + CFG.maxLen + '" ' +
          'placeholder="اكتب رسالة قصيرة…"></textarea>' +
        '<button class="hk-send" id="hkSend" type="button" aria-label="ابعت">➤</button>' +
      '</div>' +
      '<div class="hk-meta"><span id="hkCount">0</span>/' + CFG.maxLen +
        '<span class="hk-rule">بدون روابط أو أرقام</span></div>';
  }

  function viewMessages() {
    if (!ST.messages.length) {
      return '<div class="hk-empty">' +
        '<div class="hk-empty-ic">🌱</div>' +
        '<b>مفيش رسائل في ' + esc(ST.level || "A1") + ' لسه</b>' +
        '<span>ابدأ انت الأول — اسأل سؤال أو اكتب جملة إنجليزي جديدة اتعلمتها.</span>' +
      '</div>';
    }
    var me = userId();
    return ST.messages.map(function (m) {
      var mine = m.user_id === me;
      var t = new Date(m.created_at);
      var hh = ("0" + t.getHours()).slice(-2) + ":" + ("0" + t.getMinutes()).slice(-2);
      return '<div class="hk-msg' + (mine ? " mine" : "") + '" data-id="' + m.id + '">' +
        '<div class="hk-mhead"><b>' + esc(mine ? "أنا" : m.nick || "متعلم") + '</b><span>' + hh + '</span></div>' +
        '<div class="hk-mbody">' + esc(m.body) + '</div>' +
        (mine ? "" : '<button class="hk-rep" type="button" data-rep="' + m.id + '" aria-label="إبلاغ">إبلاغ</button>') +
      '</div>';
    }).join("");
  }

  function viewAccount() {
    var p = ST.profile || { nick: randomNick(), level: ST.level || detectLevel() };
    var age = myAge();
    var lv = ST.level || detectLevel();
    var roomBtn = (age !== null && age >= 13)
      ? '<button class="hk-btn" type="button" data-act="room">' + T("ادخل غرفة مستواك (" + esc(lv) + ")", "Open your level room (" + esc(lv) + ")") + '</button>'
      : '<p class="hk-note">' + T("الغرف متاحة من 13 سنة. القصص والكروت والقواميس شغالة عادي.",
          "Rooms are for ages 13 and up. Stories, cards and the word lists work as usual.") + '</p>';
    return '' +
      '<div class="hk-acct-card">' +
        '<div class="hk-avatar">' + esc((p.nick || "م").trim().charAt(0)) + '</div>' +
        '<div class="hk-acct-info"><b>' + esc(p.nick) + '</b><span dir="ltr">' + esc(userEmail()) + '</span></div>' +
      '</div>' +
      roomBtn +
      '<form id="hkNickForm" class="hk-form">' +
        '<label class="hk-lbl" for="hkNick">' + T("اسمك في الشات (اسم مستعار، اختياري)", "Your chat name (a nickname, optional)") + '</label>' +
        '<input id="hkNick" class="hk-input" maxlength="20" value="' + esc(p.nick) + '">' +
        '<button class="hk-btn hk-ghost" type="submit">' + T("احفظ الاسم", "Save name") + '</button>' +
      '</form>' +
      '<div class="hk-priv">' +
        '<b>' + T("اللي بنحفظه عنك", "What we store about you") + '</b>' +
        '<span>' + T("الإيميل (للدخول بس) + اسم مستعار تختاره + رسايلك في الغرف. مفيش اسم حقيقي ولا رقم تليفون ولا صورة.",
          "Your email (sign-in only), a nickname you choose, and your room messages. No real name, no phone number, no photo.") + '</span>' +
        '<span>' + T("أي رسالة فيها لينك أو رقم تليفون أو حساب تواصل بتترفض تلقائيًا (في المتصفح وفي السيرفر)، وفي زر «إبلاغ» على كل رسالة.",
          "Any message with a link, a phone number or a social handle is rejected automatically (in the browser and on the server), and every message has a Report button.") + '</span>' +
      '</div>' +
      '<button class="hk-btn hk-ghost" type="button" data-act="logout">' + T("خروج", "Sign out") + '</button>' +
      '<button class="hk-btn hk-ghost" type="button" data-act="delacct" style="margin-top:10px;border-color:#7A2E2E;color:#FFB4B4">' + T("احذف حسابي", "Delete my account") + '</button>';
  }

  /* ---------- الأحداث ---------- */
  function bindAuth() {
    var form = $("#hkAuthForm");
    if (form) form.addEventListener("submit", function (e) {
      e.preventDefault();
      var email = ($("#hkEmail").value || "").trim().toLowerCase();
      var pass = $("#hkPass").value || "";
      var isSignup = ST.view === "signup";
      if (!/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(email)) { toast("اكتب إيميل صح"); return; }
      if (pass.length < 8) { toast("كلمة السر 8 حروف على الأقل"); return; }
      var age = 0;
      if (isSignup) {
        var av = ($("#hkAge") && $("#hkAge").value || "").trim();
        age = parseInt(av, 10);
        if (!age || age < 1 || age > 99) { toast("اكتب سنك"); return; }
        if (age < 13) { toast("التعلم شغال من غير حساب. الحساب والغرف من 13 سنة."); return; }
      }
      ST.email = email;
      var b = $("#hkGo"); b.disabled = true; b.textContent = isSignup ? "بنعمل الحساب…" : "بندخل…";
      var call = isSignup
        ? authCall("/auth/v1/signup", { email: email, password: pass, data: { age: age } })
        : authCall("/auth/v1/token?grant_type=password", { email: email, password: pass });
      call.then(function (j) {
        if (!j || !j.access_token) throw new Error("مفيش جلسة راجعة");
        saveSession(makeSession(j));
        ST.view = "account";
        return loadAll();
      }).then(function () { render(); syncAcct(); toast("أهلاً بيك 👋"); })
        .catch(function (err) {
          b.disabled = false; b.textContent = isSignup ? "اعمل حساب" : "دخول";
          toast(authError(err, isSignup));
        });
    });

    UI.body.querySelectorAll("[data-act]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var act = btn.getAttribute("data-act");
        if (act === "google") oauth("google");
        else if (act === "facebook") oauth("facebook");
        else if (act === "forgot") { ST.view = "forgot"; render(); }
        else if (act === "skip") { closePanel(); }
        else if (act === "toSignup") { ST.view = "signup"; render(); }
        else if (act === "toLogin") { ST.view = "login"; render(); }
      });
    });
  }

  /* ---- خطوة السن: بنحفظ السن في user_metadata ونحدّث التوكن ---- */
  function bindAge() {
    var f = $("#hkAgeForm");
    if (!f) return;
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var n = parseInt(($("#hkAgeOnly").value || "").trim(), 10);
      if (!n || n < 1 || n > 99) { toast("اكتب سنك"); return; }
      var b = $("#hkAgeGo");
      if (b) { b.disabled = true; b.textContent = "بنحفظ…"; }
      if (n < 13) { rejectUnderage(); return; }
      saveAge(n).then(function () {
        ST.view = "account";
        render();
      }).catch(function (err) {
        if (b) { b.disabled = false; b.textContent = "كمّل"; }
        toast("مش قادر أحفظ السن: " + ((err && err.message) || "جرّب تاني"));
      });
    });
    UI.body.querySelectorAll("[data-act]").forEach(function (btn) {
      if (btn.getAttribute("data-act") === "skip") btn.addEventListener("click", closePanel);
    });
  }


  /* ---- أقل من 13 في مسار جوجل: نقفل الحساب فوراً ومش بنحفظ أي حاجة ----
     Supabase مش بيسمح للمستخدم يحذف حسابه بنفسه (محتاج دالة سيرفر بمفتاح خدمة).
     فبنحاول نداء الدالة لو موجودة، ولو مش موجودة بنسجّل الطلب في قايمة حذف
     على الجهاز، وبنسجّل خروج فوري عشان مفيش حساب طفل يفضل مفتوح. */
  var LS_DEL = "hk_del_queue_v1";
  function queueDeletion(rec) {
    try {
      var q = JSON.parse(localStorage.getItem(LS_DEL) || "[]");
      if (!Array.isArray(q)) q = [];
      q.push(rec);
      localStorage.setItem(LS_DEL, JSON.stringify(q));
    } catch (e) {}
    try { console.warn("HK_DELETE_QUEUE", rec); } catch (e) {}
  }
  function deletionQueue() {
    try { return JSON.parse(localStorage.getItem(LS_DEL) || "[]"); } catch (e) { return []; }
  }
  function rejectUnderage() {
    var s = ST.session;
    var rec = { at: Date.now(), user_id: (s && s.user_id) || null, email: (s && s.email) || "", reason: "under13" };
    queueDeletion(rec);
    /* محاولة حذف فورية لو فيه دالة سيرفر (بترجع 404 لو لسه مش موجودة) */
    if (s && s.access_token) {
      fetch(CFG.url + "/rest/v1/rpc/delete_my_account", {
        method: "POST",
        headers: { apikey: CFG.key, Authorization: "Bearer " + s.access_token, "Content-Type": "application/json" },
        body: "{}"
      }).catch(function () {});
    }
    clearSession();
    ST.view = "login";
    stopPoll();
    render();
    syncAcct();
    if (s && s.access_token) {
      fetch(CFG.url + "/auth/v1/logout", {
        method: "POST",
        headers: { apikey: CFG.key, Authorization: "Bearer " + s.access_token }
      }).catch(function () {});
    }
    toast("السن أقل من 13: الحساب اتقفل فوراً والتطبيق شغال عادي من غير حساب.");
  }


  /* ---- حذف الحساب من جوه التطبيق ----
     بيستخدم دالة السيرفر delete_my_account (بتحذف صاحب التوكن بس).
     لو الدالة لسه مش منشورة، بنسجّل الطلب في القايمة وبنسجّل خروج. */
  function requestAccountDeletion() {
    var s = ST.session;
    if (!s || !s.access_token) { toast("مش مسجل دخول"); return Promise.reject(new Error("no session")); }
    return fetch(CFG.url + "/rest/v1/rpc/delete_my_account", {
      method: "POST",
      headers: { apikey: CFG.key, Authorization: "Bearer " + s.access_token, "Content-Type": "application/json" },
      body: "{}"
    }).then(function (r) {
      return r.text().then(function (t) {
        if (!r.ok) { var e = new Error("HTTP " + r.status); e.status = r.status; throw e; }
        var j = null; try { j = t ? JSON.parse(t) : null; } catch (e2) {}
        return j || {};
      });
    });
  }
  function deleteMyAccount() {
    var s = ST.session;
    var rec = { at: Date.now(), user_id: (s && s.user_id) || null, email: (s && s.email) || "", reason: "user_request" };
    requestAccountDeletion().then(function (j) {
      if (j && j.deleted) {
        clearSession(); ST.view = "login"; stopPoll(); render(); syncAcct();
        toast("اتحذف حسابك ورسايلك.");
      } else { throw new Error("no confirmation"); }
    }).catch(function (e) {
      queueDeletion(rec);
      clearSession(); ST.view = "login"; stopPoll(); render(); syncAcct();
      if (s && s.access_token) {
        fetch(CFG.url + "/auth/v1/logout", { method: "POST", headers: { apikey: CFG.key, Authorization: "Bearer " + s.access_token } }).catch(function () {});
      }
      toast("طلب الحذف اتسجل. الحساب اتقفل على الجهاز، وبيتم مسحه من السيرفر.");
    });
  }
  function confirmDelete() {
    window.__hkDel = (window.__hkDel || 0) + 1;
    clearTimeout(window.__hkDelT);
    window.__hkDelT = setTimeout(function () { window.__hkDel = 0; }, 10000);
    if (window.__hkDel === 1) {
      toast(T("حذف الحساب نهائي؟ ده بيمسح إيميلك ورسايلك في الغرف ومش بيرجع.", "Delete the account for good? Your email and room messages go too, and it cannot be undone."));
      return;
    }
    if (window.__hkDel === 2) {
      toast(T("متأكد؟ اضغط تاني للتأكيد النهائي.", "Are you sure? Press once more to confirm."));
      return;
    }
    window.__hkDel = 0;
    deleteMyAccount();
  }

  function saveAge(n) {
    return ensureToken().then(function (s) {
      return fetch(CFG.url + "/auth/v1/user", {
        method: "PUT",
        headers: { apikey: CFG.key, Authorization: "Bearer " + s.access_token, "Content-Type": "application/json" },
        body: JSON.stringify({ data: { age: n } })
      }).then(function (r) {
        return r.text().then(function (t) {
          var j = null;
          try { j = t ? JSON.parse(t) : null; } catch (e) {}
          if (!r.ok) {
            var err = new Error((j && (j.msg || j.message || j.error_description)) || ("HTTP " + r.status));
            err.status = r.status; throw err;
          }
          ST.session.meta = (j && j.user_metadata) || { age: n };
          try { localStorage.setItem(LS_KEY, JSON.stringify(ST.session)); } catch (e) {}
          /* التوكن القديم مش فيه السن — بنجدده عشان groupchat.js يقدر يقراه */
          return refreshSession().catch(function () { return ST.session; });
        });
      });
    });
  }

  function authError(err, isSignup) {
    var c = (err.code || "") + " " + (err.message || "");
    if (/invalid_credentials|Invalid login credentials/i.test(c)) return "الإيميل أو كلمة السر غلط";
    if (/user_already_exists|already registered/i.test(c)) return "الإيميل ده معمول بيه حساب — ادخل بدل ما تعمل جديد";
    if (/weak_password/i.test(c)) return "كلمة السر ضعيفة، خليها 8 حروف على الأقل";
    if (/email_address_invalid/i.test(c)) return "الإيميل ده مش مقبول، جرّب إيميل تاني";
    if (/rate|too many/i.test(c)) return "محاولات كتير، استنى دقيقة وجرب تاني";
    if (/signups not allowed/i.test(c)) return "التسجيل مقفول دلوقتي";
    return (isSignup ? "مش قادر أعمل الحساب: " : "مش قادر أدخل: ") + (err.message || "خطأ غير معروف");
  }

  function bindChat() {
    UI.body.querySelectorAll("[data-lv]").forEach(function (b) {
      b.addEventListener("click", function () {
        ST.level = b.getAttribute("data-lv");
        ST.messages = []; ST.lastId = 0;
        render();
        loadMessages(true);
      });
    });

    var input = $("#hkInput");
    var count = $("#hkCount");
    if (input) {
      input.addEventListener("input", function () {
        if (count) count.textContent = input.value.length;
        input.style.height = "auto";
        input.style.height = Math.min(110, input.scrollHeight) + "px";
      });
      input.addEventListener("keydown", function (e) {
        if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(); }
      });
    }
    var send = $("#hkSend");
    if (send) send.addEventListener("click", sendMessage);

    bindRepButtons();
    scrollBottom();
    startPoll();
  }

  function bindAccount() {
    var f = $("#hkNickForm");
    if (f) f.addEventListener("submit", function (e) {
      e.preventDefault();
      var nick = ($("#hkNick").value || "").trim();
      if (nick.length < 2 || nick.length > 20) { toast("الاسم من 2 لـ20 حرف"); return; }
      if (LINK_RE.test(nick) || CONTACT_RE.test(nick) || PHONE_RE.test(nick)) { toast("الاسم فيه حاجة ممنوعة"); return; }
      saveProfile(nick).then(function () { toast("اتحفظ"); render(); })
        .catch(function (err) { toast("مش قادر أحفظ: " + err.message); });
    });
    UI.body.querySelectorAll("[data-act]").forEach(function (b) {
      var act = b.getAttribute("data-act");
      if (act === "logout") b.addEventListener("click", doLogout);
      if (act === "delacct") b.addEventListener("click", confirmDelete);
      if (act === "room") b.addEventListener("click", function () {
        closePanel();
        if (window.GROUPCHAT && typeof window.GROUPCHAT.open === "function") window.GROUPCHAT.open();
        else toast("الغرفة مش متاحة دلوقتي");
      });
    });
  }

  function oauth(provider) {
    /* جوه التطبيق: متصفح النظام + deep link (جوجل بترفض WebView) */
    if (NATIVE && nativeOauth(provider)) return;
    var back = location.origin + location.pathname;
    var btn = UI.body && UI.body.querySelector('[data-act="' + provider + '"]');
    if (btn) { btn.disabled = true; btn.classList.add("hk-busy"); }

    /* supabase-js الرسمي بيتحمّل وقت الضغط بس، وبنادي signInWithOAuth زي أي
       Supabase app. لو الـCDN مقطوع/بطيء بنرجع للـauthorize URL المباشر
       (نفس اللي المكتبة بتعمله جوّه). */
    var done = false;
    var watchdog = setTimeout(function () { if (!done) { done = true; legacyOauth(provider, back); } }, 6000);

    loadSupabase().then(function (sb) {
      if (!sb || typeof sb.createClient !== "function") throw new Error("no supabase-js");
      var client = sb.createClient(CFG.url, CFG.key, {
        auth: { flowType: "implicit", detectSessionInUrl: false, persistSession: true, autoRefreshToken: true }
      });
      return client.auth.signInWithOAuth({ provider: provider, options: { redirectTo: back } })
        .then(function (res) {
          done = true;
          clearTimeout(watchdog);
          if (res && res.error) throw res.error;
          /* لو ماحصلش تحويل (متصفح مانع النافذة مثلًا) نرجّع الزرار شغال */
          setTimeout(function () {
            if (btn) { btn.disabled = false; btn.classList.remove("hk-busy"); }
          }, 1500);
        });
    }).catch(function () {
      if (done) return;
      done = true;
      clearTimeout(watchdog);
      legacyOauth(provider, back);
    });
  }

  function legacyOauth(provider, back) {
    location.href = CFG.url + "/auth/v1/authorize?provider=" + encodeURIComponent(provider) +
      "&redirect_to=" + encodeURIComponent(back);
  }

  function loadSupabase() {
    if (window.supabase && typeof window.supabase.createClient === "function") return Promise.resolve(window.supabase);
    if (ST.sbLoading) return ST.sbLoading;
    ST.sbLoading = new Promise(function (resolve, reject) {
      var s = document.createElement("script");
      s.src = CFG.supabaseCdn;
      s.async = true;
      s.onload = function () {
        if (window.supabase && typeof window.supabase.createClient === "function") resolve(window.supabase);
        else reject(new Error("supabase-js مش محمّل"));
      };
      s.onerror = function () { ST.sbLoading = null; reject(new Error("CDN")); };
      document.head.appendChild(s);
    });
    return ST.sbLoading;
  }

  function doLogout() {
    var s = ST.session;
    clearSession();
    ST.view = "login";
    render();
    stopPoll();
    syncAcct();
    if (s && s.access_token) {
      fetch(CFG.url + "/auth/v1/logout", {
        method: "POST",
        headers: { apikey: CFG.key, Authorization: "Bearer " + s.access_token }
      }).catch(function () {});
    }
  }

  /* ---------- البيانات ---------- */
  function loadAll() {
    return Promise.all([loadProfile(), loadMessages(true)]).catch(function (e) {
      if (e && (e.status === 401 || e.status === 403)) { clearSession(); ST.view = "login"; render(); }
      else toast("مشكلة في التحميل: " + (e && e.message));
    });
  }

  function loadProfile() {
    if (!ST.session) return Promise.resolve(null);
    var uid = userId();
    return db("GET", "/hk_profiles?id=eq." + uid + "&select=nick,level").then(function (rows) {
      if (rows && rows.length) {
        ST.profile = rows[0];
        if (rows[0].level && CFG.levels.indexOf(rows[0].level) > -1) ST.level = rows[0].level;
      } else {
        var nick = randomNick();
        var lv = detectLevel();
        ST.profile = { nick: nick, level: lv };
        ST.level = lv;
        return db("POST", "/hk_profiles", { id: uid, nick: nick, level: lv }, { Prefer: "return=minimal" })
          .catch(function () {});
      }
      return ST.profile;
    });
  }

  function saveProfile(nick) {
    var uid = userId();
    var body = { id: uid, nick: nick, level: ST.level || detectLevel() };
    return db("POST", "/hk_profiles", body, { Prefer: "resolution=merge-duplicates,return=minimal" })
      .then(function () { ST.profile = { nick: nick, level: body.level }; });
  }

  function loadMessages(reset) {
    if (!ST.session) return Promise.resolve();
    var lv = ST.level || "A1";
    var q = "/hk_messages?select=id,user_id,nick,body,created_at&level=eq." + lv + "&order=id.desc&limit=60";
    return db("GET", q).then(function (rows) {
      rows = rows || [];
      rows.reverse();
      if (reset) { ST.messages = rows; }
      else {
        var known = {};
        ST.messages.forEach(function (m) { known[m.id] = 1; });
        rows.forEach(function (m) { if (!known[m.id]) ST.messages.push(m); });
      }
      if (ST.messages.length) ST.lastId = ST.messages[ST.messages.length - 1].id;
      if (ST.view === "chat" && UI.body) {
        var box = $("#hkMsgs");
        if (box) { box.innerHTML = viewMessages(); bindRepButtons(); scrollBottom(); }
      }
    });
  }

  function bindRepButtons() {
    var box = $("#hkMsgs");
    if (!box) return;
    box.querySelectorAll("[data-rep]").forEach(function (b) {
      b.addEventListener("click", function () { reportMessage(b.getAttribute("data-rep")); });
    });
  }

  function sendMessage() {
    if (ST.sending) return;
    var input = $("#hkInput");
    if (!input) return;
    var text = input.value.trim();
    var chk = checkMessage(text);
    if (!chk.ok) { toast(chk.why); return; }
    var now = Date.now();
    if (now - ST.lastSendAt < 4000) { toast("استنى شوية بين الرسايل"); return; }
    ST.sending = true;
    var btn = $("#hkSend");
    if (btn) btn.classList.add("busy");
    var row = {
      user_id: userId(),
      nick: (ST.profile && ST.profile.nick) || randomNick(),
      level: ST.level,
      body: text
    };
    db("POST", "/hk_messages", row, { Prefer: "return=representation" }).then(function (rows) {
      ST.sending = false; ST.lastSendAt = Date.now();
      if (btn) btn.classList.remove("busy");
      input.value = ""; input.style.height = "auto";
      var c = $("#hkCount"); if (c) c.textContent = "0";
      if (rows && rows[0]) ST.messages.push(rows[0]);
      var box = $("#hkMsgs");
      if (box) { box.innerHTML = viewMessages(); bindRepButtons(); scrollBottom(); }
    }).catch(function (err) {
      ST.sending = false;
      if (btn) btn.classList.remove("busy");
      toast("مش قادر أبعت: " + (err.status === 400 ? "الرسالة فيها حاجة ممنوعة" : err.message));
    });
  }

  function reportMessage(id) {
    var reasons = ["سبام أو إعلان", "روابط أو أرقام", "إساءة أو تنمر", "حاجة تانية"];
    var pick = window.prompt("سبب الإبلاغ:\n1) " + reasons[0] + "\n2) " + reasons[1] + "\n3) " + reasons[2] + "\n4) " + reasons[3] + "\n\nاكتب الرقم:", "1");
    if (pick === null) return;
    var i = parseInt(pick, 10);
    if (!(i >= 1 && i <= 4)) { toast("اختار رقم من 1 لـ4"); return; }
    if (ST.reports[id]) { toast("أبلغت عن الرسالة دي قبل كده"); return; }
    db("POST", "/hk_reports", { message_id: Number(id), reporter: userId(), reason: reasons[i - 1] }, { Prefer: "return=minimal" })
      .then(function () { ST.reports[id] = 1; toast("وصلنا الإبلاغ، شكرًا"); })
      .catch(function (e) { toast("مش قادر أبلّغ: " + e.message); });
  }

  function scrollBottom() {
    var box = $("#hkMsgs");
    if (box) box.scrollTop = box.scrollHeight;
  }

  /* ---------- تحديث دوري (بس والشات مفتوح) ---------- */
  function startPoll() {
    stopPoll();
    if (!ST.session) return;
    ST.timer = setInterval(function () {
      if (document.hidden) return;
      if (UI.overlay.classList.contains("hk-hide")) return;
      if (ST.view !== "chat") return;
      loadMessages(false).catch(function () {});
    }, CFG.pollMs);
  }
  function stopPoll() { if (ST.timer) { clearInterval(ST.timer); ST.timer = null; } }

  /* ---------- رجوع من جوجل ---------- */
  function oauthErrorText(p) {
    var c = ((p.error || "") + " " + (p.error_code || "") + " " + (p.error_description || "")).toLowerCase();
    if (/access_denied/.test(c)) return "انت لغيت الدخول — جرّب تاني";
    if (/provider is not enabled|provider_not_enabled/.test(c)) return "الدخول ده مش متفعّل دلوقتي";
    if (/redirect/.test(c)) return "الرجوع من المزوّد مش مضبوط";
    if (/server_error|temporarily|timeout/.test(c)) return "المزوّد مش متاح دلوقتي، جرّب بعد شوية";
    return "الدخول مش تمام: " + (p.error_description || p.error || "جرّب تاني");
  }

  /* ---------- المسار الأصلي للتطبيق (Android) ---------- */
  function nativeOauth(provider) {
    var url = CFG.url + "/auth/v1/authorize?provider=" + encodeURIComponent(provider) +
      "&redirect_to=" + encodeURIComponent(APP_RETURN);
    var B = capPlugin("Browser");
    if (B && B.open) {
      try { B.open({ url: url }); return true; } catch (e) {}
    }
    /* لو البلجن مش متسطب، برضه بنطلع بره الـWebView */
    try { window.open(url, "_system"); return true; } catch (e) {}
    return false;
  }

  function handleDeepLink(u) {
    var s = String(u || "");
    if (s.indexOf(DEEP_SCHEME + "://") !== 0) return false;
    var i = s.indexOf("#");
    var B = capPlugin("Browser");
    if (B && B.close) { try { B.close(); } catch (e) {} }
    if (i < 0) { toast("رجعت من غير جلسة، جرّب تاني"); return true; }
    return consumeAuthHash(s.slice(i + 1));
  }

  function wireDeepLinks() {
    if (!NATIVE) return;
    var App = capPlugin("App");
    if (!App) return;
    try {
      if (App.addListener) {
        App.addListener("appUrlOpen", function (ev) {
          try { handleDeepLink(ev && (ev.url || ev.data)); } catch (e) {}
        });
      }
      /* فتح التطبيق من اللينك وهو مقفول */
      if (App.getLaunchUrl) {
        App.getLaunchUrl().then(function (r) {
          if (r && r.url) handleDeepLink(r.url);
        }).catch(function () {});
      }
    } catch (e) {}
  }

  function handleOAuthReturn() {
    return consumeAuthHash((location.hash || "").replace(/^#/, ""));
  }

  function consumeAuthHash(raw) {
    if (!raw) return false;
    /* مهم: Supabase بيرجّع الأخطاء في الـhash كـ error=… من غير access_token،
       وكان الكود القديم بيتجاهلها فالمستخدم بيرجع للشاشة الأولى ومفيش أي رسالة. */
    var isOauth = raw.indexOf("access_token=") > -1 || raw.indexOf("error_description=") > -1 ||
                  /^error(_code)?=/.test(raw);
    if (!isOauth) return false;
    var p = {};
    raw.split("&").forEach(function (kv) {
      var i = kv.indexOf("="); if (i < 0) return;
      try { p[decodeURIComponent(kv.slice(0, i))] = decodeURIComponent(kv.slice(i + 1)); } catch (e) {}
    });
    var clean = location.pathname + location.search;
    if (p.error || p.error_code) {
      try { history.replaceState(null, "", clean); } catch (e) {}
      toast(oauthErrorText(p));
      return true;
    }
    if (!p.access_token) return false;
    try { history.replaceState(null, "", clean); } catch (e) {}
    saveSession(makeSession({ access_token: p.access_token, refresh_token: p.refresh_token, expires_in: p.expires_in }));
    /* رجوع من لينك استرجاع كلمة السر */
    if (p.type === "recovery") {
      /* openPanel() بيحط ST.view = "chat"، فبنفتح اللوحة يدوي عشان شاشة
         كلمة السر الجديدة تفضل ظاهرة */
      dismissOnboarding();
      UI.overlay.classList.remove("hk-hide");
      document.documentElement.classList.add("hk-lock");
      ST.view = "newpass";
      render();
      syncAcct();
      return true;
    }
    ST.view = "account";
    dismissOnboarding();
    openPanel();
    loadAll().then(function () { render(); syncAcct(); }).catch(function () { syncAcct(); });
    return true;
  }

  /* ---------- التشغيل ---------- */
  ready(function () {
    if (!CFG.url || CFG.url.indexOf("__") === 0) return;  /* إعدادات فاضية: مانلمسش الصفحة */
    buildShell();
    var hadOAuth = handleOAuthReturn();
    wireDeepLinks();
    if (!hadOAuth && loadSession()) {
      loadAll().catch(function () {});
    }
    /* شبكة أمان: لو الجلسة اتغيرت من ملف تاني (groupchat/خروج) أو خلص الأونبوردنج */
    setInterval(syncAcct, 1200);
    try {
      new MutationObserver(syncAcct).observe(document.body, { attributes: true, attributeFilter: ["class"] });
    } catch (e) {}
  });

  window.HKAuth = {
    open: openPanel,
    account: openAccount,
    close: closePanel,
    signOut: doLogout,
    deletionQueue: deletionQueue,
    rejectUnderage: rejectUnderage,
    deleteAccount: deleteMyAccount,
    session: function () { return ST.session; },
    signedIn: function () { return !!ST.session; },
    age: myAge,
    setAge: function (n) {
      var a = parseInt(n, 10);
      if (!a || a < 1 || a > 99) return Promise.reject(new Error("سن غير مقبول"));
      return saveAge(a);
    },
    sync: syncAcct,
    check: checkMessage
  };
})();
