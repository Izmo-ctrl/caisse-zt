// Ouvre la page même si Internet est lent : réseau d'abord, copie gardée sinon. Aucun chiffre n'est gardé ici
const N='zt-1',F=['./','manifest.json','icone-192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(l=>Promise.all(l.filter(k=>k!==N).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;
 e.respondWith((async()=>{const c=await caches.open(N),cle=q.mode==='navigate'?'./':q,garde=c.match(cle),
  net=fetch(q).then(r=>{if(r.ok)c.put(cle,r.clone());return r});net.catch(()=>{});
  const vite=await Promise.race([net.catch(()=>null),new Promise(r=>setTimeout(r,2500))]);return vite||await garde||net})())});
