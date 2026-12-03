// Pre-cache the main app shell and instructional content for GitHub Pages subpaths.
const CACHE_NAME = 'loop-learn-v1';
const BASE = new URL('./', self.location.href);

const APP_FILES = [
  'index.html', 'getting-started.html', 'tutorial.html', 'practice.html', 'tips.html', 'offline.html',
  'manifest.json', 'assets/css/styles.css',
  'assets/bootstrap/bootstrap.min.css', 'assets/bootstrap/bootstrap.bundle.min.js',
  'assets/js/app.js', 'assets/js/checklist.js', 'assets/js/quiz.js',
  'assets/icons/logo.svg', 'assets/icons/icon-192.png', 'assets/icons/icon-512.png', 'assets/icons/icon-maskable-512.png',
  'assets/illustrations/starting-loop.svg', 'assets/illustrations/chain-stitch.svg',
  'assets/illustrations/basic-stitches.svg', 'assets/illustrations/stitch-anatomy.svg',
  'assets/video/crochet-basics.vtt'
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) =>
    cache.addAll(APP_FILES.map((path) => new URL(path, BASE).href))
  ).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(caches.keys().then((keys) => Promise.all(
    keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
  ).then(() => self.clients.claim())));
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(caches.match(event.request).then((cached) => {
    if (cached) return cached;
    return fetch(event.request).then((response) => {
      if (response && response.ok && response.type === 'basic') {
        const copy = response.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
      }
      return response;
    }).catch(() => {
      if (event.request.mode === 'navigate') {
        return caches.match(new URL('offline.html', BASE).href);
      }
      return Response.error();
    });
  }));
});
