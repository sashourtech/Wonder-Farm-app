/* Offline copy. Only Wonder Farm's own caches are removed, so other apps on the same address are left alone. */
var CACHE = 'wonder-farm-v5';
var FILES = ['./', './index.html', './css/style.css', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png'].concat(
  ['core', 'maths', 'column', 'stories-a', 'stories-b', 'stories-c', 'wonder', 'wonder2', 'wonder3', 'topics', 'wonder4', 'wonder5', 'facts', 'art', 'ways', 'words', 'tales-a', 'tales-b', 'tales-c', 'logic', 'code', 'puzzles', 'languages', 'farm', 'app'].map(function (n) { return './js/' + n + '.js'; }));
self.addEventListener('install', function (e) { e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(FILES.map(function (f) { return new Request(f, { cache: 'reload' }); })); }).then(function () { return self.skipWaiting(); })); });
self.addEventListener('activate', function (e) { e.waitUntil(caches.keys().then(function (k) { return Promise.all(k.filter(function (n) { return n.indexOf('wonder-farm-') === 0 && n !== CACHE; }).map(function (n) { return caches.delete(n); })); }).then(function () { return self.clients.claim(); })); });
/* Network first, so uploads show up straight away; the saved copy is used when offline. */
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(function (r) { if (r.ok) { var copy = r.clone(); caches.open(CACHE).then(function (c) { c.put(e.request, copy); }); } return r; })
    .catch(function () { return caches.open(CACHE).then(function (c) { return c.match(e.request, { ignoreSearch: true }).then(function (m) { return m || c.match('./index.html'); }); }); }));
});
