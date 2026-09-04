/* VALORA 360° — service worker isolado desta PWA.
   Escopo: somente os arquivos estaticos deste GitHub Pages.
   Nunca intercepta script.google.com e nunca apaga cache de outros projetos. */
const PREFIXO = 'valora-360-hml-pwa-';
const CACHE = PREFIXO + 'v3';
const ESTATICOS = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './manifest.webmanifest',
  './icons/icon-180.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ESTATICOS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((nomes) => Promise.all(
      // Remove SOMENTE versoes antigas desta PWA. Caches de outros projetos
      // nao comecam com o prefixo e sao preservados.
      nomes.filter((n) => n.startsWith(PREFIXO) && n !== CACHE).map((n) => caches.delete(n))
    )).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // Fora da origem desta PWA (inclusive script.google.com): nao intercepta.
  if (url.origin !== self.location.origin) return;
  if (!url.pathname.startsWith(new URL('./', self.location).pathname)) return;

  e.respondWith(
    caches.match(req).then((hit) => hit || fetch(req).then((resp) => {
      if (resp && resp.ok && resp.type === 'basic') {
        const copia = resp.clone();
        caches.open(CACHE).then((c) => c.put(req, copia));
      }
      return resp;
    }).catch(() => caches.match('./index.html')))
  );
});
