/* Championship service worker: sempre busca la versió nova a internet i només fa servir la guardada si no hi ha connexió. */
const CACHE='jok-cache';
const FONTS=/^https:\/\/fonts\.(googleapis|gstatic)\.com\//;
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png','favicon-32.png','icon-maskable-512.png'])).catch(()=>{}))});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{for(const k of await caches.keys())if(k!==CACHE)await caches.delete(k);await self.clients.claim()})())});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 if(u.origin===location.origin){e.respondWith((async()=>{try{const res=await fetch(new Request(r.url,{cache:'no-cache',credentials:'same-origin'}));if(res&&res.ok){const c=await caches.open(CACHE);c.put(r,res.clone())}return res}
  catch(err){const c=await caches.open(CACHE);return (await c.match(r,{ignoreSearch:true}))||(r.mode==='navigate'&&await c.match('index.html'))||Response.error()}})());return}
 if(FONTS.test(r.url)){e.respondWith((async()=>{const c=await caches.open(CACHE),hit=await c.match(r);const net=fetch(r).then(res=>{if(res&&(res.ok||res.type==='opaque'))c.put(r,res.clone());return res}).catch(()=>hit);return hit||net})())}
});
