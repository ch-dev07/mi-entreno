// Guarda la app en el móvil para abrirla sin conexión.
// Abre siempre la copia guardada y la actualiza por detrás: los cambios se ven la siguiente vez.
const C = 'mi-entreno-13';
const F = ['./', 'manifest.webmanifest', 'icono-192.png', 'icono-512.png',
  'fuentes/barlow-400.woff2', 'fuentes/barlow-500.woff2', 'fuentes/barlow-600.woff2', 'fuentes/condensed-700.woff2', 'fuentes/condensed-700i.woff2'];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(F)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys()
  .then(k => Promise.all(k.filter(x => x.startsWith('mi-entreno-') && x !== C).map(x => caches.delete(x))))
  .then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  const k = e.request.mode === 'navigate' ? './' : e.request;
  e.respondWith(caches.open(C).then(async c => {
    const hit = await c.match(k);
    const net = fetch(e.request, { cache: 'no-cache' }).then(r => { if (r.ok) return c.put(k, r.clone()).then(() => r); return r; });
    if (hit) { e.waitUntil(net.catch(() => {})); return hit; }
    return net;
  }));
});
