const C='compagnon-v11-6',A=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','diag.html'],KEEP=['cdn-libs','tiles'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(A)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&!KEEP.includes(x)&&!/webllm/i.test(x)).map(x=>caches.delete(x)))));self.clients.claim()});
async function trim(c){const k=await c.keys();if(k.length>1500)for(const x of k.slice(0,k.length-1500))await c.delete(x)}
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
 if(u.origin===location.origin){e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(C).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request)));return}
 if(u.hostname==='tile.openstreetmap.org'){e.respondWith(caches.open('tiles').then(async c=>{const hit=await c.match(e.request.url);if(hit)return hit;try{const n=await fetch(new Request(e.request.url,{mode:'cors',credentials:'omit'}));if(n.ok){c.put(e.request.url,n.clone());trim(c)}return n}catch(x){return hit||Response.error()}}));return}
 if(u.hostname==='cdn.jsdelivr.net'){e.respondWith(caches.open('cdn-libs').then(c=>c.match(e.request).then(r=>r||fetch(e.request).then(n=>{c.put(e.request,n.clone());return n}))))}});
