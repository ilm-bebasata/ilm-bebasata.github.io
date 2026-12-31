/* ============================================================================
   حكايات · hk-dialogue-view.js · v2
   شاشة المحادثة تبقى محادثة (شكوى محمد، ٢٣ ديسمبر): «الجمل ورا بعضها
   متعرفش مين اللي بيتكلم».
   - كل سطر يبدأ ببادج اسم المتكلم (أو A / B لو مش معروف).
   - المتكلمين بيتبادلوا شكل: واحد يمين بلون، والتاني شمال بلون تاني.
   - سطر فاصل بين كل متكلم والتاني.
   - الترجمة العربية تحت كل سطر، وبادج الاسم بيتكرر معاها.
   - لو النص فيه «Ahmed: …» الاسم بيتشال من الجملة ويتحول لبادج.
   ES5 · ملف مستقل · من غير مكتبات ولا شبكة.
   ========================================================================== */
(function () {
  'use strict';
  if (window.__hkdv >= 2) { return; }
  window.__hkdv = 2;

  var COLORS = ['#2f6f4f', '#2b4f74', '#6b3f6e', '#7a4a20'];
  var NAMES = ['A', 'B', 'C', 'D'];

  function css() {
    if (document.getElementById('hkdvCSS')) { return; }
    var st = document.createElement('style');
    st.id = 'hkdvCSS';
    st.textContent =
      '#rText .sent.hkdv{display:block;margin:10px 0;padding:10px 12px;border-radius:14px;' +
        'max-width:86%;line-height:1.9;border:1px solid rgba(255,255,255,.08)}' +
      '#rText .sent.hkdv-r{margin-right:0;margin-left:auto;background:rgba(43,79,116,.30)}' +
      '#rText .sent.hkdv-l{margin-left:0;margin-right:auto;background:rgba(47,111,79,.28)}' +
      '#rText .hkdv-spk{display:inline-block;font:800 11.5px/1 Cairo,system-ui,sans-serif;color:#0B1A10;' +
        'background:#93D333;border-radius:999px;padding:3px 9px;margin:0 0 6px;vertical-align:middle}' +
      '#rText .sent.hkdv-l .hkdv-spk{background:#7FB2E5}' +
      '#rText .sent.hkdv .ar{display:block;margin-top:6px;opacity:.9;font-size:.95em}' +
      '#rText .sent.hkdv .hkdv-spk-ar{display:block;font:800 10.5px/1 Cairo,system-ui,sans-serif;' +
        'opacity:.75;margin-top:2px}';
    (document.head || document.documentElement).appendChild(st);
  }

  /* اسم المتكلم من بيانات السطر نفسه (sentences[i].sp).
     القارئ بيرسم الجملة الإنجليزية بس، فالنص مفيهوش «اسم:» — القصّ على
     النص كان بيرجع دايمًا فاضي والبادج يبقى A/B بالتبادل حتى لو المتكلم
     واحد في سطرين ورا بعض. */
  function speakerName(story, i) {
    try {
      var ch = (window.R && R.story === story) ? story.chapters[R.ch] : null;
      if (!ch) { ch = story.chapters[0]; }
      var sen = ch && ch.sentences ? ch.sentences[i] : null;
      if (sen && sen.sp) { return String(sen.sp).replace(/\s+/g, ' ').trim(); }
    } catch (e) {}
    return '';
  }

  function speakerOf(sent) {
    /* بنقرا أول نص في السطر — لو فيه «اسم:» نطلّعه */
    var first = sent.firstChild;
    var txt = '';
    var nodes = [], n = sent.firstChild;
    while (n && nodes.length < 4) {
      if (n.nodeType === 3) { txt += n.nodeValue; nodes.push(n); }
      else if (n.classList && n.classList.contains('w')) { txt += n.textContent; nodes.push(n); }
      else { break; }
      if (/[:：]/.test(txt)) { break; }
      n = n.nextSibling;
    }
    var m = /^\s*([A-Za-z][A-Za-z .'\-]{0,20}|[AB])\s*[:：]\s*/.exec(txt);
    if (!m) { return { name: '', cut: 0 }; }
    return { name: m[1].replace(/\s+/g, ' ').trim(), cut: m[0].length };
  }

  function cutChars(sent, count) {
    var left = count, n = sent.firstChild;
    while (n && left > 0) {
      var next = n.nextSibling;
      if (n.nodeType === 3) {
        var v = n.nodeValue;
        if (v.length <= left) { left -= v.length; n.parentNode.removeChild(n); }
        else { n.nodeValue = v.slice(left); left = 0; }
      } else if (n.classList && n.classList.contains('w')) {
        var t = n.textContent;
        if (t.length <= left) { left -= t.length; n.parentNode.removeChild(n); }
        else {
          n.textContent = t.slice(left);
          left = 0;
        }
      } else { break; }
      n = next;
    }
  }

  function paint() {
    var story = (window.R && R.story) ? R.story : null;
    if (!story || story.kind !== 'dialogue') { return; }
    var box = document.getElementById('rText');
    if (!box) { return; }
    var sents = box.querySelectorAll('.sent');
    var order = [], byName = {};
    for (var i = 0; i < sents.length; i++) {
      var s = sents[i];
      if (s.classList.contains('hkdv')) { continue; }
      var idx = parseInt(s.getAttribute('data-s'), 10);
      var name = speakerName(story, isNaN(idx) ? i : idx);
      var sp = speakerOf(s);
      if (sp.cut) { cutChars(s, sp.cut); }
      if (!name) { name = sp.name; }
      if (!name) { name = NAMES[order.length % 2]; }
      if (byName[name] == null) { byName[name] = order.length; order.push(name); }
      var side = byName[name] % 2 === 0 ? 'hkdv-r' : 'hkdv-l';
      s.classList.add('hkdv', side);
      var badge = document.createElement('span');
      badge.className = 'hkdv-spk';
      badge.textContent = name;
      s.insertBefore(badge, s.firstChild);
      var ar = s.querySelector('.ar');
      if (ar) {
        var arBadge = document.createElement('span');
        arBadge.className = 'hkdv-spk-ar';
        arBadge.textContent = name;
        ar.insertBefore(arBadge, ar.firstChild);
      }
    }
  }

  function hook() {
    if (typeof window.renderChapter === 'function' && !window.renderChapter.__hkdv) {
      var orig = window.renderChapter;
      var w = function () {
        var r = orig.apply(this, arguments);
        try { paint(); } catch (e) {}
        return r;
      };
      w.__hkdv = 1;
      window.renderChapter = w;
    }
    try {
      if (window.MutationObserver) {
        var box = document.getElementById('rText');
        if (box) {
          var mo = new MutationObserver(function () { try { paint(); } catch (e) {} });
          mo.observe(box, { childList: true });
        }
      }
    } catch (e) {}
  }

  function boot() { css(); hook(); setInterval(hook, 1500); }
  window.HKDialogueView = { paint: paint, speakerOf: speakerOf, speakerName: speakerName };
  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', boot); }
  else { boot(); }
})();
