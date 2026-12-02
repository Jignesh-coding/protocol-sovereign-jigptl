const CACHE = "sovereign-v7-cache";
const FILES = ["./", "./index.html", "./styles.css", "./data.js", "./engine3d.js", "./app.js", "./manifest.json", "./icon.svg"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener("fetch", e => { if (e.request.method !== "GET" || e.request.url.includes("generativelanguage.googleapis.com")) return; e.respondWith(caches.match(e.request).then(r => r || fetch(e.request))); });