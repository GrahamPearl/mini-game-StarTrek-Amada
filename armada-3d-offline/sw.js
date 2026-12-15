const CACHE = 'armada-offline-v21-v046-audiotacticalui';
const PREFIX = 'armada-offline-';
const SOUND_ASSETS = ['./sounds/01.%20Federation%20Ambient%20Theme.mp3', './sounds/02.%20Federation%20Battle%20Theme.mp3', './sounds/03.%20Federation%20Battle%20Theme%202.mp3', './sounds/04.%20Klingon%20Ambient%20Theme.mp3', './sounds/05.%20Klingon%20Battle%20Theme.mp3', './sounds/06.%20Klingon%20Battle%20Theme%202.mp3', './sounds/07.%20Romulan%20Ambient%20Theme.mp3', './sounds/08.%20Romulan%20Battle%20Theme.mp3', './sounds/09.%20Romulan%20Battle%20Theme%202.mp3', './sounds/10.%20Borg%20Ambient%20Theme.mp3', './sounds/11.%20Borg%20Battle%20Theme.mp3', './sounds/12.%20Borg%20Battle%20Theme%202.mp3'];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.add('./').then(() => cache.addAll(SOUND_ASSETS))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(key => key.startsWith(PREFIX) && key !== CACHE).map(key => caches.delete(key))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return;
  event.respondWith(caches.match(event.request).then(hit => {
    if (hit) return hit;
    return fetch(event.request).then(response => {
      if (!response.ok) return response;
      const cachedResponse = response.clone();
      return caches.open(CACHE)
        .then(cache => cache.put(event.request, cachedResponse))
        .then(() => response)
        .catch(() => response);
    }).catch(() => caches.match('./'));
  }));
});
