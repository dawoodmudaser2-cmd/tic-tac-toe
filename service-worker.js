const CACHE_NAME = 'ttt-pro-v1';
const ASSETS = [
  '/',
  '/index.html',
  '/css/style.css',
  '/css/animations.css',
  '/css/themes.css',
  '/css/responsive.css',
  '/js/app.js',
  '/js/game.js',
  '/js/ai.js',
  '/js/timer.js',
  '/js/sound.js',
  '/js/storage.js',
  '/js/settings.js',
  '/js/leaderboard.js',
  '/js/achievements.js',
  '/js/statistics.js',
  '/js/animations.js'
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(r => r || fetch(e.request))
  );
});
