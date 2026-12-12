const CACHE='nexus3d-v18';
const FILES=['./','./index.html','./manifest.webmanifest','./logo.jpg','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./apple-touch-icon.png',
 './bedroom2_model.js','./lib/three.module.js','./lib/controls/OrbitControls.js','./lib/loaders/GLTFLoader.js','./lib/utils/BufferGeometryUtils.js','./lib/RoomEnvironment.js','./lib/controls/TransformControls.js','./lib/libs/meshopt_decoder.module.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
// network first (so updates show), fall back to cache when offline
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||e.request.url.includes('/audio/'))return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok&&new URL(e.request.url).origin===location.origin){const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c));}return r;}).catch(()=>caches.match(e.request,{ignoreSearch:true})));});
