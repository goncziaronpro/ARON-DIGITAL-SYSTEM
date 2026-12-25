const CACHE_NAME = "aron-digital-app-v1";
const APP_SHELL = [
  "./",
  "./index.html",
  "./manifest.json",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-512-maskable.png"
];

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await Promise.allSettled(APP_SHELL.map(path => cache.add(path)));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith("aron-digital-app-") && key !== CACHE_NAME)
      .map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  const request = event.request;
  const url = new URL(request.url);

  // Supabase/auth/API-adatokat soha nem tárolunk a gyorsítótárban.
  if (url.origin !== self.location.origin ||
      /\/(auth|rest|functions|storage)\/v1\//.test(url.pathname) ||
      request.headers.has("authorization") ||
      request.method !== "GET") return;

  // HTML: hálózat az első, offline esetben korábbi oldal.
  if (request.mode === "navigate" || request.destination === "document") {
    event.respondWith((async () => {
      try {
        const response = await fetch(request);
        if (response.ok) {
          const cache = await caches.open(CACHE_NAME);
          cache.put("./index.html", response.clone());
        }
        return response;
      } catch {
        return (await caches.match(request)) ||
          (await caches.match("./index.html")) ||
          new Response("Az alkalmazás offline. A rendeléshez internetkapcsolat szükséges.", {
            headers: {"Content-Type": "text/plain; charset=utf-8"}
          });
      }
    })());
    return;
  }

  // Csak saját, statikus fájlok cache-elhetők.
  if (["style", "script", "image", "font"].includes(request.destination)) {
    event.respondWith((async () => {
      const cached = await caches.match(request);
      if (cached) return cached;
      const response = await fetch(request);
      if (response.ok) {
        const cache = await caches.open(CACHE_NAME);
        cache.put(request, response.clone());
      }
      return response;
    })());
  }
});
