'use strict';
/* Kaşgar (Doğu Türkistan): Îdgâh Camii, meydan, eski şehir sokağı; sonra kısa film ve beş fener.
   Aygül hayalîdir, anlatılan gerçektir. Film sakindir: şiddet gösterilmez. U3.kd: 0 hatıra (gündüz), 1 film sonrası (akşam). */
const KASSIRA=['kas-ipek','kas-sozluk','kas-fener'],DURAKKS=[10.5,-8.9];
Object.assign(VEREN,{'kas-ipek':'k_ipek','kas-sozluk':'k_kitap','kas-fener':'k_ayg'});
CITYQ.kasgar=KASSIRA;CITYN.kasgar='KAŞGAR';
if(U3.q.get('eski')!=='1')PORTS.kasgar={n:'Kaşgar',u:'Doğu Türkistan',p:[75.99,39.47],ok:1,hava:1,y:'Yüksek dağlarla büyük çölün arasında. Uçakla gideriz.'};
VAR.kasgar='Burası Doğu Türkistan’daki <b>Kaşgar</b>. Onu, şimdi İstanbul’da yaşayan <b>Aygül’ün</b> hatıralarında gezeceğiz.';
Object.assign(QUESTS,{
 'kas-ipek':{t:'Atlas ipeği',i:'🧵',learn:['b:atlas'],fact:'Uygur ustalar atlas ipeğini dokumadan önce ipleri bağlayıp boyar. Bağlanan yer boya almaz.'},
 'kas-sozluk':{t:'Bin yıllık sözlük',i:'📖',learn:['b:divan'],fact:'Kaşgarlı Mahmud, Türkçenin bilinen ilk büyük sözlüğünü 950 yıl kadar önce yazdı.'},
 'kas-fener':{t:'Aygül’ün fenerleri',i:'🏮',iy:()=>'🤍 Doğu Türkistan’ı unutmayacağız',learn:['b:uygur'],fact:'Doğu Türkistan’ın Müslüman halkı Uygurların dili, Türkçenin kardeşidir.'}});
Object.assign(FACTS,{
 'b:atlas':{q:'İpek ipler boyanırken bağlanan yer ne olur?',a:'Boya almaz',w:['Kopar','Uzar'],h:'Atlas ipeğinin deseni böyle çıkar.'},
 'b:divan':{q:'Kaşgarlı Mahmud ne yazdı?',a:'Büyük bir Türkçe sözlük',w:['Bir masal','Bir yemek kitabı'],h:'Adı Dîvânu Lugâti’t-Türk.'},
 'b:uygur':{q:'Uygurca “yultuz” ne demektir?',a:'Yıldız',w:['Balık','Kapı'],h:'Uygurca ile Türkçe kardeş dillerdir.'}});
Object.assign(CAST,{
 k_ayg:{name:'Aygül',kid:1,skin:'#e8bd92',hair:'#241812',hs:'long',top:'#c43f6b',pants:'#7a2f5c',skirt:1},
 k_aygU:{name:'Aygül',kid:1,skin:'#e8bd92',hair:'#241812',hs:'long',top:'#c43f6b',pants:'#7a2f5c',skirt:1,uz:1},
 k_baba:{name:'Aygül’ün babası',skin:'#d3a075',hair:'#2b1c14',hs:'cap',cap:'#1f5f4a',takke:1,top:'#f1ead8',vest:'#3a4d63',pants:'#4c4a44',mous:1},
 k_ipek:{name:'İpek Ustası Zöhre',skin:'#dcab7e',hair:'#7a4fb0',hs:'scarf',top:'#e0a33a',pants:'#e0a33a',skirt:1,apron:'#8a3f4a'},
 k_kitap:{name:'Kitapçı Tursun',skin:'#c68f62',hair:'#e9e4d8',hs:'cap',cap:'#2f3f5f',takke:1,top:'#5f7f8a',vest:'#6b4a2c',pants:'#4c4a44',mous:1,glasses:1},
 k_firin:{name:'Fırıncı Haşim',skin:'#c68f62',hair:'#2b1c14',hs:'cap',cap:'#f4efe2',takke:1,top:'#d8cdb4',apron:'#f4f1ea',pants:'#5b5246',mous:1},
 k_at:{name:'Seyis Ömer',skin:'#b98256',hair:'#2b1c14',hs:'cap',cap:'#5b2f3f',takke:1,top:'#7f8f5a',pants:'#5b4a36'},
 k_dil:{name:'Dilşat',kid:1,skin:'#dcab7e',hair:'#2b1c14',hs:'cap',cap:'#1f5f4a',takke:1,top:'#3f8fd0',pants:'#4c4a44'}});
const SARIT='#dcb565',SARI2='#c79a4c',KERP='#d9b98c';
/* kerpiç ev: ön yüz +z; düz dam, oymalı kapı, ahşap balkon */
function kerpic(y,x,z,w,h,d,ry=0,i=0){const r=['#dfc094','#d3b083','#e6cca3','#cfa97a'][i%4],A='#7a4e2c',B='#9a6a3e';y.it(x,0,z,ry);y.kutu(w,h,d,r,0,0,-d/2,{g:.2});y.kutu(w+.16,.28,d+.16,'#c9a273',0,h,-d/2);for(let k=0;k<w/.8-1;k++)y.sil(.07,.07,.5,A,-w/2+.7+k*.8,h-.6,.1,{k:6,r:[Math.PI/2,0,0]});
  const kx=(i%3-1)*w*.24;y.kutu(1.5,2.4,.12,A,kx,0,.03);y.kutu(1.16,2.1,.16,['#3f7f86','#8a5a34','#2f6f9f'][i%3],kx,0,.05);for(const q of [-.29,.29])for(const u of [.2,.95])y.kutu(.42,.62,.2,B,kx+q,u,.05);
  const pn=(X,Y)=>{y.ekle(kemerIci(.86,.95,1.35),A,X,Y,.03);y.ekle(kemerIci(.66,.85,1.2),CAM,X,Y+.06,.05);y.kutu(.05,1.1,.05,B,X,Y+.05,.06);y.kutu(.62,.05,.05,B,X,Y+.6,.06)};for(const q of [-.34,0,.34]){const X=q*w;if(Math.abs(X-kx)>1.3)pn(X,1)}
  if(h>4.6){const bal=i%2;for(const q of [-.3,0,.3])pn(q*w,3.2);if(bal){y.kutu(w*.86,.14,1.1,B,0,2.86,.55);y.kutu(w*.9,.14,1.2,A,0,4.86,.6);for(let k=0;k<5;k++)y.sil(.05,.06,1.9,A,(k/4-.5)*w*.82,3,1.02,{k:7});y.kutu(w*.84,.08,.08,A,0,3.65,1.02);for(let k=0;k<w*2.6;k++)y.kutu(.05,.62,.05,B,-w*.41+k*.32,3,1.02)}}
  y.cik()}
/* sivri nişin ortasında yuvarlak kapı boşluğu (3.4 en, 3.1 düz boy) */
function kapiNis(a,b,t){const s=new T3.Shape();s.moveTo(-a/2,0);s.lineTo(-a/2,b);s.bezierCurveTo(-a/2,b+(t-b)*.6,-a*.24,t-(t-b)*.16,0,t);s.bezierCurveTo(a*.24,t-(t-b)*.16,a/2,b+(t-b)*.6,a/2,b);s.lineTo(a/2,0);s.lineTo(1.7,0);s.lineTo(1.7,3.1);for(let i=1;i<=12;i++){const q=i*Math.PI/12;s.lineTo(Math.cos(q)*1.7,3.1+Math.sin(q)*1.7)}s.lineTo(-1.7,0);s.closePath();return new T3.ShapeGeometry(s,9)}
function kavak(y,x,z,s=1){const R=seeded(17+Math.round(s*40)),Y=['#5c8a38','#6f9a3f','#86ad4c','#9dbf5e'];y.it(x,0,z,x,s);y.sil(.06,.17,3,'#d5ccb8',0,0,0,{k:7});[.46,.68,.76,.7,.58,.42,.24].forEach((r,i)=>{const h=1.45+i*.64;y.top(r,Y[Math.min(3,i>>1)],(R()-.5)*.14,h,(R()-.5)*.14,{k:8,k2:6,g:.34,s:[1,1.3,1]});if(i<6)for(let n=0;n<3;n++){const a=n*2.1+i*1.3;y.top(r*.5,Y[Math.min(3,(i>>1)+(n%2))],Math.cos(a)*r*.72,h+R()*.3,Math.sin(a)*r*.72,{k:7,k2:5,g:.3,s:[1,1.5,1]})}});y.cik()}
/* uzaktaki kavak: az üçgen */
function kavakU(u,x,z,q){u.sil(.12*q,.2*q,1.6*q,'#a89c84',x,0,z,{k:5});u.sil(.7*q,.46*q,3*q,'#6f9a3f',x,1.2*q,z,{k:7,g:.25});u.sil(.05,.7*q,3.4*q,'#7fa845',x,4.2*q,z,{k:7,g:.2})}
function at3(y,r='#8a4f2c',k='#2b1c14'){y.kap(.42,1.15,r,0,1.45,0,{r:[Math.PI/2,0,0]});y.kap(.23,.75,r,0,2.05,.95,{r:[.55,0,0]});y.kap(.17,.42,r,0,2.5,1.38,{r:[1.25,0,0]});y.top(.12,k,0,2.38,1.7,{k:8,k2:6});for(const a of [-.1,.1])y.ekle(new T3.ConeGeometry(.06,.2,6),r,a,2.78,1.18);for(let i=0;i<7;i++)y.top(.12,k,0,2.75-i*.14,1.08-i*.12,{k:7,k2:5});for(const a of [-.22,.22])for(const b of [-.6,.6]){y.sil(.12,.075,1.15,r,a,.12,b,{k:7});y.sil(.09,.11,.14,k,a,0,b,{k:7})}y.kap(.09,.7,k,0,1.2,-1.02,{r:[-.2,0,0]});y.kutu(.9,.08,.8,'#c4433a',0,1.83,-.05);y.kutu(.5,.14,.6,'#6b4a2c',0,1.9,-.05)}
function dutar3(y){y.top(.17,'#a5662f',0,0,0,{k:12,k2:9,s:[1,1.35,.7]});y.kutu(.055,1,.05,'#5b3220',0,.16,.03);y.kutu(.09,.14,.07,'#5b3220',0,1.14,.02);y.kutu(.02,1.1,.01,'#f6efdc',0,0,.13)}
/* dutar: iki telli saz; ses burada üretilir, ezgi bize aittir */
const dutarCal=(v=.05)=>{const f=q=>196*Math.pow(2,q/12),M=[[0,0],[0,.3],[3,.6],[5,.75],[7,.9],[7,1.2],[5,1.5],[3,1.65],[5,1.8],[0,2.1],[0,2.4],[7,2.7],[10,3],[8,3.15],[7,3.3],[5,3.6],[3,3.9],[2,4.05],[0,4.2]];for(const [q,t] of M){Snd.tone(f(q),t,.55,v,'triangle');Snd.tone(f(q)*2,t,.22,v*.35,'sine');Snd.tone(98,t,.4,v*.45,'triangle')}};

/* ipek tezgâhı: altı ip demeti, camiye değil kuzeye bakar */
const IPX=-4,IPZ=-9,IPA=.86,IPRENK=['#d8343f','#2f62b8'],IPDES=[0,-1,1,1,-1,0];
/* sözlük: [eski kelime, bugünkü, x, z, bulunca] */
const SOZ3=[['ETMEK','Ekmek',-8.6,11.9,'<b>Etmek</b>, bugün <b>ekmek</b> dediğimiz şey!'],['SUV','Su',3,3.1,'<b>Suv</b>, bizim <b>su</b>!'],['KAPUĞ','Kapı',-12.6,0,'<b>Kapuğ</b>, bugünkü <b>kapı</b>!'],['AT','At',28,.4,'<b>At</b> bin yıldır at! Hiç <b>değişmemiş</b>.'],['KUŞ','Kuş',-10.4,-4.6,'<b>Kuş</b> da hiç değişmemiş!']];
/* fenerler: [x, z, Uygurca, Türkçe, yanlış seçenek] */
const FEN3=[[14,1.9,'ana','Anne','Ağaç'],[8.6,7.4,'nan','Ekmek','Deniz'],[-4.4,5.4,'yultuz','Yıldız','Balık'],[-11.4,8.4,'kitab','Kitap','Ayakkabı'],[1.2,-6.4,'dost','Arkadaş','Kuş']];

const kasBitti=()=>KASSIRA.every(k=>S.q[k])&&!dunyaBitti();
U3.yer.kasgar={sinir:[-38,-16,76,38],alan:[[-14.6,14.9,-10.8,17.3],[-19,-14,-1.7,1.7],[-32.6,-18,-8.4,8.4],[14.4,33.6,-2.2,2.4]],sira:()=>U3.kd?'kas-fener':kasBitti()?null:enAz(KASSIRA),get yolda(){return kasBitti()?'Arakan’a gitmek için durağa git':'Kaşgar’ı gez'},sis:'#f2dfbe',hava:{gok:['#fde5bd','#a5d8ec','#3a93d6'],yarim:['#eaf3ff','#d9b58c',1.6],gunes:['#fff0cc',2.4],bulut:1,bulutR:'#b3b2b8'},
kur(sc){const y=new Yigin(),u=new Yigin(),R=seeded(83);U3.kd=0;
  this.zemin(-300,300,-300,300,detay(new T3.MeshLambertMaterial({color:'#cdb37e'})),-.1);this.zemin(-15,16,-13,20,parlakYer('#b59a72',['#dcc49a','#d2b98c','#e4cfa8'],[7,7],3),0);this.zemin(-34,-17,-10,10,parlakYer('#b59a72',['#e2cfa6','#d9c497','#eadab6'],[4,5],8),.002);this.zemin(-18,-14,-2,2,parlakYer('#a98e66',['#d2b98c','#dcc49a'],[1,1],8),.006);this.zemin(15,38,-3.6,3.8,parlakYer('#a88c66',['#cfb386','#c5a87a','#d9c096'],[6,2],4),.002);
  // Îdgâh Camii: sarı tuğla cephe, büyük kapı, iki minare (doğuya bakar)
  const KP=(x,z,g2,b,t,ic='#c79a4c')=>{y.it(x,0,z,Math.PI/2);y.ekle(kemerIci(g2,b,t),ic,0,.5,0);y.cik()};
  for(const k of [-1,1]){y.kutu(2.6,6.4,10,SARIT,-16.2,0,k*9.6,{g:.12});y.kutu(2.8,.4,10.1,'#f2e6c6',-16.2,6.4,k*9.6);for(let i=0;i<3;i++){KP(-14.88,k*(6.6+i*2.9),2.1,2.9,4.6,'#f4ead0');KP(-14.86,k*(6.6+i*2.9),1.7,2.7,4.2,'#c79a4c');KP(-14.84,k*(6.6+i*2.9),1,1.4,2.3,'#6f8f8a')}this.duvar.push([-17.6,-14.8,k>0?4:-14.8,k>0?14.8:-4,9])}
  y.it(-16.2,0,0,Math.PI/2);y.ekle(kemerGeo(8.6,11.4,3.4,3.1,3.4),SARIT,0,0,0,{g:.1});y.kutu(8.9,.5,3.7,'#f2e6c6',0,11.4,0);for(let i=0;i<9;i++)y.kutu(.62,.7,3.4,i%2?SARI2:SARIT,-3.9+i*.98,11.9,0);
  y.ekle(kapiNis(6.4,5.6,9.6),'#f4ead0',0,.02,1.72);y.ekle(kapiNis(5.9,5.4,9.1),'#2a9aa8',0,.02,1.74);y.ekle(kapiNis(5.3,5.1,8.4),'#f0dfb6',0,.02,1.76);for(let j=0;j<4;j++)for(let i=0;i<7-j*2;i++){const X=(i-(6-j*2)/2)*.72;y.kutu(.34,.34,.05,['#c4702f','#2f6f8a','#c4702f','#2f6f8a'][j],X,5.2+j*.72,1.78,{r:[0,0,Math.PI/4]})}
  y.ekle(kemerGeo(4.3,5.5,3.4,3.1,.3),'#e6c98a',0,0,1.86);y.cik();
  {const q=new Yigin();for(const k of [-1,1]){q.kutu(1.66,3.3,.14,'#7a4a2a',k*.84,0,0);for(let j=0;j<3;j++)for(const m of [-.4,.4])q.kutu(.56,.8,.2,'#9a6a3e',k*.84+m,.3+j*1,0)}q.ekle(kemerIci(3.3,.1,1.6),'#7a4a2a',0,3.2,.02);q.top(.12,P.saf,-.2,1.6,.14,{k:9,k2:7});q.top(.12,P.saf,.2,1.6,.14,{k:9,k2:7});this.kapi=q.ag(3);this.kapi.position.set(-14.7,0,0);this.kapi.rotation.y=Math.PI/2;sc.add(this.kapi)}
  const hilal=(x,h,z,s=1)=>{y.sil(.05*s,.07*s,1*s,ALTIN,x,h,z,{k:7});y.top(.14*s,ALTIN,x,h+.4*s,z,{k:9,k2:7});y.hal(.3*s,.07*s,ALTIN,x,h+1.3*s,z,{k:18,a:Math.PI*1.45,r:[0,Math.PI/2,2.435]})};
  for(const k of [-1,1]){const z=k*14.6;y.sil(1.25,1.55,13.4,SARIT,-16.2,0,z,{k:18,g:.1});for(let j=0;j<6;j++){y.sil(1.62-j*.05,1.64-j*.05,.22,'#f2e6c6',-16.2,1.6+j*2.1,z,{k:18});for(let i=0;i<10;i++){const a=i*TAU/10+(j%2)*.31,r=1.5-j*.048;y.kutu(.32,.32,.12,j%2?'#2a9aa8':SARI2,-16.2+Math.sin(a)*r,2.5+j*2.1,z+Math.cos(a)*r,{r:[0,a,Math.PI/4]})}}y.sil(1.6,1.3,.5,'#f2e6c6',-16.2,13.4,z,{k:18});for(let i=0;i<8;i++){const a=i*TAU/8;y.sil(.09,.09,1.5,SARIT,-16.2+Math.sin(a)*1.2,13.9,z+Math.cos(a)*1.2,{k:7})}y.sil(1.4,1.4,.25,'#f2e6c6',-16.2,15.4,z,{k:18});y.top(1.25,'#2a9aa8',-16.2,15.6,z,{k:18,k2:9,t1:Math.PI/2,s:[1,1.15,1]});hilal(-16.2,17,z);this.engel.push({x:-16.2,z,r:1.7})}hilal(-16.2,12.5,0,1.5);
  this.cit=(x,z)=>!!U3.kd&&x<-13.6;
  // avlu ve namaz salonunun yeşil direkli önü
  for(const k of [-1,1]){y.kutu(17,3.6,.8,'#e6cf9c',-25.6,0,k*9.7,{g:.12});y.kutu(17,.25,1,'#f2e6c6',-25.6,3.6,k*9.7);this.duvar.push([-34,-17,k*9.7-.6,k*9.7+.6,5])}
  y.kutu(.6,5.2,19,'#f4ead0',-37.6,0,0,{g:.1});y.kutu(5.4,.3,19.6,'#f6f1e2',-35,4.9,0);y.kutu(5.8,.36,20,'#3f8a62',-35,5.2,0);y.kutu(5.6,.25,19.4,'#d8c294',-35,0,0);for(let i=0;i<8;i++){const z=-8.4+i*2.4;for(const x of [-32.7,-35.6]){y.sil(.15,.19,4.2,'#3f8a62',x,.3,z,{k:9});y.sil(.4,.16,.42,'#4f9f72',x,4.45,z,{k:8});y.sil(.26,.3,.3,'#c9b48a',x,.2,z,{k:9})}if(i<7)KP(-37.28,z+1.2,1.3,2,3,i===3?'#2a9aa8':'#d9c497')}for(let i=0;i<5;i++)for(let j=0;j<9;j++)y.kutu(.36,.03,.36,['#c4702f','#2f6f8a','#3f8a62'][(i+j)%3],-33.3-i*1,4.86,-8.4+j*2.1,{r:[0,Math.PI/4,0]});this.engel.push({k:[-38,-32.7,-10,10]});this.duvar.push([-38,-32.4,-10,10,6]);
  const AG=[[-22,-5.6],[-22,5.6],[-28,-5.6],[-28,5.6],[-10.6,12.6],[13.2,10.4]];AG.forEach(([x,z],i)=>{const q=new Yigin();kavak(q,0,0,1.35+(i%3)*.12);q.sil(.75,.8,.14,'#c9a273',0,-.04,0,{k:12});const m=q.ag(3,detay(new T3.MeshLambertMaterial({vertexColors:true}),{sallan:1}));m.position.set(x,0,z);sc.add(m);this.agac.push({m,x,z,s:1});this.engel.push({x,z,r:.6})});
  // meydandaki havuz
  y.sil(1.9,2,.55,'#e2cfa6',3,0,0,{k:8});y.sil(1.62,1.62,.05,'#5fb0c8',3,.53,0,{k:8});y.sil(.16,.24,1.1,'#e9dcbc',3,.4,0,{k:9});y.sil(.7,.3,.2,'#e2cfa6',3,1.4,0,{k:10});this.engel.push({x:3,z:0,r:2.05});this.su=[0,1,2,3,4,5].map(i=>{const m=new T3.Mesh(new T3.SphereGeometry(.07,7,5),new T3.MeshBasicMaterial({color:'#c4ecf6'}));m.i=i;sc.add(m);return m});
  // kuş evi
  y.sil(.12,.16,2.5,'#7a4e2c',-12,0,-7,{k:8});y.kutu(1.5,1,1,'#b98a58',-12,2.4,-7);y.ekle(new T3.ConeGeometry(1.2,.8,4),'#8a4a34',-12,3.8,-7,{r:[0,Math.PI/4,0]});for(const q of [-.4,.1,.5])y.sil(.14,.14,.06,'#3a2618',-12+q,2.75,-6.48,{k:12,r:[Math.PI/2,0,0]});this.engel.push({x:-12,z:-7,r:.6});this.kus=[[-12.4,3.42,-6.4],[-11.5,2.42,-6.3],[-11.2,.1,-5.6],[-12.8,.1,-5.4],[-10.4,.1,-6.4]].map(([a,b,c2],i)=>{const q=new Yigin(),r=i%2?'#f4f1ea':'#9aa7b2';q.top(.15,r,0,.17,0,{k:9,k2:7,s:[.85,.9,1.5]});q.top(.09,r,0,.35,.15,{k:8,k2:6});q.ekle(new T3.ConeGeometry(.03,.1,5),'#e0a33a',0,.34,.27,{r:[Math.PI/2,0,0]});q.kutu(.12,.03,.24,'#6b7780',0,.18,-.26);const m=q.ag(1);m.position.set(a,b,c2);m.b=b;m.rotation.y=i*1.7;sc.add(m);return m});
  // tandır (tunur) ve nan tezgâhı
  y.sil(1,1.35,1.05,'#c98f62',-11.4,0,15.6,{k:16,g:.2});y.hal(.72,.16,'#a86f47',-11.4,1.05,15.6,{r:[Math.PI/2,0,0],k:20});y.sil(.62,.62,.04,'#ff9a3c',-11.4,.98,15.6,{k:16});this.engel.push({x:-11.4,z:15.6,r:1.4});y.kutu(3.6,.85,1.3,'#8a5a34',-7.4,0,14.2,{g:.15});for(let i=0;i<9;i++){const X=-8.7+(i%5)*.65,Z=13.9+(i>4?.5:0),Y=.86+(i%3)*.09;y.sil(.29,.31,.09,'#d9a45a',X,Y,Z,{k:14});y.hal(.24,.05,'#c4853f',X,Y+.09,Z,{r:[Math.PI/2,0,0],k:16});y.sil(.12,.12,.02,'#f0d29a',X,Y+.09,Z,{k:10})}for(const q of [-1.7,1.7])y.kutu(.1,2.7,.1,'#6b4a2c',-7.4+q,0,14.8);for(let i=0;i<8;i++)y.kutu(.48,.07,2,i%2?'#fff4dc':'#c4433a',-9.1+i*.48,2.6,14.3,{r:[-.16,0,0]});this.engel.push({k:[-9.3,-5.5,13.5,15]});
  // kitap tezgâhı
  y.kutu(3.8,.9,1.2,'#7a4e2c',4.4,0,14.8,{g:.15});for(const q of [-1.8,1.8])y.kutu(.1,2.8,.1,'#5b3a22',4.4+q,0,15.3);for(let i=0;i<8;i++)y.kutu(.5,.07,2,i%2?'#fff4dc':'#2f6f8a',2.65+i*.5,2.7,14.9,{r:[-.16,0,0]});for(let i=0;i<13;i++)y.kutu(.17,.5+(i%3)*.09,.4,['#8f2f2c','#2f6b57','#23507a','#c9a24a','#7a4fb0'][i%5],2.9+i*.21,.9,15.1);y.kutu(1.1,.07,.75,'#fff8e4',4.9,.92,14.5,{r:[.12,0,0]});y.kutu(.04,.09,.75,'#8f2f2c',4.9,.94,14.5,{r:[.12,0,0]});this.engel.push({k:[2.4,6.4,14.1,15.6]});
  // ipek tezgâhı: çerçeve, tekne, altı demet, bitince açılan kumaş
  for(const k of [-1,1])y.kutu(.2,4.1,.2,'#7a4e2c',IPX+k*3.3,0,IPZ);y.kutu(7,.22,.28,'#8a5a34',IPX,3.95,IPZ);y.kutu(6.2,.62,1.2,'#8a5a34',IPX,0,IPZ,{g:.2});this.boya=new T3.Mesh(new T3.BoxGeometry(5.8,.05,.9),new T3.MeshBasicMaterial({color:IPRENK[0]}));this.boya.position.set(IPX,.63,IPZ);sc.add(this.boya);this.engel.push({k:[IPX-3.6,IPX+3.6,IPZ-.9,IPZ+.8]});
  this.ip=IPDES.map((d,i)=>{const o=new T3.Group(),q=new Yigin();for(let j=0;j<7;j++)q.sil(.05,.05,1.75,'#ffffff',(j-3)*.085,-1.75,(j%2)*.06,{k:6});const m=q.ag(1,new T3.MeshLambertMaterial({vertexColors:true}));o.add(m);o.m=m;const b=new Yigin();for(let j=0;j<4;j++)b.hal(.33,.07,'#5b3a22',0,-.35-j*.38,.03,{r:[Math.PI/2,0,0],k:14,s:[1,.45,1]});o.b=b.ag(1);o.add(o.b);o.position.set(IPX+(i-2.5)*IPA,3.2,IPZ);sc.add(o);const s=new Yigin();s.kutu(.7,.46,.08,'#7a4e2c',0,-.23,0);s.kutu(.58,.36,.1,d<0?'#fbf6ea':IPRENK[d],0,-.18,.02);const l=s.ag(1);l.position.set(o.position.x,.54,IPZ+.64);sc.add(l);return o});
  {const q=new Yigin();q.ekle(new T3.ConeGeometry(.2,.34,4),'#ffcf4a',0,0,0);this.ipI=q.ag(0);sc.add(this.ipI);const w2=512,m=new T3.Mesh(new T3.PlaneGeometry(5.6,2.5),new T3.MeshLambertMaterial({side:T3.DoubleSide,map:doku(1024,w2,(c,w,h)=>{c.fillStyle='#fbf6ea';c.fillRect(0,0,w,h);const Q2=seeded(5),RK=['#d8343f','#fbf6ea','#2f62b8','#2f62b8','#fbf6ea','#d8343f'],b=w/12;for(let i=0;i<12;i++){c.fillStyle=RK[i%6];c.fillRect(i*b,0,b,h);for(let j=0;j<4;j++){const X=i*b+b/2,Y=j*h/4+(i%2?h/8:0)+h/8,r2=RK[(i+3)%6]===RK[i%6]?'#f2c23b':RK[(i+3)%6];for(let k=0;k<26;k++){const f=k/25*2-1,e=(1-Math.abs(f))*h*.1+Q2()*12;c.fillStyle=r2;c.fillRect(X+f*b*.42-2,Y-e,4,e*2);c.fillStyle='#f2c23b';if(Math.abs(f)<.4)c.fillRect(X+f*b*.42-2,Y-e*.42,4,e*.84)}}}})}));m.position.set(IPX,2.1,IPZ+.35);sc.add(m);this.kumas=m}
  for(const [x,r] of [[-9,'#d8343f'],[-8.2,'#2f62b8'],[.6,'#f2c23b']]){y.sil(.36,.3,.5,'#a8763f',x,0,-9.4,{k:12});y.sil(.31,.31,.02,r,x,.49,-9.4,{k:12});this.engel.push({x,z:-9.4,r:.4})}
  // sokak ve meydan çevresi
  for(let i=0;i<4;i++)kerpic(y,-11.4+i*5.6,-12.2,5.4,4.4+(i*7%3)*.8,5,0,i);for(let i=0;i<4;i++)if(i!==3)kerpic(y,18.2+i*5.6,-3.5,5.4,5+(i%2)*.7,5,0,i+1);kerpic(y,35,-3.5,5,5.4,5,0,2);for(let i=0;i<4;i++)kerpic(y,18.2+i*5.6,3.8,5.4,5.1+(i*5%3)*.5,5,Math.PI,i+2);for(let i=0;i<6;i++)kerpic(y,-12+i*5.4,18.6,5.2,4.6+(i*4%3)*.6,5,Math.PI,i);kerpic(y,16,-8,5,5.4,5,-Math.PI/2,1);kerpic(y,16,8.6,5,5.2,5,-Math.PI/2,3);kerpic(y,16,14.4,5.4,5.8,5,-Math.PI/2,4);kerpic(y,34.8,0,6.4,5.2,5,-Math.PI/2,5);this.duvar.push([-14.8,15.6,-18,-11.1,6],[15.2,40,-9,-2.4,6],[15.2,40,2.7,9,6],[-15,16,17.5,24,6],[15.1,21,-11,-2.4,6],[15.1,21,2.7,17.4,6],[34.6,40,-4,4,6]);
  y.kutu(3.4,2.2,7.4,KERP,27,3.7,.1,{g:.1});y.kutu(3.6,.2,7.5,'#8a5a34',27,3.5,.1);y.kutu(3.7,.24,7.6,'#c9a273',27,5.9,.1);for(const x of [25.27,28.73]){y.it(x,0,.1,x<27?-Math.PI/2:Math.PI/2);for(const q of [-1.4,1.4]){y.ekle(kemerIci(1,.9,1.4),'#7a4e2c',q,4.1,.02);y.ekle(kemerIci(.76,.8,1.2),CAM,q,4.18,.04)}y.cik()}
  for(const [x,z] of [[1.4,-9.4],[7,16.2],[16,-2.2],[24.6,2.4]]){saksi(y,x,z);this.engel.push({x,z,r:.5})}bank(y,-1.4,7.8,0);this.engel.push({k:[-2.4,-.4,7.4,8.2]});
  // Aygül'ün evi: divan, dutar, gök bayrak
  y.kutu(3.2,.5,1.1,'#8a5a34',21.4,0,-2.9);y.kutu(3.1,.1,1.04,'#b8343f',21.4,.5,-2.9);for(let i=0;i<5;i++)y.kutu(.34,.02,.34,i%2?'#f2c23b':'#2f62b8',20.2+i*.6,.6,-2.9,{r:[0,Math.PI/4,0]});this.engel.push({k:[19.7,23.1,-3.5,-2.3]});
  {const m=new T3.Mesh(new T3.PlaneGeometry(1.5,1),new T3.MeshLambertMaterial({map:doku(384,256,(c,w,h)=>{c.fillStyle='#3f9be0';c.fillRect(0,0,w,h);el(c,.5*h,.5*h,.25*h,.25*h,'#fff');el(c,.5625*h,.5*h,.2*h,.2*h,'#3f9be0');star(c,.8208*h,.5*h,.125*h,5,.382,Math.PI,'#fff')})}));m.position.set(17.6,2.5,-3.36);sc.add(m)}
  {const q=new Yigin();dutar3(q);this.dut=q.ag(1);sc.add(this.dut)}
  // at
  {const q=new Yigin();at3(q);this.at=q.ag(1);this.at.position.set(31.2,0,1.3);this.at.rotation.y=-1.9;sc.add(this.at);this.engel.push({x:31.2,z:1.3,r:1.25});y.sil(.09,.11,1.3,'#6b4a2c',29.9,0,2.6,{k:7});y.kutu(1.3,.5,.5,'#8a5a34',32.2,0,-1.9);y.top(.5,'#e0c25a',32.2,.42,-1.9,{k:9,k2:6,s:[1.1,.4,.45]});this.engel.push({k:[31.5,32.9,-2.2,-1.6]})}
  // fenerler
  this.fen=FEN3.map(([x,z])=>{y.sil(.07,.1,2.5,'#5b3a22',x,0,z,{k:8});y.kutu(.62,.09,.62,'#5b3a22',x,2.5,z);y.ekle(new T3.ConeGeometry(.46,.34,6),'#2f6f8a',x,3.42,z);this.engel.push({x,z,r:.35});const m=new T3.Mesh(new T3.CylinderGeometry(.24,.2,.62,8),new T3.MeshBasicMaterial({color:'#6b5f50'}));m.position.set(x,2.9,z);sc.add(m);const s=new T3.Sprite(new T3.SpriteMaterial({map:isikDoku(),color:'#ffcf7a',transparent:true,depthWrite:false,blending:T3.AdditiveBlending}));s.position.set(x,2.9,z);s.scale.setScalar(4.4);sc.add(s);const y2=new T3.Mesh(new T3.CircleGeometry(3,24),new T3.MeshBasicMaterial({map:isikDoku(),color:'#ffb75a',transparent:true,opacity:.6,depthWrite:false,blending:T3.AdditiveBlending}));y2.rotation.x=-Math.PI/2;y2.position.set(x,.04,z);sc.add(y2);return{m,s,y2}});
  // sözlük ışıkları
  this.sozH=SOZ3.map(q=>{const m=new T3.Mesh(new T3.TorusGeometry(.95,.09,8,34),new T3.MeshBasicMaterial({color:'#ffcf4a'}));m.rotation.x=-Math.PI/2;m.position.set(q[2],.08,q[3]);m.visible=false;sc.add(m);return m});
  otobus3(sc,DURAKKS[0],-11.9,0,'HAVAALANI');this.engel.push({k:[6.4,14.6,-13.4,-10.3]});this.duvar.push([6.6,14.4,-13.2,-10.4,4]);
  // uzakta, çölde: duvar ve kuleler (yalnız filmde görünür)
  {const q=new Yigin(),X=150,Z=60;q.kutu(74,6,1,'#9a978f',X,0,Z);q.kutu(1,6,40,'#8f8c84',X-37,0,Z-20);for(let i=0;i<4;i++){const x=X-36+i*24;q.kutu(2.4,9,2.4,'#8a877f',x,0,Z+.6);q.kutu(3.4,2,3.4,'#6f6d67',x,9,Z+.6);q.kutu(3.5,.8,3.5,'#3f4a50',x,9.7,Z+.6);q.kutu(4,.3,4,'#5b5954',x,11,Z+.6)}for(let i=0;i<5;i++){q.kutu(10,8,8,'#b3afa5',X-28+i*14,0,Z-16);for(let j=0;j<4;j++)q.kutu(.8,.6,.1,'#4a5258',X-31.6+i*14+j*2.4,6.4,Z-11.95)}for(let i=0;i<3;i++)q.sil(.03,.03,74,'#6f6d67',X,6.3+i*.35-37,Z,{k:4,r:[0,0,Math.PI/2]});this.kamp=q.ag(0);this.kamp.visible=false;sc.add(this.kamp)}
  // çevre: eski şehir, kavaklar, kum tepeleri; batıda Pamir, kuzeyde Tanrı Dağları, güneyde Kunlun
  for(let i=0;i<150;i++){const a=R()*TAU,r=34+R()*62,x=4+Math.cos(a)*r*1.2,z=Math.sin(a)*r;if(x>-44&&x<44&&z>-20&&z<27)continue;const w=5+R()*3,h=3+R()*3;u.kutu(w,h,w,['#dfc094','#d3b083','#e6cca3','#cfa97a'][i%4],x,0,z,{g:.16});u.kutu(w+.2,.25,w+.2,'#c4a071',x,h,z);for(let k=-1;k<2;k++)u.kutu(.7,.9,w+.1,CAM,x+k*w*.28,h*.45,z).kutu(w+.1,.9,.7,CAM,x,h*.45,z+k*w*.28);u.kutu(1,1.9,w+.14,['#7a4e2c','#3f7f86','#2f6f9f'][i%3],x+w*.14,0,z)}
  for(let i=0;i<96;i++){const x=-96+R()*180,z=(R()>.5?1:-1)*(28+R()*42);kavakU(u,x,z,1.25+R()*.7)}for(let i=0;i<14;i++)kavakU(u,-43-R()*12,-17+i*2.5,1.3+R()*.6);
  /* doğu Taklamakan Çölü: dağ yok, kumullar var */for(let i=0;i<26;i++)u.top(6+R()*9,i%2?'#dcbf88':'#d3b47c',120+R()*130,-1.5,-120+R()*240,{k:14,k2:8,s:[1.6,.3+R()*.15,1]});
  const dgu=(a,e)=>Math.pow(clamp((.74-Math.cos(a))/1.2,0,1),e);sc.add(dagHalka({r0:104,r1:176,n:150,h:a=>17*dgu(a,.7),renk:['#c9ab7c','#b1946c','#a39a72'],to:71,yumusak:1}),dagHalka({r0:150,r1:240,n:180,h:a=>74*dgu(a,.8)*(.78+.22*Math.cos(a*5+1)),renk:['#a98d74','#8a7d74','#6f7682'],to:72,kar:41}));
  /* kapı önlerinde gül ve sardunya */for(const [x,z,q,h,n] of [[-8.7,-12.05,0,3.6,3],[2.6,-12.05,0,3.8,4],[-9.4,18.45,Math.PI,3.6,5],[6.9,18.45,Math.PI,3.8,6],[20.9,-3.35,0,3.6,7],[26.4,3.65,Math.PI,3.2,8]])sarmasik(y,x,z,q,h,n%2?['#d8392f','#e2574a','#f0a0a8']:['#e27ab2','#f6e2ea','#d9559b'],n);
  /* kavun ve karpuz tezgâhı */y.kutu(3,.62,1.5,'#8a5a34',10.8,0,16,{g:.15});y.kutu(3.1,.08,1.6,'#a9743f',10.8,.6,16);for(let i=0;i<14;i++){const u1=i<10?0:1,X=9.7+(i%5)*.55+u1*.25,Z=15.68+(i<5||u1?0:.55)+u1*.26;y.top(.27,i%3===1?'#3f7a35':i%2?'#e3c04a':'#e9cf6e',X,.88+u1*.36,Z,{k:10,k2:7,g:.25,s:[1.05,.85,i%3===1?1:1.3]})}for(const q of [-1.5,1.5])y.kutu(.1,2.7,.1,'#6b4a2c',10.8+q,0,16.7);for(let i=0;i<7;i++)y.kutu(.46,.07,2,i%2?'#fff4dc':'#3f8a62',9.42+i*.46,2.6,16.2,{r:[-.16,0,0]});this.engel.push({k:[9.2,12.4,15.1,16.9]});
  /* halı askısı */for(const q of [12.9,16.9])y.kutu(.12,2.9,.12,'#6b4a2c',14.45,0,q);y.kutu(.14,.12,4.3,'#6b4a2c',14.45,2.85,14.9);[['#a8323a','#f0cf8a','#23507a'],['#23507a','#f0cf8a','#a8323a'],['#2f6b57','#f3e2bc','#a8323a']].forEach(([a,b,e],n)=>{const Z=13.6+n*1.3;y.kutu(.07,2.2,1.12,a,14.45,.62,Z);y.kutu(.09,1.86,.84,b,14.45,.79,Z);y.kutu(.11,1.7,.7,a,14.45,.87,Z);for(let m=0;m<3;m++){y.kutu(.13,.34,.34,e,14.45,1.04+m*.52,Z,{r:[Math.PI/4,0,0]});y.kutu(.15,.16,.16,b,14.45,1.13+m*.52,Z,{r:[Math.PI/4,0,0]})}for(let m=0;m<8;m++)y.kutu(.04,.14,.05,'#f3e2bc',14.45,.5,Z-.49+m*.14)});this.engel.push({k:[14.1,14.9,12.7,17.1]});
  serp(y,70,5,Q=>[-33+Q()*15,(Q()>.5?1:-1)*(6.8+Q()*2.2)],['#c9ab7c','#b8996c'],.09);
  sc.add(y.ag(3,MATT),u.ag(0,MATT),dipGolge(this.engel,()=>0));this.guvS=guvercinler(sc,14,[-11,-3,-4.6,4.6],12,[-14,0,15,20]);this.dumT=Canli.duman(sc,[[-11.4,1.2,15.6,.8]]);this.halk3=new Kalabalik(sc,16,KUDHALK);sc.fog.far=Math.max(sc.fog.far,400);
  this.koy('k_ayg',18.6,-1.4,.4);this.koy('k_baba',21.4,-2.75,0);this.koy('k_ipek',-8.4,-7.4,.5);this.koy('k_kitap',4.4,16.4,Math.PI);this.koy('k_firin',-7.4,16,Math.PI);this.koy('k_at',29.4,-1.6,.5);this.koy('k_dil',-1.6,2.6,.8);
  {const k=this.kisi.k_ayg;k.uzg=kisiYap('k_aygU').bas;k.uzg.scale.copy(k.bas.scale);k.gov.add(k.uzg)}for(const id of ['k_ayg','k_ipek','k_dil','k_at'])this.engel.push({x:this.kisi[id].x,z:this.kisi[id].z,r:.45})},
oynat(dt,t){const M=this.mod,F=M&&M.film,I=M&&M.ipek,K=this.kisi,H=this.halk3,D=Q&&Q.id==='kas-fener'?Q.data:null,bos=F?M.bos:this.kd,by=S.q['kas-fener'];
  // görev bırakılırsa gündüze dönülür
  if(this.kd&&!M&&!D&&!UI.top()){this.kdT=(this.kdT||0)+dt;if(this.kdT>1.6){this.kd=0;this.kdT=0;Ney.sus(2);hud()}}else this.kdT=0;
  const L=F?M.isik:this.kd?['#5a6590',.85,.5]:['#ffffff',1.6,2.4],a=1-Math.pow(F?.12:.06,dt),sis=F?M.sis:this.kd?'#4a5478':'#f2dfbe';this.gok.material.color.lerp(_c.set(L[0]),a);this.yarim.intensity=lerp(this.yarim.intensity,L[1],a);this.gunes.intensity=lerp(this.gunes.intensity,L[2],a);this.sc.fog.color.lerp(_c.set(sis),a);
  uIsik.value=clamp((this.gunes.intensity-.5)/1.8,0,1);this.guvS(dt,t,this.yav.x,this.yav.z,!bos);{const d=this.dumT(t);d.visible=!bos}
  this.kapi.visible=!!(F?M.kilit:this.kd);this.kamp.visible=!!(F&&M.kampG);
  const kis=!bos;for(const id of ['k_ipek','k_kitap','k_firin','k_at','k_dil'])K[id].kok.visible=kis;K.k_ayg.kok.visible=!(F&&M.gizle);K.k_ayg.bas.visible=!this.kd;K.k_ayg.uzg.visible=!!this.kd;K.k_ayg.uzg.rotation.copy(K.k_ayg.bas.rotation);
  const b=K.k_baba,cal=!bos;b.kok.visible=cal;b.kok.position.y=.12;b.bacak.forEach(q=>q.rotation.x=-1.4);b.kol[0].rotation.set(-1.1,0,.5);b.kol[1].rotation.set(-.75+Math.sin(t*9)*.09,0,-.55);if(cal){this.dut.position.set(21.36,.98,-2.3);this.dut.rotation.set(0,0,1.05)}else{this.dut.position.set(21.4,.74,-2.75);this.dut.rotation.set(-1.45,0,1.4)}
  this.at.position.y=0;this.at.rotation.z=Math.sin(t*1.3)*.012;this.kus.forEach((m,i)=>{m.position.y=m.b+Math.max(0,Math.sin(t*3+i*2))*.05;m.rotation.x=m.b<1?Math.max(0,Math.sin(t*1.7+i*1.9))*.5:0});
  this.su.forEach(m=>{const f=(t*.9+m.i/6)%1,q=m.i*TAU/6;m.position.set(3+Math.sin(q)*f*1.2,1.65+f*.6-f*f*1.8,Math.cos(q)*f*1.2)});
  // meydandaki insanlar
  for(let i=0;i<16;i++){if(bos){H.koy(i,-300,0,0);continue}if(i<10){const yon=i%2?1:-1,U=46,q=((t*(1+i%4*.12)+i*9.3)%U+U)%U,v=yon>0?q:U-q;let x,z;if(v<18){x=32-v;z=-.6+(i%3)*.9}else if(v<30){x=14-(v-18);z=-.6+(i%3)*.9+(v-18)*.28*(i%4<2?1:-.62)}else{x=2-(v-30);const e=(v-30)/16;z=lerp(-.6+(i%3)*.9+3.36*(i%4<2?1:-.62),(i%3-1)*.7,Math.min(1,e*1.25))}const d2=.4;H.koy(i,x,z,yon>0?-Math.PI/2:Math.PI/2)}else{const [x,z,q]=[[-30.6,-3,-1.57],[-30.6,0,-1.57],[-30.6,3,-1.57],[7.4,12.6,-2.6],[-4.6,11.4,2.6],[-1.6,-5.4,3.3]][i-10];H.koy(i,I&&i===15?-300:x,z,q)}}H.bitir();
  // fenerler
  this.fen.forEach((q,i)=>{const yn=F?M.fenG>i:D?D.v[i]:by&&!this.kd,ko=F||this.kd;q.m.material.color.set(yn?'#ffe2a0':ko?'#5a5566':'#efe2c0');q.s.visible=q.y2.visible=!!yn;q.s.scale.setScalar((ko?4.4:2)*(1+Math.sin(t*3+i)*.05));q.y2.material.opacity=ko?.6:.12});
  // ipek
  const cz=I&&I.bit;this.kumas.visible=I?!!cz:!!S.q['kas-ipek'];if(cz){const e=Math.min(1,I.bu*.8);this.kumas.scale.set(1,e||.01,1);this.kumas.position.y=3.35-1.25*e}else{this.kumas.scale.set(1,1,1);this.kumas.position.y=2.1}this.kumas.rotation.x=Math.sin(t*1.4)*.02;
  this.ip.forEach((o,i)=>{o.visible=!this.kumas.visible;const r=I?I.r[i]:-1;_c2.set(r<0?'#ffffff':IPRENK[r]);if(I&&I.dal>0){const p=I.dal;o.position.y=3.2-Math.sin(Math.min(1,p)*Math.PI)*1.35;if(p<.5&&!I.b[i]&&I.ren>=0)_c2.lerp(_c.set(IPRENK[I.tur]),0)}else o.position.y=3.2;o.m.material.color.copy(_c2);o.b.visible=!!(I&&I.b[i]);o.rotation.z=Math.sin(t*1.5+i)*.012});this.boya.material.color.set(IPRENK[I?I.tur:0]);
  this.ipI.visible=!!I&&!cz&&!(I.dal>0);if(I){const u2=I.c>5;this.ipI.position.set(u2?IPX:IPX+(I.c-2.5)*IPA,(u2?1.05:1.18)+Math.sin(t*6)*.05,IPZ+.2);this.ipI.rotation.x=u2?Math.PI:0;this.ipI.scale.setScalar(u2?1.7:1.1)}
  // sözlük halkaları
  const Z=M&&M.soz;this.sozH.forEach((m,i)=>{m.visible=!!Z&&!Z.v[i];m.scale.setScalar(1+Math.sin(t*4+i)*.05)});
  if(!M&&!this.kd&&t>(this.susT||0)){this.susT=t+6.4;const d=Math.hypot(this.yav.x-21,this.yav.z+2);if(d<11)dutarCal(.035*(1-d/12))}},
hedef(){const K=this.kisi,D=Q&&Q.id==='kas-fener'?Q.data:null,y=this.yav;if(Q?!KASSIRA.includes(Q.id):!this.kd&&kasBitti())return{x:DURAKKS[0],z:DURAKKS[1],hale:1};if(D){const L=FEN3.map((q,i)=>[Math.hypot(q[0]-y.x,q[1]-y.z),i]).filter(q=>!D.v[q[1]]).sort((a,b)=>a[0]-b[0]);if(L.length){const q=FEN3[L[0][1]];return{x:q[0],z:q[1]+.9,hale:1}}}const k=K[VEREN[Q?Q.id:enAz(KASSIRA)]];return{x:k.x,z:k.z,k,un:1}}};

/* ---- atlas ipeği: beyaz kalacak yeri bağla, sonra boyaya batır ---- */
const Ipek3={async talk(){const id='kas-ipek';if(!S.q[id])await talk('k_ipek','Hoş geldin! Ben <b>atlas ipeği</b> yaparım. İpin <b>bağladığın yeri boya almaz</b>. Deneyelim mi?');else await say('k_ipek','Yeni bir ipek boyayalım mı?');
    if(!await begin(id,'k_ipek','İpek ipleri boya'))return;if(!await this.oyna()){await sonra('k_ipek');return}await talk('k_ipek','Ellerine sağlık! <b>Sabırla</b> yapılan iş güzel olur.');await finish(id)},
  oyna(){const y=U3.yav,es=[y.x,y.z,y.a],K={r:IPDES.map(()=>-1),b:IPDES.map(()=>0),c:0,tur:0,dal:0,bit:0,bu:0,ren:0};let bek=0,islendi=0,yan=0;const ol=i=>IPDES[i]!==K.tur,ilk=()=>{const i=IPDES.findIndex((_,k)=>!!K.b[k]!==ol(k));return i<0?6:i}; // ol: bağlı olmalı mı, ilk: sıradaki doğru iş
    return U3.bolum({ipek:K,kam:()=>[IPX,2.7,IPZ+7.2,IPX,2.15,IPZ],ipucu:`<span>${g('MOVE')} Seç</span><span>${g('A')} Bağla, çöz</span>`,durum:()=>({c:K.c,b:[...K.b],tur:K.tur,dal:K.dal,bit:K.bit,ol:IPDES.map((_,i)=>ol(i)?1:0)}),
      init(){y.x=IPX+4.4;y.z=IPZ+2.6;y.a=-2.6;U3.pus.x=IPX+5.2;U3.pus.z=IPZ+3.4;if(S.kolay)K.c=ilk();this.yaz()},yardim(){if(K.dal||K.bit)return;K.c=ilk();this.yaz();return K.c>5?`Hepsi tamam! Şimdi ${g('A')} ile boyaya batır.`:`Şimdi <b>${K.c+1}. ipi</b> ${K.b[K.c]?'çöz':'bağla'}.`},kapat(){[y.x,y.z,y.a]=es;U3.kp=null},
      yaz(){bas3(K.c>5?`<b>${K.tur?'Mavi':'Kırmızı'}</b> boyaya batırmak için ${g('A')}`:`${kac(K.tur,2)}<br><b>${K.tur?'Mavi':'Kırmızı'}</b> ipler açık kalsın, öbürlerini <b>bağla</b>`)},
      tikla(p){if(K.dal||K.bit)return;const e=(X,Y)=>{const v=new T3.Vector3(X,Y,IPZ).project(U3.cam);return[(v.x+1)*960,(1-v.y)*540]};const T=e(IPX,.5);if(p.y>T[1]-70){K.c=6;this.A();return}let b=0,d=1e9;for(let i=0;i<6;i++){const q=Math.abs(e(IPX+(i-2.5)*IPA,2.3)[0]-p.x);if(q<d){d=q;b=i}}if(d<90){K.c=b;this.A()}},
      A(){if(K.dal||K.bit)return;if(K.c<6){K.b[K.c]^=1;Snd.tone(K.b[K.c]?420:300,0,.12,.07,'triangle',K.b[K.c]?560:240);if(S.kolay||yan)K.c=ilk();this.yaz();return}
        const y0=IPDES.findIndex((_,i)=>ol(i)&&!K.b[i]),y1=IPDES.findIndex((_,i)=>!ol(i)&&K.b[i]);if(y0>=0||y1>=0){yan++;Snd.hint();const n=(y0>=0?y0:y1)+1;toast(y0>=0?`${n}. ip <b>${K.tur?'mavi':'kırmızı'} olmayacak</b>. Alttaki örneğe bak, <b>bağla</b>.`:`${n}. ip <b>${K.tur?'mavi':'kırmızı'} olacak</b>. Bağını çöz.`,3200);K.c=n-1;this.yaz();return}
        K.dal=.001;islendi=0;ugultu(500,900,1.6,.07);bas3('Boya <b>işliyor</b>')},
      tik(dt){if(K.bit){K.bu+=dt;if(K.bu>3.4)this.bit(true);return}if(K.dal){K.dal+=dt*.55;if(K.dal>.5&&!islendi){islendi=1;IPDES.forEach((d,i)=>{if(!K.b[i]&&d===K.tur)K.r[i]=K.tur});Snd.good()}if(K.dal>=1){K.dal=0;K.b.fill(0);K.c=0;if(K.tur){K.bit=1;Snd.fanfare();bas3('Atlas ipeği <b>dokundu</b>!')}else{K.tur=1;if(S.kolay)K.c=ilk();toast('Kırmızılar oldu! Şimdi <b>mavi</b>. Kırmızıları da bağla, karışmasın.',3600);this.yaz()}}return}
        bek-=dt;const a=Input.x>.45?1:Input.x<-.45?-1:Input.y>.6?9:Input.y<-.6?-9:0;if(!a){bek=0;return}if(bek>0)return;bek=.24;const c=a===9?6:a===-9?(K.c>5?2:K.c):clamp(K.c+a,0,6);if(c!==K.c){K.c=c;Snd.move();this.yaz()}}})}};

/* ---- bin yıllık sözlük: eski kelimeyi şehirde bul ---- */
const Sozluk3={async talk(){const id='kas-sozluk';if(!S.q[id])await talk('k_kitap','Selâmün aleyküm! <b>Kaşgarlı Mahmud</b> 950 yıl kadar önce büyük bir <b>Türkçe sözlük</b> yazdı.','Eski kelimeleri şehirde <b>bulalım</b> mı?');else await say('k_kitap','Kelimeleri yine arayalım mı?');
    if(!await begin(id,'k_kitap','Eski kelimeleri bul'))return;if(!await this.oyna()){await sonra('k_kitap');return}await talk('k_kitap','Hepsini buldun! Bu kelimeler <b>bin yılda</b> çok az değişmiş.');await finish(id)},
  oyna(){const y=U3.yav,Z={v:SOZ3.map(()=>0)},SR=[0,3,1,4,2];let n=0,mes='',yan=0,sure=0,dur=0;const yk=()=>{let b=-1,d=1.7;SOZ3.forEach((q,i)=>{const e=Math.hypot(q[2]-y.x,q[3]-y.z);if(!Z.v[i]&&e<d){d=e;b=i}});return b};return U3.bolum({yuru:1,soz:Z,hiz:()=>dur?.01:6.4,ipucu:`<span>${g('MOVE')} Yürü</span><span>${g('A')} İşte bu!</span>`,durum:()=>({n,h:SR[n],yk:yk()}),hedef:()=>n<5&&(yan||sure>14)&&!dur?{x:SOZ3[SR[n]][2],z:SOZ3[SR[n]][3],hale:1}:null,kapat(){U3.kp=null},
      tik(dt){if(n>4||dur)return;sure+=dt;const b=yk(),m=`${kac(n,5)}<br>Sözlükte <b>${SOZ3[SR[n]][0]}</b> yazıyor. ${b<0?'Nerede?':g('A')+' Bu mu?'}`;if(m!==mes){mes=m;bas3(m)}},
      async A(){if(n>4||dur)return;const b=yk();if(b<0){Snd.hint();toast('Işıklı bir <b>halkaya</b> yürü.',1800);return}if(b!==SR[n]){yan=1;Snd.hint();toast(`Burada <b>${SOZ3[b][1].toLocaleLowerCase('tr')}</b> var. Kelimeyi bir daha oku: <b>${SOZ3[SR[n]][0]}</b>`,2800);return}dur=1;Z.v[b]=1;Snd.good();await say('k_kitap',SOZ3[b][4]);if(U3.mod!==this)return;n++;yan=0;sure=0;dur=0;mes='';if(n>4)this.bit(true)}})}};

/* ---- kısa film ---- */
const KasFilm={oyna(){const y=U3.yav,yazi=$('#film p');let s=-1,u=0;
  const GUN=['#ffffff',1.6,2.4],KAR=['#7a8090',.95,.8],GEC=['#2f3a60',.55,.3];
  const L=[
   [6.5,q=>[11-q*2,5.4,7.6,-16,4.6,-1],'Kaşgar’ın meydanı <b>cıvıl cıvıldı</b>. Ezan okununca cami dolardı.',GUN,()=>{}],
   [6.5,q=>[19.4+q*.5,1.7,1.6-q*.4,20.9,1.1,-2.6],'Babam her akşam bana <b>dutar</b> çalardı.',GUN,m=>{m.gizle=1;dutarCal(.07)}],
   [6.5,q=>[9,6.4+q,10,-16,7.4,-2],'Sonra <b>Çin yönetimi</b>, Müslüman Uygurlara <b>zulmetmeye</b> başladı.',KAR,m=>{m.bos=1;ugultu(160,90,6,.05);Ney.cal(.14)}],
   [6.5,q=>[108+q*6,7+q,92,146,5,56],'<b>Bir milyondan fazla</b> insanın kamplara kapatıldığı tahmin ediliyor.',KAR,m=>{m.kampG=1}],
   [6.5,q=>[19.8+q*.4,1.6,.6-q*.3,21.4,.7,-2.8],'Babamı da götürdüler. Dutarı <b>sessiz</b> kaldı.',KAR,m=>{m.kampG=0;Ney.cal(.22)}],
   [6.5,q=>[-6.4-q*1.6,2.4,1.6,-15,3.2,0],'Uydu fotoğraflarına göre <b>binlerce cami</b> yıkıldı ya da zarar gördü.',KAR,m=>{m.kilit=1}],
   [7,q=>[24.9-q*2,2,.9,15,1.3,-.2],'Birçok çocuk <b>ailesinden</b> ve kendi dilinden <b>ayrı kaldı</b>.',KAR,()=>{}],
   [7,q=>[12-q,6.6+q*.8,14,-8,2.4,0],'Birleşmiş Milletler raporu: Bu, <b>insanlığa karşı suç</b> olabilir.',GEC,()=>{}],
   [8,q=>[13-q*2,7.4+q*1.6,13,-7,1.6,2],'Dilimiz ve duamız <b>sönmesin</b>. Bizi <b>unutma</b>, herkese anlat.',GEC,m=>{m.fenG=.5}]];
  const esk=[y.x,y.z,y.a];return U3.bolum({film:1,isik:GUN,sis:'#f2dfbe',bos:0,ipucu:'',durum:()=>({s,u}),kam:()=>{const q=L[clamp(s,0,L.length-1)];return q[1](clamp(u/q[0],0,1))},
    init(){filmAc(true);$('#film small').innerHTML=`${g('A')} İleri &nbsp; ${g('B')} Kapat`;y.x=18;y.z=1.7;y.a=2.4;y.kok.visible=U3.pus.kok.visible=false;this.gec()},
    gec(){s++;u=0;if(s>=L.length){this.bit(true);return}const q=L[s];yazi.innerHTML=`<span>${q[2]}</span>`;this.isik=q[3];this.sis=q[3]===GUN?'#f2dfbe':q[3]===GEC?'#262f4e':'#a59a8c';q[4](this);U3.kp=null;Game.fade=.5},
    kapat(){filmAc(false);y.kok.visible=U3.pus.kok.visible=true;[y.x,y.z,y.a]=esk;U3.kp=null;Game.fade=1},A(){if(u>.7)this.gec()},
    tik(dt){u+=dt;if(this.fenG)this.fenG=Math.min(5.5,.5+u*1.1);if(u>=L[s][0])this.gec()}})}};

const Fener3={async film(){const ok=await KasFilm.oyna();U3.kd=ok?1:0;if(!ok)Ney.sus(1);hud();return ok},
  async talk(){const id='kas-fener',y=U3.yav;if(Q&&Q.id===id)return this.son();
    if(!S.q[id])await talk('k_ayg','Merhaba! Ben <b>Aygül</b>. Uygur Müslümanıyım. Şu da <b>babam</b>.','Burası benim <b>hatıram</b>. Başımıza gelenleri anlatayım mı?');
    else{const c=await choose('k_ayg','Yine geldin! Ne yapalım?',['Fenerleri yakalım','Filmi yeniden izleyelim'],{back:true});if(c<0)return;if(c===1){await this.film();U3.kd=0;Ney.sus(3);return}U3.kd=1;return this.basla()}
    const c=await choose('pusula','Bu hikâye <b>üzücü</b>. İstersen yanına bir büyüğünü çağır.',['Hazırım','Sonra izleyelim']);if(c)return;if(!await this.film())return;
    y.x=17.4;y.z=.6;y.a=2.4;U3.yaw=Math.PI/2;U3.kp=null;U3.pus.x=16.4;U3.pus.z=1.2;await talk('k_aygU','Annemle <b>İstanbul’a</b> geldik. Babamdan hâlâ <b>haber yok</b>.','Dilimizin her kelimesi bir <b>fener</b> gibi. Benimle yakar mısın?');return this.basla()},
  async basla(){if(!await begin('kas-fener','k_aygU','',{v:[0,0,0,0,0]})){U3.kd=0;Ney.sus(2);return}Ney.cal(.12);this.yaz()},
  yaz(){const n=Q.data.v.filter(q=>q).length;objective(n>4?'<b>Aygül’ün</b> yanına dön':`${kac(n,5)}<br>Sönen <b>fenerleri</b> yak`)},
  async yak(i){const [,,w2,a,b]=FEN3[i],ters=i%2;while(true){const c=await choose('k_aygU',`Uygurca <b>“${w2}”</b> ne demek, bil bakalım!`,ters?[b,a]:[a,b]);if(!Q||Q.id!=='kas-fener')return;if(c===(ters?1:0))break;Snd.hint();await say('k_aygU',`Sesine kulak ver: <b>${w2}</b>… Türkçesi ona benzer, ya da onu her gün görürsün.`)}Q.data.v[i]=1;Snd.lamp();Snd.good();toast(`<b>${w2}</b> = ${a}`,2200);this.yaz();if(Q.data.v.every(q=>q))Ney.sus(4)},
  async son(){if(Q.data.v.some(q=>!q))return say('k_aygU','Sokak hâlâ karanlık. <b>Fenerleri</b> yakalım.');
    const c=await choose('k_ayg','Sokağımız <b>aydınlandı</b>! Peki bir zulüm görünce ne yaparız?',['Anlatır, dua eder, yardım ederiz','Başımızı çeviririz']);await say('k_ayg',c?'Başımızı çevirirsek zulüm <b>sürer</b>. Anlatır, dua eder, yardım ederiz.':'Evet! Peygamberimiz (s.a.s.) <b>mazlumun yanında</b> olmayı öğretti.');await say('yavuz','<b>Söz!</b> Doğu Türkistan’ı herkese anlatacağım.');dutarCal(.06);await finish('kas-fener');U3.kd=0;Ney.sus(2)}};

SCN.kasgar=()=>{U3.sec('kasgar');U3.kd=Q&&Q.id==='kas-fener'?1:0;const gun=()=>!U3.kd,E=[U3.kisiEnt('k_ayg',()=>Fener3.talk()),U3.kisiEnt('k_ipek',()=>Ipek3.talk(),{on:gun}),{...U3.kisiEnt('k_kitap',()=>Sozluk3.talk(),{on:gun}),r:3.6},
   {...U3.kisiEnt('k_firin',()=>talk('k_firin','Bu ekmeğin adı <b>nan</b>. Buyur! Ekmek <b>paylaşınca</b> güzel.'),{on:gun}),r:3.6},
   U3.kisiEnt('k_at',()=>say('k_at','Burada her pazar <b>hayvan pazarı</b> kurulur. Atımı sev, çok uysaldır!'),{on:gun}),
   U3.kisiEnt('k_dil',()=>say('k_dil','Başımdaki <b>doppa</b>. Uygur takkesi! Annem işledi.'),{on:gun}),
   {x:21.4,z:-1.5,r:1.7,label:'Dutarı dinle',on:gun,act:async()=>{dutarCal(.07);await say('k_baba','Bu <b>dutar</b>. Yalnızca <b>iki teli</b> var, ama çok şey anlatır.')}},
   {x:17.2,z:-2.2,r:1.1,label:'Bayrağa bak',act:()=>say('pusula','Bu <b>gök bayrak</b>. 1933’te Kaşgar’da kurulan Doğu Türkistan Cumhuriyeti’nin bayrağıydı.')},
   {x:-31.8,z:0,r:2.4,label:'Camiye bak',on:gun,act:()=>talk('pusula','Burası <b>Îdgâh Camii</b>. Yaklaşık <b>600 yıl</b> önce yapıldı.')},
   ...FEN3.map((q,i)=>({x:q[0],z:q[1],r:1.7,label:'Feneri yak',fen:i,on:()=>!!(Q&&Q.id==='kas-fener'&&!Q.data.v[i]),act:()=>Fener3.yak(i)})),
   {x:DURAKKS[0],z:DURAKKS[1],r:2.1,label:'Yolculuğa çık',oto:1,act:otobusSor(['Uçakla Arakan’a',()=>ucakla('arakan','kasgar')],['Uçakla İstanbul’a',()=>ucakla('istanbul','kasgar')],['Uçakla Semerkant’a',()=>ucakla('semerkant','kasgar')],['Uçakla Endülüs’e',()=>ucakla('endulus','kasgar')])}];
  return U3.sahne({city:1,yon:Math.PI/2,start:[8.6,-3.4],at:{gemi:[8.6,-3.4]},ents:E})};
{const s=U3.sec;U3.sec=function(id){if(id!=='kasgar')this.kd=0;s.call(this,id)}}
