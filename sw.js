// Service worker del RincÃ³n (versiÃ³n con login): siempre intenta la red primero para que las
// actualizaciones lleguen al mÃ³vil, y usa la copia guardada solo sin conexiÃ³n.
// Si aÃ±ades un archivo nuevo, aÃ±Ã¡delo a esta lista y sube el nÃºmero de CACHE.
const CACHE = 'itziar-login-v38';
const BASE = ['./',
  './1-primaria/comun/busca.html',
  './1-primaria/comun/cuentos.html',
  './1-primaria/comun/ingles.html',
  './1-primaria/comun/juegos.html',
  './1-primaria/comun/mas.html',
  './1-primaria/comun/micurso.html',
  './1-primaria/comun/pintar.html',
  './1-primaria/cuentos.js',
  './1-primaria/juegos.js',
  './2-primaria/comun/busca.html',
  './2-primaria/comun/cuentos.html',
  './2-primaria/comun/ingles.html',
  './2-primaria/comun/juegos.html',
  './2-primaria/comun/mas.html',
  './2-primaria/comun/micurso.html',
  './2-primaria/comun/pintar.html',
  './2-primaria/cuentos.js',
  './2-primaria/juegos.js',
  './3-primaria/comun/busca.html',
  './3-primaria/comun/cuentos.html',
  './3-primaria/comun/ingles.html',
  './3-primaria/comun/juegos.html',
  './3-primaria/comun/mas.html',
  './3-primaria/comun/micurso.html',
  './3-primaria/comun/pintar.html',
  './3-primaria/cuentos.js',
  './3-primaria/juegos.js',
  './4-primaria/comun/busca.html',
  './4-primaria/comun/cuentos.html',
  './4-primaria/comun/ingles.html',
  './4-primaria/comun/juegos.html',
  './4-primaria/comun/mas.html',
  './4-primaria/comun/micurso.html',
  './4-primaria/comun/pintar.html',
  './4-primaria/cuentos.js',
  './4-primaria/juegos.js',
  './5-primaria/comun/busca.html',
  './5-primaria/comun/cuentos.html',
  './5-primaria/comun/ingles.html',
  './5-primaria/comun/juegos.html',
  './5-primaria/comun/mas.html',
  './5-primaria/comun/micurso.html',
  './5-primaria/comun/pintar.html',
  './5-primaria/cuentos.js',
  './5-primaria/juegos.js',
  './6-primaria/comun/micurso.html',
  './icon-192.png',
  './icon-512.png',
  './index.html',
  './comun/taller.html',
  './infantil/taller.js',
  './1-primaria/taller.js',
  './2-primaria/taller.js',
  './3-primaria/taller.js',
  './4-primaria/taller.js',
  './5-primaria/taller.js',
  './6-primaria/taller.js',
  './infantil/comun/busca.html',
  './infantil/comun/cuentos.html',
  './infantil/comun/2%20a%C3%B1os.html',
  './infantil/comun/3%20a%C3%B1os.html',
  './infantil/comun/4%20a%C3%B1os.html',
  './infantil/comun/5%20a%C3%B1os.html',
  './infantil/comun/infantil%202.html',
  './infantil/comun/infantil%203.html',
  './infantil/comun/infantil%204.html',
  './infantil/comun/infantil%205.html',
  './infantil/comun/micurso.html',
  './infantil/comun/pintar.html',
  './infantil/micurso.js',
  './infantil/manifest.webmanifest',
  './infantil/icon-192.png',
  './infantil/icon-512.png',
  './infantil/cuentos.js',
  './infantil/infantil.html',
  './manifest.json',
  './nube.js',
  './valenciano/valenciano.html'
];

self.addEventListener('install', e => {
  // cada archivo por separado: si uno falla, los demÃ¡s se guardan igual
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(BASE.map(u => c.add(u).catch(() => {})))));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(ks => Promise.all(ks.filter(k => k.startsWith('itziar-login-') && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(
    fetch(r)
      .then(res => {
        if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(r, copy)); }
        return res;
      })
      .catch(() => caches.match(r, { ignoreSearch: true }).then(m => m || (r.mode === 'navigate' ? caches.match('./index.html') : new Response('', { status: 504 }))))
  );
});









