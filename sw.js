const CACHE_NAME = "expense-app-v1";
const urlsToCache = [
  "/expense-tracker/",
  "/expense-tracker/index.html",
  "/expense-tracker/manifest.json"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(urlsToCache))
  );
});

self.addEventListener("fetch", event => {
  event.respondWith(
    caches.match(event.request).then(response => response || fetch(event.request))
  );
});