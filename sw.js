// Permette di installare Passa e aprirla anche con rete debole. Usa sempre la versione online, se c'e'.
const NOME = 'passa-1', FILE = ['./', 'manifest.webmanifest', 'icona-192.png', 'icona-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(NOME).then(c => c.addAll(FILE))); self.skipWaiting(); });
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.endsWith('album.html')) return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const copia = r.clone(); e.waitUntil(caches.open(NOME).then(c => c.put(e.request, copia))); }
    return r;
  }).catch(() => caches.match(e.request).then(r => r || caches.match('./'))));
});
