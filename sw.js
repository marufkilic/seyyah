// Sayfa için internet varsa hep güncel sürüm, yoksa kayıtlı kopya açılır.
// Oyun dosyaları ?v=… ile istenir: aynı sürüm hep kayıttan gelir, eski ve yeni dosya asla karışmaz.
// YENİ YAYINDA: buradaki, index.html'deki ve duz.html'deki sayı birlikte artırılır.
const V='?v=25';
const C='seyyah-5';
const F=['./','duz.html','deneme3d.html','stil.css'+V,'js/harita-veri.js'+V,'js/cekirdek.js'+V,'js/cizim.js'+V,'js/gorevler.js'+V,'js/harfler.js'+V,'js/dunya.js'+V,'js/gemi.js'+V,'js/mekke.js'+V,'js/sehirler.js'+V,'js/isim.js'+V,
  'fonts/amiri-arabic-400-normal.woff2','uygulama.webmanifest','simge/simge-192.png','simge/simge-512.png',
  'ses/elif.wav','ses/be.wav','ses/te.wav','ses/se.wav','ses/cim.wav'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))))});
// Aynı adreste başka oyunlar da var: yalnızca bu oyunun eski kopyaları silinir.
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('seyyah-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  const u=new URL(r.url),surum=/^\?v=\d+$/.test(u.search),ana=r.mode==='navigate'&&/\/(index\.html)?$/.test(u.pathname),key=ana?'./':r.url;
  // yer kalmazsa saklanmaz ama oyun yine açılır
  const sakla=async(c,a)=>{try{await c.put(key,a);if(surum)for(const q of await c.keys()){const x=new URL(q.url);if(x.pathname===u.pathname&&x.search!==u.search)await c.delete(q)}}catch(x){}};
  e.respondWith((async()=>{
    const c=await caches.open(C).catch(()=>null);
    if(!c)return fetch(r);
    const net=fetch(r.url,{cache:'no-cache'}).then(a=>{if(a.ok)e.waitUntil(sakla(c,a.clone()));return a});
    e.waitUntil(net.catch(()=>{}));
    if(surum)return await c.match(key)||net; // arkada yine tazelenir: yarım yayılmış bir dosya saklandıysa sonraki açılışta düzelir
    const old=()=>c.match(key,{ignoreSearch:true});
    try{
      const a=await Promise.race([net,new Promise(s=>setTimeout(s,4000))]);
      if(a&&a.ok)return a;
      return await old()||a||await net;
    }catch(x){return await old()||Response.error()}
  })());
});
