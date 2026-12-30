// Saves the whole app on the phone so it opens with no internet. The name changes with every new build.
const CACHE='signs-ffa270290d',FILES=['./', 'signs.js', 'steps.js', 'clips.js', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'overpass-400.woff2', 'overpass-600.woff2', 'overpass-800.woff2'];
addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('signs-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{if(e.request.method==='GET'&&new URL(e.request.url).origin===location.origin)e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});
