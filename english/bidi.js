/*!
 * bidi.js — bidirectional text isolation for Arabic (RTL) UI
 * حكايات / علم ببساطة — standalone module, ES5, no dependencies.
 *
 * What it does
 *   Arabic text that quotes English words, examples or digits gets reordered by the
 *   Unicode bidi algorithm (and by LTR containers), so "he / she / it" or "1%" lands
 *   in the wrong place. This module walks text nodes inside Arabic containers, wraps
 *   every run of Latin letters / digits / attached punctuation in an isolating
 *   element (<bdi dir="ltr">), and repairs Arabic blocks that the app's CSS forces
 *   to LTR. Text content is never changed, only wrapped.
 *
 * Guarantees
 *   - Idempotent: a wrapped run is marked and never wrapped again.
 *   - Never touches script / style / code / pre / textarea / input / svg / canvas.
 *   - Never changes text: textContent of every node is preserved character for character.
 *   - Does nothing at all in the English UI (hk_lang_v1 = "en").
 *   - Re-applies after any re-render (MutationObserver, batched on animation frame).
 */
(function (global, doc) {
  'use strict';

  if (!doc || global.__hkBidi) { return; }
  global.__hkBidi = true;

  /* ------------------------------------------------------------------ config */

  var LANG_KEY = 'hk_lang_v1';
  var CLS = 'hkb';               // wrapper for an isolated Latin run
  var CLS_LONG = 'hkb-long';     // long run: gets its own line box
  var CLS_RTL = 'hkb-rtl';       // Arabic block that the app renders with LTR base
  var CLS_TAL = 'hkb-tal';       // ...and whose text-align has to follow it
  var LONG_CHARS = 22;           // a run at least this long ...
  var LONG_WORDS = 2;            // ... or with this many words gets its own line box

  var SKIP_TAGS = {
    SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, CODE: 1, PRE: 1, KBD: 1, SAMP: 1,
    TEXTAREA: 1, INPUT: 1, SELECT: 1, OPTION: 1,
    SVG: 1, MATH: 1, CANVAS: 1, IFRAME: 1, TEMPLATE: 1, OBJECT: 1, VIDEO: 1, AUDIO: 1
  };

  /* Arabic: letters, marks, presentation forms, Arabic-Indic digits */
  var AR_ANY = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/;
  var AR_LETTER = /[\u0621-\u064A\u066E-\u06D3\u06FA-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/;
  var LATIN = /[A-Za-z0-9\u00C0-\u024F\u1E00-\u1EFF\uFF10-\uFF19]/;

  /* punctuation that sticks to a Latin run on its left / right side */
  var LEAD_PUNCT = '([{"\'\u00AB\u201C\u2018\u2039';
  var TRAIL_PUNCT = ')]}"\'\u00BB\u201D\u2019\u203A.,!?:;%\u2026\u00B7/\\-=+*&|~^$#@';

  /* ------------------------------------------------------------------ style */

  var CSS =
    'bdi.' + CLS + '{unicode-bidi:isolate;direction:ltr;}' +
    'bdi.' + CLS_LONG + '{display:inline-block;max-width:100%;vertical-align:baseline;overflow-wrap:anywhere;' +
      'unicode-bidi:isolate;direction:ltr;text-align:left;}' +
    '.' + CLS_RTL + '{direction:rtl !important;}' +
    '.' + CLS_TAL + '{text-align:right !important;}';

  function injectStyle() {
    if (doc.getElementById('hk-bidi-style')) { return; }
    var st = doc.createElement('style');
    st.id = 'hk-bidi-style';
    st.appendChild(doc.createTextNode(CSS));
    (doc.head || doc.documentElement).appendChild(st);
  }

  /* ------------------------------------------------------------------ mode */

  function englishMode() {
    try {
      if (global.localStorage && localStorage.getItem(LANG_KEY) === 'en') { return true; }
    } catch (e) {}
    var html = doc.documentElement;
    if (html && (html.getAttribute('lang') === 'en' || html.getAttribute('dir') === 'ltr')) { return true; }
    return false;
  }

  /* ------------------------------------------------------------------ helpers */

  function isArabic(ch) { return AR_ANY.test(ch); }
  function isLatin(ch) { return LATIN.test(ch); }

  function firstStrong(s) {
    for (var i = 0; i < s.length; i++) {
      var c = s.charAt(i);
      if (AR_LETTER.test(c)) { return 'rtl'; }
      if (/[A-Za-z\u00C0-\u024F\u1E00-\u1EFF]/.test(c)) { return 'ltr'; }
    }
    return null;
  }

  function tagOf(el) {
    return el && el.nodeName ? el.nodeName.toUpperCase() : '';
  }

  function insideSkipped(el) {
    for (var n = el; n && n.nodeType === 1; n = n.parentNode) {
      if (SKIP_TAGS[tagOf(n)]) { return true; }
      if (n.hasAttribute && n.hasAttribute('data-hkb-skip')) { return true; }
    }
    return false;
  }

  function isOurWrapper(el) {
    return !!(el && el.nodeType === 1 && el.tagName === 'BDI' && el.getAttribute('data-hkb'));
  }

  /* The app already ships a crude inline fixer that wraps some Latin runs in a bare
     <bdi dir="ltr">. Adopt those instead of nesting a second wrapper inside them,
     and give them the block treatment when they are long. */
  function adoptExisting(root) {
    var list = root.querySelectorAll ? root.querySelectorAll('bdi[dir="ltr"]') : [];
    for (var i = 0; i < list.length; i++) {
      var b = list[i];
      if (isOurWrapper(b)) { continue; }
      var t = b.textContent || '';
      var words = t.replace(/^\s+|\s+$/g, '').split(/\s+/).length;
      b.className = (b.className ? b.className + ' ' : '') + CLS +
        ((t.length >= LONG_CHARS || words >= LONG_WORDS) ? ' ' + CLS_LONG : '');
      b.setAttribute('data-hkb', '1');
    }
  }

  /* ------------------------------------------------------------------ run finder */

  /* Returns [{start, end}] — maximal runs of Latin letters / digits with the
     neutral characters that belong to them, inside a mixed Arabic string. */
  function findRuns(s) {
    var runs = [], len = s.length, i = 0;
    while (i < len) {
      if (!isLatin(s.charAt(i))) { i++; continue; }
      var start = i, lastLatin = i, j = i;
      while (j < len) {
        var c = s.charAt(j);
        if (isLatin(c)) { lastLatin = j; j++; }
        else if (isArabic(c)) { break; }
        else { j++; }                       /* neutral: tentatively part of the run */
      }
      var end = lastLatin + 1;
      while (start > 0 && LEAD_PUNCT.indexOf(s.charAt(start - 1)) >= 0) { start--; }
      while (end < len && TRAIL_PUNCT.indexOf(s.charAt(end)) >= 0) { end++; }
      runs.push({ start: start, end: end });
      i = end > i ? end : i + 1;
    }
    return runs;
  }

  function wrapTextNode(node) {
    var s = node.nodeValue;
    if (!s || !AR_ANY.test(s)) { return false; }        /* English-only nodes: leave alone */
    var runs = findRuns(s);
    if (!runs.length) { return false; }

    var frag = doc.createDocumentFragment();
    var pos = 0, k, r, piece, bdi, words;

    for (k = 0; k < runs.length; k++) {
      r = runs[k];
      if (r.start > pos) {
        frag.appendChild(doc.createTextNode(s.slice(pos, r.start)));
      }
      piece = s.slice(r.start, r.end);
      words = piece.replace(/^\s+|\s+$/g, '').split(/\s+/).length;
      bdi = doc.createElement('bdi');
      /* a run of two or more words is made atomic: if it does not fit on the rest
         of the line it moves to the next one whole, instead of being split and
         having its tail land on the wrong side of the line. */
      bdi.className = (piece.length >= LONG_CHARS || words >= LONG_WORDS) ? CLS + ' ' + CLS_LONG : CLS;
      bdi.setAttribute('dir', 'ltr');
      bdi.setAttribute('data-hkb', '1');
      bdi.appendChild(doc.createTextNode(piece));
      frag.appendChild(bdi);
      pos = r.end;
    }
    if (pos < s.length) { frag.appendChild(doc.createTextNode(s.slice(pos))); }

    node.parentNode.replaceChild(frag, node);
    return true;
  }

  /* ------------------------------------------------------------------ base direction */

  /* Arabic text sitting in a container the app styles direction:ltr reads with the
     wrong paragraph direction (a leading Arabic word lands on the wrong end).
     Mark such a block so it gets an RTL base again. */
  function repairBase(el) {
    if (!el || el.nodeType !== 1) { return; }
    var t = tagOf(el);
    if (t === 'BODY' || t === 'HTML' || t === 'BDI') { return; }
    if (SKIP_TAGS[t] || el.hasAttribute('data-hkb-skip')) { return; }
    if (el.getAttribute('dir') === 'rtl') { return; }

    var hasArabicText = false;
    for (var n = el.firstChild; n; n = n.nextSibling) {
      if (n.nodeType === 3 && AR_ANY.test(n.nodeValue)) { hasArabicText = true; break; }
    }
    if (!hasArabicText) { return; }

    var cs = global.getComputedStyle ? global.getComputedStyle(el) : null;
    if (!cs || cs.direction !== 'ltr') { return; }
    if (cs.display === 'inline') { return; }
    if (firstStrong(el.textContent) !== 'rtl') { return; }

    el.className = (el.className ? el.className + ' ' : '') + CLS_RTL;
    if (cs.textAlign === 'left' || cs.textAlign === 'start') {
      el.className += ' ' + CLS_TAL;
    }
  }

  /* ------------------------------------------------------------------ walker */

  function processTextNode(node) {
    if (!node || node.nodeType !== 3) { return; }
    var parent = node.parentNode;
    if (!parent || parent.nodeType !== 1) { return; }
    if (isOurWrapper(parent)) { return; }
    if (insideSkipped(parent)) { return; }
    if (!AR_ANY.test(node.nodeValue)) { return; }
    wrapTextNode(node);
  }

  function processElement(el) {
    if (!el || el.nodeType !== 1) { return; }
    var t = tagOf(el);
    if (SKIP_TAGS[t] || isOurWrapper(el)) { return; }
    repairBase(el);

    var child = el.firstChild;
    while (child) {
      var next = child.nextSibling;            /* wrapping replaces nodes */
      if (child.nodeType === 3) {
        processTextNode(child);
      } else if (child.nodeType === 1) {
        if (!isOurWrapper(child) && !SKIP_TAGS[tagOf(child)]) {
          processElement(child);
        }
      }
      child = next;
    }
  }

  /* ------------------------------------------------------------------ observer */

  var queue = [], scheduled = false;

  function flush() {
    scheduled = false;
    var list = queue;
    queue = [];
    for (var i = 0; i < list.length; i++) {
      var n = list[i];
      if (!n || !n.parentNode && n.nodeType === 1) { continue; }
      if (n.nodeType === 1) { processElement(n); }
      else if (n.nodeType === 3) { processTextNode(n); }
    }
  }

  function enqueue(n) {
    queue.push(n);
    if (scheduled) { return; }
    scheduled = true;
    if (global.requestAnimationFrame) { global.requestAnimationFrame(flush); }
    else { global.setTimeout(flush, 16); }
  }

  function unwrap(el) {
    var kids = el.childNodes, i, n, changed = false;
    for (i = kids.length - 1; i >= 0; i--) {
      n = kids[i];
      if (isOurWrapper(n)) {
        el.replaceChild(doc.createTextNode(n.textContent), n);
        changed = true;
      }
    }
    if (changed && el.normalize) { el.normalize(); }
  }

  /* English mode: put every wrapped run back the way the app wrote it. */
  function unwrapAll() {
    var list = doc.querySelectorAll('bdi[data-hkb]'), i, b, parents = [];
    for (i = 0; i < list.length; i++) {
      b = list[i];
      if (b.parentNode) {
        if (parents.indexOf(b.parentNode) < 0) { parents.push(b.parentNode); }
        b.parentNode.replaceChild(doc.createTextNode(b.textContent), b);
      }
    }
    for (i = 0; i < parents.length; i++) {
      if (parents[i].normalize) { parents[i].normalize(); }
    }
    var fixed = doc.querySelectorAll('.' + CLS_RTL + ', .' + CLS_TAL);
    for (i = 0; i < fixed.length; i++) {
      fixed[i].className = String(fixed[i].className)
        .replace(new RegExp('\\s*' + CLS_RTL + '|\\s*' + CLS_TAL, 'g'), '');
    }
  }

  function onMutations(muts) {
    for (var i = 0; i < muts.length; i++) {
      var m = muts[i];
      if (m.type === 'characterData') {
        var p = m.target.parentNode;
        if (p && p.nodeType === 1 && !insideSkipped(p)) { unwrap(p); enqueue(p); }
        continue;
      }
      for (var j = 0; j < m.addedNodes.length; j++) {
        var n = m.addedNodes[j];
        if (n.nodeType === 1) {
          if (!isOurWrapper(n)) { enqueue(n); }
        } else if (n.nodeType === 3) {
          enqueue(n);
        }
      }
    }
  }

  /* ------------------------------------------------------------------ boot */

  var observer = null, modeObserver = null, active = false;

  function start() {
    if (englishMode()) { return; }
    injectStyle();
    adoptExisting(doc.body);
    processElement(doc.body);
    active = true;
    if (global.MutationObserver && !observer) {
      observer = new global.MutationObserver(onMutations);
      observer.observe(doc.body, { childList: true, subtree: true, characterData: true });
    }
    watchMode();
  }

  function stop() {
    if (observer) { observer.disconnect(); observer = null; }
    active = false;
  }

  /* The app switches language live (body.hk-en, html[lang]) without a reload. */
  function watchMode() {
    if (!global.MutationObserver || modeObserver) { return; }
    modeObserver = new global.MutationObserver(function () {
      if (englishMode()) {
        if (active) { stop(); unwrapAll(); }
      } else if (!active) {
        start();
      }
    });
    modeObserver.observe(doc.documentElement, { attributes: true, attributeFilter: ['lang', 'dir'] });
    if (doc.body) {
      modeObserver.observe(doc.body, { attributes: true, attributeFilter: ['class'] });
    }
  }

  if (doc.readyState === 'loading') {
    doc.addEventListener('DOMContentLoaded', start, false);
  } else {
    start();
  }

  /* Public hooks — used by tests and by the app when the language is switched. */
  global.hkBidi = {
    refresh: function () {
      if (englishMode()) {
        if (active) { stop(); unwrapAll(); }
        return;
      }
      if (!doc.getElementById('hk-bidi-style')) { start(); return; }
      adoptExisting(doc.body);
      processElement(doc.body);
      if (!active) { start(); }
    },
    stop: stop,
    start: start,
    version: '1.0.0'
  };

})(window, document);
