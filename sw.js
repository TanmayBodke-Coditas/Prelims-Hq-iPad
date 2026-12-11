// PRELIMS HQ offline service worker — generated
const CACHE = 'phq-690785acc4ec';
const VERSION = '690785acc4ec';
self.addEventListener('message', (e) => { if (e.data === 'version') e.source && e.source.postMessage({ version: VERSION }); });
const FILES = ["./","assets/KaTeX_AMS-Regular-BQhdFMY1.woff2","assets/KaTeX_Caligraphic-Bold-Dq_IR9rO.woff2","assets/KaTeX_Caligraphic-Regular-Di6jR-x-.woff2","assets/KaTeX_Fraktur-Bold-CL6g_b3V.woff2","assets/KaTeX_Fraktur-Regular-CTYiF6lA.woff2","assets/KaTeX_Main-Bold-Cx986IdX.woff2","assets/KaTeX_Main-BoldItalic-DxDJ3AOS.woff2","assets/KaTeX_Main-Italic-NWA7e6Wa.woff2","assets/KaTeX_Main-Regular-B22Nviop.woff2","assets/KaTeX_Math-BoldItalic-CZnvNsCZ.woff2","assets/KaTeX_Math-Italic-t53AETM-.woff2","assets/KaTeX_SansSerif-Bold-D1sUS0GD.woff2","assets/KaTeX_SansSerif-Italic-C3H0VqGB.woff2","assets/KaTeX_SansSerif-Regular-DDBCnlJ7.woff2","assets/KaTeX_Script-Regular-D3wIWfF6.woff2","assets/KaTeX_Size1-Regular-mCD8mA8B.woff2","assets/KaTeX_Size2-Regular-Dy4dx90m.woff2","assets/KaTeX_Size4-Regular-Dl5lxZxV.woff2","assets/KaTeX_Typewriter-Regular-CO6r4hn1.woff2","assets/diagrams-B1hcRY-f.js","assets/importers-CfYU9cWX.js","assets/index-CMRPH3tr.css","assets/index-DFZKyalw.js","assets/main-C8_vB6_i.css","assets/main-DbruGGcA.js","assets/pdf-BFPy1kdT.js","assets/pdf.worker.min-rsCePomN.mjs","assets/rolldown-runtime-CRPlNszT.js","assets/sql-wasm-browser-Bu87Kycj.wasm","assets/vendor-B1IlpDkq.js","assets/vendor-DMZ4qLFT.css","icons/apple-touch-icon.png","icons/icon-192.png","icons/icon-512.png","index.html","manifest.webmanifest"];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('phq-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
function idbFile(name) {
  return new Promise((res) => {
    const r = indexedDB.open('prelims-hq', 1);
    r.onupgradeneeded = () => { const d = r.result; if (!d.objectStoreNames.contains('kv')) d.createObjectStore('kv'); if (!d.objectStoreNames.contains('files')) d.createObjectStore('files'); };
    r.onerror = () => res(null);
    r.onsuccess = () => { try { const g = r.result.transaction('files').objectStore('files').get(name); g.onsuccess = () => res(g.result || null); g.onerror = () => res(null); } catch { res(null); } };
  });
}
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (url.origin !== location.origin || e.request.method !== 'GET') return;
  const i = url.pathname.lastIndexOf('/att/');
  if (i >= 0) {
    e.respondWith(idbFile(decodeURIComponent(url.pathname.slice(i + 5))).then((b) => (b ? new Response(b, { headers: { 'Content-Type': b.type || 'application/octet-stream' } }) : new Response('Not found', { status: 404 }))));
    return;
  }
  // The page itself (index.html) is fetched from the network first so a new version shows up as soon as
  // it is online; the cached copy is used only when offline. Hashed asset files never change, so cache-first.
  if (e.request.mode === 'navigate' || url.pathname.endsWith('/') || url.pathname.endsWith('/index.html')) {
    e.respondWith(fetch(e.request, { cache: 'no-store' }).then((r) => { if (r.ok) { const c = r.clone(); caches.open(CACHE).then((k) => k.put('./', c)); } return r; }).catch(() => caches.match('./')));
    return;
  }
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((r) => r || fetch(e.request).catch(() => caches.match('./'))));
});
