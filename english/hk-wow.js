/* حكايات WOW: hero, featured shelf, celebration confetti. Idempotent. */
(function(){'use strict';if(window.__hkWow)return;window.__hkWow=1;
function hero(){var w=document.querySelector('#s-path .pathwrap');if(!w||document.getElementById('hkWowHero'))return;
var d=document.createElement('div');d.id='hkWowHero';d.className='hkwow-hero';d.setAttribute('dir','rtl');
d.innerHTML='<img src="brand/mascot-cheer.svg" alt="حكّاوي"><div><h2>يلا نعيش حكاية جديدة؟</h2><p>قصة قصيرة، كلمات تعيش معاك، وتشجيع من حكّاوي في كل خطوة.</p><button class="hkwow-cta" type="button">ابدأ مغامرة النهاردة</button><div class="hkwow-pills"><span>266 قصة</span><span>مجاني</span><span>من غير إعلانات</span></div></div>';
w.insertBefore(d,w.firstChild);
d.querySelector('button').addEventListener('click',function(){var b=document.querySelector('#s-path .startbtn');if(b){b.scrollIntoView({behavior:'smooth',block:'center'});setTimeout(function(){b.click();},450);}});}
function featured(){var l=document.getElementById('libList');if(!l||document.getElementById('hkWowFeatured'))return;
var d=document.createElement('div');d.id='hkWowFeatured';d.className='hkwow-featured';
d.innerHTML='<b>مكتبة الحكايات</b><p>اختار قصة على قد مستواك، واسمعها بسرعتك أو اقراها على مهلك. الاستماع اختياري دايمًا.</p>';
l.insertBefore(d,l.firstChild);}
var celebrated=false;
function confetti(){var s=document.getElementById('s-celebrate');var on=s&&(s.classList.contains('on')||s.offsetParent!==null);
if(!on){celebrated=false;return;}if(celebrated)return;celebrated=true;
if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
var c=document.createElement('div');c.className='hkwow-confetti';var colors=['#00b8a9','#ff6b4a','#ffb703','#ff4d8d','#7c5cff'];
for(var i=0;i<70;i++){var p=document.createElement('i');p.style.left=(Math.random()*100)+'vw';p.style.background=colors[i%colors.length];p.style.animationDelay=(Math.random()*.7)+'s';p.style.transform='rotate('+(Math.random()*360)+'deg)';c.appendChild(p);}
document.body.appendChild(c);setTimeout(function(){c.remove();},3600);}
function boot(){hero();featured();confetti();}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
new MutationObserver(function(){hero();featured();confetti();}).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});
setInterval(boot,2500);})();
