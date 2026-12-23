var CACHE='hakayat-v185';
var SHELL=['./','./index.html','./manifest.webmanifest','./hk-icon-180.png','./hk-icon-32.png','./hk-icon-192.png','./chat.css','./mascot/fox-happy.svg','./hk-lockup-v-dark.png','./stories.js?v=12','./stories-a1-new.js?v=1','./stories-a2b1-new.js?v=2','./stories-diary.js?v=3','./stories-a1-core.js?v=2','./chapter-art.js?v=1','./celebrate.js?v=3','./hk-goal-fix.js?v=3','./dashboard.js?v=7','./grammar.js?v=1','./voa-stories.js?v=12','./vocab.js?v=11','./art.js?v=11','./stories-b2.js?v=13','./stories-C1-new.js?v=1','./hk-vocab-cefr.js?v=1','./stories-C2-new.js?v=2','./street.js?v=2','./hk-dialogue-levels.js?v=2','./hk-dialogues.js?v=3','./book-a1.js?v=2','./book-a2.js?v=2','./book-b1.js?v=2','./stories-voa-batch1-7224f484.js?v=2','./stories-original-batch1-f8861317.js?v=2','./stories-classics-batch1-2ad3c165.js?v=2','./app.v5.js?v=14','./progress.js?v=12','./lesson.js?v=27','./extra.js?v=11','./knowlearn.js?v=1','./guide.js?v=3','./practice.css?v=4','./hk-cardbg.css?v=1','./practice.js?v=4','./auth.js?v=3','./groupchat.js?v=3','./bidi.js','./srs.js?v=1','./platform.js?v=6','./hk-books-shelf.js?v=2','./leveltest.js?v=2','./streakfreeze.js?v=3','./cleanup.js','./reading.js?v=1','./explain.js?v=1','./hk-lv-explain.js?v=2','./hk-chapter-session.js?v=1','./hk-ngsl-stories.js?v=3','./talker.js?v=3','./azkar.js?v=1','./listenbook.js?v=1','./hk-errors-fix.js','./hk-text-fix.js?v=2','./hakayat-tokens.css?v=3','./hk-declutter.css?v=2','./hk-chat-theme.css','./hk-reader-header.css?v=2','./hk-structure.css?v=5','./hakayat-ds.js','./hk-declutter.js?v=5','./hk-reader-header.js?v=2','./hk-levels-lock.js?v=10','./hk-level-exam.js?v=9','./hk-copy-fix.js?v=7','./hk-plan.js?v=6','./hk-fun.js?v=4','./hk-order-fix.js?v=1','./hk-level-fix.js?v=1','./hk-story-levels.js?v=1','./hk-cardbg.js?v=2','./hk-ui-en.js?v=1','./hk-onb.js?v=12','./hk-update.js?v=2','./hk-pages.js?v=6','./hk-lib-order.js?v=2','./hk-import.js?v=3','./vendor/pdf.min.js','./vendor/pdf.worker.min.js','./ambience.js','./app.v7.css','./icon.svg','./hk-lockup-h.png','./hk-lockup-v.png','./hk-icon-512-maskable.png','./hk-icon-512.png','./mascot/fox-cheer.svg','./mascot/fox-sad.svg','./mascot/fox-think.svg','./adam-ok.svg','./adam-happy.svg','./hk-plan.css','./hk-fun.css?v=2','./hk-snd-clap.mp3','./hk-snd-cheer.mp3'];
var NET=['index.html','app.v7.css','app.v5.js?v=7','stories.js?v=53','stories-b2.js?v=53','street.js?v=2','vocab.js','art.js','practice.js?v=4','practice.css?v=4','auth.js','streakfreeze.js?v=3','reading.js','platform.js?v=6','chat.css','manifest.webmanifest','voa-stories.js?v=53','stories-a1-core.js?v=53','stories-a1-new.js?v=53','stories-a2b1-new.js?v=53','stories-diary.js?v=2','book-b1.js?v=56','book-a2.js?v=56','book-a1.js?v=56','hk-vocab-cefr.js','hk-text-fix.js?v=2','hk-copy-fix.js?v=6','hk-levels-lock.js?v=10','hk-level-exam.js?v=9','hk-plan.js?v=5','hk-fun.js?v=4','hk-order-fix.js','hk-level-fix.js','hk-story-levels.js','stories-C2-new.js','stories-C1-new.js','hk-dialogues.js?v=3','hk-dialogue-levels.js?v=2','hk-books-shelf.js?v=2','hk-ngsl-stories.js?v=3','hk-goal-fix.js?v=3','hk-cardbg.js?v=2','hk-ui-en.js?v=1','hk-cardbg.css','hk-structure.css?v=4'];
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
    return Promise.all(keys.filter(function(k){return k!==CACHE;}).map(function(k){return caches.delete(k);}));
  }).then(function(){return self.clients.claim();}));
});
self.addEventListener('fetch',function(e){
  if(e.request.method!=='GET') return;
  var url=new URL(e.request.url);
  var same=url.origin===location.origin;
  /* أي فتح صفحة: من الشبكة الأول. قبل كده كان الـHTML بيتاخد من الكاش،
     فالمستخدم يقعد على نسخة قديمة من غير ما يعرف (سبب سكرين «2 قصة»). */
  if(e.request.mode==='navigate'){
    e.respondWith(fetch(e.request).then(function(resp){
      var copy=resp.clone();
      caches.open(CACHE).then(function(c){c.put(e.request,copy);});
      return resp;
    }).catch(function(){ return caches.match(e.request).then(function(hit){ return hit || caches.match('./index.html'); }); }));
    return;
  }
  var net=same&&NET.some(function(f){return url.pathname.endsWith(f.split('?')[0]);});
  if(net){
    e.respondWith(fetch(e.request).then(function(resp){
      var copy=resp.clone();
      caches.open(CACHE).then(function(c){c.put(e.request,copy);});
      return resp;
    }).catch(function(){return caches.match(e.request);}));
    return;
  }
  e.respondWith(caches.match(e.request).then(function(hit){
    if(hit) return hit;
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
  }));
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
