/* Delight: daily surprise, badges, garden, treasure, welcome-back, share card. Kind habit design. */
(function(){'use strict';if(window.__hkDelight)return;window.__hkDelight=1;
var ICONS={gift:'<svg viewBox="0 0 24 24"><rect x="3" y="8" width="18" height="13" rx="2"/><path d="M12 8v13M3 12h18M12 8a3 3 0 1 1 3-3c0 2-3 3-3 3zm0 0a3 3 0 1 0-3-3c0 2 3 3 3 3z"/></svg>',
star:'<svg viewBox="0 0 24 24"><path d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6L12 16.7 6.6 19.6l1.1-6L3.2 9.4l6.1-.8z"/></svg>',
leaf:'<svg viewBox="0 0 24 24"><path d="M5 19C5 10 12 4 20 4c0 9-5 15-13 15M5 19c3-6 7-9 11-11"/></svg>',
trophy:'<svg viewBox="0 0 24 24"><path d="M7 4h10v5a5 5 0 0 1-10 0zM7 5H4a3 3 0 0 0 3 4M17 5h3a3 3 0 0 1-3 4M12 14v4M8 21h8M10 18h4l1 3H9z"/></svg>'};
var TIPS=['كلمة النهاردة: cozy يعني دافي ومريح.','حكّاوي بيقول: خمس دقايق قصة أحسن من ساعة تأجيل.','جرّب تقرا جملة بصوت عالي، ولو مش حابب الاستماع اختياري.','كل قصة بتزرع كلمات جديدة في حديقتك.','فاضلك خطوة صغيرة وتكبر شجرة تقدمك.','الترجمة صديقك، اخفيها لما تحس إنك جاهز.','قصة قبل النوم من البودكاست؟ مؤقّت النوم موجود.'];
function daySeed(){var d=new Date();return d.getFullYear()*372+(d.getMonth()+1)*31+d.getDate();}
function stars(){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;var c=document.createElement('div');c.className='hkstars';
for(var i=0;i<36;i++){var s=document.createElement('i');s.textContent='★';s.style.left=(Math.random()*100)+'vw';s.style.bottom='8vh';s.style.color=['#ffb703','#ff4d8d','#00b8a9','#7c5cff'][i%4];s.style.fontSize=(18+Math.random()*26)+'px';s.style.animationDelay=(Math.random()*.5)+'s';c.appendChild(s);}
document.body.appendChild(c);setTimeout(function(){c.remove();},3000);}
function insert(){var w=document.querySelector('#s-path .pathwrap');if(!w||document.getElementById('hkDelight'))return;
var last=0;try{last=+localStorage.getItem('hk_last_visit')||0;localStorage.setItem('hk_last_visit',Date.now());}catch(e){}
var back=last&&Date.now()-last>36e5*20;
var xp=0;try{xp=+localStorage.getItem('hk_xp')||+localStorage.getItem('xp')||0;}catch(e){}
var plants='🌱'.repeat(Math.min(10,1+Math.floor(xp/100)))+'🌸';
var d=document.createElement('div');d.id='hkDelight';d.className='hkdelight';d.setAttribute('dir','rtl');
d.innerHTML=
'<div class="hkdelight-card c1"><div class="hkicon">'+ICONS.gift+'</div><h3>'+(back?'وحشتنا! أهلاً برجوعك':'مفاجأة النهاردة')+'</h3><p>'+TIPS[daySeed()%TIPS.length]+'</p><button type="button" data-act="chest">افتح صندوق الكنز</button></div>'+
'<div class="hkdelight-card c2"><div class="hkicon">'+ICONS.trophy+'</div><h3>ألبوم إنجازاتك</h3><div class="hkbadges"><span>⭐ أول قصة</span><span>🔥 حماس</span><span>🎧 بودكاست</span><span>🦊 صديق حكّاوي</span></div><button type="button" data-act="share">شارك إنجازك</button></div>'+
'<div class="hkdelight-card c3"><div class="hkicon">'+ICONS.leaf+'</div><h3>حديقة تقدمك</h3><div class="hkgarden">'+plants+'</div><p>كل قصة تخلصها بتزرع وردة جديدة.</p></div>'+
'<div class="hkdelight-card c4"><div class="hkicon">'+ICONS.star+'</div><h3>فاضلك خطوة</h3><p>قصة قصيرة واحدة النهاردة وتقرب من مستواك الجاي.</p><button type="button" data-act="story">يلا قصة</button></div>';
var hero=document.getElementById('hkWowHero');if(hero&&hero.nextSibling)w.insertBefore(d,hero.nextSibling);else w.insertBefore(d,w.firstChild);
d.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var a=b.getAttribute('data-act');
if(a==='chest'){stars();b.textContent='لقيت نجمة حكّاوي ⭐';}
if(a==='story'){var s=document.querySelector('#s-path .startbtn');if(s)s.click();}
if(a==='share'){var txt='أنا بتعلم إنجليزي بالقصص مع حكايات 🦊 مجاني ومن غير إعلانات: https://ilm-bebasata.github.io/english';
if(navigator.share)navigator.share({title:'حكايات',text:txt}).catch(function(){});else if(navigator.clipboard){navigator.clipboard.writeText(txt);b.textContent='اتنسخ، شاركه!';}}});}
function boot(){insert();}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
new MutationObserver(insert).observe(document.documentElement,{childList:true,subtree:true});
setInterval(insert,2500);window.hkDelightStars=stars;})();
