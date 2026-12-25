// mektup, dost selami, buyuk sofra: tetiklenme, sira, kayit, geri donus
import {ac,w} from './lib.mjs';setTimeout(()=>{console.log('ZAMAN');process.exit(1)},110000);
const o=await ac(+process.argv[2],{sehir:'gazze',q:{'gaz-ucurtma':1}}),{ev,foto}=o;let kotu=0;const de=(a,x,n='')=>{console.log(x?'TAMAM':'HATA',a,n);if(!x)kotu=1},
 A=()=>ev("UI.top()&&Game.action('A');0"),ust=()=>ev("UI.top()?UI.top().el.innerText.replace(/\\n+/g,'|'):''"),bekle=async(re,ms=9000)=>{for(let i=0;i<ms/150;i++){const t=await ust();if(re.test(t))return t;await w(150)}return''},
 sig=()=>ev("(()=>{const u=UI.top().el,b=u.querySelector('.cd,.box').getBoundingClientRect(),s=$('#stage').getBoundingClientRect();return b.top>=s.top-1&&b.bottom<=s.bottom+1&&[...u.querySelectorAll('p,h2,h3,button,.bugun')].filter(e=>e.offsetParent).every(e=>{const r=e.getBoundingClientRect();return r.left>=b.left-1&&r.right<=b.right+1&&e.scrollWidth<=e.clientWidth+1})})()");
await A();await w(900);
// gorev bitince mektup
await ev("Q={id:'gaz-yardim',obj:'',data:{},hold:null};Game.run(()=>finish('gaz-yardim'));0");de('odul',!!await bekle(/Görev tamam/));await A();
let t=await bekle(/ne yazalım/);de('mektup sorusu',/Gazze bitti/.test(t),t);de('uc cumle',(await ev("$$('.opt',UI.top().el).length"))===3);await foto('mek_soru');
await ev("UI.focus($('[data-v=\"1\"]',UI.top().el));Game.action('A');0");t=await bekle(/Canım annem/);de('mektup kagidi',/Gazze’den mektup.*Adem.*Seni çok seven Yavuz Selim.*Bugün sen de/.test(t),t);de('sigar',await sig());await foto('mek_kart');await A();await w(400);
de('kaydedildi',await ev("JSON.parse(localStorage.getItem(KEY3)).mek.gazze.c")===1);de('oyun serbest',await ev("!UI.top()&&!Game.busy"));
// butun mektuplar ve selamlar kutuya sigar, ekler dogru
const M=await ev("MEKYER.map(y=>[0,1,2].map(c=>{S.mek={...S.mek,[y]:{c,n:1}};return Mektup.metin(y).match(/<small>(.*?)</)[1]})[0])");console.log(M.join(' · '));
let tas=0;for(const y of await ev('MEKYER'))for(const c of [0,1,2]){await ev(`S.mek={${y}:{c:${c},n:1}};Mektup.kart(Mektup.metin('${y}')+'<div class="bugun">🌱 Bugün sen de: <b>'+MEKTUP['${y}'][3]+'</b></div>',[['go','Gönder']]);0`);if(!await sig())tas++,console.log('TASMA-MEKTUP',y,c);await ev("UI.top().close();0")}
for(const y of await ev('Object.keys(SELAM)')){await ev(`Mektup.selam('${y}');0`);if(!await sig())tas++,console.log('TASMA-SELAM',y);if(y==='gazze')await foto('mek_selam');await ev("UI.top().close();0")}de('hepsi sigar',!tas);
// secim pencereleri de sigar
for(const y of await ev('MEKYER')){await ev(`S.mek={};Mektup.yaz('${y}');0`);if(!await sig())tas++,console.log('TASMA-SECIM',y);await ev("UI.top().close();0")}de('secimler sigar',!tas);
// selam: iki mektup sonra, baska sehirde, bir kez
await ev("S.sel={};S.selN=0;S.mek={gazze:{c:1,n:1},sam:{c:0,n:2}};S.q={'gaz-ucurtma':1,'gaz-yardim':1};Q=null;Game.busy=false;Game.enter('sam','gemi');0");await w(4500);de('erken selam yok',await ust()==='');
await ev("S.mek.kasgar={c:0,n:3};Game.enter('kasgar','gemi');0");t=await bekle(/selam var/);de('selam geldi',/Gazze’den selam var.*Yunus/.test(t),t);await A();await w(4000);de('ayni giriste ikinci selam yok',await ust()==='');
// eski kayit: bitmis sehre girince mektup; Istanbul'da ugurlama
await ev("S.mek={};BAGSIRA.forEach(k=>S.q[k]=1);Game.enter('bagdat','gemi');0");de('eski kayitta girişte mektup',/Bağdat bitti/.test(await bekle(/ne yazalım/)));await A();await bekle(/Canım/);await A();await w(300);
await ev("SIRA.forEach(k=>S.q[k]=1);Game.enter('istanbul','gemi');0");de('anne ugurluyor',/Yolun açık/.test(await bekle(/Yolun açık/)));await foto('mek_ugurla');await A();await bekle(/mektup/);await A();await w(300);de('anne henuz yok',await ev("!U3.kisi.anne&&!!S.ugur"));
// defter
await ev("Menu.book();0");await w(200);de('defterde dugme',await ev("!!$('[data-v=mek]',UI.top().el)"));await foto('mek_defter');await ev("UI.focus($('[data-v=mek]',UI.top().el));Game.action('A');0");await w(300);de('defterden okunur',/Bağdat’tan mektup/.test(await ust()),await ust());await ev("Game.action('B');Game.action('B');0");await w(200);de('defter kapandi',await ust()==='');
// son gorev -> sofra
await ev("Object.keys(QUESTS).forEach(k=>{if(!k.startsWith('lon-'))S.q[k]=1});S.mek={};S.sel={};MEKYER.forEach((y,i)=>{S.mek[y]={c:i%3,n:i+1};S.sel[y]=1});S.mek.gazze.c=1;Game.enter('kasgar','gemi');0");await w(1500);console.log('kasgar',await ev("$('#goal').innerText.replace(/\\n/g,'|')+' / '+oneri()"));de('yol Istanbul',await ev("oneri()==='İstanbul'&&!!U3.hedef()"));
await ev("U3.yer.kasgar;Game.enter('istanbul','gemi');0");await w(1500);console.log('istanbul',await ev("$('#goal').innerText.replace(/\\n/g,'|')"));de('anne rihtimda',await ev("!!U3.kisi.anne&&U3.hedef().k===U3.kisi.anne&&U3.yol(U3.yav.x,U3.yav.z,U3.kisi.anne.x,U3.kisi.anne.z).length>0"));await foto('mek_anne');
const n0=await ev("[Object.keys(U3.kisi).length,U3.sc.children.length,golgeler.length,U3.r.info.memory.geometries]");await ev("Game.run(()=>Sofra.konus());0");let i=0,son='',R=[];
for(const t0=Date.now();Date.now()-t0<50000;){const t=await ust();if(t&&t!==son){son=t;R.push(t.slice(0,150));await w(1300);await foto('sofra_'+i++);if(!await sig())console.log('TASMA-SOFRA',t.slice(0,60)),kotu=1;const h=await ev("(()=>{const m=U3.mod;return (m&&m.sofra?m.kare:'-')+' cizim '+U3.r.info.render.calls+' ucgen '+(U3.r.info.render.triangles/1000|0)+'b fps '+Math.round(U3.fps||0)})()");console.log(i-1,h,t.slice(0,150));await A()}else if(!t&&i>2&&await ev("!!(U3.mod&&U3.mod.sar)")&&!R.sar){R.sar=1;await w(2400);await foto('sofra_sarilma')}else if(!t&&i>2&&await ev("!Game.busy"))break;await w(200)}
de('anneye sarildi',!!R.sar);de('sofra bitti',await ev("S.sofra===1&&!U3.mod&&!Game.busy"));await w(1500);const n1=await ev("[Object.keys(U3.kisi).length,U3.sc.children.length,golgeler.length,U3.r.info.memory.geometries]");de('sahne eski hâlinde',n0.slice(0,3).join()===n1.slice(0,3).join(),n0+' / '+n1);await foto('mek_sonra');
de('sonra yol normal',await ev("siradaki()!==null&&!sofraVar()"));await ev("Game.run(()=>Sofra.konus());0");de('yeniden kurulabilir',/yeniden kuralım/.test(await bekle(/Yavrum/)));await ev("Game.action('B');0");await w(200);de('geri cikilir',await ev("!UI.top()&&!Game.busy"));
if(o.err.length)kotu=1;await o.bitir(kotu);
