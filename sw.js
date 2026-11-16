const CACHE_NAME = 'sul-expedition-v2';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './places_1.js',
  './places_2.js',
  './relatos_1.js',
  './relatos_2.js',
  './relatos_3.js',
  './relatos_4.js',
  './relatos_5.js',
  './relatos_6.js',
  './relatos_7.js',
  './relatos_8.js',
  './relatos_9.js',
  './relatos_10.js'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(
      keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))
    ))
  );
  self.clients.claim();
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(cached => cached || fetch(event.request))
  );
});