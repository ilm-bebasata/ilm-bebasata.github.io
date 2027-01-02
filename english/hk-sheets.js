/* حكايات · hk-sheets.js — فتح الشيتات والطبقات بشكل موحّد
   ------------------------------------------------------------------
   اللي كان بيحصل: شيتات بتتحقن جوه طبقة ثابتة (بودكاست · لعبة المطابقة)
   من غير كلاس الفتح، فبتفضل تحت الشاشة بـtransform:translateY(110%)
   والمستخدم بيضغط ومش شايف حاجة.
   الحل: دالة واحدة HKSheet.open() بتضيف كلاس الفتح + تثبّت المكان،
   ومراقب DOM بيفتح أي شيت جديد جوه طبقة ظاهرة أوتوماتيك. */
(function () {
  "use strict";
  if (window.HKSheet) { return; }

  var CSS = '#hkPodcast .sheet,#hkExPro .sheet,.sheet.hk-open{' +
    'transform:translateY(0)!important;visibility:visible!important;opacity:1!important;' +
    'position:relative!important;bottom:auto!important;left:auto!important;right:auto!important;' +
    'margin:0 auto!important;z-index:auto!important;max-height:94vh;overflow-y:auto}';
  try {
    var st = document.createElement('style');
    st.id = 'hk-sheets-css';
    st.textContent = CSS;
    document.head.appendChild(st);
  } catch (e) {}

  function visibleOverlay(node) {
    var p = node && node.parentNode;
    while (p && p.nodeType === 1) {
      try {
        var cs = getComputedStyle(p);
        if (cs.position === 'fixed' && cs.display !== 'none' && cs.visibility !== 'hidden') {
          var r = p.getBoundingClientRect();
          if (r.width > 100 && r.height > 100) { return p; }
        }
      } catch (e) {}
      p = p.parentNode;
    }
    return null;
  }

  function open(el) {
    if (!el) { return null; }
    try {
      el.classList.add('on');
      el.classList.add('hk-open');
      el.setAttribute('data-hk-sheet-open', '1');
      el.style.transform = 'translateY(0)';
      el.style.visibility = 'visible';
      el.style.zIndex = '1500';
      /* احتياط: لو لسه برّه الشاشة نقرّبه */
      var r = el.getBoundingClientRect();
      if (r.top > (window.innerHeight || 800) - 40 || r.bottom < 40) {
        try { el.scrollIntoView({ block: 'end', behavior: 'smooth' }); } catch (e2) { try { el.scrollIntoView(false); } catch (e3) {} }
      }
      return el;
    } catch (e) { return null; }
  }

  function close(el) {
    if (!el) { return; }
    try {
      el.classList.remove('hk-open');
      el.removeAttribute('data-hk-sheet-open');
      el.style.transform = '';
      el.style.zIndex = '';
    } catch (e) {}
  }

  /* أي شيت جديد جوه طبقة ظاهرة = المفروض يبان. نفتحه بعد تِك. */
  function scan(node) {
    if (!node || node.nodeType !== 1) { return; }
    var sheets = [];
    try {
      if (node.classList && node.classList.contains('sheet')) { sheets.push(node); }
      if (node.querySelectorAll) { sheets = sheets.concat(Array.prototype.slice.call(node.querySelectorAll('.sheet'))); }
    } catch (e) { return; }
    for (var i = 0; i < sheets.length; i++) {
      (function (sh) {
        if (sh.getAttribute('data-hk-sheet-open')) { return; }
        setTimeout(function () {
          if (!sh.isConnected) { return; }
          if (sh.classList.contains('on')) { return; }
          var ov = visibleOverlay(sh);
          if (ov) { open(sh); }
        }, 30);
      })(sheets[i]);
    }
  }

  try {
    var mo = new MutationObserver(function (muts) {
      for (var i = 0; i < muts.length; i++) {
        var added = muts[i].addedNodes || [];
        for (var j = 0; j < added.length; j++) { scan(added[j]); }
      }
    });
    if (document.body) { mo.observe(document.body, { childList: true, subtree: true }); }
    else { document.addEventListener('DOMContentLoaded', function () { mo.observe(document.body, { childList: true, subtree: true }); }); }
  } catch (e) {}

  /* تقرير للاختبار: كل الشيتات الموجودة وهل ظاهرة على الشاشة */
  function audit() {
    var out = [];
    var all = document.querySelectorAll('.sheet, [role="dialog"]');
    for (var i = 0; i < all.length; i++) {
      var el = all[i];
      var r = el.getBoundingClientRect();
      var cs = getComputedStyle(el);
      out.push({
        id: el.id || '', cls: String(el.className || '').slice(0, 60),
        onScreen: r.top < (window.innerHeight || 800) && r.bottom > 0 && r.width > 40 && r.height > 20,
        top: Math.round(r.top), h: Math.round(r.height),
        transform: cs.transform, visibility: cs.visibility
      });
    }
    return out;
  }

  window.HKSheet = { open: open, close: close, audit: audit };
})();
