const CACHE = 'armada-offline-v25-v050-image-ui';
const PREFIX = 'armada-offline-';
const SOUND_ASSETS = ['./sounds/01.%20Federation%20Ambient%20Theme.mp3', './sounds/02.%20Federation%20Battle%20Theme.mp3', './sounds/03.%20Federation%20Battle%20Theme%202.mp3', './sounds/04.%20Klingon%20Ambient%20Theme.mp3', './sounds/05.%20Klingon%20Battle%20Theme.mp3', './sounds/06.%20Klingon%20Battle%20Theme%202.mp3', './sounds/07.%20Romulan%20Ambient%20Theme.mp3', './sounds/08.%20Romulan%20Battle%20Theme.mp3', './sounds/09.%20Romulan%20Battle%20Theme%202.mp3', './sounds/10.%20Borg%20Ambient%20Theme.mp3', './sounds/11.%20Borg%20Battle%20Theme.mp3', './sounds/12.%20Borg%20Battle%20Theme%202.mp3'];
const LEGACY_MODELS = [
  'klingon/kbattle3.ms3d','klingon/kcruise4.ms3d','klingon/kcruise5.ms3d','klingon/kdestroy2.ms3d','klingon/kfrigate2.ms3d',
  'klingon/kling1x.tga','klingon/kling2x.tga','klingon/kling3x.tga','klingon/kwf1.tga','klingon/kwf2.tga','klingon/ruv1.tga','klingon/ruv2.tga',
  'klingon/Vorcha01.tga','klingon/Vorcha02.tga','klingon/Vorcha03.tga','klingon/Vorcha04.tga',
  'borg/bbattle1.ms3d','borg/bbattle2.ms3d','borg/bbattle3.ms3d','borg/bbattle41701.ms3d',
  'borg/abb2-01.tga','borg/abb2-02.tga','borg/abb2-03.tga','borg/aborg01.tga','borg/aborg02.tga','borg/aborg03.tga','borg/aborg04.tga',
  'borg/armour01.tga','borg/armour02.tga','borg/borgpanels01.tga','borg/borgpanels02.tga',
  'romulan/rspecial1204.ms3d','romulan/raspecial01.tga','romulan/raspecial02.tga'
].map(path => `./legacy-models/${path}`);
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.add('./').then(() => cache.addAll([...SOUND_ASSETS,...LEGACY_MODELS]))).then(() => self.skipWaiting()));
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
