/* app instalável — guarda TODOS os arquivos do app para abrir sem internet */
const CACHE='app-my4i3nkb';
const TUDO=["./","./Cesta-de-Ideias-22-12-D (1).html","./sk-app.webmanifest","./sk-icone-192.png","./sk-icone-512.png"];
const INICIO='./Cesta-de-Ideias-22-12-D (1).html';
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>Promise.all(TUDO.map(u=>c.add(u).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE&&k.startsWith('app-')).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.indexOf('/api/')>=0)return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||(e.request.mode==='navigate'?caches.match(INICIO).then(x=>x||caches.match('./')):Response.error()))))});
