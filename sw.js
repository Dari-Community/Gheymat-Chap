/* قیمت‌چاپ — Service Worker for offline use */
// Change this name whenever files change so installed apps pick up the update.
const APP_CACHE = "gheymat-chap-app-4";

// Local files: paths are relative to this file, so it works on GitHub Pages sub-paths.
const APP_SHELL = [
  "./",
  "./index.html",
  "./style.css",
  "./i18n.js",
  "./script.js",
  "./pwa.js",
  "./manifest.webmanifest",
  "./vendor/JsBarcode.all.min.js",
  "./vendor/fonts/Vazirmatn-wght.woff2",
  "./assets/gheymat-chap-mark.png",
  "./assets/gheymat-chap-logo.svg",
  "./assets/dari-community-mark.png",
  "./assets/favicon.ico",
  "./assets/favicon-16x16.png",
  "./assets/favicon-32x32.png",
  "./assets/apple-touch-icon.png",
  "./assets/android-chrome-192x192.png",
  "./assets/android-chrome-512x512.png",
  "./assets/maskable-512x512.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const appCache = await caches.open(APP_CACHE);
    await appCache.addAll(APP_SHELL);
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys
      .filter((key) => key.startsWith("gheymat-chap-") && key !== APP_CACHE)
      .map((key) => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;
  const url = new URL(request.url);

  // Page navigations: network first so updates show up, cached page when offline.
  if (request.mode === "navigate") {
    event.respondWith((async () => {
      try {
        const fresh = await fetch(request);
        const cache = await caches.open(APP_CACHE);
        cache.put("./index.html", fresh.clone());
        return fresh;
      } catch (_) {
        return (await caches.match("./index.html")) || (await caches.match("./")) || Response.error();
      }
    })());
    return;
  }

  // Same-origin files: serve from cache, refresh in the background.
  if (url.origin === self.location.origin) {
    event.respondWith(staleWhileRevalidate(request, APP_CACHE));
    return;
  }

});

async function staleWhileRevalidate(request, cacheName) {
  const cache = await caches.open(cacheName);
  const cached = await cache.match(request, { ignoreSearch: true });
  const network = fetch(request)
    .then((res) => { if (res && res.ok) cache.put(request, res.clone()); return res; })
    .catch(() => null);
  return cached || (await network) || Response.error();
}

