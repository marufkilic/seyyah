'use strict';
/* 3D Medine: Mescid-i Nebevî avlusu, Ravza'nın içi ve altın şebeke, hurma bahçesi ve çöl. Metinler ve kurallar sehirler.js ile aynıdır.
   Peygamberler çizilmez, kabir gösterilmez; salavat asla bilgisayara okutulmaz; ibadetin karşılığı altın değildir.
   Yönler gerçektir: +x doğu, -z kuzey. Kıble güneydedir; Yeşil Kubbe yapının güneydoğusunda, minber Ravza'nın batısındadır. */
const MEDSIRA=['med-ravza','med-deve','med-emin'];
Object.assign(VEREN,{'med-ravza':'osman','med-deve':'salim','med-emin':'hamza'});
const KESE3=[-6,21],DURAK3=[37,7];

/* ================= MODELLER ================= */
/* açık şemsiye: ortada direk, yukarı açılan kare örtü */
function semsiye3(y,x,z,s=1){y.it(x,0,z,0,s);y.kutu(1,.7,1,'#d9cfba',0,0,0);y.kutu(1.12,.14,1.12,'#c9a24a',0,.7,0);y.sil(.2,.27,5.6,'#f1ece0',0,.7,0,{k:8});y.sil(.42,.24,.5,'#c9a24a',0,5.9,0,{k:8});
  for(const k of [-1,1]){y.kutu(8.7,.16,.14,'#d8b45a',0,7.68,k*4.3);y.kutu(.14,.16,8.7,'#d8b45a',k*4.3,7.68,0)}y.cik()}
function kubbe3(y,x,h,z,r,renk,o={}){y.sil(r*1.02,r*1.06,r*.55,o.kas||'#e6dabb',x,h,z,{k:24});y.top(r,renk,x,h+r*.55,z,{k:26,k2:12,t1:Math.PI/2,s:[1,o.b||1.05,1]});y.sil(r*.02+.02,r*.03+.03,r*.5,P.saf,x,h+r*1.55*(o.b?1.04:1),z,{k:6});y.top(r*.05+.05,P.saf,x,h+r*2.05*(o.b?1.03:1),z,{k:8,k2:6})}
function minareM(y,x,z,h=30){y.it(x,0,z);const A='#efe8d8',B='#d2c6ac';y.kutu(3,h*.36,3,A,0,0,0,{g:.1});y.kutu(3.5,.45,3.5,B,0,h*.36,0);y.sil(1.4,1.5,h*.24,A,0,h*.36,0,{k:8});y.sil(2,1.45,.8,B,0,h*.59,0,{k:8});y.sil(1.05,1.15,h*.18,A,0,h*.62,0,{k:14});for(let i=0;i<5;i++)y.sil(1.13,1.13,.22,i%2?'#c9b48c':'#b79f74',0,h*.64+i*h*.032,0,{k:14});y.sil(1.6,1.1,.7,B,0,h*.79,0,{k:12});y.sil(.7,.8,h*.09,A,0,h*.81,0,{k:10});y.ekle(new T3.ConeGeometry(.85,2.6,12),'#a9b4ae',0,h*.9+1.3,0);y.sil(.04,.07,1.6,P.saf,0,h*.9+2.5,0,{k:6});y.top(.22,P.saf,0,h*.9+4.1,0,{k:8,k2:6});y.cik()}
/* kırmızı beyaz taşlı kemer; genişlik g, ayak boyu h */
const _kt={};const kemerTasi=(r,a0,a1)=>{const ad=[r,a0,a1].map(v=>v.toFixed(3)).join();if(_kt[ad])return _kt[ad];const p=new T3.Shape();p.absarc(0,0,r+.4,a0,a1,false);p.absarc(0,0,r-.34,a1,a0,true);p.closePath();const q=new T3.ExtrudeGeometry(p,{depth:.6,bevelEnabled:false,curveSegments:2});q.translate(0,0,-.3);return _kt[ad]=q};
function cizgiKemer(y,x,z,ry,g,h){y.it(x,h,z,ry);const n=13;for(let i=0;i<n;i++)y.ekle(kemerTasi(g/2,i*Math.PI/n,(i+1)*Math.PI/n),i%2?'#f3ead6':'#a8483c');y.cik()}
/* Badiye: gövdesi +z'ye bakar */
function deveYap(){const kok=new T3.Group(),gov=new T3.Group();kok.add(gov);const A='#c89a62',D='#a87c48',b=new Yigin();
  b.kap(.52,1.15,A,0,1.72,0,{r:[Math.PI/2,0,0],s:[1,1,1]});b.top(.52,A,0,2.12,-.12,{k:16,k2:10,s:[.82,1.05,1.05]});b.top(.34,'#d8ae78',0,1.62,.82,{k:12,k2:9,s:[1,1.15,.8]});
  b.kap(.2,.75,A,0,1.86,1.2,{r:[1.05,0,0]});b.kap(.17,.8,A,0,2.42,1.62,{r:[.22,0,0]});
  b.kutu(1.1,.1,1,'#b03a48',0,2.3,-.12,{r:[0,0,0]});for(const k of [-1,1]){b.kutu(.07,.85,1.05,'#b03a48',k*.55,1.5,-.12);b.kutu(.08,.12,1.07,'#ffd873',k*.555,1.5,-.12);for(let i=0;i<4;i++)b.top(.06,'#ffd873',k*.58,1.95,-.5+i*.25,{k:6,k2:5});b.top(.26,'#e0a33a',k*.62,1.75,-.62,{k:10,k2:8,s:[.7,1.1,1]})}
  b.kutu(.82,.2,.86,'#e0a33a',0,2.54,-.12,{g:.2});b.kutu(.7,.16,.12,'#8a5a33',0,2.6,-.56);b.top(.07,P.saf,0,2.74,.34,{k:8,k2:6});gov.add(b.ag(3));
  const h=new Yigin();h.top(.24,A,0,0,0,{k:14,k2:10,s:[.85,.9,1.15]});h.kap(.13,.24,'#d8ae78',0,-.07,.3,{r:[Math.PI/2,0,0],s:[1.05,1,.9]});for(const k of [-1,1]){h.top(.05,'#22180f',k*.17,.07,.14,{k:9,k2:7,s:[.6,1.1,1]});h.kutu(.05,.03,.16,'#5a3f22',k*.18,.12,.14);h.top(.07,D,k*.17,.2,-.12,{k:8,k2:6,s:[.7,1.3,.5]});h.top(.022,'#5a3f22',k*.06,-.03,.53,{k:6,k2:5})}h.hal(.17,.022,'#b03a48',0,-.05,.24);h.top(.05,'#ffd873',0,-.27,.2,{k:7,k2:5});
  const bas=h.ag(1);bas.position.set(0,2.98,1.76);gov.add(bas);
  const q=new Yigin();q.kap(.035,.55,D,0,-.3,0);q.top(.08,'#7a5a33',0,-.68,0,{k:7,k2:5,s:[.8,1.4,.8]});const kuy=q.ag(1);kuy.position.set(0,1.9,-1.05);kuy.rotation.x=.25;gov.add(kuy);
  const bacak=[[-.3,.62],[.3,.62],[-.3,-.66],[.3,-.66]].map(p=>{const l=new Yigin();l.kap(.13,.62,A,0,-.38,0);l.kap(.085,.62,D,0,-1.02,0);l.top(.11,D,0,-.74,.02,{k:8,k2:6});l.top(.17,'#8a6236',0,-1.42,.05,{k:10,k2:6,s:[1,.5,1.25]});const m=l.ag(1);m.position.set(p[0],1.52,p[1]);kok.add(m);return m});
  return{kok,gov,bas,kuy,bacak,oynat(t,v,faz){bacak.forEach((l,i)=>l.rotation.x=Math.sin(faz+[0,Math.PI,.9,Math.PI+.9][i])*.48*v);gov.position.y=Math.abs(Math.sin(faz))*.07*v;gov.rotation.x=Math.sin(faz*2)*.02*v;bas.rotation.x=Math.sin(faz*2+.6)*.09*v+Math.sin(t*.7)*.04;bas.rotation.y=(1-v)*Math.sin(t*.5)*.45;kuy.rotation.z=Math.sin(t*2.6)*.35}}}
const hurma3=y=>{for(const q of [[-.12,.1,0],[.12,.12,.03],[0,.26,-.02],[.02,.08,.14]]){y.kap(.085,.1,'#7a3f1d',...q,{r:[.2,0,q[0]*2]});y.top(.03,'#c98a5a',q[0]-.03,q[1]+.05,q[2]+.07,{k:6,k2:5})}y.sil(.015,.02,.3,'#6f9a5c',0,.3,0,{k:5});for(const k of [-1,1])y.kutu(.2,.02,.08,'#6f9a5c',k*.1,.56,0,{r:[0,0,k*.5]})};
const kumDoku=(renk,n)=>new T3.MeshLambertMaterial({map:doku(512,512,c=>{c.fillStyle=renk;c.fillRect(0,0,512,512);const R=seeded(6);for(let i=0;i<700;i++)el(c,R()*512,R()*512,1+R()*3,1+R()*2,`rgba(${R()>.5?'255,240,205':'130,90,45'},${.1+R()*.16})`);for(let i=0;i<14;i++){const Y=i*37+8;c.beginPath();c.moveTo(0,Y);c.bezierCurveTo(150,Y-13,330,Y+13,512,Y);c.strokeStyle='rgba(140,95,50,.13)';c.lineWidth=4;c.stroke()}},[n,n])});

/* ================= MEDİNE ================= */
const medSira=()=>MEDSIRA.every(k=>S.q[k])&&!S.q['sem-yildiz']?null:enAz(MEDSIRA); // Medine bitince yol Semerkant'ı gösterir
U3.yer.medine={sinir:[-48,-34,96,74],alan:[[-44,43,-12.6,13.6],[-44,-32,-28,-12],[-13,31,13,35]],sira:medSira,yolda:'Semerkant’a uçmak için durağa git',sis:'#f6e3c4',
kur(sc){const y=new Yigin(),z2=new Yigin();
  this.zemin(-190,190,-190,190,kumDoku('#d8bf92',40),-.06);
  this.zemin(-50,50,-70,14.5,new T3.MeshLambertMaterial({map:doku(1024,864,(c,W2,H2)=>{const m=W2/100;c.fillStyle='#e4dfd2';c.fillRect(0,0,W2,H2);const R=seeded(4);for(let j=0;j<43;j++)for(let i=0;i<50;i++){c.fillStyle=`rgba(${R()>.5?'255,255,255':'150,138,110'},${.03+R()*.08})`;c.fillRect(i*2*m,j*2*m,2*m,2*m)}
    // avlunun taş süsleri
    c.strokeStyle='rgba(150,120,75,.55)';c.lineWidth=5;for(let i=0;i<9;i++){const X=(i*12+2)*m;for(const Z of [64,77]){c.strokeRect(X,Z*m-4.6*m,9.2*m,9.2*m);star(c,X+4.6*m,Z*m,2.6*m,8,.66,0,'rgba(178,150,104,.42)');star(c,X+4.6*m,Z*m,1.3*m,8,.6,0,'rgba(120,148,128,.5)')}}})}),0);
  // Mescid-i Nebevî: güney yüzü ve batı yüzü
  revak3(y,0,-14.2,0,15,{alcak:1});y.kutu(60,5.5,16,'#ddd2bb',0,0,-26.2);y.kutu(60,10.6,56,'#e6dcc6',0,0,-62.3);for(let i=0;i<15;i++){y.ekle(kemerGeo(4,5.2,2.2,2.4),'#efe9db',-28+i*4,5.4,-33.9);y.kutu(1.2,.9,.5,'#efe9db',-29+i*4,11,-34);y.kutu(1.2,.9,.5,'#efe9db',-27+i*4,11,-34)}for(let i=0;i<15;i++)y.kutu(2.2,3.6,.1,'#8f8570',-28+i*4,5.5,-34.25);revak3(y,-30.2,-51,-Math.PI/2,9);revak3(y,30.2,-62,Math.PI/2,13);y.kutu(4.4,8.7,18.4,'#e9e1cf',-31.9,0,-23.2);y.kutu(4.8,.4,18.8,'#d2c6ac',-31.9,8.5,-23.2);y.kutu(7,5.9,18.4,'#e9e1cf',31,0,-23.4,{g:.08});y.kutu(7.4,.4,18.8,'#d2c6ac',31,5.8,-23.4);this.duvar.push([-34.6,35,-90,-13.6,12]);this.engel.push({k:[-34.2,34.6,-90,-13.9]},{k:[-30.4,-30,-90,-12]});
  for(let j=0;j<2;j++)for(let i=0;i<9;i++){const x=-26+i*6.4,z=-22.6-j*6.4;if(x>8&&x<25)continue;kubbe3(y,x,5.5,z,1.9,'#c3cbc6')}for(let i=0;i<7;i++)kubbe3(y,-24+i*8,10.9,-42,2.3,'#c3cbc6')
  // Yeşil Kubbe ve yanındaki eski minare
  y.kutu(9.6,1.7,9.6,'#e6dabb',16.5,5.5,-22.6);y.kutu(10.1,.35,10.1,'#d2c6ac',16.5,7.1,-22.6);{y.it(16.5,7.4,-22.6);y.sil(4,4.15,2.2,'#eadfc4',0,0,0,{k:28});for(let i=0;i<14;i++){const a=i*TAU/14;y.kutu(.7,1.3,.2,'#5e7f6c',Math.sin(a)*4.05,.4,Math.cos(a)*4.05,{r:[0,a,0]})}y.sil(4.35,4.2,.35,'#d2c6ac',0,2.15,0,{k:28});y.top(4.15,'#2f8f5a',0,2.45,0,{k:36,k2:18,t1:Math.PI/2,s:[1,1.22,1]});y.sil(.09,.16,1.5,P.saf,0,7.4,0,{k:8});y.top(.3,P.saf,0,8.1,0,{k:10,k2:8});y.top(.2,P.saf,0,8.75,0,{k:10,k2:8});y.hal(.3,.06,P.saf,0,9.35,0,{a:Math.PI*1.5,r:[0,0,Math.PI*.75]});y.cik()}
  minareM(y,26.8,-24,27);for(const [x,z] of [[-27.4,-26],[-30,-84],[30,-84],[-30,-58],[30,-58],[-8,-84],[10,-84]])minareM(y,x,z,34);
  y.kutu(4.56,.34,18.56,'#3f8f6a',-31.9,7.5,-23.2);y.kutu(4.6,.9,18.6,'#cbbd9e',-31.9,0,-23.2);for(const z of [-26.6,-30.2])y.it(-34.12,.9,z,-Math.PI/2).ekle(kemerGeo(2.6,5.4,1.7,2.9,.3),'#f3ecdc').kutu(1.7,3.6,.1,'#a89a7c',0,0,0).cik();y.it(-31.9,.9,-14.02).ekle(kemerGeo(3,5.4,1.9,2.9,.3),'#f3ecdc').kutu(1.9,3.8,.1,'#a89a7c',0,0,0).cik();
  // Selam Kapısı: batı yüzünün güney ucunda
  {const X=-34.3,Z=-20;y.it(X,0,Z,-Math.PI/2);y.kutu(7.4,8.2,.5,'#dccfae',0,0,0);y.ekle(kemerGeo(6.2,7.2,4.2,3.4,.5),'#efe7d6',0,0,.3);y.kutu(4.1,3.5,.16,'#2f6b4c',0,.05,.3);y.sil(2.05,2.05,.16,'#2f6b4c',0,3.42,.3,{r:[Math.PI/2,0,0],k:28});for(const k of [-1,1]){y.kutu(1.75,3.2,.2,'#c9a24a',k*1,.1,.31);y.kutu(1.5,2.95,.24,'#8a5f2c',k*1,.2,.31);for(let j=0;j<3;j++)y.ekle(new T3.CylinderGeometry(.38,.38,.28,8),'#e6c98b',k*1,.72+j*.95,.31,{r:[Math.PI/2,0,0]})}for(let i=0;i<7;i++)y.top(.13,'#e6c98b',-1.5+i*.5,4.2,.42,{k:8,k2:6});y.kutu(7.8,.45,1,'#d2c6ac',0,8.1,.1);y.cik();const l=yaziLevha('Selam Kapısı',3.8,.85,'#2f6b4c','#ffe6a8',92);l.position.set(X-.62,6.6,Z);l.rotation.y=-Math.PI/2;sc.add(l)}
  // avlu şemsiyeleri: Yeşil Kubbe'nin önü açık bırakılır
  {const o=new Yigin(),c=new T3.ConeGeometry(1,1,4,1,true);c.rotateY(Math.PI/4);for(const [x,z] of [[-20,-6],[-20,7],[-8,7],[-32,7],[-38,-23],[-8,-6]]){semsiye3(y,x,z);o.ekle(c,'#fffaf0',x,7,z,{s:[6.1,1.5,6.1],r:[Math.PI,0,0]});this.engel.push({k:[x-.55,x+.55,z-.55,z+.55]})}const m=o.ag(1,new T3.MeshLambertMaterial({vertexColors:true,side:T3.DoubleSide,emissive:'#9a8d72'}));sc.add(m)}
  for(const [x,z] of [[-42,-9],[-26,.6],[2,-11.4],[26,-11.4],[42.4,-4],[2,12]]){fener(y,x,z);this.engel.push({x,z,r:.35})}
  for(const [x,z,r] of [[8,-12,0],[21,-12,0],[-14.4,12.8,Math.PI]]){bank(y,x,z,r);this.engel.push({k:[x-1,x+1,z-.4,z+.4]})}for(const [x,z] of [[4.6,-12],[11.4,-12],[17.4,-12],[24.4,-12]]){saksi(y,x,z);this.engel.push({x,z,r:.5})}
  // otobüs durağı
  otobus3(sc,37,10.4,Math.PI,'HAVAALANI - MEKKE');this.kutuE(33,41,9,11.8,4);
  // alçak bahçe duvarı ve hurmalık
  for(const [a,b] of [[-50,-13.4],[31.4,50]]){y.kutu(b-a,.9,.5,'#d2bf98',(a+b)/2,0,14.4,{g:.15});y.kutu(b-a,.14,.66,'#e4d6b6',(a+b)/2,.9,14.4)}for(const x of [-13.2,31.2]){y.kutu(1,1.7,1,'#d2bf98',x,0,14.4,{g:.15});y.kutu(1.2,.2,1.2,'#e4d6b6',x,1.7,14.4);y.kutu(.5,.7,21,'#cdb78c',x,0,25,{g:.15})}y.kutu(44,.7,.5,'#cdb78c',9,0,35.8);
  this.zemin(-13,31,14.6,36,kumDoku('#dcbc84',6),.012);{const w=new T3.Mesh(new T3.PlaneGeometry(38,.9),new T3.MeshLambertMaterial({color:'#6fc3cc'}));w.rotation.x=-Math.PI/2;w.position.set(9,.05,33.6);sc.add(w);y.kutu(38.4,.22,.16,'#cbb48a',9,0,33.08);y.kutu(38.4,.22,.16,'#cbb48a',9,0,34.12);this.engel.push({k:[-10.4,28.4,33,36]})}
  {const N=[[-10.6,17.6],[-10.6,24],[-10.4,30.4],[-3.6,29.6],[3.2,30.6],[10,30.4],[22,30],[28.6,30.6],[28.6,24],[28.4,17.6],[2.8,17.8]],R=seeded(6);for(const [x,z] of N){const q=new Yigin();palmiye3(q,0,0,1.25+R()*.3);const m=q.ag(3,MAT.clone());m.position.set(x,0,z);m.rotation.y=x;sc.add(m);this.agac.push({m,x,z,s:1.1});this.engel.push({x,z,r:.5});y.sil(1,1.1,.16,'#b08f5c',x,0,z,{k:12});for(let i=0;i<5;i++)y.top(.12,'#6fa24f',x+Math.sin(i*1.3)*.75,.16,z+Math.cos(i*1.3)*.75,{k:6,k2:5})}for(let j=0;j<4;j++)for(let i=0;i<14;i++){const x=-44+i*7+(j%2)*3;palmiye3(y,x,41+j*6,1.2+R()*.5)}}
  // hurma sepetleri
  for(const [x,z] of [[5,25.8],[6.2,26.3]]){y.sil(.42,.34,.42,'#c98d58',x,0,z,{k:12,g:.25});y.hal(.42,.05,'#8a5a33',x,.42,z,{r:[Math.PI/2,0,0]});for(let i=0;i<9;i++)y.kap(.07,.08,'#7a3f1d',x+Math.cos(i*2.4)*.05*i**.8,.44,z+Math.sin(i*2.4)*.05*i**.8,{r:[1.4,i,0]});this.engel.push({x,z,r:.5})}
  sc.add(y.ag(3));
  // şehir ve kuzeyde uzanan Uhud Dağı
  {const R=seeded(19),D=['#eadfc8','#dccdb0','#f3ead8','#d6c3a2','#e2cdb4'];for(let i=0;i<44;i++){const a=i/44*TAU+R()*.08,r=84+R()*26,x=Math.cos(a)*r,z=Math.sin(a)*r-24;if(z>20&&Math.abs(x)<60)continue;apartman(z2,x,z,9+R()*7,9+R()*13,8+R()*5,D[i%5],-a+Math.PI/2)}for(let i=0;i<6;i++)dag(z2,-100+i*40,-205-R()*12,74+R()*24,34+R()*20,60,['#a9705a','#b57f66','#9c6852'][i%3],60+i);for(let i=0;i<9;i++){const a=i/9*Math.PI,r=165+R()*20;dag(z2,Math.cos(a)*r,Math.sin(a)*r,90,18+R()*16,60,['#c49f78','#b9926c'][i%2],80+i)}sc.add(z2.ag(0))}
  // Badiye ve kayıp kese
  this.deve3=deveYap();this.deve3.kok.position.set(14,0,24.6);this.deve3.kok.rotation.y=-.9;sc.add(this.deve3.kok);this.engel.push({x:14,z:24.6,r:1.6});
  this.kese3=[0,1,2].map(i=>{const v=new Yigin();v.top(.3,RENK[i][1],0,.28,0,{k:16,k2:12,s:[1,.95,1]});v.sil(.2,.09,.2,RENK[i][1],0,.5,0,{k:12});v.hal(.1,.035,'#ffd873',0,.52,0,{r:[Math.PI/2,0,0]});v.top(.08,'#ffd873',0,.3,.27,{k:8,k2:6});const m=v.ag(1);m.position.set(KESE3[0],0,KESE3[1]);sc.add(m);return m});
  const E=(id,x,z,a)=>{this.koy(id,x,z,a);this.engel.push({x,z,r:.5})};E('osman',-38.4,-16,.4);E('hamza',-14,2.6,1.2);E('m1',-27,-9,.8);E('m2',2.4,-6.4,.6);E('m3',24,8.6,-1);E('salim',10.4,23.4,-.5);
  const R=seeded(7);this.medineli=Array.from({length:24},(_,i)=>({x:-40+R()*80,z:i%2?10.4+R()*2.2:-10.9+R()*1.6,d:i%3?1:-1,v:.9+R()*.5,k:0}));this.yer.medine.kal=new Kalabalik(sc,24)},
oynat(dt,t){const K=this.yer.medine.kal,y=this.yav;this.medineli.forEach((h,i)=>{h.x+=h.d*h.v*dt;if(h.x>42)h.d=-1;if(h.x<-43)h.d=1;const yak=Math.hypot(h.x-y.x,h.z-y.z)<1.3?.9:0;h.k=lerp(h.k,yak,1-Math.pow(.1,dt));K.koy(i,h.x,h.z+(h.z>0?h.k:-h.k),h.d>0?Math.PI/2:-Math.PI/2)});K.bitir();
  this.deve3.oynat(t,0,0);this.kese3.forEach((m,i)=>{m.visible=!!(Q&&Q.id==='med-emin'&&!Q.data.al&&Q.data.r===i);m.position.y=.08+Math.abs(Math.sin(t*2.6))*.16;m.rotation.y=t*.8})},
hedef(){const K=this.kisi,y=this.yav;if(Q&&Q.id==='med-emin'&&Q.data.k){const d=Q.data;if(!d.al)return{x:KESE3[0],z:KESE3[1],hale:1};const L=['m1','m2','m3'],kalan=L.filter(w=>!(d.so||[]).includes(w)),k=(kalan.length?kalan:L).map(w=>K[w]).sort((a,b)=>Math.hypot(a.x-y.x,a.z-y.z)-Math.hypot(b.x-y.x,b.z-y.z))[0];return{x:k.x,z:k.z,k,un:1}}
  if(Q&&!MEDSIRA.includes(Q.id))return{x:DURAK3[0],z:DURAK3[1],hale:1};const id=Q?Q.id:medSira();if(!id)return{x:DURAK3[0],z:DURAK3[1],hale:1};const k=K[VEREN[id]];return{x:k.x,z:k.z,k,un:1}}};
SCN.medine=()=>{U3.sec('medine');const E=[],k=(id,act,o)=>E.push(U3.kisiEnt(id,act,o)),yk=()=>!!(Q&&Q.id==='med-emin');
  k('osman',()=>Ravza.talk());k('salim',()=>Deve.talk());k('hamza',()=>yk()?say('hamza',Q.data.al?'Keseyi gösterme, “Nasıl bir şeydi?” diye sor.':'Hurma ağaçlarının oraya bir bak.'):Kese.talk0());
  for(const w of ['m1','m2','m3'])k(w,async()=>{await Kese.sor(w);if(yk()&&Q.data.al)(Q.data.so=Q.data.so||[]).push(w)});
  E.push({x:-35.8,z:-20,r:2,label:'Mescide gir',kapi:1,act:()=>Ravza.talk()},{x:12.6,z:26,r:2.2,label:'Deveye bin',deve:1,act:()=>Deve.talk()},{x:KESE3[0],z:KESE3[1],r:1.7,label:'Buna bak',kese:1,on:()=>yk()&&!Q.data.al,act:()=>Kese.al()},
   {x:15.5,z:-10.8,r:2,label:'Kubbeye bak',act:()=>say('pusula','İşte <b>Yeşil Kubbe</b>! Altında Peygamberimizin (s.a.s.) kabri var. Buradan geçerken salavat getiririz.')},
   {x:DURAK3[0],z:DURAK3[1],r:2.4,label:'Yolculuğa çık',oto:1,act:otobusSor(['Otobüsle Mekke’ye',()=>Game.enter('mekke','medine')],['Uçakla İstanbul’a',()=>Game.enter('istanbul','gemi')],['Uçakla Semerkant’a',()=>ucakla('semerkant','medine')])});
  return U3.sahne({city:1,yon:Math.PI/2-.5,start:[30,.6],at:{gemi:[30,.6]},ents:E})};
/* Medine'ye gidiş: Mekke otobüsü ve İstanbul limanı */
const medineyeGit=async()=>{Game.enter('medine','gemi');await arrive('medine')};

/* ================= RAVZA'NIN İÇİ ================= */
/* Muvâcehe: Hücre-i Saadet'in kıble yüzündeki altın şebeke. Batıdan doğuya üç yuvarlak pencere; içeride yalnız yeşil örtü görünür, kabir çizilmez */
const MUV=[[18,4.6,.46],[22.4,3.6,.33],[26.2,3.4,.33]],MUVZ=4.5,DUAY=[3,3];
const SELAMLAR=[['اَلسَّلَامُ عَلَيْكَ يَا رَسُولَ اللّٰهِ','Esselâmü aleyke yâ Resûlallah','Peygamber Efendimiz (s.a.s.)'],['اَلسَّلَامُ عَلَيْكَ يَا أَبَا بَكْرٍ','Esselâmü aleyke yâ Ebâ Bekir','Hz. Ebû Bekir (r.a.)'],['اَلسَّلَامُ عَلَيْكَ يَا عُمَرُ','Esselâmü aleyke yâ Ömer','Hz. Ömer (r.a.)']];
const DUALAR=[['Annem ve babam için','Allah’ım, annemi ve babamı koru. Âmin.'],['Bütün çocuklar için','Allah’ım, dünyadaki bütün çocukları koru. Âmin.'],['Hastalar için','Allah’ım, hastalara şifa ver. Âmin.']];
/* gerçek delikli kafes: çapraz çubuklar, düğümlerde çiçek; delik=[x,y,r] boş bırakılır */
function kafes3(y,w,h,q,renk,cicek,delik){const nx=Math.round(w/q),ny=Math.round(h/q),a=w/nx,b=h/ny,L=Math.hypot(a,b),A=Math.atan2(b,a),bos=(x,z,k)=>delik&&Math.hypot(x-delik[0],z-delik[1])<delik[2]+k;for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){const x=-w/2+(i+.5)*a,z=(j+.5)*b;if(bos(x,z,.02))continue;for(const k of [-1,1])y.ekle(new T3.BoxGeometry(L,q*.13,.05),renk,x,z,k*.012,{r:[0,0,k*A]});y.ekle(new T3.CylinderGeometry(q*.19,q*.19,.1,6),cicek,x,z,0,{r:[Math.PI/2,0,0]})}}
const RAV=[[-9,4.6],[-3,-3],[3,4.6],[9,-3],[9,4.6]];
U3.yer.ravza={sinir:[-16,-12,47,23],alan:[[-13.6,13.2,-8.4,7.6],[12.6,28.6,3.6,7.6]],sira:medSira,yolda:()=>'',hedef:()=>null,sis:'#e8dcc0',
kur(sc){this.duvar.push([-40,-16.8,-40,40,30],[13.6,60,-40,2.7,30],[29.6,60,-40,40,30],[-40,60,9.3,40,30],[-40,40,-40,-10.8,30]);const y=new Yigin(),u=new Yigin(),H=7.6,SX=[-12,-6,0,6,12],SZ=[-6,0,6];sc.fog.near=60;
  // yeşil halı: kemer desenli saflar
  this.zemin(-18,18,-12,12,new T3.MeshLambertMaterial({map:doku(1536,1024,(c,W2,H2)=>{c.fillStyle='#2c7450';c.fillRect(0,0,W2,H2);for(let j=0;j<8;j++)for(let i=0;i<20;i++){const X=i*W2/20+6,Y=j*H2/8+8,w=W2/20-12,h=H2/8-16;rr(c,X,Y,w,h,[6,6,w/2,w/2],'#3c8d63');c.strokeStyle='#d9b85c';c.lineWidth=3;c.stroke();star(c,X+w/2,Y+h*.55,13,8,.6,0,'#d9b85c')}})}));
  // sütunlar: beyaz mermer, altın kuşak
  for(const x of SX)for(const z of SZ){const q=new Yigin();q.kutu(1.05,.5,1.05,'#c9a24a',0,0,0);q.sil(.36,.4,3.5,'#f5efdf',0,.5,0,{k:14});for(const h of [1.7,1.86,2.02])q.sil(.4,.4,.09,'#3f8f6a',0,h,0,{k:14});q.sil(.58,.38,.55,'#c9a24a',0,3.9,0,{k:12});q.kutu(1.1,.2,1.1,'#e9d08a',0,4.4,0);const m=q.ag(3,MAT.clone());m.position.set(x,0,z);sc.add(m);this.agac.push({m,x,z,s:.75});this.engel.push({x,z,r:.5})}
  for(const z of SZ)for(let i=0;i<4;i++)cizgiKemer(y,-9+i*6,z,0,5.2,4.6);for(const x of SX)for(const z of [-3,3])cizgiKemer(y,x,z,Math.PI/2,5.2,4.6);
  // kubbeli tavan
  {const s=new T3.Shape();s.moveTo(-3,-3);s.lineTo(3,-3);s.lineTo(3,3);s.lineTo(-3,3);s.closePath();const d=new T3.Path();d.absarc(0,0,2.3,0,TAU,true);s.holes.push(d);const pl=new T3.ShapeGeometry(s,28);for(let i=-3;i<5;i++)for(let j=-2;j<2;j++){if(i>2&&j<0)continue;const x=i*6+3,z=j*6+3;u.ekle(pl,'#efe6cf',x,H,z,{r:[Math.PI/2,0,0]});u.hal(2.3,.12,'#c9a24a',x,H-.03,z,{r:[Math.PI/2,0,0],k:28});u.top(2.32,(i+j)%2?'#dfe9dc':'#e9e2c8',x,H,z,{k:24,k2:8,t1:Math.PI/2,s:[1,.72,1]});for(let k=0;k<12;k++){const a=k*TAU/12;u.top(.1,'#c9a24a',x+Math.sin(a)*1.75,H+1.02,z+Math.cos(a)*1.75,{k:6,k2:5});u.top(.07,'#3f8f6a',x+Math.sin(a+.26)*1.15,H+1.4,z+Math.cos(a+.26)*1.15,{k:6,k2:5})}u.top(.24,'#c9a24a',x,H+1.62,z,{k:10,k2:6})}const m=u.ag(0,MATC);sc.add(m)}
  for(const z of SZ)y.kutu(34,1.2,.5,'#efe6cf',0,H-1.0,z);y.kutu(13,1.2,.5,'#efe6cf',24,H-1,6);for(const x of [24,30])y.kutu(.5,1.2,8,'#efe6cf',x,H-1,6);for(const x of [-18,...SX,18])y.kutu(.5,1.2,24,'#efe6cf',x,H-1.0,0);
  // kıble duvarı (güney): pencereler ve mihrap
  y.kutu(49,H,.4,'#e9dfc6',6.5,0,10.2,{g:.1});y.kutu(49,1.5,.5,'#3f8f6a',6.5,0,10.15);y.kutu(49,.14,.56,'#c9a24a',6.5,1.5,10.15);for(const x of [-15,-9,3,9,15,21,27]){y.kutu(1.9,2.6,.5,'#c9a24a',x,2.6,10.15);y.kutu(1.55,2.3,.54,'#cfeaf0',x,2.75,10.15);for(const k of [-.4,0,.4])y.kutu(.07,2.3,.58,'#c9a24a',x+k,2.75,10.15);y.kutu(1.55,.07,.58,'#c9a24a',x,3.9,10.15)}
  {y.it(-3,0,9.9,Math.PI);y.kutu(3.6,5.6,.5,'#c9a24a',0,0,0);y.kutu(3.2,5.2,.56,'#f5efdf',0,.1,0);y.ekle(kemerGeo(2.9,4.7,1.9,2.6,.3),'#a8483c',0,.1,.24);y.kutu(1.9,2.7,.2,'#2f6b4c',0,.1,.22);y.sil(.95,.95,.2,'#2f6b4c',0,2.7,.22,{r:[Math.PI/2,0,0],k:22});for(const k of [-1.2,1.2]){y.sil(.13,.15,2.6,'#3f8f6a',k,.1,.5,{k:10});y.top(.19,'#c9a24a',k,2.85,.5,{k:10,k2:7})}for(let i=0;i<5;i++)y.ekle(new T3.CylinderGeometry(.18,.18,.1,8),'#c9a24a',-1.2+i*.6,4.95,.32,{r:[Math.PI/2,0,0]});y.cik();this.engel.push({k:[-5,-1,8.6,11]})}
  // minber: Ravza'nın batı ucunda, basamakları kuzeye iner
  {y.it(-14.9,0,5.4);for(let i=0;i<7;i++)y.kutu(1.5,.36*(i+1),.62,'#f5efdf',0,0,-2+i*.62);for(const k of [-.8,.8]){for(let i=0;i<7;i++)y.kutu(.12,.36*(i+1)+.75,.64,i%2?'#c9a24a':'#e9d08a',k,0,-2+i*.62)}for(const a of [-.75,.75])for(const b of [2.3,3.6])y.sil(.09,.1,5,'#c9a24a',a,0,b,{k:8});y.kutu(1.75,2.5,1.5,'#f5efdf',0,0,2.95);y.kutu(1.9,.3,1.7,'#c9a24a',0,4.7,2.95);const c=new T3.ConeGeometry(1,1,8);y.ekle(c,'#3f8f6a',0,5.7,2.95,{s:[1.1,1.5,1.1]});y.top(.16,P.saf,0,6.5,2.95,{k:8,k2:6});for(const k of [-.75,.75])y.sil(.08,.1,3.1,'#c9a24a',k,0,-2.4,{k:8});y.kutu(1.75,.3,.3,'#c9a24a',0,3,-2.4);y.cik();this.engel.push({k:[-16.2,-13.6,2.6,9.4]})}
  // doğuda Hücre-i Saadet: batı yüzü yeşil kafes, kıble yüzü altın şebeke; ikisinin ardında yeşil örtü
  {this.zemin(14.1,31,2.1,12,new T3.MeshLambertMaterial({map:doku(512,512,(c,W2)=>{c.fillStyle='#e9dfc8';c.fillRect(0,0,W2,W2);for(const [x,z] of [[0,0],[256,256]]){c.fillStyle='#f4ecd9';c.fillRect(x,z,256,256)}c.strokeStyle='#c9a24a';c.lineWidth=5;c.strokeRect(0,0,256,256);c.strokeRect(256,256,256,256)},[4,2.4])}),.006);
  const A='#e2b23c',AK='#b98a2a',AA='#f6d676',Y1='#1d5a41',ORT='#16452f';y.kutu(15.6,H,.2,ORT,22.6,0,1.25);y.kutu(.2,H,13,ORT,15,0,-5.2);for(let i=0;i<30;i++)y.kap(.1,4.6,i%2?'#1c5239':'#123a28',14.9+i*.52,2.5,1.38);y.kutu(15.4,.34,.06,A,22.6,3.5,1.5);
  y.kutu(16,H-4.9,1,'#efe6cf',22.4,4.9,1.72);y.kutu(1,H-4.9,13.6,'#efe6cf',14.7,4.9,-4.6);y.kutu(16.1,.24,1.14,A,22.4,4.9,1.72);y.kutu(1.14,.24,13.7,A,14.7,4.9,-4.6);y.kutu(16.02,.7,1.04,Y1,22.4,5.3,1.72);for(let i=0;i<31;i++)y.ekle(new T3.CylinderGeometry(.17,.17,.08,8),A,14.9+i*.52,5.65,2.26,{r:[Math.PI/2,0,0]});
  // batı yüzü (Ravza'ya bakar)
  for(let i=0;i<4;i++){const z=-9.2+i*3.1;y.it(14.35,0,z,-Math.PI/2);y.kutu(2.9,.9,.2,Y1,0,0,0);for(const k of [-.95,0,.95])y.kutu(.8,.55,.24,'#2a7355',k,.17,0);y.kutu(2.95,.1,.26,A,0,.9,0);y.cik();const v=new Yigin();kafes3(v,2.8,3.8,.36,'#2f7f5c',A);const m=v.ag(1);m.position.set(14.35,1,z);m.rotation.y=-Math.PI/2;sc.add(m)}for(let i=0;i<5;i++){const z=-10.75+i*3.1;y.sil(.17,.17,4.9,AK,14.3,0,z,{k:10});for(const h of [.05,1.02,4.6])y.sil(.23,.23,.16,AA,14.3,h,z,{k:10})}
  // kıble yüzü: altın şebeke
  const yuz=(x,w,r,i)=>{const v=new Yigin(),DY=1.12;kafes3(v,w-.34,3.9,.3,A,AA,r?[0,DY-.0,r+.3]:null);if(r){v.ekle(new T3.RingGeometry(r,r+.42,40),A,0,DY,.06);v.hal(r+.02,.07,AA,0,DY,.1,{k:36});v.hal(r+.42,.05,AK,0,DY,.08,{k:36});const n=r>.4?16:12;for(let k=0;k<n;k++){const a=k*TAU/n;v.top(.055,AA,Math.sin(a)*(r+.22),DY+Math.cos(a)*(r+.22),.09,{k:8,k2:6})}v.ekle(new T3.CircleGeometry(r+.28,32),'#0d2a1e',0,DY,-.2);}
    const m=v.ag(1);m.position.set(x,1,2.2);sc.add(m);y.kutu(w-.2,.94,.22,AK,x,0,2.2);const u2=Math.max(1,Math.round(w/1.2));for(let k=0;k<u2;k++){const X=x+(k-(u2-1)/2)*(w-.4)/u2;y.kutu((w-.4)/u2-.14,.62,.28,Y1,X,.16,2.2);y.ekle(new T3.CylinderGeometry(.19,.19,.32,8),A,X,.47,2.2,{r:[Math.PI/2,0,0]})}y.kutu(w-.1,.12,.32,AA,x,.94,2.2);
    if(r){for(const k of [-1,1])y.kutu(.09,2.7,.13,AA,x+k*(w/2-.42),1.05,2.24);const g2=kemerTasi(w/2-.42,0,Math.PI);y.it(x,3.05,2.24,0,1);y.ekle(new T3.TorusGeometry(w/2-.42,.075,8,30,Math.PI),AA,0,-.0,0,{s:[1,.72,1]});y.cik();const l=yaziLevha(SELAMLAR[i][2],i?2.5:3.3,.44,'#1d5a41','#ffe9a8',i?74:66);l.position.set(x,2.98,2.4);sc.add(l)}};
  yuz(15.15,1.1);MUV.forEach(([x,w,r],i)=>yuz(x,w,r,i));yuz(28.8,1.8);for(const x of [14.55,15.7,20.45,24.35,27.95,29.75]){y.sil(.2,.22,4.9,A,x,0,2.28,{k:12});for(const h of [0,1,2.9,4.55])y.sil(.29,.29,.2,AA,x,h,2.28,{k:12})}
  // doğu kapısı ve küçük kandiller
  y.kutu(.4,H,9,'#e9dfc6',30.2,0,6,{g:.1});y.kutu(.3,4,2.9,'#c9a24a',30,0,6);y.kutu(.34,3.7,2.5,'#dff0ee',29.98,0,6);for(const z of [5.2,6,6.8])y.kutu(.4,3.7,.08,'#c9a24a',29.95,0,z);
  const mk=new T3.MeshBasicMaterial({color:'#ffe9a8'});for(const x of [16.3,20.3,24.3,28.1]){y.sil(.015,.015,3.3,AK,x,4.3,5.6,{k:5});y.sil(.24,.17,.08,A,x,4.25,5.6,{k:10});const k=new T3.Mesh(new T3.SphereGeometry(.19,12,9),mk);k.position.set(x,4.08,5.6);sc.add(k)}
  this.selamY=MUV.map(q=>{const m=new T3.Mesh(new T3.CircleGeometry(1.15,32),new T3.MeshBasicMaterial({color:'#ffd873',transparent:true,opacity:0,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.set(q[0],.03,MUVZ);sc.add(m);return m})}
  // batı ve kuzey: süren revaklar
  y.kutu(.4,H,24,'#e0d4b8',-17.6,0,0,{g:.12});y.kutu(36,H,.4,'#e0d4b8',0,0,-11.6,{g:.12});for(let i=0;i<6;i++){y.kutu(2.4,3.6,.3,'#8a7a5c',-15+i*6,0,-11.45);y.sil(1.2,1.2,.3,'#8a7a5c',-15+i*6,3.6,-11.45,{r:[Math.PI/2,0,0],k:20})}
  const g3=y.ag(2);sc.add(g3);
  // sessizce oturan ziyaretçiler
  {const v=new Yigin(),L=[[-7.2,-6.4,0],[-4.6,-6.6,1],[-1.6,7.2,2],[5.6,-7,3],[1.8,-7.2,4],[11.4,-7,5],[6.4,7.2,0],[-10.8,-7,2]],mt=new T3.MeshLambertMaterial({vertexColors:true});for(const [x,z,i] of L){const m=new T3.Mesh(haciGeo(HACI[i]),mt);m.position.set(x,-.36,z);m.castShadow=true;sc.add(m);this.engel.push({x,z,r:.45})}for(const [x,i] of [[15.2,2],[28.2,0]]){const m=new T3.Mesh(haciGeo(HACI[i]),mt);m.position.set(x,0,3.6);m.rotation.y=Math.PI;m.castShadow=true;sc.add(m);this.engel.push({x,z:3.6,r:.5})}}
  // kandiller
  this.kandil3=RAV.map(([x,z])=>{const k=new T3.Group(),v=new Yigin();v.sil(.015,.015,3.6,'#b98a35',0,.35,0,{k:5});v.sil(.36,.26,.09,'#c9a24a',0,.28,0,{k:12});v.sil(.1,.2,.12,'#c9a24a',0,-.42,0,{k:12});for(let i=0;i<6;i++){const a=i*TAU/6;v.sil(.012,.012,.62,'#c9a24a',Math.sin(a)*.31,-.33,Math.cos(a)*.31,{k:4})}k.add(v.ag(1));k.cam=new T3.Mesh(new T3.SphereGeometry(.28,16,12),new T3.MeshBasicMaterial({color:'#8fa09a'}));k.cam.scale.y=1.15;k.add(k.cam);
    k.hl=new T3.Sprite(new T3.SpriteMaterial({map:doku(128,128,c=>{const q=c.createRadialGradient(64,64,4,64,64,64);q.addColorStop(0,'rgba(255,236,170,.95)');q.addColorStop(.35,'rgba(255,214,120,.4)');q.addColorStop(1,'rgba(255,200,90,0)');c.fillStyle=q;c.fillRect(0,0,128,128)}),transparent:true,depthWrite:false,blending:T3.AdditiveBlending,fog:false}));k.add(k.hl);k.yer=new T3.Mesh(new T3.CircleGeometry(2.6,32),new T3.MeshBasicMaterial({color:'#ffd873',transparent:true,opacity:0,depthWrite:false}));k.yer.rotation.x=-Math.PI/2;k.yer.position.y=-2.97;k.add(k.yer);k.position.set(x,3,z);sc.add(k);return k})},
oynat(dt,t){this.pus.kok.visible=false;this.gok.visible=this.bulut.visible=false;const M=this.mod,e=M&&M.eller||0;if(e>.01)this.yav.kol.forEach((k,i)=>{k.rotation.x=lerp(k.rotation.x,-1.35,e);k.rotation.z=lerp(k.rotation.z,i?.1:-.1,e)})}};
U3.icDis=function(ic){this.pus.kok.visible=!ic;this.gok.visible=this.bulut.visible=!ic;this.yarim.intensity=1.55;this.gunes.intensity=2.5;this.gok.material.color.set('#ffffff')};

{const eski={R:Ravza.oyna,D:Deve.oyna},uc=()=>U3.hazir&&Game.sc&&Game.sc.uc;
/* başka bir yerde geçen bölüm: oraya geç, oyna, aynı yere dön */
const yerde=async(yer,kur,m)=>{const y=U3.yav,g3=[y.x,y.z,y.a,U3.yaw],d=U3.simdi;U3.sec(yer);U3.kp=null;kur();Game.fade=1;const ok=await U3.bolum(m);U3.sec(d);U3.icDis(false);[y.x,y.z,y.a,U3.yaw]=g3;U3.pus.x=y.x+1;U3.pus.z=y.z+.6;U3.kp=null;U3.son=null;U3.izT=0;y.kok.rotation.x=0;Game.fade=1;hud();return ok};

/* ---- Ravza: beş kandilde salavat, cennet bahçesinde Allah'a dua, altın şebekenin önünde üç selam ---- */
if(U3.q.get('eski')!=='1')QUESTS['med-ravza'].iy=()=>'🤍 Beş salavat, bir dua, üç selam';
Ravza.oyna=function(){if(!uc())return eski.R.call(this);const y=U3.yav,on=[0,0,0,0,0],se=[0,0,0];let n=0,k=0,ph='kandil',son=0,isik=0,ip=-1,dur=0;const goster=q=>bas3(q),en=()=>RAV.map((p,i)=>({i,d:Math.hypot(p[0]-y.x,p[1]-y.z)})).filter(q=>!on[q.i]).sort((a,b)=>a.d-b.d)[0];
  // sıradaki yer: [x,z,yakınlık,uzaktayken,yakındayken]
  const yer=()=>{if(son)return null;if(ph==='kandil'){const e=en();return e&&[...RAV[e.i],1.9,`${kac(n,5)}<br>${n?'Sıradaki kandile yürü':'Bir kandilin altına yürü'}`,`${kac(n,5)}<br>${g('A')} ile <b>salavat</b> getir`]}
    if(ph==='dua')return[...DUAY,1.5,'Burası <b>cennet bahçesi</b>.<br>Işıklı yere yürü',`${g('A')} ile Allah’a <b>dua</b> et`];return[MUV[k][0],MUVZ,1.3,`${kac(k,3)}<br>${k?'Bir adım sağa geç':'<b>Altın şebekeye</b> yürü'}`,`${kac(k,3)}<br>${g('A')}: ${['Peygamber Efendimize (s.a.s.)','Hz. Ebû Bekir’e','Hz. Ömer’e'][k]} <b>selam</b> ver`]};
  const uzak=q=>Math.hypot(q[0]-y.x,q[1]-y.z);
  return yerde('ravza',()=>{y.x=-9.4;y.z=-2.6;y.a=Math.PI/2;U3.yaw=-Math.PI/2;U3.icDis(true)},{yuru:1,D:5.6,Y:2.75,eller:0,hiz:()=>dur>0||son?.01:3.5,ipucu:`<span>${g('MOVE')} Yavaşça yürü</span><span>${g('A')} Salavat, dua, selam</span>`,
    init(){ip=-1},
    hedef:()=>{const q=dur>0?null:yer();return q?{x:q[0],z:q[1],hale:1}:null},
    tikla(p){const q=yer();if(q&&uzak(q)<q[2])this.A();else U3.yere(p)},
    async A(){const q=yer();if(!q||dur>0)return;if(uzak(q)>q[2]){toast(ph==='kandil'?'Sönük bir kandilin altında dur.':'Işıklı yere yürü.',1600);return}Game.path=null;ip=-1;
      if(ph==='kandil'){on[en().i]=.01;n++;U3.dua(SALAVAT[0],SALAVAT[1],'salavat',2800);if(n===5)ph='dua';return}
      if(ph==='dua'){dur=1e9;y.x=DUAY[0];y.z=DUAY[1];y.a=0;let ty=-.5;this.kam=()=>[DUAY[0]-1.7,2.2,DUAY[1]+4,DUAY[0],ty,DUAY[1]];this.el=1;U3.kp=null;Game.fade=.6;const c=await choose('osman','Dua, <b>Allah’a</b> edilir. Ellerini aç. Kimin için dua edelim?',DUALAR.map(v=>v[0]));if(U3.mod!==this)return;ty=1.05;U3.dua('اٰمِينَ',DUALAR[c][1],null,3400);goster('Kıbleye döndük, dua ediyoruz');dur=3.4;ph='selam';return}
      const [ar,tr]=SELAMLAR[k],X=MUV[k][0];y.x=X;y.z=MUVZ;y.a=Math.PI;this.kam=()=>[X+.9,2.35,9,X,1.75,2.2];U3.dua(ar,tr,null,2900);se[k]=.01;k++;dur=2.7;goster(`${kac(k,3)}<br>${SELAMLAR[k-1][2]}`);if(k===3)son=.01},
    durum:()=>({n,on,k,ph,dur}),
    kapat(){this.el=this.eller=0},
    tik(dt,t){this.eller=lerp(this.eller,this.el?1:0,1-Math.pow(.02,dt));if(dur>0&&dur<1e8){dur-=dt;if(dur<=0&&!son){this.kam=null;this.el=0;U3.kp=null;Game.fade=.5;U3.yaw=ph==='selam'&&k?0:-Math.PI/2;if(ph==='selam'&&!k)toast('Şimdi Peygamberimize (s.a.s.) <b>selam</b> verelim.',3200)}}
      const q=dur>0?null:yer();if(q){const v=uzak(q)<q[2]?1:0,a=ph+k+n+v;if(a!==ip){ip=a;goster(q[3+v])}}
      on.forEach((q,i)=>{if(q)on[i]=lerp(q,1,1-Math.pow(.12,dt));const k=U3.kandil3[i],a=on[i];k.visible=k.position.distanceTo(U3.cam.position)>2.1;k.rotation.z=Math.sin(t*.8+i)*.02;k.cam.material.color.set('#8fa09a').lerp(_c2.set('#ffe9a8'),a);k.hl.scale.setScalar(.01+a*(4.4+Math.sin(t*3+i)*.15));k.yer.material.opacity=a*.26});se.forEach((q,i)=>{if(q)se[i]=lerp(q,1,1-Math.pow(.12,dt));U3.selamY[i].material.opacity=se[i]*.4});
      isik=lerp(isik,n/5,1-Math.pow(.2,dt));U3.yarim.intensity=1.5+isik*1;U3.gunes.intensity=.7+isik*.7;if(son){son+=dt;if(son>3.6){son=-1e9;this.bit(true)}}}})};

/* ---- Deve turu: çölde serbestçe dolaş, on hurma topla ---- */
const COLY=(x,z)=>{const r=Math.hypot(x,z);return 1.5+Math.sin(x*.09+.6)*Math.cos(z*.075)*1.35+Math.sin(x*.04-z*.055)*1.1+Math.max(0,r-52)*.1};
U3.yer.col={sinir:[-60,-60,121,121],alan:[[-56,56,-56,56]],yuk:COLY,sira:medSira,yolda:()=>'',hedef:()=>null,sis:'#f6c893',
kur(sc){const y=new Yigin(),u=new Yigin(),R=seeded(14);sc.fog.near=45;sc.fog.far=230;
  {const G=new T3.PlaneGeometry(260,260,130,130);G.rotateX(-Math.PI/2);const p=G.attributes.position;for(let i=0;i<p.count;i++)p.setY(i,COLY(p.getX(i),p.getZ(i)));G.computeVertexNormals();const m=new T3.Mesh(G,kumDoku('#e2b56f',44));m.receiveShadow=true;sc.add(m)}
  this.cali3=[];for(let i=0;i<24;i++){let x,z;do{x=-52+R()*104;z=-52+R()*104}while(Math.hypot(x,z)<11);const h=COLY(x,z);this.cali3.push([x,z]);for(let k=0;k<9;k++){const a=k*.7;y.sil(.025,.05,.8+R()*.4,k%2?'#8a9650':'#73843f',x+Math.sin(a)*.12,h-.05,z+Math.cos(a)*.12,{r:[Math.cos(a)*.75,0,-Math.sin(a)*.75],k:5})}y.top(.3,'#8a9650',x,h+.2,z,{k:7,k2:5,s:[1.3,.7,1.3]})}
  for(const [cx,cz] of [[-30,-24],[34,20],[18,-40]]){const h=COLY(cx,cz);for(let i=0;i<4;i++){const a=i*1.7+cx,x=cx+Math.cos(a)*3.4,z=cz+Math.sin(a)*3.4;y.it(0,COLY(x,z)-.1,0);palmiye3(y,x,z,1.4+R()*.4);y.cik();this.engel.push({x,z,r:.8})}}
  for(let i=0;i<16;i++){const x=-54+R()*108,z=-54+R()*108;y.top(.5+R()*.5,'#b98a5c',x,COLY(x,z),z,{k:7,k2:5,s:[1.3,.6,1]})}sc.add(y.ag(3));
  for(let i=0;i<22;i++){const a=i/22*TAU+R()*.1,r=115+R()*60;u.top(1,['#dba463','#e6b87a','#cf9656'][i%3],Math.cos(a)*r,-2,Math.sin(a)*r,{k:18,k2:8,s:[34+R()*26,9+R()*11,22+R()*16],r:[0,R()*3,0]})}sc.add(u.ag(0));
  const v=new Yigin();hurma3(v);const hg=v.geo();this.hurma3=Array.from({length:3},()=>{const g3=new T3.Group(),m=new T3.Mesh(hg,MAT),h=new T3.Mesh(new T3.CircleGeometry(1.1,24),new T3.MeshBasicMaterial({color:'#fff0a8',transparent:true,opacity:.6,depthWrite:false}));m.castShadow=true;m.scale.setScalar(2.7);h.rotation.x=-Math.PI/2;g3.add(m,h);g3.m=m;g3.visible=false;sc.add(g3);return g3});
  this.binek=deveYap();sc.add(this.binek.kok)}};
Deve.oyna=function(){if(!uc())return eski.D.call(this);const y=U3.yav,N=10,BIL=['Deveye <b>çöl gemisi</b> derler.','Hörgücünde su değil, <b>yağ</b> saklar.','Geniş ayakları <b>kuma batmaz</b>.','Uzun kirpikleri gözünü <b>kumdan</b> korur.'];let n=0,son=0,ya=0,yv=0,bilgi='',L=[],D=null,faz=0;
  const goster=()=>bas3(`<b>${n} / ${N}</b> hurma<br>${son?'Sepet doldu! Badiye çok sevindi.':bilgi||'Badiye ile hurmaların üstünden geç'}`);
  const yeni=()=>{const son2=L[L.length-1]||{x:y.x,z:y.z};for(let k=0;k<80;k++){const a=(L.length?Math.atan2(son2.x-y.x,son2.z-y.z):Math.PI)+(Math.random()-.5)*(k>30?6:1.9),r=16+Math.random()*6,x=son2.x+Math.sin(a)*r,z=son2.z+Math.cos(a)*r;if(Math.abs(x)<46&&Math.abs(z)<46&&U3.serbest(x,z)&&U3.cali3.every(c=>Math.hypot(c[0]-x,c[1]-z)>3)&&L.every(q=>Math.hypot(q.x-x,q.z-z)>7)){L.push({x,z});return}}L.push({x:(Math.random()-.5)*50,z:(Math.random()-.5)*50})};
  return yerde('col',()=>{y.x=0;y.z=8;y.a=Math.PI;U3.yaw=0;D=U3.binek;U3.pus.x=2;U3.pus.z=10},{yuru:1,D:10.5,Y:5.2,hiz:()=>son?.01:ya>0?3:Input.aHeld||Input.dev==='mouse'&&Input.mouse.down?11:7.6,ipucu:`<span>${g('MOVE')} Deveyi sür</span><span>${g('A')} Basılı tut: koş!</span>`,
    init(){for(let i=0;i<3;i++)yeni();goster()},
    ileri(){if(Input.dev==='mouse'){const [a,b]=yon3(),fx=-Math.sin(U3.yaw),fz=-Math.cos(U3.yaw);if(a||b){U3.yaw-=a*.012;return[-fz*a-fx*b,fx*a-fz*b]}}return[Math.sin(y.a),Math.cos(y.a)]},
    hedef:()=>son?null:L[0]?{x:L[0].x,z:L[0].z,hale:1}:null,tikla(){},
    durum:()=>({n,L}),
    tik(dt,t){ya-=dt;yv-=dt;faz+=(y.v||0)*this.hiz()*dt*.95;D.faz=faz;
      if(!son){for(let i=L.length;i--;){const q=L[i];if(Math.hypot(q.x-y.x,q.z-y.z)<1.9){L.splice(i,1);n++;Snd.pick();if(n%3===0)bilgi=BIL[n/3-1];if(n===N){son=.01;Snd.good();L=[]}else if(n+L.length<N)yeni();goster()}}
        if(yv<=0&&U3.cali3.some(c=>Math.hypot(c[0]-y.x,c[1]-y.z)<1.2)){ya=.9;yv=2.4;Snd.hint();toast('Hop, dikenli çalı! Badiye yavaşladı.',1800)}}
      else{son+=dt;if(son>3){son=-1e9;this.bit(true)}}
      U3.gok.material.color.set('#ffffff').lerp(_c2.set('#ffb98a'),.25+n/N*.6)}})};
/* her karede: deve çocuğun altında, hurmalar yerinde döner */
U3.yer.col.oynat=function(dt,t){const y=this.yav,D=this.binek,M=this.mod,h=COLY(y.x,y.z),q=1.1,on=COLY(y.x+Math.sin(y.a)*q,y.z+Math.cos(y.a)*q),ar=COLY(y.x-Math.sin(y.a)*q,y.z-Math.cos(y.a)*q);
  D.kok.position.set(y.x,h-.05,y.z);D.kok.rotation.set(0,y.a,0,'YXZ');D.kok.rotation.x=-Math.atan2(on-ar,q*2);D.oynat(t,y.v||0,D.faz||0);
  y.kok.position.set(y.x-Math.sin(y.a)*.05,h+2.28+D.gov.position.y,y.z-Math.cos(y.a)*.05);y.bacak.forEach((b,i)=>{b.rotation.x=-1.15;b.rotation.y=(i?1:-1)*.5});y.kol.forEach((k,i)=>{k.rotation.x=-.85;k.rotation.z=i?-.12:.12});y.gov.rotation.x=.05;
  const L=M&&M.durum?M.durum().L:[];this.hurma3.forEach((g3,i)=>{const p=L[i];g3.visible=!!p;if(p){g3.position.set(p.x,COLY(p.x,p.z)+.08,p.z);g3.m.position.y=.55+Math.sin(t*3+p.x)*.14;g3.m.rotation.y=t*1.3;g3.children[1].scale.setScalar(1+Math.sin(t*4+i)*.12)}})};
}
