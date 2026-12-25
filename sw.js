/* 새 버전은 인터넷에서 먼저 받고, 인터넷이 없으면 저장해 둔 것으로 연다 */
const NAME = 'maeul-study-v2';
const FILES = ['./', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(NAME).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('maeul-study-') && n !== NAME).map(n => caches.delete(n)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const u = new URL(e.request.url), mine = u.origin === location.origin, font = u.hostname === 'cdn.jsdelivr.net';
  if (!mine && !font) return;
  const keep = r => { if (r && (r.ok || r.type === 'opaque')) { const c = r.clone(); e.waitUntil(caches.open(NAME).then(x => x.put(e.request, c))); } return r; };
  if (font) { e.respondWith(caches.match(e.request).then(h => h || fetch(e.request).then(keep))); return; }
  e.respondWith(fetch(e.request).then(keep).catch(() => caches.match(e.request, { ignoreSearch: true }).then(h => h || (e.request.mode === 'navigate' ? caches.match('./') : Response.error()))));
});
