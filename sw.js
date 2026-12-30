/* Offline support: keeps the dashboard working with no signal (garages, parking lots).
   Network first so updates arrive; falls back to the saved copy when offline. */
var CACHE = 'obd-v9';
var FILES = ['./', './index.html', './ask.js'];
self.addEventListener('install', function(e){ e.waitUntil(caches.open(CACHE).then(function(c){ return c.addAll(FILES); })); self.skipWaiting(); });
self.addEventListener('activate', function(e){ e.waitUntil(caches.keys().then(function(ks){ return Promise.all(ks.filter(function(k){ return k !== CACHE; }).map(function(k){ return caches.delete(k); })); })); self.clients.claim(); });
self.addEventListener('fetch', function(e){
  var u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(function(r){ var copy = r.clone(); caches.open(CACHE).then(function(c){ c.put(e.request, copy); }); return r; })
    .catch(function(){ return caches.match(e.request).then(function(m){ return m || caches.match('./index.html'); }); }));
});
