// CPro Karawaci service worker.
// Raise VERSI on every release so phones drop the old files.
const VERSI = 'cpro-v2';
const FILE_DASAR = [
  './', 'index.html', 'manifest.json', 'sop.md',
  'img/logo-gms.png', 'img/icons/icon-192.png', 'img/icons/apple-touch-icon.png',
  'img/seragam-pria.jpg', 'img/seragam-wanita.jpg',
  'img/uvbox-1.jpg', 'img/uvbox-2.jpg', 'img/uvbox-3.jpg',
  'img/mic-sanitizer.jpg', 'img/mic-spray.jpg', 'img/elektronik-gel.jpg', 'img/elektronik-lap.jpg'
];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(VERSI).then(function (c) { return c.addAll(FILE_DASAR); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (nama) {
    return Promise.all(nama.filter(function (n) { return n !== VERSI; }).map(function (n) { return caches.delete(n); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener('fetch', function (e) {
  const req = e.request;
  const url = new URL(req.url);
  // Only this site's own files. Apps Script (schedule data), fonts and maps always go to the internet.
  if (req.method !== 'GET' || url.origin !== self.location.origin) return;

  // The page itself: newest version first, saved copy only when offline
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then(function (res) {
      const salin = res.clone();
      caches.open(VERSI).then(function (c) { c.put('index.html', salin); });
      return res;
    }).catch(function () { return caches.match('index.html'); }));
    return;
  }

  // The SOP text: newest version first, saved copy only when offline
  if (url.pathname.slice(-6) === 'sop.md') {
    e.respondWith(fetch(req).then(function (res) {
      if (res.ok) { const salin = res.clone(); caches.open(VERSI).then(function (c) { c.put(req, salin); }); }
      return res;
    }).catch(function () { return caches.match(req); }));
    return;
  }

  // Images and other files: saved copy first, refreshed in the background
  e.respondWith(caches.match(req).then(function (simpan) {
    const baru = fetch(req).then(function (res) {
      if (res.ok) { const salin = res.clone(); caches.open(VERSI).then(function (c) { c.put(req, salin); }); }
      return res;
    }).catch(function () { return simpan; });
    return simpan || baru;
  }));
});
