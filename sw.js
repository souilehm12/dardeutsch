/* يجعل الموقع يعمل بدون إنترنت. الشبكة أولا لكي تصل التحديثات مباشرة، والنسخة المخزنة عند انقطاعها. */
const C = "dardeutsch-1";
const FILES = ["./", "index.html", "css/style.css", "js/app.js", "js/data-a1.js", "js/data-a2.js", "js/data-b1.js", "js/data-exam.js", "icon.svg", "manifest.webmanifest"];
self.addEventListener("install", e => { e.waitUntil(caches.open(C).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const font = /fonts\.(googleapis|gstatic)\.com$/.test(new URL(e.request.url).hostname);
  if (!font && !e.request.url.startsWith(self.location.origin)) return;
  const net = () => fetch(e.request).then(r => { if (r.ok) { const copy = r.clone(); caches.open(C).then(c => c.put(e.request, copy)); } return r; });
  e.respondWith(font ? caches.match(e.request).then(r => r || net()) : net().catch(() => caches.match(e.request, { ignoreSearch: true })));
});
