const V="prepa-2c2e0bb4",F=["./", "07c3c732.woff2", "17ef8a06.woff2", "4a2043af.woff2", "7abf4482.woff2", "acf24d76.woff2", "eb4f3727.woff2", "icon-180.png", "icon-192.png", "icon-512.png", "manifest.webmanifest"];
self.addEventListener("install",e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:"reload"})))).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!="GET"||new URL(r.url).origin!=location.origin)return;
 e.respondWith(caches.open(V).then(c=>c.match(r.mode=="navigate"?"./":r,{ignoreSearch:true})).then(m=>m||fetch(r)))});
