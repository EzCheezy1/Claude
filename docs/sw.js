// Network first so updates show up right away; cached copy when the gym has no signal.
// App files are always re-checked with GitHub (cache: "no-cache"), so a phone never keeps
// running an old version just because the browser's own cache still had it.
const CACHE = "spotme-v9";
const SHELL = ["./", "index.html", "config.js", "manifest.json", "touch-icon-180.png", "app-icon-192.png", "app-icon-512.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: "reload" })))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  const own = url.origin === location.origin;
  const cacheable = e.request.method === "GET" && (own || url.hostname === "www.gstatic.com" || url.hostname.endsWith("googleapis.com") && url.pathname.startsWith("/css"));
  if (!cacheable) return;
  const net = own ? fetch(url.href, { cache: "no-cache", credentials: "same-origin" }) : fetch(e.request);
  e.respondWith(net.then(res => {
    if (res.ok || res.type === "opaque") { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
    return res;
  }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || (e.request.mode === "navigate" ? caches.match("index.html") : Response.error()))));
});
