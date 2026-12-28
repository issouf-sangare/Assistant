const CACHE='seance-v6';
const FICHIERS=['./','index.html','manifest.json','icone-192.png','icone-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FICHIERS)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(n=>Promise.all(n.filter(x=>x.startsWith('seance-')&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
// Réseau d'abord, copie locale si hors ligne
self.addEventListener('fetch',e=>{
 const r=e.request;
 if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 e.respondWith(fetch(r).then(rep=>{
  if(rep.ok){const copie=rep.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(r,copie)))}
  return rep;
 }).catch(async()=>(await caches.match(r,{ignoreSearch:true}))||(r.mode==='navigate'?caches.match('index.html'):Response.error())));
});
