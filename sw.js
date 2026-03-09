// Kira Bira Service Worker
const CACHE_NAME = 'kirabira-v5';
const ASSETS = [
    '/',
    '/index.html',
    '/style.css?v=5',
    '/js/assets.js?v=5',
    '/js/scenes.js?v=5',
    '/js/world-map.js?v=5',
    '/js/buildings.js?v=5',
    '/js/navigation.js?v=5',
    '/js/character.js?v=5',
    '/js/drag.js?v=5',
    '/js/ai-designer.js?v=5',
    '/js/ui.js?v=5',
    '/js/game.js?v=5',
    '/manifest.json',
    '/assets/icon.svg',
];

// Install - cache assets, skip waiting immediately
self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => cache.addAll(ASSETS))
            .then(() => self.skipWaiting())
    );
});

// Activate - clean ALL old caches and claim clients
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

// Fetch - NETWORK FIRST, fallback to cache
self.addEventListener('fetch', (event) => {
    event.respondWith(
        fetch(event.request)
            .then(response => {
                // Update cache with fresh copy
                const clone = response.clone();
                caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
                return response;
            })
            .catch(() => caches.match(event.request))
    );
});
