self.oninstall=()=>self.skipWaiting()
self.onactivate=e=>e.waitUntil(self.registration.unregister())