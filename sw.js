/* قیمت‌چاپ — Service Worker for offline use */
const VERSION = "v0.1.0-1";
const APP_CACHE = `gheymat-chap-app-${VERSION}`;
const RUNTIME_CACHE = `gheymat-chap-runtime-${VERSION}`;

// Local files: paths are relative to this file, so it works on GitHub Pages sub-paths.
const APP_SHELL = [
  "./",
  "./index.html",
  "./style.css",
  "./script.js",
  "./pwa.js",
  "./vendor/JsBarcode.all.min.js",
  "./manifest.webmanifest",
  "./assets/dari-community-logo.png",
  "./assets/favicon.ico",
  "./assets/favicon-16x16.png",
  "./assets/favicon-32x32.png",
  "./assets/apple-touch-icon.png",
  "./assets/android-chrome-192x192.png",
  "./assets/android-chrome-512x512.png"
];

// Web font stylesheet, cached so the Vazirmatn font works offline after the first visit.
const EXTERNAL = [
  "https://fonts.googleapis.com/css2?family=Vazirmatn:wght@400;500;600;700;800&display=swap"
];

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const appCache = await caches.open(APP_CACHE);
    await appCache.addAll(APP_SHELL);
    const runtime = await caches.open(RUNTIME_CACHE);
    // External files must not break install if the network is flaky.
    await Promise.all(EXTERNAL.map((url) =>
      fetch(url, { mode: "cors" })
        .then((res) => res.ok && runtime.put(url, res))
        .catch(() => {})
    ));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys
      .filter((key) => key.startsWith("gheymat-chap-") && key !== APP_CACHE && key !== RUNTIME_CACHE)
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

  // Google Fonts: cache first, they rarely change.
  if (["fonts.googleapis.com", "fonts.gstatic.com"].includes(url.hostname)) {
    event.respondWith(cacheFirst(request, RUNTIME_CACHE));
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

async function cacheFirst(request, cacheName) {
  const cache = await caches.open(cacheName);
  const cached = await cache.match(request);
  if (cached) return cached;
  try {
    const res = await fetch(request);
    if (res && (res.ok || res.type === "opaque")) cache.put(request, res.clone());
    return res;
  } catch (_) {
    return Response.error();
  }
}
