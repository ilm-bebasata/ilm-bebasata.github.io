/* ============================================================
   حكايات — تسجيل الدخول وغرف الشات لكل مستوى
   ملف مستقل: english/auth.js  (+ english/chat.css)
   مفيش أي مكتبات خارجية — fetch بس، عشان يفضل خفيف على الباقة.
   البيانات: Supabase (Auth + Postgres REST).
   ============================================================ */
(function () {
  "use strict";

  /* ---------- الإعدادات ---------- */
  var CFG = {
    url: "https://ejsupkzkhelutmaumpqr.supabase.co",
    key: "sb_publishable_rzrj97-rxbYATDgQX4x_kg_BmW3Q2Y0",
    google: true,     /* زرار جوجل */
    facebook: false,  /* زرار فيسبوك — بيتشغّل بس لو الـprovider متفعّل في Supabase */
    pollMs: 6000,     /* تحديث الشات كل 6 ثواني وهو مفتوح بس */
    maxLen: 300,
    levels: ["A1", "A2", "B1", "B2", "C1", "C2"],
    levelNames: { A1: "مبتدئ", A2: "أساسي", B1: "متوسط", B2: "متوسط عالي", C1: "متقدم", C2: "إتقان" }
  };

  var LS_KEY = "hk_auth_v1";   /* مفتاح مستقل عن ilm_hakayat_v1 */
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
    reports: {}
  };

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
      if (!r.ok) throw new Error("refresh failed");
      return r.json();
    }).then(function (j) { saveSession(makeSession(j)); return ST.session; });
  }

  function ensureToken() {
    if (!ST.session) return Promise.reject(new Error("not signed in"));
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
  var PHONE_RE = /(\+?\d[\d\s\-().]{7,}\d)|([٠-٩][\s\-().]{0,3}){8,}/;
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

  function buildShell() {
    var fab = document.createElement("button");
    fab.id = "hkFab";
    fab.type = "button";
    fab.setAttribute("aria-label", "غرف الشات");
    fab.innerHTML = '<span class="hk-ic">💬</span><span class="hk-fab-txt">شات</span>';
    fab.addEventListener("click", openPanel);
    document.body.appendChild(fab);

    var ov = document.createElement("div");
    ov.id = "hkOverlay";
    ov.className = "hk-hide";
    ov.innerHTML =
      '<div id="hkPanel" role="dialog" aria-modal="true" aria-label="غرف الشات">' +
        '<div class="hk-head">' +
          '<button class="hk-x" id="hkClose" type="button" aria-label="قفل">✕</button>' +
          '<div class="hk-title" id="hkTitle">غرف الشات</div>' +
          '<button class="hk-acct" id="hkAcct" type="button" aria-label="حسابي">👤</button>' +
        '</div>' +
        '<div class="hk-body" id="hkBody"></div>' +
      '</div>';
    document.body.appendChild(ov);

    /* app.v5.js بيعمل #hkToast عند أول رسالة — نستخدمه بدل ما نعمل واحد تاني بنفس الـid */
    var t = document.getElementById("hkToast");
    if (!t) { t = document.createElement("div"); t.id = "hkToast"; document.body.appendChild(t); }

    UI.fab = fab; UI.overlay = ov; UI.body = $("#hkBody", ov); UI.title = $("#hkTitle", ov);
    $("#hkClose", ov).addEventListener("click", closePanel);
    $("#hkAcct", ov).addEventListener("click", function () {
      if (!ST.session) return render();
      ST.view = "account"; render();
    });
    ov.addEventListener("click", function (e) { if (e.target === ov) closePanel(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") closePanel(); });
  }

  function openPanel() {
    UI.overlay.classList.remove("hk-hide");
    document.documentElement.classList.add("hk-lock");
    if (ST.session) { ST.view = "chat"; loadAll(); } else if (ST.view === "chat" || ST.view === "account") { ST.view = "login"; }
    render();
  }
  function closePanel() {
    UI.overlay.classList.add("hk-hide");
    document.documentElement.classList.remove("hk-lock");
    stopPoll();
  }

  function render() {
    if (!UI.body) return;
    if (!ST.session) {
      UI.title.textContent = ST.view === "signup" ? "حساب جديد" : "دخول";
      UI.body.innerHTML = viewAuth();
      bindAuth();
      return;
    }
    if (ST.view === "account") {
      UI.title.textContent = "حسابي";
      UI.body.innerHTML = viewAccount();
      bindAccount();
      return;
    }
    UI.title.textContent = "غرف الشات";
    UI.body.innerHTML = viewChat();
    bindChat();
  }

  /* ---- شاشة الدخول / حساب جديد ---- */
  function viewAuth() {
    var isSignup = ST.view === "signup";
    var g = CFG.google
      ? '<button class="hk-oauth hk-g" type="button" data-act="google">' +
          '<span class="hk-oauth-ic" aria-hidden="true">' +
            '<svg viewBox="0 0 48 48" width="18" height="18"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9 3.5l6.7-6.7C35.6 2.5 30.2 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.8 6.1C12.3 13.2 17.6 9.5 24 9.5z"/><path fill="#4285F4" d="M46.1 24.6c0-1.6-.1-2.8-.4-4.1H24v8.4h12.5c-.3 2.1-1.6 5.2-4.6 7.3l7.6 5.9c4.5-4.2 6.6-10.3 6.6-17.5z"/><path fill="#FBBC05" d="M10.4 28.7a14.5 14.5 0 0 1 0-9.4l-7.8-6.1a24 24 0 0 0 0 21.6l7.8-6.1z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.9l-7.6-5.9c-2.1 1.4-4.9 2.4-8.3 2.4-6.4 0-11.7-3.7-13.6-9.9l-7.8 6.1C6.5 42.6 14.6 48 24 48z"/></svg>' +
          '</span>الدخول بجوجل</button>'
      : "";
    var f = CFG.facebook
      ? '<button class="hk-oauth hk-f" type="button" data-act="facebook">' +
          '<span class="hk-oauth-ic" aria-hidden="true" style="font-weight:900;color:#1877F2">f</span>' +
          'الدخول بفيسبوك</button>'
      : "";
    return '' +
      '<div class="hk-hero">' +
        '<div class="hk-hero-ic">💬</div>' +
        '<h3>اتكلم مع اللي في مستواك</h3>' +
        '<p>غرفة لكل مستوى (A1 → C2). مفيش اسم حقيقي ولا رقم تليفون — الإيميل للدخول بس.</p>' +
      '</div>' +
      (g || f ? '<div class="hk-oauth-wrap">' + g + f + '</div><div class="hk-or"><span>أو بالإيميل</span></div>' : '') +
      '<form id="hkAuthForm" class="hk-form">' +
        '<label class="hk-lbl" for="hkEmail">الإيميل</label>' +
        '<input id="hkEmail" class="hk-input" type="email" inputmode="email" autocomplete="email" ' +
          'dir="ltr" placeholder="you@example.com" value="' + esc(ST.email) + '" required>' +
        '<label class="hk-lbl" for="hkPass">كلمة السر</label>' +
        '<input id="hkPass" class="hk-input" type="password" autocomplete="' + (isSignup ? "new-password" : "current-password") + '" ' +
          'dir="ltr" placeholder="' + (isSignup ? "8 حروف على الأقل" : "••••••••") + '" minlength="8" required>' +
        (isSignup ? '<label class="hk-lbl" for="hkAge">سنك</label>' +
          '<input id="hkAge" class="hk-input" type="number" inputmode="numeric" min="1" max="99" dir="ltr" placeholder="14" required>' : '') +
        '<button class="hk-btn" type="submit" id="hkGo">' + (isSignup ? "اعمل حساب" : "دخول") + '</button>' +
      '</form>' +
      '<button class="hk-link" type="button" data-act="' + (isSignup ? "toLogin" : "toSignup") + '">' +
        (isSignup ? "عندك حساب؟ ادخل" : "معندكش حساب؟ اعمل واحد") + '</button>' +
      '<p class="hk-note">بنحفظ الإيميل (للدخول) + اسم مستعار تختاره + رسايلك في الغرف. مفيش اسم حقيقي ولا رقم تليفون ولا صورة.</p>';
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
    return '' +
      '<div class="hk-acct-card">' +
        '<div class="hk-avatar">' + esc((p.nick || "م").trim().charAt(0)) + '</div>' +
        '<div class="hk-acct-info"><b>' + esc(p.nick) + '</b><span dir="ltr">' + esc(userEmail()) + '</span></div>' +
      '</div>' +
      '<form id="hkNickForm" class="hk-form">' +
        '<label class="hk-lbl" for="hkNick">اسمك في الشات (اسم مستعار، اختياري)</label>' +
        '<input id="hkNick" class="hk-input" maxlength="20" value="' + esc(p.nick) + '">' +
        '<button class="hk-btn" type="submit">احفظ</button>' +
      '</form>' +
      '<div class="hk-priv">' +
        '<b>اللي بنحفظه عنك</b>' +
        '<span>الإيميل (للدخول بس) + اسم مستعار تختاره + رسايلك في الغرف. مفيش اسم حقيقي ولا رقم تليفون ولا صورة.</span>' +
        '<span>أي رسالة فيها لينك أو رقم تليفون أو حساب تواصل بتترفض تلقائيًا (في المتصفح وفي السيرفر)، وفي زر «إبلاغ» على كل رسالة.</span>' +
      '</div>' +
      '<button class="hk-btn hk-ghost" type="button" data-act="logout">خروج</button>';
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
        ST.view = "chat";
        return loadAll();
      }).then(function () { render(); toast("أهلاً بيك 👋"); })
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
        else if (act === "toSignup") { ST.view = "signup"; render(); }
        else if (act === "toLogin") { ST.view = "login"; render(); }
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
      if (b.getAttribute("data-act") === "logout") b.addEventListener("click", doLogout);
    });
  }

  function oauth(provider) {
    var back = location.origin + location.pathname;
    location.href = CFG.url + "/auth/v1/authorize?provider=" + encodeURIComponent(provider) +
      "&redirect_to=" + encodeURIComponent(back);
  }

  function doLogout() {
    var s = ST.session;
    clearSession();
    ST.view = "login";
    render();
    stopPoll();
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
  function handleOAuthReturn() {
    if (!location.hash || location.hash.indexOf("access_token=") < 0) return false;
    var p = {};
    location.hash.substring(1).split("&").forEach(function (kv) {
      var i = kv.indexOf("="); if (i < 0) return;
      p[decodeURIComponent(kv.slice(0, i))] = decodeURIComponent(kv.slice(i + 1));
    });
    try { history.replaceState(null, "", location.pathname + location.search); } catch (e) {}
    if (p.error) { toast("الدخول مش تمام: " + (p.error_description || p.error)); return true; }
    if (!p.access_token) return false;
    saveSession(makeSession({ access_token: p.access_token, refresh_token: p.refresh_token, expires_in: p.expires_in }));
    ST.view = "chat";
    openPanel();
    loadAll().then(render).catch(function () {});
    return true;
  }

  /* ---------- التشغيل ---------- */
  ready(function () {
    if (!CFG.url || CFG.url.indexOf("__") === 0) return;  /* إعدادات فاضية: مانلمسش الصفحة */
    buildShell();
    var hadOAuth = handleOAuthReturn();
    if (!hadOAuth && loadSession()) {
      loadAll().catch(function () {});
    }
  });

  window.HKAuth = {
    open: openPanel,
    close: closePanel,
    signOut: doLogout,
    session: function () { return ST.session; },
    check: checkMessage
  };
})();
