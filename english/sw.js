var CACHE='hakayat-v597';
var SHELL=['./','./index.html','./manifest.webmanifest','./app.v5.js','./app.v7.css','./hk-icon-192.png','./hk-icon-512.png','./hk-snd-tap.mp3','./hk-audio.js','./hk-audio-ids.js','./hk-next.js','./hk-sounds.js','./hk-safe-actions.js','./hk-onb-legacy.js','./leveltest.js','./hk-build.js'];
/* التحميل المسبق بقى ١٢ ملف أساسي بدل ~١٤٠: الباقي بيتخزن عند أول استخدام (netFetch).
   الـprecache القديم كان بينافس تحميل التطبيق نفسه في أول فتح (90 سكربت). */
var NET=['index.html','app.v7.css','app.v5.js','stories.js','stories-b2.js','street.js','vocab.js','art.js','practice.js','practice.css','auth.js','streakfreeze.js','reading.js','platform.js','chat.css','manifest.webmanifest','voa-stories.js','stories-a1-core.js','stories-a1-new.js','stories-a2b1-new.js','stories-diary.js','book-b1.js','book-a2.js','book-a1.js','hk-vocab-cefr.js','hk-text-fix.js','hk-copy-fix.js','hk-levels-lock.js','hk-level-exam.js','hk-plan.js','hk-fun.js','hk-order-fix.js','hk-level-fix.js','hk-story-levels.js','stories-C2-new.js','stories-C1-new.js','hk-dialogues.js','hk-dialogue-levels.js','hk-books-shelf.js','hk-ngsl-stories.js','hk-goal-fix.js','hk-cardbg.js','hk-ui-en.js','hk-cardbg.css','hk-structure.css','hk-dcard.js','hk-dcards-data.js'];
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
      var copy=resp.clone();
      caches.open(CACHE).then(function(c){c.put(e.request,copy);});
      return resp;
    }).catch(function(){ return caches.match(e.request).then(function(hit){ return hit || caches.match('./index.html'); }); }));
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
      var copy=resp.clone();
      caches.open(CACHE).then(function(c){c.put(e.request,copy);});
      return resp;
    }).catch(function(){return caches.match(e.request);}));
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
        caches.open(CACHE).then(function(c){c.put(e.request,copy);});
      }
      return resp;
    }).catch(function(){
      if(e.request.mode==='navigate') return caches.match('./index.html');
      return Response.error();
    });
  }
});

/* ---- حكايات: تذكير الستريك (streakfreeze.js) ---- */
self.addEventListener('message', function (e) {
  var d = e.data || {};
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
