// Hält die Oberfläche offline bereit und fragt online immer nach der neuesten Fassung. Daten von GitHub werden nie zwischengespeichert.
const V='kimd-bd4aa0588c',D=['./','index.html','manifest.webmanifest','symbol-192.png','schrift/archivo.woff2'];
addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(D)).then(()=>skipWaiting()))});
addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('kimd-')&&x!=V).map(x=>caches.delete(x)))).then(()=>clients.claim()))});
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin||u.pathname.endsWith('/fassung.txt'))return;
  e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const k=r.clone();caches.open(V).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))))});
