'use strict';
/* 3D motor ve İstanbul (Karaköy rıhtımı). Öbür şehirler U3.yer içine eklenir (uc-mekke.js).
   Görev, konuşma, ödül ve menüler 2D oyundakiyle aynıdır.
   Gerçek kaydı değiştirmez: başlangıçta kopyalar, sonra kendi adına yazar. */
const UCS=['istanbul','mekke','mina','mualla','medine','semerkant','tokyo','bagdat','kudus','elhalil','nebimusa','gazze','sam','endulus','elhamra','kasgar','arakan','turkistan','baykonur','ay','tanri','arafat','hira','uhud','kuba','kibleteyn'];
const KEY3='seyyahYavuzSelim.deneme3d';
Object.assign(Save,{
  exists(){return true},
  load(){const f=fresh(),oku=k=>{try{const j=JSON.parse(localStorage.getItem(k));return j&&j.v===1?j:null}catch(e){return null}},j=oku(KEY3)||oku(KEY)||{};S={...f,...j,set:{...f.set,...j.set},day:{...f.day,...j.day},intro:1};const ist=new URLSearchParams(location.search).get('sehir')||S.scene;S.scene=UCS.includes(ist)?ist:'istanbul';S.port=['mina','mualla','arafat','hira'].includes(S.scene)?'mekke':['uhud','kuba','kibleteyn'].includes(S.scene)?'medine':S.scene==='elhalil'||S.scene==='nebimusa'||S.scene==='gazze'?'kudus':S.scene==='elhamra'?'endulus':S.scene==='ay'?'baykonur':S.scene;this.rollDay();return true},
  write(){try{localStorage.setItem(KEY3,JSON.stringify(S));this.ok=true}catch(e){this.ok=false}}});

const U3={hazir:false,q:new URLSearchParams(location.search),yaw:0,yawH:null,sev:0,kare:0,sure:0,kisi:{},ents:[],engel:[],duvar:[],agac:[],izT:0,ziplaT:-1};
/* Şehre göre değişen her şey U3.yer[şehir] içindedir; U3.sec(şehir) onları etkin kılar. mod: tavaf gibi dünyanın içinde oynanan bölüm */
U3.yer={};U3.mod=null;
const YUK=(x,z)=>U3.mod&&U3.mod.yuk?U3.mod.yuk(x,z):U3.yuk(x,z);
U3.yuk=(x,z)=>z>-42?0:z<-64?3:(-42-z)/22*3;
const GECIT=[3,8,-35,-26];
U3.alan=[[-39,39,-26,-.9],[-39,39,-41,-35],[-14.5,-5.5,-66.5,-41],[-20,0,-86,-66]];
const SIRA=['ist-bayrak','ist-cop','ist-harita','ist-simit','ist-yasli','ist-kule','ist-ingilizce'];
const VEREN={'ist-bayrak':'deniz','ist-cop':'ela','ist-harita':'zeynep','ist-simit':'hasan','ist-yasli':'nine','ist-kule':'selin','ist-ingilizce':'emily'};
const yesil=()=>U3.isik.yesil;

/* ================= DÜNYAYI KUR (bir kez) ================= */
U3.kur=function(){
  const cv=document.createElement('canvas');cv.id='gl';$('#stage').insertBefore(cv,$('#cv'));
  /* çok zayıf aygıtta en düşük ayar da yetmediyse bir hafta boyunca kenar yumuşatma kapalı açılır */
  try{this.hafif=Date.now()-(+localStorage.getItem('seyyahHafif')||0)<6048e5}catch(e){}
  const r=this.r=new T3.WebGLRenderer({canvas:cv,antialias:!this.hafif,powerPreference:'high-performance'});r.shadowMap.enabled=true;r.shadowMap.type=T3.PCFSoftShadowMap;
  const sc=this.sc=new T3.Scene();this.cam=new T3.PerspectiveCamera(52,16/9,.1,420);sc.fog=new T3.Fog('#fbe6c9',95,430);
  sc.add(this.yarim=new T3.HemisphereLight('#dff0ff','#d9a878',1.55));const g=this.gunes=new T3.DirectionalLight('#fff0cf',2.5);g.castShadow=true;g.shadow.mapSize.set(2048,2048);Object.assign(g.shadow.camera,{left:-26,right:26,top:26,bottom:-26,near:1,far:110});g.shadow.bias=-.0006;g.shadow.normalBias=.035;sc.add(g,g.target);
  // gökyüzü
  {const s=new T3.SphereGeometry(380,24,16),P=s.attributes.position,c=[],a=new T3.Color('#fde0b2'),b=new T3.Color('#a9dbe6'),d=new T3.Color('#4fa7d8');for(let i=0;i<P.count;i++){const h=clamp(P.getY(i)/380,0,1),k=h<.28?a.clone().lerp(b,h/.28):b.clone().lerp(d,Math.min(1,(h-.28)/.5));c.push(k.r,k.g,k.b)}s.setAttribute('color',new T3.Float32BufferAttribute(c,3));this.gok=new T3.Mesh(s,new T3.MeshBasicMaterial({vertexColors:true,side:T3.BackSide,fog:false}));sc.add(this.gok)}
  {const y=new Yigin(),R=seeded(11);for(let i=0;i<16;i++){const a=R()*TAU,u=190+R()*110;y.it(Math.cos(a)*u,58+R()*46,Math.sin(a)*u,0,1.2+R()*1.3);for(const q of [[0,0,0,7],[-7,-1,1,5],[7,-1,0,5.5],[3,2.5,1,5],[-3,2,-1,4.6]])y.top(q[3],'#ffffff',q[0],q[1],q[2],{k:10,k2:7,s:[1.25,.7,1]});y.cik()}const m=new T3.Mesh(y.geo(),new T3.MeshLambertMaterial({vertexColors:true,fog:false,emissive:'#8a7a70',emissiveIntensity:.55}));this.bulut=m;sc.add(m)}
  // deniz: yakın kısım dalgalı, uzak kısım düz
  {const p=new T3.PlaneGeometry(190,74,110,44);p.rotateX(-Math.PI/2);const a=new T3.Mesh(p,denizMat(1));a.position.set(0,-1.25,36.6);a.receiveShadow=true;sc.add(a);const u=new T3.Mesh(new T3.PlaneGeometry(900,340),denizMat(0));u.rotation.x=-Math.PI/2;u.position.set(0,-1.4,170);sc.add(u)}
  // zeminler
  const zem=(x0,x1,z0,z1,m,y=0)=>{const p=new T3.Mesh(new T3.PlaneGeometry(x1-x0,z1-z0),m);p.rotation.x=-Math.PI/2;p.position.set((x0+x1)/2,y,(z0+z1)/2);p.receiveShadow=true;sc.add(p);return p};
  zem(-70,70,-26,0,tasZemin('#ecd6ac',25,4.65));zem(-70,70,-43,-35,tasZemin('#e2cda6',25,1.42));
  zem(-70,70,-35,-26,detay(new T3.MeshLambertMaterial({color:'#727a80'})),-.14);
  zem(-150,150,-160,-43,detay(new T3.MeshLambertMaterial({color:'#9dbb74'})),-.2);
  {const p=new T3.PlaneGeometry(11,22.4,1,1);p.rotateX(-Math.PI/2);const P=p.attributes.position;for(let i=0;i<P.count;i++)P.setY(i,P.getZ(i)<0?3:0);p.computeVertexNormals();const m=new T3.Mesh(p,tasZemin('#dcc59c',1.95,4));m.position.set(-10,.015,-53.1);m.receiveShadow=true;sc.add(m)}
  zem(-23,3,-90,-64,tasZemin('#e2cda6',4.65,4.65),3);

  const y=new Yigin();
  // rıhtım kenarı, kaldırım taşları, yaya geçidi
  y.kutu(140,1.9,.7,'#b89c72',0,-1.85,.1,{g:.3});y.kutu(140,.16,.5,'#cdb489',0,0,-.25);for(let i=0;i<16;i++){const x=-37.5+i*5;if(x<-14||x>-13)y.sil(.17,.22,.42,'#33434c',x,.1,-.35,{k:12});y.top(.24,'#33434c',x,.56,-.35,{k:12,k2:8,s:[1,.6,1]})}
  for(const z of [-26,-35])y.kutu(140,.18,.35,'#c4ae86',0,-.15,z);
  for(let i=0;i<7;i++)y.kutu(4.6,.03,.68,'#fbf7ea',5.5,-.14,-34.2+i*1.22);for(let i=0;i<22;i++){const x=-66+i*6.2;if(x<1||x>10)y.kutu(2.4,.03,.16,'#e9e4d2',x,-.14,-30.5)}
  // yolun iki yanında çiçekli alçak çit: geçit tek geçiş yeridir
  for(const z of [-25.45,-35.55])for(let i=0;i<34;i++){const x=-39+i*2.36;if(x>1.4&&x<9.6)continue;y.kutu(2.1,.5,.42,'#9c6b42',x,0,z,{g:.2});y.kutu(1.95,.36,.38,'#6fa24f',x,.48,z,{g:.25});for(let k=0;k<3;k++)y.top(.09,['#e2574c','#f6c445','#ffffff'][(i+k)%3],x-.6+k*.6,.86,z+(k%2?.1:-.08),{k:7,k2:5})}
  // trafik ışığı gövdeleri
  for(const [x,z] of [[2.2,-25.4],[8.8,-35.6]]){y.sil(.08,.1,2.7,'#2b3a42',x,0,z,{k:10});y.kutu(.42,.95,.3,'#22313b',x,2.6,z)}
  this.engel.push({x:2.2,z:-25.4,r:.35},{x:8.8,z:-35.6,r:.35});

  // kuzey kaldırımındaki evler (sokak ağzı ve kule görünür kalır)
  const kut=(x,w,d,h,z0=-42)=>{this.engel.push({k:[x-w/2-.1,x+w/2+.1,z0-d,z0+.3]});this.duvar.push([x-w/2-.4,x+w/2+.4,z0-d-.3,z0+.5,h+2])};
  const EV=[[-37,8.4,9,'#e8b27a',{cicek:1}],[-28.4,8.2,7.4,'#86b1ad',{cumba:1,cr:'#f3dfb8'}],[-20,7.6,9.6,'#e09a78',{cicek:1,baca:1}],[-.9,7.8,7.6,'#ecd3a0',{cumba:2,cr:'#c4533a'}],[7.2,7.8,9.6,'#c9b3cf',{cicek:1}],[15.6,8,6.8,'#f0dcb0',{kr:'#c4282b',kapi:1,cicek:1,baca:1}],[24,8,9.4,'#8fb0c4',{cumba:1}],[32.6,8.4,7.4,'#e2a27c',{cicek:1,baca:1}]];
  for(const [x,w,h,c,o] of EV){ev(y,x,-42.4,w,h,8,c,o);kut(x,w,8,h,-42.4)}
  // kuleye çıkan sokağın iki yanı
  [[-19.2,-55.5,7.2,'#d98a6a',1.7],[-19.4,-64.2,6.6,'#e9d2a2',2.8]].forEach(([x,z,h,c,b])=>{ev(y,x+4.4,z,8,h,8,c,{ry:Math.PI/2,y:b,cicek:1});this.duvar.push([x-4,x+4.8,z-4.4,z+4.4,h+b+2]);this.engel.push({k:[x-4,x+4.5,z-4,z+4]})});
  [[-.8,-55.5,7.8,'#9fc0b4',1.7],[-.6,-64.2,6.4,'#e8b8a0',2.8]].forEach(([x,z,h,c,b])=>{ev(y,x-4.4,z,8,h,8,c,{ry:-Math.PI/2,y:b,cumba:1});this.duvar.push([x-4.8,x+4,z-4.4,z+4.4,h+b+2]);this.engel.push({k:[x-4.5,x+4,z-4,z+4]})});
  // arka mahalle ve tepe
  {const R=seeded(21);for(let i=0;i<34;i++){const x=-86+R()*172,z=-62-R()*58,h=5+R()*5;if(Math.abs(x+10)<18&&z>-96)continue;const w=6+R()*4;y.kutu(w,h+7,w,['#e3b78c','#d9a183','#efd6a8','#a9bdb4','#cfb4b9'][i%5],x,-1,z,{g:.25});const c=new T3.ConeGeometry(1,1,4,1);c.rotateY(Math.PI/4);y.ekle(c,'#b9543a',x,h+7,z,{s:[w/1.3,2,w/1.3]})}for(const x of [-78,-70,-62,-54,-46,46,54,62,70,78])ev(y,x,-42.4,7.6,7+(x&3),8,['#e8b27a','#9fc0b4','#e09a78'][Math.abs(x)%3],{});for(let i=0;i<26;i++)agac(y,-80+R()*160,-56-R()*50,1.3+R()*.6,0);
   /* Beyoğlu sırtı: evlerin arkasında yükselen, evli ve ağaçlı tepe */
   const T=[[-70,-176,120,34,42],[60,-182,130,40,44],[150,-150,70,24,40],[-160,-150,70,25,40]],st=new T3.SphereGeometry(1,26,9,0,TAU,0,Math.PI/2),yk=(x,z)=>Math.max(0,...T.map(q=>{const a=(x-q[0])/q[2],b=(z-q[1])/q[4],k=1-a*a-b*b;return k>0?Math.sqrt(k)*q[3]:0}));for(const q of T)y.ekle(st,'#8fae72',q[0],-1,q[1],{s:[q[2],q[3],q[4]]});
   for(let i=0;i<150;i++){const x=-190+R()*390,z=-176+R()*50,h=yk(x,z);if(h<4)continue;if(i%3===2){R()>.5?selvi(y,x,h-1.6,z,1.4+R()*.7):fistik(y,x,h-1.6,z,1.5+R()*.6);continue}const w=5+R()*4,b=4+R()*5;y.kutu(w,b+4,w,['#ecd2aa','#dfb193','#f2e3c2','#c3cdc0','#d9c0bd'][i%5],x,h-4,z,{g:.25});const c=new T3.ConeGeometry(1,1,4,1);c.rotateY(Math.PI/4);y.ekle(c,'#b9543a',x,h+b+.8,z,{s:[w/1.3,1.8,w/1.3]});for(let k=0;k<3;k++)for(let j=0;j<(b>6?2:1);j++)y.kutu(.9,1.3,.1,'#6b8290',x+(k-1)*w*.29,h+b*.2+j*2.8,z+w/2+.04)}}
  // rıhtımın iki ucu boş kalmasın
  for(const [x,ry] of [[-56,Math.PI/2],[56,-Math.PI/2]])[-4.5,-12.6,-20.7].forEach((z,i)=>ev(y,x,z,7.8,7.5+i*1.1,8,['#9fc0b4','#e8b27a','#d9a0a8'][(i+(x>0?1:0))%3],{ry,cicek:1,cumba:i%2}));
  galata(y,-10,-76,3);this.engel.push({x:-10,z:-76,r:5.4});this.duvar.push([-14.8,-5.2,-80.8,-71.2,30]);
  // rıhtım donanımı
  for(const [x,z,s] of [[-30,-5.5,1.15],[21,-4.6,1.2],[-2,-20.5,1],[33.5,-9,1.1],[-17,-22,1.05]]){const q=new Yigin();agacDolgun(q,s,x===-2||x===21?1:0);const m=q.ag(3,detay(new T3.MeshLambertMaterial({vertexColors:true}),{sallan:1}));m.position.set(x,0,z);sc.add(m);this.agac.push({m,x,z,s});this.engel.push({x,z,r:.55});y.hal(.75*s,.09,'#b89c72',x,.06,z,{r:[Math.PI/2,0,0]})}
  agac(y,-18.4,-68.6,1,3);agac(y,-1.6,-84,1.1,3);this.engel.push({x:-18.4,z:-68.6,r:.5},{x:-1.6,z:-84,r:.5});
  for(const [x,z] of [[-24,-2],[-4,-17.5],[10,-2],[27,-3],[13,-23.8],[-13,-24]]){fener(y,x,z);this.engel.push({x,z,r:.35})}fener(y,-14,-66.6,3);
  for(const [x,z,ry] of [[15.5,-2.4,Math.PI],[-33.5,-2.4,Math.PI],[1.5,-2.4,Math.PI],[31,-2.4,Math.PI]]){bank(y,x,z,ry);this.engel.push({k:[x-1,x+1,z-.35,z+.35]})}
  for(const [x,z] of [[-24.5,-11],[11.4,-23.8],[36.5,-20],[-37.6,-9]]){saksi(y,x,z);this.engel.push({x,z,r:.5})}saksi(y,-13.2,-68.3,3);
  // çeşme
  y.sil(2,2.15,.5,'#d9c59c',3.4,0,-13,{k:8});y.sil(1.75,1.75,.06,'#7cc7d2',3.4,.47,-13,{k:8});y.sil(.42,.55,1.5,'#e6d5b0',3.4,0,-13,{k:8});y.sil(.95,.5,.22,'#d9c59c',3.4,1.45,-13,{k:12});y.sil(.85,.85,.04,'#7cc7d2',3.4,1.66,-13,{k:12});y.sil(.14,.2,.55,'#e6d5b0',3.4,1.6,-13,{k:8});y.top(.15,P.saf,3.4,2.25,-13,{k:10,k2:8});this.engel.push({x:3.4,z:-13,r:2.2});
  // bayrak direkleri
  this.direk=[['az',-11],['tr',-6],['ma',-1],['jp',4]];for(const [id,x] of this.direk){y.sil(.3,.38,.35,'#8b7c66',x,0,-5.4,{k:12});y.sil(.05,.075,5.7,'#f1ece0',x,.3,-5.4,{k:10});y.top(.13,P.saf,x,6.05,-5.4,{k:10,k2:8});const b=bayrak(id,1.25);b.position.set(x+.06,5.25,-5.4);sc.add(b);this.engel.push({x,z:-5.4,r:.4})}
  // harita masası
  y.it(-19.6,0,-8.6,.2);for(const a of [-.8,.8])for(const b of [-.4,.4])y.kutu(.1,.8,.1,P.woodD,a,0,b);y.kutu(2,.1,1.15,P.woodL,0,.8,0);y.kutu(1.8,.02,1,'#a9d6d6',0,.9,0);y.kutu(.5,.03,.4,'#efdcae',-.45,.91,-.1,{r:[0,.3,0]});y.kutu(.6,.03,.45,'#efdcae',.35,.91,.05,{r:[0,-.2,0]});y.top(.05,P.brick,.05,.95,0,{k:8,k2:6});y.cik();this.engel.push({k:[-20.7,-18.5,-9.3,-7.9]});
  // pazar
  STALL.forEach((s,i)=>{const x=17.5+i*4.4,z=-16.5;y.it(x,0,z);for(const a of [-1.2,1.2])for(const b of [-.6,.6])y.kutu(.09,2.35,.09,P.woodD,a,0,b);y.kutu(2.5,.8,1.2,P.wood,0,0,0,{g:.25});for(const h of [.2,.5])y.kutu(2.54,.04,1.24,P.woodD,0,h,0);y.kutu(2.4,.1,.9,'#6d4226',0,.86,.12,{r:[.35,0,0]});
    for(let j=0;j<3;j++)for(let k=0;k<7;k++){const X=-1+k*.33+(j%2)*.08,Y=1.13-j*.115,Z=-.16+j*.29;if(s.k==='lemon')y.top(.13,'#f7cf3a',X,Y,Z,{k:9,k2:7,s:[1.3,.95,.95]});else y.top(.145,s.k==='orange'?'#f28a22':s.c==='red'?'#d8392f':'#7dbb45',X,Y,Z,{k:9,k2:7});if(s.k==='apple')y.kutu(.02,.08,.02,P.woodD,X,Y+.12,Z)}
    for(let k=0;k<8;k++)y.kutu(.35,.06,1.75,k%2?'#ffffff':s.aw,-1.225+k*.35,2.4,.12,{r:[.22,0,0]});for(let k=0;k<8;k++)y.kutu(.35,.26,.05,k%2?'#ffffff':s.aw,-1.225+k*.35,1.98,.98);y.cik();this.engel.push({k:[x-1.35,x+1.35,z-.75,z+.75]})});
  // simit fırını
  ev(y,-32,-21,11,5.4,4,'#f0dcb0',{dukkan:P.brick,baca:1});kut(-32,11,4.2,5.4,-21);{const l=yaziLevha('Simit Fırını',4.4,.85,P.brick,'#fff');l.position.set(-32,3.55,-20.5);sc.add(l)}
  const TZ=-16.6;this.tezgah=[-36.4,-33.2,-30,-26.6];
  this.tezgah.slice(0,3).forEach((x,i)=>{y.it(x,0,TZ);for(const a of [-.7,.7])for(const b of [-.35,.35])y.kutu(.1,.75,.1,P.woodD,a,0,b);y.kutu(1.8,.12,1,P.woodL,0,.75,0);if(i===0){y.top(.26,'#f6e6c4',-.35,.93,0,{s:[1.2,.6,1]});y.top(.18,'#f6e6c4',.2,.92,.15,{s:[1.2,.6,1]});y.sil(.05,.05,.7,P.wood,.45,.6,-.15,{r:[0,0,1.57],k:8});y.hal(.15,.055,'#f6e6c4',.55,.93,.2,{r:[1.57,0,0]})}
    if(i===1){y.sil(.5,.36,.3,'#8fa3ad',0,.87,0,{k:20});y.sil(.44,.44,.03,'#6b3318',0,1.13,0,{k:20})}if(i===2){y.kutu(1.2,.09,.7,'#b98a5c',0,.87,0);y.kutu(1.1,.04,.6,'#fbe9bd',0,.94,0);const R=seeded(3);for(let k=0;k<26;k++)y.top(.03,k%3?'#fff4d2':'#e6c98b',-.5+R(),.99,-.26+R()*.52,{k:5,k2:4})}y.cik();this.engel.push({k:[x-1,x+1,TZ-.6,TZ+.6]})});
  y.it(-26.6,0,TZ);y.sil(1.15,1.2,.75,'#b0613f',0,0,0,{k:18,g:.2});y.top(1.12,'#c97a52',0,.75,0,{k:18,k2:10,t1:Math.PI/2});y.sil(.16,.2,1.1,'#a5553f',0,1.6,-.35,{k:10});y.top(.42,'#3a1f16',0,.78,.86,{k:14,k2:8,t1:Math.PI/2,s:[1,1,.75]});y.kutu(.95,.1,.4,'#8f4a33',0,.72,1.05);y.cik();this.engel.push({x:-26.6,z:TZ,r:1.3});
  // geri dönüşüm kutuları
  this.kutu=[[7.6,-3.2],[-22.4,-6.2]];for(const [x,z] of this.kutu){y.kutu(.95,1.15,.8,'#3f9c6f',x,0,z,{g:.2});y.kutu(1.08,.14,.92,'#2f7552',x,1.12,z);y.kutu(.6,.1,.05,'#20303a',x,.85,z+.41);this.engel.push({x,z,r:.75})}
  // maket masası (kulenin önünde)
  y.it(-3.4,3,-68.6,-.5);y.kutu(1.7,.1,1.1,P.woodL,0,.8,0);for(const a of [-.7,.7])for(const b of [-.4,.4])y.kutu(.1,.8,.1,P.woodD,a,0,b);y.sil(.3,.34,.75,'#dcc49a',0,.9,0,{k:14});y.ekle(new T3.ConeGeometry(.33,.5,14),'#5d7480',0,1.9,0);y.cik();this.engel.push({x:-3.4,z:-68.6,r:1});
  // liman levhası
  y.kutu(.12,1.5,.12,P.woodD,-21,0,-2.6);{const l=yaziLevha('Liman',1.7,.6,P.woodL,'#3a2414',100);l.position.set(-21,1.75,-2.5);sc.add(l)}this.engel.push({x:-21,z:-2.6,r:.3});
  // iskele tahtası
  y.kutu(1.7,.1,3.2,P.woodL,-18.4,.32,.8,{r:[-.18,0,0]});for(let i=0;i<5;i++)y.kutu(1.7,.05,.1,P.woodD,-18.4,.32+i*.105,-.35+i*.6);
  sc.add(y.ag(3,MATD));sc.add(dipGolge(this.engel,U3.yuk));
  // karşı kıyı
  /* güneye bakınca soldan sağa: Üsküdar ve Kız Kulesi, Sarayburnu, Ayasofya, Sultanahmet, Yeni Cami, Süleymaniye, Galata Köprüsü */
  {const u=new Yigin(),A='#f0d6b4',B='#dcb893',C='#8d9aa6',R=seeded(8),st=new T3.SphereGeometry(1,28,10,0,TAU,0,Math.PI/2),T=[[-10,204,176,19,40],[-92,212,96,24,34],[72,206,70,15,32]],yk=(x,z)=>Math.max(0,...T.map(q=>{const a=(x-q[0])/q[2],b=(z-q[1])/q[4],k=1-a*a-b*b;return k>0?Math.sqrt(k)*q[3]-3:0}));
   for(const q of T)u.ekle(st,'#86a869',q[0],-3,q[1],{s:[q[2],q[3],q[4]]});u.kutu(330,2.2,3,'#cdb48c',-20,-1.6,160);
   const cami=(x,z,...q)=>{u.it(0,yk(x,z-12)*.8,0);uzakCami(u,x,z,...q);u.cik()};cami(34,186,.95,[[-13,-12],[13,-12],[-13,12],[13,12],[-20,26,.85],[20,26,.85]],'#e9dcc6','#cdbda4','#9aa6b0');cami(84,186,.9,[[-13,-12],[13,-12],[-13,13],[13,13]],'#e6a98c','#cf8f74','#98a2aa');cami(-24,170,.62,[[-12,12],[12,12]],A,B,C);cami(-88,188,1.08,[[-12,12],[12,12],[-12,-12,.8],[12,-12,.8]],A,B,C);
   for(let i=0;i<250;i++){const x=-176+R()*300,z=161+R()*30,h=yk(x,z),w=3.4+R()*3.6,b=2.6+R()*4.4;if([[34,186,22],[84,186,19],[-24,170,15],[-88,188,22]].some(q=>Math.hypot(x-q[0],(z-q[1])*.9)<q[2]))continue;if(x>104||i%4===3){R()>.45?selvi(u,x,h-1,z,1+R()*.7):fistik(u,x,h-1,z,1.1+R()*.6);continue}u.kutu(w,b+4,w*.8,['#f0d9b4','#e6b795','#f7ead0','#d8cfc0','#e9c6a4'][i%5],x,h-4,z,{g:.2});const c=new T3.ConeGeometry(1,1,4,1);c.rotateY(Math.PI/4);u.ekle(c,'#c2603f',x,h+b+.6,z,{s:[w/1.36,1.3,w*.8/1.36]});for(let k=0;k<3;k++)u.kutu(.5,.8,.1,'#6f8794',x-w*.28+k*w*.28,h+b*.45,z-w*.4-.04)}
   /* Sarayburnu ağaçları ve saray kulesi */for(let i=0;i<46;i++){const x=102+R()*34,z=172+R()*26,h=yk(x,z);if(h<=0)continue;R()>.5?selvi(u,x,h-1,z,1.2+R()*.8):fistik(u,x,h-1,z,1.2+R()*.6)}u.kutu(26,5,8,'#efe0c2',114,7,186);u.kutu(27,.8,9,'#93a0a8',114,12,186);u.kutu(5,13,5,'#efe0c2',112,8,184);u.ekle(new T3.ConeGeometry(3,8,8),'#8d9aa6',112,25,184);
   /* Üsküdar tepeleri ve Kız Kulesi */for(const q of [[238,96,96,30,70],[300,190,110,38,80],[210,190,60,16,50]])u.ekle(st,'#8fb07a',q[0],-3,q[1],{s:[q[2],q[3],q[4]]});for(let i=0;i<70;i++){const z=60+R()*110,x=168+R()*46+Math.abs(z-110)*.25,a=(x-238)/96,b=(z-96)/70,k=1-a*a-b*b;if(k<=.02)continue;const h=Math.sqrt(k)*30-3;if(i%3===0){selvi(u,x,h-1,z,1.2+R()*.7);continue}u.kutu(4,7,5,['#f0d9b4','#e6b795','#f7ead0'][i%3],x,h-3,z,{g:.2});u.kutu(4.6,.9,5.6,'#c2603f',x,h+4,z)}
   u.top(6,'#b7a789',118,-3.4,92,{k:14,k2:6,s:[1.5,.5,1]});u.kutu(9,3,6,'#f4e8cf',119,-.6,92);u.kutu(9.6,.6,6.6,'#b9543a',119,2.4,92);u.kutu(4,8.6,4,'#f7eedb',115.4,-.6,92);u.sil(1.7,1.7,2,'#f4e8cf',115.4,8,92,{k:10});u.ekle(new T3.ConeGeometry(2.2,4,10),'#7d8c97',115.4,12,92);u.sil(.08,.08,2.4,P.saf,115.4,14,92,{k:5});
   /* Galata Köprüsü */u.kutu(7,1.1,158,'#c9c2b4',-124,2.6,81);for(const k of [-3.4,3.4]){u.kutu(.25,.9,158,'#7f97a4',-124+k,3.7,81);for(let i=0;i<14;i++)u.sil(.09,.12,3.4,'#4b5a63',-124+k,3.6,8+i*11.4,{k:5})}for(let i=0;i<12;i++)u.kutu(6.4,4.6,2.4,'#b3a992',-124,-2,8+i*13.4);for(const z of [66,96])for(const k of [-3,3])u.kutu(2.4,5.4,3,'#ded3bb',-124+k,3.4,z);for(let i=0;i<9;i++)u.kutu(1.8,1.5,3.6,['#d9574a','#f6c12f','#ffffff','#3f86b8'][i%4],-124+(i%2?1.7:-1.7),3.7,16+i*15);
   const m=u.ag(0,MATD);sc.add(m)}
  // vapur
  {const v=new Yigin();v.kutu(15,1.6,4,'#23333c',0,-.6,0);v.kutu(14,1.7,3.7,'#fff',0,1,0);v.kutu(11,1.5,3.3,'#fbf4e4',-.4,2.7,0);v.kutu(14.05,.22,3.76,P.brick,0,1.2,0);for(let i=0;i<9;i++)v.kutu(.8,.7,3.8,'#4b6b7c',-5.8+i*1.45,1.75,0);v.sil(.8,.8,2.6,P.saf,0,4.2,0);v.sil(.82,.82,.6,'#22313b',0,6.4,0);this.vapur=v.ag(0);sc.add(this.vapur);const d=new Yigin();for(let i=0;i<4;i++)d.top(.6+i*.35,'#ffffff',-1.2-i*1.6,7.6+i*.8,0,{k:8,k2:6});const m=d.ag(0,new T3.MeshBasicMaterial({color:'#fff',transparent:true,opacity:.55}));this.vapur.add(m);const iz=new Yigin();for(const k of [-1,1])iz.kutu(26,.05,.7,'#ffffff',-17,.98,k*3.1,{r:[0,k*.13,0]});iz.kutu(20,.05,2.6,'#ffffff',-16,.96,0);const im=iz.ag(0,new T3.MeshBasicMaterial({color:'#fff',transparent:true,opacity:.42,depthWrite:false}));this.vapur.add(im)}
  this.yelkenli=[['#ffffff','#d9574a',-46,30,.55],['#fff3d6','#2f7f9c',36,38,-.42],['#ffe3a0','#6fae7a',78,64,-.5],['#ffffff','#c4533a',-88,74,.36]].map(([a,b,x,z,h])=>{const v=new Yigin();v.kap(.62,3,b,0,.1,0,{r:[0,0,Math.PI/2],s:[1,1,.9]});v.kutu(3.4,.14,1.1,P.woodL,0,.42,0);v.sil(.05,.07,5,P.woodD,.2,.4,0,{k:6});const yl=(P2,r)=>{const g=new T3.BufferGeometry();g.setAttribute('position',new T3.Float32BufferAttribute([...P2,...P2.slice(6),...P2.slice(3,6),...P2.slice(0,3)],3));g.computeVertexNormals();v.ekle(g,r)};yl([.1,1,0,.1,5.2,0,-2,1.1,.35],a);yl([.4,1,0,2.1,1.1,.25,.4,4.6,0],a);const m=v.ag(1);sc.add(m);return{m,x,z,h}});
  // trafik ışığı lambaları
  this.isik={yesil:false,t:0,k:[],y:[]};for(const [x,z,s] of [[2.2,-25.4,1],[8.8,-35.6,-1]]){for(const yy of [0,1]){for(const yon of [1,-1]){const m=new T3.Mesh(new T3.CircleGeometry(.14,16),new T3.MeshBasicMaterial({color:'#333'}));m.position.set(x,3.3-yy*.42,z+yon*.156);if(yon<0)m.rotation.y=Math.PI;sc.add(m);(yy?this.isik.y:this.isik.k).push(m)}}}
  // arabalar
  this.araba=[['#f6c12f',1,-60],['#d9574a',-1,20],['#3f86b8',1,-20],['#6fae7a',-1,64]].map(([c,yo,x],i)=>{const v=new Yigin();v.kap(.62,2.1,c,0,.72,0,{r:[0,0,Math.PI/2],s:[1,1,1.25]});v.kap(.52,.9,'#c9e6ee',-.15,1.28,0,{r:[0,0,Math.PI/2],s:[1,1,1.25]});v.kutu(1.5,.12,1.2,c,-.15,1.68,0);for(const a of [-1,1])for(const b of [-.72,.72]){v.sil(.33,.33,.22,'#26313a',a,.17,b,{r:[Math.PI/2,0,0],k:14});v.sil(.15,.15,.24,'#dfe5e8',a,.21,b,{r:[Math.PI/2,0,0],k:10})}for(const b of [-.45,.45]){v.top(.12,'#fff2bd',1.62,.75,b,{k:8,k2:6});v.top(.1,'#c4282b',-1.63,.75,b,{k:8,k2:6})}if(!i)v.kutu(.5,.2,.35,'#fff',-.15,1.8,0);const m=v.ag(1);sc.add(m);m.rotation.y=yo>0?0:Math.PI;return{m,yo,x,v:0,h:7+i*.7,z:yo>0?-28.4:-32.6}});
  // martılar ve güvercinler
  const kus=(c,s)=>{const g=new T3.Group(),b=new Yigin();b.top(.13,c,0,0,0,{k:9,k2:7,s:[.9,.85,1.9]});b.top(.09,c,0,.1,.22,{k:8,k2:6});b.ekle(new T3.ConeGeometry(.03,.1,5),P.saf,0,.09,.34,{r:[Math.PI/2,0,0]});b.kutu(.12,.03,.2,'#5b6870',0,0,-.3);g.add(b.ag(1));g.kn=[-1,1].map(k=>{const q=new Yigin();q.kutu(.5,.025,.2,c,k*.27,0,0);q.kutu(.2,.026,.16,'#5b6870',k*.6,0,-.02);const m=q.ag(0);m.position.y=.05;g.add(m);return m});g.scale.setScalar(s);sc.add(g);return g};
  this.marti=Array.from({length:7},(_,i)=>({g:kus('#ffffff',1.7),a:i*.9,r:12+i*4,y:7+i*1.1,h:.28+i*.02,cx:-8+i*4,cz:10}));
  this.guv=Array.from({length:9},(_,i)=>{const x=9.5+Math.cos(i*2.4)*(.8+i*.24),z=-9+Math.sin(i*2.4)*(.8+i*.2);return{g:kus(i%3?'#93a3ad':'#d5d9da',.95),x,z,x0:x,z0:z,y:0,a:i,u:0,vx:0,vz:0}});
  // ışıklı iz, işaret ve hedef halkası
  {const s=new T3.Shape();s.moveTo(-.24,-.12);s.lineTo(0,.16);s.lineTo(.24,-.12);s.lineTo(.24,.06);s.lineTo(0,.36);s.lineTo(-.24,.06);s.closePath();const q=new T3.ShapeGeometry(s);q.rotateX(-Math.PI/2);this.iz=new T3.InstancedMesh(q,new T3.MeshBasicMaterial({color:'#ffb61e',transparent:true,opacity:.95,depthWrite:false}),40);this.iz.frustumCulled=false;this.iz.count=0;this.iz.renderOrder=2;sc.add(this.iz)}
  {const m=new T3.Sprite(new T3.SpriteMaterial({map:doku(128,128,c=>{el(c,64,64,60,60,'#fff');el(c,64,64,52,52,P.saf);c.fillStyle=P.ink;c.font='bold 88px '+FONT;c.textAlign='center';c.textBaseline='middle';c.fillText('!',64,68)}),fog:false}));m.scale.setScalar(.85);this.unlem=m;sc.add(m);
   const h=new T3.Mesh(new T3.CylinderGeometry(.75,.75,5.5,24,1,true),new T3.MeshBasicMaterial({map:doku(8,64,c=>{const q=c.createLinearGradient(0,0,0,64);q.addColorStop(0,'rgba(255,205,90,0)');q.addColorStop(1,'rgba(255,190,60,.62)');c.fillStyle=q;c.fillRect(0,0,8,64)}),transparent:true,side:T3.DoubleSide,depthWrite:false,fog:false}));this.hale=h;sc.add(h);
   const tk=new T3.Mesh(new T3.RingGeometry(.28,.4,24),new T3.MeshBasicMaterial({color:'#fff',transparent:true,depthWrite:false}));tk.rotation.x=-Math.PI/2;tk.visible=false;this.tik=tk;sc.add(tk)}
  // sandıklar, çöpler, elde taşınanlar
  const san=new Yigin();san.kutu(.8,.62,.62,P.wood,0,0,0);for(const a of [-.34,.34])san.kutu(.1,.66,.66,P.woodL,a,-.01,0);san.kutu(.84,.09,.66,P.woodL,0,.55,0);san.top(.13,P.saf,0,.32,.32,{k:10,k2:8,s:[1,1,.4]});const sg=san.geo();
  this.sandik=[[-35,-38.4],[29,-38.4],[-17.2,-82],[-2.6,-80],[-7,-50]].map(([x,z])=>{const m=new T3.Mesh(sg,MAT);m.castShadow=true;m.position.set(x,YUK(x,z),z);sc.add(m);return{m,x,z}});
  const cp=[v=>{v.sil(.11,.11,.34,'#9ad0e6',0,0,0,{k:10});v.sil(.05,.09,.12,'#9ad0e6',0,.34,0,{k:8});v.sil(.055,.055,.06,'#3f7fc4',0,.45,0,{k:8})},v=>{v.ekle(new T3.IcosahedronGeometry(.2,0),'#fbf8ee',0,.18,0)},v=>{v.sil(.12,.12,.32,'#d8392f',0,0,0,{k:12});v.sil(.1,.1,.02,'#cfd6d9',0,.32,0,{k:12});v.sil(.122,.122,.1,'#fff',0,.11,0,{k:12})},v=>{for(let i=0;i<4;i++)v.kap(.045,.22,'#f7cf3a',Math.sin(i*1.57)*.13,.08,Math.cos(i*1.57)*.13,{r:[1.1,i*1.57,0]});v.top(.06,'#7a5a2a',0,.16,0,{k:7,k2:5})}].map(f=>{const v=new Yigin();f(v);return v.geo()});
  this.cop=Array.from({length:8},(_,i)=>{const m=new T3.Mesh(cp[i%4],MAT);m.castShadow=true;m.scale.setScalar(1.35);m.visible=false;sc.add(m);return{m}});
  this.simit=[0,1,2,3,4].map(st=>{const v=new Yigin(),col=['#f6e6c4','#f6e6c4','#c98a4a','#c98a4a','#b9702f'][st];if(!st)v.top(.18,col,0,0,0);else{v.hal(.2,.075,col,0,0,0,{k:22});if(st>2)for(let i=0;i<30;i++){const a=i*2.4;v.top(.018,'#fff0c4',Math.cos(a)*(.2+(i%3-1)*.03),Math.sin(a)*(.2+(i%3-1)*.03),.068*(i%2?1:-1),{k:5,k2:4})}}return v.ag(1)});
  {const v=new Yigin();v.sil(.3,.22,.34,'#c98d58',0,-.2,0,{k:14,g:.25});v.hal(.3,.035,'#8a5a33',0,.14,0,{r:[Math.PI/2,0,0]});v.sil(.27,.27,.02,'#6d4526',0,.06,0,{k:14});for(let i=0;i<4;i++)v.top(.09,['#9ad0e6','#fbf8ee','#d8392f','#f7cf3a'][i],Math.cos(i*1.6)*.13,.12,Math.sin(i*1.6)*.13,{k:7,k2:6});this.sepet=v.ag(1)}
  {const v=new Yigin();v.kutu(.34,.36,.2,'#6bab3c',0,-.36,0,{g:.2});v.hal(.09,.018,'#4d8a35',0,.02,0,{a:Math.PI});v.top(.08,'#e2574c',-.07,.02,0,{k:8,k2:6});v.top(.08,'#f7cf3a',.08,.02,0,{k:8,k2:6});this.poset=v.ag(1)}

  // kişiler
  const koy=(...a)=>this.koy(...a);
  koy('deniz',-8.5,-11.4,.2);koy('ela',12,-5.8,-.3);koy('zeynep',-21.8,-8.8,.5);koy('hasan',-31.6,-14.4,.2);koy('nine',6.6,-22.6,.1);koy('selin',-5.6,-68.2,-.1);koy('emily',14,-13.6,.1);
  this.yav=koy('yavuz',-12,-2.6,Math.PI);this.pus=koy('pusula',-13,-2,Math.PI);Object.defineProperty(this.pus.kok,'visible',{get:()=>false,set(){}}); // yol arkadaşı görünmez: Pusula artık yalnız konuşma penceresindeki pusuladır
  this.yav.kol[1].add(this.poset);this.poset.position.set(0,-.46,.02);this.yav.gov.add(this.sepet);this.sepet.position.set(0,.86,.42);this.simit.forEach(m=>{this.yav.gov.add(m);m.position.set(0,.95,.45)});
  // gezinenler
  this.yolcu=[['k1',-30,-37,1],['k2',22,-39.6,-1],['k3',30,-22.6,-1]].map(([w,x,z,d])=>{const k=koy(w,x,z,0);k.d=d;k.x0=x>0?x-14:x-6;k.x1=x>0?x+8:x+16;return k});
  for(const id of ['deniz','ela','zeynep','hasan','selin','emily'])this.engel.push({x:this.kisi[id].x,z:this.kisi[id].z,r:.55});
  // uçak bileti kulübesi
  {const v=new Yigin(),X=36,Z=-13.6;v.kutu(3.2,2.7,1.8,'#f6f3ea',X,0,Z,{g:.12});v.kutu(3.6,.2,2.4,'#e30a17',X,2.7,Z+.15);v.kutu(2.2,1.1,.1,'#8fd0e0',X,1.15,Z+.9);v.kutu(2.5,.12,.6,P.woodL,X,1.02,Z+1.05);v.kutu(3.24,.3,1.84,'#e30a17',X,.1,Z);
    v.it(X,3.75,Z+.1,-.5);v.kap(.3,1.9,'#ffffff',0,0,0,{r:[0,0,Math.PI/2+.12]});v.kutu(.7,.08,3.4,'#e9eef0',0,-.08,0);v.kutu(.45,.8,.08,'#e30a17',-1.15,-.05,0,{r:[0,0,.4]});v.kutu(.35,.06,1.2,'#e9eef0',-1.15,0,0);v.sil(.08,.1,.75,'#8b98a0',0,-.9,0,{k:8});for(let i=0;i<4;i++)for(const k of [-1,1])v.top(.055,'#4b6b7c',-.4+i*.3,.1,k*.28,{k:6,k2:5});v.cik();sc.add(v.ag(3));const l=yaziLevha('Uçak Bileti',2.6,.55,P.ink,'#ffe6a8',96);l.position.set(X,2.48,Z+.97);sc.add(l);this.kutuE(X-1.7,X+1.7,Z-1,Z+1.2,3)}
  this.dumanK=Canli.duman(sc,[[-26.6,2.9,-16.95,1.1],[13.6+4.2,8.6,-47.2,1],[-17.9,11.2,-47.2,1],[34.9,9.2,-47.2,1]]);this.yaprakK=Canli.yaprak(sc,34,['#e491b8','#f3b9d2','#cf6a9c','#9cca6c','#f2c25a']);
  this.izgara();this.gemi=null;this.hazir=true;this.boyut();this.sakla('istanbul')};
U3.koy=function(id,x,z,a){const k=kisiYap(id);k.x=x;k.z=z;k.a0=k.a=a;k.id=id;k.f=x;k.kok.position.set(x,YUK(x,z),z);k.kok.rotation.y=a;this.sc.add(k.kok);this.kisi[id]=k;return k};
/* ---------- Şehir değiştir: ilk girişte kurulur, ortak parçalar yeni sahneye taşınır ---------- */
const ALANLAR=['sc','engel','duvar','agac','kisi','fr','alan','yuk','sinir','ozelYer','cit'];
U3.sakla=function(id){const Y=this.yer[id]||(this.yer[id]={});for(const k of ALANLAR)Y[k]=this[k];this.simdi=id};
U3.sec=function(id){if(this.simdi===id)return;const Y=this.yer[id],{yavuz,pusula}=this.kisi;this.yh=-1;this.son=null;this.izP=null;this.mod=null;
  if(Y.sc){for(const k of ALANLAR)this[k]=Y[k];Object.assign(this,Y.oz);this.simdi=id}
  else{Object.assign(this,{sc:new T3.Scene(),engel:[],duvar:[],agac:[],kisi:{yavuz,pusula},alan:Y.alan,yuk:Y.yuk||(()=>0),sinir:Y.sinir,ozelYer:null,cit:null});this.sc.fog=new T3.Fog(Y.sis||'#fbdcb4',70,330);const once={...this};Y.kur.call(this,this.sc);Y.oz={};for(const k in this)if(this[k]!==once[k]&&!ALANLAR.includes(k)&&k!=='isikD')Y.oz[k]=this[k]; /* şehrin kendi parçaları: başka şehir aynı adı kullansa da geri gelince yerine konur */
   this.izgara();this.sakla(id)}
  [this.yarim,this.gunes,this.gunes.target,this.gok,this.bulut,this.iz,this.unlem,this.hale,this.tik,yavuz.kok,pusula.kok].forEach(o=>this.sc.add(o))};

U3.boyut=function(){const q=[1,.78,.62,.5][this.sev],k=clamp(Stage.k*(devicePixelRatio||1),.5,1.25)*q,w=Math.round(W*k),h=Math.round(H*k);if(this.r.domElement.width!==w){this.r.setPixelRatio(1);this.r.setSize(w,h,false)}};
U3.seviye=function(n){this.sev=clamp(n,0,3);const g=this.gunes;if(n>=1&&g.shadow.mapSize.x>1024){g.shadow.mapSize.set(1024,1024);if(g.shadow.map){g.shadow.map.dispose();g.shadow.map=null}}g.castShadow=n<3;uAyr.value=n<2?1:0;golgeler.forEach(m=>m.visible=n>=3||!!(m.parent&&m.parent.uzG));this.r.shadowMap.autoUpdate=this.r.shadowMap.needsUpdate=true;this.boyut()};

/* ================= YÜRÜME ALANI VE YOL ================= */
U3.sinir=[-42,-88,85,89]; // ızgaranın köşesi ve boyu
U3.serbest=function(x,z,gecit){
  const M=this.mod&&this.mod.alan;if(M&&!gecit&&(x<M[0]||x>M[1]||z<M[2]||z>M[3]))return false;
  let ic=false;for(const a of this.alan)if(x>a[0]-.002&&x<a[1]+.002&&z>a[2]-.002&&z<a[3]+.002){ic=true;break}
  if(!ic&&this.ozelYer)ic=this.ozelYer(x,z,gecit);
  if(!ic||this.cit&&this.cit(x,z))return false;
  for(const e of this.engel){if(e.k){if(x>e.k[0]-.3&&x<e.k[1]+.3&&z>e.k[2]-.3&&z<e.k[3]+.3)return false}else if((x-e.x)**2+(z-e.z)**2<(e.r+.3)**2)return false}
  return true};
U3.yoldaMi=z=>U3.simdi==='istanbul'&&z<-26.35&&z>-34.65;
U3.ozelYer=(x,z,gecit)=>x>=GECIT[0]-.35&&x<=GECIT[1]+.35&&z>=GECIT[2]-.6&&z<=GECIT[3]+.6&&(gecit||yesil()||U3.yoldaMi(U3.yav.z));
// çiçekli çit yalnızca geçitte açıktır
U3.cit=(x,z)=>(Math.abs(z+25.45)<.5||Math.abs(z+35.55)<.5)&&(x<GECIT[0]-.6||x>GECIT[1]+.6);
U3.izgara=function(){const[GX,GZ,NX,NZ]=this.sinir;this.fr=new Uint8Array(NX*NZ);for(let j=0;j<NZ;j++)for(let i=0;i<NX;i++)this.fr[j*NX+i]=this.serbest(GX+i,GZ+j,true)?1:0};
U3.hucre=function(x,z){const[GX,GZ,NX,NZ]=this.sinir;let b=-1,d=1e9;const ci=Math.round(x-GX),cj=Math.round(z-GZ);for(let R=0;R<7&&b<0;R++)for(let j=cj-R;j<=cj+R;j++)for(let i=ci-R;i<=ci+R;i++){if(i<0||j<0||i>=NX||j>=NZ||!this.fr[j*NX+i])continue;const q=(GX+i-x)**2+(GZ+j-z)**2;if(q<d){d=q;b=j*NX+i}}return b};
/* hedeften her yere uzaklık: yol, uzaklığı azalan komşuya inerek bulunur */
U3.yayil=function(h){const[,,NX,NZ]=this.sinir;const D=new Float32Array(NX*NZ).fill(1e9),kova=[[h]];D[h]=0;for(let b=0;b<kova.length;b++){const L=kova[b];if(!L)continue;for(let q=0;q<L.length;q++){const c=L[q],d0=D[c];if(Math.floor(d0*2)!==b)continue;const ci=c%NX,cj=(c/NX)|0;for(let dj=-1;dj<2;dj++)for(let di=-1;di<2;di++){if(!di&&!dj)continue;const i=ci+di,j=cj+dj;if(i<0||j<0||i>=NX||j>=NZ)continue;const n=j*NX+i;if(!this.fr[n]||(di&&dj&&(!this.fr[cj*NX+i]||!this.fr[j*NX+ci])))continue;const d=d0+(di&&dj?1.414:1);if(d<D[n]-1e-4){D[n]=d;const k=Math.floor(d*2);(kova[k]=kova[k]||[]).push(n)}}}}return D};
U3.yol=function(x,z,tx,tz){const[GX,GZ,NX,NZ]=this.sinir;const h=this.hucre(tx,tz);let c=this.hucre(x,z);if(h<0||c<0)return[];if(this.yh!==h){this.yh=h;this.yD=this.yayil(h)}const D=this.yD,P=[];if(D[c]>1e8)return[];let gd=0;while(c!==h&&gd++<400){const ci=c%NX,cj=(c/NX)|0;let b=-1,d=D[c];for(let dj=-1;dj<2;dj++)for(let di=-1;di<2;di++){const i=ci+di,j=cj+dj;if(i<0||j<0||i>=NX||j>=NZ)continue;const n=j*NX+i;if(di&&dj&&(!this.fr[cj*NX+i]||!this.fr[j*NX+ci]))continue;if(D[n]<d-1e-4){d=D[n];b=n}}if(b<0)break;c=b;P.push([GX+c%NX,GZ+((c/NX)|0)])}
  // gereksiz dönüşleri at
  const ac=(a,b)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.ceil(L/.35);for(let i=1;i<n;i++)if(!this.serbest(a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n,true))return false;return true};
  const S2=[];let a=[x,z],i=0;while(i<P.length){let k=i;while(k+1<P.length&&k-i<26&&ac(a,P[k+1]))k++;S2.push(P[k]);a=P[k];i=k+1}return S2};

/* ================= GÖREVLER: hedef, tek işaret ================= */
const enAz=L=>L.reduce((a,b)=>(S.q[b]||0)<(S.q[a]||0)?b:a,L[0]);
/* İstanbul bir kez bitince yol gemiyi, oradan da Mekke'yi gösterir */
const siradaki=()=>U3.yer[U3.simdi].sira();
/* gezilecek yer kaldıkça yol, biten görevleri değil yeni yeri gösterir */
const dunyaBitti=()=>!!S.sofra&&Object.keys(QUESTS).every(k=>k.startsWith('lon-')||S.q[k]); // son görevden sonra yol, büyük sofraya (uc-mektup.js) çıkar
const MERKEZ=[['mekke','Mekke’ye'],['medine','Medine’ye'],['semerkant','Semerkant’a'],['tokyo','Tokyo’ya'],['bagdat','Bağdat’a'],['kudus','Kudüs’e',['elhalil','gazze']],['sam','Şam’a'],['endulus','Endülüs’e',['elhamra']],['kasgar','Kaşgar’a'],['arakan','Arakan’a'],['turkistan','Türkistan’a'],['baykonur','Baykonur’a'],['tanri','Tanrı Dağları’na']];
const gemiyle=q=>q[0]==='mekke'||q[0]==='medine',yeniYer=()=>MERKEZ.find(q=>q[0]==='mekke'?MSIRA.some(k=>!S.q[k]):q[0]==='medine'?MEDSIRA.some(k=>!S.q[k]):[q[0],...q[2]||[]].some(y=>!yerBitti(y)));
U3.yer.istanbul={ad:'istanbul',sira:()=>SIRA.every(k=>S.q[k])&&!dunyaBitti()?null:enAz(SIRA),yolda(){const q=yeniYer();return q?`${q[1]} gitmek için ${gemiyle(q)?'gemiye':'uçağa'} git`:'İstanbul’u gez'}};
U3.hedef=function(){return this.mod?this.mod.hedef?this.mod.hedef():null:this.yer[this.simdi].hedef.call(this)};
U3.yer.istanbul.hedef=function(){const K=this.kisi,y=this.yav,yk=(x,z)=>Math.hypot(y.x-x,y.z-z);
  if(!Q){const id=siradaki();if(!id){const q=yeniYer();return q&&!gemiyle(q)?{x:36,z:-11.4,hale:1}:{x:-18.4,z:-1.2,hale:1}}const k=K[VEREN[id]];return{x:k.x,z:k.z,k,un:1}}
  const d=Q.data;switch(Q.id){
   case'ist-bayrak':{if(Q.miss>1){const p=this.direk.find(q=>q[0]===d.f);return{x:p[1],z:-5.4,hale:1}}return y.z<-11||y.x>9||y.x<-16?{x:-3.5,z:-6.6}:null}
   case'ist-cop':{if(!d.c)return null;const L=d.c.filter(c=>!c.al);if(!L.length){const b=this.kutu.slice().sort((a,b)=>yk(...a)-yk(...b))[0];return{x:b[0],z:b[1],hale:1}}const c=L.sort((a,b)=>yk(a.x,a.z)-yk(b.x,b.z))[0];return{x:c.x,z:c.z,hale:1}}
   case'ist-harita':return{x:K.zeynep.x,z:K.zeynep.z,k:K.zeynep,un:1};
   case'ist-simit':{if(d.st===4)return{x:K.deniz.x,z:K.deniz.z,k:K.deniz,un:1};if(Q.miss)return{x:this.tezgah[d.st],z:-15.2,hale:1};return y.z<-24||y.x>-22?{x:-31.5,z:-14}:null}
   case'ist-yasli':return{x:14.2,z:-41,hale:1};
   case'ist-kule':{if(!d.got)return null;if(d.got.length>4)return{x:K.selin.x,z:K.selin.z,k:K.selin,un:1};const s=this.sandik.map((q,i)=>({...q,i})).filter(q=>!d.got.includes(q.i)).sort((a,b)=>yk(a.x,a.z)-yk(b.x,b.z))[0];return{x:s.x,z:s.z,hale:1}}
   case'ist-ingilizce':return Object.keys(d.b||{}).length||(y.x>14&&y.z<-11&&y.z>-24)?null:{x:24,z:-13.6}}
  return null};

const Cop3={async talk(){const id='ist-cop';if(Q&&Q.id===id)return say('ela',Q.data.c.some(c=>!c.al)?'Çöpler rüzgârla kaçıyor! Peşlerinden koş, üstlerine gelince sepete girerler.':'Sepet doldu! Hepsini <b>yeşil kutuya</b> atalım.');
    if(!S.q[id])await talk('ela','Rüzgâr çöpleri denize uçuruyor, martılar zarar görecek! Yakalayalım mı?');else await say('ela','Rüzgâr yine esiyor. Çöpleri yakalayalım mı?');
    const c=[];for(let i=0;i<8;i++){let x,z,n=0;do{x=-8+Math.random()*36;z=-3-Math.random()*8}while(n++<60&&(!U3.serbest(x,z)||Math.hypot(x-U3.yav.x,z-U3.yav.z)<3||c.some(q=>Math.hypot(q.x-x,q.z-z)<3)));c.push({x,z,kac:i%2?1:2,vx:0,vz:0,h:0,al:0})}
    if(await begin(id,'ela','Kaçan çöpleri yakala: <b>0 / 8</b>',{c}))toast('Çöplerin üstüne koş!')},
  tik(dt,t){const D=Q.data,y=U3.yav;for(const c of D.c){if(c.al)continue;const dx=c.x-y.x,dz=c.z-y.z,d=Math.hypot(dx,dz);
      if(d<.85&&c.h<.7){c.al=1;Snd.pick();const n=D.c.filter(q=>q.al).length;objective(n<8?`Kaçan çöpleri yakala: <b>${n} / 8</b>`:'Sepet doldu! Hepsini <b>yeşil kutuya</b> at');continue}
      if(d<2.5&&c.kac>0&&c.h<=0){c.kac--;const a=Math.atan2(dz,dx)+(Math.random()-.5)*1.6;c.vx=Math.cos(a)*4.6;c.vz=Math.sin(a)*4.6;c.vy=3.4}
      if(c.vy!==undefined){c.h+=c.vy*dt;c.vy-=9*dt;const nx=c.x+c.vx*dt,nz=c.z+c.vz*dt;if(nz>-13&&nz<-1.6&&U3.serbest(nx,c.z))c.x=nx;else c.vx*=-1;if(nz>-13&&nz<-1.6&&U3.serbest(c.x,nz))c.z=nz;else c.vz*=-1;if(c.h<=0){c.h=0;c.vy=undefined}}}},
  async at(){if(!Q||Q.id!=='ist-cop')return say('pusula','Geri dönüşüm kutusu! Çöplerimizi buraya atarız.');if(Q.data.c.some(c=>!c.al))return say('pusula','Önce kalan çöpleri de yakalayalım.');Snd.good();await say('ela','Yaşasın, sahil tertemiz! Martılar da sana teşekkür ediyor.');await finish('ist-cop')}};
const Nine3={async talk(){const id='ist-yasli';if(Q&&Q.id===id)return say('nine','Evim yolun karşısında, <b>kırmızı kapılı</b> ev. Beraber yürüyelim yavrum.');
    if(!S.q[id])await talk('nine','Ah evladım, poşetim ağır, evim de yolun karşısında…');else await say('nine','Yine sen mi geldin güzel evladım? Beraber yürüyelim mi?');
    U3.nineEve();if(await begin(id,'nine','Nineyi <b>kırmızı kapılı</b> evine götür',{iz:[]})){Snd.pick();toast('Poşet sende. Ninenin hızında yürü.')}},
  async var(){await say('nine','Allah senden razı olsun yavrum!');while(await choose('nine','Otobüste yaşlı birini ayakta görürsen ne yaparsın?',['Yerimi veririm','Görmemiş gibi yaparım'])!==0){Snd.hint();await say('nine','Ben ayakta çok yoruluyorum evladım. Bir daha düşün.')}Snd.good();await finish('ist-yasli');U3.nineEvde=1}};
U3.nineEve=function(){const n=this.yer.istanbul.kisi.nine;n.x=6.6;n.z=-22.6;n.a=n.a0;this.nineEvde=0};

/* ================= SAHNE ================= */
if(U3.q.get('eski')!=='1')SCN.istanbul=()=>{
  U3.sec('istanbul');const K=U3.kisi,E=[],k=(id,act)=>E.push(U3.kisiEnt(id,act));
  k('deniz',()=>Flags.talk('istanbul'));k('ela',()=>Cop3.talk());k('zeynep',()=>MapQ.talk('istanbul'));k('hasan',()=>Simit.talk());k('nine',()=>Nine3.talk());k('emily',()=>Market.talk());
  k('selin',async()=>{const y=!Q||Q.id!=='ist-kule';await Puzzle.talk('istanbul');if(y&&Q&&Q.id==='ist-kule')objective('Parlayan sandıkları topla: <b>0 / 5</b>')});
  for(const w of ['k1','k2','k3'])k(w,()=>say(w,pick(['Selamün aleyküm! İstanbul’a hoş geldin.','Merhaba! Galata Kulesi’ni gördün mü? Şu sokağın sonunda.','Yolu hep yaya geçidinden geçelim.'])));
  U3.direk.forEach(([id,x])=>E.push({x,z:-5.4,r:1.5,label:'Bayrağa bak',flag:id,act:()=>Flags.look(id)}));
  STALL.forEach((s,i)=>E.push({x:17.5+i*4.4,z:-15.2,r:1.7,label:s.lab,stall:s.id,act:()=>Market.stall(s)}));
  ['Hamura bak','Pekmezli suya bak','Susama bak','Fırına bak'].forEach((l,i)=>E.push({x:U3.tezgah[i],z:-15.3,r:1.45,label:l,ist:i,act:()=>Simit.at(i)}));
  U3.kutu.forEach(([x,z])=>E.push({x,z,r:1.8,label:'Çöp kutusu',bin:1,on:()=>true,act:()=>Cop3.at()}));
  U3.sandik.forEach((s,i)=>E.push({x:s.x,z:s.z,r:1.8,label:'Sandığı al',san:i,on:()=>!!(Q&&Q.id==='ist-kule'&&Q.data.got&&!Q.data.got.includes(i)),act:async()=>{await Puzzle.take('istanbul',i);if(Q.data.got.length<5)objective(`Parlayan sandıkları topla: <b>${Q.data.got.length} / 5</b>`)}}));
  E.push({x:36,z:-11.4,r:2.1,label:'Uçağa bin',ucak:1,act:otobusSor(['Kudüs, Gazze, El Halil →',otobusSor(['Kudüs’e uç',()=>ucakla('kudus','istanbul')],['Gazze’nin hikâyesine',()=>otobusle('gazze')],['El Halil’e git',()=>otobusle('elhalil')])],['Şam’a uç',()=>ucakla('sam','istanbul')],['Bağdat’a uç',()=>ucakla('bagdat','istanbul')],['Medine’ye uç',()=>ucakla('medine','istanbul')],['Orta Asya →',otobusSor(['Semerkant’a uç',()=>ucakla('semerkant','istanbul')],['Kaşgar’a uç',()=>ucakla('kasgar','istanbul')],['Türkistan’a uç',()=>ucakla('turkistan','istanbul')],['🐎 Tanrı Dağları’na uç',()=>ucakla('tanri','istanbul')],['🚀 Baykonur’a uç',()=>ucakla('baykonur','istanbul')])],['Daha uzak yerler →',otobusSor(['Tokyo’ya uç',()=>ucakla('tokyo','istanbul')],['Arakan’a uç',()=>ucakla('arakan','istanbul')],['Endülüs’e uç',()=>ucakla('endulus','istanbul')])])});
  E.push({x:-18.4,z:-1.2,r:1.9,label:'Gemiye bin',gemi:1,act:otobusSor(['Mekke’ye git',async()=>{await U3.yukle('mekke');Game.enter('mekke','gemi');await arrive('mekke')}],['Medine’ye git',()=>medineyeGit()],['Gemiye bin',()=>Game.enter('gemi','iskele')])},{x:-10,z:-70.4,r:2,label:'Kuleye bak',act:()=>say('pusula','Galata Kulesi! Evliya Çelebi, Hezârfen Ahmed Çelebi’nin buradan kanat takıp uçtuğunu anlatır.')},{x:3.4,z:-10.4,r:1.5,label:'Çeşmeye bak',act:()=>say('pusula','Eskiden hayırsever insanlar herkes su içsin diye çeşme yaptırırdı. Buna <b>sadaka-i cariye</b> denir.')});
  return U3.sahne({city:1,start:[-12,-2.6],at:{gemi:[-16.6,-2.6]},ents:E,giris(){U3.nineEve();U3.gemiKur()}})};
U3.kisiEnt=function(id,act,o){const k=this.kisi[id];return Object.assign({kk:k,get x(){return k.x},get z(){return k.z},r:2.1,who:id,label:CAST[id].name+' ile konuş',act},o)};
U3.sahne=o=>({uc:1,w:W,b:[0,0,0,0],yon:0,
    hints:`<span>${g('MOVE')} Yürü</span><span>${g('A')} Konuş / zıpla</span><span>${g('START')} Menü</span>`,
    onEnter(){U3.gir(o.yon||0);o.giris&&o.giris();hud()},action(a){if(a==='Y'){U3.yawH=U3.yav.a+Math.PI;return true}if(a==='A'&&!Game.near&&U3.ziplaT<0){U3.ziplaT=0;Snd.tone(420,0,.14,.04,'triangle',760);return true}},
    update(dt){U3.guncelle(dt)},draw(){},...o});
{const v=Vesv.gez;Vesv.gez=function(sc,id){if(!sc.uc)v.call(this,sc,id)}}
U3.gir=function(yon){const p=Game.pl,y=this.yav;this.mod=null;this.kon=null;y.x=p.x;y.z=p.y;y.a=Math.PI+yon;y.v=0;y.faz=0;this.pus.x=p.x-1;this.pus.z=p.y+.6;this.yaw=yon;this.yawH=null;this.kp=null;this.izT=0;this.son=null};
U3.gemiKur=function(){const k=JSON.stringify([S.up.boya,S.up.yelken]);if(this.gemi&&this.gemiK===k)return;const sc=this.yer.istanbul.sc;if(this.gemi)sc.remove(this.gemi);this.gemiK=k;this.gemi=gemiYap(S.up);this.gemi.position.set(-25,-.75,4.2);this.gemi.rotation.y=0;sc.add(this.gemi)};
const aci=(a,b)=>{let d=(b-a)%TAU;if(d>Math.PI)d-=TAU;if(d<-Math.PI)d+=TAU;return d};

U3.guncelle=function(dt){
  const y=this.yav,t=Game.t,M=this.mod,Y=this.yer[this.simdi],can=!UI.top()&&(!Game.busy||!!(M&&M.yuru));let vx=0,vz=0;
  const fx=-Math.sin(this.yaw),fz=-Math.cos(this.yaw),rx=-fz,rz=fx;
  if(can){
    if(Input.x||Input.y){vx=rx*Input.x-fx*Input.y;vz=rz*Input.x-fz*Input.y;Game.path=null;Game.goal=null}
    else if(M&&M.ileri&&(Input.aHeld||Input.dev==='mouse'&&Input.mouse.down)){const q=M.ileri();vx=q[0];vz=q[1]}
    else if(Game.path&&Game.path.length){const q=Game.path[0],dx=q[0]-y.x,dz=q[1]-y.z,d=Math.hypot(dx,dz);if(d<.35)Game.path.shift();else{vx=dx/d;vz=dz/d}}
    else if(Game.path){const e=Game.goal;Game.path=null;Game.goal=null;if(e&&this.uzak(e)<e.r+.6)return Game.use(e)}}
  let hiz=6;if(M&&M.hiz)hiz=M.hiz();if(Y.once){const q=Y.once.call(this,vx,vz,t);if(q){hiz=q[0];if(q[1])vx=vz=0}}
  const n=Math.hypot(vx,vz),ox=y.x,oz=y.z;
  if(n>.05){const h=hiz*dt,X=y.x+vx*h,Z=y.z+vz*h;if(this.serbest(X,Z)){y.x=X;y.z=Z}else if(this.serbest(X,y.z))y.x=X;else if(this.serbest(y.x,Z))y.z=Z;else{/* önü kapalıysa en yakın açık yana doğru kay */const s=.75*h;kay:for(const q of [s,.35,.7,1.05])for(const k of [1,-1]){const X2=y.x-vz*s*k,Z2=y.z+vx*s*k,X3=y.x-vz*q*k,Z3=y.z+vx*q*k;if(this.serbest(X2,Z2)&&this.serbest(X3,Z3)&&this.serbest(X3+vx*.5,Z3+vz*.5)){y.x=X2;y.z=Z2;break kay}}}
    y.a+=aci(y.a,Math.atan2(vx,vz))*(1-Math.pow(.0002,dt))}
  if(M&&!UI.top())M.tik(dt,t);
  if(!(M&&!M.yuru)&&!this.serbest(y.x,y.z)){for(let k=1;k<30;k++){let ok=0;for(let a=0;a<8;a++){const X=y.x+Math.cos(a*.785)*k*.2,Z=y.z+Math.sin(a*.785)*k*.2;if(this.serbest(X,Z)){y.x=X;y.z=Z;ok=1;break}}if(ok)break}}
  const yol=Math.hypot(y.x-ox,y.z-oz);y.v=lerp(y.v||0,dt?Math.min(1,yol/dt/hiz):0,1-Math.pow(.0005,dt));const w0=Math.sin(y.faz);y.faz+=yol*2.15;if(w0*Math.sin(y.faz)<0&&yol>.001&&this.ziplaT<0&&!Y.sessiz)Snd.step();
  if(this.ziplaT>=0){this.ziplaT+=dt;if(this.ziplaT>(Y.zip?Y.zip[0]:.55))this.ziplaT=-1}
  Game.pl.x=y.x;Game.pl.y=y.z;Game.pl.moving=y.v>.1;
  // kamera yönü: yana gidince yavaşça arkaya geçer; sağ çubuk da döndürür
  let sag=0;try{const pd=navigator.getGamepads()[Input.pad];if(Input.pad!==null&&pd&&pd.mapping==='standard'&&Math.abs(pd.axes[2])>.25)sag=pd.axes[2]}catch(e){}
  if(can){if(sag){this.yaw-=sag*2.4*dt;this.yawH=null}else if(Input.x&&n>.05)this.yaw-=Input.x*1.15*dt;else if(Game.path&&n>.05){const f=aci(this.yaw,y.a+Math.PI);if(Math.abs(f)<2.4)this.yaw+=f*(1-Math.pow(.35,dt))}
    if(this.yawH!==null){const f=aci(this.yaw,this.yawH);this.yaw+=f*(1-Math.pow(.004,dt));if(Math.abs(f)<.02||Input.x)this.yawH=null}}
  // yakındaki şey
  let nb=null,nd=1e9;if(can&&!M&&this.ziplaT<0)for(const e of Game.sc.ents){if(e.on&&!e.on())continue;const d=this.uzak(e);if(d<e.r&&d/e.r<nd){nd=d/e.r;nb=e}}Game.near=nb;
  if(Y.adim)Y.adim.call(this,dt,t,can)};
/* yalnız İstanbul: ninenin hızı, trafik ışığı, kaçan çöpler */
U3.yer.istanbul.hava={gok:['#ffe9c8','#a8def2','#3a9ade'],yarim:['#d9efff','#d2b48c',1.5],gunes:['#ffeabf',2.85],bulut:1,bulutR:'#a9b6c6'};
U3.yer.istanbul.once=function(vx,vz,t){const y=this.yav,nine=this.kisi.nine;if(!Q||Q.id!=='ist-yasli')return null;const dx=y.x-nine.x,dz=y.z-nine.z,d=Math.hypot(dx,dz);let dur=0;if(d>5&&vx*dx+vz*dz>0){dur=1;if(t-(this.mes||0)>3){this.mes=t;Snd.hint();toast('Nine geride kaldı. Biraz bekleyelim.',2200)}}return[3.5,dur]};
U3.yer.istanbul.adim=function(dt,t,can){
  const y=this.yav,nine=this.kisi.nine,yasli=Q&&Q.id==='ist-yasli';
  // ışık: çocuk geçide gelince kısa bekleyişten sonra yeşil
  const I=this.isik,yak=y.x>.5&&y.x<10.5&&y.z<-22.6&&y.z>-38.6,nyol=yasli&&this.yoldaMi(nine.z);
  if(!I.yesil){I.t=yak?I.t+dt:0;if(yak&&I.t<.1&&can)toast('Kırmızı yandı! Kaldırımda bekleyelim.',2400);if(I.t>3){I.yesil=true;I.t=0;Snd.good();toast('Yeşil yandı! Sağa sola bak, geç.',2200)}}
  else{I.t=yak||nyol||this.yoldaMi(y.z)?0:I.t+dt;if(I.t>1.5){I.yesil=false;I.t=0}}
  if(yasli){// nine, Yavuz Selim'in ayak izini sürer
    const iz=Q.data.iz,sn=iz[iz.length-1];if(!sn||Math.hypot(sn[0]-y.x,sn[1]-y.z)>.5)iz.push([y.x,y.z]);const d=Math.hypot(y.x-nine.x,y.z-nine.z);nine.yv=0;
    if(d>1.7&&iz.length){const q=iz[0],a=q[0]-nine.x,b=q[1]-nine.z,L=Math.hypot(a,b);if(L<.4)iz.shift();else{const h=Math.min(L,3.1*dt);nine.x+=a/L*h;nine.z+=b/L*h;nine.a+=aci(nine.a,Math.atan2(a,b))*(1-Math.pow(.01,dt));nine.yv=1;nine.faz=(nine.faz||0)+h*2.9}}
    if(can&&nine.z<-37.5&&Math.hypot(y.x-14.2,y.z+41)<3.2&&Math.hypot(nine.x-14.2,nine.z+41)<5)Game.run(()=>Nine3.var())}
  else{nine.yv=0;if(!this.nineEvde&&!Game.busy&&(nine.x!==6.6||nine.z!==-22.6))this.nineEve();if(this.nineEvde&&Math.hypot(y.x-nine.x,y.z-nine.z)>22)this.nineEve()}
  if(Q&&Q.id==='ist-cop'&&Q.data.c&&can)Cop3.tik(dt,t);
};
U3.uzak=function(e){return Math.hypot(this.yav.x-e.x,this.yav.z-e.z)};
/* fareyle: önce kişilere, sonra yere bak */
{const eski=Game.click;Game.click=function(p){if(!this.sc||!this.sc.uc)return eski.call(this,p);const M=U3.mod;if(M){if(M.tikla)M.tikla(p);else if(M.A)M.A();else if(M.yuru)U3.yere(p);return}if(this.busy||!this.started)return;let iyi=null,bd=1;
  for(const e of this.sc.ents){if(e.on&&!e.on())continue;for(const h of [.4,1.1,e.flag?5:1.7]){const v=new T3.Vector3(e.x,YUK(e.x,e.z)+h,e.z).project(U3.cam);if(v.z>1)continue;const uz=U3.cam.position.distanceTo(_v.set(e.x,YUK(e.x,e.z)+1,e.z)),d=Math.hypot((v.x+1)*960-p.x,(1-v.y)*540-p.y)/clamp(720/uz,26,110);if(d<bd){bd=d;iyi=e}}}
  if(iyi){if(U3.uzak(iyi)<iyi.r)return this.use(iyi);U3.git(iyi.x,iyi.z,iyi);return}
  U3.yere(p)}}
U3.isin=p=>{const r=new T3.Raycaster();r.setFromCamera(new T3.Vector2(p.x/960-1,1-p.y/540),U3.cam);return r.ray};
U3.yere=p=>{const r=U3.isin(p),o=r.origin,d=r.direction;let son=60;for(let q=1;q<60;q+=.4)if(o.y+d.y*q<=YUK(o.x+d.x*q,o.z+d.z*q)){son=q;break}
  // ulaşılamayan yere tıklanırsa ışın boyunca geriye doğru ilk yürünebilir yer
  for(let q=son;q>4;q-=1){const x=o.x+d.x*q,z=o.z+d.z*q,M=U3.mod&&U3.mod.alan;if(M&&(x<M[0]||x>M[1]||z<M[2]||z>M[3]))continue;if(U3.serbest(x,z,true)&&U3.yol(U3.yav.x,U3.yav.z,x,z).length){U3.git(x,z,null);return}}};
U3.git=function(x,z,e){const P=this.yol(this.yav.x,this.yav.z,x,z);if(!e&&this.serbest(x,z,true)&&P.length)P[P.length-1]=[x,z];if(!P.length&&!e)return;Game.path=P;Game.goal=e;this.tik.position.set(x,YUK(x,z)+.05,z);this.tikT=0;this.tik.visible=!e};
addEventListener('mousedown',e=>{if(e.button===0&&e.target.id==='gl'&&!UI.top())Game.click(Stage.pt(e))});

/* ================= ÇİZİM ================= */
U3.canlandir=function(dt,t){
  const K=this.kisi,y=this.yav,c=this.pus,kn=UI.top()&&/dlg/.test(UI.top().el.className);uZaman.value=t;
  // Yavuz Selim
  const tasi=!!(Q&&(((Q.id==='ist-simit'||Q.id==='mek-zemzem')&&Q.hold)||(Q.id==='ist-cop'&&Q.data.c)))||!!(this.mod&&this.mod.tasi&&this.mod.tasi()),ZP=this.yer[this.simdi].zip||[.55,1.05],zy=this.ziplaT>=0?Math.max(0,Math.sin(this.ziplaT/ZP[0]*Math.PI))*ZP[1]:0;y.kok.position.set(y.x,YUK(y.x,y.z)+zy,y.z);y.kok.rotation.y=y.a;oynat(y,t,y.v||0,y.faz||0,{tasi,salla:t<(this.selamT||0)});if(zy){y.kol[0].rotation.z=-1.5;y.kol[1].rotation.z=1.5}
  this.sepet.visible=!!(Q&&Q.id==='ist-cop'&&Q.data.c);this.poset.visible=!!(Q&&Q.id==='ist-yasli');this.simit.forEach((m,i)=>m.visible=!!(Q&&Q.id==='ist-simit'&&Q.hold&&i===Q.data.st));
  // Pusula arkadan koşar
  {const hx=y.x-Math.sin(y.a)*1.15+Math.cos(y.a)*.55,hz=y.z-Math.cos(y.a)*1.15-Math.sin(y.a)*.55,a=hx-c.x,b=hz-c.z,L=Math.hypot(a,b);let v=0;if(L>.35){v=Math.min(L,(L>4?11:6.4)*dt);c.x+=a/L*v;c.z+=b/L*v;c.a+=aci(c.a,Math.atan2(a,b))*(1-Math.pow(.001,dt))}c.v=lerp(c.v||0,v/(dt||1)>1.2?1:0,1-Math.pow(.001,dt));c.faz=(c.faz||0)+v*4.2;c.kok.position.set(c.x,YUK(c.x,c.z),c.z);c.kok.rotation.y=c.a;oynatKedi(c,t,c.v,c.faz)}
  const hd=this.son;
  for(const id in K){const k=K[id];if(k===y||k===c)continue;let yv=k.yv||0;if(k.d&&Game.near?.kk!==k){k.x+=k.d*1.25*dt;if(k.x>k.x1)k.d=-1;if(k.x<k.x0)k.d=1;k.a+=aci(k.a,k.d>0?Math.PI/2:-Math.PI/2)*(1-Math.pow(.02,dt));yv=.6;k.faz=(k.faz||0)+dt*4.2}
    const d=Math.hypot(y.x-k.x,y.z-k.z);if(!yv)k.a+=aci(k.a,d<5?Math.atan2(y.x-k.x,y.z-k.z):k.a0)*(1-Math.pow(.06,dt));k.kok.position.set(k.x,YUK(k.x,k.z),k.z);k.kok.rotation.y=k.a;oynat(k,t,yv,k.faz||0,{f:k.f,salla:hd&&hd.un&&hd.k===k&&d>3&&d<16&&!kn})}
  this.bulut.rotation.y=t*.0035;const Y=this.yer[this.simdi];if(Y.oynat)Y.oynat.call(this,dt,t);
  // kamerayla çocuk arasına giren ağaç saydamlaşır
  for(const a of this.agac){const C=this.cam.position,dx=y.x-C.x,dz=y.z-C.z,L=dx*dx+dz*dz||1,s=clamp(((a.x-C.x)*dx+(a.z-C.z)*dz)/L,0,1),d=Math.hypot(C.x+dx*s-a.x,C.z+dz*s-a.z),on=Game.sc&&d<1.9*a.s&&Math.hypot(a.x-y.x,a.z-y.z)>.2,m=a.m.material,o=lerp(m.opacity,on?.06:1,1-Math.pow(.01,dt));m.opacity=o>.99?1:o;const sf=m.opacity<1;if(m.transparent!==sf){m.transparent=sf;m.depthWrite=!sf;m.needsUpdate=true}}
};
U3.yer.istanbul.oynat=function(dt,t){
  const y=this.yav;
  // gemi, vapur, bulut, kuşlar
  const ay=uAyr.value>.5;this.dumanK(t).visible=ay;this.yaprakK(t,y.x-Math.sin(this.yaw)*5,y.z-Math.cos(this.yaw)*5,YUK(y.x,y.z)).visible=ay&&!!Game.sc;for(const v of this.yelkenli){const G=130,x=((v.x+t*v.h+G)%(2*G)+2*G)%(2*G)-G;v.m.position.set(x,-1.15+Math.sin(t*1.1+v.x)*.1,v.z);v.m.rotation.set(Math.sin(t*.8+v.z)*.05,v.h<0?Math.PI:0,Math.sin(t*1.2+v.x)*.03)}
  if(this.gemi){this.gemi.position.y=-.75+Math.sin(t*.9)*.09;this.gemi.rotation.x=Math.sin(t*.7)*.018;this.gemi.rotation.z=Math.sin(t*.55)*.008}this.vapur.position.set(((t*2.4)%200)-100,-1.1+Math.sin(t)*.08,52);
  for(const m of this.marti){const a=m.a+t*m.h;m.g.position.set(m.cx+Math.cos(a)*m.r,m.y+Math.sin(t+m.a)*.6,m.cz+Math.sin(a)*m.r*.7);m.g.rotation.set(0,-a,-.25);const f=Math.sin(t*6+m.a)*.5*(Math.sin(t*.8+m.a)>-.2?1:.1);m.g.kn[0].rotation.z=-f;m.g.kn[1].rotation.z=f}
  for(const u of this.guv){const d=Math.hypot(u.x-y.x,u.z-y.z);if(!u.u&&d<2.6&&y.v>.2){u.u=.01;const a=Math.atan2(u.z-y.z,u.x-y.x)+(Math.random()-.5);u.vx=Math.cos(a)*4;u.vz=Math.sin(a)*4}
    if(u.u){u.u+=dt;if(u.u<3){u.y=Math.min(7,u.y+dt*3.6);u.x+=u.vx*dt;u.z+=u.vz*dt;u.dn=Math.atan2(u.vx,u.vz)}else if(u.u>6){const a=u.x0-u.x,b=u.z0-u.z,L=Math.hypot(a,b);if(L>.1){const h=Math.min(L,6*dt);u.x+=a/L*h;u.z+=b/L*h;u.dn=Math.atan2(a,b)}u.y=Math.min(u.y,L*.6);if(L<=.1){u.u=0;u.y=0}}const f=Math.sin(t*22+u.a)*1;u.g.kn[0].rotation.z=-f;u.g.kn[1].rotation.z=f;u.g.rotation.set(0,u.dn||0,0)}
    else{u.g.kn[0].rotation.set(0,0,1.25);u.g.kn[1].rotation.set(0,0,-1.25);u.g.rotation.set(Math.sin(t*3+u.a*2)>.55?.6:0,u.a+Math.sin(t*.4+u.a)*.8,0)}u.g.position.set(u.x,u.y+.14,u.z)}
  // arabalar: yeşilde geçidin önünde durur
  for(const a of this.araba){const dur=a.yo>0?1.2:9.8,uz=(dur-a.x)*a.yo;let h=a.h;if((yesil()||this.isik.t>1.2||this.yoldaMi(y.z))&&uz>-1.5&&uz<13)h=uz<2.2?0:a.h*(uz-2.2)/10.8;
    for(const b of this.araba)if(b!==a&&b.yo===a.yo){const f=(b.x-a.x)*a.yo;if(f>0&&f<9)h=Math.min(h,Math.max(0,(f-4.4)*1.6))}a.v=lerp(a.v,h,1-Math.pow(.02,dt));a.x+=a.v*a.yo*dt;if(a.x*a.yo>72)a.x=-72*a.yo;a.m.position.set(a.x,-.14,a.z)}
  {const g2=yesil();this.isik.k.forEach(m=>m.material.color.set(g2?'#4a2222':'#ff4433'));this.isik.y.forEach(m=>m.material.color.set(g2?'#3df07f':'#1f4a30'))}
  // sandıklar ve çöpler
  this.sandik.forEach((s,i)=>{s.m.visible=!!(Q&&Q.id==='ist-kule'&&Q.data.got&&!Q.data.got.includes(i));s.m.position.y=YUK(s.x,s.z)+.12+Math.abs(Math.sin(t*2.4+i))*.16;s.m.rotation.y=t*.7+i});
  this.cop.forEach((o,i)=>{const q=Q&&Q.id==='ist-cop'&&Q.data.c&&Q.data.c[i];o.m.visible=!!(q&&!q.al);if(o.m.visible){o.m.position.set(q.x,.05+Math.max(0,q.h),q.z);o.m.rotation.set(q.h>0?t*7:1.35,i+(q.h>0?t*5:Math.sin(t*2+i)*.3),0)}});
};
U3.isaret=function(dt,t){
  const y=this.yav,gor=!!Game.sc&&!UI.top()&&(!Game.busy||!!this.mod);this.izT-=dt;if(gor&&this.izT<=0){this.izT=.3;this.son=this.hedef();this.izP=null;if(this.son){const P=[[y.x,y.z],...this.yol(y.x,y.z,this.son.x,this.son.z)],N=[];let art=1.5;for(let i=0;i+1<P.length;i++){const a=P[i],b=P[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]);let s=art;while(s<L){N.push([a[0]+(b[0]-a[0])*s/L,a[1]+(b[1]-a[1])*s/L,Math.atan2(b[0]-a[0],b[1]-a[1])]);s+=1.15}art=s-L}this.izP=N.slice(0,40)}}
  const h=this.son;this.unlem.visible=!!(gor&&h&&h.un&&Game.near?.kk!==h.k);if(this.unlem.visible){const d=this.cam.position.distanceTo(_v.set(h.k.x,2,h.k.z));this.unlem.scale.setScalar(clamp(d*.058,.75,2.6));this.unlem.position.set(h.k.x,YUK(h.k.x,h.k.z)+h.k.boy+.75+Math.sin(t*3)*.12+d*.012,h.k.z)}
  this.hale.visible=!!(gor&&h&&(h.un||h.hale));if(this.hale.visible){const X=h.k?h.k.x:h.x,Z=h.k?h.k.z:h.z;this.hale.position.set(X,YUK(X,Z)+2.75,Z);this.hale.material.opacity=(.42+Math.sin(t*3)*.12)*clamp((Math.hypot(y.x-X,y.z-Z)-1.5)/4,0,1)}
  const N=gor&&this.izP||[];this.iz.count=N.length;N.forEach((q,i)=>{const s=1.15+.5*Math.max(0,Math.sin(i*.75-t*6));_m.compose(_v.set(q[0],YUK(q[0],q[1])+(this.yoldaMi(q[1])?-.06:.05),q[1]),_q.setFromEuler(_e.set(0,q[2]+Math.PI,0)),new T3.Vector3(s,1,s));this.iz.setMatrixAt(i,_m)});this.iz.instanceMatrix.needsUpdate=true;
  if(this.tik.visible){this.tikT+=dt;this.tik.scale.setScalar(1+this.tikT*2);this.tik.material.opacity=1-this.tikT*1.6;if(this.tikT>.6)this.tik.visible=false}};
U3.kamera=function(dt,t){
  const M=this.mod,c=this.cam,y=this.yav,ust=UI.top(),dlg=ust&&/dlg/.test(ust.el.className),h0=YUK(y.x,y.z);let px,py,pz,bx,by,bz,hz=.0008;
  if(!Game.sc){const a=Math.sin(t*.09)*.32;px=-3+Math.sin(a)*26;pz=11;py=5.2;bx=-15;by=5.2;bz=-30;this.kp=null}
  else{const k=dlg&&Game.busy&&this.kon&&Math.hypot(y.x-this.kon.x,y.z-this.kon.z)<5&&this.kon;if(M&&M.kam){[px,py,pz,bx,by,bz]=M.kam(t)}else if(k){// konuşma: ikisi de kadrajda, başlar üst yarıda
      const mx=(y.x+k.x)/2,mz=(y.z+k.z)/2,a=Math.atan2(k.x-y.x,k.z-y.z);let s=a+Math.PI/2;if(Math.abs(aci(s,this.yaw))>Math.PI/2)s-=Math.PI;const boy=k.boy||1.7,dolu=q=>[.3,.6,1].some(f=>{const X=mx+Math.sin(q)*4.3*f,Z=mz+Math.cos(q)*4.3*f;return this.duvar.some(d=>X>d[0]&&X<d[1]&&Z>d[2]&&Z<d[3])});if(dolu(s)&&!dolu(s+Math.PI))s+=Math.PI;px=mx+Math.sin(s)*4.3;pz=mz+Math.cos(s)*4.3;py=h0+1.75;bx=mx;bz=mz;by=h0+.35;hz=.01}
    else{const q3=this.yer[this.simdi],D=M&&M.D||q3.kD||7.4,Y=M&&M.Y||q3.kY||3.15;px=y.x+Math.sin(this.yaw)*D;pz=y.z+Math.cos(this.yaw)*D;py=h0+Y;bx=y.x-Math.sin(this.yaw)*2.2;bz=y.z-Math.cos(this.yaw)*2.2;by=h0+2.15+(q3.kD?.7:0);if(q3.kD||q3.tep)py=Math.max(py,YUK(px,pz)+1.6)}
    // duvarın içine girme
    let f=1;if(!(M&&M.kam))for(let s=.12;s<=1.0;s+=.04){const X=y.x+(px-y.x)*s,Z=y.z+(pz-y.z)*s,YY=h0+1.4+(py-h0-1.4)*s;if(this.duvar.some(d=>X>d[0]&&X<d[1]&&Z>d[2]&&Z<d[3]&&YY<d[4])){f=Math.max(.2,s-.05);break}}
    if(f<1){px=y.x+(px-y.x)*f;pz=y.z+(pz-y.z)*f;py=Math.max(h0+2,h0+1.4+(py-h0-1.4)*f)+(1-f)*1.6}}
  if(!this.kp)this.kp=[px,py,pz,bx,by,bz];const a=1-Math.pow(hz,dt),K=this.kp;[px,py,pz,bx,by,bz].forEach((v,i)=>K[i]+=(v-K[i])*a);c.position.set(K[0],K[1],K[2]);c.lookAt(K[3],K[4],K[5]);
  const g=this.gunes,ox=Game.sc?y.x-Math.sin(this.yaw)*7:-12,oz=Game.sc?y.z-Math.cos(this.yaw)*7:-10,q=52/2048*4;g.target.position.set(Math.round(ox/q)*q,h0,Math.round(oz/q)*q);g.position.copy(g.target.position).add(_v.set(30,44,26));this.gok.position.set(K[0],0,K[2])};
U3.etiket=function(){const e=$('#yakin'),n=!UI.top()&&!Game.busy&&Game.near;if(!n){e.hidden=true;return}const L=typeof n.label==='function'?n.label():n.label,k=Input.labels().A+'|'+L;if(this.ek!==k){this.ek=k;e.innerHTML=`${g('A')}<b>${L}</b>`}e.hidden=false;const h=n.kk?n.kk.boy+.45:2.35,v=_v.set(n.x,YUK(n.x,n.z)+h,n.z).project(this.cam);e.style.left=clamp((v.x+1)*960,330,1590)+'px';e.style.top=clamp((1-v.y)*540,230,880)+'px'};
/* uzaktaki kişi güneş gölgesi için ikinci kez çizilmez, ayağının altına yuvarlak gölge konur */
U3.uzakGolge=function(){const c=this.cam.position;for(const id in this.kisi){const o=this.kisi[id].kok;if(!o)continue;const d=Math.hypot(o.position.x-c.x,o.position.z-c.z),u=d>(o.uzG?19:21);if(u===!!o.uzG)continue;o.uzG=u;o.traverse(m=>{if(!m.isMesh)return;if(m.material===golgeMat){m.visible=u||this.sev>=3;return}if(m.gG===undefined)m.gG=m.castShadow;m.castShadow=m.gG&&!u})}};
U3.kalK=[];
U3.ciz=function(dt){
  const t=Game.t,ust=UI.top(),ort=ust&&/full/.test(ust.el.className);if(ort)return;this.boyut();this.canlandir(dt,t);this.isaret(dt,t);this.kamera(dt,t);for(const k of this.kalK)k.yaz();this.kalK.length=0;this.etiket();
  if(!(this.kare&7))this.uzakGolge();if(this.sev)this.r.shadowMap.autoUpdate=!(this.kare&1);this.r.render(this.sc,this.cam)};
/* yavaş televizyonda görüntüyü kendiliğinden hafiflet */
U3.olc=function(ms){this.kare++;if(this.q.has('kalite')||document.hidden||UI.top()&&/full/.test(UI.top().el.className)){this.n=this.sure=0;return}
  if(ms>250&&(this.takil=(this.takil||0)+1)<4){this.n=this.sure=0;return}if(ms<=250)this.takil=0; // şehir kurulurken ya da sekme dönünce olan tek takılma sayılmaz
  if(this.kare<8)return;this.n=(this.n||0)+1;this.sure+=Math.min(ms,1000);if(this.sure<1600||this.n<6)return;const o=this.sure/this.n;this.fps=1000/o;this.n=this.sure=0;const e=this.once3;this.once3=null;
  if(e&&o<40&&o>e.o*.9){this.sabit=1;this.seviye(e.s);return} // düşürmek hızlandırmadı: ekran zaten 30 kareyle sınırlı, güzel görüntü kalsın
  if(this.sev===3&&o>45&&!this.hafif&&!this.hafY){this.hafY=1;try{localStorage.setItem('seyyahHafif',Date.now())}catch(e){}}
  if(o>(this.sabit?40:26)&&this.sev<3){this.once3={s:this.sev,o};this.seviye(this.sev+(o>60?3:o>40?2:1))}};

/* ================= BAĞLANTI ================= */
{const cz=Game.draw,us=Game.use;let once=0;
 Game.draw=function(){const uc=U3.hazir&&(!this.sc||this.sc.uc),n=performance.now(),ms=n-(once||n);once=n;if(document.body.classList.contains('uc')!==!!uc)document.body.classList.toggle('uc',!!uc);if(!uc){$('#yakin').hidden=true;return cz.call(this)}
   $('#perde').style.opacity=this.sc?this.fade:0;U3.ciz(Math.min(.05,ms/1000));U3.olc(ms)};
 Game.use=function(e){if(this.sc.uc){U3.kon=e.kk||null;if(e.kk)U3.yav.a=Math.atan2(e.x-U3.yav.x,e.z-U3.yav.z)}return us.call(this,e)};
 /* kısa bilgi yazısı görev kartının üstüne binmez */
 const t0=toast,yaziYeri=()=>{const q=$('#goal'),e=$('#toast');e.style.transition='opacity .25s,transform .25s';e.style.top=(q.hidden?240:Math.max(240,q.offsetTop+q.offsetHeight+16))+'px'};toast=function(m,ms){t0(m,ms);if(m)yaziYeri()};
 const h1=hud;hud=function(){h1();if($('#toast').classList.contains('show'))yaziYeri()};
 const h0=hud;hud=function(){h0();if(!Game.started||!Game.sc||!Game.sc.uc||Q)return;const q=$('#goal'),Y=U3.yer[U3.simdi],id=siradaki();q.hidden=false;q.innerHTML=`<b>Işıklı yolu izle</b><span>${id&&U3.kisi[VEREN[id]]?CAST[VEREN[id]].name+' seni bekliyor':typeof Y.yolda==='function'?Y.yolda(id):Y.yolda}</span>`};
 const sb=Game.sceneBack;Game.sceneBack=function(){return U3.mod&&!U3.mod.dondu&&!UI.top()?()=>0:sb.call(this)}; // Esc ve sağ tık da bırakır
 const ac=Game.action;Game.action=function(a){const M=U3.mod;if(M&&!UI.top()&&this.sc&&this.sc.uc){if(M.dondu)return;if(a==='A')M.A&&M.A();else if(a==='B')M.bit(false);else if(a==='Y'&&M.yuru)U3.yawH=U3.yav.a+Math.PI;return}return ac.call(this,a)};
 const p0=portrait,bel={};portrait=function(who){if(!U3.hazir||!Game.sc||!Game.sc.uc||CAST[who].cat)return p0(who);const c=document.createElement('canvas');c.width=c.height=440;c.className='por';const x=c.getContext('2d');
   if(!bel[who]){const k=kisiYap(who),s=new T3.Scene(),cm=new T3.PerspectiveCamera(30,1,.1,20),R=U3.r,ked=k.kedi;s.background=new T3.Color(ked?'#bfe0dc':'#f7dca6');s.add(new T3.HemisphereLight('#ffffff','#e0b083',2),k.kok);const l=new T3.DirectionalLight('#fff2d8',2.2);l.position.set(2,3,4);s.add(l);k.kok.rotation.y=.28;const by=ked?.5:(CAST[who].kid?1.16:1.36);cm.position.set(0,by+.1,ked?2.1:2.35);cm.lookAt(0,by-.03,0);const w=R.domElement.width,h=R.domElement.height,b=Math.min(440,h);R.setViewport(0,0,b,b);R.setScissor(0,0,b,b);R.setScissorTest(true);R.render(s,cm);const o=document.createElement('canvas');o.width=o.height=440;o.getContext('2d').drawImage(R.domElement,0,h-b,b,b,0,0,440,440);if(R.getContext().isContextLost())return p0(who);bel[who]=o;k.kok.traverse(m=>{if(m.geometry)m.geometry.dispose()});golgeler.splice(0,golgeler.length,...golgeler.filter(m=>{let q=m;while(q.parent)q=q.parent;return q!==s}));R.setScissorTest(false);R.setViewport(0,0,w,h)}
   x.save();x.beginPath();x.arc(220,220,215,0,TAU);x.clip();x.drawImage(bel[who],0,0);x.restore();return c};
}
{const t=document.createElement('div');t.id='yakin';t.hidden=true;$('#stage').insertBefore(t,$('#hud'));const p=document.createElement('div');p.id='perde';$('#stage').insertBefore(p,$('#hud'));}
