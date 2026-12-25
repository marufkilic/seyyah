// oynat.mjs <port> <klavye|kol|fare>: Tanrı Dağları'nı gerçek girdilerle baştan sona oyna
import {ac,w} from './lib.mjs';const [,,port,tur]=process.argv;setTimeout(async()=>{console.log(tur,'ZAMAN',await son());process.exit(1)},105000);
const ek=tur==='kol'?"window.__p={id:'Xbox 045e',index:0,connected:true,mapping:'standard',axes:[0,0,0,0],buttons:Array.from({length:17},()=>({pressed:false,value:0}))};navigator.getGamepads=()=>[window.__p];":'';
const o=await ac(+port,{sehir:'tanri',ek}),{ev,foto,tus,bas,fare}=o;
const son=()=>ev("JSON.stringify({s:U3.simdi,q:S.q,Q:Q&&Q.id,d:Q&&Q.data,g:document.getElementById('goal').innerText,ui:UI.top()&&UI.top().el.innerText.slice(0,150),mod:U3.mod&&U3.mod.durum(),x:U3.yav.x,z:U3.yav.z,bin:TAN.bin,near:Game.near&&Game.near.label})").catch(e=>e.message);
const dug=async k=>{if(tur==='klavye')return tus({A:'Enter',B:'Escape',right:'ArrowRight',left:'ArrowLeft',down:'ArrowDown',up:'ArrowUp'}[k],50);const i={A:0,B:1,right:15,left:14,down:13,up:12}[k];await ev(`__p.buttons[${i}]={pressed:true,value:1};0`);await w(70);await ev(`__p.buttons[${i}]={pressed:false,value:0};0`)};
const nok=(x,y,z)=>ev(`(()=>{const v=new T3.Vector3(${x},${y},${z}).project(U3.cam);return v.z<1?[(v.x+1)*960,(1-v.y)*540]:null})()`);
let basili=[];const birak=async()=>{for(const q of basili)await bas(q,'keyUp');basili=[];if(tur==='kol')await ev("__p.axes=[0,0,0,0];0")};
const yuru=async h=>{const d=await ev(`(()=>{const y=U3.yav,P=U3.yol(y.x,y.z,${h[0]},${h[1]}),n=P.find(p=>Math.hypot(p[0]-y.x,p[1]-y.z)>1.2)||[${h}],a=n[0]-y.x,b=n[1]-y.z,L=Math.hypot(a,b)||1,fx=-Math.sin(U3.yaw),fz=-Math.cos(U3.yaw);return{x:(a*-fz+b*fx)/L,y:-(a*fx+b*fz)/L}})()`);
 if(tur==='kol')await ev(`__p.axes=[${d.x},${d.y},0,0];0`);else{const k=[];if(Math.abs(d.x)>.38)k.push(d.x>0?'ArrowRight':'ArrowLeft');if(Math.abs(d.y)>.38)k.push(d.y>0?'ArrowDown':'ArrowUp');for(const q of basili)if(!k.includes(q))await bas(q,'keyUp');for(const q of k)if(!basili.includes(q))await bas(q);basili=k}await w(60)};
let cek={},a0=Date.now(),yanlis=0,yanF=0,zip=0,hiz=0;const f=async k=>{if(!cek[k]&&tur==='klavye'){cek[k]=1;await foto('o_'+k)}};
await w(500);if(tur==='fare')await ev("UI.top()&&Game.action('A');0");else await dug('A');await w(700);
while(true){const d=JSON.parse(await ev(`JSON.stringify((()=>{const u=UI.top(),M=U3.mod,n=Game.near,F=Q&&Q.id==='tan-foto'&&Q.data.s<3;return{q:S.q,Q:Q&&Q.id,opt:u?[...u.el.querySelectorAll('.opt')].map(e=>({t:e.innerText,r:(r=>[r.x+r.width/2,r.y+r.height/2])(e.getBoundingClientRect())})):[],ui:!!u,txt:u?u.el.innerText.slice(0,90):'',btn:u&&u.el.querySelector('.btn')?(r=>[r.x+r.width/2,r.y+r.height/2])(u.el.querySelector('.btn').getBoundingClientRect()):null,mod:M?M.durum():null,near:n?{f:n.foto,at:n.at,who:n.who,x:n.x,z:n.z}:null,busy:Game.busy,h:TAN.h,bin:TAN.bin,zip:U3.ziplaT,F:F?{i:Q.data.L[Q.data.s],m:Q.miss}:null,son:F&&TAN.bin?null:U3.son&&[U3.son.x,U3.son.z],p:[U3.yav.x,U3.yav.z]}})())`));
 if(d.zip>=0&&d.bin)zip=1;if(d.bin)hiz=Math.max(hiz,d.h);
 if(d.q['tan-foto']&&!d.ui&&!d.busy)break;
 if(d.ui){await birak();if(/beautiful|strong|high/.test(d.txt))await f('foto');if(/Görev tamam/.test(d.txt))await f('odul'+Object.keys(d.q).length);if(d.opt.length&&tur==='fare')await fare(...d.opt[0].r);else if(tur==='fare')await fare(...(d.btn||[960,900]));else await dug('A');await w(240);continue}
 const m=d.mod;
 if(m){await birak();if('at'in m&&!m.bit){if(m.fir){await f('firca');if(tur==='fare')await fare(1000,600);else await dug(m.p*8%2?'left':'right');await w(150);continue}
   await f('esya');let i=[0,2,3][m.at];if(!yanlis){yanlis=1;i=1}
   if(tur==='fare')await fare(...await ev(`(()=>{const o=U3.tnO[${i}].position,v=new T3.Vector3(o.x,.3,o.z).project(U3.cam);return[(v.x+1)*960,(1-v.y)*540]})()`));else if(m.c!==i)await dug(i>m.c?'right':'left');else await dug('A')}await w(300);continue}
 if(d.busy){await birak();await w(120);continue}
 let h=d.son;if(d.F&&d.bin){let i=d.F.i;if(!yanF){i=(i+1)%3;if(d.near&&d.near.f===i)yanF=1}h=await ev(`[TNFOTO[${i}].x,TNFOTO[${i}].z]`);if(d.near&&d.near.f===i){await birak();if(tur==='fare')await fare(...(await nok(d.near.x,1.1,d.near.z)||[960,640]).map((v,j)=>j?Math.min(900,Math.max(60,v)):v));else await dug('A');await w(300);if(tur==='fare'&&!await ev('!!UI.top()||!!U3.mod'))await tus('Enter');await w(300);continue}}
 if(d.near&&h&&(d.near.who||d.near.at===1)&&Math.hypot(d.near.x-h[0],d.near.z-h[1])<1.6){await birak();if(tur==='fare'){const p=await nok(d.near.x,1.1,d.near.z);if(p)await fare(p[0],Math.min(900,p[1]))}else await dug('A');await w(300);continue}
 if(d.Q==='tan-kuzu')await f('kuzu');if(d.h>12)await f('kosu');
 if(!h){await w(150);continue}
 if(tur==='fare'){if(d.zip<0){let p=await nok(h[0],1.1,h[1]);if(!p||p[0]<40||p[0]>1880||p[1]>940||p[1]<60)p=await ev(`(()=>{const y=U3.yav,a=${h[0]}-y.x,b=${h[1]}-y.z,fx=-Math.sin(U3.yaw),fz=-Math.cos(U3.yaw),s=a*-fz+b*fx,i=a*fx+b*fz;return[i>Math.abs(s)?960+s/i*500:s>0?1560:360,i>0?600:860]})()`);await fare(...p);await w(600)}else await w(150)}else await yuru(h)}
await birak();await w(500);if(tur==='klavye')await foto('o_son');console.log(tur,'BITTI',Math.round((Date.now()-a0)/1000)+' sn, kutukten atladi',zip,'en hizli',Math.round(hiz),await son());o.bitir();
