const CACHE_NAME = 'perangkat-ajar-v2';
const ASSETS = [
  './',
  './index.html',
  './manifest.json'
];

// Menginstal dan memaksa Service Worker langsung aktif
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS);
    }).then(() => self.skipWaiting()) // Memaksa langsung aktif
  );
});

// Mengaktifkan SW dan menghapus cache lama jika ada
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
        })
      );
    }).then(() => self.clients.claim()) // Langsung mengontrol halaman
  );
});

// Strategi: Coba ambil dari Cache dulu, jika gagal baru ambil dari Internet
self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((cachedResponse) => {
      return cachedResponse || fetch(e.request);
    }).catch(() => {
      // Jika benar-benar offline dan file tidak ada di cache
      return caches.match('./index.html');
    })
  );
});
