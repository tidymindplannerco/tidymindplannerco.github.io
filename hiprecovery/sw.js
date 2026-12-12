// Hip Recovery offline cache
const CACHE = "hiprecovery-1.0.0-29c8bdbc";
const ASSETS = ["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "apple-touch-icon.png", "atkinson-hyperlegible-latin-700-normal.woff2", "fraunces-latin-700-normal.woff2", "atkinson-hyperlegible-latin-400-normal.woff2", "img/ankle-pumps_1.jpg", "img/ankle-pumps_2.jpg", "img/quad-set_1.jpg", "img/quad-set_2.jpg", "img/glute-set_1.jpg", "img/glute-set_2.jpg", "img/heel-slide_1.jpg", "img/heel-slide_2.jpg", "img/heel-slide_3.jpg", "img/bed-abduction_1.jpg", "img/bed-abduction_2.jpg", "img/short-arc_1.jpg", "img/short-arc_2.jpg", "img/straight-leg_1.jpg", "img/straight-leg_2.jpg", "img/seated-knee_1.jpg", "img/seated-knee_2.jpg", "img/seated-heel-toe_1.jpg", "img/seated-heel-toe_2.jpg", "img/standing-knee-raise_1.jpg", "img/standing-knee-raise_2.jpg", "img/standing-abduction_1.jpg", "img/standing-abduction_2.jpg", "img/standing-extension_1.jpg", "img/standing-extension_2.jpg", "img/standing-knee-bend_1.jpg", "img/standing-knee-bend_2.jpg", "img/heel-raise_1.jpg", "img/heel-raise_2.jpg", "img/mini-squat_1.jpg", "img/mini-squat_2.jpg", "img/step-up_1.jpg", "img/step-up_2.jpg", "img/walking_1.jpg", "img/walking_2.jpg"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("hiprecovery-") && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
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
