/* تفاعل — service worker
   - الصفحة (HTML) بتتجاب من الشبكة الأول، فالتحديث بيوصل على طول
   - الأيقونات والملفات الثابتة من الكاش الأول (أسرع، وتشتغل أوفلاين)
   - أي كاش قديم بيتمسح عند التفعيل
*/
var CACHE = 'faal-v3-2026-12-19';
var ASSETS = [
  '/quiz/',
  '/quiz/index.html',
  '/quiz/manifest.json',
  '/quiz/icons/icon-192.png',
  '/quiz/icons/icon-512.png',
  '/quiz/icons/icon-maskable-512.png',
  '/quiz/fonts/cairo-arabic.woff2',
  '/quiz/fonts/cairo-latin.woff2',
  '/quiz/fonts/baloo-arabic.woff2',
  '/quiz/fonts/baloo-latin.woff2',
  '/quiz/audio/win.mp3',
  '/quiz/audio/lose.mp3',
  '/quiz/audio/bravo.mp3',
  '/quiz/audio/monster.mp3',
  '/quiz/audio/nour.mp3',
  '/quiz/audio/dhikr.mp3',
  '/quiz/audio/correct.mp3',
  '/quiz/audio/wrong.mp3',
  '/quiz/audio/unlock.mp3'
];

self.addEventListener('install', function (e) {
  self.skipWaiting();
  e.waitUntil(
    caches.open(CACHE).then(function (c) {
      return Promise.all(ASSETS.map(function (u) {
        return fetch(u, { cache: 'reload' }).then(function (r) {
          if (r && r.ok) return c.put(u, r.clone());
        }).catch(function () {});
      }));
    })
  );
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); }).then(function () {
      /* أي صفحة مفتوحة دلوقتي كانت على نسخة قديمة: نعيد تحميلها مرة واحدة بالنسخة الجديدة */
      return self.clients.matchAll({ type: 'window' }).then(function (cs) {
        cs.forEach(function (c) {
          try { if (c.url.indexOf('/quiz/') !== -1) c.navigate(c.url); } catch (e) {}
        });
      });
    }).catch(function () {})
  );
});

self.addEventListener('message', function (e) {
  if (e.data && e.data.type === 'SKIP_WAITING') self.skipWaiting();
});

function isHTML(req) {
  if (req.mode === 'navigate') return true;
  var acc = req.headers.get('accept') || '';
  return acc.indexOf('text/html') !== -1;
}

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url;
  try { url = new URL(req.url); } catch (err) { return; }
  if (url.origin !== location.origin) return;

  if (isHTML(req)) {
    /* HTML: شبكة الأول — الكاش بس لو مفيش نت */
    e.respondWith(
      fetch(req, { cache: 'no-store' }).then(function (res) {
        if (res && res.ok) {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) { c.put(req, copy); });
        }
        return res;
      }).catch(function () {
        return caches.match(req).then(function (hit) {
          return hit || caches.match('/quiz/') || new Response('', { status: 503, statusText: 'offline' });
        });
      })
    );
    return;
  }

  /* الباقي: كاش الأول مع تحديث في الخلفية */
  e.respondWith(
    caches.match(req).then(function (hit) {
      var net = fetch(req).then(function (res) {
        if (res && res.ok) {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) { c.put(req, copy); });
        }
        return res;
      }).catch(function () { return hit; });
      return hit || net;
    })
  );
});
