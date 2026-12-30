// Hält die Oberfläche offline bereit und fragt online immer nach der neuesten Fassung. Daten von GitHub werden nie zwischengespeichert.
const V='kimd-c04e863360',D=['./','index.html','manifest.webmanifest','symbol-192.png',...['barlow-400','barlow-600','barlow-800','condensed-600','condensed-700','condensed-800'].map(x=>`schrift/${x}.woff2`)];
addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(D)).then(()=>skipWaiting()))});
addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('kimd-')&&x!=V).map(x=>caches.delete(x)))).then(()=>clients.claim()))});
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin||u.pathname.endsWith('/fassung.txt'))return;
  e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const k=r.clone();caches.open(V).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))))});
