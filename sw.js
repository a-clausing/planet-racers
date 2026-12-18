// Offline support: the game page is fetched fresh when online (so updates show up),
// everything else (three.js, icons, fonts) is served from cache after the first visit.
const CACHE = 'planet-racers-__BUILD__'; // the deploy stamps this, so each release refreshes the cache
const SHELL = ['./', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png',
  'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  if (new URL(req.url).pathname.endsWith('version.json')) return; // always ask the network for the latest version
  if (req.mode === 'navigate') {
    // each page (the main game and /retro/) is cached under its own address, so offline you get the right game
    e.respondWith(fetch(req).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(req.url.split(/[?#]/)[0], copy)); return r; })
      .catch(() => caches.match(req.url.split(/[?#]/)[0]).then(hit => hit || caches.match('./index.html'))));
    return;
  }
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => {
    if (r.ok || r.type === 'opaque') { const copy = r.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return r;
  })));
});
