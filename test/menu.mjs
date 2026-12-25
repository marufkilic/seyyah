// menuler.mjs <port> <tur>: dolu kayitla butun menuleri ac, tasma ve kol gezilebilirligi
import {ac,w} from './lib.mjs';setTimeout(()=>{console.log('ZAMAN');process.exit(1)},95000);
const o=await ac(+process.argv[2],{sehir:'istanbul'}),{ev,foto}=o;await ev("Game.action('A');0");await w(700);
const kapat=()=>ev("UI.st.slice().forEach(p=>p.close());Game.busy=false;0"),adi={};
const dolu="for(const k in QUESTS)if(!k.startsWith('lon-'))S.q[k]=3;S.gold=1234;S.kiy=Object.fromEntries(Object.keys(KIY).map(k=>[k,1]));for(const k in QUESTS)(QUESTS[k].learn||[]).forEach(x=>Srs.add(x));0";
const bak=async(ad,k)=>{await kapat();await ev(`Promise.resolve(${k}).catch(e=>console.error('${ad}',e));0`);await w(750);const u=await ev("UI.top()?UI.top().el.innerText.replace(/\\n+/g,'|').slice(0,70):'YOK'");console.log(ad,'::',u);await foto('hp/menu_'+ad)};
for(const h of ['bos','dolu']){if(h==='dolu')await ev(dolu);
 await bak(h+'_mola','Menu.pause()');for(let i=0;i<7;i++)await bak(h+'_defter'+i,`Menu.book(${i})`);
 await bak(h+'_dolap','Kiy.dolap()');}
await bak('nasil','Menu.how()');await bak('veli','Parent.open()');await bak('harita','WorldMap.open()');await bak('dukkan','Shop.open()');
// pusula menusu ve otobusler: her yerde
const Y=await ev("Object.keys(U3.yer).filter(k=>SCN[k])");for(const y of Y){await kapat();await ev(`Q=null;Game.enter('${y}','gemi');0`);await w(650);await kapat();const n=await ev("(Game.sc.ents||[]).filter(e=>e.oto||e.ucak||e.gemi).length");for(let i=0;i<n;i++){await kapat();await ev(`Game.run(()=>(Game.sc.ents.filter(e=>e.oto||e.ucak||e.gemi))[${i}].act());0`);await w(700);adi[y+i]=await ev("UI.top()?UI.top().el.querySelectorAll('.opt').length:'yok'")}}
console.log('yollar',JSON.stringify(adi));await kapat();
// sise postasi: butun bilgi sorulari
const F=await ev("(async()=>{const h=[];for(const id of Object.keys(S.srs||{}).filter(k=>!k.startsWith('h:'))){try{Review.ask(id);await new Promise(r=>setTimeout(r,30));if(!UI.top())h.push(id);UI.st.slice().forEach(p=>p.close())}catch(e){h.push(id+' '+e.message)}}return JSON.stringify([Object.keys(S.srs).length,h])})()");console.log('sise sorulari',F);
await o.bitir();
