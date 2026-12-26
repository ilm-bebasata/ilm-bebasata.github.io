var CACHE='hakayat-v422';
var SHELL=['./','./index.html','./manifest.webmanifest','./hk-icon-180.png','./hk-icon-32.png','./hk-icon-192.png','./chat.css','./mascot/fox-happy.svg','./hk-lockup-v-dark.png','./stories.js','./stories-a1-new.js','./stories-a2b1-new.js','./stories-diary.js','./stories-a1-core.js','./chapter-art.js','./celebrate.js','./hk-goal-fix.js','./dashboard.js','./grammar.js','./voa-stories.js','./vocab.js','./art.js','./stories-b2.js','./stories-C1-new.js','./hk-vocab-cefr.js','./stories-C2-new.js','./street.js','./hk-dialogue-levels.js','./hk-dialogues.js','./book-a1.js','./book-a2.js','./book-b1.js','./stories-voa-batch1-7224f484.js','./stories-original-batch1-f8861317.js','./stories-classics-batch1-2ad3c165.js','./app.v5.js','./progress.js','./lesson.js','./extra.js','./knowlearn.js','./guide.js','./practice.css','./hk-cardbg.css','./practice.js','./auth.js','./groupchat.js','./bidi.js','./srs.js','./platform.js','./hk-books-shelf.js','./leveltest.js','./streakfreeze.js','./cleanup.js','./reading.js','./explain.js','./hk-lv-explain.js','./hk-chapter-session.js','./hk-ngsl-stories.js','./talker.js','./azkar.js','./listenbook.js','./hk-errors-fix.js','./hk-text-fix.js','./hakayat-tokens.css','./hk-declutter.css','./hk-chat-theme.css','./hk-reader-header.css','./hk-structure.css','./hakayat-ds.js','./hk-declutter.js','./hk-reader-header.js','./hk-levels-lock.js','./hk-level-exam.js','./hk-copy-fix.js','./hk-plan.js','./hk-fun.js','./hk-order-fix.js','./hk-level-fix.js','./hk-story-levels.js','./hk-cardbg.js','./hk-ui-en.js','./hk-onb.js','./hk-update.js','./hk-pages.js','./hk-lib-order.js','./hk-import.js','./hk-quiz-fill.js','./hk-word-base-ar.js','./vendor/pdf.min.js','./vendor/pdf.worker.min.js','./ambience.js','./app.v7.css','./icon.svg','./hk-lockup-h.png','./hk-lockup-v.png','./hk-icon-512-maskable.png','./hk-icon-512.png','./mascot/fox-cheer.svg','./mascot/fox-sad.svg','./mascot/fox-think.svg','./adam-ok.svg','./adam-happy.svg','./hk-plan.css','./hk-fun.css','./hk-snd-clap.mp3','./hk-snd-cheer.mp3','./hk-story-rewrites.js','./hk-gloss-fix.js','./hk-ui-fixes.js','./hk-listen.js','./hk-dialogue-fill.js','./hk-read-aloud.js','./hk-analytics.js','./hk-lib-v2.js','./hk-lib-v2.css','./stories-meta.js','./hk-story-loader.js','./stories-text-A1.js','./stories-text-A2.js','./stories-text-B1.js','./stories-text-B2.js','./stories-text-C1.js','./stories-text-C2.js'];
var NET=['index.html','app.v7.css','app.v5.js','stories.js','stories-b2.js','street.js','vocab.js','art.js','practice.js','practice.css','auth.js','streakfreeze.js','reading.js','platform.js','chat.css','manifest.webmanifest','voa-stories.js','stories-a1-core.js','stories-a1-new.js','stories-a2b1-new.js','stories-diary.js','book-b1.js','book-a2.js','book-a1.js','hk-vocab-cefr.js','hk-text-fix.js','hk-copy-fix.js','hk-levels-lock.js','hk-level-exam.js','hk-plan.js','hk-fun.js','hk-order-fix.js','hk-level-fix.js','hk-story-levels.js','stories-C2-new.js','stories-C1-new.js','hk-dialogues.js','hk-dialogue-levels.js','hk-books-shelf.js','hk-ngsl-stories.js','hk-goal-fix.js','hk-cardbg.js','hk-ui-en.js','hk-cardbg.css','hk-structure.css'];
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
    if(!url.search) return caches.match(e.request,{ignoreSearch:true}).then(function(h2){ return h2 || netFetch(); });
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
