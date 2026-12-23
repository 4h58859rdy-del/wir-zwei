// Minimaler Service Worker: hält die App-Dateien offline bereit.
// Die Daten selbst kommen live aus Firebase.
const CACHE = "wir-zwei-v27";
const FILES = ["./", "index.html", "styles.css", "app.js", "store.js", "suggestions.js", "links.js",
  "firebase-config.js", "vendor/qrcode.js", "vendor/firebase.js", "figures.js", "location.js", "siri.js", "siri-guide.js", "training.js", "trainingquiz.js", "exercise-images.js", "recipes.js", "cooking.js", "cooking2.js", "cooking-cheat.js", "photos.js", "figures/lena.png", "figures/florian.png", "icon-180.png", "icon-192.png"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then(keys =>
    Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});

// Netzwerk zuerst (damit Updates sofort ankommen), Cache als Rückfall.
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy));
      return res;
    }).catch(() => caches.match(e.request))
  );
});
