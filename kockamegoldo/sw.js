const C='kockamegoldo-a7ca35cc00';
const A=["./", "apple-touch-icon.png", "fonts.css", "fonts/archivo-latin-400-normal.woff2", "fonts/archivo-latin-600-normal.woff2", "fonts/archivo-latin-800-normal.woff2", "fonts/archivo-latin-ext-400-normal.woff2", "fonts/archivo-latin-ext-600-normal.woff2", "fonts/archivo-latin-ext-800-normal.woff2", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "lib/cube.js", "lib/solve.js", "manifest.webmanifest"];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(A)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('kockamegoldo-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=new URL(e.request.url);if(u.origin!==location.origin)return;
  if(e.request.mode==='navigate'){
    // Hálózat elsőként (frissítés), offline esetén a tárolt oldal
    e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put('./',cp));return r}).catch(()=>caches.match('./',{ignoreSearch:true})));
    return;
  }
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)));
});
