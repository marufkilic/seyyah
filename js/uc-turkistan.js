'use strict';
/* Türkistan (bugün Kazakistan): Hoca Ahmet Yesevî Türbesi'nin önü ve içindeki büyük kazanlı salon.
   Salonda olmak = Yavuz'un x'i 40'tan büyük. Kabir gösterilmez, yalnızca kapısı görünür. */
const TURSIRA=['tur-otag','tur-kasik','tur-kazan'],DURAKTU=[18.2,9];
Object.assign(VEREN,{'tur-otag':'tu_dana','tur-kasik':'tu_usta','tur-kazan':'tu_nurlan'});
CITYQ.turkistan=TURSIRA;CITYN.turkistan='TÜRKİSTAN';
if(U3.q.get('eski')!=='1')PORTS.turkistan={n:'Türkistan',u:'Kazakistan',p:[68.27,43.3],ok:1,hava:1,y:'Uçsuz bucaksız bozkırda bir bilgelik şehri. Uçakla gideriz.'};
VAR.turkistan='Burası <b>Türkistan</b>, bugün Kazakistan’da bir şehir. <b>Hoca Ahmet Yesevî</b> burada yaşadı.';
Object.assign(QUESTS,{
 'tur-otag':{t:'Keçe otağ',i:'⛺',learn:['b:otag'],fact:'Keçe otağ taşınabilen bir evdir. Tepesindeki halkaya şanırak denir ve babadan oğula miras kalır.'},
 'tur-kasik':{t:'Tahta kaşık',i:'🥄',learn:['b:merhem'],fact:'Hoca Ahmet Yesevî’nin tahta kaşık yapıp sattığı, elinin emeğiyle geçindiği anlatılır.'},
 'tur-kazan':{t:'Misafir sofrası',i:'🍲',learn:['b:pay'],fact:'Türbedeki büyük kazan yaklaşık 2 tondur. İçindeki su, cuma namazından sonra herkese dağıtılırmış.'}});
Object.assign(FACTS,{
 'b:otag':{q:'Keçe otağın tepesindeki halkanın adı ne?',a:'Şanırak',w:['Dombra','Kazan'],h:'Babadan oğula miras kalır.'},
 'b:merhem':{q:'“Gönlü kırık görsen merhem ol” ne demek?',a:'Üzgün olanı teselli et',w:['İlaç sat','Hızlı koş'],h:'Hoca Ahmet Yesevî’nin öğüdüdür.'},
 'b:pay':{q:'20 çöreği 5 misafire eşit paylaştırırsak kaçar düşer?',a:'4',w:['3','6'],h:'5 + 5 + 5 + 5 = 20'}});
{const T='#dba97c';Object.assign(CAST,{
 tu_dana:{name:'Dana',kid:1,skin:T,hair:'#c4433a',hs:'cap',cap:'#c4433a',top:'#c4433a',pants:'#f4efe2',skirt:1},
 tu_usta:{name:'Kaşıkçı Usta',skin:'#c98f62',hair:'#efe9dc',hs:'cap',cap:'#f4efe2',top:'#3f6f8a',pants:'#5b4632',beard:'#efe9dc',apron:'#a87d55'},
 tu_nurlan:{name:'Nurlan Amca',skin:T,hair:'#1d1410',hs:'cap',cap:'#2f6b8a',top:'#2f6b8a',pants:'#3a3f4a',skirt:1,mous:1},
 tu_ozan:{name:'Ozan Erlan',skin:'#cf9a6c',hair:'#1d1410',hs:'cap',cap:'#f4efe2',top:'#8f3f6a',pants:'#3a3f4a',skirt:1,mous:1},
 tu_ayca:{name:'Öğretmen Ayça',skin:'#e6b88c',hair:'#3f9a94',hs:'scarf',top:'#e2b24a',pants:'#8a6a3a',skirt:1}})}
FLAG.kz={r:2,d(c,h){c.fillStyle='#00abc2';c.fillRect(0,0,h*2,h);const X=h*1.03,Y=h*.42,S='#ffec2d';c.fillStyle=S;for(let i=0;i<32;i++){c.save();c.translate(X,Y);c.rotate(i*TAU/32);c.beginPath();c.ellipse(0,-h*.235,h*.012,h*.05,0,0,TAU);c.fill();c.restore()}c.beginPath();c.arc(X,Y,h*.165,0,TAU);c.fill();c.beginPath();c.moveTo(X-h*.42,h*.5);c.quadraticCurveTo(X-h*.2,h*.76,X,h*.72);c.quadraticCurveTo(X+h*.2,h*.76,X+h*.42,h*.5);c.quadraticCurveTo(X+h*.3,h*.86,X+h*.06,h*.83);c.lineTo(X,h*.92);c.lineTo(X-h*.06,h*.83);c.quadraticCurveTo(X-h*.3,h*.86,X-h*.42,h*.5);c.fill();for(let i=0;i<6;i++){const y=h*(.1+i*.16);c.lineWidth=h*.022;c.strokeStyle=S;for(const k of [-1,1]){c.beginPath();c.arc(h*.11+k*h*.035,y,h*.035,0,TAU*.8);c.stroke()}}}};

const OTX=10.6,OTZ=.4,KSX=-12.6,KSZ=1.4,TSX=64,SFX=TSX+6.3;
/* keçe otağın parçaları (ayrı ayrı; r yarıçap, kapı +z) */
const OTAG={
 kerege(y,r){for(let i=0;i<30;i++){const a=(i+.5)*TAU/30;if(Math.cos(a)>.965)continue;y.it(Math.sin(a)*r,0,Math.cos(a)*r,a);for(const k of [-1,1])y.kutu(.07,2,.05,k>0?'#b5532f':'#9c4527',0,-.08,k*.03,{r:[0,0,k*.62]});y.cik()}y.hal(r,.05,'#8a3f24',0,1.72,0,{r:[Math.PI/2,0,0],k:40})},
 kapi(y,r){y.kutu(1.4,1.95,.16,'#7a3f24',0,0,r);for(const k of [-.31,.31]){y.kutu(.56,1.7,.1,'#c4703a',k,.08,r+.06);y.kutu(.36,.5,.06,'#e2b24a',k,1,r+.1);y.kutu(.36,.5,.06,'#2f8f9f',k,.3,r+.1)}},
 sanirak(y){y.hal(.72,.09,'#b5532f',0,3.05,0,{r:[Math.PI/2,0,0],k:24});for(const b of [0,Math.PI/2])for(const q of [-.14,.14]){y.it(0,3.05,0,b);y.hal(.7,.04,'#e2b24a',0,0,q,{a:Math.PI,k:16,s:[1,.45,1]});y.cik()}},
 uyk(y,r){for(let i=0;i<26;i++){const a=i*TAU/26,L=Math.hypot(r-.72,1.33);y.it(0,0,0,a);y.kutu(.07,.07,L,'#c4703a',0,2.36,(r+.72)/2,{r:[Math.atan2(1.33,r-.72),0,0]});y.cik()}},
 kece(y,r){const g=.62;y.sil(r+.1,r+.16,1.76,'#f3ecdb',0,0,0,{k:32,acik:1,a0:g/r*1.05,a1:TAU-2*g/r*1.05});y.sil(.74,r+.2,1.36,'#f7f1e2',0,1.72,0,{k:32,acik:1});for(let i=0;i<32;i++){const a=(i+.5)*TAU/32;if(Math.cos(a)>.95)continue;y.it(Math.sin(a)*(r+.17),0,Math.cos(a)*(r+.17),a);y.kutu(.42,.3,.04,i%2?'#c4433a':'#2f8f9f',0,1.38,0);y.kutu(.2,.16,.06,'#f2c23b',0,1.45,0);y.cik()}y.hal(r+.18,.05,'#c4433a',0,1.74,0,{r:[Math.PI/2,0,0],k:36});y.hal(.78,.07,'#c4433a',0,3.06,0,{r:[Math.PI/2,0,0],k:24})}};
function otag3(y,x,z,r=2.6,ry=0){y.it(x,0,z,ry);y.sil(r,r,.03,'#6b4a32',0,0,0,{k:24});OTAG.kapi(y,r);OTAG.sanirak(y);OTAG.kece(y,r);y.cik()}
/* [anahtar, ad, ne işe yarar, önce gerekenler, uyarı] */
const OTP=[['kece','Keçe','sıcacık tutan yün örtü',['kerege','kapi','sanirak','uyk'],'Örtüyü tutacak <b>iskelet</b> daha bitmedi.'],
 ['uyk','Uyk','çatının uzun çubukları',['kerege','sanirak'],'Çubuklar <b>duvardan halkaya</b> uzanır. İkisi de lazım.'],
 ['kerege','Kerege','açılıp kapanan duvar',[],''],
 ['sanirak','Şanırak','tepedeki halka, ışık oradan girer',['kerege'],'Halka en tepede durur. Önce <b>duvar</b> lazım.'],
 ['kapi','Kapı','oymalı tahta kapı',['kerege'],'Kapıyı bağlayacak bir <b>duvar</b> lazım.']];
const KASIK=['0111000000','1111100000','1111111111','1111100000','0111000000'],KSN=10,KSM=5,KSA=.27;
const TSOFRA=[[12,4,'kâse su'],[20,5,'çörek'],[30,6,'çörek'],[6,2,'kâse su'],[8,4,'çörek'],[10,5,'çörek']],tsof=t=>TSOFRA[t+(S.kolay?3:0)]; // son üçü kolay sorular

const turBitti=()=>TURSIRA.every(k=>S.q[k]);
U3.yer.turkistan={sinir:[-21,-11,95,27],alan:[[-19.4,19.4,-9.4,14],[TSX-8.2,TSX+8.2,-8,8]],sira:()=>turBitti()?null:enAz(TURSIRA),get yolda(){return turBitti()?'Ay’a gitmek için durağa git':'Türkistan’ı gez'},sis:'#f0dfb8',hava:{gok:['#fdeac2','#a5d9ee','#3490d8'],yarim:['#edf5ff','#cdb584',1.65],gunes:['#fff1cc',2.5],bulut:1,bulutR:'#b3b2b8'},
kur(sc){const y=new Yigin(),u=new Yigin(),ic=new Yigin(),R=seeded(61),dz=(r,o)=>new T3.MeshLambertMaterial(Object.assign({color:r},o));
  this.zemin(-300,300,-300,300,detay(dz('#abae66')),-.08);this.zemin(-20.4,20.4,-13,15,parlakYer('#c2ab82',['#e3d0a8','#dac69c','#eadab4'],[8,6],5),0);
  // ---- türbe: ön kapı yarım kalmış, tuğla; gövde çinili ----
  const TG='#d8b483',TK='#c49c6a',ZF=-12.4,TO=.64,TZ=ZF*(1-TO)-.4;y.it(0,0,TZ,0,TO);
  y.ekle(sivriGovde(15,18.4,8.4,8.6,14,5),TG,0,0,ZF-5,{g:.14});y.kutu(8.6,14.6,.4,TK,0,0,ZF-4.9);
  for(let i=0;i<15;i++)y.kutu(1,.3+((i*7)%5)*.28,4.6,i%2?TG:TK,-7+i,18.4,ZF-2.6);
  for(const k of [-1,1]){y.sil(1.55,2.05,17.4,TG,k*8.7,0,ZF-1.6,{k:18,g:.14});for(let i=0;i<4;i++)y.sil(1.66-i*.03,1.7-i*.03,.24,TK,k*8.7,14-i*3.4,ZF-1.6,{k:18});y.sil(1.2,1.5,.7,TK,k*8.7,17.4,ZF-1.6,{k:9});
    // yarım kalan yapının ahşap iskele kirişleri
    for(let j=0;j<7;j++)for(const q of [5.1,6.7])y.sil(.09,.09,1.3,'#7a5638',k*q,3.4+j*2.1,ZF+.3,{r:[Math.PI/2,0,0],k:6})}
  for(let j=0;j<3;j++)y.sil(.1,.1,8.4,'#7a5638',0,9.6+j*1.5-4.2,ZF-1.2,{r:[0,0,Math.PI/2],k:6});
  // iç kapı
  y.ekle(kemerIci(4.6,4.2,6.6),'#1f8fa6',0,0,ZF-4.66);y.ekle(kemerIci(3.9,4,6),'#f3ead2',0,0,ZF-4.62);y.ekle(kemerIci(2.7,2.6,4.2),'#24508c',0,0,ZF-4.58);y.ekle(kemerIci(2.2,2.5,3.8),'#6b4426',0,0,ZF-4.54);y.kutu(.07,3.6,.05,'#e2b24a',0,0,ZF-4.5);for(const k of [-.4,.4])y.top(.09,'#e2b24a',k,1.7,ZF-4.48,{k:8,k2:6});for(let i=0;i<4;i++)y.kutu(5.4-i*.3,.09,1,'#e9dcc0',0,i*.03,ZF-.6-i*1.05);
  y.kutu(26,11.2,32,TG,0,0,ZF-20.6);
  {const tg=new T3.Group(),m=dz('#ffffff',{map:doku(512,512,(c,w)=>{c.fillStyle='#dcb988';c.fillRect(0,0,w,w);c.strokeStyle='rgba(150,110,70,.35)';c.lineWidth=2;for(let j=0;j<32;j++){c.beginPath();c.moveTo(0,j*16);c.lineTo(w,j*16);c.stroke()}const B=['#1f8fa6','#24508c'];for(let j=0;j<4;j++)for(let i=0;i<4;i++){const X=i*128+64,Y=j*128+64;for(let k=0;k<4;k++){c.save();c.translate(X,Y);c.rotate(k*Math.PI/2);c.fillStyle=B[(i+j)%2];c.fillRect(-7,-58,14,40);c.fillRect(-7,-58,36,13);c.fillStyle=B[(i+j+1)%2];c.fillRect(20,-30,13,13);c.restore()}c.save();c.translate(X,Y);c.rotate(Math.PI/4);c.fillStyle='#f3ead2';c.fillRect(-9,-9,18,18);c.restore()}},[7,2.2])});detay(m,{temiz:1});
    for(const k of [-1,1]){const q=new T3.Mesh(new T3.PlaneGeometry(32,10),m);q.position.set(k*13.05,5.7,ZF-20.6);q.rotation.y=k*Math.PI/2;q.receiveShadow=true;tg.add(q)}tg.scale.setScalar(TO);tg.position.z=TZ;sc.add(tg)}
  for(const h of [.4,10.6]){y.kutu(26.3,.5,32.3,h>1?'#1f8fa6':'#c9b48a',0,h,ZF-20.6)}
  // büyük kubbe ve dilimli kubbe
  y.sil(6.5,6.8,3.2,TG,0,11.2,ZF-16,{k:32});for(const [h,r] of [[11.5,'#1f8fa6'],[12.6,'#24508c'],[13.8,'#1f8fa6']])y.sil(6.75,6.8,.5,r,0,h,ZF-16,{k:32});y.top(6.55,'#2fa9b8',0,14.4,ZF-16,{k:32,k2:12,t1:Math.PI/2,s:[1,1.02,1],g:.25});y.sil(.07,.1,1.6,P.saf,0,21,ZF-16,{k:7});y.top(.3,P.saf,0,22.2,ZF-16,{k:9,k2:7});
  y.sil(4.3,4.5,2.4,TG,0,11.2,ZF-31,{k:28});kubbeS(y,0,13.4,ZF-31,3.9,.13);y.cik();
  this.engel.push({k:[-7,-2.8,-18,-11.4]},{k:[2.8,7,-18,-11.4]});this.duvar.push([-7.1,7.1,-40,-11.6,13],[-8.8,8.8,-40,-15,9]);
  // ---- keçe otağlar ----
  otag3(y,16.2,-6.4,2.5,-.5);this.engel.push({x:16.2,z:-6.4,r:2.95});this.duvar.push([13.6,18.8,-9,-3.8,3.4]);for(const [x,z,r,a] of [[27,-3,2.8,-1.2],[33,4,2.6,-1.6],[29.6,14,2.9,-1.9],[38,-10,2.7,-1]])otag3(u,x,z,r,a);
  this.zemin(OTX-3.2,OTX+3.2,OTZ-3.2,OTZ+3.2,detay(dz('#a9a35c')),.012);
  {const mk=f=>{const q=new Yigin();f(q);return q.ag(1,MATC)},g=this.otP={};for(const k in OTAG){const m=mk(q=>OTAG[k](q,2.6));m.position.set(OTX,0,OTZ);sc.add(m);g[k]=m}
   // seçilecek parçalar: küçük örnekler ve adları
   this.otO=OTP.map(([k,ad],i)=>{const o=new T3.Group(),m=mk(q=>{if(k==='kerege'){for(let n=0;n<7;n++)for(const s of [-1,1])q.kutu(.06,1.15,.04,s>0?'#b5532f':'#9c4527',-.5+n*.17,0,s*.03,{r:[0,0,s*.55]})}else if(k==='kapi'){q.kutu(.8,1.15,.12,'#7a3f24',0,0,0);for(const s of [-.18,.18]){q.kutu(.31,1,.08,'#c4703a',s,.06,.05);q.kutu(.2,.3,.05,'#e2b24a',s,.6,.08);q.kutu(.2,.3,.05,'#2f8f9f',s,.16,.08)}}else if(k==='sanirak'){q.hal(.52,.07,'#b5532f',0,.6,0,{k:22});for(const b of [-.12,.12]){q.kutu(1,.05,.05,'#e2b24a',0,.58+b,0);q.kutu(.05,1,.05,'#e2b24a',b,.1,0)}}else if(k==='uyk'){for(let n=0;n<7;n++)q.kutu(.08,1.3,.08,n%2?'#c4703a':'#d98a4a',-.36+n*.12,0,(n%3)*.08,{r:[0,0,(n-3)*.05]})}else{q.sil(.34,.34,1.1,'#f3ecdb',0,.36,0,{r:[0,0,Math.PI/2],k:16});for(const s of [-.35,.35])q.sil(.36,.36,.1,'#c4433a',s,.86,0,{r:[0,0,Math.PI/2],k:16})}});m.position.y=.06;o.add(m);const l=yaziLevha(ad,1.36,.42,'#fff6dc','#2b3a42',104);l.material=new T3.MeshBasicMaterial({map:l.material.map});l.rotation.x=-.75;l.position.set(0,.16,.92);o.add(l);o.position.set(OTX+(i-2)*1.62,0,OTZ+4.5);sc.add(o);return o})}
  {const s=new Yigin();s.ekle(new T3.ConeGeometry(.22,.4,4),'#ffcf4a',0,0,0,{r:[Math.PI,0,0]});this.tuI=s.ag(0);sc.add(this.tuI)}
  // ---- kaşıkçı tezgâhı ----
  for(const a of [-2.3,2.3])for(const b of [-1.7,1.5])y.sil(.08,.09,2.7,'#7a5638',KSX+a,0,KSZ-.6+b,{k:7});{const q=new Yigin();for(let i=0;i<6;i++)q.kutu(.82,.07,3.8,i%2?'#f3ead2':'#2f8f9f',KSX-2.05+i*.82,2.72,KSZ-.6,{r:[.08,0,0]});this.tnt=q.ag(1);sc.add(this.tnt)}
  y.kutu(3.4,.12,1.8,'#9a6b40',KSX,.78,KSZ);for(const a of [-1.5,1.5])for(const b of [-.7,.7])y.kutu(.14,.78,.14,'#7a5030',KSX+a,0,KSZ+b);y.kutu(3.6,.1,.5,'#8a6238',KSX,1.5,KSZ-2);for(let i=0;i<8;i++){const x=KSX-1.5+i*.43;y.ekle(new T3.SphereGeometry(.13,10,7),['#d9a86a','#c98f52','#e3bd84'][i%3],x,1.9,KSZ-1.95,{s:[.85,1.15,.4]});y.sil(.03,.035,.42,'#c98f52',x,1.5,KSZ-1.95,{k:6})}for(const k of [-1.6,1.6])y.kutu(.1,1.5,.1,'#7a5030',KSX+k,0,KSZ-2);
  this.engel.push({k:[KSX-1.9,KSX+1.9,KSZ-1.05,KSZ+1.05]},{k:[KSX-2,KSX+2,KSZ-2.4,KSZ-1.6]});for(const a of [-2.3,2.3])for(const b of [-1.7,1.5])this.engel.push({x:KSX+a,z:KSZ-.6+b,r:.2});
  {const im=new T3.InstancedMesh(new T3.BoxGeometry(KSA*.97,.2,KSA*.97),new T3.MeshLambertMaterial({color:'#ffffff'}),KSN*KSM);im.frustumCulled=false;im.castShadow=true;const c=new T3.Color();for(let j=0;j<KSM;j++)for(let i=0;i<KSN;i++)im.setColorAt(j*KSN+i,c.set(KASIK[j][i]==='1'?((i+j)%2?'#f0d29a':'#ecca8e'):((i+j)%2?'#a87444':'#9c6a3c')));sc.add(im);this.ksB=im;this.M5=new T3.Matrix4();
   const q=new Yigin();q.ekle(new T3.SphereGeometry(.62,22,12),'#e6bd7c',0,0,0,{s:[1,.26,.98]});q.ekle(new T3.SphereGeometry(.5,20,10),'#c99a58',0,.09,0,{s:[1,.2,.96]});q.kap(.09,1.35,'#e6bd7c',1.25,.02,0,{r:[0,0,Math.PI/2]});for(let i=0;i<4;i++)q.hal(.1,.025,i%2?'#c4433a':'#2f8f9f',1.45+i*.13,.02,0,{r:[0,Math.PI/2,0],k:12});q.top(.13,'#c4433a',2,.02,0,{k:10,k2:7});this.ksK=q.ag(1);this.ksK.position.set(KSX-.68,1.12,KSZ);sc.add(this.ksK);
   const s=new T3.Mesh(new T3.PlaneGeometry(KSA*1.25,KSA*1.25),new T3.MeshBasicMaterial({color:'#ffcf4a',transparent:true,opacity:.7,depthTest:false}));s.rotation.x=-Math.PI/2;s.renderOrder=4;sc.add(s);this.ksS=s;const t=new T3.InstancedMesh(new T3.BoxGeometry(.13,.03,.08),dz('#d9a86a'),24);t.frustumCulled=false;t.count=0;sc.add(t);this.ksT=t}
  // atlar, kartal, bayrak, ağaçlar
  for(const [x,z,a,r,k,s] of [[24.4,1.6,-1.1,'#8a4f2c','#2b1c14',1],[26,6.6,-2.2,'#d9c39a','#8a6a44',1],[30,8.6,.6,'#4a3428','#1d1410',.72]]){u.it(x,0,z,a,s);at3(u,r,k);u.cik()}
  {const q=new Yigin();q.top(.34,'#6b4a2c',0,0,0,{k:9,k2:7,s:[.7,.6,1.7]});q.top(.2,'#8a6238',0,.08,.62,{k:8,k2:6});q.ekle(new T3.ConeGeometry(.07,.2,6),'#e2b24a',0,.04,.84,{r:[Math.PI/2,0,0]});q.kutu(.5,.04,.6,'#5b3d24',0,0,-.75);const g=q.ag(0),kn=s=>{const w=new Yigin();w.kutu(1.2,.05,.62,'#6b4a2c',s*.6,0,0);for(let i=0;i<4;i++)w.kutu(.15,.04,.62,'#3f2a1a',s*(.86+i*.17),0,-.28-i*.02);const m=w.ag(0);m.position.y=.05;return m};this.krt=new T3.Group();this.krt.k=[kn(-1),kn(1)];this.krt.add(g,...this.krt.k);sc.add(this.krt)}
  y.sil(.06,.08,6,'#e9e2d0',-17.6,0,-4.4,{k:8});{const b=bayrak('kz',1.5);b.position.set(-17.55,4.4,-4.4);sc.add(b)}this.engel.push({x:-17.6,z:-4.4,r:.3});
  for(const [x,z,s] of [[-17.8,-8.2,1.2],[-14.2,-8.6,1],[-18.2,12.4,1.15],[4.4,12.8,.95],[-6.4,12.9,1.05]]){const q=new Yigin();agacDolgun(q,s);const m=q.ag(3,detay(new T3.MeshLambertMaterial({vertexColors:true}),{sallan:1}));m.position.set(x,0,z);sc.add(m);this.agac.push({m,x,z,s});this.engel.push({x,z,r:.5})}
  // ozanın halısı
  y.kutu(2.8,.04,2,'#a83f3a',-3.6,0,6.4);y.kutu(2.4,.05,1.6,'#e2b24a',-3.6,0,6.4);y.kutu(2.2,.06,1.4,'#2f6b8a',-3.6,0,6.4);
  otobus3(sc,21.4,9,-Math.PI/2,'HAVAALANI');this.engel.push({k:[19.8,23,4.9,13.1]});this.duvar.push([20,22.8,5.1,12.9,4]);
  // bozkır: baharda yeşil, yabani laleler; kuzeydoğuda Karatau
  const bos=(x,z)=>Math.abs(x)<22&&z>-40&&z<17||Math.abs(x-TSX)<12&&Math.abs(z)<13;
  for(let i=0;i<120;i++){const a=R()*TAU,r=30+R()*100,x=Math.sin(a)*r,z=Math.cos(a)*r+4;if(bos(x,z))continue;if(i%4===0)agac(u,x,z,1+R()*.7,0,'#739c40');else for(let k=0;k<3;k++)u.ekle(new T3.ConeGeometry(.22,.7+R()*.4,4),['#93a04c','#a69a50','#b5b05e'][k],x+k*.3,.3,z+R()*.4)}
  otlar(y,250,12,Q=>{const n=Q(),x=n<.4?-20+Q()*42:n<.7?-21-Q()*13:21.5+Q()*13,z=n<.4?15.3+Q()*12:-14+Q()*40;return Math.abs(x-16.2)<3&&z<0?null:[x,z]},['#e0352c','#f2b632','#e8542f','#f6f2e4']);
  /* meydanın kenarında gül bahçesi */{const Q=seeded(24);for(let i=0;i<40;i++){const b=i<24,x=b?-18+i*1.45:-20.9,z=b?15.5+Q()*.8:-11+(i-24)*1.6,r=.42+Q()*.3;if(b&&Math.abs(x)<2)continue;y.top(r,i%2?'#5f8f3a':'#4f7f34',x,r*.4,z,{k:8,k2:6,s:[1.2,.85,1.1]});for(let k=0;k<5;k++){const a=Q()*TAU,e=.3+Q()*.9;y.top(.09,['#d8392f','#e27ab2','#f6f2e4','#f0a93a'][i%4],x+Math.sin(a)*Math.sin(e)*r*1.2,r*.4+Math.cos(e)*r*.88,z+Math.cos(a)*Math.sin(e)*r*1.1,{k:5,k2:3})}}}
  /* koyunlar */for(let i=0;i<34;i++){const n=i<20,x=n?40+R()*34:-26-R()*26,z=n?-16+R()*44:2+R()*30,a=R()*TAU;if(bos(x,z))continue;const S1=i%5?'#f1ead9':'#5b4a3c';u.it(x,0,z,a);u.top(.46,S1,0,.66,0,{k:8,k2:6,s:[.8,.78,1.15],g:.2});u.top(.3,S1,0,.74,.3,{k:7,k2:5});u.top(.17,'#3f3630',0,.82,.66,{k:7,k2:5,s:[.8,.9,1.2]});for(const p of [-.18,.18])for(const q of [-.3,.3])u.sil(.05,.05,.4,'#3f3630',p,0,q,{k:4});u.cik()}
  /* uzak otağlar */for(const [x,z,r,a] of [[-34,-8,2.7,1.3],[-32,21,2.8,2.2],[4,34,2.6,3.1]])otag3(u,x,z,r,a);
  sc.add(dagHalka({r0:112,r1:190,n:150,h:a=>6+9*Math.max(0,Math.sin(a*2+.6)),renk:['#a9ad66','#95a05a','#b0a66c'],to:81,yumusak:1}),dagHalka({r0:165,r1:245,n:170,h:a=>5+54*Math.pow(Math.max(0,Math.cos(a+1.05)*.6+.4),1.5)*(.8+.2*Math.cos(a*6)),renk:['#a1946f','#87867a','#737c86'],to:82,kar:36}));
  // ---- salon: ortada büyük kazan ----
  const X=TSX,H=8.4,AK='#f3ecdc',MV='#2f8fa8',LC='#24508c';
  this.icZ=[];{const z=new T3.Mesh(new T3.PlaneGeometry(18.4,18.4),tasYer('#a89572',['#dccbaa','#d2bf9a','#e5d6b6'],[3,3],9));z.rotation.x=-Math.PI/2;z.position.set(X,0,0);z.receiveShadow=true;this.icZ.push(z)}
  for(let n=0;n<4;n++){ic.it(X,0,0,n*Math.PI/2);ic.kutu(18.8,H,.5,AK,0,0,-9.3,{g:.12});ic.kutu(18.8,1.5,.6,MV,0,0,-9.3);ic.kutu(18.8,.16,.66,LC,0,1.5,-9.3);ic.kutu(18.8,.4,.7,MV,0,H-.5,-9.3);
    ic.ekle(kemerIci(7.4,4.4,7.4),LC,0,0,-9.02);ic.ekle(kemerIci(6.9,4.3,7),AK,0,0,-8.99);ic.ekle(kemerIci(6.3,4.2,6.5),'#e6dcc4',0,0,-8.96);
    for(const k of [-6.4,6.4]){ic.ekle(kemerIci(2.2,2.6,4),MV,k,1.8,-9.02);ic.ekle(kemerIci(1.8,2.5,3.6),AK,k,1.9,-8.99)}
    // mukarnas: köşelerden kubbeye basamak basamak
    for(let i=0;i<4;i++)for(let j=0;j<=6-i;j++)ic.top(.62-i*.05,i%2?'#e6dcc4':AK,-9+i*.75+j*.75,H-.3+i*.75,-9+i*.75+(6-i-j)*.75,{k:7,k2:5,t0:Math.PI/2,t1:Math.PI/2,s:[1,1.2,1]});
    ic.cik()}
  ic.top(10.6,AK,X,H+.1,0,{k:36,k2:12,t1:Math.PI/2,s:[1,.62,1]});for(const [r,h,n] of [[9,2.9,28],[7,4.7,22],[4.6,5.9,16],[2,6.5,8]])for(let i=0;i<n;i++){const a=i*TAU/n;ic.top(.34,i%2?MV:LC,X+Math.sin(a)*r,H+h,Math.cos(a)*r,{k:7,k2:5,s:[1,.5,1]})}
  // türbe kapısı (kuzey) ve çıkış kapısı (güney)
  ic.ekle(kemerIci(3.4,3,4.8),'#1d6f5a',X,0,-8.92);ic.ekle(kemerIci(2.7,2.8,4.2),'#6b4426',X,0,-8.88);ic.kutu(.07,4,.05,'#e2b24a',X,0,-8.84);for(const k of [-.68,.68])for(let i=0;i<3;i++){ic.kutu(.8,.8,.05,'#8a5a34',X+k,.4+i*1.05,-8.85);ic.kutu(.4,.4,.06,'#e2b24a',X+k,.6+i*1.05,-8.84)}
  ic.it(X,0,0,Math.PI);ic.ekle(kemerIci(3.2,2.8,4.4),'#1f8fa6',0,0,-8.92);ic.ekle(kemerIci(2.6,2.6,3.9),'#fff3cf',0,0,-8.88);ic.cik();
  // kazan
  ic.sil(1.9,2.1,.35,'#cbb892',X,0,0,{k:24});ic.sil(.55,.95,.7,'#5f6b52',X,.35,0,{k:20});ic.ekle(new T3.SphereGeometry(1.75,30,12,0,TAU,Math.PI/2,Math.PI/2),'#6f7a58',X,2.3,0,{s:[1,.78,1],g:.35});ic.sil(1.78,1.75,.5,'#7a8560',X,2.3,0,{k:30,acik:1});ic.sil(1.6,1.6,.03,'#7fc4d6',X,2.62,0,{k:28});ic.hal(1.78,.1,'#8f9a6c',X,2.8,0,{r:[Math.PI/2,0,0],k:32});for(const h of [2.36,2.66])ic.hal(1.79,.03,'#c9b26a',X,h,0,{r:[Math.PI/2,0,0],k:32});for(let i=0;i<10;i++){const a=i*TAU/10;ic.it(X,2.42,0,a);if(i%2)ic.hal(.16,.05,'#8f9a6c',0,-.1,1.86,{k:12});else ic.top(.13,'#c9b26a',0,.09,1.8,{k:9,k2:7});ic.cik()}
  // sofra: alçak uzun masa
  ic.kutu(1.5,.66,9.6,'#8a5a34',SFX,0,0);ic.kutu(1.7,.08,9.8,'#c4433a',SFX,.66,0);ic.kutu(1.4,.09,9.4,'#f3ead2',SFX,.66,0);for(let i=0;i<13;i++)for(const k of [-.77,.77])ic.kutu(.1,.1,.34,'#f2c23b',SFX+k,.66,-4.6+i*.77);
  for(const [x,z,r] of [[X-5,-4.6,'#2f6b8a'],[X-5,4.6,'#a83f3a']]){ic.kutu(3.6,.03,2.4,r,x,0,z);ic.kutu(3.2,.04,2,'#e2b24a',x,0,z);ic.kutu(3,.05,1.8,r,x,0,z)}
  this.icG=new T3.Group();this.icG.add(ic.ag(2,MATC),...this.icZ);sc.add(this.icG);
  this.engel.push({x:X,z:0,r:2.3},{k:[SFX-1.1,X+9,-5.3,5.3]});this.duvar.push([X-30,X-8.9,-30,30,30],[X+8.9,X+30,-30,30,30],[X-9,X+9,-30,-8.9,30],[X-9,X+9,8.9,30,30],[X-1.7,X+1.7,-1.7,1.7,3]);
  // tabaklar ve paylaşılacaklar
  {const q=new Yigin();q.sil(.44,.3,.1,'#2f8f9f',0,0,0,{k:20});q.sil(.36,.36,.02,'#f3ead2',0,.09,0,{k:20});const g=q.ag(0);this.tab=[0,1,2,3,4,5].map(()=>{const m=new T3.Mesh(g.geometry,g.material);sc.add(m);return m});
   const b=new Yigin();b.top(.15,'#e0a04a',0,0,0,{k:10,k2:7,s:[1.15,.85,1]});const bg=b.ag(0),k=new Yigin();k.sil(.15,.09,.16,'#f7f1e2',0,-.08,0,{k:12});k.sil(.125,.125,.02,'#6fbfd6',0,.07,0,{k:12});const kg=k.ag(0);this.pay=[[kg,12],[bg,30]].map(([m,n])=>{const o=new T3.InstancedMesh(m.geometry,m.material,n);o.frustumCulled=false;o.count=0;sc.add(o);return o});
   const t=new Yigin();t.sil(1.05,.95,.1,'#c9a24a',0,.62,0,{k:26});t.sil(.12,.3,.62,'#8a5a34',0,0,0,{k:10});this.tep=t.ag(1);this.tep.position.set(SFX-2.1,0,0);sc.add(this.tep)}
  sc.add(y.ag(3,MATT),u.ag(0,MATT),dipGolge(this.engel.filter(e=>(e.k?e.k[0]:e.x)<40),()=>0));this.guvT=guvercinler(sc,14,[-6,6,-6,3],12,[0,-16,15,17]);this.dumO=Canli.duman(sc,[[16.2,3.2,-6.4,.7],[27,3.4,-3,.8],[29.6,3.5,14,.8]]);this.halk4=new Kalabalik(sc,12,KUDHALK);sc.fog.far=Math.max(sc.fog.far,380);
  this.koy('tu_dana',OTX-4.4,OTZ+2.4,.9);this.koy('tu_usta',KSX+3.2,KSZ+1.2,1.2);this.koy('tu_ozan',-3.6,6.3,.4);this.koy('tu_ayca',4.6,-7.6,.4);this.koy('tu_nurlan',X+3.9,6.4,-2.3);
  // dombra: ozanın elinde
  {const q=new Yigin();q.ekle(new T3.SphereGeometry(.27,16,10),'#b5703a',0,0,0,{s:[1,1.25,.45]});q.kutu(.07,1,.05,'#7a4a2a',0,.28,0);q.kutu(.12,.18,.06,'#5b3520',0,1.26,0);for(const k of [-.015,.015])q.kutu(.008,1.3,.01,'#fff',k,-.1,.13);const m=q.ag(1);m.position.set(-3.46,.86,6.74);m.rotation.set(0,.4,-1.05);sc.add(m)}
  for(const id of ['tu_dana','tu_usta','tu_ozan','tu_ayca','tu_nurlan'])this.engel.push({x:this.kisi[id].x,z:this.kisi[id].z,r:.42})},
oynat(dt,t){const M=this.mod,O=M&&M.ota,B=M&&M.kas,F=M&&M.sof,K=this.kisi,H=this.halk4,ice=this.yav.x>40,m5=this.M5;
  this.guvT(dt,t,this.yav.x,this.yav.z,!ice);this.dumO(t).visible=!ice;this.icG.visible=ice;for(const id of ['tu_dana','tu_usta','tu_ozan','tu_ayca'])K[id].kok.visible=!ice;K.tu_nurlan.kok.visible=ice;
  // gezenler; salonda sofradaki misafirler
  const sn=F?tsof(F.t)[1]:6,mz=i=>(i-(sn-1)/2)*1.5;for(let i=0;i<12;i++){let x=-300,z=0,q=0;if(ice){if(i<sn){x=SFX+1.55;z=mz(i);q=-Math.PI/2}}else if(i<8){const U=32,v=((t*(.75+i*.06)+i*8.3)%(U*2)+U*2)%(U*2),b=v<U;x=-16+(b?v:U*2-v);z=[-4.6,8.6,10.2,-3.4,11.4,-5.8,9.4,7.6][i];if(z>-6&&z<0)x=Math.min(x,5);if(z>7&&x>-6&&x<-1.4&&z<8)x=-300;q=b?Math.PI/2:-Math.PI/2}H.koy(i,x,z,q)}H.bitir();
  // kartal
  {const a=t*.22,e=this.krt;e.visible=!ice;e.position.set(4+Math.sin(a)*17,13+Math.sin(t*.4)*1.4,-2+Math.cos(a)*12);e.rotation.y=Math.atan2(Math.cos(a)*17,-Math.sin(a)*12);e.rotation.z=-.22;const w=Math.sin(t*.7)>.5?Math.sin(t*9)*.45:.14;e.k[0].rotation.z=-w;e.k[1].rotation.z=w}
  // otağ
  const tam=!!S.q['tur-otag'];for(const k in this.otP){const m=this.otP[k],v=O?O.v[k]:tam?1:0;m.visible=!!v;if(O&&O.y[k]>0)O.y[k]=Math.max(0,O.y[k]-dt*2);m.position.y=O&&v?O.y[k]*O.y[k]*3:0}
  this.otO.forEach((o,i)=>{o.visible=!!O&&!O.v[OTP[i][0]]&&!O.bit;o.scale.setScalar(O&&O.c===i?1.16:1)});
  // kaşık
  this.tnt.visible=!B;this.ksB.visible=!!B&&!B.bit;this.ksS.visible=!!B&&!B.bit;this.ksK.visible=B?!!B.bit:!!S.q['tur-kasik'];this.ksT.visible=!!B;if(B){for(let j=0;j<KSM;j++)for(let i=0;i<KSN;i++){const n=j*KSN+i,s=B.v[n]?0:1;m5.makeScale(s,s,s);m5.setPosition(KSX+(i-(KSN-1)/2)*KSA,.95,KSZ+(j-(KSM-1)/2)*KSA);this.ksB.setMatrixAt(n,m5)}this.ksB.instanceMatrix.needsUpdate=true;this.ksS.position.set(KSX+(B.c-(KSN-1)/2)*KSA,1.07,KSZ+(B.r-(KSM-1)/2)*KSA);this.ksS.material.opacity=.5+Math.sin(t*7)*.2;
    B.t=B.t.filter(q=>{q[6]+=dt;q[4]-=9*dt;for(let k=0;k<3;k++)q[k]+=q[k+3]*dt;return q[6]<.8});this.ksT.count=Math.min(24,B.t.length);B.t.slice(0,24).forEach((q,i)=>{m5.makeRotationY(q[6]*9+i);m5.setPosition(q[0],q[1],q[2]);this.ksT.setMatrixAt(i,m5)});this.ksT.instanceMatrix.needsUpdate=true;if(B.bit)this.ksK.position.y=1.12+Math.sin(Math.min(1,B.bt)*Math.PI/2)*.3,this.ksK.rotation.y=Math.sin(B.bt*1.5)*.3}else{this.ksK.position.y=.93;this.ksK.rotation.y=0}
  // sofra
  this.tab.forEach((m,i)=>{m.visible=ice&&i<sn;m.scale.set(1.3,1,1.3);m.position.set(SFX-.2,.75,mz(i))});this.tep.visible=!!F;this.pay.forEach((o,k)=>{const v=F&&(F.t?1:0)===k;o.visible=!!v;if(!v)return;const [T]=tsof(F.t);for(let i=0;i<T;i++){const a=i*2.399,r=.17*Math.sqrt(i+.3),L=i<F.v.length?F.v[i]:null;let x=SFX-2.1+Math.sin(a)*r,h=.84,z=Math.cos(a)*r;if(L){const s=Math.min(1,L.u),n=L.n,b=n*TAU/5+(n>4?.6:0),w=n>4?.17:.29,X2=SFX-.2+Math.sin(b)*w,Z2=mz(L.k)+Math.cos(b)*w,Y2=.96+(n>4?.2:0);x=lerp(x,X2,s);z=lerp(z,Z2,s);h=lerp(h,Y2,s)+Math.sin(s*Math.PI)*.9}m5.makeTranslation(x,h,z);o.setMatrixAt(i,m5)}o.count=T;o.instanceMatrix.needsUpdate=true});
  this.tuI.visible=!!O&&!O.bit;if(O){const o=this.otO[O.c];this.tuI.position.set(o.position.x,1.85+Math.sin(t*6)*.06,o.position.z)}
  if(!M&&!ice&&t>(this.domT||0)){this.domT=t+6.4;const d=Math.hypot(this.yav.x+3.6,this.yav.z-6.3);if(d<9)dutarCal(.03*(1-d/10))}},
hedef(){const K=this.kisi,ice=this.yav.x>40;if(Q?!TURSIRA.includes(Q.id):turBitti())return ice?{x:TSX,z:7.4,hale:1}:{x:DURAKTU[0],z:DURAKTU[1],hale:1};const id=Q?Q.id:enAz(TURSIRA),k=K[VEREN[id]];if((id==='tur-kazan')!==ice)return ice?{x:TSX,z:7.4,hale:1}:{x:0,z:-9,hale:1};return{x:k.x,z:k.z,k,un:1}}};
const salona=k=>{const y=U3.yav;Snd.door?Snd.door():Snd.pick();Game.fade=1;[y.x,y.z,y.a]=k?[TSX,5.6,Math.PI]:[0,-7.6,0];U3.pus.x=y.x+1;U3.pus.z=y.z+(k?.8:-.6);U3.yaw=k?0:Math.PI;U3.yawH=null;U3.kp=null;hud()};

/* ---- keçe otağ: hangi parça önce? ---- */
const Otag3={async talk(){const id='tur-otag';if(!S.q[id])await talk('tu_dana','Selâm! Ben <b>Dana</b>. Dedelerim sürüyle göç eder, <b>evini de yanında</b> taşırmış!','Bu ev bir <b>keçe otağ</b>. Birlikte kuralım mı? Sırasını iyi düşün.');else await say('tu_dana','Otağı söküp yeniden kuralım mı?');
    if(!await begin(id,'tu_dana','Otağı parça parça kur'))return;if(!await this.oyna()){objective(`<b>${CAST.tu_dana.name}</b> ile konuş`);await sonra('tu_dana');return}await talk('tu_dana','Yaşasın, evimiz hazır! Tepedeki halka <b>şanırak</b>. Babadan oğula <b>miras</b> kalır.','Kapımız herkese açık. Misafir hep <b>baş köşeye</b> oturur!');await finish(id)},
  oyna(){const y=U3.yav,es=[y.x,y.z,y.a],K={v:{},y:{},c:2,bit:0};let bek=0;return U3.bolum({ota:K,kam:()=>K.bit?[OTX-1+K.bit*.4,3.6,OTZ+9.4,OTX,1.5,OTZ]:[OTX,5.4,OTZ+10.6,OTX,.95,OTZ+1.7],ipucu:`<span>${g('MOVE')} Parça seç</span><span>${g('A')} Tak</span>`,durum:()=>({v:Object.keys(K.v)+'',c:K.c,bit:K.bit}),
      init(){y.x=OTX-3.7;y.z=OTZ+.6;y.a=.9;U3.pus.x=OTX-5.6;U3.pus.z=OTZ+1.4;K.c=0;this.yaz()},kapat(){[y.x,y.z,y.a]=es;U3.kp=null},yaz(){const q=OTP[K.c];bas3(`${kac(Object.keys(K.v).length,5)}<br><b>${q[1]}</b>: ${q[2]}`)},
      tikla(p){if(K.bit)return;let b=-1,d=130;U3.otO.forEach((o,i)=>{if(K.v[OTP[i][0]])return;const v=new T3.Vector3(o.position.x,.6,o.position.z).project(U3.cam),q=Math.hypot((v.x+1)*960-p.x,(1-v.y)*540-p.y);if(q<d){d=q;b=i}});if(b>=0){K.c=b;this.A()}},
      A(){if(K.bit)return;const q=OTP[K.c];if(K.v[q[0]])return;if(q[3].some(k=>!K.v[k])){Snd.hint();toast(q[4],2800);this.yaz();return}K.v[q[0]]=1;K.y[q[0]]=1;const n=Object.keys(K.v).length;Snd.tone(300+n*60,0,.16,.08,'triangle',240+n*60);if(n===5){K.bit=.01;Snd.fanfare();bas3('<b>Otağ</b> hazır!');U3.kp=null;return}while(K.v[OTP[K.c][0]])K.c=(K.c+1)%5;this.yaz()},
      tik(dt){if(K.bit){K.bit+=dt;if(K.bit>2.6)this.bit(true);return}bek-=dt;const a=Input.x>.45?1:Input.x<-.45?-1:0;if(!a){bek=0;return}if(bek>0)return;bek=.24;let c=K.c;do c+=a;while(c>=0&&c<5&&K.v[OTP[c][0]]);if(c>=0&&c<5){K.c=c;Snd.move();this.yaz()}}})}};

/* ---- tahta kaşık: çizginin dışını yont ---- */
const Kasik3={async talk(){const id='tur-kasik';if(!S.q[id])await talk('tu_usta','Selâmün aleyküm evlat! Hoca Ahmet Yesevî’nin <b>tahta kaşık</b> yapıp sattığı anlatılır.','Kimseye yük olmaz, <b>elinin emeğiyle</b> geçinirmiş. Sen de bir kaşık yontar mısın?');else await say('tu_usta','Bir kaşık daha yontalım mı?');
    if(!await begin(id,'tu_usta','Kaşığı yont'))return;if(!await this.oyna()){objective(`<b>${CAST.tu_usta.name}</b> ile konuş`);await sonra('tu_usta');return}await talk('tu_usta','Maşallah, pürüzsüz oldu! <b>Emek</b> verilen şey güzel olur.','Yesevî’nin şu öğüdünü çok severim: “Nerde görsen gönlü kırık, <b>merhem ol</b>.”');
    const c=await choose('tu_usta','Arkadaşın üzgün. Ona nasıl <b>merhem</b> olursun?',['Yanına oturur, dinlerim','Görmezden gelirim']);await say('tu_usta',c?'Görmezden gelirsek yarası büyür. <b>Yanına oturmak</b> bile iyi gelir.':'Aferin! Güzel bir söz, bazen en iyi <b>ilaçtır</b>.');await finish(id)},
  oyna(){const y=U3.yav,es=[y.x,y.z,y.a],K={v:Array(KSN*KSM).fill(0),c:KSN-2,r:1,t:[],bit:0,bt:0};let bek=0;const fz=(c,r)=>KASIK[r][c]==='0'&&!K.v[r*KSN+c],kal=()=>{let n=0;for(let r=0;r<KSM;r++)for(let c=0;c<KSN;c++)if(fz(c,r))n++;return n};return U3.bolum({kas:K,kam:()=>[KSX,3.5,KSZ+1.75,KSX,.9,KSZ+.08],ipucu:`<span>${g('MOVE')} Yer seç</span><span>${g('A')} Yont</span>`,durum:()=>({c:K.c,r:K.r,kal:kal(),bit:K.bit}),
      init(){y.x=KSX+2.8;y.z=KSZ+2.2;y.a=-2.4;U3.pus.x=KSX+3.4;U3.pus.z=KSZ+2.6;bas3('Koyu yerleri <b>yont</b>. Açık yer <b>kaşığın</b> kendisi.')},kapat(){[y.x,y.z,y.a]=es;U3.kp=null},
      tikla(p){if(K.bit)return;let b=null,d=60;for(let r=0;r<KSM;r++)for(let c=0;c<KSN;c++){const v=new T3.Vector3(KSX+(c-(KSN-1)/2)*KSA,1.05,KSZ+(r-(KSM-1)/2)*KSA).project(U3.cam),q=Math.hypot((v.x+1)*960-p.x,(1-v.y)*540-p.y);if(q<d){d=q;b=[c,r]}}if(b){[K.c,K.r]=b;this.A()}},
      A(){if(K.bit)return;if(KASIK[K.r][K.c]==='1'){Snd.hint();toast('Orası <b>kaşığın</b> kendisi. <b>Koyu</b> yerleri yont.',2200);return}if(!fz(K.c,K.r)){Snd.move();return}
        // iskarpela en çok üç parça alır
        for(let k=0,c=K.c;k<3&&c<KSN&&c>=0&&fz(c,K.r);k++,c+=KASIK[K.r][K.c-1]==='1'||!fz(Math.max(0,K.c-1),K.r)?1:-1){K.v[K.r*KSN+c]=1;for(let q=0;q<4;q++)K.t.push([KSX+(c-(KSN-1)/2)*KSA,1.1,KSZ+(K.r-(KSM-1)/2)*KSA,(Math.random()-.5)*2.4,1.6+Math.random()*1.4,(Math.random()-.5)*2.4,0])}
        Snd.noise?Snd.noise(.12,1800,.1):Snd.tone(210,0,.09,.09,'sawtooth',120);const n=kal();if(!n){K.bit=1;Snd.fanfare();bas3('<b>Kaşık</b> hazır!');return}bas3(`Koyu yerleri yont. <b>${n}</b> parça kaldı.`);
        if(!fz(K.c,K.r)){let b=null,d=99;for(let r=0;r<KSM;r++)for(let c=0;c<KSN;c++)if(fz(c,r)){const q=Math.abs(c-K.c)+Math.abs(r-K.r)*1.1;if(q<d){d=q;b=[c,r]}}[K.c,K.r]=b}},
      tik(dt){if(K.bit){K.bt+=dt;if(K.bt>2.6)this.bit(true);return}bek-=dt;const a=Input.x>.45?1:Input.x<-.45?-1:0,b=Input.y>.5?1:Input.y<-.5?-1:0;if(!a&&!b){bek=0;return}if(bek>0)return;bek=.17;const c=clamp(K.c+a,0,KSN-1),r=clamp(K.r+(a?0:b),0,KSM-1);if(c!==K.c||r!==K.r){K.c=c;K.r=r;Snd.move()}}})}};

/* ---- misafir sofrası: eşit paylaştır ---- */
const TurSofra={async talk(){const id='tur-kazan';if(!S.q[id])await talk('tu_nurlan','Hoş geldin! Bu yapıda <b>misafirlere yemek verilen</b> bir oda da varmış.','Bugün sofrayı biz kuralım. Herkese <b>eşit</b> paylaştırır mısın?');else await say('tu_nurlan','Yeni misafirler geldi. Yine paylaştıralım mı?');
    if(!await begin(id,'tu_nurlan','Sofrayı eşit paylaştır'))return;if(!await this.oyna()){objective(`<b>${CAST.tu_nurlan.name}</b> ile konuş`);await sonra('tu_nurlan');return}await talk('tu_nurlan','Kimse eksik kalmadı, kimse ayrı tutulmadı. Elhamdülillah!','Paylaşılan sofra <b>bereketli</b> olur.');await finish(id)},
  oyna(){const y=U3.yav,es=[y.x,y.z,y.a],K={t:0,n:1,v:[],ek:0};let bek=0,sr=0,bk=0,T=0,M=0;return U3.bolum({sof:K,kam:()=>[TSX+.9,6,0,SFX+.25,.75,0],ipucu:`<span>${g('MOVE')} Sayıyı değiştir</span><span>${g('A')} Paylaştır</span>`,durum:()=>({t:K.t,n:K.n,ek:K.ek,dog:tsof(K.t)[0]/tsof(K.t)[1]}),
      init(){y.x=TSX+3.6;y.z=5.7;y.a=2.4;U3.pus.x=TSX+3;U3.pus.z=6.4;this.yaz()},kapat(){[y.x,y.z,y.a]=es;U3.kp=null},yaz(){const [t,m,ad]=tsof(K.t);bas3(`${kac(K.t,3)}<br><b>${t} ${ad}</b>, <b>${m} misafir</b>. Herkese kaçar tane?<br><span style="font-size:1.5em">◀ <b>${K.n}</b> ▶</span>`)},
      tikla(p){if(K.ek)return;if(p.y<330&&p.x<960){K.n=clamp(K.n+(p.x>250?1:-1),1,9);Snd.move();this.yaz();return}this.A()},
      A(){if(K.ek)return;K.ek=1;K.v=[];sr=0;Snd.pick()},
      tik(dt){[T,M]=tsof(K.t);const ad=tsof(K.t)[2];for(const q of K.v)q.u+=dt*3;if(K.ek===1){sr-=dt;const L=Math.min(T,K.n*M);if(K.v.length<L){if(sr<=0){sr=.1;const i=K.v.length;K.v.push({k:i/K.n|0,n:i%K.n,u:0});if(i%K.n===K.n-1)Snd.tone(330*Math.pow(2,(i/K.n|0)/6),0,.15,.06,'triangle')}}else if(K.v[L-1].u>=1){K.ek=2;const d=T-K.n*M;bk=d?3.2:1.7;if(!d){Snd.good();toast(`${T} ÷ ${M} = <b>${K.n}</b>. Herkese eşit!`,1900)}else{Snd.hint();toast(d>0?`Tepside <b>${d} ${ad}</b> kaldı. Biraz daha verebiliriz.`:'Son misafire <b>yetmedi</b>! Biraz daha az verelim.',3200)}}return}
        if(K.ek===2){bk-=dt;if(bk>0)return;K.ek=0;if(T===K.n*M){if(K.t>1){Snd.fanfare();this.bit(true);return}K.t++;K.n=1}K.v=[];this.yaz();return}
        bek-=dt;const a=Input.x>.45||Input.y<-.5?1:Input.x<-.45||Input.y>.5?-1:0;if(!a){bek=0;return}if(bek>0)return;bek=.24;const q=clamp(K.n+a,1,9);if(q!==K.n){K.n=q;Snd.move();this.yaz()}}})}};

SCN.turkistan=()=>{U3.sec('turkistan');const dis=()=>U3.yav.x<40,ice=()=>U3.yav.x>40,kis=(id,act,on)=>U3.kisiEnt(id,act,{on});
  const E=[kis('tu_dana',()=>Otag3.talk(),dis),kis('tu_usta',()=>Kasik3.talk(),dis),kis('tu_nurlan',()=>TurSofra.talk(),ice),
   kis('tu_ozan',async()=>{dutarCal(.07);await talk('tu_ozan','Bu <b>dombra</b>. Bozkırda at koşturmanın sesini onunla anlatırız.','Kazakça ile Türkçe <b>kardeş</b> dillerdir. Dinlersen çok kelime tanırsın!')},dis),
   kis('tu_ayca',()=>talk('tu_ayca','<b>Hoca Ahmet Yesevî</b> yaklaşık <b>900 yıl</b> önce yaşadı. İslam’ı <b>Türkçe şiirlerle</b> anlattı.','Bu şiirlere <b>hikmet</b> denir. Öğrencileri onun sözlerini <b>Anadolu’ya</b> kadar taşımış.'),dis),
   {x:0,z:-9.2,r:2.2,label:'Türbeye gir',kap:1,on:dis,act:()=>salona(1)},{x:TSX,z:7.6,r:1.7,label:'Dışarı çık',kap:2,on:ice,act:()=>salona(0)},
   {x:-7.4,z:-9.2,r:1.6,label:'Yarım kapıya bak',on:dis,act:()=>talk('pusula','Bu türbeyi <b>Emir Timur</b> yaptırdı. O ölünce kapısı <b>yarım</b> kaldı.','Bak, burada <b>çini</b> yok, sadece tuğla var. 600 yıldır böyle duruyor.')},
   {x:TSX,z:2.7,r:1.5,label:'Kazana bak',on:ice,act:()=>talk('pusula','Bu kazan <b>2 ton</b>! İçine yaklaşık <b>3 bin litre</b> su sığar.','Cuma namazından sonra bu su <b>herkese</b> dağıtılırmış.')},
   {x:TSX,z:-7.4,r:1.8,label:'Türbe kapısı',on:ice,act:()=>say('pusula','Bu kapının ardında <b>Hoca Ahmet Yesevî’nin</b> kabri var. Ona bir <b>Fatiha</b> okuyabiliriz.')},
   {x:-16.8,z:-4,r:1.4,label:'Bayrağa bak',on:dis,act:()=>say('pusula','<b>Kazakistan</b> bayrağı! Üstünde altın bir <b>güneş</b> ve uçan bir <b>kartal</b> var.')},
   {x:14.8,z:-3.2,r:1.5,label:'Otağa bak',on:dis,act:()=>say('pusula','Kazaklar bu eve <b>kiyiz üy</b> der. “Keçe ev” demek.')},
   {x:DURAKTU[0],z:DURAKTU[1],r:2.1,label:'Yolculuğa çık',oto:1,on:dis,act:otobusSor(['🚀 Baykonur’a, Ay’a',()=>otobusle('baykonur')],['Uçakla İstanbul’a',()=>ucakla('istanbul','turkistan')],['Uçakla Semerkant’a',()=>ucakla('semerkant','turkistan')],['Uçakla Kaşgar’a',()=>ucakla('kasgar','turkistan')],['Uçakla Arakan’a',()=>ucakla('arakan','turkistan')])}];
  return U3.sahne({city:1,yon:.75,start:[13.4,9.4],at:{gemi:[13.4,9.4]},ents:E})};
