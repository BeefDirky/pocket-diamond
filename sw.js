const C='pd-b44d3c92c6',RT='pd-rt',AU='pd-audio',F=["./", "index.html", "manifest.json", "icon-192.png", "icon-512.png"],A=["audio/sad.mp3?v=a04c707f", "audio/homer.mp3?v=f0871e38", "audio/charge.mp3?v=1af624b2", "audio/klost.mp3?v=20c43cab", "audio/bpthrow.mp3?v=3737f0ac", "audio/fworks.mp3?v=e314f7d2", "audio/chant.mp3?v=79e6e7de", "audio/csingle.mp3?v=814bc640", "audio/boo.mp3?v=d6ee9c45", "audio/slide.mp3?v=85d4dac0", "audio/ramp.mp3?v=cd4bee56", "audio/fence1.mp3?v=d1d4444c", "audio/clang.mp3?v=1df5e949", "audio/grass.mp3?v=9633dba7", "audio/horn.mp3?v=ec84f271", "audio/echo1.mp3?v=f5678dec", "audio/echo2.mp3?v=bfd622c0", "audio/echo3.mp3?v=8067e5ce", "audio/amb.mp3?v=b3bfeedb", "audio/woosh.mp3?v=bad8ada2", "audio/weak.mp3?v=993bbf84", "audio/drop.mp3?v=24af4480", "audio/mitt.mp3?v=d61c97b2", "audio/cheer.mp3?v=9403a0ad", "audio/crowd.mp3?v=86250dda", "audio/bat.mp3?v=d9d89ac1", "audio/organ.mp3?v=76976179", "audio/roar.mp3?v=f56efc3c", "audio/menu.mp3?v=b08f4c4b", "audio/uiclick.mp3?v=d181f6cc", "audio/uitoggle.mp3?v=03e7e35b"];
// offline: the game itself is stored at install. Sounds have a cache of their own that survives updates, so a new version
// only downloads the sounds that changed, and one sound failing never blocks the install (it's stored the first time it
// plays instead). Fonts and the online library are kept too. The page comes from the network when it answers in time and
// from the store when it doesn't
const abs=p=>new URL(p,self.registration.scope).href;
const sounds=async()=>{const c=await caches.open(AU);await Promise.all(A.map(async p=>{if(await c.match(p))return;try{await c.add(p)}catch(e){}}))};
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(sounds).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k!==C&&k!==RT&&k!==AU)await caches.delete(k);
 const c=await caches.open(AU),keep=new Set(A.map(abs));for(const q of await c.keys())if(!keep.has(q.url)&&!q.url.includes('/audio/music/'))await c.delete(q);await self.clients.claim()})()));
const put=(n,q,r)=>{if(r&&(r.type==='opaque'||r.status===200)){const cp=r.clone();caches.open(n).then(c=>c.put(q,cp)).catch(()=>{})}return r};
const home=()=>caches.match(abs('index.html'));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;const u=new URL(q.url),same=u.origin===location.origin,cdn=/(^|\.)(fonts\.googleapis\.com|fonts\.gstatic\.com|cdn\.jsdelivr\.net)$/.test(u.hostname);
 if(!same&&!cdn)return;if(same&&(u.pathname.includes('/_vercel/')||u.pathname.endsWith('/version.json')))return;
 if(q.mode==='navigate'||(same&&/(\/|\.html)$/.test(u.pathname))){e.respondWith(new Promise(res=>{let done=false;const fb=()=>caches.match(q).then(r=>r||home()).then(r=>{if(!done&&r){done=true;res(r)}});
  const t=setTimeout(fb,4000);fetch(q).then(r=>{clearTimeout(t);put(C,q,r);if(!done){done=true;res(r)}}).catch(()=>{clearTimeout(t);fb().then(()=>{if(!done){done=true;res(Response.error())}})})}));return}
 if(cdn){e.respondWith(caches.match(q).then(h=>{const n=fetch(q).then(r=>put(RT,q,r)).catch(()=>h||Response.error());return h||n}));return}
 e.respondWith(caches.match(q).then(h=>h||fetch(q).then(r=>put(u.pathname.includes('/audio/')?AU:C,q,r))))});
