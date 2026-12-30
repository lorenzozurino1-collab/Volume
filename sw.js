// Tiene l'app disponibile senza internet. Tocca solo la propria memoria, non quella di altre app.
const C='radici-app-6',F=['./','manifest.json','icona.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('radici-app-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return;
const key=r.mode==='navigate'?'./':r;
e.respondWith(fetch(r.url,{cache:'no-cache'}).then(x=>{if(x.ok){const y=x.clone();e.waitUntil(caches.open(C).then(c=>c.put(key,y)))}return x}).catch(()=>caches.open(C).then(c=>c.match(key)).then(x=>x||Response.error())))});
