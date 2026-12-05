const CACHE = 'charlotte-v1';
const ASSETS = [
  '/', '/index.html', '/manifest.json', '/sw.js',
  '/css/styles.css', '/js/course.js', '/js/speech.js', '/js/app.js',
  '/assets/charlotte.png'
];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).catch(() => {}));
  self.skipWaiting();
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))));
  self.skipWaiting();
});
self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((r) =>
      r || fetch(e.request).then((resp) => {
        if (e.request.url.startsWith(location.origin) && resp.ok) {
          const cp = resp.clone();
          caches.open(CACHE).then((c) => c.put(e.request, cp));
        }
        return resp;
      }).catch(() => caches.match('/'))
    )
  );
});
