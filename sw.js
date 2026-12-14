/* Nothink AI PWA Service Worker — v5.50 (HTML siempre en vivo + caché inteligente para CSS/JS versionados ?v=) */
self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return;
  const isVersionedAsset = url.searchParams.has("v") && /\.(css|js|png|svg|webp)$/i.test(url.pathname);
  e.respondWith(fetch(e.request, { cache: isVersionedAsset ? "default" : "no-store" }));
});
