// Service worker mínimo: permite instalar la app y que abra sin internet.
// Páginas y manifiesto: red primero (para ver siempre la última versión); resto: caché primero.
const CACHE = "pomodoro-v2";
const CORE = ["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "apple-touch-icon.png", "icon.svg"];
self.addEventListener("install", (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener("activate", (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", (e) => {
  const req = e.request; if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  const isDoc = req.mode === "navigate" || /\.(html|webmanifest)$/.test(new URL(req.url).pathname);
  if (isDoc) {
    e.respondWith(fetch(req).then((r) => { const cp = r.clone(); caches.open(CACHE).then((c) => c.put(req, cp)); return r; }).catch(() => caches.match(req).then((m) => m || caches.match("index.html"))));
  } else {
    e.respondWith(caches.match(req, { ignoreSearch: true }).then((m) => m || fetch(req).then((r) => { if (r.ok && r.status === 200) { const cp = r.clone(); caches.open(CACHE).then((c) => c.put(req, cp)); } return r; })));
  }
});

// Aviso de versión nueva aunque la app esté cerrada (Chrome en Android, app instalada): comprueba cada cierto tiempo.
let knownVer = null;
self.addEventListener("message", (e) => { if (e.data && e.data.ver) knownVer = e.data.ver; });
self.addEventListener("periodicsync", (e) => {
  if (e.tag !== "check-update") return;
  e.waitUntil((async () => {
    try {
      const t = await (await fetch("index.html?u=" + Date.now(), { cache: "no-store" })).text();
      const m = t.match(/id="ver">([^<]+)</);
      if (m && knownVer && m[1] !== knownVer) await self.registration.showNotification("Pomodoro", { body: "Hay una versión nueva. Toca para actualizar.", icon: "icon-192.png", badge: "icon-192.png", tag: "pomodoro-update" });
    } catch {}
  })());
});
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((cs) => {
    if (cs.length) { cs[0].focus(); return cs[0].navigate(cs[0].url); }
    return self.clients.openWindow("./");
  }));
});
