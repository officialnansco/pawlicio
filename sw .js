// Pawlicio zonder internet: altijd eerst de nieuwste versie, anders de bewaarde
const V='pawlicio';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||q.mode!=='navigate'||/\/privacy(\.html)?$/.test(new URL(q.url).pathname))return;
 e.respondWith(fetch(q).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(V).then(c=>c.put('spel',k)))}return r}).catch(async()=>(await (await caches.open(V)).match('spel'))||Response.error()))});
