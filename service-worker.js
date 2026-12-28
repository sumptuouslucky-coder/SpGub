/* SpGub PWA service worker — shell cache v3 */
const CACHE_PREFIX = "spgub-";
const CACHE_NAME = "spgub-shell-v4";
const APP_SHELL = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./assets/icons/spgub-icon-192.png",
  "./assets/icons/spgub-icon-512.png",
  "./assets/icons/spgub-icon-maskable-512.png",
  "./assets/spgub-human-connections.png",
  "./assets/spgub-world-network.png",
  "./assets/spgub-community-action.png",
  "./assets/spgub-global-circle.png"
];

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    // Cache the essential shell first. Optional artwork is cached individually so one
    // missing/temporarily unavailable image cannot prevent the PWA from installing.
    await cache.addAll(APP_SHELL.slice(0, 6));
    await Promise.all(APP_SHELL.slice(6).map(async path => {
      try { await cache.add(path); } catch (error) { /* optional image: skip safely */ }
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  // Leave Firebase, Google identity and Firestore requests on their normal network path.
  if (/firebase|googleapis|identitytoolkit|firestore|gstatic/i.test(url.hostname + url.pathname)) return;

  if (request.mode === "navigate") {
    event.respondWith((async () => {
      try {
        const response = await fetch(request);
        if (response && response.ok) {
          const cache = await caches.open(CACHE_NAME);
          await cache.put("./index.html", response.clone());
        }
        return response;
      } catch (error) {
        return (await caches.match("./index.html")) || (await caches.match("./")) || Response.error();
      }
    })());
    return;
  }

  // Cache-first for same-origin static resources, then update the cache from network.
  event.respondWith((async () => {
    const cached = await caches.match(request);
    if (cached) return cached;
    try {
      const response = await fetch(request);
      if (response && response.ok && response.type === "basic") {
        const cache = await caches.open(CACHE_NAME);
        await cache.put(request, response.clone());
      }
      return response;
    } catch (error) {
      return cached || Response.error();
    }
  })());
});
