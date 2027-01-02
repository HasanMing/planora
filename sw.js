const version='planora-web-a4d207dfdd55'
const files=['./','./index.html','./app.js','./styles.css','./minimal.css','./workspace.css','./manifest.webmanifest',...['logo.svg','180.png','192.png','512.png','1024.png','lake.png','latin.woff2','cyrillic.woff2'].map(n=>'./assets/'+n)]
files.push('./studio.css','./assets/math.js','./week.css','./daily.css','./board.css','./assets/supabase.js','./calendar.css')
files.push('./mobile.css','./assets/pair.png')
files.push('./assets/ural.svg','./inside.css','./assets/pdf.js','./assets/pdf.worker.js','./assets/unzip.js',)
files.push('./resources.css')
files.push('./notebook.css')
files.push('./platform.css')
files.push('./life.css')
files.push('./growth.css')
files.push('./hub.css')
files.push('./goals.css')
files.push('./journal.css')
files.push('./study.css')
files.push('./focus.css')
files.push('./assets/puter.js','./sync.css')
self.addEventListener('install',event=>event.waitUntil(caches.open(version).then(c=>c.addAll(files.map(f=>new Request(f,{cache:'reload'}))))))
self.addEventListener('message',event=>{
 if(event.data!=='check-offline'||!event.ports[0])return
 event.waitUntil((async()=>{
  const cache=await caches.open(version)
  const cached=new Set((await cache.keys()).map(r=>r.url))
  const missing=files.filter(f=>!cached.has(new URL(f,self.registration.scope).href))
  event.ports[0].postMessage({total:files.length,missing:missing.length})
 })())
})
self.addEventListener('notificationclick',event=>{
 event.notification.close()
 event.waitUntil((async()=>{
  const list=await self.clients.matchAll({type:'window',includeUncontrolled:true})
  const target=list.find(c=>c.url.startsWith(self.registration.scope))
  if(target){await target.focus();target.postMessage({type:'reminders'})}
  else await self.clients.openWindow(self.registration.scope+'?reminders=1')
 })())
})
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const name of await caches.keys())if(name.startsWith('planora-')&&name!==version)await caches.delete(name)
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET'||!event.request.url.startsWith(self.registration.scope))return
 event.respondWith(caches.open(version).then(async cache=>(await cache.match(event.request,{ignoreSearch:true}))||fetch(event.request)))
})
