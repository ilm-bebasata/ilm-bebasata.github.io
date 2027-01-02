var CACHE='hakayat-v635'; /* 1.0.68 build 232: قصص متصلة A1-C2 + تمارين + صوت حسب المستوى */
var SHELL=['./','./index.html','./manifest.webmanifest','./app.v5.js','./app.v7.css','./hk-icon-192.png','./hk-icon-512.png','./hk-snd-tap.mp3','./hk-snd-clap.mp3','./hk-snd-cheer.mp3','./hk-audio.js','./hk-audio-ids.js','./hk-next.js','./hk-sounds.js','./hk-safe-actions.js','./hk-onb-legacy.js','./leveltest.js','./hk-build.js','./hk-theme.css','./hk-theme.js','./mascot/fox-happy.svg','./mascot/fox-cheer.svg','./mascot/fox-sad.svg','./mascot/fox-think.svg','./mascot/mascot-happy.svg','./mascot/mascot-cheer.svg','./mascot/mascot-sad.svg','./mascot/mascot-think.svg','./hk-roleplay.js','./hk-speaking.js','./hk-grammar-pro.js','./hk-writing-pro.js','./hk-story-form.js','./hk-story-form.css','./hk-voice.js','./hk-quests.js','./hk-placement-pro.js','./hk-pro.js','./hk-pro.css','./hk-exercise-pro.js','./hk-exercise-pro.css','./hk-guide-pro.js','./hk-flashcards-print.js','./hk-week-plan.js','./hk-exit-test.js','./bidi.js','./hk-a11y.js','./hk-wow.css','./hk-wow.js','./brand/mascot-cheer.svg','./hk-delight.css','./hk-delight.js','./hk-layout.css','./hk-rival.css','./hk-rival.js','./hk-contrast.css','./hk-mode-toggle.js']; /* Phase8 a11y: اتضاف للـSHELL، رفع النسخة على الأب · Phase8 QA: شعارات hk-lockup (155KB gzip، شاشة «عن التطبيق» بس) خرجت من الـprecache وبتتخزن عند أول فتح */
/* التحميل المسبق: 12 ملف أساسي + صور الماسكوت والشعار (27 ملف) بدل ~140: الباقي بيتخزن عند أول استخدام (netFetch).
   الـprecache القديم كان بينافس تحميل التطبيق نفسه في أول فتح (90 سكربت). */
var NET=['index.html','app.v7.css','app.v5.js','stories.js','stories-b2.js','street.js','vocab.js','art.js','practice.js','practice.css','auth.js','streakfreeze.js','reading.js','platform.js','chat.css','manifest.webmanifest','voa-stories.js','stories-a1-core.js','stories-a1-new.js','stories-a2b1-new.js','stories-diary.js','book-b1.js','book-a2.js','book-a1.js','hk-vocab-cefr.js','hk-text-fix.js','hk-copy-fix.js','hk-levels-lock.js','hk-level-exam.js','hk-plan.js','hk-fun.js','hk-order-fix.js','hk-level-fix.js','hk-story-levels.js','stories-C2-new.js','stories-C1-new.js','hk-dialogues.js','hk-dialogue-levels.js','hk-books-shelf.js','hk-ngsl-stories.js','hk-goal-fix.js','hk-cardbg.js','hk-ui-en.js','hk-cardbg.css','hk-structure.css','hk-dcard.js','hk-dcards-data.js','hk-word-all-gloss.js','hk-word-sense.js','hk-word-extra2.js'];

/* ===== صفحة «مفيش نت» =====
   قبل كده: أول فتح من غير نت (أو كاش اتفضّى) كان الـrespondWith بيرجّع undefined،
   فالمتصفح/الويب فيو يعرض صفحته هو أو شاشة فاضية — من غير أي كلمة تقول للمستخدم
   إيه اللي حصل. دلوقتي بيرجّع صفحة واضحة فيها زرار «جرّب تاني». */
var OFFLINE_HTML='<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8">'
+'<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">'
+'<meta name="theme-color" content="#0B161A"><title>حكايات — مفيش نت</title><style>'
+'*{box-sizing:border-box;margin:0;padding:0}html,body{height:100%}'
+'body{background:#0B161A;color:#E8F3F1;font-family:Cairo,"Segoe UI",Tahoma,system-ui,sans-serif;'
+'display:flex;align-items:center;justify-content:center;padding:28px;text-align:center;line-height:1.6}'
+'.b{max-width:360px;width:100%}.ic{width:88px;height:88px;margin:0 auto 18px;border-radius:26px;'
+'background:#123037;display:flex;align-items:center;justify-content:center;font-size:44px}'
+'h1{font-size:22px;font-weight:800;margin-bottom:10px}'
+'p{font-size:15px;color:#9FBFC4;margin-bottom:8px}'
+'button{margin-top:20px;width:100%;min-height:52px;border:0;border-radius:16px;background:#3FD4C0;'
+'color:#07201D;font:800 17px/1.2 Cairo,"Segoe UI",sans-serif;cursor:pointer}'
+'.en{margin-top:18px;font-size:12px;color:#6C8C93;direction:ltr}'
+'</style></head><body><div class="b"><div class="ic">'
+'<svg width="62" height="62" viewBox="0 0 64 64" aria-hidden="true">'
+'<path d="M12 26 L10 8 L26 16 Z" fill="#FF8A3C"/><path d="M52 26 L54 8 L38 16 Z" fill="#FF8A3C"/>'
+'<path d="M8 30 C8 20 18 14 32 14 C46 14 56 20 56 30 C56 44 45 54 32 54 C19 54 8 44 8 30 Z" fill="#FF9A4D"/>'
+'<circle cx="24" cy="30" r="3.6" fill="#0B161A"/><circle cx="40" cy="30" r="3.6" fill="#0B161A"/>'
+'<path d="M32 38 L27 43 L37 43 Z" fill="#0B161A"/></svg>'
+'</div>'
+'<h1>مفيش نت دلوقتي</h1>'
+'<p>التطبيق محتاج النت أول مرة علشان ينزّل ملفاته ويثبّتها على الجهاز.</p>'
+'<p>افتحه مرة واحدة والنت شغّال، وبعدها هيشتغل من غير نت.</p>'
+'<button onclick="location.reload()">جرّب تاني</button>'
+'<div class="en">No internet connection. Open the app once while online to download its files.</div>'
+'</div></body></html>';

function offlinePage(){
  return new Response(OFFLINE_HTML,{status:200,headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store','X-HK-Offline':'1'}});
}
/* أي حاجة محفوظة تصلّح الصفحة: الصفحة نفسها، أو index.html، أو جذر النطاق */
function shellFromCache(req){
  return caches.match(req).then(function(hit){
    if(hit) return hit;
    return caches.match('./index.html');
  }).then(function(hit){
    return hit || caches.match('./');
  });
}

self.addEventListener('install',function(e){
  /* كل ملف لوحده: ملف واحد 404 مايوقفش تثبيت النسخة الجديدة (كان بيحبس المستخدم على نسخة قديمة) */
  e.waitUntil(caches.open(CACHE).then(function(c){
    return Promise.all(SHELL.map(function(u){
      return c.add(new Request(u,{cache:'reload'})).catch(function(){ return null; });
    }));
  }).then(function(){return self.skipWaiting();}));
});
self.addEventListener('activate',function(e){
  e.waitUntil(caches.keys().then(function(keys){
    /* كاش الصوت (hk-audio-*) بيتحفظ بين النسخ: الملفات نفسها بتتحكم في نسختها،
       ومسحه كان بيخلّي المستخدم يعيد تحميل كل قصة سمعها مع كل بيلد. */
    return Promise.all(keys.filter(function(k){return k!==CACHE && k.indexOf('hk-audio-')!==0;}).map(function(k){return caches.delete(k);}));
  }).then(function(){return self.clients.claim();}));
});
self.addEventListener('fetch',function(e){
  if(e.request.method!=='GET') return;
  var url=new URL(e.request.url);
  var same=url.origin===location.origin;
  /* أي فتح صفحة: من الشبكة الأول. قبل كده كان الـHTML بيتاخد من الكاش،
     فالمستخدم يقعد على نسخة قديمة من غير ما يعرف (سبب سكرين «2 قصة»). */
  if(e.request.mode==='navigate'){
    e.respondWith(fetch(e.request,{cache:'no-cache'}).then(function(resp){
      /* 5xx من السيرفر مش صفحة تطبيق: لو عندنا نسخة محفوظة نستخدمها */
      if(resp && resp.status>=500){
        return shellFromCache(e.request).then(function(hit){ return hit || resp; });
      }
      if(resp && resp.ok){var copy=resp.clone();
      caches.open(CACHE).then(function(c){c.put(e.request,copy).catch(function(){});}).catch(function(){});}
      return resp;
    }).catch(function(){
      return shellFromCache(e.request).then(function(hit){ return hit || offlinePage(); });
    }));
    return;
  }
  /* أي سكربت أو ستايل من نفس الموقع: من الشبكة الأول.
     قبل كده كان بيتاخد من الكاش بـignoreSearch، فالملف القديم (بـ?v= قديم)
     يفضل يخدم مهما غيّرنا — ده اللي خلّى أزرار «المزيد» و«التدريب» ميتة عند
     المتفحص وهي شغالة عندي. */
  var asset=/\.(js|css)$/i.test(url.pathname);
  var net=same&&(asset||NET.some(function(f){return url.pathname.endsWith(f.split('?')[0]);}));
  if(net){
    e.respondWith(fetch(e.request,{cache:'no-cache'}).then(function(resp){
      if(resp && resp.ok){var copy=resp.clone();
      caches.open(CACHE).then(function(c){c.put(e.request,copy).catch(function(){});}).catch(function(){});}
      return resp;
    }).catch(function(){
      /* من غير نت: نقبل النسخة المحفوظة حتى لو المفتاح بـ?v= مختلف (الـprecache
         بيحفظ الملف من غير ?v، والصفحة بتطلبه بـ?v=). ده fallback وقت الفشل بس،
         فمش بيرجّع ملف قديم والتطبيق على النت. */
      return caches.match(e.request).then(function(hit){ return hit || caches.match(e.request,{ignoreSearch:true}); });
    }));
    return;
  }
  e.respondWith(caches.match(e.request).then(function(hit){
    if(hit) return hit;
    if(!url.search && !asset) return caches.match(e.request,{ignoreSearch:true}).then(function(h2){ return h2 || netFetch(); });
    return netFetch();
  }));
  function netFetch(){
    return fetch(e.request).then(function(resp){
      if(resp && (resp.ok||resp.type==='opaque')){
        var copy=resp.clone();
        caches.open(CACHE).then(function(c){c.put(e.request,copy).catch(function(){});}).catch(function(){});
      }
      return resp;
    }).catch(function(){
      if(e.request.mode==='navigate') return shellFromCache(e.request).then(function(hit){ return hit || offlinePage(); });
      return Response.error();
    });
  }
});

/* ===== تجهيز النسخة الأوفلاين في الخلفية =====
   التطبيق فيه ~100 سكربت، والـinstall بيمهّد 12 ملف بس. لو المستخدم فتح التطبيق
   وخرج بسرعة، أو لسه مفتحش شاشات كتير، الكاش يبقى ناقص — وأول فتح من غير نت
   يطلع هيكل مكسور من غير رسالة. الصفحة بتبعت لنا قائمة ملفاتها بعد ما تحمّل،
   وإحنا بننزّل الباقي بهدوء (3 في المرة) من غير ما نزاحم التحميل الأول. */
function warm(urls){
  var list=[], seen={};
  for(var i=0;i<urls.length && list.length<200;i++){
    var abs;
    try{ abs=new URL(String(urls[i]),self.location.href).href; }catch(e){ continue; }
    if(abs.indexOf(self.location.origin)!==0) continue;
    if(seen[abs]) continue;
    seen[abs]=1; list.push(abs);
  }
  var idx=0, ok=0, failed=0;
  function one(){
    if(idx>=list.length) return Promise.resolve();
    var u=list[idx++];
    return caches.open(CACHE).then(function(c){
      return c.match(u).then(function(hit){
        if(hit) return;
        return fetch(u,{cache:'no-cache'}).then(function(r){
          if(!r || !r.ok){ failed++; return; }
          return c.put(u,r.clone()).then(function(){ok++;});
        });
      });
    }).catch(function(){ failed++; }).then(one);
  }
  var workers=[];
  for(var w=0;w<3;w++) workers.push(one());
  return Promise.all(workers).then(function(){ return {total:list.length,ok:ok,failed:failed}; });
}

self.addEventListener('message', function (e) {
  var d = e.data || {};
  if (d.type === 'hk-warm') {
    var job = (navigator.onLine === false) ? Promise.resolve({skipped:'offline'}) : warm(d.urls || []);
    e.waitUntil(job.then(function (res) {
      try { if (e.source && e.source.postMessage) e.source.postMessage({ type: 'hk-warm-done', build: d.build, result: res }); } catch (_) {}
    }).catch(function () {}));
    return;
  }
  if (d.type !== 'hk-reminder') return;
  e.waitUntil(self.registration.showNotification(d.title || 'حكايات', {
    body: d.body || '',
    icon: './icon-192.png',
    badge: './icon-192.png',
    dir: 'rtl',
    lang: 'ar',
    tag: 'hk-reminder',
    renotify: false,
    data: { url: './index.html' }
  }));
});

self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (list) {
    for (var i = 0; i < list.length; i++) {
      if (list[i].url.indexOf('/english/') >= 0) { return list[i].focus(); }
    }
    return self.clients.openWindow('./index.html');
  }));
});
