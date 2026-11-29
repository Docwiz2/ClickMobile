"use strict";
const CACHE="clickmobile-086-rc1",PREFIX="clickmobile-",ASSETS=["./","./index.html","./styles.css","./engine.js","./app.js","./visual.js","./storage-candidate.js","./icon.svg","./manifest.webmanifest"];
const root=new URL("./",self.registration.scope),shell=new URL("index.html",root).href,urls=new Set(ASSETS.map(a=>new URL(a,root).href));
self.addEventListener("install",e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS.map(a=>new Request(new URL(a,root).href,{cache:"reload"}))))));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k))))));
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==root.origin||!u.pathname.startsWith(root.pathname))return;if(u.searchParams.get("benchmark")==="1"||u.pathname.startsWith(root.pathname+"tests/"))return;
if(e.request.mode==="navigate"&&(u.pathname===root.pathname||u.pathname===new URL(shell).pathname)){e.respondWith(caches.open(CACHE).then(c=>c.match(shell)).then(r=>r||fetch(e.request)));return}
if(urls.has(u.href))e.respondWith(caches.open(CACHE).then(c=>c.match(e.request)).then(r=>r||fetch(e.request)))});
