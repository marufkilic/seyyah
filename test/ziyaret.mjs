// oynaz.mjs <port> <klavye|kol|fare> <yer,...>: ziyaret yerlerini gercek girdilerle oyna
import {ac,w} from './lib.mjs';const [,,port,tur,yerler]=process.argv,Y=yerler.split(',');setTimeout(async()=>{await foto('zz_takil_'+tur+son1);console.log(tur,son1,'ZAMAN',await son());process.exit(1)},100000);
const ek=tur==='kol'?"window.__p={id:'Xbox 045e',index:0,connected:true,mapping:'standard',axes:[0,0,0,0],buttons:Array.from({length:17},()=>({pressed:false,value:0}))};navigator.getGamepads=()=>[window.__p];":'';
const o=await ac(+port,{sehir:Y[0],ek}),{ev,foto,tus,bas,fare}=o;let son1=Y[0];
const son=()=>ev("JSON.stringify({s:U3.simdi,q:S.q,Q:Q&&Q.id,d:Q&&Q.data,g:document.getElementById('goal').innerText,ui:UI.top()&&UI.top().el.innerText.slice(0,150),mod:U3.mod&&U3.mod.durum(),x:U3.yav.x,z:U3.yav.z,near:Game.near&&Game.near.label})").catch(e=>e.message);
const dug=async k=>{if(tur!=='kol')return tus({A:'Enter',B:'Escape',right:'ArrowRight',left:'ArrowLeft',down:'ArrowDown',up:'ArrowUp'}[k],50);const i={A:0,B:1,right:15,left:14,down:13,up:12}[k];await ev(`__p.buttons[${i}]={pressed:true,value:1};0`);await w(70);await ev(`__p.buttons[${i}]={pressed:false,value:0};0`)};
const nok=(x,y,z)=>ev(`(()=>{const v=new T3.Vector3(${x},YUK(${x},${z})+${y},${z}).project(U3.cam);return v.z<1?[(v.x+1)*960,(1-v.y)*540]:null})()`);
let basili=[];const birak=async()=>{for(const q of basili)await bas(q,'keyUp');basili=[];if(tur==='kol')await ev("__p.axes=[0,0,0,0];0")};
const yon=async(x,y)=>{if(tur==='kol')return ev(`__p.axes=[${x},${y},0,0];0`);const k=[];if(Math.abs(x)>.38)k.push(x>0?'ArrowRight':'ArrowLeft');if(Math.abs(y)>.38)k.push(y>0?'ArrowDown':'ArrowUp');for(const q of basili)if(!k.includes(q))await bas(q,'keyUp');for(const q of k)if(!basili.includes(q))await bas(q);basili=k};
const yuru=async h=>{const d=await ev(`(()=>{const y=U3.yav,P=U3.yol(y.x,y.z,${h[0]},${h[1]}),n=P.find(p=>Math.hypot(p[0]-y.x,p[1]-y.z)>.9)||[${h}],a=n[0]-y.x,b=n[1]-y.z,L=Math.hypot(a,b)||1,fx=-Math.sin(U3.yaw),fz=-Math.cos(U3.yaw);return{x:(a*-fz+b*fx)/L,y:-(a*fx+b*fz)/L}})()`);await yon(d.x,d.y);await w(60)};
const cek={},f=async k=>{if(!cek[k]&&tur!=='fare'){cek[k]=1;await foto('y_'+k)}},sec={};let yanl=0,a0=Date.now();
await w(500);if(tur==='fare')await ev("UI.top()&&Game.action('A');0");else await dug('A');await w(700);
for(const yer of Y){son1=yer;if(yer!==Y[0]){await birak();await ev(`UI.st.slice().forEach(p=>p.close());Game.busy=false;Game.enter('${yer}','gemi');0`);await w(900)}let i0=Date.now(),yc=0;
 while(true){const d=JSON.parse(await ev(`JSON.stringify((()=>{const u=UI.top(),M=U3.mod,n=Game.near,R=e=>(r=>[r.x+r.width/2,r.y+r.height/2])(e.getBoundingClientRect()),L=CITYQ['${yer}'];return{bit:L.every(k=>S.q[k]),n:L.filter(k=>S.q[k]).length,Q:Q&&Q.id,D:Q&&{w:Q.data.w,f:Q.data.f,n:Q.data.n},opt:u?[...u.el.querySelectorAll('.opt')].map(e=>({t:e.innerText,r:R(e)})):[],ui:!!u,txt:u?u.el.innerText.slice(0,120):'',btn:u&&u.el.querySelector('.btn')?R(u.el.querySelector('.btn')):null,mod:M?M.durum():null,near:n?{who:n.who,x:n.x,z:n.z,k:n.kel,cad:n.cad,oto:n.oto}:null,busy:Game.busy,son:U3.son&&[U3.son.x,U3.son.z],p:[U3.yav.x,U3.yav.z]}})())`));
  if(d.bit&&!d.ui&&!d.busy)break;
  if(d.mod&&!d.ui){const m=d.mod;
   if(m.bakis){await birak();await w(700);await f(yer+'_bakis_'+d.Q);await w(500);continue}
   if('nob'in m){await f('nobet'+m.nob);await w(300);continue}
   if(m.ayk){await birak();if(m.n>3){await f('ayak_son');await w(200);continue}if(m.n===1)await f('ayak');let k=m.s<0?m.L.findIndex(i=>!m.al[i]):m.L.findIndex(i=>i!==m.s&&(i>>1)===(m.s>>1));if(!yanl&&m.s>=0){yanl=1;k=m.L.findIndex(i=>(i>>1)!==(m.s>>1))}
    if(tur==='fare'){const q=await ev(`(()=>{const q=U3.mod.ayk.yer(${k}),v=new T3.Vector3(q[0],.25,q[1]).project(U3.cam);return[(v.x+1)*960,(1-v.y)*540]})()`);await fare(...q)}else if(k===m.c)await dug('A');else if((k>>2)!==(m.c>>2))await dug((k>>2)>(m.c>>2)?'down':'up');else await dug(k%4>m.c%4?'right':'left');await w(200);continue}
   if('kib'in m){if(m.sor){await birak();await w(100);continue}await f('kib'+m.kib);if(tur==='fare'&&!m.kib){const q=await ev("(()=>{const v=U3.kibL[0].position.clone().project(U3.cam);return v.z<1?[(v.x+1)*960,(1-v.y)*540]:null})()");if(q&&q[0]>30&&q[0]<1890){await fare(...q);await w(900);continue}}
    let x=Math.atan2(Math.sin(m.h-m.a),Math.cos(m.h-m.a));if(tur==='fare'){await o.s('Input.dispatchMouseEvent',{type:'mousePressed',x:x<0?1500:420,y:560,button:'left',clickCount:1});await w(Math.max(60,Math.min(600,Math.abs(x)/1.7*900)));await o.s('Input.dispatchMouseEvent',{type:'mouseReleased',x:x<0?1500:420,y:560,button:'left',clickCount:1});if(Math.abs(x)<.25)await tus('Enter');await w(80);continue}
    if(Math.abs(x)<.2){await birak();await dug('A');await w(200)}else{await yon(x<0?1:-1,0);await w(60)}continue}
   await w(150);continue}
  if(d.ui){await birak();if(/Görev tamam/.test(d.txt))await f(yer+'_odul'+d.n);if(d.opt.length){const k=(sec[d.txt]=(sec[d.txt]??-1)+1)%d.opt.length;if(tur==='fare')await fare(...d.opt[k].r);else{for(let i=0;i<k;i++){await dug('down');await w(120)}await dug('A')}}else if(tur==='fare')await fare(...(d.btn||[960,900]));else await dug('A');await w(260);continue}
  if(d.busy){await birak();await w(120);continue}
  let h=d.son;
  if(d.Q==='arf-cadir'&&d.D.w){await f('cadir');const f2=yc?d.D.f:'bd';h=await ev(`ArfCadir.kapi(ARCAD.find(q=>q[0]==='${f2}'))`);if(d.near&&d.near.cad===f2)yc=1}
  if(d.Q==='hir-oku'){await f('kelime');if(d.D.n<4)h=await ev(`HIRY[${d.D.n}]`)}
  if(d.near&&h&&!d.near.oto&&Math.hypot(d.near.x-h[0],d.near.z-h[1])<1.2){await birak();if(tur==='fare'){const p=await nok(d.near.x,1.1,d.near.z);if(p&&p[0]>0&&p[0]<1920&&p[1]>0)await fare(p[0],Math.min(900,p[1]));await w(300);if(!await ev('!!UI.top()||!!U3.mod'))await tus('Enter')}else await dug('A');await w(300);continue}
  if(!h){await w(150);continue}
  if(tur==='fare'){let p=await nok(h[0],1.1,h[1]);if(!p||p[0]<40||p[0]>1880||p[1]>940||p[1]<60)p=await ev(`(()=>{const y=U3.yav,a=${h[0]}-y.x,b=${h[1]}-y.z,fx=-Math.sin(U3.yaw),fz=-Math.cos(U3.yaw),s=a*-fz+b*fx,i=a*fx+b*fz;return[i>Math.abs(s)?960+s/i*500:s>0?1560:360,i>0?600:860]})()`);await fare(...p);await w(600)}else await yuru(h)}
 await birak();console.log(tur,yer,'BITTI',Math.round((Date.now()-i0)/1000)+' sn')}
await foto('y_son_'+tur+Y[0]);console.log('altin',await ev('S.gold'),(await son()).slice(0,260));o.bitir();
