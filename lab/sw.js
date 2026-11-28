var CACHE='ilm3d-v2';
var FILES=[
 './','./index.html','./manifest.webmanifest','./icon.svg','./icon-192.png','./icon-512.png',
 './js/molecules.js','./js/atoms.js','./js/quiz1.js','./js/quiz2.js','./js/viewer3d.js','./js/app.js',
 'https://cdn.jsdelivr.net/npm/three@0.128.0/build/three.min.js'
];
self.addEventListener('install',function(e){
 e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(FILES);}).then(function(){return self.skipWaiting();}));
});
self.addEventListener('activate',function(e){
 e.waitUntil(caches.keys().then(function(keys){
  return Promise.all(keys.filter(function(k){return k!==CACHE;}).map(function(k){return caches.delete(k);}));
 }).then(function(){return self.clients.claim();}));
});
self.addEventListener('fetch',function(e){
 e.respondWith(caches.match(e.request).then(function(hit){
  return hit||fetch(e.request).then(function(resp){
   if(resp.ok&&e.request.method==='GET'){
    var copy=resp.clone();
    caches.open(CACHE).then(function(c){c.put(e.request,copy);});
   }
   return resp;
  }).catch(function(){return caches.match('./index.html');});
 }));
});
