const CACHE='nexus3d-v15';
const FILES=['./','./index.html','./manifest.webmanifest','./logo.jpg','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./apple-touch-icon.png',
 './bedroom2_model.js','./lib/three.module.js','./lib/controls/OrbitControls.js','./lib/loaders/GLTFLoader.js','./lib/utils/BufferGeometryUtils.js','./lib/RoomEnvironment.js','./audio/f2_s00.mp3','./audio/f2_s01.mp3','./audio/f2_s02.mp3','./audio/f2_s03.mp3','./audio/f2_s04.mp3','./audio/f2_s05.mp3','./audio/f2_s06.mp3','./audio/f2_s07.mp3','./audio/f2_s08.mp3','./audio/f2_s09.mp3','./audio/f2_s10.mp3','./audio/f2_s11.mp3','./audio/f2_s12.mp3','./audio/music_calm.mp3','./audio/music_energetic.mp3'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
// network first (so updates show), fall back to cache when offline
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok&&new URL(e.request.url).origin===location.origin){const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c));}return r;}).catch(()=>caches.match(e.request,{ignoreSearch:true})));});
