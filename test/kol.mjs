import {ac,w} from './lib.mjs';setTimeout(()=>{console.log('ZAMAN');process.exit(1)},45000);
const pad="window.__p={id:'Xbox 045e',index:0,connected:true,mapping:'standard',axes:[0,0,0,0],buttons:Array.from({length:17},()=>({pressed:false,value:0}))};navigator.getGamepads=()=>[window.__p];";
const o=await ac(+process.argv[2],{sehir:'istanbul',ek:pad,srv:(a,b)=>{if(/uc-sam/.test(a.url)){b.writeHead(404);b.end();return true}}}),{ev}=o;
for(let i=0;i<2;i++){const t=await ev('performance.timeOrigin');await ev("window.__c=0;const B=document.querySelector('#inmedi button'),f=B.onclick;B.onclick=()=>{__c++;f()};__p.buttons[0].pressed=true;0");await w(100);console.log('tik',await ev('window.__c').catch(e=>e.message));await w(5000);console.log('yeniden yuklendi',await ev('performance.timeOrigin')!==t)}
o.err.splice(0,99,...o.err.filter(e=>!/eksik şehir/.test(e)));await o.bitir();
