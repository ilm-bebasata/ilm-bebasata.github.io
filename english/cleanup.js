/* =====================================================================
   حكايات · cleanup.js · v1.0.0
   ملف واحد مستقل — ES5 · من غير مكتبات · من غير شبكة · من غير أصول خارجية
   ---------------------------------------------------------------------
   بيعمل تلات حاجات بس. كل واحدة ليها فلاج في FLAGS تحت،
   تقدر ترجّع أي واحدة منهم بتعديل واحد (true → false):

   1) HIDE_EXTRA_BADGES   الشارات: ٣ بس ظاهرين
                          (أول قصة · أول ٥٠ كلمة · أول ٧ أيام ستريك)
                          وباقي شبكة الشارات مخفية. الستريك وهدف اليوم زي ما هما.
      BADGE_COUNT_VISIBLE عدّاد «الشارات X من Y» بيعد الـ٣ الظاهرين بس
                          (لو قفلت HIDE_EXTRA_BADGES بيتقفل لوحده).

   2) HIDE_STORY_DOWNLOAD بيخفي صف «حمّل القصة» من كارت كل قصة،
                          وبيسيب شريط «حمّل المستوى» زي ما هو.

   3) ARABIC_TWO_MODES    وضعين عربي بس: سطر العربي تحت كل جملة (ظاهر دايمًا زي
                          دلوقتي) و«كلمة بكلمة». زرار «عرض مزدوج» بيتخفي،
                          والضغط على الجملة بيسمّع بس — من غير ما يخفي أو
                          يوري سطر العربي.

   4) الشات وتسجيل الدخول: الملف ده مش بيلمسهم خالص — مفيش فلاج ليهم.

   التركيب: سطر واحد قبل reading.js:
     <script src="cleanup.js"></script>
   ===================================================================== */
(function () {
  "use strict";

  /* ------------------------------------------------------------------
     الفلاجات — كل واحدة بتتحكم في بند واحد
     ------------------------------------------------------------------ */
  var FLAGS = {
    HIDE_EXTRA_BADGES: true,    /* 1) شارات: ٣ بس */
    BADGE_COUNT_VISIBLE: true,  /* 1ب) عدّاد الشارات يعد الظاهر بس */
    HIDE_STORY_DOWNLOAD: true,  /* 2) شيل «حمّل القصة» من الكروت */
    ARABIC_TWO_MODES: true      /* 3) وضعين عربي + الضغط يسمّع بس */
  };

  /* عدد الشارات اللي بنسيبها ظاهرة (لازم يطابق قايمة nth-child تحت) */
  var KEEP_BADGES = 3;

  var CSS_ID = "hkCleanupCSS";
  var LS_BI = "hk_bi_v1";       /* مفتاح الوضع المزدوج بتاع reading.js */

  /* ---------------- ستايل الملف (مفيش ألوان — إخفاء وظبط بس) ---------------- */
  var css = "";

  if (FLAGS.HIDE_EXTRA_BADGES) {
    /* ترتيب الشارات في التطبيق ثابت:
       1 أول قصة · 2 ٣ أيام · 3 ٧ أيام · 4 ٥٠ كلمة · 5 ١٠٠ كلمة
       6 مستوى كامل · 7 ١٠ كويزات · 8 ١٠ فصول · 9 ساعة قراءة · 10 B1 كامل
       فبنسيب 1 و 3 و 4 ونخفي الباقي. */
    css +=
      ".hkd-badges{grid-template-columns:repeat(" + KEEP_BADGES + ",minmax(0,1fr))!important}" +
      ".hkd-badges>.hkd-badge{display:none!important}" +
      ".hkd-badges>.hkd-badge:nth-child(1)," +
      ".hkd-badges>.hkd-badge:nth-child(3)," +
      ".hkd-badges>.hkd-badge:nth-child(4){display:block!important}";
  }

  if (FLAGS.HIDE_STORY_DOWNLOAD) {
    /* .hkx-dl = صف التحميل جوه كارت القصة · .hkx-bar = شريط المستوى (بنسيبه) */
    css += ".hkx-dl{display:none!important}";
    css += ".srcchip{display:none!important}";
  }

  if (FLAGS.ARABIC_TWO_MODES) {
    /* الشريط اللي فيه «عرض مزدوج» والتلميح بتاعه */
    css += "#hkrBar{display:none!important}";
    css += "#hkrBi{display:none!important}";
    /* سطر العربي تحت كل جملة يفضل ظاهر مهما كان الضغط على الجملة */
    css += "#rText .sent .ar{display:block!important}";
  }

  function injectCSS() {
    if (!css) return;
    var head = document.head || document.documentElement;
    if (!head) return;
    var old = document.getElementById(CSS_ID);
    if (old && old.parentNode) old.parentNode.removeChild(old);
    var st = document.createElement("style");
    st.id = CSS_ID;
    st.type = "text/css";
    if (st.styleSheet) { st.styleSheet.cssText = css; } /* IE قديم */
    else { st.appendChild(document.createTextNode(css)); }
    head.appendChild(st);
  }

  /* ---------------- أدوات صغيرة ---------------- */
  function hasClass(el, c) {
    return !!el && (" " + el.className + " ").indexOf(" " + c + " ") > -1;
  }
  function stripClass(el, c) {
    if (!el || !el.className) return;
    var out = (" " + el.className + " ").replace(" " + c + " ", " ");
    el.className = out.replace(/^\s+|\s+$/g, "").replace(/\s+/g, " ");
  }

  /* ---------------- 3) إطفاء الوضع المزدوج المحفوظ ---------------- */
  /* لو حد كان فاتح «عرض مزدوج» قبل كده، الزرار بقى مخفي ومفيش طريقة يقفله،
     فبنرجّع المفتاح لـ 0 مرة واحدة وبنشيل الكلاس من الصفحة. */
  function killBilingual() {
    try {
      if (window.localStorage && localStorage.getItem(LS_BI) === "1") {
        localStorage.setItem(LS_BI, "0");
      }
    } catch (e) {}
    stripClass(document.body, "hkr-bi");
    var txt = document.getElementById("rText");
    if (txt) stripClass(txt, "hkr-bi");
  }

  /* ---------------- 1ب) عدّاد الشارات ---------------- */
  function fixBadgeCount() {
    if (!FLAGS.HIDE_EXTRA_BADGES || !FLAGS.BADGE_COUNT_VISIBLE) return;
    var sheet = document.getElementById("hkdSheet");
    if (!sheet || !hasClass(sheet, "on")) return;
    var sec = document.getElementById("hkdBadgeSec");
    if (!sec) return;
    var span = sec.querySelector(".hkd-sec > h3 > span");
    if (!span) return;
    var tiles = sec.querySelectorAll(".hkd-badges > .hkd-badge");
    var on = 0, i;
    for (i = 0; i < tiles.length; i++) {
      if (hasClass(tiles[i], "on")) on++;
    }
    var txt = on + " من " + KEEP_BADGES;
    if (span.textContent !== txt) span.textContent = txt;
  }

  var mo = null, moTarget = null;
  function attachCount() {
    if (!FLAGS.HIDE_EXTRA_BADGES || !FLAGS.BADGE_COUNT_VISIBLE) return;
    var sec = document.getElementById("hkdBadgeSec");
    if (!sec || sec === moTarget) return;
    if (mo) { try { mo.disconnect(); } catch (e) {} mo = null; }
    moTarget = sec;
    if (window.MutationObserver) {
      mo = new MutationObserver(function () { fixBadgeCount(); });
      mo.observe(sec, { childList: true, subtree: true });
    }
    fixBadgeCount();
  }

  /* ---------------- التشغيل ---------------- */
  function start() {
    injectCSS();
    if (FLAGS.ARABIC_TWO_MODES) killBilingual();
    if (FLAGS.HIDE_EXTRA_BADGES && FLAGS.BADGE_COUNT_VISIBLE) {
      /* الشيت بيتعمل أول مرة بس لما المستخدم يفتح «تقدمي» */
      setInterval(attachCount, 1200);
    }
  }

  start();
  /* لو الملف اتحمّل بدري، بنعيد مرة واحدة بعد ما الصفحة تجهز */
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      injectCSS();
      if (FLAGS.ARABIC_TWO_MODES) killBilingual();
    });
  }

  /* واجهة صغيرة للتشخيص والاختبار */
  window.HKCLEANUP = {
    flags: FLAGS,
    css: function () { return css; },
    apply: start,
    fixBadgeCount: fixBadgeCount
  };
})();


/* v54/v69: normalize every story so reader + lesson intro never throw */
(function(){ try{
  var list=(typeof STORIES!=='undefined')?STORIES:[];
  list.forEach(function(s){
    try{
      if(!s) return;
      var k=s.key;
      if(k&&typeof k==='object'&&Object.prototype.toString.call(k)!=='[object Array]'){
        var arr=[]; for(var w in k){ if(Object.prototype.hasOwnProperty.call(k,w)) arr.push({w:w,ar:k[w]}); }
        s.key=arr;
      }
      if(!s.key||Object.prototype.toString.call(s.key)!=='[object Array]') s.key=[];
      if(!s.gloss||typeof s.gloss!=='object'){
        var g={};
        s.key.forEach(function(x){ if(x&&x.w) g[x.w]=x.ar||''; });
        s.gloss=g;
      }
      if(!s.lesson||typeof s.lesson!=='object') s.lesson={};
      if(!Array.isArray(s.lesson.ex)) s.lesson.ex=[];
      if(!Array.isArray(s.lesson.quiz)) s.lesson.quiz=[];
      if(!s.lesson.synonyms||Array.isArray(s.lesson.synonyms)) s.lesson.synonyms={};
      if(!Array.isArray(s.lesson.grammar)) s.lesson.grammar=[];
    }catch(e){}
  });
}catch(e){} })();


/* v61: reader layout — controls in flow, banner out of the way, 3 main buttons + More */
(function(){
  try{
    var css=document.createElement('style');
    css.textContent=[
      '.controls{position:static!important;bottom:auto!important;margin-top:14px!important;flex-wrap:wrap!important;}',
      '.controls .hk-extra{display:none!important;}',
      '.controls.more-open .hk-extra{display:inline-flex!important;}',
      '.controls .morebtn{display:inline-flex!important;}',
      '.hklb-entry{position:static!important;margin:10px 0!important;}',
      '#reader{padding-bottom:24px!important;}'
    ].join('\n');
    document.head.appendChild(css);
    function fix(){
      document.querySelectorAll('.controls').forEach(function(c){
        if(!c.dataset.hkFix){
          c.dataset.hkFix='1';
          var b=document.createElement('button');
          b.className='ctl morebtn';
          b.type='button';
          b.textContent='More ⋯';
          b.addEventListener('click',function(){ c.classList.toggle('more-open'); });
          c.appendChild(b);
        }
        c.querySelectorAll('.ctl').forEach(function(x){ if(!x.classList.contains('morebtn')) x.classList.remove('hk-extra'); });
        c.querySelectorAll('button').forEach(function(x){
          if(x.classList.contains('morebtn')) return;
          var tx=(x.textContent||'').trim();
          if(/^(Story words|Word by word|Listen first)$/.test(tx)) x.classList.add('hk-extra');
        });
      });
      document.querySelectorAll('.hklb-entry').forEach(function(el){
        var p=el.parentElement, guard=0;
        while(p && guard++<4){
          var pos=getComputedStyle(p).position;
          if(pos==='fixed'||pos==='absolute'||pos==='sticky'){ p.style.position='static'; p.style.bottom='auto'; }
          p=p.parentElement;
        }
      });
    }
    document.addEventListener('DOMContentLoaded',fix);
    setTimeout(fix,1200);
    setInterval(fix,2500);
  }catch(e){}
})();


/* v64: dedupe STORIES (keep newest) by id (batch packs can push the same id twice) */
(function(){ try{
  if(typeof STORIES==='undefined'||!STORIES.length) return;
  var last={};
  STORIES.forEach(function(s,i){ if(s&&s.id) last[s.id]=i; });
  var out=STORIES.filter(function(s,i){ return !s||!s.id||last[s.id]===i; });
  if(out.length!==STORIES.length){ STORIES.length=0; out.forEach(function(s){ STORIES.push(s); }); }
}catch(e){} })();


/* v69: سطر المصدر/الترخيص جوه هيدر شاشة الدرس وشاشة القراءة (مش على الكارت) */
(function(){ try{
  var css=document.createElement('style');
  css.textContent='#hkSrc,#hkSrcIntro{font-size:12px;line-height:1.6;margin:8px 2px 2px;opacity:.75;text-align:start}#hkSrc b,#hkSrcIntro b{font-weight:600;opacity:.95}';
  document.head.appendChild(css);

  function nameOf(st){
    if(!st||!st.source) return '';
    var src=st.source;
    if(typeof src==='string') return src;
    return src.name||'';
  }
  function srcOf(st){
    if(!st) return '';
    var n=nameOf(st);
    if(n && /hekayat/i.test(n)) return 'تأليف حكايات';
    if(n) return /ملك/.test(n)?n:(n+' — ملك عام');
    if(st.isBook) return 'تأليف حكايات';
    var id=String(st.id||'');
    if(/^voa-/.test(id)) return 'VOA Learning English — ملك عام';
    if(/^cl-/.test(id)) return 'Project Gutenberg — ملك عام';
    return 'تأليف حكايات';
  }
  function isOn(id){
    var el=document.getElementById(id);
    return !!(el&&el.className&&(' '+el.className+' ').indexOf(' on ')>-1);
  }
  function paint(host,st){
    if(!host) return;
    /* سطر المصدر لكل هيدر لوحده: قبل كده كان عنصر واحد بيتنقل بين شاشة المقدمة
       والقارئ، فالقارئ كان بيبقى من غير السطر لحد أول رسم = قفزة 81→109 */
    var id=(' '+(host.className||'')+' ').indexOf(' rhead ')>-1?'hkSrc':'hkSrcIntro';
    var el=host.querySelector('#'+id);
    if(!el){ el=document.createElement('div'); el.id=id; host.appendChild(el); }
    var t=srcOf(st);
    var want=t?('المصدر: '+t):'';
    if(el.getAttribute('data-src')===want) return;
    el.setAttribute('data-src',want);
    el.innerHTML='';
    if(want){
      el.appendChild(document.createTextNode('المصدر: '));
      var b=document.createElement('b');
      b.textContent=t;
      el.appendChild(b);
    }
  }
  function fix(){
    var st=(window.R&&window.R.story)||null;
    var les=(window.LES&&window.LES.story)||null;
    if(isOn('s-read')){
      var read=document.getElementById('s-read');
      paint(read.querySelector('.rhead'),st||les);
    } else if(isOn('s-intro')){
      var intro=document.getElementById('s-intro');
      paint(intro.querySelector('.top'),les||st);
    }
  }
  document.addEventListener('DOMContentLoaded',fix);
  setInterval(fix,900);
}catch(e){} })();


/* v71: intro density + book chapter words + touch targets + path brand */
(function(){ try{
  var css=document.createElement('style');
  css.textContent=[
    '.hkWords{display:grid;grid-template-columns:1fr;gap:10px;margin:8px 0 4px}',
    /* عمودين بس من 480px وطالع: على 390px الكارت 174px وخانة الكلمة 100px،
       والكلمة بخط 21px مش بتدخل فيها غير مقطوعة. */
    '@media(min-width:480px){.hkWords{grid-template-columns:1fr 1fr}}',
    '.hkWords.hkCap>.vrow:nth-child(n+13){display:none!important}',
    '.hkWords.hkOpen>.vrow{display:flex!important}',
    /* كلمات طويلة كانت بتتقطع نصين في الكارت على 390px */
    '.hkWords>.vrow{min-width:0;overflow:hidden}',
    /* ممنوع كسر الكلمة نصين (somewh/ere): اللف عند المسافات بس، والملاءمة بتصغّر الخط لو الكلمة أوسع من الخانة */
    '.hkWords .vrow .en{overflow-wrap:normal!important;word-break:normal!important;hyphens:none!important;max-width:100%;font-weight:600!important;line-height:1.25!important}',
    '.hkWords .vrow .ar{overflow-wrap:anywhere;max-width:100%}',
    '.hkMore{width:100%;min-height:44px;margin:10px 0;border-radius:14px;border:1px dashed rgba(255,255,255,.25);background:transparent;color:inherit;font:inherit;font-size:14px}',
    '#s-intro .chapnav{position:sticky;bottom:0;z-index:20;padding:10px 0 calc(10px + env(safe-area-inset-bottom))!important;background:linear-gradient(to top,#0b1620 60%,rgba(11,22,32,.86))}',
    '#hkBrand{display:flex;align-items:center;gap:8px;margin-right:auto;font-weight:700;font-size:15px;white-space:nowrap}',
    '#hkBrand img{width:26px;height:26px;border-radius:8px}',
    'button.close,.close{min-width:44px!important;min-height:44px!important}'
  ].join('\n');
  document.head.appendChild(css);

  function keyFromGloss(b,ch){
    var g=b.gloss||{}, out=[], text='';
    (ch.sentences||[]).forEach(function(s){ text+=' '+(s.en||''); });
    text=text.toLowerCase();
    Object.keys(g).forEach(function(w){
      if(out.length>=14) return;
      if(!g[w]) return;
      var clean=String(w).replace(/[^A-Za-z' -]/g,'');
      if(!clean) return;
      var re=new RegExp('(^|[^A-Za-z])'+clean.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'([^A-Za-z]|$)','i');
      if(re.test(text)) out.push({w:w,ar:g[w]});
    });
    return out;
  }

  function fillChapterKeys(){
    (window.STORIES||[]).forEach(function(b){
      if(!b||!b.isBook||!b.chapters) return;
      b.chapters.forEach(function(ch){
        if(!ch.key||!ch.key.length) ch.key=keyFromGloss(b,ch);
      });
    });
  }

  function card(w,ar){
    var row=document.createElement('div');
    row.className='card rowcard vrow';
    var box=document.createElement('div');
    box.style.cssText='flex:1;min-width:0';
    var en=document.createElement('div'); en.className='en'; en.textContent=w;
    var arEl=document.createElement('div'); arEl.className='ar'; arEl.textContent=ar||'';
    box.appendChild(en); box.appendChild(arEl);
    var spk=document.createElement('button');
    spk.className='spk'; spk.type='button'; spk.textContent='🔊';
    spk.addEventListener('click',function(){ try{ speak(w,'en-US',0.8); }catch(e){} });
    row.appendChild(box); row.appendChild(spk);
    return row;
  }

  function wordsFor(st){
    if(st&&st.isBook&&st.chapters&&st.chapters.length){
      var pos=(window.S&&S.pos&&S.pos[st.id])||0;
      var ch=st.chapters[Math.min(pos,st.chapters.length-1)];
      if(ch&&ch.key&&ch.key.length) return {list:ch.key,chapter:true};
    }
    return {list:(st&&st.key)||[],chapter:false};
  }

  function reworkIntro(){
    var body=document.getElementById('introBody');
    var st=(window.LES&&window.LES.story)||null;
    if(!body||!st) return;
    var w=wordsFor(st);
    if(!w.list.length) return;
    var cur=body.querySelector('.hkWords');
    if(cur && cur.getAttribute('data-for')===String(st.id)+'|'+w.list.length && cur.childElementCount===w.list.length) return;
    [].forEach.call(body.querySelectorAll('.vrow'),function(r){ r.parentNode.removeChild(r); });
    var old=body.querySelector('.hkWords'); if(old) old.parentNode.removeChild(old);
    var grid=document.createElement('div'); grid.className='hkWords'+(w.list.length>16?' hkCap':''); grid.setAttribute('data-for',String(st.id)+'|'+w.list.length);
    w.list.forEach(function(k){
      var c=card(k.w,k.ar);
      var en=c.querySelector('.en');
      var L=String(k.w||'').length;
      if(en){ if(L>11) en.style.fontSize='12px'; else if(L>7) en.style.fontSize='13px'; else if(L>5) en.style.fontSize='15px'; en.style.letterSpacing='-.2px'; }
      grid.appendChild(c);
    });
    var anchor=body.querySelector('.sec-title');
    if(anchor&&anchor.nextSibling) body.insertBefore(grid,anchor.nextSibling);
    else body.insertBefore(grid,body.firstChild);
    if(w.list.length>16){
      var more=document.createElement('button');
      more.type='button'; more.className='hkMore';
      more.textContent='شوف الباقي ('+(w.list.length-12)+' كلمة)';
      more.addEventListener('click',function(){ grid.classList.add('hkOpen'); more.parentNode.removeChild(more); });
      if(grid.nextSibling) body.insertBefore(more,grid.nextSibling);
      else body.appendChild(more);
    }
  }

  function brand(){
    var ptop=document.querySelector('#s-path .ptop');
    var have=document.getElementById('hkBrand');
    if(have){
      var sp0=have.querySelector('span');
      if(sp0 && sp0.textContent!=='حكايات') sp0.textContent='حكايات';
      return;
    }
    if(!ptop) return;
    var b=document.createElement('div'); b.id='hkBrand'; b.className='hk-keep';
    var img=document.createElement('img'); img.src='hk-icon-32.png'; img.alt=''; img.className='hk-keep';
    var sp=document.createElement('span'); sp.className='hk-keep'; sp.setAttribute('dir','rtl'); sp.textContent='حكايات';
    b.appendChild(img); b.appendChild(sp);
    ptop.insertBefore(b,ptop.firstChild);
    return;
  }

  function bumpTouch(){
    var zones=[];
    var on=document.querySelector('.screen.on');
    if(on) zones.push(on);
    [].forEach.call(document.querySelectorAll('.sheet,#hkdSheet,#sheet'),function(z){ zones.push(z); });
    zones.forEach(function(sc){
      if(!sc) return;
      [].forEach.call(sc.querySelectorAll('button,input,select,textarea,.del,.spk'),function(b){
        var r=b.getBoundingClientRect();
        if(!r.width||!r.height) return;
        if(r.width<44) b.style.minWidth='44px';
        if(r.height<44) b.style.minHeight='44px';
      });
    });
  }

  function langToggle(){
    [].forEach.call(document.querySelectorAll('button'),function(b){
      var t=(b.textContent||'').trim();
      if(t==='EN'||t==='AR'||t==='En'||t==='Ar'||t==='ع'){
        var r=b.getBoundingClientRect();
        if(r.width&&r.width<44) b.style.minWidth='44px';
        if(r.height&&r.height<44) b.style.minHeight='44px';
      }
    });
  }

  function tick(){ try{ fillChapterKeys(); reworkIntro(); brand(); bumpTouch(); langToggle(); }catch(e){} }
  document.addEventListener('DOMContentLoaded',tick);
  setInterval(tick,900);
}catch(e){} })();


/* v77: overflow fixes, FAB placement, touch targets everywhere, source wording */
(function(){ try{
  var css=document.createElement('style');
  css.textContent=[
    '.ptop{flex-wrap:wrap!important;gap:6px!important;max-width:100%!important;padding:10px 10px 4px!important}',
    '.ptop>*{min-width:0!important;flex:0 1 auto!important}',
    '#introBody .hkkl-btn,#introBody button{min-height:44px!important;min-width:44px!important}',
    '.hkWords .vrow{min-width:0!important}',
    '.hkWords .vrow>div{min-width:0!important}',
    '.hkWords .en{overflow-wrap:normal;word-break:normal;line-height:1.35!important}',
    '.hkWords .vrow{padding:8px 10px!important}',
    '.hkWords .spk{min-width:40px!important;min-height:40px!important;width:40px!important;height:40px!important}',
    '.hkWords .ar{overflow-wrap:anywhere}',
    '#hksIn button,.hkg-ov button,.hkl-pop button,#hkmRoot button{min-height:44px!important}',
    'html.hk-nofab .hkg-fab{display:none!important}',
    '.hkg-fab{width:56px!important;height:56px!important;min-width:56px!important;padding:0!important;border-radius:50%!important;left:auto!important;right:14px!important;bottom:76px!important;font-size:0!important;line-height:0!important;display:flex!important;align-items:center!important;justify-content:center!important;box-shadow:0 6px 18px rgba(0,0,0,.35)!important}',
    '.hkg-fab>*{display:none!important}',
    '.hkg-fab::after{content:"📚";font-size:24px!important;line-height:1!important}',
    '#hksIn .hks-x,.hkg-ov .hkg-x,.hkl-pop .hkl-x,#hkmRoot .hkm-x{min-width:44px!important;min-height:44px!important}'
  ].join('\n');
  document.head.appendChild(css);

  function on(id){
    var el=document.getElementById(id);
    return !!(el&&el.className&&(' '+el.className+' ').indexOf(' on ')>-1);
  }

  function bumpAll(){
    var nodes=document.querySelectorAll('button,a,input,select,textarea,.del,.spk,.hkx-act,.pchip');
    for(var i=0;i<nodes.length;i++){
      var b=nodes[i], r=b.getBoundingClientRect();
      if(!r.width||!r.height) continue;
      if(r.width<44) b.style.setProperty('min-width','44px','important');
      if(r.height<44) b.style.setProperty('min-height','44px','important');
    }
    var fab=document.querySelector('.hkg-fab');
    if(on('s-read')||on('s-intro')||on('s-ex')||on('s-quiz')) document.documentElement.classList.add('hk-nofab'); else document.documentElement.classList.remove('hk-nofab');
    var pop=document.querySelector('.hkl-pop');
    if(pop&&!on('s-read')&&pop.style.display!=='none') pop.style.display='none';
  }

  var t=null;
  function soon(){ if(t) return; t=setTimeout(function(){ t=null; try{ bumpAll(); }catch(e){} },120); }
  document.addEventListener('DOMContentLoaded',soon);
  if(window.MutationObserver){
    try{ new MutationObserver(soon).observe(document.body,{childList:true,subtree:true}); }catch(e){}
  }
  setInterval(soon,700);
  soon();
}catch(e){} })();


/* v87: 360px header density, intro bottom padding, azkar chip bidi */
(function(){ try{
  var css=document.createElement('style');
  css.textContent=[
    '#introBody{padding-bottom:100px!important}',
    '@media (max-width:430px){',
    ' .ptop{gap:5px!important;padding:8px 8px 4px!important;flex-wrap:nowrap!important}',
    ' #hkBrand{font-size:13px!important;gap:5px!important}',
    ' #hkBrand img{width:22px!important;height:22px!important}',
    ' .ptop .pchip{padding:4px 7px!important;font-size:12px!important;gap:3px!important}',
    ' .ptop .pchip b{font-size:12px!important}',
    '}'
  ].join('\n');
  document.head.appendChild(css);
  function fixAzkar(){
    var az=document.getElementById('hkazHome');
    if(az){
      az.style.direction='rtl';
      var sp=az.querySelector('span:last-child');
      if(sp&&sp.textContent!=='أذكار') sp.textContent='أذكار';
    }
  }
  document.addEventListener('DOMContentLoaded',fixAzkar);
  setInterval(fixAzkar,900);
}catch(e){} })();


/* v89: grammar bidi isolation, header label shortening, azkar pill on words screen */
(function(){ try{
  var css=document.createElement('style');
  css.textContent=[
    '.gb bdi,.gt bdi{unicode-bidi:isolate}',
    '.gb bdi.hk-nw{white-space:nowrap}',
    '.gram .gb,.gram .gt{font-size:15px!important;line-height:1.65!important}',
    '.hkg-line{display:block}.hkg-line.hkg-en{display:block;direction:ltr;text-align:left;unicode-bidi:isolate;margin:4px 0}.hkg-line.hkg-ar{margin:4px 0}.hkg-en{display:inline;margin:0;padding:0;background:none;border:0;border-radius:0;direction:ltr;unicode-bidi:isolate}',
    '.hkg-en-block{margin-top:9px;padding:8px 10px;background:rgba(0,0,0,.28);border-left:3px solid #3dd6c4;border-radius:9px;direction:ltr;text-align:left}',
    '.hkg-en .hkg-line{font-size:15px;line-height:1.5;color:#e9f2f5}',
    '.hkg-en .hkg-line+.hkg-line{margin-top:5px}',
    '@media (max-width:430px){ .ptop .pchip{white-space:nowrap!important} }',
    'html.hk-nowords #hkazHome{display:none!important}'
  ].join('\n');
  document.head.appendChild(css);

  function fixText(el){
    if(el.querySelector('.hkg-en')) return;
    var t=el.textContent||'';
    if(!/[A-Za-z]/.test(t)) return;
    function esc(x){ return x.replace(/&/g,'&amp;').replace(/</g,'&lt;'); }
    var s=t.replace(/"([^"]*)"/g,'\u00ab$1\u00bb');
    var en=[];
    var ar=s.replace(/\u00ab([^\u00bb]*)\u00bb/g,function(m,q){ en.push(q); return '\u0000'; });
    ar=ar.replace(/\u0000\s*/g,'').replace(/\s{2,}/g,' ').replace(/\s+([\u060c.:\u061b])/g,'$1').trim();
    ar=ar.replace(/[\s\u060c,]*\u0648\s*$/,'').replace(/\s{2,}/g,' ').trim();
    ar=ar.replace(/[:\uff1a]\s*$/,'.').replace(/[\u060c,]\s*$/,'.');
    /* بعد ما المقتبس الإنجليزي بيتشال، بيفضل «:.» أو «: .» في آخر الجزء العربي */
    ar=ar.replace(/\s*[:\uff1a]\s*\./g,'.').replace(/\s+([.,!?])/g,'$1').replace(/\s{2,}/g,' ').trim();
    var out='';
    if(ar){
      var parts=ar.split(/([\(\[]?[A-Za-z][A-Za-z0-9 ,.'\u2019\-!?;:\/()\[\]]*)/),i,p;
      for(i=0;i<parts.length;i++){
        p=parts[i];
        if(!p) continue;
        if(/^[\(\[]?[A-Za-z]/.test(p)){
          /* مقطع لاتيني قصير (٣ كلمات أو أقل وحتى ٢٤ حرف) مينفعش يتقطع على سطرين
             وسط جملة عربية — «every morning» كانت بتتقسم بعد every. الأطول بيتلف عادي. */
          var q=p.replace(/^\s+|\s+$/g,'');
          var wc=q.split(/\s+/).length;
          var nw=(wc<=3&&q.length<=24)?' class="hk-nw"':'';
          out+='<bdi dir="ltr"'+nw+'>'+esc(p)+'</bdi>';
        }
        else out+=esc(p);
      }
    }
    if(en.length){
      var lines=[],k;
      for(k=0;k<en.length;k++) lines.push('<div class="hkg-line">'+esc(en[k])+'</div>');
      out+='<div class="hkg-en hkg-en-block">'+lines.join('')+'</div>';
    }
    el.innerHTML=out;
  }

  function fixAll(){
    var gs=document.querySelectorAll('.gram .gb,.gram .gt');
    for(var i=0;i<gs.length;i++){ try{ fixText(gs[i]); }catch(e){} }
    if(window.NodeFilter){
      var ptops=document.querySelectorAll('.ptop,.hkm-chip');
      for(var pi=0;pi<ptops.length;pi++){
        var tw=document.createTreeWalker(ptops[pi],NodeFilter.SHOW_TEXT,null,false),tn;
        while((tn=tw.nextNode())){
          if(tn.nodeValue&&tn.nodeValue.indexOf('Mistake book')>-1) tn.nodeValue=tn.nodeValue.replace('Mistake book','Mistakes');
        }
      }
    }
    var ql=document.querySelector('.quietlinks');
    if(ql&&!ql.querySelector('.hk-priv')){
      var pa=document.createElement('a');
      pa.className='ql-about hk-priv';
      pa.href='https://ilm-bebasata.github.io/privacy/';
      pa.target='_blank'; pa.rel='noopener';
      pa.textContent='\u0627\u0644\u062e\u0635\u0648\u0635\u064a\u0629';
      ql.appendChild(pa);
    }
    var mine=document.getElementById('s-mine');
    var onMine=mine&&(' '+mine.className+' ').indexOf(' on ')>-1;
    if(onMine) document.documentElement.classList.add('hk-nowords');
    else document.documentElement.classList.remove('hk-nowords');
  }
  document.addEventListener('DOMContentLoaded',fixAll);
  setInterval(fixAll,900);
}catch(e){} })();

/* ===== v97: زر «الترجمة» في القارئ =====
   1) CSS: #rText .sent .ar كان فيه display:block بمحدد (id) أقوى من .showar،
      فالعربي كان ظاهر دايمًا وزر «الترجمة» مبيعملش أي حاجة.
   2) السلوك: العربي ظاهر افتراضيًا في A1/A2/B1 (المبتدئ محتاج يفهم)،
      ومخفي في B2+ . الزرار يخفي/يظهر في الاتجاهين، والاختيار بيتحفظ لكل مستوى. */
;(function(){try{
  var KEY='hk-ar-pref';
  var DEFAULT_ON={'A1':1,'A2':1,'B1':1};
  if(!document.getElementById('hk-fix-tr')){
    var st=document.createElement('style'); st.id='hk-fix-tr';
    st.textContent='#rText .sent .ar{display:none!important}#rText.showar .sent .ar{display:block!important}';
    (document.head||document.documentElement).appendChild(st);
  }
  function lvl(){
    var R=window.R, s=R&&R.story;
    return s?String(s.level||'').toUpperCase():'';
  }
  function prefs(){
    try{ return JSON.parse(localStorage.getItem(KEY)||'{}')||{}; }catch(e){ return {}; }
  }
  function want(l){
    var p=prefs();
    if(Object.prototype.hasOwnProperty.call(p,l)) return !!p[l];
    return !!DEFAULT_ON[l];
  }
  function apply(){
    var R=window.R;
    if(!R||!R.story) return;
    var t=document.getElementById('rText'), b=document.getElementById('rAr');
    if(!t||!b) return;
    var w=want(lvl());
    R.showAr=w;
    t.classList.toggle('showar',w);
    b.classList.toggle('on',w);
  }
  var lastId='';
  setInterval(function(){
    try{
      var R=window.R, s=R&&R.story;
      if(!s){ lastId=''; return; }
      if(s.id!==lastId){ lastId=s.id; apply(); }
    }catch(e){}
  },400);
  document.addEventListener('click',function(e){
    var n=e.target;
    while(n&&n!==document){
      if(n.id==='rAr'){
        setTimeout(function(){
          try{
            var R=window.R; if(!R) return;
            var p=prefs(); p[lvl()]=!!R.showAr;
            localStorage.setItem(KEY,JSON.stringify(p));
          }catch(e2){}
        },0);
        return;
      }
      n=n.parentNode;
    }
  },true);
}catch(e){}})();

/* ===== v98: تباين أشرطة التقدم =====
   .hkd-dots i (شُرط هدف اليوم) و.rbar (شريط تقدم القارئ) كانوا #2B3B43/#223C45
   على خلفية #17292F = تباين 1.29:1 (المطلوب 3:1 للعناصر غير النصية).
   بقوا #4E7A88 = 3.19:1 . الشُرط الممتلية (on/some/off) زي ما هي. */
;(function(){try{
  if(document.getElementById('hk-fix-bars')) return;
  var st=document.createElement('style'); st.id='hk-fix-bars';
  st.textContent='.hkd-dots i:not(.on):not(.some):not(.off){background:#4E7A88!important}'+
                 '.rbar{background:#4E7A88!important}';
  (document.head||document.documentElement).appendChild(st);
}catch(e){}})();

/* ===== v99: شريط تقدم القارئ =====
   .rbar بياخد لونه من var(--raised) (#223C45) بقاعدة !important جوه hakayat-ds،
   فقاعدة الستايل العادية مش بتغلبه. بنحطه inline !important — ده بيغلب الكل. */
;(function(){try{
  function paint(){
    try{
      var b=document.querySelector('#s-read .rbar');
      if(b&&b.getAttribute('data-hkb')!=='1'){
        b.style.setProperty('background-color','#4E7A88','important');
        b.setAttribute('data-hkb','1');
      }
    }catch(e){}
  }
  setInterval(paint,1200); paint();
}catch(e){}})();
