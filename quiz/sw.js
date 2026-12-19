/* تفاعل — service worker: يخزن الصفحة والأيقونات، ويشتغل من غير نت */
var CACHE = 'faal-v1';
var ASSETS = [
  '/quiz/',
  '/quiz/manifest.json',
  '/quiz/icons/icon-192.png',
  '/quiz/icons/icon-512.png',
  '/quiz/icons/icon-maskable-512.png'
];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(ASSETS); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  if (new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    caches.match(req).then(function (hit) {
      if (hit) {
        fetch(req).then(function (res) { if (res && res.ok) caches.open(CACHE).then(function (c) { c.put(req, res.clone()); }); }).catch(function () {});
        return hit;
      }
      return fetch(req).then(function (res) {
        if (res && res.ok) { var copy = res.clone(); caches.open(CACHE).then(function (c) { c.put(req, copy); }); }
        return res;
      }).catch(function () { return caches.match('/quiz/'); });
    })
  );
});
