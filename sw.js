/* Offline copy. Only Wonder Farm's own caches are removed, so other apps on the same address are left alone.
   When any file changes, raise the number in CACHE so every device fetches a fresh, matching set.
   When a file is added or removed, change FILES here and the script list in index.html and test.html as well. */
var CACHE = 'wonder-farm-v7';
var FILES = [
  './',
  './index.html',
  './css/style.css',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-512-maskable.png',
  './icons/apple-touch-icon.png',
  './js/core.js',
  './js/packs.js',
  './js/maths.js',
  './js/column.js',
  './js/ways.js',
  './js/stories-a.js',
  './js/stories-b.js',
  './js/stories-c.js',
  './js/wonder.js',
  './js/wonder2.js',
  './js/wonder3.js',
  './js/topics.js',
  './js/wonder4.js',
  './js/wonder5.js',
  './js/facts.js',
  './js/art.js',
  './js/tales-a.js',
  './js/tales-b.js',
  './js/tales-c.js',
  './js/puzzles.js',
  './js/languages.js',
  './js/logic.js',
  './js/code.js',
  './js/words.js',
  './js/themes.js',
  './js/farm.js',
  './js/studio.js',
  './js/star-words.js',
  './js/star-letters.js',
  './js/star-lines.js',
  './js/star-read-a.js',
  './js/star-read-b.js',
  './js/star-read-c.js',
  './js/star-maths.js',
  './js/star-shapes.js',
  './js/star-space.js',
  './js/star-verbal.js',
  './js/star-sky.js',
  './js/star-bank.js',
  './js/star-rules.js',
  './js/star.js',
  './js/star-grown.js',
  './js/app.js'
];

/* One missing file is reported in the console but no longer stops the rest being saved. */
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) {
    return Promise.allSettled(FILES.map(function (f) {
      return fetch(new Request(f, { cache: 'reload' })).then(function (r) {
        if (!r.ok) throw new Error('status ' + r.status);
        return c.put(f, r);
      }).catch(function (err) { console.warn('Wonder Farm could not save ' + f + ' for offline use: ' + err.message); });
    }));
  }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (k) {
    return Promise.all(k.filter(function (n) { return n.indexOf('wonder-farm-') === 0 && n !== CACHE; }).map(function (n) { return caches.delete(n); }));
  }).then(function () { return self.clients.claim(); }));
});

function saved(req) { return caches.open(CACHE).then(function (c) { return c.match(req, { ignoreSearch: true }); }); }
function offline() { return new Response('Offline', { status: 503, statusText: 'Offline' }); }
/* Asks the network and keeps a copy of any good answer. 'no-cache' means "check with the server first": GitHub lets browsers
   reuse a file for ten minutes, and without this an old file could be mixed with new ones just after an upload. */
function fresh(req) {
  return fetch(req, { cache: 'no-cache' }).then(function (r) {
    if (!r.ok) return r;
    var copy = r.clone();
    return caches.open(CACHE).then(function (c) { return c.put(req, copy); }).then(function () { return r; }, function () { return r; });
  });
}

/* Pages: the network first. After three seconds, or offline, the saved page opens instead. */
function page(e) {
  var net = fresh(e.request), copy = function () { return saved(e.request).then(function (m) { return m || saved('./index.html'); }); };
  e.waitUntil(net.catch(function () {}));
  return new Promise(function (done) {
    var wait = setTimeout(function () { copy().then(function (m) { if (m) done(m); }); }, 3000);
    net.then(function (r) { clearTimeout(wait); done(r); }, function () { clearTimeout(wait); copy().then(function (m) { done(m || offline()); }); });
  });
}
/* The list of expert questions: the network first, then the saved list, then an empty list. Never a web page. */
function feed(e) {
  return fresh(e.request).catch(function () {
    return saved(e.request).then(function (m) { return m || new Response('{"items":[]}', { status: 503, headers: { 'Content-Type': 'application/json' } }); });
  });
}
/* Styles, scripts and pictures: the saved copy at once, while a newer one is fetched quietly for next time. */
function asset(e) {
  var net = fresh(e.request);
  e.waitUntil(net.catch(function () {}));
  return saved(e.request).then(function (m) { return m || net.catch(offline); });
}
function other(e) { return fresh(e.request).catch(function () { return saved(e.request).then(function (m) { return m || offline(); }); }); }

self.addEventListener('fetch', function (e) {
  var url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== self.location.origin) return;
  if (e.request.mode === 'navigate') e.respondWith(page(e));
  else if (/\/feed\.json$/.test(url.pathname)) e.respondWith(feed(e));
  else if (/\.(css|js|png|svg|webmanifest)$/.test(url.pathname)) e.respondWith(asset(e));
  else e.respondWith(other(e));
});
