/* SPORIUM EKOSİSTEMİ çevrimdışı önbellek (önbellek adı eski sürümlerle uyum için rankara- ile başlar) */
const C = 'rankara-5.1';
const FILES = ['./', './index.html', './manifest.webmanifest', './icon-180.png', './icon-192.png', './icon-512.png', './vendor/html2canvas.min.js', './vendor/jspdf.umd.min.js', './vendor/fonts/rubik-latin-wght-normal.woff2', './vendor/fonts/rubik-latin-ext-wght-normal.woff2', './vendor/fonts/inter-latin-wght-normal.woff2', './vendor/fonts/inter-latin-ext-wght-normal.woff2', './kalp.html', './vendor/kalp/three.module.min.js', './vendor/kalp/RoomEnvironment.js', './vendor/kalp/a5c.json', './vendor/kalp/kesit.jpg', './vendor/kalp/trabekul.jpg'];
/* cache: 'reload' tarayıcının HTTP önbelleğini atlar; yoksa yeni sürüm eski index.html ile kurulabiliyordu */
self.addEventListener('install', (e) => { e.waitUntil(caches.open(C).then((c) => c.addAll(FILES.map((u) => new Request(u, { cache: 'reload' }))))); self.skipWaiting(); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== C).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((r) => r || fetch(e.request).catch(() => (e.request.mode === 'navigate' ? caches.match('./index.html') : Response.error()))));
});
