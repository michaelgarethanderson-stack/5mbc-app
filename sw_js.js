var CACHE = '5mbc-v1';
var FILES = [
  '/5mbc-app/',
  '/5mbc-app/index.html',
  '/5mbc-app/manifest.json'
];

self.addEventListener('install', function(e) {
  e.waitUntil(
    caches.open(CACHE).then(function(c) {
      return c.addAll(FILES);
    })
  );
});

self.addEventListener('activate', function(e) {
  e.waitUntil(
    caches.keys().then(function(keys) {
      return Promise.all(
        keys.filter(function(k) { return k !== CACHE; })
            .map(function(k) { return caches.delete(k); })
      );
    })
  );
});

self.addEventListener('fetch', function(e) {
  e.respondWith(
    caches.match(e.request).then(function(cached) {
      return cached || fetch(e.request).then(function(response) {
        return caches.open(CACHE).then(function(c) {
          c.put(e.request, response.clone());
          return response;
        });
      }).catch(function() {
        return caches.match('/5mbc-app/index.html');
      });
    })
  );
});
