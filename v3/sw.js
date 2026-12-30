const cacheName='akis3-6'
self.oninstall=e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(['./','./peer.js','./qr.js','./scan.js','./app.webmanifest','./icon192.png','./icon512.png'])).then(()=>self.skipWaiting()))
self.onactivate=e=>e.waitUntil(Promise.all([self.clients.claim(),caches.delete('akis3-5')]))
self.onfetch=e=>{
 if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return
 e.respondWith(fetch(e.request).catch(()=>caches.match(e.request.mode==='navigate'?self.registration.scope:e.request,{ignoreSearch:true})))
}


