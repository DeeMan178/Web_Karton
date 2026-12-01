// Картонтоль — service worker: работа без интернета и установка как приложение.
// Стратегия «сначала сеть, при сбое — кэш»: при наличии связи всегда свежая версия,
// без связи открывается последняя сохранённая.

var CACHE = 'kartontol-v1';

var FILES = [
    './',
    'index.html',
    'manifest.json',
    'icon.svg'
];

self.addEventListener('install', function (event) {
    self.skipWaiting();
    event.waitUntil(
        caches.open(CACHE).then(function (cache) {
            return Promise.all(FILES.map(function (url) {
                return cache.add(url).catch(function () { /* файла нет — не страшно */ });
            }));
        })
    );
});

self.addEventListener('activate', function (event) {
    event.waitUntil(
        caches.keys().then(function (keys) {
            return Promise.all(keys.filter(function (k) { return k !== CACHE; })
                .map(function (k) { return caches.delete(k); }));
        }).then(function () { return self.clients.claim(); })
    );
});

self.addEventListener('fetch', function (event) {
    if (event.request.method !== 'GET') return;

    event.respondWith(
        fetch(event.request).then(function (response) {
            if (response && response.ok) {
                var copy = response.clone();
                caches.open(CACHE).then(function (cache) { cache.put(event.request, copy); });
            }
            return response;
        }).catch(function () {
            return caches.match(event.request).then(function (hit) {
                if (hit) return hit;
                // Открытие приложения с иконки (запрос папки) -> отдаём страницу из кэша
                return caches.match('index.html');
            });
        })
    );
});
