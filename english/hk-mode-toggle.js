/* حكايات · مبدّل المود: فاتح ☀️ / ليلي 🌙 / تلقائي — محفوظ، من غير وميض */
(function(){'use strict';if(window.HKMode)return;
function mode(){try{return localStorage.getItem('hk_theme_mode')||'system'}catch(e){return'system'}}
function apply(m){var sys=window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches;
 var dark=m==='dark'||(m==='system'&&sys);
 document.documentElement.setAttribute('data-theme',dark?'night':'cream');
 document.documentElement.setAttribute('data-theme-mode',m);
 if(document.body)document.body.classList.toggle('hk-night',dark);
 var tc=document.querySelector('meta[name="theme-color"]');if(tc)tc.setAttribute('content',dark?'#07272E':'#FFF7EA');
 try{localStorage.setItem('hk_theme_mode',m)}catch(e){}
 document.dispatchEvent(new CustomEvent('hk:theme',{detail:{mode:m,dark:dark}}));paint();}
function paint(){var m=mode();document.querySelectorAll('[data-hkmode]').forEach(function(b){
 var on=b.getAttribute('data-hkmode')===m;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on?'true':'false');});}
function mount(){if(document.getElementById('hkModeBar'))return;
 var bar=document.createElement('div');bar.id='hkModeBar';bar.dir='rtl';
 bar.setAttribute('role','group');bar.setAttribute('aria-label','مود الألوان');
 bar.innerHTML='<span>المود:</span>'+
 '<button type="button" data-hkmode="light">☀️ فاتح</button>'+
 '<button type="button" data-hkmode="dark">🌙 ليلي</button>'+
 '<button type="button" data-hkmode="system">تلقائي</button>';
 var st=document.createElement('style');st.textContent=
 '#hkModeBar{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap;margin:10px auto 2px;font-weight:900;font-size:14px}'+
 '#hkModeBar button{min-height:44px;padding:8px 16px;border-radius:999px;border:2px solid rgba(11,85,99,.35);background:rgba(255,255,255,.85);color:#0B5563;font-weight:900;cursor:pointer}'+
 '#hkModeBar button.on{background:#0B5563;color:#FFF7EA;border-color:#0B5563}'+
 'body.hk-night #hkModeBar button{background:#0E3D3A;color:#FFF7EA;border-color:rgba(255,247,234,.4)}'+
 'body.hk-night #hkModeBar button.on{background:#F2B705;color:#14332F;border-color:#F2B705}';
 document.head.appendChild(st);
 var host=document.querySelector('.top')||document.body;
 host.appendChild(bar);
 bar.querySelectorAll('[data-hkmode]').forEach(function(b){b.onclick=function(){apply(b.getAttribute('data-hkmode'))}});
 paint();}
window.HKMode={apply:apply,mode:mode};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount);else mount();
if(window.matchMedia)matchMedia('(prefers-color-scheme: dark)').addEventListener&&
 matchMedia('(prefers-color-scheme: dark)').addEventListener('change',function(){if(mode()==='system')apply('system')});
})();
