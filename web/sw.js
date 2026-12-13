// Offline cache: keeps the app, the world outline data and every map tile you have viewed.
const CACHE = 'fieldmap-v1';
const TILES = 'fieldmap-tiles';
const CORE = ['./', './index.html', './manifest.webmanifest', './data/countries-50m.json',
  './icon-180.png', './icon-192.png', './icon-512.png', './favicon-32.png', './favicon.ico'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(
    keys.filter(k => k !== CACHE && k !== TILES).map(k => caches.delete(k)))));
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Map tiles: use the saved copy if there is one, otherwise download and save it.
  if (url.hostname === 'basemap.nationalmap.gov') {
    e.respondWith(caches.open(TILES).then(c => c.match(req.url).then(hit => hit ||
      fetch(req).then(res => {
        if (res.ok || res.type === 'opaque') c.put(req.url, res.clone());
        return res;
      }))));
    return;
  }

  // The app itself: answer from the cache straight away and refresh it in the background.
  e.respondWith(
    caches.match(req, {ignoreSearch: req.mode === 'navigate'}).then(hit => {
      const net = fetch(req).then(res => {
        if (res.ok || res.type === 'opaque') {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(req, copy));
        }
        return res;
      }).catch(() => hit || (req.mode === 'navigate' ? caches.match('./index.html') : Response.error()));
      return hit || net;
    })
  );
});
