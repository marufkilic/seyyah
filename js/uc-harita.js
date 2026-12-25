'use strict';
/* Gemideki dünya haritası (3D): nokta şehrin gerçek yerinde durur, adı boş bir yere yazılır, ince çizgi ikisini bağlar.
   Yeni şehir: HYER'e adın durduğu yeri (1920x1080 içinde orta nokta) ekle. test/harita.mjs çakışmayı yakalar. */
const HYER={londra:[300,272],endulus:[150,530],istanbul:[500,356],sam:[690,462],bagdat:[826,520],kudus:[778,598],gazze:[410,554],medine:[790,684],mekke:[782,756],baykonur:[842,284],turkistan:[1068,282],tanri:[1290,366],kasgar:[1236,444],semerkant:[1030,528],arakan:[1277,790],tokyo:[1830,568]},
 /* liman değildir, Kudüs üzerinden varılır */
 HGAZZE={n:'Gazze',u:'Filistin',p:[34.35,31.4],ok:1,hava:1,y:'Deniz kıyısında bir şehir. Onun hikâyesini dinleyeceğiz.'};
{const eski=WorldMap.open;WorldMap.open=function(){if(!U3.hazir)return eski.call(this);return new Promise(res=>{
  const pr=Geo.mk(-14,69,15,.8),cur=S.port,L={...PORTS,gazze:HGAZZE},K=Object.keys(L).filter(k=>L[k].ok&&HYER[k]),yer=k=>[pr.x(L[k].p[0]),pr.y(L[k].p[1])];
  const alt=document.createElement('canvas');let c=null;
  const p=UI.open({cls:'full world w3',free:1,focus:`[data-v=${cur==='istanbul'?'kudus':'istanbul'}]`,html:`<canvas width="1920" height="1080"></canvas>${K.map(k=>`<button class="f sehir ${k===cur?'cur':''}" data-v="${k}" style="left:${HYER[k][0]}px;top:${HYER[k][1]}px">${L[k].n}</button>`).join('')}<div class="mh"><b>Nereye gidelim?</b><span class="info"></span></div><div class="mb"><span>${g('MOVE')} Şehir seç</span><span>${g('A')} Git</span><span>${g('B')} Vazgeç</span></div>`,
    onFocus(f){const k=f.dataset.v,o=L[k],e=$('.info',f.closest('.ov'));if(e)e.innerHTML=`<b>${o.n}</b>, ${o.u}. `+(k===cur?'Şu anda buradasın.':PORTS[cur].hava&&k!=='gazze'?'Uçakla gideriz.':o.y||'Gemiyle ya da uçakla gidebiliriz.');ciz(k)},
    async onPress(v){if(v===cur){$('.info',p.el).innerHTML=`Zaten <b>${L[v].n}</b> şehrindeyiz. Başka bir yer seç.`;return}
      if(v==='gazze'){p.close();res();Q=null;return void otobusle('gazze')}
      let uc=PORTS[v].hava||PORTS[cur].hava;if(!uc){const k=await choose('pusula',`<b>${PORTS[v].n}</b> için nasıl gidelim?`,['⛵ Gemiyle','✈️ Uçakla'],{back:true});if(k<0)return;uc=k}p.close();res();Q=null;Voy.from=cur;Voy.to=v;Game.enter(uc?'ucus':'yolculuk')},onB(){p.close();res()}});
  c=$('canvas',p.el).getContext('2d');alt.width=1920;alt.height=1080;{const a=alt.getContext('2d');Geo.draw(a,pr,0,0,1920,1080,{});a.textAlign='center';a.font='italic bold 32px Georgia,serif';a.fillStyle='rgba(18,80,92,.5)';for(const q of [['HİNT OKYANUSU',74,8],['BÜYÜK',136,26],['OKYANUS',136,23.2]])a.fillText(q[0],pr.x(q[1]),pr.y(q[2]));a.font='bold 34px '+FONT;a.fillStyle='rgba(120,85,45,.42)';for(const q of [['AFRİKA',14,14],['ASYA',112,44]])a.fillText(q[0],pr.x(q[1]),pr.y(q[2]));rose(a,1770,860,70)}
  /* seçili şehrin çizgisi ve noktası büyür: hangi ad nerede, tek bakışta */
  function ciz(on){if(!c)return;c.drawImage(alt,0,0);c.lineCap='round';for(const k of [...K.filter(q=>q!==on),on]){const[x,y]=yer(k),[a,b]=HYER[k],s=k===on;for(const[w,r]of s?[[14,'#fff'],[7,'#12616e']]:[[7,'rgba(255,255,255,.8)'],[3,'#8a6a45']]){c.lineWidth=w;c.strokeStyle=r;c.beginPath();c.moveTo(x,y);c.lineTo(a,b);c.stroke()}}
    for(const k of [...K.filter(q=>q!==on),on]){const[x,y]=yer(k),s=k===on;el(c,x,y,s?17:9,s?17:9,'#fff');el(c,x,y,s?12:6,s?12:6,k===cur?'#f2a93b':P.brick)}}
  p.onFocus(p.f)})}}
{const st=document.createElement('style');st.textContent=`.w3 .mh{max-width:1600px}.w3 .sehir{position:absolute;transform:translate(-50%,-50%);font:inherit;font-weight:bold;font-size:36px;line-height:1;padding:9px 18px 11px;border:0;border-radius:18px;background:#fffaf0;color:#172a33;box-shadow:0 3px 8px rgba(60,40,10,.3);white-space:nowrap;cursor:pointer}.w3 .sehir.cur{background:#f2a93b}.w3 .sehir.on{outline:7px solid #12616e;box-shadow:0 0 0 13px #fff,0 8px 20px rgba(60,40,10,.4);z-index:2}`;document.head.appendChild(st)}
