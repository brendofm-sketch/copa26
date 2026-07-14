const CACHE_NAME = "album-copa-2026-dynamic-v5-opening-transition";
const CORE_ASSETS = [
  "./", "./index.html", "./album.html", "./css/home.css", "./css/home-transition.css", "./css/base.css", "./css/animations.css", "./css/preview-animations.css", "./css/arrival.css",
  "./js/home.js", "./js/app.js", "./js/dynamic-ui.js", "./assets/hub/album_copa_capa.png",
  "./assets/hub/icone_amigos.png", "./assets/videos/home_background.mp4", "./manifest.webmanifest",
  "./icon-192.png", "./icon-512.png"
];
self.addEventListener("install", event => event.waitUntil(
  caches.open(CACHE_NAME).then(cache => cache.addAll(CORE_ASSETS)).then(() => self.skipWaiting())
));
self.addEventListener("activate", event => event.waitUntil(
  caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key)))).then(() => self.clients.claim())
));
self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  event.respondWith(caches.match(event.request).then(cached => cached || fetch(event.request).then(response => {
    const copy = response.clone();
    caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy));
    return response;
  }).catch(() => event.request.mode === "navigate" ? caches.match("./index.html") : cached)));
});
