// Guarda la app en el celular para que abra sin señal.
const VERSION='casa-v3';
const ARCHIVOS=['./','index.html','config.js','manifest.json','icono-192.png','icono-512.png','icono-180.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(ARCHIVOS.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET'||r.url.includes('script.google.com')||r.url.includes('googleusercontent.com')||r.url.includes('drive.google.com'))return;
  // Con señal: trae lo nuevo y lo guarda. Sin señal: usa lo guardado.
  e.respondWith(fetch(r,{cache:'no-cache'}).then(res=>{
    if(res&&(res.ok||res.type==='opaque')){const copia=res.clone();caches.open(VERSION).then(c=>c.put(r,copia))}
    return res;
  }).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('index.html'))));
});
