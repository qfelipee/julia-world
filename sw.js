/* Service worker do Julia World.
   - Arquivos do jogo (HTML, JS, CSS): rede primeiro, cache como reserva (funciona offline e pega atualizações).
   - Imagens, ícones e fontes: cache primeiro.
   - Uma versão nova fica "esperando" até a pessoa tocar em Atualizar (o jogo mostra o aviso). */
importScripts('version.js');
const C = 'julia-world-' + self.JW_VERSAO;
const ASSETS = ['./', './index.html', './styles.css', './game.js', './extras.js', './titulo.js', './musica.js', './cartinhas.js', './pwa.js', './version.js',
  './manifest.webmanifest', './icon.svg', './icon-192.png', './icon-512.png', './icon-maskable-512.png', './apple-touch-icon.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(C).then((c) => c.addAll(ASSETS.map((u) => new Request(u, { cache: 'reload' })))));
});

self.addEventListener('message', (e) => { if (e.data === 'SKIP_WAITING') self.skipWaiting(); });

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('julia-world-') && k !== C).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});

const ehCodigo = (url) => url.origin === location.origin && /(\/|\.html|\.js|\.css|\.webmanifest)$/.test(url.pathname);

self.addEventListener('fetch', (e) => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const url = new URL(r.url);
  if (ehCodigo(url)) {
    e.respondWith(
      fetch(r, { cache: 'no-cache' })
        .then((res) => { if (res && res.ok) { const cp = res.clone(); caches.open(C).then((c) => c.put(r, cp)); } return res; })
        .catch(() => caches.match(r, { ignoreSearch: true }).then((hit) => hit || caches.match('./index.html'))),
    );
    return;
  }
  e.respondWith(
    caches.match(r).then((hit) => hit || fetch(r).then((res) => {
      if (res && (res.ok || res.type === 'opaque')) { const cp = res.clone(); caches.open(C).then((c) => c.put(r, cp)); }
      return res;
    }).catch(() => hit)),
  );
});
