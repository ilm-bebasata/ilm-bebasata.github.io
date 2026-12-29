var C='tifinagh-v50';
var SHELL=['./', './index.html', './app.css', './app.js', './data.js', './manifest.json', './LICENSE', './README.md', './CREDITS.md', './assets/icons/ic-bread-light.svg', './assets/icons/ic-bread.svg', './assets/icons/ic-doctor-light.svg', './assets/icons/ic-doctor.svg', './assets/icons/ic-family-light.svg', './assets/icons/ic-family.svg', './assets/icons/ic-house-light.svg', './assets/icons/ic-house.svg', './assets/icons/ic-market-light.svg', './assets/icons/ic-market.svg', './assets/icons/ic-moon-light.svg', './assets/icons/ic-moon.svg', './assets/icons/ic-road-light.svg', './assets/icons/ic-road.svg', './assets/icons/ic-school-light.svg', './assets/icons/ic-school.svg', './assets/icons/ic-sun-light.svg', './assets/icons/ic-sun.svg', './assets/icons/ic-water-light.svg', './assets/icons/ic-water.svg', './assets/icons/icons-map.json', './assets/png/fox-celebrate.png', './assets/png/fox-cheer.png', './assets/png/fox-happy.png', './assets/png/fox-sad.png', './assets/png/ic-choice-light.png', './assets/png/ic-choice.png', './assets/png/ic-listen-light.png', './assets/png/ic-listen.png', './assets/png/ic-lock-light.png', './assets/png/ic-lock.png', './assets/png/ic-match-light.png', './assets/png/ic-match.png', './assets/png/ic-order-light.png', './assets/png/ic-order.png', './assets/png/ic-star-light.png', './assets/png/ic-star.png', './assets/png/ic-streak-light.png', './assets/png/ic-streak.png', './assets/png/ic-write-light.png', './assets/png/ic-write.png', './assets/png/icon-192.png', './assets/png/icon-512.png', './assets/fonts/cairo-SLXVc1nY6HkvangtZmpQdkhzfH5lkSscQyyS4J0.woff2', './assets/fonts/cairo-SLXVc1nY6HkvangtZmpQdkhzfH5lkSscRiyS.woff2', './assets/fonts/cairo-SLXVc1nY6HkvangtZmpQdkhzfH5lkSscSCyS4J0.woff2', './audio/lt2d30.mp3', './audio/lt2d31.mp3', './audio/lt2d33.mp3', './audio/lt2d37.mp3', './audio/lt2d39.mp3', './audio/lt2d3b.mp3', './audio/lt2d3c.mp3', './audio/lt2d3d.mp3', './audio/lt2d40.mp3', './audio/lt2d43.mp3', './audio/lt2d44.mp3', './audio/lt2d45.mp3', './audio/lt2d47.mp3', './audio/lt2d49.mp3', './audio/lt2d4a.mp3', './audio/lt2d4d.mp3', './audio/lt2d4e.mp3', './audio/lt2d4f.mp3', './audio/lt2d53.mp3', './audio/lt2d54.mp3', './audio/lt2d55.mp3', './audio/lt2d56.mp3', './audio/lt2d59.mp3', './audio/lt2d5a.mp3', './audio/lt2d5b.mp3', './audio/lt2d5c.mp3', './audio/lt2d5f.mp3', './audio/lt2d61.mp3', './audio/lt2d62.mp3', './audio/lt2d63.mp3', './audio/lt2d65.mp3', './audio/nw-adrar.mp3', './audio/nw-afus.mp3', './audio/nw-agyul.mp3', './audio/nw-amzwaru.mp3', './audio/nw-anzar.mp3', './audio/nw-aqllal.mp3', './audio/nw-awrag.mp3', './audio/nw-ayur.mp3', './audio/nw-ayyis.mp3', './audio/nw-azzar.mp3', './audio/nw-bbi.mp3', './audio/nw-g.mp3', './audio/nw-izi.mp3', './audio/nw-kkuzt.mp3', './audio/nw-ksm.mp3', './audio/nw-lail.mp3', './audio/nw-mrawt.mp3', './audio/nw-sat.mp3', './audio/nw-smmust.mp3', './audio/nw-snat.mp3', './audio/nw-tamt.mp3', './audio/nw-tarbat.mp3', './audio/nw-tzat.mp3', './audio/nw-usn.mp3', './audio/nw-yat.mp3', './audio/w001.mp3', './audio/w007.mp3', './audio/w011.mp3', './audio/w012.mp3', './audio/w047.mp3', './audio/w048.mp3', './audio/w055.mp3', './audio/w064.mp3', './audio/w070.mp3', './audio/w073.mp3', './audio/w078.mp3', './audio/w079.mp3', './audio/w090.mp3', './audio/w091.mp3', './audio/w093.mp3', './audio/w095.mp3', './audio/w097.mp3', './audio/w099.mp3', './audio/w105.mp3', './audio/w108.mp3', './audio/w110.mp3', './audio/w113.mp3', './audio/w116.mp3', './audio/w121.mp3', './audio/w127.mp3', './audio/w135.mp3', './audio/w142.mp3', './audio/w144.mp3', './audio/w148.mp3', './audio/w154.mp3', './audio/w156.mp3', './audio/w161.mp3', './audio/w163.mp3', './audio/w181.mp3', './audio/w185.mp3', './audio/w188.mp3', './audio/w195.mp3', './audio/w197.mp3', './audio/w201.mp3', './audio/w205.mp3', './audio/w206.mp3', './audio/w222.mp3', './audio/w224.mp3', './audio/w227.mp3', './audio/w251.mp3', './audio/w254.mp3', './audio/w255.mp3', './audio/w257.mp3', './audio/w260.mp3'];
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
