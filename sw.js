// Minimaler Service Worker: hält die App-Dateien offline bereit.
// Die Daten selbst kommen live aus Firebase.
// Die Nummer bei jeder Veröffentlichung erhöhen: Daran erkennt die App, dass es ein Update gibt.
const CACHE = "wir-zwei-v41";
const PHOTOS = "wir-zwei-fotos";   // eure Fotos zu Rezepten und Wünschen (siehe app.js), bleiben bei Updates erhalten
const FILES = ["./", "index.html", "styles.css", "app.js", "store.js", "suggestions.js", "week.js", "push.js", "changes.js", "shopping.js", "wishes.js", "links.js", "link.js",
  "firebase-config.js", "vendor/qrcode.js", "vendor/firebase.js", "figures.js", "location.js", "siri.js", "siri-guide.js", "training.js", "trainingquiz.js", "exercise-images.js", "recipes.js", "own-recipes.js", "cooking.js", "cooking2.js", "cooking-cheat.js", "photos.js", "figures/lena.png", "figures/florian.png", "icon-180.png", "icon-192.png"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then(c =>
    c.addAll(FILES.map(f => new Request(f, { cache: "reload" })))));
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then(keys =>
    Promise.all(keys.filter(k => k !== CACHE && k !== PHOTOS).map(k => caches.delete(k)))));
  self.clients.claim();
});

// Netzwerk zuerst (damit Updates sofort ankommen), Cache als Rückfall.
// GitHub Pages erlaubt dem Browser, Dateien 10 Minuten lang ungefragt wiederzuverwenden.
// Deshalb fragt "no-cache" jedes Mal nach, ob es eine neuere gibt, und dieselbe Angabe in der
// Antwort sorgt dafür, dass der Browser auch beim Neuladen wieder hier nachfragt.
// Bilder ändern sich kaum und sind ausgenommen.
async function fresh(request) {
  return revalidated(await fetch(request, { cache: "no-cache" }));
}

function revalidated(res, body = res.body) {
  const headers = new Headers(res.headers);
  headers.set("Cache-Control", "no-cache");
  headers.delete("Content-Encoding");   // GitHub liefert gepackt, hier ist es schon entpackt
  headers.delete("Content-Length");
  return new Response(body, { status: res.status, statusText: res.statusText, headers });
}

// Rückfall ohne Netz. Skripte hinterlassen dabei eine Notiz, damit die App weiß, dass sie
// vielleicht nicht die neueste Version ist (siehe checkForUpdate in app.js).
async function fromCache(request) {
  const res = await caches.match(request);
  if (!res || request.destination === "image") return res;
  if (request.destination !== "script") return revalidated(res);
  return revalidated(res, `${await res.text()}\n;globalThis.loadedFromCache = true;`);
}

self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return;
  // Die Update-Prüfung der App muss den echten Stand sehen, ohne Netz lieber gar keinen.
  if (url.pathname.endsWith("/sw.js")) return;
  e.respondWith(
    (e.request.destination === "image" ? fetch(e.request) : fresh(e.request)).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy));
      return res;
    }).catch(() => fromCache(e.request))
  );
});

// Mitteilungen, siehe cloudflare/worker.js. Safari verlangt, dass jede sofort angezeigt wird.
self.addEventListener("push", (e) => {
  const { title, body, view = "week", change } = e.data.json();
  // Erinnerungen an Matches ersetzen sich, gemeldete Änderungen bleiben alle stehen.
  const tag = change ? `aenderung-${Date.now()}` : "matches";
  e.waitUntil(self.registration.showNotification(title, { body, icon: "icon-192.png", tag, data: { view } }));
});

// Antippen öffnet die passende Ansicht, auch wenn die App schon offen ist.
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  const view = e.notification.data?.view ?? "week";
  e.waitUntil((async () => {
    const [app] = await self.clients.matchAll({ type: "window" });
    if (!app) return self.clients.openWindow(`./#ansicht=${view}`);
    app.postMessage({ view });
    return app.focus();
  })());
});
