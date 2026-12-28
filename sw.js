self.addEventListener('install',e=>e.waitUntil(caches.open('gp1').then(c=>c.addAll(['./','manifest.json','icon-192.png']))));
self.addEventListener('fetch',e=>{if(e.request.method==='GET')e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)))});
