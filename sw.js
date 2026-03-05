// Kira Bira Service Worker
const CACHE_NAME = 'kirabira-v2';
const ASSETS = [
    '/',
    '/index.html',
    '/style.css',
    '/js/assets.js',
    '/js/scenes.js',
    '/js/character.js',
    '/js/drag.js',
    '/js/ai-designer.js',
    '/js/ui.js',
    '/js/game.js',
    '/manifest.json',
    '/assets/icon.svg',
];

// Install - cache assets
self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => cache.addAll(ASSETS))
            .then(() => self.skipWaiting())
    );
});

// Activate - clean old caches
self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then(keys =>
            Promise.all(
                keys.filter(key => key !== CACHE_NAME)
                    .map(key => caches.delete(key))
            )
        ).then(() => self.clients.claim())
    );
});

// Fetch - serve from cache, fallback to network
self.addEventListener('fetch', (event) => {
    event.respondWith(
        caches.match(event.request)
            .then(cached => cached || fetch(event.request))
            .catch(() => {
                if (event.request.destination === 'document') {
                    return caches.match('/index.html');
                }
            })
    );
});
