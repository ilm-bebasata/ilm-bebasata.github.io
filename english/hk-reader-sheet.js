/* ============================================================================
   حكايات · شيت إعدادات القراءة · hk-reader-sheet.js
   المشكلة: صف أزرار القارئ كان بياخد 279px من 813 (34% من الشاشة) والنص 267px.
   الحل: في الشاشة يفضل «اسمع القصة» + «اقرا بصوت عالي» + زرار «إعدادات القراءة»，
   وباقي الأزرار (سرعة · الترجمة · كلمات القصة · كلمة بكلمة · اسمع الأول · الصوت)
   بتتنقل جوه شيت — نفس العناصر نفسها، فالسلوك بتاعها ما بيتغيرش.
   ========================================================================== */
(function () {
  'use strict';
  if (window.__hkReaderSheet) { return; }
  window.__hkReaderSheet = 1;
  var ID = 'hkROpts';

  function css() {
    if (document.getElementById('hkROptsCSS')) { return; }
    var s = document.createElement('style');
    s.id = 'hkROptsCSS';
    s.textContent = [
      '#hkROpts{position:fixed;inset:0;z-index:2147482000;display:none;direction:rtl}',
      '#hkROpts.on{display:block}',
      '#hkROpts .bg{position:absolute;inset:0;background:var(--line-2)}',
      '#hkROpts .box{position:absolute;left:0;right:0;bottom:0;max-width:540px;margin:0 auto;background:var(--bg);border:1px solid var(--line);border-radius:18px 18px 0 0;padding:14px 14px calc(18px + env(safe-area-inset-bottom,0px));box-shadow:0 -12px 40px var(--line-2);max-height:72vh;overflow-y:auto}',
      '#hkROpts h4{margin:0 0 10px;font:800 15px/1.4 Cairo,system-ui,sans-serif;color:var(--brand);display:flex;justify-content:space-between;align-items:center}',
      '#hkROpts h4 button{background:none;border:0;color:var(--ink-2);font:800 15px/1 inherit;cursor:pointer}',
      '#hkROpts .grid{display:grid;grid-template-columns:1fr 1fr;gap:8px}',
      '#hkROpts .grid>*{width:100%;min-height:44px;border-radius:12px;border:1px solid var(--line);background:var(--surface-2);color:var(--brand);font:700 13px/1.3 inherit;display:flex;align-items:center;justify-content:center;padding:8px 10px;box-sizing:border-box}',
      '#hkROpts .grid>select{grid-column:1/-1}',
      'body #s-read .controls .ctl,#s-read .controls .morebtn{display:none!important}',
      'body #s-read .controls #hkOptsBtn{flex:0 0 auto;height:44px;min-height:44px;border-radius:14px;border:1px solid var(--line);background:var(--surface-2);color:var(--brand);font:800 13px/1 inherit;padding:0 12px;cursor:pointer}'
    ].join('\n');
    (document.head || document.documentElement).appendChild(s);
  }

  function sheet() {
    var w = document.getElementById(ID);
    if (w) { return w; }
    w = document.createElement('div');
    w.id = ID;
    w.innerHTML = '<div class="bg"></div><div class="box"><h4><span>إعدادات القراءة</span>' +
      '<button type="button" class="x" aria-label="اقفل">✕</button></h4><div class="grid"></div></div>';
    document.body.appendChild(w);
    w.querySelector('.bg').addEventListener('click', function () { w.classList.remove('on'); });
    w.querySelector('.x').addEventListener('click', function () { w.classList.remove('on'); });
    return w;
  }

  function move() {
    var c = document.querySelector('#s-read .controls');
    if (!c) { return; }
    css();
    var w = sheet(), grid = w.querySelector('.grid');
    var movers = [];
    ['rSpeed', 'rAr', 'rWords', 'rW2W', 'rListen'].forEach(function (id) {
      var e = document.getElementById(id);
      if (e) { movers.push(e); }
    });
    var sel = c.querySelector('select');
    if (sel) { movers.push(sel); }
    movers.forEach(function (e) {
      if (e.parentNode !== grid) { grid.appendChild(e); }
    });
    /* زرار «More» القديم اللي كان بيفتح صفوف جوّه الشريط: بيتشال */
    var old = c.querySelector('.morebtn');
    if (old) { old.parentNode.removeChild(old); }
    if (!document.getElementById('hkOptsBtn')) {
      var b = document.createElement('button');
      b.type = 'button';
      b.id = 'hkOptsBtn';
      b.textContent = '⋯ إعدادات';
      b.addEventListener('click', function () { w.classList.add('on'); });
      var row = document.getElementById('hkPlayRow');
      (row || c).appendChild(b);
    }
  }

  setInterval(move, 700);
  document.addEventListener('DOMContentLoaded', function () { setTimeout(move, 300); });
})();
