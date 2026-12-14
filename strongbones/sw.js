// Strong Bones offline cache
const CACHE = "strongbones-1.0.0-83b75a81";
const ASSETS = ["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "apple-touch-icon.png", "atkinson-hyperlegible-latin-700-normal.woff2", "fraunces-latin-700-normal.woff2", "atkinson-hyperlegible-latin-400-normal.woff2", "img/chin-tuck_1.jpg", "img/chin-tuck_2.jpg", "img/shoulder-squeeze_1.jpg", "img/shoulder-squeeze_2.jpg", "img/wall-stand_1.jpg", "img/wall-stand_2.jpg", "img/back-lift_1.jpg", "img/back-lift_2.jpg", "img/sit-to-stand_1.jpg", "img/sit-to-stand_2.jpg", "img/heel-raise_1.jpg", "img/heel-raise_2.jpg", "img/side-leg_1.jpg", "img/side-leg_2.jpg", "img/leg-back_1.jpg", "img/leg-back_2.jpg", "img/mini-squat_1.jpg", "img/mini-squat_2.jpg", "img/wall-pushup_1.jpg", "img/wall-pushup_2.jpg", "img/step-up_1.jpg", "img/step-up_2.jpg", "img/march_1.jpg", "img/march_2.jpg", "img/one-leg_1.jpg", "img/one-leg_2.jpg", "img/tandem-stand_1.jpg", "img/tandem-stand_2.jpg", "img/heel-toe-walk_1.jpg", "img/heel-toe-walk_2.jpg", "img/weight-shift_1.jpg", "img/weight-shift_2.jpg"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("strongbones-") && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return;
  // network-first for the page (so updates arrive), cache fallback when offline
  if (e.request.mode === "navigate") {
    e.respondWith(fetch(e.request).then(r => { const cp = r.clone(); caches.open(CACHE).then(c => c.put("index.html", cp)); return r; })
      .catch(() => caches.match("index.html", {ignoreSearch: true})));
    return;
  }
  e.respondWith(caches.match(e.request, {ignoreSearch: true}).then(r => r || fetch(e.request)));
});
