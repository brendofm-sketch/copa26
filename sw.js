const CACHE_NAME = "album-copa-2026-dynamic-v10-cloudflare-route";
const CORE_ASSETS = [
  "./", "./index.html", "./album.html", "./css/home.css?v=6", "./css/home-transition.css?v=8",
  "./css/base.css", "./css/animations.css?v=6", "./css/preview-animations.css?v=6", "./css/arrival.css?v=7", "./css/professional.css?v=9",
  "./js/home.js?v=8", "./js/app.js", "./js/dynamic-ui.js?v=9", "./assets/hub/album_copa_capa.png", "./assets/hub/album_aberto.png",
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
  const requestUrl = new URL(event.request.url);
  const navigationFallback = /\/album(?:\.html)?$/.test(requestUrl.pathname) ? "./album.html" : "./index.html";
  const liveFirst = event.request.mode === "navigate" || ["document", "script", "style"].includes(event.request.destination);
  if (liveFirst) {
    event.respondWith(fetch(event.request).then(response => {
      const copy = response.clone();
      caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy));
      return response;
    }).catch(() => caches.match(event.request).then(cached => cached || caches.match(event.request.mode === "navigate" ? navigationFallback : event.request))));
    return;
  }
  event.respondWith(caches.match(event.request).then(cached => cached || fetch(event.request).then(response => {
    const copy = response.clone();
    caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy));
    return response;
  })));
});
