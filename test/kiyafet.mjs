// giy2.mjs <port>: her sehirde ilk gorev bitince hediye gelir mi, donuste giyilir mi
import {ac,w} from './lib.mjs';setTimeout(()=>{console.log('ZAMAN');process.exit(1)},75000);
const o=await ac(+process.argv[2],{sehir:'istanbul'}),{ev}=o;await ev("Game.action('A');0");await w(700);
const L=JSON.parse(await ev("JSON.stringify(KIYL.map(k=>[k,KIY[k].yer]))"));
for(const [k,y] of L){await ev(`UI.st.slice().forEach(p=>p.close());Game.busy=false;Q=null;S.q={};S.kiy={};S.giy=0;Game.enter('${y}','gemi');0`);await w(500);const a=await ev("UI.st.slice().forEach(p=>p.close());Game.busy=false;(Kiy.bekleyen()||{}).id||'yok'");
 const r=await ev(`(()=>{const h=[];for(const q of CITYQ['${y}']){S.q={[q]:1};const b=Kiy.bekleyen();h.push(q+':'+(b?b.id+'/'+b.kim+(b.k.kok&&b.k.kok.visible===false?' GIZLI':''):'YOK'))}S.kiy={'${k}':1};S.giy=0;return h.join(' ')})()`);
 await ev(`Game.enter('istanbul','gemi');0`);const g0=await ev('S.giy');await ev(`UI.st.slice().forEach(p=>p.close());Game.busy=false;Game.enter('${y}','gemi');0`);await w(250);console.log(k,'once',a,'|',r,'| donus',g0,await ev("S.giy+' '+U3.yav.giy"))}
o.bitir();
