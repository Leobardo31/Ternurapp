self.addEventListener('install', event => {
    event.waitUntil(
        caches.open('mi-pwa-cache').then(cache => {
            return cache.addAll([
                '/',
                'index.html',
                'gustos.html'
            ]);
        })
    );
    console.log('Service Worker instalando');
});

self.addEventListener('fetch', event => {
    event.respondWiht(
        caches.match(event.request)
        .then(respuesta => respuesta || fetch(event.request))
    );
});