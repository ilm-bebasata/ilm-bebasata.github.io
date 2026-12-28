var C='tifinagh-v27';
var SHELL=['./','./index.html','./app.css','./app.js','./data.js','./manifest.json','./assets/icons/ic-water.svg','./assets/fonts/cairo-SLXVc1nY6HkvangtZmpQdkhzfH5lkSscQyyS4J0.woff2','./assets/png/icon-192.png'];
self.addEventListener('install',function(e){
  e.waitUntil(caches.open(C).then(function(c){
    return Promise.all(SHELL.map(function(u){return c.add(new Request(u,{cache:'reload'})).catch(function(){return null;});}));
  }).then(function(){return self.skipWaiting();}));
});
self.addEventListener('activate',function(e){
  e.waitUntil(caches.keys().then(function(k){
    return Promise.all(k.filter(function(x){return x!==C;}).map(function(x){return caches.delete(x);}));
  }).then(function(){return self.clients.claim();}));
});
self.addEventListener('fetch',function(e){
  if(e.request.method!=='GET')return;
  var url=new URL(e.request.url);
  var fresh=/\.(html|js|css|json)$/.test(url.pathname)||e.request.mode==='navigate';
  if(fresh){
    e.respondWith(fetch(e.request).then(function(r){
      if(r&&r.ok){var c2=r.clone();caches.open(C).then(function(c){c.put(e.request,c2);});}
      return r;
    }).catch(function(){return caches.match(e.request).then(function(h){return h||caches.match('./index.html');});}));
    return;
  }
  e.respondWith(caches.match(e.request).then(function(hit){
    if(hit)return hit;
    return fetch(e.request).then(function(r){
      if(r&&r.ok){var c2=r.clone();caches.open(C).then(function(c){c.put(e.request,c2);});}
      return r;
    });
  }));
});
