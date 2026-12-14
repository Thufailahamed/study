const shell = "study-offline-v2";

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(shell).then((cache) => cache.addAll(["/offline.html", "/mark.svg"])));
});
self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((key) => key.startsWith("study-offline-") && key !== shell).map((key) => caches.delete(key)));
    await self.clients.claim();
  })());
});
self.addEventListener("fetch", (event) => {
  if (event.request.mode !== "navigate" || new URL(event.request.url).origin !== self.location.origin) return;
  event.respondWith(fetch(event.request).catch(async () => {
    const cache = await caches.open(shell);
    const fallback = await cache.match("/offline.html");
    // Asset servers can canonicalize .html URLs. A navigation needs a fresh, non-redirected response.
    return fallback
      ? new Response(fallback.body, { headers: { "Content-Type": "text/html; charset=utf-8" } })
      : new Response("Reconnect to open your study space.", { status: 503, headers: { "Content-Type": "text/plain; charset=utf-8" } });
  }));
});
