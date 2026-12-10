// Offline cache so the app still opens without internet.
// Only the app shell and static files are cached. Account pages and /api are never cached.
const CACHE = "safebuddy-v9";
const ASSETS = ["/app", "/static/css/styles.css", "/static/js/i18n.js", "/static/js/i18n-extra.js", "/static/js/risk.js",
  "/static/js/app.js", "/static/icons/icon.svg", "/static/icons/cat-ranger.svg", "/static/manifest.webmanifest"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))));
  self.clients.claim();
});

// Network first, fall back to cache.
self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin || !ASSETS.includes(url.pathname)) return;
  e.respondWith(
    fetch(e.request)
      .then((res) => {
        if (res.ok && !res.redirected) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(url.pathname, copy)); }
        return res;
      })
      .catch(() => caches.match(url.pathname))
  );
});
