/* ==========================================================================
   hk-reader-art.js — a picture per sentence in the reader.

   Layout (settled 31 Dec): english/art/stories/<storyKey>/
     <storyKey>-c<chapter>-s<sentence>.svg
     <storyKey>-c<chapter>-s<sentence>.png        (full)
     <storyKey>-c<chapter>-s<sentence>_web.png    (optimised, 3-8 KB)  <- use this
     manifest.json                                 (presence = this story has art)

   Behaviour:
   - One probe per story: HEAD art/stories/<key>/manifest.json. 404 or error -> do nothing,
     the reader keeps the single ART map illustration it already draws in #rArt.
   - When the manifest exists, every sentence gets its own frame above it, inside a
     16:9 box that reserves space before the image loads (no layout jump), lazy-loaded.
   - Image source is the _web.png; on error it falls back to the full .png; if that
     fails too the frame is removed rather than leaving an empty box.
   - Re-runs when the reader repaints (chapter change) via a MutationObserver on #rText.

   ES5, no dependencies, no network beyond the art folder.
   ========================================================================== */
(function () {
  'use strict';
  if (window.HKReaderArt) { return; }

  var BASE = 'art/stories/';
  var hasArt = {};      /* storyKey -> true | false */
  var probing = {};     /* storyKey -> true while the HEAD is in flight */
  var maps = {};        /* storyKey -> {map:{ch:si -> file}} | null (no map.json) */
  var mapReq = {};      /* storyKey -> true while map.json is loading */
  var observed = null;

  function storyKey() {
    try {
      var st = window.LES && window.LES.story;
      if (st && st.id) { return String(st.id); }
    } catch (e) {}
    return null;
  }
  function chapterNo() {
    try {
      if (window.R && typeof window.R.ch === 'number') { return window.R.ch + 1; }
    } catch (e) {}
    var el = document.querySelector('#s-read .chap, #rChapNo');
    var m = el && /(\d+)/.exec(el.textContent || '');
    return m ? parseInt(m[1], 10) : 1;
  }
  function frameUrl(key, ch, si, web) {
    return BASE + key + '/' + key + '-c' + ch + '-s' + si + (web ? '_web.png' : '.png');
  }

  function probe(key, done) {
    if (hasArt.hasOwnProperty(key)) { done(hasArt[key]); return; }
    if (probing[key]) { return; }
    probing[key] = true;
    var url = BASE + key + '/manifest.json';
    var fin = function (ok) {
      probing[key] = false;
      hasArt[key] = ok;
      done(ok);
    };
    try {
      if (window.fetch) {
        fetch(url, { method: 'HEAD', cache: 'force-cache' })
          .then(function (r) { fin(!!r && r.ok); })
          .catch(function () { fin(false); });
      } else {
        var x = new XMLHttpRequest();
        x.open('HEAD', url, true);
        x.onload = function () { fin(x.status >= 200 && x.status < 400); };
        x.onerror = function () { fin(false); };
        x.send();
      }
    } catch (e) { fin(false); }
  }

  function mapFile(key, ch, si) {
    var m = maps[key];
    if (m && m.map) { return m.map[ch + ':' + si] || null; }
    return undefined;            /* undefined = no map.json, use the index convention */
  }

  function loadMap(key, done) {
    if (maps.hasOwnProperty(key)) { done(maps[key]); return; }
    if (mapReq[key]) { return; }
    mapReq[key] = true;
    var fin = function (m) { mapReq[key] = false; maps[key] = m || null; done(maps[key]); };
    try {
      if (window.fetch) {
        fetch(BASE + key + '/map.json', { cache: 'force-cache' })
          .then(function (r) { return (r && r.ok) ? r.json() : null; })
          .then(fin)
          .catch(function () { fin(null); });
      } else { fin(null); }
    } catch (e) { fin(null); }
  }

  function makeFrame(key, ch, si) {
    var mapped = mapFile(key, ch, si);
    if (mapped === null) { return null; }   /* خريطة صريحة بتقول مفيش صورة للسطر ده */
    var box = document.createElement('div');
    box.className = 'hkra-frame';
    box.setAttribute('data-hkra', key + ':' + ch + ':' + si);
    var img = document.createElement('img');
    img.className = 'hkra-img';
    img.setAttribute('loading', 'lazy');
    img.setAttribute('decoding', 'async');
    img.alt = '';
    img.src = mapped ? (BASE + key + '/' + mapped) : frameUrl(key, ch, si, true);
    img.onerror = function () {
      var alt = mapped ? (/[_-]web\.png$/i.test(mapped) ? BASE + key + '/' + mapped.replace(/[_-]web\.png$/i, '.png') : null)
                       : frameUrl(key, ch, si, false);
      if (!img.getAttribute('data-fallback') && alt && alt !== img.src) {
        img.setAttribute('data-fallback', '1');
        img.src = alt;
      } else if (box.parentNode) {
        box.parentNode.removeChild(box);
      }
    };
    box.appendChild(img);
    return box;
  }

  function decorate() {
    var key = storyKey();
    if (!key) { return; }
    var text = document.getElementById('rText');
    if (!text) { return; }
    if (!text.querySelector('.sent')) { return; }
    probe(key, function (ok) {
      if (!ok) { return; }
      loadMap(key, function () { paint(key, text); });
    });
  }

  function paint(key, text) {
    {
      var ch = chapterNo();
      var sents = text.querySelectorAll('.sent');
      for (var i = 0; i < sents.length; i++) {
        var s = sents[i];
        var si = s.getAttribute('data-s');
        si = (si == null) ? (i + 1) : (parseInt(si, 10) + 1);
        var tag = key + ':' + ch + ':' + si;
        if (s.previousSibling && s.previousSibling.getAttribute && s.previousSibling.getAttribute('data-hkra') === tag) { continue; }
        if (s.parentNode && s.parentNode.querySelector('[data-hkra="' + tag + '"]')) { continue; }
        var fr = makeFrame(key, ch, si);
        if (fr) { s.parentNode.insertBefore(fr, s); }
      }
    }
  }

  function css() {
    if (document.getElementById('hkraCSS')) { return; }
    var st = document.createElement('style');
    st.id = 'hkraCSS';
    st.textContent = [
      '.hkra-frame{position:relative;width:100%;aspect-ratio:16/9;margin:10px 0 6px;border-radius:14px;overflow:hidden;background:rgba(127,127,127,.10)}',
      '.hkra-img{display:block;width:100%;height:100%;object-fit:cover}'
    ].join('\n');
    (document.head || document.documentElement).appendChild(st);
  }

  /* The reader repaints #rText (and can replace the node) on every chapter paint,
     so a one-off observer is not enough: poll, and decorate() is idempotent. */
  var timer = null;
  function watch() {
    if (timer) { return; }
    timer = window.setInterval(function () {
      var scr = document.getElementById('s-read');
      if (scr && scr.className.indexOf('on') < 0) { return; }   /* reader not visible */
      decorate();
    }, 800);
  }

  function boot() {
    css();
    watch();
    decorate();
  }

  window.HKReaderArt = { v: 2, decorate: decorate, reset: function () { hasArt = {}; } };
  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', boot); }
  else { boot(); }
})();
