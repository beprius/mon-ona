/* Service worker: permet jugar sense connexió.
 * Les dades de l'Ona són a IndexedDB/localStorage i NO es toquen mai des d'aquí:
 * actualitzar l'aplicació només canvia els fitxers en memòria cau. */
const VERSION = 'om-v1.6.2';
const ASSETS = [
  './', 'index.html', 'manifest.webmanifest', 'css/main.css',
  'js/config.js', 'js/core/util.js', 'js/core/schema.js', 'js/core/storage.js', 'js/core/store.js', 'js/core/cloud.js', 'js/vendor/supabase.js', 'js/core/speech.js', 'js/core/sound.js', 'js/core/adaptive.js', 'js/core/rewards.js',
  'js/content/english.js', 'js/content/catalan.js', 'js/content/math.js', 'js/content/curriculum.js',
  'js/ui/viz.js', 'js/engine/gen-english.js', 'js/engine/gen-math.js', 'js/engine/gen-reading.js', 'js/engine/session.js',
  'js/ui/mascot.js', 'js/ui/fx.js', 'js/ui/core.js', 'js/ui/widgets.js',
  'js/screens/activity.js', 'js/screens/home.js', 'js/screens/media.js', 'js/screens/rewards.js', 'js/screens/parents.js', 'js/games/minigames.js', 'js/app.js',
  'assets/fonts/fredoka-latin-500-normal.woff2', 'assets/fonts/fredoka-latin-600-normal.woff2', 'assets/fonts/fredoka-latin-700-normal.woff2', 'assets/fonts/fredoka-latin-ext-600-normal.woff2',
  'assets/fonts/andika-latin-400-normal.woff2', 'assets/fonts/andika-latin-700-normal.woff2',
  'assets/icons/icon.svg', 'assets/icons/icon-192.png', 'assets/icons/icon-512.png',
];

self.addEventListener('install', (e) => {
  // cache: 'reload' → baixa sempre els fitxers del servidor, no de la memòria cau del navegador
  // (GitHub Pages diu al navegador que els guardi 10 minuts i, si no, la versió nova podria quedar amb fitxers antics).
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(ASSETS.map((u) => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith('om-') && k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});

// Xarxa primer per a l'HTML (per rebre actualitzacions) i memòria cau primer per a la resta.
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  // js/config.js també va xarxa primer: així un canvi de configuració arriba de seguida.
  const isHTML = req.mode === 'navigate' || req.destination === 'document' || new URL(req.url).pathname.endsWith('/js/config.js');
  if (isHTML) {
    e.respondWith(fetch(req).then((res) => { const copy = res.clone(); caches.open(VERSION).then((c) => c.put(req, copy)); return res; }).catch(() => caches.match(req).then((r) => r || (req.mode === 'navigate' ? caches.match('index.html') : Response.error()))));
    return;
  }
  e.respondWith(caches.match(req).then((hit) => hit || fetch(req).then((res) => {
    if (res.ok) { const copy = res.clone(); caches.open(VERSION).then((c) => c.put(req, copy)); }
    return res;
  })));
});
