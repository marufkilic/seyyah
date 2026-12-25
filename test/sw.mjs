import {ac,w,KOK} from './lib.mjs';import fs from 'fs';setTimeout(()=>{console.log('ZAMAN');process.exit(1)},80000);
const V0=+fs.readFileSync(KOK+'/sw.js','utf8').match(/v=(\d+)/)[1];let V=V0,gec={},kapali=false;const T={js:'text/javascript',css:'text/css',html:'text/html'};
const srv=(a,b)=>{if(kapali){a.socket.destroy();return true}const n=decodeURIComponent(a.url.split('?')[0]).slice(1)||'index.html';const son=()=>{let d;try{d=fs.readFileSync(KOK+'/'+n)}catch(e){b.writeHead(404);b.end();return}
 if(/html$|^sw/.test(n))d=Buffer.from(d.toString().replaceAll('v='+V0,'v='+V));if(/^js\/(?!three|harita)/.test(n))d=Buffer.concat([d,Buffer.from(`\n;(window.SUR=window.SUR||{})['${n}']=${V};`)]);b.writeHead(200,{'content-type':T[n.split('.').pop()]||'application/octet-stream','cache-control':'max-age=600'});b.end(d)};const g=gec[n];g?setTimeout(son,g):son();return true};
const P=+process.argv[2],o=await ac(P,{sehir:'istanbul',srv}),{ev,s}=o,U=`http://127.0.0.1:${P+20}/deneme3d.html`;
let kotu=0;const git=async(ms=2500)=>{const r=await git0(ms);if(!r.startsWith(`{"surum":[${V}],`)||!r.includes('"oyun":true')){kotu=1;console.log('HATA beklenen surum',V)}return r};
const git0=async ms=>{await s('Page.navigate',{url:U});await w(ms);return ev("JSON.stringify({surum:[...new Set(Object.values(window.SUR||{}))],dosya:Object.keys(window.SUR||{}).length,oyun:typeof U3!=='undefined'&&U3.hazir,yazi:document.body?document.body.innerText.slice(0,50):''})").catch(e=>e.message)};
const kes=()=>ev("(async()=>{const r={};for(const k of await caches.keys())r[k]=(await(await caches.open(k)).keys()).map(q=>q.url.split('v=')[1]||'-').reduce((a,v)=>(a[v]=(a[v]||0)+1,a),{});return JSON.stringify(r)})()");
await git();await w(8000);console.log('kayit',await kes());kapali=true;console.log('internetsiz',await git());kapali=false;
V=V0+1;gec={'js/dunya.js':5500,'js/uc-model.js':5500};console.log('guncelleme, 2 dosya yavas',await git(8500));gec={};await w(3000);console.log('kayit',await kes());
kapali=true;console.log('guncel internetsiz',await git());kapali=false;
V=V0+2;await s('Storage.overrideQuotaForOrigin',{origin:`http://127.0.0.1:${P+20}`,quotaSize:1000});console.log('depo dolu',await git(3500));await o.bitir(kotu);
