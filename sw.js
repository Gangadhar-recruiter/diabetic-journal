// Service worker: lets the journal open instantly and work offline.
// Bump VERSION whenever you upload a new index.html so phones pick up the update.
const VERSION='v1';
const SHELL='journal-shell-'+VERSION, LIBS='journal-libs-v1';
const SHELL_FILES=['./','./index.html','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png','./icons/apple-touch-icon.png'];
const LIB_HOSTS=['cdnjs.cloudflare.com','cdn.jsdelivr.net'];  // pdf.js, tesseract (lab-report reading)

self.addEventListener('install',e=>{
  e.waitUntil(caches.open(SHELL).then(c=>c.addAll(SHELL_FILES)).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('journal-shell-')&&k!==SHELL).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',e=>{
  const req=e.request,url=new URL(req.url);
  if(req.method!=='GET')return;                       // never touch POSTs (e.g. photo analysis API)
  if(url.origin===location.origin){
    // app files: try network first (so updates arrive), fall back to cache when offline
    e.respondWith(fetch(req).then(res=>{
      if(res.ok){const copy=res.clone();caches.open(SHELL).then(c=>c.put(req,copy))}
      return res;
    }).catch(()=>caches.match(req).then(r=>r||(req.mode==='navigate'?caches.match('./index.html'):Response.error()))));
    return;
  }
  if(LIB_HOSTS.includes(url.hostname)){
    // libraries & OCR language data: cache after first use, then work offline
    e.respondWith(caches.open(LIBS).then(c=>c.match(req).then(hit=>hit||fetch(req).then(res=>{if(res.ok||res.type==='opaque')c.put(req,res.clone());return res}))));
  }
});
