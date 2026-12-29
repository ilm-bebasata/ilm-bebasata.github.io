/* ================================================================
   حكايات · تاب «محادثات» — الحوارات متقسمة حسب الموقف
   hk-dialogues.js · v1.0 · ES5 · بدون مكتبات · بدون شبكة

   بيعمل تاب خامس في الناف بار اسمه «محادثات»، وفيه الـ26 حوار
   متقسمين على 9 مواقف (مواصلات · تسوق · سكن · شغل · مطاعم · اجتماعي ·
   صحة · بنك · خدمات) بدل ما يكونوا متوزعين على رفوف المستويات.
   كل كارت عليه شارة المستوى + عدد التعبيرات الجاهزة اللي في الحوار.

   كمان بيشيل الحوارات من قايمة المكتبة (رفوف المستويات) عشان متبقاش
   مكررة في مكانين. الحوارات نفسها في STORIES زي ما هي — بتتفتح من هنا
   بنفس القارئ (openStory).

   الترتيب في index.html (بعد street.js وبعد hk-dialogue-levels.js):
   <script src="hk-dialogues.js?v=1"></script>

   المستويات: A1 مبتدئ · A2 ما قبل المتوسط · B1 متوسط · B2 فوق المتوسط · C1 متقدم · C2 إتقان
   ================================================================ */
(function () {
  'use strict';
  if (typeof document === 'undefined') return;
  if (typeof STREET === 'undefined' || !STREET.length) return;

  var AR = {A1:"مبتدئ",A2:"ما قبل المتوسط",B1:"متوسط",B2:"فوق المتوسط",C1:"متقدم",C2:"إتقان"};
  var GROUPS = [
    {id:"transport", ar:"مواصلات",        note:"تاكسي · أتوبيس · مترو · مطار"},
    {id:"shopping",  ar:"تسوق وخدمات",    note:"كشك · استبدال · خط موبايل · سوق"},
    {id:"home",      ar:"سكن",            note:"المالك · الجار · الدليفري · الفندق"},
    {id:"work",      ar:"شغل",            note:"انترفيو · اجتماع · زيادة · تسليم شغل"},
    {id:"food",      ar:"مطاعم وكافيهات", note:"قهوة · مطعم · شكوى"},
    {id:"social",    ar:"اجتماعي",        note:"الجيم · مكالمة مع صاحب · ماتش"},
    {id:"health",    ar:"صحة وصيدلية",    note:"صيدلية · دكتور"},
    {id:"money",     ar:"بنك وفلوس",      note:"مكالمة البنك"},
    {id:"service",   ar:"خدمات وميكانيكا",note:"فاتورة الميكانيكي"}
  ];
  var OF = {
    "street-s1-a1-coffee":"food","street-a2-restaurant":"food","street-b2-restaurant-complaint":"food",
    "street-s2-a2-taxi":"transport","street-a1-bus":"transport","street-a1-metro":"transport","street-b2-airport":"transport",
    "street-a1-kiosk":"shopping","street-a2-shop-return":"shopping","street-a2-sim":"shopping","street-b1-market":"shopping",
    "street-s3-b1-landlord":"home","street-b1-neighbour":"home","street-b1-delivery":"home","street-b1-hotel":"home",
    "street-b2-bank":"money","street-c2-mechanic":"service",
    "street-a2-pharmacy":"health","street-b2-doctor":"health",
    "street-s4-b2-interview":"work","street-s5-c1-meeting":"work","street-c1-raise":"work","street-c2-handover":"work",
    "street-b1-gym":"social","street-c1-videocall":"social","street-s6-c2-football":"social"
  };
  var LVORD = {A1:0,A2:1,B1:2,B2:3,C1:4,C2:5};

  function exprCount(s) {
    var k = s.key || [], n = 0, i;
    for (i = 0; i < k.length; i++) if (k[i] && k[i].w && k[i].w.indexOf(" ") > -1) n++;
    return n;
  }
  function levelOf(s) {
    var m = (window.hkDialogueLevels && window.hkDialogueLevels.map) || {};
    return m[s.id] || s.level || "A1";
  }
  function esc(t) {
    return String(t == null ? "" : t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
  }

  /* ---------- الشاشة ---------- */
  function buildScreen() {
    if (document.getElementById("s-talk")) return;
    var sec = document.createElement("section");
    sec.id = "s-talk";
    sec.className = "screen";
    sec.innerHTML =
      '<div class="top" style="padding-bottom:16px">' +
        '<div class="brand"><i></i> محادثات</div>' +
        '<div class="appname" style="font-size:22px;margin-top:8px">محادثات من الشارع</div>' +
        '<div class="brand" style="margin-top:4px"><span style="white-space:nowrap">' + STREET.length + ' حوار قصير في ' + GROUPS.length + ' مواقف</span></div>' +
        '<div class="brand" style="margin-top:2px;font-size:11px;opacity:.7"><span style="white-space:nowrap">المستوى على الكارت بيقول صعوبة التعبيرات</span></div>' +
      '</div>' +
      '<div class="wrap" id="talkWrap"></div>';
    document.body.appendChild(sec);
    /* التسجيل عن طريق hkRegisterScreen: الملف ده بيتحمّل قبل app.v5.js،
       فـSCREENS/NAVMAP لسه مش موجودين والإضافة المباشرة كانت بتضيع بصمت. */
    try {
      if (typeof window.hkRegisterScreen === "function") window.hkRegisterScreen("s-talk", "s-talk");
      else if (typeof SCREENS !== "undefined" && SCREENS.indexOf("s-talk") < 0) SCREENS.push("s-talk");
      if (typeof NAVMAP !== "undefined") NAVMAP["s-talk"] = "s-talk";
    } catch (e) {}
  }

  function buildList() {
    var wrap = document.getElementById("talkWrap");
    if (!wrap) return;
    var byGroup = {}, i, s, g, html = "";
    for (i = 0; i < STREET.length; i++) {
      s = STREET[i];
      g = OF[s.id] || "social";
      (byGroup[g] = byGroup[g] || []).push(s);
    }
    for (i = 0; i < GROUPS.length; i++) {
      g = GROUPS[i];
      var arr = byGroup[g.id] || [];
      if (!arr.length) continue;
      arr.sort(function (a, b) { return LVORD[levelOf(a)] - LVORD[levelOf(b)]; });
      html += '<div class="sec-title"><span>' + g.ar + '</span><span style="font-weight:700;font-size:12px;opacity:.65">' + arr.length + '</span></div>';
      html += '<div style="font-size:12px;opacity:.6;margin:-6px 4px 10px">' + g.note + '</div>';
      for (var j = 0; j < arr.length; j++) {
        s = arr[j];
        var lv = levelOf(s), ex = exprCount(s), ns = 0;
        for (var c = 0; c < s.chapters.length; c++) ns += s.chapters[c].sentences.length;
        html += '<button class="card story" data-talk="' + esc(s.id) + '">' +
            '<div class="cover">' + ((typeof ART !== "undefined" && ART[s.art]) || "") +
              '<div class="chip">' + lv + ' · ' + (AR[lv] || "") + '</div>' +
            '</div>' +
            '<div class="body">' +
              '<h3>' + esc(s.title) + '</h3>' +
              '<div class="sub">' + esc(s.titleAr) + '</div>' +
              '<div class="meta"><span><i class="ic-chat"></i> ' + ex + ' تعبير</span>' +
                '<span>⏱ ' + (s.minutes || 2) + ' دقيقة</span>' +
                '<span>' + ns + ' جملة</span></div>' +
            '</div></button>';
      }
    }
    wrap.innerHTML = html;
    var btns = wrap.querySelectorAll("[data-talk]");
    for (i = 0; i < btns.length; i++) {
      btns[i].onclick = function () { fromTalk = true; if (typeof openStory === "function") openStory(this.getAttribute("data-talk")); };
    }
  }

  /* ---------- لغة الواجهة ---------- */
  function enUI() {
    try { if (document.body && document.body.classList.contains("hk-en")) { return true; } } catch (e) {}
    try { return String(localStorage.getItem("hk_lang_v1") || "").toLowerCase() === "en"; } catch (e) {}
    return false;
  }
  function navLabel() { return '<i><i class="ic-chat"></i></i>' + (enUI() ? "Chats" : "محادثات"); }

  /* ---------- زرار الناف بار ---------- */
  function buildNav() {
    var nav = document.querySelector(".nav");
    if (!nav || nav.querySelector('[data-nav="s-talk"]')) return;
    var b = document.createElement("button");
    b.setAttribute("data-nav", "s-talk");
    b.innerHTML = navLabel();
    b.onclick = function () { if (typeof go === "function") go("s-talk"); };
    var vocabBtn = nav.querySelector('[data-nav="s-vocab"]');
    if (vocabBtn && vocabBtn.nextSibling) nav.insertBefore(b, vocabBtn.nextSibling);
    else nav.appendChild(b);
  }

  /* ---------- المكتبة تبقى قصص بس ---------- */
  var fromTalk = false;
  function hideInLibrary() {
    if (typeof renderLib !== "function" || renderLib.__talk) return;
    var orig = renderLib;
    var patched = function () {
      var saved = STORIES.slice(), i;
      for (i = STORIES.length - 1; i >= 0; i--) if (STORIES[i] && STORIES[i].kind === "dialogue") STORIES.splice(i, 1);
      try { orig(); } finally { STORIES.length = 0; for (i = 0; i < saved.length; i++) STORIES.push(saved[i]); }
    };
    patched.__talk = true;
    try { window.renderLib = patched; renderLib = patched; } catch (e) {}
  }

  /* ---------- الرجوع من القارئ للتاب الصح ---------- */
  function fixBack() {
    if (typeof closeReader !== "function" || closeReader.__talk) return;
    var orig = closeReader;
    var patched = function () {
      if (fromTalk) {
        if (typeof stopPlay === "function") stopPlay();
        fromTalk = false;
        if (typeof go === "function") go("s-talk");
        return;
      }
      return orig.apply(null, arguments);
    };
    patched.__talk = true;
    try { window.closeReader = patched; closeReader = patched; } catch (e) {}
  }

  function boot() {
    buildScreen(); buildNav(); buildList(); hideInLibrary(); fixBack();
    /* تبديل اللغة: اسم التاب يتغيّر مع اللغة */
    var lg = enUI() ? "en" : "ar";
    setInterval(function () {
      var n = enUI() ? "en" : "ar";
      if (n === lg) { return; }
      lg = n;
      try { var b = document.querySelector('.nav [data-nav="s-talk"]'); if (b) { b.innerHTML = navLabel(); } } catch (e) {}
    }, 800);
    window.hkDialogues = { groups: GROUPS, order: OF, open: function () { if (typeof go === "function") go("s-talk"); } };
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
  if (typeof hydrateIcons === "function") { try { hydrateIcons(document.body); } catch (e) {} }
})();
