self.addEventListener('install', function(e) {
  e.waitUntil(
    caches.open('kanji-papa').then(function(cache) {
      return cache.addAll([
        'index.html',
        'style.css',
        'app.js',
        'kanji_papa_vocabulaire.json'
      ]);
    })
  );
});

self.addEventListener('fetch', function(e) {
  e.respondWith(
    caches.match(e.request).then(function(response) {
      return response || fetch(e.request);
    })
  );
});
