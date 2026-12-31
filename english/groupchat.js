/* ============================================================
   حكايات — غرف المجموعة لكل مستوى (groupchat.js)
   ملف مستقل بالكامل: english/groupchat.js
   - غرفة واحدة لكل مستوى A1 → C2، والمستخدم يشوف/يبعت في غرفته بس.
   - نفس مشروع Supabase ونفس الجلسة بتاعة auth.js (من غير أي مكتبة خارجية).
   - ES5، ملف واحد، الستايل متحقون جوه الملف، ثيم غامق.
   - نقطة ربط البوت: window.GROUPCHAT.botSay(level, text)
   ============================================================ */
(function () {
  "use strict";

  /* ---------- الإعدادات ---------- */
  var CFG = {
    url: "https://ejsupkzkhelutmaumpqr.supabase.co",
    key: "sb_publishable_rzrj97-rxbYATDgQX4x_kg_BmW3Q2Y0",
    tMsg: "hk_messages",
    tProf: "hk_profiles",
    tRep: "hk_reports",
    authLS: "hk_auth_v1",     /* نفس مفتاح جلسة auth.js */
    maxLen: 300,
    pageSize: 50,
    pollMs: 10000,
    rateMs: 3000,
    botNick: "حكايات بوت",
    levels: ["A1", "A2", "B1", "B2", "C1", "C2"],
    levelNames: { A1: "مبتدئ", A2: "أساسي", B1: "متوسط", B2: "متوسط عالي", C1: "متقدم", C2: "إتقان" },
    nickIdeas: ["قارئ ليلي", "نجم الحكايات", "مسافر بالكلمات", "بطل صغير", "حكاية جديدة", "صاحب القصة"]
  };

  var LS = {
    nick: "hk_gc_nick_v1",
    seen: "hk_gc_seen_v1",
    blocks: "hk_gc_blocks_v1",
    level: "hk_level_v1"
  };

  var S = {
    built: false,
    open: false,
    level: "A1",
    rows: [],
    lastId: 0,
    seen: 0,
    unread: 0,
    mode: "idle",        /* idle | loading | rt | poll | read | error */
    err: "",
    sending: false,
    lastSend: 0,
    uid: null,
    nick: "",
    blocks: {},
    reports: {},
    rt: null,
    rtTimer: null,
    pollTimer: null,
    levelTimer: null
  };

  var U = {};   /* عناصر الواجهة */

  /* ---------- أدوات ---------- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function each(list, fn) { for (var i = 0; i < list.length; i++) fn(list[i], i); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function trim(s) { return String(s == null ? "" : s).replace(/^\s+/, "").replace(/\s+$/, ""); }
  function lsGet(k, d) {
    try {
      var v = localStorage.getItem(k);
      if (v == null) return d;
      return JSON.parse(v);
    } catch (e) { return d; }
  }
  function lsSet(k, v) {
    try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; }
  }
  function ready(fn) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fn);
    else fn();
  }
  function closest(el, sel) {
    while (el && el.nodeType === 1) {
      var f = el.matches || el.msMatchesSelector || el.webkitMatchesSelector;
      if (f && f.call(el, sel)) return el;
      el = el.parentNode;
    }
    return null;
  }
  function validLevel(lv) { return CFG.levels.indexOf(lv) > -1; }

  function toast(msg) {
    if (!U.toast) return;
    U.toast.textContent = msg;
    U.toast.classList.add("on");
    clearTimeout(U.toast._t);
    U.toast._t = setTimeout(function () { U.toast.classList.remove("on"); }, 2400);
  }

  function fmtTime(iso) {
    var d = new Date(iso);
    if (isNaN(d.getTime())) return "";
    var n = new Date();
    var hh = ("0" + d.getHours()).slice(-2) + ":" + ("0" + d.getMinutes()).slice(-2);
    var same = d.getFullYear() === n.getFullYear() && d.getMonth() === n.getMonth() && d.getDate() === n.getDate();
    if (same) return hh;
    return d.getDate() + "/" + (d.getMonth() + 1) + " " + hh;
  }

  /* ---------- المستوى ---------- */
  function detectLevel() {
    var lv = null;
    try { if (typeof window.libLevel === "string" && window.libLevel) lv = window.libLevel; } catch (e) {}
    if (!validLevel(lv)) {
      var a = lsGet(LS.level, null);
      if (typeof a === "string") lv = a;
      else if (a && typeof a.level === "string") lv = a.level;
    }
    if (!validLevel(lv)) {
      var b = lsGet("ilm_hakayat_v1", null);
      if (b && typeof b.level === "string") lv = b.level;
    }
    return validLevel(lv) ? lv : "A1";
  }

  /* ---------- الجلسة (نفس جلسة auth.js) ---------- */
  function jwt(tok) {
    try {
      var p = String(tok).split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
      return JSON.parse(decodeURIComponent(escape(atob(p))));
    } catch (e) { return {}; }
  }
  function sess() {
    var s = null;
    try { if (window.HKAuth && typeof window.HKAuth.session === "function") s = window.HKAuth.session(); } catch (e) {}
    if (!s || !s.access_token) s = lsGet(CFG.authLS, null);
    if (!s || !s.access_token) return null;
    return s;
  }
  function uidOf(s) { return (s && (s.user_id || jwt(s.access_token).sub)) || null; }
  function ageOf() {
    try {
      var s = sess(); if (!s || !s.access_token) return null;
      var p = jwt(s.access_token) || {};
      var m = p.user_metadata || {};
      if (m.age == null) return null;
      var a = parseInt(m.age, 10);
      return isNaN(a) ? null : a;
    } catch (e) { return null; }
  }

  function refresh() {
    var s = sess();
    if (!s || !s.refresh_token) return Promise.reject({ code: "noauth", message: "مش مسجل دخول" });
    return fetch(CFG.url + "/auth/v1/token?grant_type=refresh_token", {
      method: "POST",
      headers: { apikey: CFG.key, "Content-Type": "application/json" },
      body: JSON.stringify({ refresh_token: s.refresh_token })
    }).then(function (r) {
      if (!r.ok) { var e = new Error("refresh failed"); e.status = r.status; throw e; }
      return r.json();
    }).then(function (j) {
      var p = jwt(j.access_token);
      var ns = {
        access_token: j.access_token,
        refresh_token: j.refresh_token,
        expires_at: Date.now() + ((j.expires_in || 3600) * 1000) - 30000,
        user_id: p.sub || s.user_id || null,
        email: (j.user && j.user.email) || s.email || ""
      };
      lsSet(CFG.authLS, ns);
      return ns;
    });
  }

  function token() {
    var s = sess();
    if (!s) return Promise.reject({ code: "noauth", message: "مش مسجل دخول" });
    if (s.expires_at && s.expires_at > Date.now() + 60000) return Promise.resolve(s);
    return refresh().catch(function () { return s; });
  }

  function parse(r) {
    return r.text().then(function (t) {
      var j = null;
      try { j = t ? JSON.parse(t) : null; } catch (e) {}
      if (!r.ok) {
        var e = new Error((j && (j.message || j.hint || j.details)) || ("HTTP " + r.status));
        e.status = r.status;
        throw e;
      }
      return j;
    });
  }

  function api(method, path, body, prefer) {
    return token().then(function (s) {
      var h = { apikey: CFG.key, Authorization: "Bearer " + s.access_token, "Content-Type": "application/json" };
      if (prefer) h.Prefer = prefer;
      return fetch(CFG.url + "/rest/v1" + path, {
        method: method,
        headers: h,
        body: body ? JSON.stringify(body) : undefined
      }).then(parse);
    });
  }

  function anonGet(path) {
    return fetch(CFG.url + "/rest/v1" + path, {
      headers: { apikey: CFG.key, Authorization: "Bearer " + CFG.key }
    }).then(parse);
  }

  /* ---------- فلتر الكلام قبل الإرسال ---------- */
  var RE_LINK = /(https?:\/\/|www\.|\b[a-z0-9-]{2,}\.(com|net|org|io|me|ly|co|info|xyz|link|app|dev|edu|gov|tv|shop|site|online|store|blog|eg|sa|uk)\b)/i;
  var RE_PHONE = /(\+?\d[\d\s\-().]{7,}\d)|([\u0660-\u0669][\s\-().]{0,3}){8,}/;
  var RE_HANDLE = /(whats\s*app|whatsapp|واتس|تلجرام|تيليجرام|telegram|t\.me|instagram|انستجرام|سناب|snapchat|@[a-z0-9_.]{3,})/i;

  var BAD_EN = ["fuck", "fucking", "fucker", "shit", "bitch", "asshole", "bastard", "slut", "whore", "porn", "nigger", "nigga", "retard", "dick", "pussy", "cock"];
  var BAD_AR = ["شرموط", "قحب", "عرص", "طيز", "زبي", "خرا", "زفت", "كلب", "حمار", "غبي", "تافه", "حقير", "وسخ"];

  function badWord(t) {
    var i, re;
    for (i = 0; i < BAD_EN.length; i++) {
      re = new RegExp("\\b" + BAD_EN[i] + "\\b", "i");
      if (re.test(t)) return BAD_EN[i];
    }
    for (i = 0; i < BAD_AR.length; i++) {
      re = new RegExp("(^|[^\\u0600-\\u06FF])" + BAD_AR[i] + "([^\\u0600-\\u06FF]|$)");
      if (re.test(t)) return BAD_AR[i];
    }
    return null;
  }

  function checkText(text) {
    var t = trim(text);
    if (!t) return { ok: false, why: "اكتب رسالة الأول" };
    if (t.length > CFG.maxLen) return { ok: false, why: "الرسالة أطول من " + CFG.maxLen + " حرف" };
    if (t.replace(/[^\u0600-\u06FFa-zA-Z]/g, "").length < 2) return { ok: false, why: "رسالة قصيرة أوي" };
    if (RE_LINK.test(t)) return { ok: false, why: "ممنوع اللينكات في الغرفة" };
    if (RE_PHONE.test(t)) return { ok: false, why: "ممنوع أرقام تليفونات أو أرقام تواصل" };
    if (RE_HANDLE.test(t)) return { ok: false, why: "ممنوع حسابات تواصل أو يوزرنيمات" };
    if (badWord(t)) return { ok: false, why: "خلينا محترمين — شيل الكلمة دي" };
    return { ok: true };
  }

  /* ---------- الاسم المستعار والحظر ---------- */
  function nick() {
    var n = lsGet(LS.nick, "");
    return (typeof n === "string" && trim(n)) ? trim(n) : "";
  }
  function setNick(n) { S.nick = trim(n); lsSet(LS.nick, S.nick); }
  function nickOk(n) {
    n = trim(n);
    if (n.length < 2) return { ok: false, why: "الاسم من حرفين على الأقل" };
    if (n.length > 20) return { ok: false, why: "الاسم أطول من 20 حرف" };
    if (RE_LINK.test(n) || RE_PHONE.test(n) || RE_HANDLE.test(n)) return { ok: false, why: "ممنوع لينكات أو أرقام أو يوزرنيمات" };
    if (badWord(n)) return { ok: false, why: "اختار اسم تاني" };
    return { ok: true };
  }
  function blocks() { var b = lsGet(LS.blocks, {}); return (b && typeof b === "object") ? b : {}; }
  function saveBlocks() { lsSet(LS.blocks, S.blocks); }
  function seenMap() { var m = lsGet(LS.seen, {}); return (m && typeof m === "object") ? m : {}; }
  function seenFor(lv) { var m = seenMap(); return parseInt(m[lv], 10) || 0; }
  function setSeen(lv, id) { var m = seenMap(); m[lv] = id; lsSet(LS.seen, m); }

  function isBot(m) { return m && m.nick === CFG.botNick; }

  /* ---------- الستايل ---------- */
  var CSS = [
    "#gcWrap{position:fixed;inset:0;z-index:900;display:flex;flex-direction:column;direction:rtl;",
    "background:linear-gradient(180deg,var(--surface),var(--bg-2) 45%,var(--surface));color:var(--ink);",
    "font-family:'Cairo','Segoe UI',Tahoma,system-ui,sans-serif;-webkit-tap-highlight-color:transparent}",
    "#gcWrap.gc-hide{display:none}",
    "#gcWrap *{box-sizing:border-box}",
    "#gcWrap button{font-family:inherit;cursor:pointer;border:0;background:none;color:inherit}",
    "#gcWrap .gc-in{width:100%;max-width:640px;margin:0 auto;display:flex;flex-direction:column;height:100%;min-height:0}",
    "#gcWrap .gc-head{display:flex;align-items:center;gap:10px;padding:10px 12px;background:var(--surface-2);border-bottom:1px solid var(--line)}",
    "#gcWrap .gc-x{width:38px;height:38px;border-radius:12px;background:var(--surface-3);color:var(--blue);font-size:15px;font-weight:800;flex:0 0 auto}",
    "#gcWrap .gc-x:active{transform:scale(.95)}",
    "#gcWrap .gc-htxt{min-width:0;flex:1}",
    "#gcWrap .gc-title{font-size:15px;font-weight:800;color:var(--ink);display:flex;align-items:center;gap:6px}",
    "#gcWrap .gc-title b{font-weight:800}",
    "#gcWrap .gc-sub{font-size:11px;color:var(--blue);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
    "#gcWrap .gc-me{display:inline-flex;align-items:center;gap:5px;max-width:40%;padding:7px 10px;border-radius:999px;",
    "background:var(--surface-3);color:var(--blue);font-size:11.5px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
    "#gcWrap .gc-me i{font-style:normal;color:var(--warm);font-weight:800}",
    "#gcWrap .gc-acct{width:36px;height:36px;flex:0 0 auto;border-radius:12px;background:var(--surface-3);color:var(--blue);font-size:15px;display:grid;place-items:center}",
    "#gcWrap .gc-acct:active{transform:scale(.95)}",
    "#gcWrap .gc-rule{padding:8px 14px;background:var(--surface-2);color:var(--blue);font-size:11px;line-height:1.5;border-bottom:1px solid var(--line);text-align:center}",
    "#gcWrap .gc-mode{padding:6px 14px;background:var(--surface-2);color:var(--blue);font-size:11px;text-align:center;border-bottom:1px solid var(--line)}",
    "#gcWrap .gc-mode[hidden]{display:none}",
    "#gcWrap .gc-list{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:12px 12px 6px;-webkit-overflow-scrolling:touch}",
    "#gcWrap .gc-m{max-width:86%;margin:0 0 10px;padding:9px 11px;border-radius:16px;background:var(--surface-2);border:1px solid var(--line);border-end-start-radius:6px}",
    "#gcWrap .gc-m.gc-mine{margin-inline-start:auto;background-color:var(--warm-d);background-image:linear-gradient(160deg,var(--warm),var(--warm-d));border-color:var(--warm-d);color:var(--on-warm);border-end-start-radius:16px;border-end-end-radius:6px}",
    "#gcWrap .gc-m.gc-bot{background:var(--surface-2);border-color:var(--line)}",
    "#gcWrap .gc-mh{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:3px}",
    "#gcWrap .gc-nk{font-size:12px;font-weight:800;color:var(--gold);max-width:60%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
    "#gcWrap .gc-mine .gc-nk{color:var(--on-warm)}",
    "#gcWrap .gc-bd{font-size:10px;font-weight:800;padding:1px 6px;border-radius:6px;background:var(--surface-3);color:var(--blue);letter-spacing:.3px}",
    "#gcWrap .gc-mine .gc-bd{background:var(--bg);color:var(--warm)}",
    "#gcWrap .gc-tm{font-size:10.5px;color:var(--blue);margin-inline-start:auto}",
    "#gcWrap .gc-mine .gc-tm{color:var(--on-warm)}",
    "#gcWrap .gc-b2{font-size:14px;line-height:1.6;white-space:pre-wrap;word-wrap:break-word;overflow-wrap:anywhere}",
    "#gcWrap .gc-acts{display:flex;gap:4px;margin-top:4px}",
    "#gcWrap .gc-acts button{font-size:10.5px;font-weight:700;color:var(--blue);padding:5px 8px;border-radius:8px;min-height:30px}",
    "#gcWrap .gc-acts button:active{background:var(--surface-3)}",
    "#gcWrap .gc-acts button[data-blk]{color:var(--bad)}",
    "#gcWrap .gc-div{display:flex;align-items:center;gap:8px;margin:6px 2px 12px;color:var(--warm);font-size:11px;font-weight:800}",
    "#gcWrap .gc-div:before,#gcWrap .gc-div:after{content:'';height:1px;background:var(--blue);flex:1}",
    "#gcWrap .gc-state{margin:26px 8px;padding:18px;border-radius:18px;background:var(--surface-2);border:1px solid var(--line);text-align:center}",
    "#gcWrap .gc-state .gc-sic{font-size:26px;line-height:1;margin-bottom:8px}",
    "#gcWrap .gc-state b{display:block;font-size:14px;font-weight:800;color:var(--ink);margin-bottom:5px}",
    "#gcWrap .gc-state span{display:block;font-size:12px;color:var(--blue);line-height:1.7}",
    "#gcWrap .gc-state button{margin-top:12px;padding:11px 16px;border-radius:12px;background:var(--surface-3);color:var(--blue);font-size:12.5px;font-weight:800}",
    "#gcWrap .gc-state .gc-go{background-color:var(--warm-d);background-image:linear-gradient(160deg,var(--warm),var(--warm-d));color:var(--on-warm);width:100%;padding:13px 16px;border-radius:14px;font-size:14px}",
    "#gcWrap .gc-state .gc-alt{background:transparent;border:1px solid var(--line);color:var(--blue);width:100%;padding:11px 16px;font-size:12.5px}",
    "#gcWrap .gc-state .gc-age{width:100%;margin-top:12px;padding:12px;border-radius:12px;border:1px solid var(--line);background:var(--surface-2);color:var(--ink);font:inherit;font-size:16px;text-align:center;outline:none}",
    "#gcWrap .gc-state .gc-age:focus{border-color:var(--warm)}",
    "#gcWrap .gc-hidden-note{margin:0 2px 10px;padding:8px 10px;border-radius:12px;background:var(--surface-2);color:var(--blue);font-size:11px;text-align:center}",
    "#gcWrap .gc-hidden-note button{color:var(--warm);font-weight:800;font-size:11px;text-decoration:underline;margin-inline-start:4px}",
    "#gcWrap .gc-pill{position:absolute;inset-inline:0;bottom:108px;margin:0 auto;width:max-content;padding:8px 14px;border-radius:999px;",
    "background:var(--surface-3);color:var(--blue);font-size:12px;font-weight:800;box-shadow:0 8px 20px var(--line-2);z-index:5}",
    "#gcWrap .gc-pill[hidden]{display:none}",
    "#gcWrap .gc-compose{display:flex;align-items:flex-end;gap:8px;padding:10px 12px;background:var(--surface-2);border-top:1px solid var(--line);",
    "padding-bottom:calc(10px + env(safe-area-inset-bottom))}",
    "#gcWrap .gc-ta{flex:1;min-height:44px;max-height:110px;padding:12px;border-radius:14px;border:1px solid var(--line);background:var(--surface-2);",
    "color:var(--ink);font:inherit;font-size:14px;line-height:1.4;resize:none;outline:none}",
    "#gcWrap .gc-ta:focus{border-color:var(--warm)}",
    "#gcWrap .gc-ta::placeholder{color:var(--ink-2)}",
    "#gcWrap .gc-send{width:48px;height:48px;border-radius:14px;background-color:var(--warm-d);background-image:linear-gradient(160deg,var(--warm),var(--warm-d));color:var(--on-warm);",
    "font-size:18px;font-weight:900;flex:0 0 auto;transform:scaleX(-1)}",
    "#gcWrap .gc-send:disabled{opacity:.45}",
    "#gcWrap .gc-foot{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:0 14px 10px;background:var(--surface-2);color:var(--blue);font-size:10.5px}",
    "#gcWrap .gc-foot .gc-cnt{font-variant-numeric:tabular-nums}",
    "#gcWrap .gc-cta{padding:12px 12px calc(14px + env(safe-area-inset-bottom));background:var(--surface-2);border-top:1px solid var(--line)}",
    "#gcWrap .gc-cta[hidden]{display:none}",
    "#gcWrap .gc-compose[hidden],#gcWrap .gc-foot[hidden]{display:none}",
    "#gcWrap .gc-cta button{width:100%;padding:14px;border-radius:14px;background-color:var(--warm-d);background-image:linear-gradient(160deg,var(--warm),var(--warm-d));",
    "color:var(--on-warm);font-size:14px;font-weight:800}",
    "#gcWrap .gc-cta span{display:block;text-align:center;font-size:11px;color:var(--blue);margin-top:7px}",
    "#gcWrap .gc-sheetwrap{position:absolute;inset:0;z-index:20;background:var(--line-2);display:flex;align-items:flex-end;justify-content:center}",
    "#gcWrap .gc-sheetwrap.gc-hide{display:none}",
    "#gcWrap .gc-sheet{width:100%;max-width:640px;background:var(--surface-2);border-radius:20px 20px 0 0;border-top:1px solid var(--line);",
    "padding:16px 16px calc(18px + env(safe-area-inset-bottom));max-height:86%;overflow-y:auto}",
    "#gcWrap .gc-sh-t{font-size:15px;font-weight:800;color:var(--ink);margin-bottom:4px}",
    "#gcWrap .gc-sh-s{font-size:11.5px;color:var(--blue);line-height:1.6;margin-bottom:12px}",
    "#gcWrap .gc-chips{display:flex;flex-wrap:wrap;gap:7px;margin-bottom:12px}",
    "#gcWrap .gc-chip{padding:8px 11px;border-radius:999px;background:var(--surface-3);color:var(--blue);font-size:12px;font-weight:700;border:1px solid var(--line)}",
    "#gcWrap .gc-chip.on{background:var(--warm);color:var(--on-warm);border-color:var(--warm)}",
    "#gcWrap .gc-input{width:100%;padding:12px;border-radius:12px;border:1px solid var(--line);background:var(--surface-2);color:var(--ink);font:inherit;font-size:14px;outline:none}",
    "#gcWrap .gc-input:focus{border-color:var(--warm)}",
    "#gcWrap .gc-sh-btn{width:100%;margin-top:12px;padding:14px;border-radius:14px;background-color:var(--warm-d);background-image:linear-gradient(160deg,var(--warm),var(--warm-d));color:var(--on-warm);font-size:14px;font-weight:800}",
    "#gcWrap .gc-sh-alt{width:100%;margin-top:8px;padding:11px;border-radius:12px;color:var(--blue);font-size:12px;font-weight:700}",
    "#gcWrap .gc-sh-row{display:flex;align-items:center;gap:10px;padding:9px 0;border-bottom:1px solid var(--line)}",
    "#gcWrap .gc-sh-row:last-child{border-bottom:0}",
    "#gcWrap .gc-sh-row b{flex:1;font-size:12.5px;font-weight:700;color:var(--ink)}",
    "#gcWrap .gc-sh-row button{padding:8px 12px;border-radius:10px;background:var(--surface-3);color:var(--blue);font-size:11.5px;font-weight:800}",
    "#gcWrap .gc-toast{position:absolute;inset-inline:0;bottom:112px;margin:0 auto;width:max-content;max-width:86%;padding:10px 14px;border-radius:12px;",
    "background:var(--surface-3);color:var(--ink);font-size:12.5px;font-weight:700;box-shadow:0 10px 24px var(--line-2);opacity:0;pointer-events:none;transition:opacity .18s ease;z-index:30;text-align:center}",
    "#gcWrap .gc-toast.on{opacity:1}",
    "html.gc-lock,html.gc-lock body{overflow:hidden}",
    "@media (min-width:700px){#gcWrap{background:var(--bg)}#gcWrap .gc-in{border-inline:1px solid var(--line)}}",
  ].join("");

  /* ---------- بناء الواجهة ---------- */
  function build() {
    if (S.built) return;
    S.built = true;

    var st = document.createElement("style");
    st.id = "gcCSS";
    st.appendChild(document.createTextNode(CSS));
    document.head.appendChild(st);

    /* مفيش زرار عايم للغرفة: الغرفة بتفتح من زرار الحساب في الـnav (auth.js)،
       فالزرار العايم مكانش بيغطي المحتوى وكانت الـCSS بتخبيه في أغلب الشاشات. */

    var wrap = document.createElement("div");
    wrap.id = "gcWrap";
    wrap.className = "gc-hide";
    wrap.setAttribute("dir", "rtl");
    wrap.setAttribute("role", "dialog");
    wrap.setAttribute("aria-modal", "true");
    wrap.setAttribute("aria-label", "غرفة المستوى");
    wrap.innerHTML =
      '<div class="gc-in">' +
        '<div class="gc-head">' +
          '<button class="gc-x" id="gcClose" type="button" aria-label="قفل الغرفة">✕</button>' +
          '<div class="gc-htxt">' +
            '<div class="gc-title"><b id="gcTitle">غرفة</b><span class="gc-bd" id="gcTitleLv">A1</span></div>' +
            '<div class="gc-sub" id="gcSub">اتكلم مع اللي في مستواك</div>' +
          '</div>' +
          '<button class="gc-me" id="gcMe" type="button" aria-label="اسمك في الغرفة"><i>✎</i><span id="gcMeNick">—</span></button>' +
          '<button class="gc-acct" id="gcAcct" type="button" aria-label="حسابي">' +
            '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">' +
            '<circle cx="12" cy="8.4" r="3.5"/><path d="M4.9 20c1.4-3.5 4.1-5.3 7.1-5.3s5.7 1.8 7.1 5.3"/></svg>' +
          '</button>' +
        '</div>' +
        '<div class="gc-rule" id="gcRule">احترام · ممنوع معلومات شخصية · إنجليزي أو عربي، الاتنين تمام</div>' +
        '<div class="gc-mode" id="gcMode" hidden></div>' +
        '<div class="gc-list" id="gcList" aria-live="polite"></div>' +
        '<button class="gc-pill" id="gcPill" type="button" hidden>رسايل جديدة ↓</button>' +
        '<div class="gc-compose" id="gcCompose">' +
          '<textarea class="gc-ta" id="gcInput" rows="1" maxlength="' + CFG.maxLen + '" ' +
            'placeholder="اكتب رسالة قصيرة…" aria-label="رسالتك"></textarea>' +
          '<button class="gc-send" id="gcSend" type="button" aria-label="ابعت">➤</button>' +
        '</div>' +
        '<div class="gc-cta" id="gcCta" hidden>' +
          '<button type="button" id="gcSignup">سجّل عشان تشارك</button>' +
          '<span>من غير حساب تقدر تقرا الغرفة بس</span>' +
        '</div>' +
        '<div class="gc-foot" id="gcFoot"><span class="gc-cnt" id="gcCount">0/' + CFG.maxLen + '</span><span id="gcHint">مفيش لينكات ولا أرقام</span></div>' +
      '</div>' +
      '<div class="gc-sheetwrap gc-hide" id="gcSheetWrap"><div class="gc-sheet" id="gcSheet"></div></div>' +
      '<div class="gc-toast" id="gcToast" role="status"></div>';
    document.body.appendChild(wrap);

    U.wrap = wrap;
    U.list = $("#gcList", wrap);
    U.input = $("#gcInput", wrap);
    U.send = $("#gcSend", wrap);
    U.compose = $("#gcCompose", wrap);
    U.cta = $("#gcCta", wrap);
    U.pill = $("#gcPill", wrap);
    U.mode = $("#gcMode", wrap);
    U.title = $("#gcTitle", wrap);
    U.titleLv = $("#gcTitleLv", wrap);
    U.sub = $("#gcSub", wrap);
    U.meNick = $("#gcMeNick", wrap);
    U.foot = $("#gcFoot", wrap);
    U.count = $("#gcCount", wrap);
    U.hint = $("#gcHint", wrap);
    U.sheetWrap = $("#gcSheetWrap", wrap);
    U.sheet = $("#gcSheet", wrap);
    U.toast = $("#gcToast", wrap);

    $("#gcClose", wrap).addEventListener("click", close);
    U.send.addEventListener("click", send);
    U.input.addEventListener("input", function () {
      U.count.textContent = U.input.value.length + "/" + CFG.maxLen;
      U.input.style.height = "auto";
      U.input.style.height = Math.min(110, U.input.scrollHeight) + "px";
    });
    U.input.addEventListener("keydown", function (e) {
      if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); }
    });
    U.pill.addEventListener("click", function () { scrollBottom(true); });
    U.list.addEventListener("scroll", function () {
      if (atBottom()) {
        S.unread = 0; U.pill.hidden = true;
        if (S.lastId > S.seen) { S.seen = S.lastId; setSeen(S.level, S.lastId); }
      }
    });
    U.list.addEventListener("click", function (e) {
      var rep = closest(e.target, "[data-rep]");
      if (rep) { askReport(rep.getAttribute("data-rep")); return; }
      var blk = closest(e.target, "[data-blk]");
      if (blk) { askBlock(blk.getAttribute("data-blk"), blk.getAttribute("data-blkn")); return; }
      var act = closest(e.target, "[data-act]");
      if (act) {
        var a = act.getAttribute("data-act");
        if (a === "retry") { loadRoom(true); }
        else if (a === "signin") { openAuth(); }
        else if (a === "unblock") { openBlocks(); }
      }
    });
    $("#gcMe", wrap).addEventListener("click", function () {
      /* البوابة: من غير جلسة الزرار بيفتح الدخول، مش شيت الاسم المستعار */
      if (!sess()) { openAuth(); return; }
      openNick(true);
    });
    $("#gcAcct", wrap).addEventListener("click", openAccount);
    $("#gcSignup", wrap).addEventListener("click", openAuth);
    U.sheetWrap.addEventListener("click", function (e) { if (e.target === U.sheetWrap) closeSheet(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && S.open) { if (!U.sheetWrap.classList.contains("gc-hide")) closeSheet(); else close(); } });
    document.addEventListener("visibilitychange", function () {
      if (!S.open) return;
      if (!document.hidden) { checkLevel(); }
    });
  }

  /* ---------- الورقة (sheet) ---------- */
  function openSheet(html, bind) {
    U.sheet.innerHTML = html;
    U.sheetWrap.classList.remove("gc-hide");
    if (bind) bind(U.sheet);
  }
  function closeSheet() { U.sheetWrap.classList.add("gc-hide"); U.sheet.innerHTML = ""; }

  /* ---------- الاسم المستعار ---------- */
  function openNick(canCancel) {
    var cur = nick() || "";
    var chips = CFG.nickIdeas.map(function (n) {
      return '<button type="button" class="gc-chip" data-nick="' + esc(n) + '">' + esc(n) + '</button>';
    }).join("");
    openSheet(
      '<div class="gc-sh-t">اسمك في الغرفة</div>' +
      '<div class="gc-sh-s">اسم مستعار بس — مفيش اسم حقيقي ولا إيميل ولا رقم. بتقدر تغيره في أي وقت من فوق.</div>' +
      '<div class="gc-chips">' + chips + '</div>' +
      '<input class="gc-input" id="gcNickIn" maxlength="20" placeholder="اكتب اسم مستعار" value="' + esc(cur) + '">' +
      '<button class="gc-sh-btn" type="button" id="gcNickSave">احفظ وادخل</button>' +
      (canCancel ? '<button class="gc-sh-alt" type="button" id="gcNickCancel">إلغاء</button>' : ''),
      function (root) {
        var inp = $("#gcNickIn", root);
        each(root.querySelectorAll("[data-nick]"), function (b) {
          b.addEventListener("click", function () {
            inp.value = b.getAttribute("data-nick");
            each(root.querySelectorAll("[data-nick]"), function (x) { x.classList.remove("on"); });
            b.classList.add("on");
            inp.focus();
          });
        });
        var cancel = $("#gcNickCancel", root);
        if (cancel) cancel.addEventListener("click", closeSheet);
        $("#gcNickSave", root).addEventListener("click", function () {
          var v = trim(inp.value);
          var ok = nickOk(v);
          if (!ok.ok) { toast(ok.why); return; }
          setNick(v);
          syncProfile();
          closeSheet();
          paintHead();
          paintCompose();
          toast("أهلاً " + v + " 👋");
        });
        if (!cur) inp.focus();
      }
    );
  }

  /* ---------- البروفايل (اختياري: بيثبت الاسم والمستوى في قاعدة البيانات) ---------- */
  function syncProfile() {
    if (!sess()) return;
    var uid = uidOf(sess());
    if (!uid) return;
    api("POST", "/" + CFG.tProf, { id: uid, nick: S.nick || nick(), level: S.level }, "resolution=merge-duplicates,return=minimal")
      .catch(function () {});
  }

  /* ---------- الغرفة ---------- */
  function gate() {
    S.open = true;
    S.level = detectLevel();
    U.wrap.classList.remove("gc-hide");
    document.documentElement.classList.add("gc-lock");
    paintHead();
    paintCompose();
    if (U.cta) U.cta.hidden = true;
    if (U.compose) U.compose.hidden = true;
    try { setMode(""); } catch (e) {}
    U.list.innerHTML = '<div class="gc-state"><div class="gc-sic">\ud83d\udd12</div><b>\u0627\u0644\u063a\u0631\u0641\u0629 \u0628\u062a\u0641\u062a\u062d \u0628\u0639\u062f \u062a\u0633\u062c\u064a\u0644 \u0627\u0644\u062f\u062e\u0648\u0644</b>' +
      '<span>\u0633\u062c\u0651\u0644 \u062f\u062e\u0648\u0644 \u0639\u0634\u0627\u0646 \u062a\u0642\u0631\u0627 \u0648\u062a\u0643\u062a\u0628 \u0641\u064a \u063a\u0631\u0641\u0629 \u0645\u0633\u062a\u0648\u0627\u0643. \u0627\u0644\u0642\u0635\u0635 \u0648\u0627\u0644\u0643\u0631\u0648\u062a \u0648\u0627\u0644\u0642\u0648\u0627\u0645\u064a\u0633 \u0634\u063a\u0627\u0644\u0629 \u0645\u0646 \u063a\u064a\u0631 \u062d\u0633\u0627\u0628 \u0639\u0627\u062f\u064a.</span>' +
      '<button type="button" class="gc-go" data-act="signin">\u0633\u062c\u0651\u0644 \u062f\u062e\u0648\u0644</button>' +
      '<button type="button" class="gc-alt" data-act="later">\u0643\u0645\u0651\u0644 \u0645\u0646 \u063a\u064a\u0631 \u062d\u0633\u0627\u0628</button></div>';
    var bs = U.list.querySelectorAll("[data-act]"), i;
    for (i = 0; i < bs.length; i++) {
      bs[i].onclick = function () {
        var act = this.getAttribute("data-act");
        close();
        if (act === "signin") openAuth();
      };
    }
  }

  /* السن مش موجود (حساب جوجل): بنسأله مرة واحدة ونحفظه في الحساب */
  function gateAskAge() {
    S.open = true;
    S.level = detectLevel();
    U.wrap.classList.remove("gc-hide");
    document.documentElement.classList.add("gc-lock");
    paintHead();
    paintCompose();
    if (U.cta) U.cta.hidden = true;
    if (U.compose) U.compose.hidden = true;
    try { setMode(""); } catch (e) {}
    U.list.innerHTML = '<div class="gc-state"><div class="gc-sic">\ud83c\udf9f\ufe0f</div><b>\u0627\u0644\u063a\u0631\u0641 \u0645\u0646 13 \u0633\u0646\u0629</b>' +
      '<span>\u0642\u0648\u0644\u0646\u0627 \u0633\u0646\u0643 \u0645\u0631\u0629 \u0648\u0627\u062d\u062f\u0629 \u0639\u0634\u0627\u0646 \u0646\u0641\u062a\u062d \u063a\u0631\u0641\u0629 \u0645\u0633\u062a\u0648\u0627\u0643 \u2014 \u0648\u0628\u062a\u062a\u062d\u0641\u0638 \u0641\u064a \u062d\u0633\u0627\u0628\u0643 \u0628\u0633\u060c \u0645\u0634 \u0628\u062a\u062a\u0634\u0627\u0631\u0643 \u0645\u0639 \u062d\u062f.</span>' +
      '<input class="gc-age" id="gcAgeIn" type="number" inputmode="numeric" min="1" max="99" dir="ltr" placeholder="\u0633\u0646\u0643">' +
      '<button type="button" class="gc-go" data-act="saveage">\u0643\u0645\u0651\u0644</button>' +
      '<button type="button" class="gc-alt" data-act="later">\u0643\u0645\u0651\u0644 \u0645\u0646 \u063a\u064a\u0631 \u063a\u0631\u0641\u0629</button></div>';
    var inp = document.getElementById("gcAgeIn");
    var go = U.list.querySelector('[data-act="saveage"]');
    var later = U.list.querySelector('[data-act="later"]');
    if (later) later.onclick = function () { close(); };
    function submit() {
      var n = parseInt(trim(inp && inp.value), 10);
      if (!n || n < 1 || n > 99) { toast("\u0627\u0643\u062a\u0628 \u0633\u0646\u0643"); return; }
      if (n < 13) {
        /* أقل من 13: مفيش حفظ للسن، ومفيش حساب يفضل مفتوح */
        if (window.HKAuth && typeof window.HKAuth.rejectUnderage === "function") window.HKAuth.rejectUnderage();
        else { try { window.HKAuth.signOut(); } catch (e) {} }
        close();
        return;
      }
      if (!window.HKAuth || typeof window.HKAuth.setAge !== "function") { toast("\u0645\u0634 \u0642\u0627\u062f\u0631 \u0623\u062d\u0641\u0638 \u0627\u0644\u0633\u0646 \u062f\u0644\u0648\u0642\u062a\u064a"); return; }
      go.disabled = true; go.textContent = "\u0628\u0646\u062d\u0641\u0638\u2026";
      window.HKAuth.setAge(n).then(function () {
        close();
        open();
      }).catch(function (e) {
        go.disabled = false; go.textContent = "\u0643\u0645\u0651\u0644";
        toast("\u0645\u0634 \u0642\u0627\u062f\u0631 \u0623\u062d\u0641\u0638: " + ((e && e.message) || ""));
      });
    }
    if (go) go.onclick = submit;
    if (inp) { inp.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); submit(); } }); inp.focus(); }
  }

  function gateAge() {
    S.open = true;
    S.level = detectLevel();
    U.wrap.classList.remove("gc-hide");
    document.documentElement.classList.add("gc-lock");
    paintHead();
    paintCompose();
    if (U.cta) U.cta.hidden = true;
    if (U.compose) U.compose.hidden = true;
    try { setMode(""); } catch (e) {}
    U.list.innerHTML = '<div class="gc-state"><div class="gc-sic">\ud83d\udd12</div><b>\u0627\u0644\u063a\u0631\u0641 \u0645\u062a\u0627\u062d\u0629 \u0645\u0646 13 \u0633\u0646\u0629</b>' +
      '<span>\u063a\u0631\u0641 \u0627\u0644\u0645\u0633\u062a\u0648\u064a\u0627\u062a \u0641\u064a\u0647\u0627 \u0645\u062d\u0627\u062f\u062b\u0629 \u0645\u0639 \u0645\u062a\u0639\u0644\u0645\u064a\u0646 \u062a\u0627\u0646\u064a\u064a\u0646\u060c \u0639\u0634\u0627\u0646 \u0643\u062f\u0647 \u0645\u062a\u0627\u062d\u0629 \u0645\u0646 13 \u0633\u0646\u0629 \u0623\u0648 \u0623\u0643\u062a\u0631. \u0627\u0644\u0642\u0635\u0635 \u0648\u0627\u0644\u0643\u0631\u0648\u062a \u0648\u0627\u0644\u0642\u0648\u0627\u0645\u064a\u0633 \u0634\u063a\u0627\u0644\u0629 \u0639\u0627\u062f\u064a.</span>' +
      '<button type="button" class="gc-alt" data-act="later">\u0643\u0645\u0651\u0644 \u0645\u0646 \u063a\u064a\u0631 \u063a\u0631\u0641\u0629</button></div>';
    var bs = U.list.querySelectorAll("[data-act]"), i;
    for (i = 0; i < bs.length; i++) {
      bs[i].onclick = function () { close(); };
    }
  }

  function open() {
    build();
    if (!sess()) { gate(); return; }
    var _age = ageOf();
    if (_age === null) { gateAskAge(); return; }
    if (_age < 13) { gateAge(); return; }
    S.level = detectLevel();
    S.nick = nick();
    S.uid = uidOf(sess());
    S.blocks = blocks();
    S.seen = seenFor(S.level);
    S.unread = 0;
    S.rows = [];
    S.lastId = 0;
    S.open = true;
    U.wrap.classList.remove("gc-hide");
    document.documentElement.classList.add("gc-lock");
    paintHead();
    paintCompose();
    if (!S.nick && sess()) openNick(false);
    else closeSheet();
    loadRoom(true);
    startLevelWatch();
  }

  function close() {
    if (S.open && S.lastId && atBottom()) { S.seen = S.lastId; setSeen(S.level, S.lastId); }
    S.open = false;
    U.wrap.classList.add("gc-hide");
    document.documentElement.classList.remove("gc-lock");
    stopAll();
    closeSheet();
    if (U.input) { U.input.value = ""; U.count.textContent = "0/" + CFG.maxLen; U.input.style.height = "auto"; }
  }

  function checkLevel() {
    var lv = detectLevel();
    if (lv !== S.level) {
      S.level = lv;
      S.seen = seenFor(lv);
      S.rows = []; S.lastId = 0; S.unread = 0;
      paintHead();
      loadRoom(true);
    }
  }
  function startLevelWatch() {
    stopLevelWatch();
    S.levelTimer = setInterval(function () { if (!document.hidden) checkLevel(); }, 20000);
  }
  function stopLevelWatch() { if (S.levelTimer) { clearInterval(S.levelTimer); S.levelTimer = null; } }

  function paintHead() {
    if (!U.title) return;
    U.title.textContent = "غرفة";
    U.titleLv.textContent = S.level;
    U.sub.textContent = (CFG.levelNames[S.level] || "") + " · للناس اللي في نفس مستواك";
    U.meNick.textContent = S.nick || "اختار اسم";
  }

  function paintCompose() {
    var signed = !!sess();
    if (U.compose) U.compose.hidden = !signed;
    if (U.cta) U.cta.hidden = signed;
    if (U.foot) U.foot.hidden = !signed;
  }

  function setMode(m) {
    S.mode = m;
    if (!U.mode) return;
    if (m === "poll") {
      U.mode.hidden = false;
      U.mode.textContent = "الغرفة بتتحدّث كل 10 ثواني (التحديث اللحظي مش متاح دلوقتي)";
    } else if (m === "read") {
      U.mode.hidden = false;
      U.mode.textContent = "بتقرا بس · التحديث كل 10 ثواني · سجّل دخول عشان تشارك";
    } else {
      U.mode.hidden = true;
      U.mode.textContent = "";
    }
  }

  /* ---------- تحميل الرسايل ---------- */
  function roomQuery(extra) {
    return "/" + CFG.tMsg + "?select=id,user_id,nick,level,body,created_at&level=eq." + encodeURIComponent(S.level) + "&" + extra;
  }

  function loadRoom(reset) {
    if (!S.open) return;
    setMode(sess() ? "loading" : "read");
    if (reset) { S.rows = []; S.lastId = 0; U.list.innerHTML = stateHTML("load"); }
    var q = roomQuery("order=id.desc&limit=" + CFG.pageSize);
    var p = sess() ? api("GET", q) : anonGet(q);
    p.then(function (rows) {
      rows = rows || [];
      rows.reverse();
      S.rows = rows;
      S.lastId = rows.length ? rows[rows.length - 1].id : 0;
      S.uid = uidOf(sess());
      paintCompose();
      render(true);
      if (sess()) { rtStart(); } else { setMode("read"); startPoll(); }
    }).catch(function (err) {
      S.err = (err && err.message) || "خطأ";
      if (!sess()) {
        setMode("read");
        U.list.innerHTML = stateHTML("readfail", S.err);
      } else {
        setMode("error");
        U.list.innerHTML = stateHTML("fail", S.err);
      }
      startPoll();
    });
  }

  function fetchNew() {
    if (!S.open || document.hidden) return;
    var q = roomQuery("id=gt." + S.lastId + "&order=id.asc&limit=" + CFG.pageSize);
    var p = sess() ? api("GET", q) : anonGet(q);
    p.then(function (rows) {
      if (!rows || !rows.length) return;
      var bottom = atBottom(), added = 0;
      each(rows, function (m) {
        var before = S.rows.length;
        addRow(m);
        if (S.rows.length !== before) added++;
      });
      if (!added) return;
      paintList();
      if (bottom) { scrollBottom(false); S.seen = S.lastId; setSeen(S.level, S.lastId); }
      else { S.unread += added; U.pill.hidden = false; U.pill.textContent = S.unread + " رسالة جديدة ↓"; }
    }).catch(function () {});
  }

  function addRow(m) {
    if (!m || !m.id) return;
    for (var i = 0; i < S.rows.length; i++) if (S.rows[i].id === m.id) return;
    S.rows.push(m);
    if (m.id > S.lastId) S.lastId = m.id;
  }

  /* ---------- الرسم ---------- */
  function stateHTML(kind, msg) {
    if (kind === "load") {
      return '<div class="gc-state"><div class="gc-sic">⏳</div><b>بنجيب الرسايل…</b></div>';
    }
    if (kind === "empty") {
      return '<div class="gc-state"><div class="gc-sic">🌱</div><b>مفيش رسايل في غرفة ' + esc(S.level) + ' لسه</b>' +
        '<span>ابدأ انت — عرّف نفسك بسطر، أو اكتب جملة إنجليزي اتعلمتها النهاردة.</span></div>';
    }
    if (kind === "readfail") {
      return '<div class="gc-state"><div class="gc-sic">🔒</div><b>مش قادر أحمّل الغرفة من غير حساب</b>' +
        '<span>القراءة من غير تسجيل دخول محتاجة تفعيل صلاحية في قاعدة البيانات. سجّل دخول وهتشوف الغرفة عادي.</span>' +
        '<button type="button" data-act="signin">سجّل عشان تشارك</button></div>';
    }
    if (kind === "fail") {
      return '<div class="gc-state"><div class="gc-sic">⚠️</div><b>مش قادر أحمّل الرسايل</b>' +
        '<span>' + esc(msg || "جرّب تاني بعد شوية") + '</span>' +
        '<button type="button" data-act="retry">حاول تاني</button></div>';
    }
    return "";
  }

  function msgHTML(m) {
    var mine = S.uid && m.user_id === S.uid && !isBot(m);
    var bot = isBot(m);
    var lv = validLevel(m.level) ? m.level : S.level;
    var cls = "gc-m" + (mine ? " gc-mine" : "") + (bot ? " gc-bot" : "");
    var acts = (!mine && !bot && sess())
      ? '<div class="gc-acts">' +
          '<button type="button" data-rep="' + m.id + '">إبلاغ</button>' +
          '<button type="button" data-blk="' + esc(m.user_id) + '" data-blkn="' + esc(m.nick || "") + '">حظر</button>' +
        '</div>'
      : "";
    return '<div class="' + cls + '" data-id="' + m.id + '">' +
      '<div class="gc-mh">' +
        '<b class="gc-nk">' + esc(bot ? CFG.botNick : (m.nick || "متعلم")) + '</b>' +
        '<span class="gc-bd">' + esc(lv) + '</span>' +
        '<time class="gc-tm">' + esc(fmtTime(m.created_at)) + '</time>' +
      '</div>' +
      '<div class="gc-b2" dir="auto">' + esc(m.body) + '</div>' +
      acts +
    '</div>';
  }

  function paintList() {
    if (!S.open) return;
    var wasBottom = atBottom();
    var out = [], marked = false, hidden = 0, shown = 0;

    each(S.rows, function (m) {
      if (!isBot(m) && S.blocks[m.user_id]) { hidden++; return; }
      if (!marked && S.seen > 0 && m.id > S.seen) { out.push('<div class="gc-div">رسايل جديدة</div>'); marked = true; }
      out.push(msgHTML(m));
      shown++;
    });

    if (!shown && !hidden) {
      U.list.innerHTML = stateHTML("empty");
      return;
    }
    var top = hidden
      ? '<div class="gc-hidden-note">مخفي ' + hidden + ' رسالة من ناس حظرتها<button type="button" data-act="unblock">إدارة الحظر</button></div>'
      : "";
    U.list.innerHTML = top + out.join("");
    if (wasBottom) scrollBottom(false);
  }

  function render(reset) {
    paintHead();
    paintList();
    if (reset) {
      var div = $(".gc-div", U.list);
      if (div) scrollToEl(div); else scrollBottom(false);
      if (atBottom()) { S.seen = S.lastId; setSeen(S.level, S.lastId); }
    }
    if (S.mode === "loading") setMode(sess() ? "rt" : "read");
  }

  function scrollToEl(el) {
    if (!el || !U.list) return;
    try { U.list.scrollTo({ top: Math.max(0, el.offsetTop - 10), behavior: "auto" }); }
    catch (e) { U.list.scrollTop = Math.max(0, el.offsetTop - 10); }
  }

  function atBottom() {
    if (!U.list) return true;
    return U.list.scrollHeight - U.list.scrollTop - U.list.clientHeight < 60;
  }
  function scrollBottom(smooth) {
    if (!U.list) return;
    try { U.list.scrollTo({ top: U.list.scrollHeight, behavior: smooth ? "smooth" : "auto" }); }
    catch (e) { U.list.scrollTop = U.list.scrollHeight; }
  }

  /* ---------- الإرسال ---------- */
  function send() {
    if (!sess()) { openAuth(); return; }
    if (S.sending) return;
    var text = trim(U.input.value);
    var chk = checkText(text);
    if (!chk.ok) { toast(chk.why); return; }
    var wait = CFG.rateMs - (Date.now() - S.lastSend);
    if (wait > 0) { toast("استنى " + Math.ceil(wait / 1000) + " ثانية بين الرسايل"); return; }
    if (!S.nick) { openNick(false); return; }

    S.sending = true;
    U.send.disabled = true;
    var body = { user_id: uidOf(sess()), nick: S.nick, level: S.level, body: text };
    api("POST", "/" + CFG.tMsg, body, "return=representation").then(function (rows) {
      S.sending = false;
      U.send.disabled = false;
      S.lastSend = Date.now();
      U.input.value = "";
      U.input.style.height = "auto";
      U.count.textContent = "0/" + CFG.maxLen;
      if (rows && rows[0]) addRow(rows[0]);
      paintList();
      scrollBottom(true);
      S.seen = S.lastId; setSeen(S.level, S.lastId);
    }).catch(function (err) {
      S.sending = false;
      U.send.disabled = false;
      var m = (err && err.message) || "";
      if (err && (err.status === 401 || err.status === 403)) toast("الجلسة انتهت — سجّل دخول تاني");
      else if (/row-level security|violates/i.test(m)) toast("مش قادر أبعت دلوقتي — جرّب بعد شوية");
      else toast("مش قادر أبعت: " + m);
    });
  }

  /* ---------- الإبلاغ ---------- */
  function askReport(id) {
    if (!sess()) { openAuth(); return; }
    var reasons = ["سبام أو إعلان", "معلومات شخصية أو أرقام", "إساءة أو تنمر", "حاجة تانية"];
    var html = '<div class="gc-sh-t">إبلاغ عن الرسالة</div>' +
      '<div class="gc-sh-s">اختار السبب — الإبلاغ بيوصل للإدارة بس، صاحب الرسالة مش هيعرف.</div>';
    each(reasons, function (r, i) {
      html += '<div class="gc-sh-row"><b>' + esc(r) + '</b><button type="button" data-reason="' + i + '">إبلاغ</button></div>';
    });
    html += '<button class="gc-sh-alt" type="button" id="gcRepCancel">إلغاء</button>';
    openSheet(html, function (root) {
      $("#gcRepCancel", root).addEventListener("click", closeSheet);
      each(root.querySelectorAll("[data-reason]"), function (b) {
        b.addEventListener("click", function () {
          var reason = reasons[parseInt(b.getAttribute("data-reason"), 10)];
          b.disabled = true;
          api("POST", "/" + CFG.tRep, { message_id: Number(id), reporter: uidOf(sess()), reason: reason }, "return=minimal")
            .then(function () { closeSheet(); toast("وصلنا الإبلاغ، شكرًا"); })
            .catch(function (e) { b.disabled = false; toast("مش قادر أبلّغ: " + ((e && e.message) || "")); });
        });
      });
    });
  }

  /* ---------- الحظر ---------- */
  function askBlock(uid, name) {
    if (!uid) return;
    var html = '<div class="gc-sh-t">حظر ' + esc(name || "المستخدم") + '</div>' +
      '<div class="gc-sh-s">هتختفي رسايله من عندك انت بس — الحظر على جهازك، ومش بيأثر على حد تاني.</div>' +
      '<button class="gc-sh-btn" type="button" id="gcBlkYes">احظر</button>' +
      '<button class="gc-sh-alt" type="button" id="gcBlkNo">إلغاء</button>';
    openSheet(html, function (root) {
      $("#gcBlkNo", root).addEventListener("click", closeSheet);
      $("#gcBlkYes", root).addEventListener("click", function () {
        S.blocks[uid] = name || "مستخدم";
        saveBlocks();
        closeSheet();
        paintList();
        toast("اتحظر — مش هتشوف رسايله");
      });
    });
  }

  function openBlocks() {
    var ids = [];
    for (var k in S.blocks) if (S.blocks.hasOwnProperty(k)) ids.push(k);
    if (!ids.length) { toast("مفيش حد محظور"); return; }
    var html = '<div class="gc-sh-t">المحظورين (' + ids.length + ')</div>' +
      '<div class="gc-sh-s">رسايلهم مخفية عندك. تقدر ترجعهم في أي وقت.</div>';
    each(ids, function (uid) {
      html += '<div class="gc-sh-row"><b>' + esc(S.blocks[uid]) + '</b>' +
        '<button type="button" data-unblk="' + esc(uid) + '">إلغاء الحظر</button></div>';
    });
    html += '<button class="gc-sh-alt" type="button" id="gcBlkClose">قفل</button>';
    openSheet(html, function (root) {
      $("#gcBlkClose", root).addEventListener("click", closeSheet);
      each(root.querySelectorAll("[data-unblk]"), function (b) {
        b.addEventListener("click", function () {
          delete S.blocks[b.getAttribute("data-unblk")];
          saveBlocks();
          closeSheet();
          paintList();
          toast("اتفك الحظر");
        });
      });
    });
  }

  /* ---------- الحساب: نقفل الغرفة ونفتح ورقة الحساب ---------- */
  function openAccount() {
    if (!sess()) { openAuth(); return; }
    close();
    if (window.HKAuth && typeof window.HKAuth.account === "function") window.HKAuth.account();
    else openAuth();
  }

  /* ---------- تسجيل الدخول ---------- */
  function openAuth() {
    close();
    if (window.HKAuth && typeof window.HKAuth.open === "function") {
      window.HKAuth.open();
      watchAuth();
    } else {
      toast("الحساب مش متاح دلوقتي — جرّب تاني");
    }
  }

  function watchAuth() {
    var start = Date.now();
    var t = setInterval(function () {
      if (Date.now() - start > 300000) { clearInterval(t); return; }
      if (!sess()) return;
      var ov = document.getElementById("hkOverlay");
      if (ov && !ov.classList.contains("hk-hide")) return;
      clearInterval(t);
      open();
    }, 1200);
  }

  /* ---------- التحديث: realtime وإلا polling ---------- */
  function rtStart() {
    rtStop();
    if (!sess()) { setMode("read"); startPoll(); return; }
    var s = sess();
    var url = CFG.url.replace("https://", "wss://") + "/realtime/v1/websocket?apikey=" +
      encodeURIComponent(CFG.key) + "&vsn=1.0.0";
    var ws;
    try { ws = new WebSocket(url); } catch (e) { rtFail(); return; }

    var topic = "realtime:hk_gc_" + S.level + "_" + Math.random().toString(36).slice(2, 8);
    var R = { ws: ws, topic: topic, ref: 0, dead: false, ok: false, hb: null, probe: null };
    S.rt = R;

    function push(obj) {
      if (R.dead) return;
      try { ws.send(JSON.stringify(obj)); } catch (e) {}
    }

    var watch = setTimeout(function () { if (!R.ok) rtFail(); }, 8000);

    ws.onopen = function () {
      R.ref++;
      push({
        topic: topic, event: "phx_join", ref: String(R.ref),
        payload: {
          config: {
            broadcast: { self: false },
            presence: { key: "" },
            postgres_changes: [{ event: "INSERT", schema: "public", table: CFG.tMsg, filter: "level=eq." + S.level }]
          },
          access_token: s.access_token
        }
      });
      R.hb = setInterval(function () {
        R.ref++;
        push({ topic: "phoenix", event: "heartbeat", payload: {}, ref: String(R.ref) });
      }, 25000);
    };

    ws.onmessage = function (ev) {
      var d = null;
      try { d = JSON.parse(ev.data); } catch (e) { return; }
      if (!d || !d.event) return;

      if (d.event === "phx_reply" && d.payload && d.payload.status === "ok" && !R.ok) {
        R.ok = true;
        /* الرد ok بييجي قبل ما السيرفر يقول إن الجدول مش مفعّل — بنستنى شوية */
        clearTimeout(watch);
        R.probe = setTimeout(function () {
          if (!R.dead && S.rt === R) { setMode("rt"); stopPoll(); }
        }, 2600);
        return;
      }
      if (d.event === "system" && d.payload && d.payload.status === "error") { rtFail(); return; }
      if (d.event === "postgres_changes") {
        var rec = (d.payload && d.payload.data && d.payload.data.record) || (d.payload && d.payload.record);
        if (rec && rec.id) {
          var before = S.rows.length;
          addRow(rec);
          if (S.rows.length !== before) {
            paintList();
            if (atBottom()) { S.seen = S.lastId; setSeen(S.level, S.lastId); }
            else {
              S.unread++;
              U.pill.hidden = false;
              U.pill.textContent = S.unread + " رسالة جديدة ↓";
            }
          }
        }
      }
    };

    ws.onerror = function () { rtFail(); };
    ws.onclose = function () { if (S.rt === R && S.mode === "rt") rtFail(); };

    function rtFail() {
      if (R.dead) return;
      R.dead = true;
      clearInterval(R.hb);
      clearTimeout(R.probe);
      clearTimeout(watch);
      try { ws.close(); } catch (e) {}
      if (S.rt === R) S.rt = null;
      if (!S.open) return;
      setMode("poll");
      startPoll();
    }
  }

  function rtStop() {
    var R = S.rt;
    S.rt = null;
    if (!R) return;
    R.dead = true;
    clearInterval(R.hb);
    clearTimeout(R.probe);
    try { R.ws.close(); } catch (e) {}
  }

  function startPoll() {
    stopPoll();
    S.pollTimer = setInterval(fetchNew, CFG.pollMs);
  }
  function stopPoll() { if (S.pollTimer) { clearInterval(S.pollTimer); S.pollTimer = null; } }
  function stopAll() { rtStop(); stopPoll(); stopLevelWatch(); }

  /* ---------- البوت ---------- */
  function botSay(level, text) {
    return new Promise(function (resolve, reject) {
      if (!validLevel(level)) { reject(new Error("level غير معروف: " + level)); return; }
      var t = trim(text);
      if (!t) { reject(new Error("نص فاضي")); return; }
      if (t.length > CFG.maxLen) t = t.slice(0, CFG.maxLen);
      if (!sess()) { reject(new Error("البوت محتاج مستخدم مسجل دخول (RLS: user_id = auth.uid())")); return; }
      var uid = uidOf(sess());
      if (!uid) { reject(new Error("مفيش user id في الجلسة")); return; }
      api("POST", "/" + CFG.tMsg, { user_id: uid, nick: CFG.botNick, level: level, body: t }, "return=representation")
        .then(function (rows) {
          var row = rows && rows[0];
          if (row && level === S.level && S.open) { addRow(row); paintList(); scrollBottom(true); }
          resolve(row || null);
        })
        .catch(reject);
    });
  }

  /* ---------- التشغيل ---------- */
  ready(function () {
    if (!CFG.url || CFG.url.indexOf("http") !== 0) return;
    build();
  });

  window.GROUPCHAT = {
    open: open,
    close: close,
    botSay: botSay,
    level: function () { return S.level; },
    check: checkText,
    state: function () {
      return { open: S.open, level: S.level, mode: S.mode, rows: S.rows.length, unread: S.unread, seen: S.seen, nick: S.nick, uid: S.uid };
    }
  };
})();
