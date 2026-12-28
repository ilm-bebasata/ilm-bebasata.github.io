var C='tifinagh-v1';
var SHELL=['./','./index.html','./app.css','./app.js','./data.js','./assets/png/fox-happy.png','./assets/png/fox-cheer.png','./assets/png/fox-celebrate.png','./assets/png/fox-sad.png'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return Promise.all(SHELL.map(function(u){return c.add(new Request(u,{cache:'reload'})).catch(function(){return null;});}));}).then(function(){return self.skipWaiting();}));});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==C;}).map(function(x){return caches.delete(x);}));}).then(function(){return self.clients.claim();}));});
self.addEventListener('fetch',function(e){
  if(e.request.method!=='GET')return;
  e.respondWith(caches.match(e.request).then(function(hit){
    if(hit)return hit;
    return fetch(e.request).then(function(r){
      if(r&&r.ok){var c2=r.clone();caches.open(C).then(function(c){c.put(e.request,c2);});}
      return r;
    }).catch(function(){return caches.match('./index.html');});
  }));
});
