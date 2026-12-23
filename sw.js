// İnternet varsa hep güncel sürüm, yoksa kayıtlı kopya açılır.
const C='seyyah-4';
const F=['./','stil.css','js/harita-veri.js','js/cekirdek.js','js/cizim.js','js/gorevler.js','js/harfler.js','js/dunya.js','js/gemi.js','js/mekke.js','js/sehirler.js',
  'fonts/amiri-arabic-400-normal.woff2','uygulama.webmanifest','simge/simge-192.png','simge/simge-512.png',
  'ses/elif.wav','ses/be.wav','ses/te.wav','ses/se.wav','ses/cim.wav'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))))});
// Aynı adreste başka oyunlar da var: yalnızca bu oyunun eski kopyaları silinir.
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('seyyah-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  e.respondWith((async()=>{
    const c=await caches.open(C),ana=r.mode==='navigate'&&/\/(index\.html)?$/.test(new URL(r.url).pathname),key=ana?'./':r.url,old=()=>c.match(key,{ignoreSearch:true});
    const net=fetch(r.url,{cache:'no-cache'}).then(async a=>{if(a.ok)await c.put(key,a.clone());return a});
    e.waitUntil(net.catch(()=>{}));
    try{
      const a=await Promise.race([net,new Promise(s=>setTimeout(s,4000))]);
      if(a&&a.ok)return a;
      return await old()||a||await net;
    }catch(x){return await old()||Response.error()}
  })());
});
