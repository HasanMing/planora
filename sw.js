const version='planora-web-9274ba9e1bd1'
const files=['./','./index.html','./app.js','./styles.css','./minimal.css','./workspace.css','./manifest.webmanifest',...['logo.svg','180.png','192.png','512.png','1024.png','lake.png','latin.woff2','cyrillic.woff2'].map(n=>'./assets/'+n)]
self.addEventListener('install',event=>event.waitUntil(caches.open(version).then(c=>c.addAll(files))))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const name of await caches.keys())if(name.startsWith('planora-')&&name!==version)await caches.delete(name)
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET'||!event.request.url.startsWith(self.registration.scope))return
 event.respondWith(caches.open(version).then(async cache=>(await cache.match(event.request,{ignoreSearch:true}))||fetch(event.request)))
})
