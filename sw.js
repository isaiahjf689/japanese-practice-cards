// VERSION and FILES are filled in at deploy time (scripts/stamp.mjs, run by the Pages workflow)
// from a hash of the site's files, so every deploy is a new version and installed copies update on their own.
const STAMPED_VERSION = '__VERSION__';
const STAMPED_FILES = ['__FILES__'];
const VERSION = STAMPED_VERSION.startsWith('__') ? 'practice-cards-branch' : STAMPED_VERSION;
const FILES = STAMPED_FILES[0] === '__FILES__' ? ['./', 'index.html', 'sets.json', 'words.json', 'manifest.webmanifest'] : STAMPED_FILES;
// Third-party hosts whose files are safe to cache (fonts). Everything else always goes straight to the network.
const CACHE_HOSTS = ['fonts.googleapis.com', 'fonts.gstatic.com'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// Site files: network first (so updates show up right away), cache as offline fallback.
// Fonts: cache first (they never change at a pinned URL).
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  const own = url.origin === self.location.origin;
  if (e.request.method !== 'GET' || !(own || CACHE_HOSTS.includes(url.hostname))) return;
  if (own && url.pathname.endsWith('/version.json')) return; // update check: always straight to the network
  const save = res => {
    if (res.ok || res.type === 'opaque') { const copy = res.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); }
    return res;
  };
  if (own) {
    e.respondWith(fetch(e.request.mode === 'navigate' ? new Request(e.request.url, { cache: 'no-cache', credentials: 'same-origin' }) : new Request(e.request, { cache: 'no-cache' })).then(save).catch(() =>
      caches.match(e.request, { ignoreSearch: true }).then(hit => hit ||
        (e.request.mode === 'navigate' ? caches.match('index.html') : Response.error()))));
  } else {
    e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request).then(save)));
  }
});
