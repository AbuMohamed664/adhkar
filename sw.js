const C="adhkar-v2",Q="adhkar-quran",F=["./","index.html","manifest.json","icon-192.png","icon-512.png"];
const EXT=["api.alquran.cloud","fonts.googleapis.com","fonts.gstatic.com"];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:"reload"})))))});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!=C&&n!=Q).map(n=>caches.delete(n)))).then(()=>clients.claim())));
self.addEventListener("fetch",e=>e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{
if(res.ok&&EXT.includes(new URL(e.request.url).hostname)){const copy=res.clone();e.waitUntil(caches.open(Q).then(c=>c.put(e.request,copy)))}return res}))));
self.addEventListener("notificationclick",e=>{e.notification.close();e.waitUntil(clients.matchAll({type:"window"}).then(w=>w[0]?w[0].focus():clients.openWindow("./")))});
