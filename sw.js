/* SPORIUM EKOSİSTEMİ çevrimdışı önbellek (önbellek adı eski sürümlerle uyum için rankara- ile başlar) */
const C = 'rankara-6.2';
const OC = 'sporium-ocr-1'; /* okuma programı ve modeller: büyük olduğu için ilk kullanımda indirilir, sürüm değişince silinmez */
const FILES = ['./', './index.html', './manifest.webmanifest', './icon-180.png', './icon-192.png', './icon-512.png', './vendor/html2canvas.min.js', './vendor/jspdf.umd.min.js', './vendor/fonts/rubik-latin-wght-normal.woff2', './vendor/fonts/rubik-latin-ext-wght-normal.woff2', './vendor/fonts/inter-latin-wght-normal.woff2', './vendor/fonts/inter-latin-ext-wght-normal.woff2', './kalp.html', './vendor/kalp/three.module.min.js', './vendor/kalp/kalp.jpg', './vendor/fonts/fira-sans-latin-300-normal.woff2', './vendor/fonts/fira-sans-latin-ext-300-normal.woff2', './vendor/fonts/fira-sans-latin-400-normal.woff2', './vendor/fonts/fira-sans-latin-ext-400-normal.woff2', './vendor/fonts/fira-sans-latin-600-normal.woff2', './vendor/fonts/fira-sans-latin-ext-600-normal.woff2', './vendor/fonts/fira-sans-latin-700-normal.woff2', './vendor/fonts/fira-sans-latin-ext-700-normal.woff2', './vendor/fonts/fira-sans-latin-800-normal.woff2', './vendor/fonts/fira-sans-latin-ext-800-normal.woff2'];
/* cache: 'reload' tarayıcının HTTP önbelleğini atlar; yoksa yeni sürüm eski index.html ile kurulabiliyordu */
self.addEventListener('install', (e) => { e.waitUntil(caches.open(C).then((c) => c.addAll(FILES.map((u) => new Request(u, { cache: 'reload' }))))); self.skipWaiting(); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== C && k !== OC).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  if (new URL(e.request.url).pathname.includes('/vendor/ocr/')) { e.respondWith(caches.open(OC).then((c) => c.match(e.request, { ignoreSearch: true }).then((r) => r || fetch(e.request).then((res) => { if (res.ok) c.put(e.request, res.clone()); return res; })))); return; }
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((r) => r || fetch(e.request).catch(() => (e.request.mode === 'navigate' ? caches.match('./index.html') : Response.error()))));
});
