'use strict';
/* Kıble Mescidi'nin içi, El Halil (Harem-i İbrahim ve Halil sofrası) ve Nebi Musa. Hepsine Kudüs'ten gidilir.
   Peygamberler ve kabirleri çizilmez; yalnız yapı ve kapı görünür. Kesin olmayan bilgi "inanılır" diye söylenir. */
KUDSIRA.splice(1,0,'kud-kible');
const HALSIRA=['hal-sofra'],DURAKH=[15,14.4],DURAKN=[9,10.4];
Object.assign(VEREN,{'kud-kible':'halid','hal-sofra':'salih'});
CITYQ.elhalil=HALSIRA;CITYN.elhalil='EL HALİL';
VAR.elhalil='El Halil’e geldik. Burası <b>Hz. İbrahim’in</b> şehri. Karşımızdaki büyük yapı <b>Harem-i İbrahim</b>.';
VAR.nebimusa='Burası <b>Nebi Musa</b>. Kudüs ile Eriha arasında, çölün ortasında.';
Object.assign(QUESTS,{
 'kud-kible':{t:'Kıble Mescidi ziyareti',i:'🤲',iy:()=>'🤍 Kıble Mescidi’nde bir dua',learn:['b:kible'],fact:'Kıble Mescidi, Mescid-i Aksâ’nın güneyinde, kıble tarafındadır.'},
 'hal-sofra':{t:'Halil sofrası',i:'🍲',learn:['b:halil'],fact:'El Halil’de kimse aç kalmasın diye yüzyıllardır her gün yemek dağıtılır.'}});
Object.assign(FACTS,{
 'b:kible':{q:'Kıble Mescidi nerededir?',a:'Mescid-i Aksâ’da',w:['Medine’de','İstanbul’da'],h:'Mescid-i Aksâ’nın güneyindedir.'},
 'b:halil':{q:'El Halil hangi peygamberin şehridir?',a:'Hz. İbrahim',w:['Hz. Nuh','Hz. Yunus'],h:'Halil, “dost” demektir. Hz. İbrahim, Allah’ın dostudur.'}});
Object.assign(CAST,{
 halid:{name:'İmam Halid',skin:'#d3a075',hair:'#2b1c14',hs:'cap',cap:'#ffffff',top:'#cfd8d2',pants:'#cfd8d2',skirt:1},
 salih:{name:'Aşçı Salih',skin:'#cf9a6c',hair:'#d9d4c8',hs:'chef',top:'#f4efe2',apron:'#c4433a',pants:'#4c4a44',mous:1},
 h0:{name:'Halime Nine',skin:'#d9aa80',hair:'#e9e2d2',hs:'scarf',top:'#6f3f5c',pants:'#6f3f5c',skirt:1},
 h1:{name:'Zeyd',kid:1,skin:'#d3a075',hair:'#241812',hs:'short',top:'#d9973a',pants:'#5b5246'},
 h2:{name:'Yakup Dede',skin:'#cf9a6c',hair:'#e9e4d8',hs:'cap',cap:'#f4efe2',top:'#6b5a44',pants:'#4c4a44',mous:1,glasses:1},
 h3:{name:'Nur',kid:1,skin:'#e8bd92',hair:'#3a2418',hs:'long',top:'#3f8f8a',pants:'#2f5f6f',skirt:1},
 h4:{name:'Bir yolcu',skin:'#a9744c',hair:'#2b1c14',hs:'short',top:'#4f6f9a',pants:'#3a4d63'}});
const otobusle=async k=>{Game.enter(k,'gemi');await arrive(k)};

/* ================= KIBLE MESCİDİ'NİN İÇİ ================= */
const KDUR=[[-1.2,7.4],[0,1.2],[0,10.2]];
U3.yer.kible={sinir:[-10,-16,21,31],alan:[[-7.8,7.8,-12.6,11.6]],sira:()=>null,yolda:()=>'',hedef:()=>null,sis:'#e8d9b8',
kur(sc){const y=new Yigin(),H=8.4;sc.fog.near=60;this.duvar.push([-60,-8.6,-60,60,30],[8.6,60,-60,60,30],[-60,60,-60,-14.4,30],[-60,60,13,60,30]);
  this.zemin(-9,9,-15,14,new T3.MeshLambertMaterial({map:doku(1024,1536,(c,w,h)=>{c.fillStyle='#8f2f2c';c.fillRect(0,0,w,h);for(let j=0;j<12;j++)for(let i=0;i<8;i++){const x=i*128+8,y2=j*128+8;rr(c,x,y2,112,114,[56,56,6,6],'#a63c36');c.strokeStyle='#e3b45c';c.lineWidth=4;c.stroke();star(c,x+56,y2+66,20,8,.5,0,'#f1d58a');c.fillStyle='#e3b45c';c.fillRect(x+16,y2+100,80,4)}})}));
  // duvarlar ve renkli camlar
  for(const k of [-1,1]){y.kutu(.4,H,30,'#efe4c8',k*9,0,-.5,{g:.1});for(let i=0;i<6;i++){const z=-11.5+i*4.5;y.it(k*8.76,0,z,-k*Math.PI/2);y.ekle(kemerIci(1.9,4.6,6.2),'#c9a24a',0,0,.02);y.kutu(1.9,1.8,.06,'#efe4c8',0,0,.03);for(let a=0;a<4;a++)for(let b=0;b<6;b++)y.kutu(.32,.5,.05,['#2f8fbf','#e9b430','#c4433a','#3f9f6a','#f4efe0'][(a*2+b*3+i)%5],-.54+a*.36,2.1+b*.58,.06);y.cik()}}
  y.kutu(18,H,.4,'#efe4c8',0,0,-14.8);y.kutu(3.4,5,.3,'#5f3f24',0,0,-14.6);for(const k of [-.8,.8])y.kutu(1.4,4.4,.36,'#2f6b57',k,.1,-14.56);
  // sütunlar, kemerler, ahşap tavan
  for(const X of [-4,4]){for(let i=0;i<5;i++){const z=-11.4+i*4.4,q=new Yigin();q.kutu(1,.5,1,'#d8ccb0',0,0,0);q.sil(.34,.4,3.3,i%2?'#b9ada0':'#e6ddc8',0,.5,0,{k:14});q.sil(.6,.36,.6,'#c9a24a',0,3.8,0,{k:12});q.kutu(1.1,.2,1.1,'#e9d08a',0,4.4,0);const m=q.ag(3,MAT.clone());m.position.set(X,0,z);sc.add(m);this.agac.push({m,x:X,z,s:.7});this.engel.push({x:X,z,r:.55})}for(let i=0;i<5;i++){y.it(X,4.4,-9.2+i*4.4,Math.PI/2);y.ekle(kemerGeo(4.4,2.6,3.2,.35,.6),i%2?'#efe4c8':'#f6eed8',0,0,0);y.cik()}y.kutu(.7,H-7,26,'#1f5f73',X,7,-1.4);for(let i=0;i<22;i++)y.kutu(.74,.5,.5,'#e9b430',X,7.35,-13.6+i*1.18)}
  for(let i=0;i<16;i++)y.kutu(18,.28,.4,i%2?'#7a5230':'#8f6238',0,H-.1,-14+i*1.3);y.kutu(18,.1,21,'#6b4628',0,H+.15,-4.6);
  // kubbe: içi altın ve mavi
  {const Z=8.6;{const v=new T3.Mesh(new T3.CylinderGeometry(4.2,4.2,1.9,36,1,true),new T3.MeshBasicMaterial({color:'#1e5fa0',side:T3.DoubleSide}));v.position.set(0,H+.4,Z);sc.add(v)}const k=new T3.Mesh(new T3.SphereGeometry(4.2,36,14,0,TAU,0,Math.PI/2),new T3.MeshBasicMaterial({side:T3.BackSide,map:doku(1024,512,(c,w,h)=>{c.fillStyle='#d9a63a';c.fillRect(0,0,w,h);for(let j=0;j<7;j++)for(let i=0;i<24;i++)star(c,(i+(j%2)/2)*w/24,40+j*70,8+j*2.6,8,.5,0,j%2?'#1d4f8f':'#fff0c0');c.fillStyle='#1d4f8f';c.fillRect(0,h-34,w,34)})}));k.position.set(0,H+1.1,Z);sc.add(k);for(let i=0;i<12;i++){const a=i*TAU/12;y.it(Math.sin(a)*4.15,H,Z+Math.cos(a)*4.15,a+Math.PI);y.ekle(kemerIci(1,.6,1.05),'#fff3cf',0,0,.05);y.cik()}for(const s of [-1,1])y.kutu(4.8,.3,10.5,'#efe4c8',s*6.6,H,9);const v=new T3.Shape();v.moveTo(-9,-5);v.lineTo(9,-5);v.lineTo(9,5);v.lineTo(-9,5);v.closePath();const o=new T3.Path();o.absarc(0,0,4.15,0,TAU,true);v.holes.push(o);y.ekle(new T3.ShapeGeometry(v,32),'#e9dcbc',0,H+.05,8.6,{r:[Math.PI/2,0,0]})}
  // avize
  y.sil(.03,.03,4.4,'#8a6a2a',0,6,1.2,{k:5});y.hal(1.3,.07,'#c9a24a',0,6,1.2,{r:[Math.PI/2,0,0],k:28});for(let i=0;i<10;i++){const a=i*TAU/10;y.sil(.09,.06,.22,'#fff0b8',Math.sin(a)*1.3,6.05,1.2+Math.cos(a)*1.3,{k:8})}
  // kıble duvarı (güney) ve mihrap
  y.kutu(18,H+1,.4,'#efe4c8',0,0,13);y.kutu(18,1.5,.5,'#e6ddc8',0,0,12.95);y.kutu(18,.14,.54,'#c9a24a',0,1.5,12.95);y.kutu(18,.8,.5,'#1f5f73',0,6.3,12.95);for(let i=0;i<15;i++)y.kutu(.4,.4,.54,'#e9b430',-8.4+i*1.2,6.5,12.95);
  {y.it(0,0,12.7,Math.PI);y.kutu(3.6,5.6,.4,'#1f5f73',0,0,0);y.kutu(3.2,5.2,.46,'#efe4c8',0,.1,0);y.ekle(kemerGeo(2.9,4.7,1.9,2.6,.3),'#c9a24a',0,.1,.2);y.kutu(1.9,2.7,.2,'#1d4f8f',0,.1,.16);y.sil(.95,.95,.2,'#1d4f8f',0,2.7,.16,{r:[Math.PI/2,0,0],k:22});for(const k of [-1.2,1.2]){y.sil(.13,.15,2.6,'#2f7f6f',k,.1,.5,{k:10});y.top(.19,'#c9a24a',k,2.85,.5,{k:10,k2:7})}y.cik();this.engel.push({k:[-1.9,1.9,11.9,13]})}
  // ahşap minber: mihrabın sağında (batıda), basamakları kuzeye iner
  {const A='#7a4a26',B='#9a6636';y.it(-3.4,0,9.2);for(let i=0;i<8;i++){y.kutu(1.1,.36*(i+1),.44,B,0,0,-1.9+i*.44);for(const k of [-.62,.62]){y.kutu(.12,.36*(i+1)+.8,.46,i%2?A:B,k,0,-1.9+i*.44);y.kutu(.15,.18,.2,'#e9d08a',k,.36*(i+1)*.5,-1.9+i*.44)}}y.kutu(1.4,2.9,1.3,A,0,0,2.2);for(const a of [-.6,.6])for(const b of [1.7,2.8])y.sil(.07,.08,5.2,B,a,0,b,{k:8});y.kutu(1.5,.25,1.4,A,0,5.1,2.25);y.ekle(new T3.ConeGeometry(.8,1.5,8),B,0,6.1,2.25);y.top(.13,P.saf,0,6.95,2.25,{k:8,k2:6});for(const k of [-.62,.62])y.kutu(.14,3,.16,A,k,0,-2.2);y.kutu(1.5,.5,.2,A,0,3,-2.2);y.kutu(1.1,.12,.24,'#e9d08a',0,3.2,-2.2);y.cik();this.engel.push({k:[-4.2,-2.6,6.8,12]})}
  sc.add(y.ag(3));this.kal2=new Kalabalik(sc,6,KUDHALK)},
oynat(dt,t){this.pus.kok.visible=false;this.gok.visible=this.bulut.visible=false;const e=this.mod&&this.mod.eller||0,H=this.kal2;[[6,-8,0],[-6.2,-3,.2],[5.8,1.6,0],[6.4,4.4,-.1],[-6,-9.4,0],[6.2,8.2,0]].forEach((q,i)=>H.koy(i,q[0],q[1],q[2]));H.bitir();if(e>.01)this.yav.kol.forEach((k,i)=>{k.rotation.x=lerp(k.rotation.x,-1.35,e);k.rotation.z=lerp(k.rotation.z,i?.1:-.1,e)})}};
const Kible3={async talk(){const id='kud-kible';if(S.q[id])await say('halid','Hoş geldin! Yeniden girelim mi?');else await talk('halid','Burası <b>Kıble Mescidi</b>. Mescid-i Aksâ’nın kıble tarafında durur.','İçeri <b>sağ ayağımızla</b>, sessizce gireriz.');
    if(!await begin(id,'halid','Kıble Mescidi’ni gez'))return;if(await this.oyna())await finish(id);else await sonra('halid')},
  oyna(){const y=U3.yav;let n=0,mes=0,dur=0;const M=['<b>Ahşap minbere</b> yürü','<b>Avizenin</b> altına yürü','<b>Mihraba</b> yürü'],E=['minbere <b>bak</b>','başını <b>kaldır</b>','Allah’a <b>dua</b> et'];
    return U3.yerde('kible',()=>{y.x=0;y.z=-10.6;y.a=0;U3.yaw=Math.PI;U3.icDis(true);U3.yarim.intensity=2.1;U3.gunes.intensity=1.2},{yuru:1,D:5.8,Y:2.8,eller:0,hiz:()=>dur?.01:4,ipucu:`<span>${g('MOVE')} Yavaşça yürü</span><span>${g('A')} Bak, dua et</span>`,
      init(){mes=-1},durum:()=>({n}),hedef:()=>n<3&&!dur?{x:KDUR[n][0],z:KDUR[n][1],hale:1}:null,
      tik(dt){this.eller=lerp(this.eller,this.el?1:0,1-Math.pow(.02,dt));if(n>2||dur)return;const u=Math.hypot(KDUR[n][0]-y.x,KDUR[n][1]-y.z)<1.7?1:0,k=n*2+u;if(k!==mes){mes=k;bas3(`${kac(n,3)}<br>${u?g('A')+' ile '+E[n]:M[n]}`)}},
      async A(){if(dur||n>2)return;if(Math.hypot(KDUR[n][0]-y.x,KDUR[n][1]-y.z)>=1.7){Snd.hint();toast('Işıklı yere yürü.',1800);return}dur=1;Snd.lamp();
        if(n===0){this.kam=()=>[1.8,2.7,2.6,-2.6,1.4,9.4];await talk('halid','Bu minberin ilkini <b>Nureddin Zengî</b> yaptırdı. <b>Selahaddin Eyyubi</b> buraya getirdi.','1969’da bir yangında <b>yandı</b>. Ustalar çok çalıştı, benzerini yeniden yaptı.')}
        else if(n===1){this.kam=()=>[0,1.7,1.4,0,6.6,8.4];await say('halid','Bak, kubbenin içi <b>altın ve mavi</b> yıldızlarla dolu!')}
        else{y.x=0;y.z=10.2;y.a=0;let ty=.2;this.kam=()=>[2.2,2.2,5.6,-.2,ty,11.4];this.el=1;const c=await choose('halid','Dua, <b>Allah’a</b> edilir. Kimin için dua edelim?',['Filistinli çocuklar için','Annem ve babam için','Bütün dünya için']);if(U3.mod!==this)return;ty=1.3;bas3('Kıbleye döndük, dua ediyoruz');U3.dua('اٰمِينَ',['Allah’ım, Filistinli çocukları koru. Âmin.','Allah’ım, annemi ve babamı koru. Âmin.','Allah’ım, dünyaya barış ver. Âmin.'][c],null,3400);await new Promise(r=>setTimeout(r,3500));if(U3.mod!==this)return;n=3;this.bit(true);return}
        if(U3.mod!==this)return;this.kam=null;U3.kp=null;n++;dur=0}})}};

/* ================= EL HALİL ================= */
const HKISI=[['h0',-3,9.6],['h1',1.2,9.2],['h2',5.4,9.6],['h3',9.6,6.4],['h4',-1,14.6]],KAZAN=[-13.2,5.2];
const HTES=['Allah razı olsun yavrum.','Mis gibi kokuyor! Teşekkür ederim.','Sağ ol evladım. Ellerin dert görmesin.','Sıcacık! Sağ ol.','Uzaktan geldim, çok acıkmıştım. Sağ ol!'];
U3.yer.elhalil={sinir:[-24,-6,49,28],alan:[[-21,21,-1.2,17.6]],sira:()=>enAz(HALSIRA),yolda:'El Halil’i gez',sis:'#efe0c2',hava:U3.yer.kudus.hava,
kur(sc){const y=new Yigin(),u=new Yigin(),T=new Dokulu(),R=seeded(77);this.zemin(-200,200,-200,200,new T3.MeshLambertMaterial({color:'#c2b284'}),-.08);
  this.zemin(-26,26,-4,21,new T3.MeshLambertMaterial({map:doku(512,512,(c,w)=>{const Q2=seeded(8);c.fillStyle='#bfae88';c.fillRect(0,0,w,w);for(let j=0;j<8;j++)for(let i=0;i<8;i++){c.fillStyle=['#e6d9b8','#ddcea8','#ecdfc2','#d8c8a0'][Math.floor(Q2()*4)];c.fillRect(i*64+2,j*64+2,60,60)}},[6,3])}));
  // Harem-i İbrahim: iri taşlı, dört köşe, iki minareli
  T.ekle(new T3.BoxGeometry(40,11,18),0,5.5,-13,0,uvK);for(let i=0;i<14;i++)y.kutu(1.2,7,.5,'#d9c698',-18.8+i*2.89,3.6,-3.9);y.kutu(40.6,.6,18.6,KTK,0,10.8,-13);y.kutu(40.4,.5,.7,KTK,0,3.2,-3.85);for(let i=0;i<25;i++)y.kutu(.9,.9,.5,KT,-19.4+i*1.62,11.4,-4.1);minareK(T,y,-18.2,-20,17);minareK(T,y,18.2,-5.6,17);y.top(3,'#8a949a',0,11.4,-14,{k:22,k2:9,t1:Math.PI/2,s:[1,.7,1]});this.duvar.push([-20.6,20.6,-40,-3.6,12]);
  y.ekle(kemerGeo(5,6,2.8,3,1.2),'#efe2c2',0,0,-3.6);y.kutu(5.3,.3,1.4,KTK,0,6,-3.6);y.kutu(2.8,4.3,.1,'#4a3320',0,0,-3.9);for(const k of [-.68,.68]){y.kutu(1.25,3.3,.1,'#2f6b57',k,.05,-3.8);for(let j=0;j<4;j++)y.kutu(.8,.5,.06,'#c9a24a',k,.35+j*.76,-3.73)}for(const k of [-3.6,3.6]){y.sil(.03,.03,.8,'#5c4a30',k,3.6,-3.4,{k:5});y.sil(.2,.13,.4,'#ffe6a0',k,3.2,-3.4,{k:8})}
  {const l=yaziLevha('Harem-i İbrahim',5,.95,'#1f5f5a','#ffe6a8',110);l.position.set(0,5.35,-2.95);sc.add(l)}this.haremB=yaziBalon('Harem-i İbrahim','#1f5f5a','#ffe6a8');this.haremB.position.set(0,13.6,-5);sc.add(this.haremB);
  // Tekke (aşevi): üç kazan
  T.ekle(new T3.BoxGeometry(4,5.6,12),-23.4,2.8,5.4,0,uvK);y.kutu(4.4,.4,12.4,KTK,-23.4,5.6,5.4);this.duvar.push([-40,-21.2,-2,12,6]);for(let i=0;i<3;i++){y.it(-21.3,0,1.6+i*3.8,Math.PI/2);y.ekle(kemerIci(2.6,2.6,3.9),'#5a4227',0,0,.04);y.cik()}{const l=yaziLevha('Halil Sofrası',4.4,.9,'#7a3f1e','#ffe6a8',116);l.rotation.y=Math.PI/2;l.position.set(-21.3,4.9,5.4);sc.add(l)}
  this.buhar=[];for(let i=0;i<3;i++){const X=KAZAN[0]-2.4,Z=2.6+i*2.7;y.sil(1,1.05,.7,'#8f7f66',X,0,Z,{k:12,g:.3});y.kutu(.7,.4,.2,'#e2703a',X+.95,.05,Z,{r:[0,Math.PI/2,0]});y.sil(1.05,.8,.95,'#6b7478',X,.7,Z,{k:20});y.hal(1.05,.07,'#8f9aa0',X,1.65,Z,{r:[Math.PI/2,0,0],k:24});y.sil(.96,.96,.05,'#d99a4a',X,1.5,Z,{k:20});y.sil(.05,.05,1.6,P.woodL,X+.3,1.4,Z,{k:6,r:[0,0,-.4]});this.engel.push({x:X,z:Z,r:1.3});for(let k=0;k<3;k++){const m=new T3.Mesh(new T3.SphereGeometry(.24,8,6),new T3.MeshBasicMaterial({color:'#fff',transparent:true,opacity:.3,depthWrite:false}));m.position.set(X,2,Z);m.f=(i*.37+k/3)%1;sc.add(m);this.buhar.push(m)}}
  // yer sofraları: her misafirin önünde bir sini
  const kase=()=>{const v=new Yigin();v.sil(.26,.15,.2,'#f4efe0',0,0,0,{k:14});v.sil(.23,.23,.03,'#d99a4a',0,.17,0,{k:14});v.sil(.265,.25,.05,'#2f6f9f',0,.13,0,{k:14});return v.ag(1)};
  this.kaseB=HKISI.map(([id,x,z],i)=>{const X=x,Z=z+1.1;y.sil(.5,.55,.35,'#7a5230',X,0,Z,{k:10});y.sil(.8,.8,.07,'#c9a24a',X,.35,Z,{k:20});y.hal(.2,.07,'#c98a3f',X-.42,.47,Z+.1,{r:[Math.PI/2,0,0],k:12});this.engel.push({x:X,z:Z,r:.95});const m=kase();m.position.set(X+.12,.42,Z);sc.add(m);return m});if(!this.elKase){this.elKase=kase();this.elKase.position.set(0,.8,.5);this.elKase.visible=false;this.yav.gov.add(this.elKase)}
  // El Halil camı ve üzüm
  y.kutu(3.4,.9,1.1,'#8a6238',17.8,0,3.6,{g:.2});for(const k of [-1.6,1.6])y.kutu(.12,3,.12,'#5f3f24',17.8+k,0,3.2);y.kutu(3.8,.1,2,'#2f7f7a',17.8,3,3.7,{r:[.18,0,0]});for(let i=0;i<9;i++){const X=16.5+i*.32;y.sil(.07+(i%3)*.03,.14,.36+(i%2)*.16,['#1f6fc0','#2aa3b3','#3f8fd0'][i%3],X,.9,3.4+(i%2)*.4,{k:10});y.sil(.05,.05,.14,'#bfe4f0',X,1.26+(i%2)*.16,3.4+(i%2)*.4,{k:8})}this.engel.push({k:[16,19.6,3,4.3]});
  for(let i=0;i<5;i++){y.sil(.08,.12,2.7,'#6b4a2c',-8+i*3,0,18.8,{k:7});for(let k=0;k<4;k++){y.top(.62,'#7f9f4a',-8.9+i*3+k*.75,2.8,18.8,{k:8,k2:6,s:[1,.45,.9]});if(k%2)for(let j=0;j<6;j++)y.top(.1,'#5a3a6f',-8.9+i*3+k*.75+(j%2)*.14,2.45-(j>>1)*.15,18.4,{k:6,k2:5})}}
  for(const [x,z] of [[-8,2],[8,2],[-19,15.6]]){fener(y,x,z);this.engel.push({x,z,r:.35})}for(const [x,z] of [[-4.4,-1],[4.4,-1]]){saksi(y,x,z);this.engel.push({x,z,r:.5})}otobus3(sc,14,17.6,Math.PI,'KUDÜS');this.kutuE(10,18,16.4,19,4);
  for(let i=0;i<70;i++){const a=R()*TAU,r=38+R()*46,x=Math.cos(a)*r,z=Math.sin(a)*r;if(Math.abs(x)<28&&z>-26&&z<25)continue;const w=5+R()*4,h=4+R()*5;u.kutu(w,h,w,[KT,'#d6c39a','#ebdfc3','#cbb78c'][i%4],x,0,z,{g:.2});for(let k=-1;k<2;k++)u.kutu(.8,1.1,w+.1,'#6b5b43',x+k*w*.28,h*.45,z)}dag(u,-90,-90,140,24,80,'#b9ad7c',3);dag(u,100,-70,120,22,100,'#c2b487',4);dag(u,10,140,180,20,70,'#bcae80',9);
  sc.add(T.ag(new T3.MeshLambertMaterial({map:doku(512,512,(c,w,h)=>c.drawImage(tasDoku().image,0,0),[.6,.6])}),3),y.ag(3),u.ag(0));this.koy('salih',KAZAN[0]+.2,KAZAN[1]+2.4,Math.PI/2);this.engel.push({x:KAZAN[0]+.2,z:KAZAN[1]+2.4,r:.5});HKISI.forEach(([id,x,z])=>{this.koy(id,x,z,0);this.engel.push({x,z,r:.45})})},
oynat(dt,t){const D=Q&&Q.id==='hal-sofra'?Q.data:null,b=!D&&S.q['hal-sofra'];this.kaseB.forEach((m,i)=>m.visible=!!(b||D&&D.v[i]));this.elKase.visible=!!(D&&D.el);if(D&&D.el)this.yav.kol.forEach((k,i)=>{k.rotation.x=-1.1;k.rotation.z=i?-.12:.12});this.buhar.forEach(m=>{const f=(t*.35+m.f)%1;m.position.y=1.7+f*1.7;m.scale.setScalar(.6+f*1.3);m.material.opacity=.34*(1-f)});this.haremB.visible=!UI.top();this.haremB.boy(.8)},
hedef(){const K=this.kisi,y=this.yav;if(Q&&Q.id!=='hal-sofra')return{x:DURAKH[0],z:DURAKH[1],hale:1};if(Q){if(!Q.data.el)return{x:KAZAN[0],z:KAZAN[1],hale:1};const i=HKISI.map((q,j)=>[Math.hypot(q[1]-y.x,q[2]-y.z),j]).filter(q=>!Q.data.v[q[1]]).sort((a,b)=>a[0]-b[0])[0][1],k=K[HKISI[i][0]];return{x:k.x,z:k.z,k,un:1}}const k=K[VEREN[enAz(HALSIRA)]];return{x:k.x,z:k.z,k,un:1}}};
const Sofra3={async talk(){const id='hal-sofra';if(Q&&Q.id===id)return say('salih',Q.data.el?'Sıcakken <b>götür</b> evladım!':'Kazandan bir <b>kâse</b> al evladım.');
    if(!S.q[id])await talk('salih','Hoş geldin! Hz. İbrahim <b>misafiri çok severdi</b>. Biz de yüzyıllardır burada herkese yemek veririz.','Bu şehirde <b>kimse aç yatmasın</b>. Çorbaları dağıtır mısın?');else await say('salih','Çorba yine hazır. Dağıtalım mı?');if(await begin(id,'salih','Kazandan bir <b>kâse</b> al',{v:[0,0,0,0,0],el:0}))this.yaz()},
  yaz(){const D=Q.data;objective(`${kac(D.v.filter(q=>q).length,5)}<br>${D.el?'Çorbayı bir <b>misafire</b> götür':'Kazandan bir <b>kâse</b> al'}`)},
  async ver(i){const D=Q&&Q.id==='hal-sofra'?Q.data:null,id=HKISI[i][0];if(!D||D.v[i])return say(id,D?'Çok güzel olmuş, <b>elhamdülillah</b>.':'Selâmün aleyküm! El Halil’e hoş geldin.');if(!D.el)return say(id,'Selâmün aleyküm! Çorba <b>kazanda</b> mı?');
    D.v[i]=1;D.el=0;Snd.good();await say(id,HTES[i]);if(D.v.every(q=>q)){await say('salih','Herkes doydu, elhamdülillah! <b>Paylaşınca</b> sofra büyür.');await finish('hal-sofra')}else this.yaz()}};
SCN.elhalil=()=>{U3.sec('elhalil');const E=[U3.kisiEnt('salih',()=>Sofra3.talk())];HKISI.forEach(([id],i)=>E.push(U3.kisiEnt(id,()=>Sofra3.ver(i),{mis:i,r:2.3,label:()=>Q&&Q.id==='hal-sofra'&&Q.data.el&&!Q.data.v[i]?'Çorbayı ver':CAST[id].name+' ile konuş'})));
  E.push({x:KAZAN[0],z:KAZAN[1],r:1.9,label:'Kâse al',kaz:1,on:()=>!!(Q&&Q.id==='hal-sofra'&&!Q.data.el),act:()=>{Q.data.el=1;Snd.pick();Sofra3.yaz()}},
   {x:0,z:-1,r:2.2,label:'Kapıya yaklaş',har:1,act:async()=>{await talk('pusula','Burası <b>Harem-i İbrahim</b>. <b>Hz. İbrahim</b>, oğlu <b>Hz. İshak</b> ve torunu <b>Hz. Yakub’un</b> kabirlerinin burada olduğuna inanılır.','Hz. İbrahim’in öbür oğlu <b>Hz. İsmail’in</b> kabri ise Mekke’de, Kâbe’nin yanında diye anlatılır.');await say('pusula','Müslümanlar bugün buranın her yerine <b>giremiyor</b>. Biz de kapıdan dua edelim: Allah’ın selamı onlara olsun.')}},
   {x:17.8,z:5.4,r:1.7,label:'Camlara bak',act:()=>say('pusula','<b>El Halil camı</b>! Ustalar, erimiş camı üfleyerek şişe yapar.')},
   {x:DURAKH[0],z:DURAKH[1],r:2.2,label:'Otobüse bin',oto:1,act:otobusSor(['Kudüs’e dön',()=>otobusle('kudus')],['Nebi Musa’ya git',()=>otobusle('nebimusa')])});
  return U3.sahne({city:'kudus',yon:0,start:[4.6,13.4],at:{gemi:[4.6,13.4]},ents:E})};

/* ================= NEBİ MUSA ================= */
U3.yer.nebimusa={sinir:[-20,-4,41,20],alan:[[-17,17,-.6,13]],sira:()=>null,yolda:'Kapıya yürü',sis:'#f0dcb4',hava:U3.yer.kudus.hava,
kur(sc){const y=new Yigin(),u=new Yigin(),T=new Dokulu(),R=seeded(19);this.zemin(-220,220,-220,220,new T3.MeshLambertMaterial({color:'#d3b67e'}),-.08);this.zemin(-20,20,-2,15,new T3.MeshLambertMaterial({map:doku(512,512,(c,w)=>{const Q2=seeded(3);c.fillStyle='#d9bf8a';c.fillRect(0,0,w,w);for(let i=0;i<500;i++){c.fillStyle=`rgba(${Q2()>.5?'255,240,205':'140,105,60'},.18)`;c.beginPath();c.arc(Q2()*w,Q2()*w,2+Q2()*6,0,TAU);c.fill()}},[4,2])}));
  T.ekle(new T3.BoxGeometry(34,5,20),0,2.5,-12.4,0,uvK);y.kutu(34.4,.4,20.4,KTK,0,5,-12.4);this.duvar.push([-17.6,17.6,-40,-2.2,8]);for(let i=0;i<8;i++)for(const [z,r] of [[-5,1.7],[-10.5,1.8],[-16.5,1.7]]){const x=-14.4+i*4.1;y.sil(r,r*1.05,.7,KT,x,5.3,z,{k:16});y.top(r,'#f1e7cf',x,6,z,{k:18,k2:8,t1:Math.PI/2});y.top(.13,'#c9a24a',x,6+r+.05,z,{k:7,k2:5})}minareK(T,y,8,-9,13);
  for(const k of [-1,1])for(let i=0;i<4;i++){y.it(k*(5+i*3.1),0,-2.36,0);y.ekle(kemerIci(1.5,1.8,2.7),'#6b5236',0,.8,.02);y.cik()}y.ekle(kemerGeo(4.6,6.2,2.6,3,1),'#efe2c2',0,0,-2);y.kutu(2.6,4.2,.1,'#4a3320',0,0,-2.3);for(const k of [-.64,.64])y.kutu(1.2,3.3,.1,'#2f6b57',k,.05,-2.2);{const l=yaziLevha('Nebi Musa',3.4,.85,'#1f5f5a','#ffe6a8',120);l.position.set(0,5.4,-1.46);sc.add(l)}
  otobus3(sc,9,13.8,Math.PI,'KUDÜS');this.kutuE(5,13,12.4,15,4);for(const [x,z] of [[-6,3],[6,3]]){fener(y,x,z);this.engel.push({x,z,r:.35})}for(const [x,z,s] of [[-13,4,1],[-15,9,1.15],[14.6,4.4,1.05]]){palmiye3(y,x,z,s);this.engel.push({x,z,r:.5})}bank(y,-9,1.4);this.engel.push({k:[-10,-8,1,1.9]});
  for(let i=0;i<40;i++){const a=R()*TAU,r=24+R()*40,x=Math.cos(a)*r,z=Math.sin(a)*r;if(Math.abs(x)<22&&z>-25&&z<17)continue;u.top(.5+R(),'#b99a62',x,0,z,{k:7,k2:5,s:[1.3,.7,1]})}for(const [x,z,w,h,d2] of [[-80,-80,110,26,70],[60,-95,130,30,70],[110,20,80,24,120],[-110,30,80,22,130],[0,120,200,20,70]])dag(u,x,z,w,h,d2,'#cdae74',Math.abs(x)+h);
  sc.add(T.ag(new T3.MeshLambertMaterial({map:doku(512,512,(c,w,h)=>c.drawImage(tasDoku().image,0,0),[1,1])}),3),y.ag(3),u.ag(0))},
oynat(){},hedef(){const y=this.yav;return this.nebG?{x:DURAKN[0],z:DURAKN[1],hale:1}:{x:0,z:.6,hale:1}}};
SCN.nebimusa=()=>{U3.sec('nebimusa');U3.nebG=0;return U3.sahne({city:'kudus',yon:0,start:[2,8.4],at:{gemi:[2,8.4]},ents:[
  {x:0,z:.2,r:2.2,label:'Kapıya yaklaş',neb:1,act:async()=>{await talk('pusula','Burası <b>Hz. Musa’nın</b> makamı. Kabrinin burada olduğuna inananlar var. Kesin yerini <b>Allah bilir</b>.','Hz. Musa, zalim <b>Firavun’a</b> karşı hep doğruyu söyledi.');U3.nebG=1;hud()}},
  {x:DURAKN[0],z:DURAKN[1],r:2.2,label:'Otobüse bin',oto:1,act:otobusSor(['Kudüs’e dön',()=>otobusle('kudus')],['El Halil’e git',()=>otobusle('elhalil')])}]})};
U3.yer.nebimusa.yolda=()=>U3.nebG?'Kudüs’e dönmek için otobüse bin':'Işıklı kapıya yürü';
{const s=U3.sec;U3.sec=function(id){s.call(this,id);if(this.elKase)this.elKase.visible=false}}
{const b=Menu.book;Menu.book=function(...a){b.apply(this,a);const p=UI.top(),h=p&&[...p.el.querySelectorAll('h3')].find(q=>q.textContent==='Tokyo, Bağdat ve Kudüs');if(!h)return;h.nextElementSibling.insertAdjacentHTML('beforeend',HALSIRA.map(id=>`<div class="sl ${S.q[id]?'has':''}"><span>${S.q[id]?QUESTS[id].i:'·'}</span><em>${QUESTS[id].t}</em></div>`).join(''))}}
