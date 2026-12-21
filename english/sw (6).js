var CACHE='hakayat-v32';
var SHELL=['./','./index.html','./app.v9.css','./stories.js','./vocab.js','./art.js','./app.v9.js','./manifest.webmanifest','./icon.svg','./mascot/mascot-happy.svg','./mascot/mascot-sad.svg','./mascot/mascot-cheer.svg','./mascot/mascot-think.svg'];
var NET=['index.html','app.v9.css','app.v9.js','stories.js','vocab.js','art.js','manifest.webmanifest'];
self.addEventListener('install',function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(SHELL);}).then(function(){return self.skipWaiting();}));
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
  var net=same&&NET.some(function(f){return url.pathname.endsWith(f);});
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
