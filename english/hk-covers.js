/* ============================================================================
   حكايات · hk-covers.js · v5
   صورة مصغّرة لكل قصة في المكتبة:
     · رسمة القصة نفسها (ART) — بتظهر كاملة جوه الإطار (meet) مش مقصوصة
     · خلفية متدرّجة من بالِت القصة تملا الفراغ حوالين الرسمة
     · مفيش أي عنوان مطبوع فوق الصورة: العنوان مكتوب في صف الكارت جنبها
       (شكوى محمد 1 يناير: الاسم كان مطبوع فوق الصورة ومقطوع على 3 سطور)
     · كعب كتاب رفيع على الشمال + ظل، ونسبة 3:4 (أطول من عرضه)
     · قصة من غير رسمة: موتيف بسيط من موضوعها (مش حروف)
   ES5 · مستقل · من غير مكتبات ولا شبكة.
   ========================================================================== */
(function () {
  'use strict';
  if (window.HKCOVERS && window.HKCOVERS.v >= 5) { return; }

  var PAL = [
    ['#1F3A5F', '#3C6E9B'], ['#3B2450', '#7A4C9B'], ['#123A32', '#2E7F6B'],
    ['#4A2418', '#A85A32'], ['#1B2B4A', '#44639E'], ['#3A1F33', '#8A4467'],
    ['#243A18', '#5A8A34'], ['#3A2E12', '#9A7A2C'], ['#182B3A', '#3E7C8F'],
    ['#2E1A2A', '#6E3F5E'], ['#1A2A18', '#4A7A46'], ['#2A2233', '#5E5480']
  ];

  function hash(s) {
    var h = 5381, i; s = String(s || '');
    for (i = 0; i < s.length; i++) { h = ((h * 33) ^ s.charCodeAt(i)) >>> 0; }
    return h;
  }
  function esc(t) {
    return String(t == null ? '' : t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  /* موتيف من موضوع القصة لما مفيش رسمة — شكل واحد كبير، مش حروف */
  function motif(kind, c) {
    var stroke = 'rgba(255,255,255,.34)', fill = 'rgba(255,255,255,.14)';
    if (kind === 'home') { return '<path d="M20 70 L60 34 L100 70" fill="none" stroke="' + stroke + '" stroke-width="7" stroke-linecap="round"/><rect x="36" y="66" width="48" height="34" fill="' + fill + '" stroke="' + stroke + '" stroke-width="4"/>'; }
    if (kind === 'road') { return '<path d="M30 130 L60 40 L90 130" fill="none" stroke="' + stroke + '" stroke-width="9" stroke-linecap="round"/><path d="M60 60 v14 M60 88 v14" stroke="rgba(255,255,255,.5)" stroke-width="6" stroke-linecap="round"/>'; }
    if (kind === 'cup') { return '<path d="M34 56 h44 v26 a22 22 0 0 1 -44 0 z" fill="' + fill + '" stroke="' + stroke + '" stroke-width="4"/><path d="M78 62 h10 a10 10 0 0 1 0 20 h-10" fill="none" stroke="' + stroke + '" stroke-width="4"/>'; }
    if (kind === 'book') { return '<path d="M24 46 h36 v54 h-36 z" fill="' + fill + '" stroke="' + stroke + '" stroke-width="4"/><path d="M62 46 h36 v54 h-36 z" fill="none" stroke="' + stroke + '" stroke-width="4"/>'; }
    if (kind === 'leaf') { return '<path d="M32 116 Q32 50 96 44 Q92 110 32 116 Z" fill="' + fill + '" stroke="' + stroke + '" stroke-width="4"/>'; }
    return '<circle cx="64" cy="66" r="30" fill="' + fill + '" stroke="' + stroke + '" stroke-width="4"/>';
  }
  var MOTIF_OF = { classroom: 'book', office: 'book', library: 'book', bookshop: 'book', cake: 'cup', cafe: 'cup', coffee: 'cup', bus: 'road', metro: 'road', taxi: 'road', street: 'road', house: 'home', balcony: 'home', home: 'home', window: 'home', park: 'leaf', farm: 'leaf', garden: 'leaf', rooster: 'leaf', cat: 'leaf' };

  function fallback(st, c) {
    var h = hash(st.id || st.title);
    var kind = MOTIF_OF[st.art] || ['home', 'road', 'cup', 'book', 'leaf', 'circle'][h % 6];
    var gid = 'f' + (h % 99999);
    return '<svg viewBox="0 0 128 168" preserveAspectRatio="xMidYMid meet" aria-hidden="true">' +
      '<defs><linearGradient id="' + gid + '" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0" stop-color="' + c[0] + '"/><stop offset="1" stop-color="' + c[1] + '"/></linearGradient></defs>' +
      '<rect width="128" height="168" fill="url(#' + gid + ')"/>' + motif(kind) + '</svg>';
  }

  /* رسمة القصة: بنخليها تملأ الغلاف (slice) بدل ما تتقصّر جواه */
  function artSvg(st, c) {
    /* Phase 3: نفس مشهد الغلاف الدافئ في المكتبة (CHAPTER_ART) بدل الخريطة القديمة */
    try {
      if (typeof window.CHAPTER_ART === 'function') {
        var scene = window.CHAPTER_ART(st, 0, (st.chapters && st.chapters[0] && st.chapters[0].title) || '');
        if (scene && scene.indexOf('<svg') >= 0) return scene;
      }
    } catch (e) {}
    var art = (window.ART && st.art) ? window.ART[st.art] : '';
    if (!art || typeof art !== 'string' || art.indexOf('<svg') < 0) { return fallback(st, c); }
    if (/preserveAspectRatio/.test(art)) { return art.replace(/preserveAspectRatio="[^"]*"/, 'preserveAspectRatio="xMidYMid meet"'); }
    return art.replace('<svg', '<svg preserveAspectRatio="xMidYMid meet"');
  }

  function cover(st) {
    var h = hash(st.id || st.title);
    var c = PAL[h % PAL.length];
    var title = String(st.title || '');
    return '<div class="hkcv">' +
      '<div class="hkcv-bg" style="background:linear-gradient(160deg,' + c[0] + ',' + c[1] + ')"></div>' +
      '<div class="hkcv-art">' + artSvg(st, c) + '</div>' +
      '<div class="hkcv-spine"></div>' +
      '</div>';
  }

  var CSS = [
    '#s-lib .hl2-row .hl2-cv{flex:0 0 124px!important;width:124px!important;height:62px!important;border-radius:10px;overflow:hidden;position:relative;background:#16323c;box-shadow:0 6px 14px rgba(0,0,0,.34)}',
    '#s-lib .hl2-contcv{position:relative;overflow:hidden}',
    '#s-lib .hkcv{position:absolute;inset:0}',
    '#s-lib .hkcv-art{position:absolute;inset:0}',
    '#s-lib .hkcv-art svg{width:100%;height:100%;display:block}',
    '#s-lib .hkcv-bg{position:absolute;inset:0}',
    '#s-lib .hkcv-spine{position:absolute;left:0;top:0;bottom:0;width:5px;background:linear-gradient(90deg,rgba(0,0,0,.5),rgba(0,0,0,0))}',
  ].join('\n');

  function styles() {
    if (document.getElementById('hkCovCSS')) { return; }
    var s = document.createElement('style');
    s.id = 'hkCovCSS';
    s.textContent = CSS;
    (document.head || document.documentElement).appendChild(s);
  }

  function storyOf(id) {
    var list = window.STORIES || [];
    for (var i = 0; i < list.length; i++) { if (list[i] && list[i].id === id) { return list[i]; } }
    return null;
  }
  function idOf(row) {
    var oc = row.getAttribute('onclick') || '';
    if (oc.indexOf('openStory') < 0) {
      var b = row.querySelector('[onclick*=openStory]');
      if (b) { oc = b.getAttribute('onclick') || ''; }
    }
    var m = /openStory\('([^']+)'\)/.exec(oc);
    return m ? m[1] : '';
  }
  function paint() {
    styles();
    var rows = document.querySelectorAll('#s-lib .hl2-row, #s-lib .hl2-cont');
    for (var i = 0; i < rows.length; i++) {
      var row = rows[i], id = idOf(row);
      var st = id ? storyOf(id) : null;
      if (!st) { continue; }
      /* Phase 5: متولّدش SVG لصفوف بعيدة عن الشاشة — paint بيتنادى كل 900ms
         فالصف هيترسم لما يقرب. الصف المخفي (display:none) rect بتاعه صفر فيترسم عادي. */
      try {
        var r = row.getBoundingClientRect(), vh = window.innerHeight || 800;
        if (r.height && (r.top > vh + 600 || r.bottom < -600)) { continue; }
      } catch (e) {}
      var boxes = row.querySelectorAll('.hl2-cv, .hl2-contcv');
      for (var j = 0; j < boxes.length; j++) {
        var b = boxes[j];
        if (b.getAttribute('data-hkcov') === 'v5-' + st.id) { continue; }
        b.setAttribute('data-hkcov', 'v5-' + st.id);
        b.innerHTML = cover(st);
      }
    }
  }

  function boot() {
    paint();
    setInterval(paint, 900);
    try {
      var mo = new MutationObserver(function () { paint(); });
      mo.observe(document.documentElement, { childList: true, subtree: true });
    } catch (e) {}
  }
  window.HKCOVERS = { v: 5, cover: cover, paint: paint };
  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', boot); } else { boot(); }
})();
