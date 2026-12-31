const CACHE_NAME = 'autonomia- 'v' + ([int]const CACHE_NAME = 'autonomia-v1';
const ASSETS = ['./index.html', './manifest.json', './icon.svg'];
self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE_NAME).then((c) => c.addAll(ASSETS))));
self.addEventListener('fetch', (e) => e.respondWith(caches.match(e.request).then((r) => r || fetch(e.request))));
.Groups[1].Value + 1) ';
const ASSETS = ['./index.html', './manifest.json', './icon.svg'];
self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE_NAME).then((c) => c.addAll(ASSETS))));
self.addEventListener('fetch', (e) => e.respondWith(caches.match(e.request).then((r) => r || fetch(e.request))));
