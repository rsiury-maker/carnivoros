// Guarda a página no tablet para funcionar sem internet. Os DADOS não passam por aqui: ficam no navegador do aparelho.
const C='carn-v1',FILES=['./','./index.html','./manifest.json','./icone-192.png','./icone-512.png','./Leia-me.html'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
// rede primeiro (pega versão nova quando há internet), cache quando está sem internet
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('./index.html'))))});