const CACHE_NAME = 'kelasku-bloom-v1.8';
const assets = [
  '/',
  '/index.html',
  '/manifest.json',
  'https://fonts.googleapis.com/css2?family=Caveat:wght=600;700&family=Nunito:wght=400;600;700&family=Poppins:wght=400;500;600;700&display=swap',
  'https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4',
  'https://cdn.jsdelivr.net/npm/chart.js',
  'https://unpkg.com/lucide@latest'
];

// Proses Install & Simpan Aset (Dibuat lebih kebal error)
self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      // Menggunakan map agar jika ada 1 link gagal/lewat, aplikasi tidak macet total
      return Promise.all(
        assets.map(url => {
          return cache.add(url).catch(err => console.log('Gagal menyimpan aset:', url, err));
        })
      );
    })
  );
});

// Proses Mengambil Data saat Offline
self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(res => {
      // Jika ada di memori hp (cache), pakai itu. Jika tidak, ambil dari internet.
      return res || fetch(e.request).catch(() => {
        // Antisipasi jika font/tailwind gagal dimuat saat offline
        if (e.request.mode === 'navigate') {
          return caches.match('/index.html');
        }
      });
    })
  );
});
