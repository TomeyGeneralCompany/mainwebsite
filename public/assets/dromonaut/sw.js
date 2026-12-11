const CACHE='dromonaut-v1';
const CORE=['./','./index.html','./styles.css','./game.js','./manifest.webmanifest','./assets/icon.svg','./assets/logos/tomey.png','./assets/logos/devoll.png','./assets/logos/chance.png','./assets/logos/computer.png','./assets/logos/fantastic.png','./assets/logos/wgm.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k))))));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(caches.match(e.request).then(cached=>cached||fetch(e.request).then(response=>{const copy=response.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));return response}))))});
