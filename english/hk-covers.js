/* ============================================================================
   حكايات · hk-covers.js · v1
   غلاف لكل قصة بدل الرسوم العامة المتكررة.
   كل غلاف: لونين من بالِت واحد، موتيف هندسي واحد، وحروف عنوان القصة.
   كله متولّد من id القصة — ثابت لكل قصة ومختلف من قصة لقصة، ومفيش أي محتوى
   جديد أو صور خارجية (SVG محلي، صفر بايت زيادة على الشبكة).
   ES5 · مستقل · من غير مكتبات ولا شبكة.
   ========================================================================== */
(function () {
  'use strict';
  if (window.HKCOVERS) { return; }

  /* بالِت دافئ وواضح على الخلفية الغامقة — زي ألوان التطبيق */
  var PAL = [
    ['#1F3A5F', '#3C6E9B'], ['#3B2450', '#7A4C9B'], ['#123A32', '#2E7F6B'],
    ['#4A2418', '#A85A32'], ['#1B2B4A', '#44639E'], ['#3A1F33', '#8A4467'],
    ['#243A18', '#5A8A34'], ['#3A2E12', '#9A7A2C'], ['#182B3A', '#3E7C8F'],
    ['#2E1A2A', '#6E3F5E'], ['#1A2A18', '#4A7A46'], ['#2A2233', '#5E5480']
  ];
  var MOTIFS = ['arc', 'circle', 'book', 'leaf', 'wave', 'spark'];

  function hash(s) {
    var h = 5381, i;
    s = String(s || '');
    for (i = 0; i < s.length; i++) { h = ((h * 33) ^ s.charCodeAt(i)) >>> 0; }
    return h;
  }
  function esc(t) {
    return String(t == null ? '' : t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  function initials(title) {
    var words = String(title || '').replace(/[^A-Za-z\u0600-\u06FF\s']/g, ' ').split(/\s+/).filter(function (w) {
      return w && !/^(the|a|an|of|on|in|at|to|and|my|his|her)$/i.test(w);
    });
    var s = '';
    for (var i = 0; i < words.length && s.length < 2; i++) { s += words[i].charAt(0).toUpperCase(); }
    return s || String(title || '?').charAt(0).toUpperCase();
  }
  function motif(kind, c) {
    var stroke = 'rgba(255,255,255,.30)', fill = 'rgba(255,255,255,.12)';
    if (kind === 'arc') { return '<path d="M-8 78 Q34 26 82 70" fill="none" stroke="' + stroke + '" stroke-width="7" stroke-linecap="round"/>'; }
    if (kind === 'circle') { return '<circle cx="74" cy="20" r="22" fill="' + fill + '"/><circle cx="74" cy="20" r="22" fill="none" stroke="' + stroke + '" stroke-width="3"/>'; }
    if (kind === 'book') { return '<path d="M12 64 h26 v-30 h-26 z" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.5"/><path d="M40 64 h26 v-30 h-26 z" fill="none" stroke="' + stroke + '" stroke-width="2.5"/>'; }
    if (kind === 'leaf') { return '<path d="M18 74 Q18 34 58 30 Q56 70 18 74 Z" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.5"/>'; }
    if (kind === 'wave') { return '<path d="M-6 66 Q16 50 34 66 T74 66" fill="none" stroke="' + stroke + '" stroke-width="6" stroke-linecap="round"/>'; }
    return '<path d="M58 8 l4 12 12 4 -12 4 -4 12 -4 -12 -12 -4 12 -4 z" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2"/>';
  }
  function svg(st) {
    var h = hash(st.id || st.title);
    var c = PAL[h % PAL.length];
    var kind = MOTIFS[(h >> 3) % MOTIFS.length];
    var txt = initials(st.title);
    var size = txt.length > 1 ? 34 : 42;
    var gid = 'g' + (h % 99999);
    return '<svg viewBox="0 0 88 88" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
      '<defs><linearGradient id="' + gid + '" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0" stop-color="' + c[0] + '"/><stop offset="1" stop-color="' + c[1] + '"/></linearGradient></defs>' +
      '<rect width="88" height="88" fill="url(#' + gid + ')"/>' +
      motif(kind, c) +
      '<rect x="0" y="0" width="6" height="88" fill="rgba(0,0,0,.22)"/>' +
      '<text x="48" y="' + (size > 40 ? 58 : 56) + '" text-anchor="middle" font-family="Nunito,Cairo,system-ui,sans-serif" ' +
      'font-size="' + size + '" font-weight="900" fill="#F4FAFF" opacity=".95">' + esc(txt) + '</text>' +
      '</svg>';
  }

  function storyOf(id) {
    var list = window.STORIES || [];
    for (var i = 0; i < list.length; i++) { if (list[i] && list[i].id === id) { return list[i]; } }
    return null;
  }
  function paint() {
    var rows = document.querySelectorAll('#s-lib .hl2-row, #s-lib .hl2-cont');
    for (var i = 0; i < rows.length; i++) {
      var row = rows[i];
      var oc = row.getAttribute('onclick') || '';
      /* كارت «كمّل من حيث وقفت»: الـonclick على الزرار جواه مش على الكارت */
      if (oc.indexOf('openStory') < 0) {
        var btn = row.querySelector('[onclick*=openStory]');
        if (btn) { oc = btn.getAttribute('onclick') || ''; }
      }
      var m = /openStory\(\'([^\']+)\'\)/.exec(oc);
      var id = m ? m[1] : '';
      var st = id ? storyOf(id) : null;
      if (!st) { continue; }
      var boxes = row.querySelectorAll('.hl2-cv, .hl2-contcv');
      for (var j = 0; j < boxes.length; j++) {
        var b = boxes[j];
        if (b.getAttribute('data-hkcov') === st.id) { continue; }
        b.setAttribute('data-hkcov', st.id);
        b.innerHTML = svg(st);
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
  window.HKCOVERS = { v: 1, svg: svg, paint: paint, initials: initials };
  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', boot); } else { boot(); }
})();
