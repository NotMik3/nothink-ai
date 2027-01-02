/* Nothink AI PWA Service Worker — v6.4 (Catálogo + Editor en vivo unificados · Taller independiente) */
const SHELL_CACHE = "nothink-shell-v640";
const CORE_FILES = ["./", "./index.html", "./catalog.css?v=6.4", "./catalog.js?v=6.4", "./catalog-editor.css?v=6.4", "./catalog-editor.js?v=6.4", "./admin.html", "./manifest.json", "./manifest-admin.json", "./icon-192.png?v=3", "./icon-512.png?v=3"];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(SHELL_CACHE).then((c) => c.addAll(CORE_FILES).catch(() => {}))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== SHELL_CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return;
  const isOwnAsset = e.request.mode === "navigate" || /\.(html|css|js|json|png|svg|webp)$/i.test(url.pathname);
  const fallbackPage = /admin\.html$/i.test(url.pathname) ? "./admin.html" : (/editor\.html$/i.test(url.pathname) ? "./editor.html" : "./index.html");
  e.respondWith(
    fetch(e.request, { cache: "no-store" })
      .then((res) => {
        if (res && res.ok && isOwnAsset) {
          const copy = res.clone();
          caches.open(SHELL_CACHE).then((c) => c.put(e.request, copy)).catch(() => {});
        }
        return res;
      })
      .catch(() => caches.match(e.request).then((hit) => hit || caches.match(fallbackPage)))
  );
});
