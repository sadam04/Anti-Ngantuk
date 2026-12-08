const V='ngantuk-v2',CORE=['./icons/icon-192.png','./icons/icon-512.png','./manifest.json'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))));self.clients.claim()});
// Halaman: network-first (selalu ambil versi terbaru). Model & library: cache-first (bisa offline).
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
const own=new URL(r.url).origin===location.origin;
if(r.mode==='navigate'||(own&&/\.(html|js)$/.test(new URL(r.url).pathname))){
e.respondWith(fetch(r).then(x=>{const c=x.clone();caches.open(V).then(h=>h.put(r,c));return x}).catch(()=>caches.match(r).then(h=>h||caches.match('./index.html'))));return}
e.respondWith(caches.match(r).then(h=>h||fetch(r).then(x=>{if(x.status===200){const c=x.clone();caches.open(V).then(h=>h.put(r,c))}return x})))});
