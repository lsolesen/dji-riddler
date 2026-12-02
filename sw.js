// sw.js – PWA Service Worker til Skygger på Vinterholdet
const CACHE_NAME = 'vinterholdet-pwa-v1';
const PRECACHE_URLS = [
    './',
    './index.html',
    './manifest.webmanifest',
    './favicon.ico',
    './icon-192.png',
    './icon-512.png',
    './apple-touch-icon.png'
];

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then((cache) => cache.addAll(PRECACHE_URLS).catch(() => {}))
            .then(() => self.skipWaiting())
    );
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then((keys) =>
            Promise.all(
                keys
                    .filter((key) => key !== CACHE_NAME)
                    .map((key) => caches.delete(key))
            )
        ).then(() => self.clients.claim())
    );
});

self.addEventListener('fetch', (event) => {
    const req = event.request;

    // Kun GET-kald på samme domæne håndteres
    if (req.method !== 'GET') return;
    const url = new URL(req.url);
    if (url.origin !== self.location.origin) return;

    // Vigtigt til iOS Safari: Lad altid browseren håndtere video/MP4 og Range-requests direkte
    if (req.headers.has('range') || url.pathname.endsWith('.mp4')) {
        return;
    }

    // Network-First: Hent altid friskeste version, men fald tilbage på cache ved manglende dækning i skoven
    event.respondWith(
        fetch(req)
            .then((res) => {
                if (res && res.status === 200 && res.type === 'basic') {
                    const copy = res.clone();
                    caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
                }
                return res;
            })
            .catch(() =>
                caches.match(req).then((cached) => cached || caches.match('./index.html'))
            )
    );
});
