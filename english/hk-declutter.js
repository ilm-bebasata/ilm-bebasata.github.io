/* ============================================================================
   حكايات · hk-declutter.js · v1
   الرفيق الصغير لـ hk-declutter.css — بيبني الشيت الواحد، الزرار الكبير،
   ويفتح/يقفل تفاصيل الستريك. كل الدوال الأصلية بتفضل زي ما هي:
   بننقل نفس عناصر الشيبس جوه الشيت (مش نسخ)، فالضغط عليها بيعمل نفس الحاجة.

   ملف مستقل، ES5، من غير أي مكتبات ولا شبكة.
   ========================================================================== */
(function () {
  'use strict';
  if (window.__hkdc) { return; }
  window.__hkdc = 1;

  var LS_LAST = 'hkdc_last_story';

  function q(s, r) { return (r || document).querySelector(s); }
  function mk(tag, cls, id) {
    var e = document.createElement(tag);
    if (cls) { e.className = cls; }
    if (id) { e.id = id; }
    return e;
  }
  function close(a) { try { if (a) { a(); } } catch (e) {} }

  /* ---------- 0) نتذكر آخر قصة اتفتحت ---------- */
  function hookOpen() {
    if (typeof window.openStory !== 'function' || window.openStory.__hkdc) { return; }
    var orig = window.openStory;
    var wrapped = function (id) {
      try { localStorage.setItem(LS_LAST, String(id)); } catch (e) {}
      return orig.apply(this, arguments);
    };
    wrapped.__hkdc = 1;
    window.openStory = wrapped;
  }

  /* ---------- 1) الهيدر: زرار واحد + شيت ---------- */
  function buildSheet() {
    if (q('#hkDeclSheet')) { return; }
    var bg = mk('div', null, 'hkDeclBg');
    var sh = mk('div', null, 'hkDeclSheet');
    sh.setAttribute('role', 'dialog');
    sh.setAttribute('aria-modal', 'true');
    sh.setAttribute('aria-label', 'كل حاجة في مكان واحد');
    sh.setAttribute('dir', 'rtl');

    var x = mk('button', 'hkdc-x');
    x.type = 'button';
    x.setAttribute('aria-label', 'إغلاق');
    x.textContent = '✕';

    var t = mk('div', 'hkdc-ttl');
    t.textContent = 'كل حاجة في مكان واحد';

    var list = mk('div', null, 'hkDeclList');

    sh.appendChild(x);
    sh.appendChild(t);
    sh.appendChild(list);
    document.body.appendChild(bg);
    document.body.appendChild(sh);

    x.onclick = closeSheet;
    bg.onclick = closeSheet;
    sh.addEventListener('click', function (e) {
      if (e.target === sh) { closeSheet(); }
    });
  }

  function openSheet() {
    buildSheet();
    var b = q('#hkDeclBg'), s = q('#hkDeclSheet');
    if (b) { b.classList.add('on'); }
    if (s) { s.classList.add('on'); }
    document.documentElement.classList.add('hkdc-lock');
  }
  function closeSheet() {
    var b = q('#hkDeclBg'), s = q('#hkDeclSheet');
    if (b) { b.classList.remove('on'); }
    if (s) { s.classList.remove('on'); }
    document.documentElement.classList.remove('hkdc-lock');
  }

  function ensureHeader() {
    var ptop = q('.ptop');
    if (!ptop) { return; }
    if (!q('#hkMore', ptop)) {
      var more = mk('button', null, 'hkMore');
      more.type = 'button';
      more.setAttribute('aria-label', 'كل حاجة: الستريك والأذكار والهدف ودفتر الأخطاء');
      more.setAttribute('aria-expanded', 'false');
      more.innerHTML = '<span aria-hidden="true">⋯</span>';
      more.onclick = openSheet;
      ptop.appendChild(more);
    }
    if (!q('#hkUnitLabel', ptop)) {
      var lab = mk('span', null, 'hkUnitLabel');
      lab.setAttribute('aria-hidden', 'true');
      ptop.insertBefore(lab, q('#hkMore', ptop));
    }
    var src = document.getElementById('pUnit');
    var dst = q('#hkUnitLabel', ptop);
    if (src && dst) {
      var t = src.textContent.replace(/\s+/g, ' ').trim();
      if (dst.textContent !== t) { dst.textContent = t; }
    }
    buildSheet();
    var list = q('#hkDeclList');
    if (!list) { return; }
    var chips = [
      q('.ptop .pchip-fire'),
      q('#hkazHome'),
      q('#pGoal'),
      q('#hkmChip')
    ];
    for (var i = 0; i < chips.length; i++) {
      var c = chips[i];
      if (c && c.parentNode !== list) { list.appendChild(c); }
    }
  }

  /* ---------- 2أ) زرار «كمّل من حيث وقفت» ---------- */
  function ensureCont() {
    var wrap = q('#s-path .pathwrap');
    if (!wrap) { return; }
    if (q('#hkCont', wrap)) { return; }
    var b = mk('button', null, 'hkCont');
    b.type = 'button';
    b.innerHTML = '<span aria-hidden="true">▶</span> كمّل من حيث وقفت';
    /* «كمّل من حيث وقفت» لازم يفتح أي حاجة كانت آخر مرة: قصة من المسار أو حوار.
       قبل كده كان بينادي openStory في try/catch فاضي — لو آخر حاجة كانت حوار،
       openStory بترفض وترجع، فالزرار كان بيسكت تمامًا. */
    b.onclick = function () {
      var id = null;
      try { id = localStorage.getItem(LS_LAST); } catch (e) {}
      if (id) {
        var st = null;
        try {
          var all = window.STORIES || [];
          for (var i = 0; i < all.length; i++) { if (all[i] && all[i].id === id) { st = all[i]; } }
        } catch (e) {}
        var isTalk = st && (st.kind === "dialogue" || st.isDialogue);
        if (isTalk) {
          try {
            if (window.hkDialogues && typeof window.hkDialogues.open === "function") { window.hkDialogues.open(); return; }
            if (typeof window.go === "function") { window.go("s-talk"); return; }
          } catch (e) {}
        }
        if (st && typeof window.openStory === "function") {
          try { window.openStory(id); return; }
          catch (e) {
            try { if (typeof window.toastMsg === "function") { window.toastMsg("مش قادر أفتح «" + (st.titleAr || st.title || id) + "» — رجعت للمسار"); } } catch (e2) {}
          }
        }
        if (!st) {
          /* مش لاقيها في القصص: يمكن حوار */
          try {
            if (window.hkDialogues && typeof window.hkDialogues.open === "function") { window.hkDialogues.open(); return; }
          } catch (e) {}
        }
      }
      var cur = q('#pathList .pnode.cur') || q('#pathList .pnode:not(.locked)');
      if (cur) { cur.click(); return; }
      if (typeof window.pathStart === 'function') {
        try { window.pathStart(); return; } catch (e) {}
      }
      var sb = q('#s-path .startbtn');
      if (sb) { sb.click(); return; }
      try { if (typeof window.toastMsg === "function") { window.toastMsg("مفيش حاجة نكملها — اختار درس من المسار"); } } catch (e) {}
    };
    var banner = wrap.querySelector('.unitbanner');
    if (banner) { wrap.insertBefore(b, banner); }
    else { wrap.insertBefore(b, wrap.firstChild); }
  }

  /* ---------- 2ب) كارت واحد: كلمات عرفتها جوه كارت هدف اليوم ---------- */
  function ensureCompact() {
    var card = q('#s-path .hkd-card');
    var chip = q('#hksChip');
    if (!card || !chip) { return; }
    if (chip.parentNode !== card) { card.appendChild(chip); }
  }

  /* ---------- 2ج) سطر الستريك الواحد ---------- */
  function ensureStreak() {
    var card = q('#hksf-card');
    if (!card) { return; }
    var top = card.querySelector('.hksf-top');
    if (!top) { return; }
    if (!top.querySelector('.hksf-rem-t')) {
      var sp = mk('span', 'hksf-rem-t');
      top.appendChild(sp);
      var ch = mk('span', 'hksf-chev');
      ch.setAttribute('aria-hidden', 'true');
      ch.textContent = '›';
      top.appendChild(ch);
    }
    var time = q('#hksf-time');
    var lab = top.querySelector('.hksf-rem-t');
    if (lab && time) {
      var en = false; try { en = String(localStorage.getItem('hk_lang_v1')||'').toLowerCase().indexOf('en')===0; } catch(e) {}
      var _t = time.value || '20:00';
      var want = en ? ('\u2066· reminder ' + _t + '\u2069') : ('تذكير ' + _t);
      if (lab.textContent !== want) { lab.textContent = want; }
    }
    if (!top.__hkdc) {
      top.__hkdc = 1;
      top.setAttribute('role', 'button');
      top.setAttribute('tabindex', '0');
      top.setAttribute('aria-expanded', card.classList.contains('hk-open') ? 'true' : 'false');
      top.addEventListener('click', function (e) {
        if (e.target.closest && e.target.closest('#hksf-toggle,#hksf-time')) { return; }
        card.classList.toggle('hk-open');
        top.setAttribute('aria-expanded', card.classList.contains('hk-open') ? 'true' : 'false');
      });
      top.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          card.classList.toggle('hk-open');
        }
      });
    }
  }

  /* ---------- 6) حصيلتي: شيبس المستويات → زرار واحد ---------- */
  function buildLvSheet() {
    if (q('#hkLvSheet')) { return; }
    var bg = mk('div', null, 'hkLvBg');
    var sh = mk('div', null, 'hkLvSheet');
    sh.setAttribute('role', 'dialog');
    sh.setAttribute('aria-modal', 'true');
    sh.setAttribute('dir', 'rtl');
    var x = mk('button', 'hkdc-x');
    x.type = 'button';
    x.setAttribute('aria-label', 'إغلاق');
    x.textContent = '✕';
    var t = mk('div', 'hkdc-ttl');
    t.textContent = 'اختار المستوى';
    var list = mk('div', null, 'hkLvList');
    sh.appendChild(x);
    sh.appendChild(t);
    sh.appendChild(list);
    document.body.appendChild(bg);
    document.body.appendChild(sh);
    x.onclick = closeLv;
    bg.onclick = closeLv;
    list.addEventListener('click', function (e) {
      var chip = e.target.closest ? e.target.closest('.lvchip') : null;
      if (chip) { setTimeout(closeLv, 120); }
    });
  }
  function openLv() {
    buildLvSheet();
    var src = q('#vocabLevels');
    var list = q('#hkLvList');
    if (src && list) {
      list.innerHTML = src.innerHTML;
    }
    var b = q('#hkLvBg'), s = q('#hkLvSheet');
    if (b) { b.classList.add('on'); }
    if (s) { s.classList.add('on'); }
    document.documentElement.classList.add('hkdc-lock');
  }
  function closeLv() {
    var b = q('#hkLvBg'), s = q('#hkLvSheet');
    if (b) { b.classList.remove('on'); }
    if (s) { s.classList.remove('on'); }
    document.documentElement.classList.remove('hkdc-lock');
  }

  function ensureLv() {
    var box = q('#vocabLevels');
    if (!box || !box.parentNode) { return; }
    var btn = q('#hkLvBtn');
    if (!btn) {
      btn = mk('button', null, 'hkLvBtn');
      btn.type = 'button';
      btn.setAttribute('aria-haspopup', 'dialog');
      btn.onclick = openLv;
      box.parentNode.insertBefore(btn, box);
    }
    var on = box.querySelector('.lvchip.on');
    var label = on ? on.textContent.replace(/\s+/g, ' ').trim() : 'A1';
    label = label.replace(/\s*(\d+%)\s*$/, ' · $1');
    label = 'المستوى: ' + label;
    if (btn.textContent !== label) { btn.textContent = label; }
  }

  /* ---------- تشغيل ---------- */
  function tick() {
    hookOpen();
    ensureHeader();
    ensureCont();
    ensureCompact();
    ensureStreak();
    ensureLv();
    document.documentElement.classList.add('hkdc-on');
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { closeSheet(); closeLv(); }
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', tick);
  } else {
    tick();
  }
  setInterval(function () { try { tick(); } catch (e) {} }, 700);

  if (window.MutationObserver) {
    try {
      var pend = null;
      new MutationObserver(function () {
        if (pend) { return; }
        pend = setTimeout(function () { pend = null; try { tick(); } catch (e) {} }, 120);
      }).observe(document.body, { childList: true, subtree: true });
    } catch (e) {}
  }
})();
