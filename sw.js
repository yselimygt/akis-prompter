const name='akis-main-7',scope=self.registration.scope
self.oninstall=e=>e.waitUntil(caches.open(name).then(c=>c.addAll(['./','./peer.js','./qr.js','./scan.js','./app.webmanifest','./icon192.png','./icon512.png','./mask.png','./pdf.mjs','./worker.mjs','./zip.js','./word.js','./licenses.txt'])).then(()=>self.skipWaiting()))
self.onactivate=e=>e.waitUntil(Promise.all([self.clients.claim(),caches.delete('akis-main-6')]))
self.onfetch=e=>{
 const req=e.request
 if(req.method!=='GET'||!req.url.startsWith(scope))return
 e.respondWith(fetch(req).catch(()=>caches.match(req.mode==='navigate'?scope:req,{ignoreSearch:true})))
}