// Film Lab & Darkroom
const CACHE='analoglab-public-2.9.3-shell-v1';
const shell=new URL('index.html',self.registration.scope).href;
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(c=>c.add(shell))));
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url);
 if(event.request.method!=='GET'||event.request.mode!=='navigate'||url.origin!==self.location.origin||!url.href.startsWith(self.registration.scope))return;
 event.respondWith(fetch(event.request).catch(async()=>{const c=await caches.open(CACHE);return (await c.match(shell))||Response.error();}));
});
