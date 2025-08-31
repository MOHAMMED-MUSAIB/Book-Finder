const sw = self as unknown as ServiceWorkerGlobalScope;
const CACHE = 'book-finder-v1';
const API_PREFIX = 'https://openlibrary.org/search.json';


sw.addEventListener('install', (e) => {
sw.skipWaiting();
e.waitUntil(caches.open(CACHE).then((c) => c.addAll(['/','/index.html'])));
});


sw.addEventListener('activate', (e) => {
e.waitUntil(sw.clients.claim());
});


sw.addEventListener('fetch', (e) => {
const url = new URL(e.request.url);
const isAPI = url.href.startsWith(API_PREFIX);
const isCover = url.hostname === 'covers.openlibrary.org';


if (isAPI || isCover) {
e.respondWith(
caches.open(CACHE).then(async (cache) => {
const cached = await cache.match(e.request);
const fetchPromise = fetch(e.request)
.then((res) => {
cache.put(e.request, res.clone());
return res;
})
.catch(() => cached || Promise.reject('offline'));
return cached || fetchPromise;
})
);
}
});