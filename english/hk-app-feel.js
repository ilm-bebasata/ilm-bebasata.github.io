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
