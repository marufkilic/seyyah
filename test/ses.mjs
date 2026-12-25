// gizlenince ses, kolla ses, iki sekme, hafif ayar
import {ac,w} from './lib.mjs';setTimeout(()=>{console.log('ZAMAN');process.exit(1)},60000);
const pad="window.__p={id:'Xbox 045e',index:0,connected:true,mapping:'standard',axes:[0,0,0,0],buttons:Array.from({length:17},()=>({pressed:false,value:0}))};navigator.getGamepads=()=>[window.__p];";
const o=await ac(+process.argv[2],{sehir:'istanbul',ek:pad}),{ev,s}=o;
console.log('acilis yazisi kaldi mi',await ev("!!document.getElementById('acilis')"),'ses once',await ev("Snd.ctx?Snd.ctx.state:'yok'"));
await ev("__p.buttons[0].pressed=true;0");await w(250);await ev("__p.buttons[0].pressed=false;0");await w(600);console.log('kol A sonrasi ses',await ev("Snd.ctx?Snd.ctx.state:'yok'"),'basladi',await ev('Game.started'));
await ev("Object.defineProperty(document,'hidden',{configurable:true,get:()=>window.__h});__h=true;document.dispatchEvent(new Event('visibilitychange'));0");await w(400);console.log('gizli',await ev('Snd.ctx.state'));
await ev("S.gold=5;dispatchEvent(new StorageEvent('storage',{key:KEY3}));localStorage.setItem(KEY3,JSON.stringify({...S,gold:999}));Save.write();0");console.log('arkadaki sekme ustune yazdi mi',await ev("JSON.parse(localStorage.getItem(KEY3)).gold"));
await ev("__h=false;document.dispatchEvent(new Event('visibilitychange'));0").catch(()=>0);await w(6000);console.log('donunce altin',await ev('S.gold'));
await ev("U3.seviye(3);U3.kare=20;U3.n=U3.sure=0;for(let i=0;i<40;i++)U3.olc(70);0");console.log('hafif yazildi',await ev("!!localStorage.getItem('seyyahHafif')"));await ev('location.reload();0').catch(()=>0);await w(6000);console.log('hafif acilis',await ev("JSON.stringify([U3.hafif,U3.sev,U3.r.getContext().getContextAttributes().antialias])"));await o.bitir();
