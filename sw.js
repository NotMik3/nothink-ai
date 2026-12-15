/* Nothink AI PWA Service Worker — v5.64 (Instalable 100% + Network-First con respaldo offline) */
const SHELL_CACHE = "nothink-shell-v564";
const CORE_FILES = ["./", "./index.html", "./manifest.json", "./icon-192.png?v=3", "./icon-512.png?v=3"];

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
  const isVersionedAsset = url.searchParams.has("v") && /\.(css|js|png|svg|webp)$/i.test(url.pathname);
  e.respondWith(
    fetch(e.request, { cache: isVersionedAsset ? "default" : "no-store" })
      .then((res) => {
        if (res && res.ok && (e.request.mode === "navigate" || isVersionedAsset)) {
          const copy = res.clone();
          caches.open(SHELL_CACHE).then((c) => c.put(e.request, copy)).catch(() => {});
        }
        return res;
      })
      .catch(() => caches.match(e.request).then((hit) => hit || caches.match("./index.html")))
  );
});
