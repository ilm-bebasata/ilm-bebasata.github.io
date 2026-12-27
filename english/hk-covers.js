/* ============================================================================
   حكايات · hk-covers.js · v2
   غلاف كتاب لكل قصة في المكتبة، مش بادج بحرفين:
     · رسمة القصة نفسها (ART) خلفية، مقصوصة تملأ الغلاف
     · تدرّج غامق تحت عشان العنوان يبان
     · عنوان القصة مطبوع على الغلاف (3 سطور كحد أقصى)
     · كعب كتاب رفيع على الشمال + ظل، ونسبة 3:4 (أطول من عرضه)
     · قصة من غير رسمة: موتيف بسيط من موضوعها (مش حروف)
   ES5 · مستقل · من غير مكتبات ولا شبكة.
   ========================================================================== */
(function () {
  'use strict';
  if (window.HKCOVERS && window.HKCOVERS.v >= 2) { return; }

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
    return '<svg viewBox="0 0 128 168" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
      '<defs><linearGradient id="' + gid + '" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0" stop-color="' + c[0] + '"/><stop offset="1" stop-color="' + c[1] + '"/></linearGradient></defs>' +
      '<rect width="128" height="168" fill="url(#' + gid + ')"/>' + motif(kind) + '</svg>';
  }

  /* رسمة القصة: بنخليها تملأ الغلاف (slice) بدل ما تتقصّر جواه */
  function artSvg(st, c) {
    var art = (window.ART && st.art) ? window.ART[st.art] : '';
    if (!art || typeof art !== 'string' || art.indexOf('<svg') < 0) { return fallback(st, c); }
    if (/preserveAspectRatio/.test(art)) { return art; }
    return art.replace('<svg', '<svg preserveAspectRatio="xMidYMid slice"');
  }

  function cover(st) {
    var h = hash(st.id || st.title);
    var c = PAL[h % PAL.length];
    var title = String(st.title || '');
    return '<div class="hkcv">' +
      '<div class="hkcv-art">' + artSvg(st, c) + '</div>' +
      '<div class="hkcv-grad"></div>' +
      '<div class="hkcv-spine"></div>' +
      '<div class="hkcv-ttl" dir="ltr">' + esc(title) + '</div>' +
      '</div>';
  }

  var CSS = [
    '#s-lib .hl2-row .hl2-cv{flex:0 0 84px!important;width:84px!important;height:112px!important;border-radius:10px;overflow:hidden;position:relative;background:#16323c;box-shadow:0 8px 18px rgba(0,0,0,.38)}',
    '#s-lib .hl2-contcv{position:relative;overflow:hidden}',
    '#s-lib .hkcv{position:absolute;inset:0}',
    '#s-lib .hkcv-art{position:absolute;inset:0}',
    '#s-lib .hkcv-art svg{width:100%;height:100%;display:block}',
    '#s-lib .hkcv-grad{position:absolute;inset:0;background:linear-gradient(180deg,rgba(6,12,18,0) 42%,rgba(6,12,18,.55) 70%,rgba(6,12,18,.93) 100%)}',
    '#s-lib .hkcv-spine{position:absolute;left:0;top:0;bottom:0;width:5px;background:linear-gradient(90deg,rgba(0,0,0,.5),rgba(0,0,0,0))}',
    '#s-lib .hkcv-ttl{position:absolute;left:7px;right:7px;bottom:7px;font:900 11px/1.16 Nunito,Cairo,system-ui,sans-serif;color:#fff;text-align:left;letter-spacing:.1px;text-shadow:0 1px 3px rgba(0,0,0,.75);display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}',
    '#s-lib .hl2-contcv .hkcv-ttl{font-size:13px;-webkit-line-clamp:4;left:10px;right:10px;bottom:10px}'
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
      var boxes = row.querySelectorAll('.hl2-cv, .hl2-contcv');
      for (var j = 0; j < boxes.length; j++) {
        var b = boxes[j];
        if (b.getAttribute('data-hkcov') === 'v2-' + st.id) { continue; }
        b.setAttribute('data-hkcov', 'v2-' + st.id);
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
  window.HKCOVERS = { v: 2, cover: cover, paint: paint };
  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', boot); } else { boot(); }
})();
