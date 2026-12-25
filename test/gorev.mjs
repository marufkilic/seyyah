// hepsi.mjs <port> <yer:gorev,gorev;yer:...>: bot.js ile gorevleri oynat, sonucu yaz
import fs from 'fs';import {ac,w,S,T0} from './lib.mjs';const [,,port,plan]=process.argv;
const ek="window.__p={id:'Xbox 045e',index:0,connected:true,mapping:'standard',axes:[0,0,0,0],buttons:Array.from({length:17},()=>({pressed:false,value:0}))};navigator.getGamepads=()=>[window.__p];";
const P=plan.split(';').map(s=>{const [a,b]=s.split(':');return[a,b.split(',')]});
const o=await ac(+port,{sehir:P[0][0],ek,q:Object.fromEntries((process.argv[4]||'').split(',').filter(Boolean).map(k=>[k,1]))}),{ev,foto}=o;await ev(fs.readFileSync(T0+'/bot.js','utf8')+';0');fs.mkdirSync(S+'/hp',{recursive:true});
const d0=Date.now(),sn=()=>Math.round((Date.now()-d0)/1000);await ev("Game.action('A');0");await w(900);
for(const [yer,L] of P){if(yer!==P[0][0]){await ev(`UI.st.slice().forEach(p=>p.close());Game.busy=false;Q=null;Game.enter('${yer}','gemi');0`);await w(1200)}
 await ev(`Bot.basla('${yer}',${JSON.stringify(L)});0`);
 while(true){const r=JSON.parse(await ev("(()=>{const r=JSON.stringify({l:Bot.log,f:Bot.foto,b:Bot.bitti});Bot.log=[];Bot.foto=[];return r})()"));for(const m of r.l)console.log(sn()+'s',m);for(const f of r.f)await foto('hp/'+port+'_'+f);if(r.b)break;await w(350)}
 console.log(sn()+'s','YER BITTI',yer,await ev("[S.gold,(performance.memory.usedJSHeapSize/1e6|0)+'MB',Object.keys(S.q).length,'en uzun bekleyis '+Math.round(U3.asiliMax||0)+' sn']+''"))}
o.bitir();
