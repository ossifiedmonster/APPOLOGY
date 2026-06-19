const CACHE_NAME = 'my-apology-app-v1';
const urlsToCache = [
  '/index.html',
  // Add paths to your CSS and JS files here if they are separate
  // e.g., '/style.css', '/script.js'
];

// Install the service worker
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(urlsToCache))
  );
});

// Fetch from cache first, then network
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => response || fetch(event.request))
  );
});