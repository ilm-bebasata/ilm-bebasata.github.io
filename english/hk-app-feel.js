/* إحساس التطبيق: التنقل يستجيب من أول لمسة (pointerdown) مش بعد ما الإصبع يتشال (click).
   بنشغّل نفس الـclick يدويًا مرة واحدة، وبنمنع الـclick اللي جاي بعده عشان مفيش تنفيذ مزدوج. */
(function(){
  if(window.__hkFeel) return; window.__hkFeel=1;
  function fast(el){
    if(!el || el.__hkFast) return; el.__hkFast=1;
    el.addEventListener('pointerdown', function(e){
      if(e.pointerType==='mouse' && e.button!==0) return;
      el.__hkSkip=1;
      setTimeout(function(){ el.__hkSkip=0; }, 700);
      try{ el.click(); }catch(err){}
    }, {passive:true});
    el.addEventListener('click', function(e){
      /* نمنع الـclick الحقيقي اللي بييجي بعد اللمسة (isTrusted)، مش الـclick اللي إحنا شغّلناه */
      if(el.__hkSkip && e.isTrusted){ el.__hkSkip=0; e.preventDefault(); e.stopPropagation(); }
    }, true);
  }
  function scan(){
    var list=document.querySelectorAll('.bar button,.bar a,.tab,.nav button,[data-go]');
    for(var i=0;i<list.length;i++) fast(list[i]);
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', scan);
  else scan();
  try{ new MutationObserver(scan).observe(document.body,{childList:true,subtree:true}); }catch(e){}
})();

/* ---------- قاعدة المحتوى: أي كلمة في «كلمات الدرس» لازم ليها معنى عربي ----------
   الكلمة اللي معناها مش متسجل (أو اسم علم مش كلمة تتعلم) بتتشال من القايمة،
   ومبتفتحش ليها شيت فاضي. */
(function(){
  function arOf(row){
    var ar=row.querySelector('.ar');
    return ar?String(ar.textContent||'').trim():"";
  }
  function wordOf(row){
    var en=row.querySelector('.en');
    return en?String(en.textContent||'').trim():"";
  }
  function tidy(){
    var body=document.getElementById('introBody');
    if(!body) return 0;
    var rows=[].slice.call(body.children).filter(function(r){return r.querySelector && r.querySelector('.en');});
    var hidden=0;
    rows.forEach(function(row){
      var w=wordOf(row), ar=arOf(row);
      var dict=(window.HK_AR_EXTRA&&(window.HK_AR_EXTRA[w.toLowerCase()]||window.HK_AR_EXTRA[w]))||(window.HK_MSA&&(window.HK_MSA[w.toLowerCase()]||window.HK_MSA[w]))||"";
      /* لو القاموس عنده معنى، نعرضه بدل ما نخفي الكلمة */
      if(!ar && dict){ var el=row.querySelector('.ar'); if(el){ el.textContent=dict; ar=dict; } }
      var isName=/^[A-Z]/.test(w) && !dict;
      if(!ar || isName){ if(row.style.display!=='none'){ row.style.display='none'; hidden++; } }
    });
    return hidden;
  }
  var obs=null;
  function start(){
    var body=document.getElementById('introBody');
    if(!body||obs) return;
    tidy();
    try{ obs=new MutationObserver(function(){ tidy(); }); obs.observe(body,{childList:true,subtree:true}); }catch(e){}
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', start); else start();
  try{ new MutationObserver(function(){ if(!obs) start(); }).observe(document.body,{childList:true,subtree:true}); }catch(e){}
})();
