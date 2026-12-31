// 電波がなくても開けるように、アプリのファイルだけを端末に置く（履歴や同期の通信にはさわらない）
const V='qrnote-6d90902625',F=['./','app.js','qrcode.js','zxing.js','parts.js','zxing-wasm.js','scan-worker.js','manifest.webmanifest','icon-192.png','apple-touch-icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('qrnote-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin||!r.url.startsWith(self.registration.scope))return;
  const page=r.mode==='navigate',key=page?'./':r,own=()=>caches.open(V).then(c=>c.match(key,{ignoreSearch:true}));
  if(page||/\/(app|parts)\.js$/.test(u.pathname))e.respondWith((async()=>{const net=fetch(r).then(x=>{if(!x.ok)throw 0;return x});net.catch(()=>{});try{return await Promise.race([net,new Promise((_,n)=>setTimeout(n,2500))])}catch(x){return await own()||net}})());
  else e.respondWith(own().then(x=>x||fetch(r)))});
