const key='urdmc-pages-v7', files=['./','index.html','app.js?v=7','games.js','latest.json','urawa.png','manifest.webmanifest?v=6','icon192.png?v=6','icon512.png?v=6','apple.png?v=6'].map(p=>new URL(p,self.registration.scope).href)
self.oninstall=e=>e.waitUntil(caches.open(key).then(c=>c.addAll(files)).then(()=>self.skipWaiting()))
self.onactivate=e=>e.waitUntil(self.clients.claim())
self.onfetch=e=>{
 if(e.request.method!=='GET'||!files.includes(e.request.url))return
 e.respondWith((async()=>{const c=await caches.open(key);try{const r=await fetch(e.request);if(r.ok)await c.put(e.request,r.clone());return r}catch{return c.match(e.request)}})())
}
