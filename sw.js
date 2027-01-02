// Garde toute l'appli sur le téléphone. VERSION est écrite par outils/version.py : la changer déclenche la mise à jour.
const VERSION="874a248be3",SONS="9658a16cbb",CACHE="da-"+VERSION,CSONS="da-sons-"+SONS,POLICES="da-polices",MOTS="da-mots";
const FICHIERS=["./","index.html","contenu.js","mots.js","jeu-mots.js","boutique.js","fonds.js","tuiles.js","logo.svg","logo.png","icone-180.png","icone-192.png","icone-512.png","manifest.webmanifest"];
const CSS="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;800&family=Bungee&display=swap";
async function polices(){try{const c=await caches.open(POLICES);if(await c.match(CSS))return;
 const r=await fetch(CSS);if(!r.ok)return;const t=await r.clone().text();
 await c.addAll([...new Set(t.match(/https:\/\/fonts\.gstatic\.com[^)'"]+/g)||[])]);await c.put(CSS,r)}catch{}}
self.addEventListener("install",e=>e.waitUntil((async()=>{const c=await caches.open(CACHE);
 await c.addAll(FICHIERS.map(f=>new Request(f,{cache:"reload"})));const s=await caches.open(CSONS);if(!await s.match("audio.js"))await s.add(new Request("audio.js",{cache:"reload"}));await polices();await self.skipWaiting()})()));
self.addEventListener("activate",e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith("da-")&&![CACHE,CSONS,POLICES,MOTS].includes(k))await caches.delete(k);await self.clients.claim()})()));
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET")return;
 // Sons des mots : un fichier par paquet, gardé après la première ouverture ; l'ancien part quand le nouveau est arrivé
 if(u.origin===location.origin&&/\/mots-\d+\.mp3$/.test(u.pathname))return e.respondWith(caches.open(MOTS).then(async c=>{const g=await c.match(e.request);if(g)return g;const r=await fetch(e.request);if(r.ok){for(const k of await c.keys())if(new URL(k.url).pathname===u.pathname)await c.delete(k);await c.put(e.request,r.clone())}return r}));
 if(u.origin===location.origin)e.respondWith(caches.open(u.pathname.endsWith("/audio.js")?CSONS:CACHE).then(async c=>await c.match(e.request,{ignoreSearch:true})||(e.request.mode==="navigate"&&await c.match("index.html"))||fetch(e.request)));
 else if(/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))e.respondWith(caches.open(POLICES).then(async c=>await c.match(e.request.url)||fetch(e.request)))});
