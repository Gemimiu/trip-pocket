const key='trippocket-2',base=self.registration.scope
self.addEventListener('install',e=>e.waitUntil(caches.open(key).then(c=>c.addAll(['./','./index.html','./app.webmanifest','./icon.svg'].map(path=>new Request(new URL(path,base),{cache:'reload'})))).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',e=>{
 if(!e.request.url.startsWith(base)||e.request.method!=='GET')return
 e.respondWith(caches.open(key).then(async c=>(await c.match(e.request,{ignoreSearch:true}))||fetch(e.request)))
})
