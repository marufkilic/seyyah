'use strict';
/* Tanrı Dağları (Kırgızistan): yayla, Isık Göl ve Ahal Teke atı "Altın".
   Ata binince Yavuz Selim atın üstünde gezer; TAN.bin bunu tutar. Keçe otağlar uc-turkistan.js'ten gelir. */
const TANSIRA=['tan-dost','tan-kuzu','tan-foto'],DURAKTN=[21,30],TNAX=7,TNAZ=14,TNGX=-62,TNGZ=10,AGILX=-13,AGILZ=23;
const TAN={bin:0,x:TNAX,z:TNAZ,a:Math.PI/2,h:6,f:0,v:0,yu:0};
Object.assign(VEREN,{'tan-dost':'tan_merdan','tan-kuzu':'tan_cildiz','tan-foto':'tan_lily'});
CITYQ.tanri=TANSIRA;CITYN.tanri='TANRI DAĞLARI';
if(U3.q.get('eski')!=='1')PORTS.tanri={n:'Tanrı Dağları',u:'Kırgızistan',p:[77.2,42.4],ok:1,hava:1,y:'Karlı tepeler, geniş yaylalar ve rüzgâr gibi koşan atlar!'};
VAR.tanri='Burası <b>Tanrı Dağları</b>! Türkler yüzyıllarca bu yaylalarda <b>at koşturdu</b>. Hadi, bir at bizi bekliyor.';
Object.assign(QUESTS,{
 'tan-dost':{t:'Altın’la dost ol',i:'🐎',learn:['b:ahal'],fact:'Ahal Teke, Türkmenlerin yetiştirdiği bir attır. Tüyleri güneşte altın gibi parlar.'},
 'tan-kuzu':{t:'Kayıp kuzular',i:'🐑',learn:['b:kuzu'],fact:'Kırgız çobanlar yazın sürülerini yüksek yaylalara çıkarır, kışın geri iner.'},
 'tan-foto':{t:'Lily’nin fotoğrafları',i:'📷',learn:['w:lake','w:mountain','w:eagle'],fact:'Isık Göl, Tanrı Dağları’nın arasındadır. Adı “ılık göl” demektir; kışın kolay kolay donmaz.'}});
Object.assign(FACTS,{
 'b:ahal':{q:'Ahal Teke atı en çok nesiyle tanınır?',a:'Parlayan tüyleriyle',w:['Boynuzuyla','Çizgileriyle'],h:'Türkmenlerin altın gibi parlayan atıdır.'},
 'b:kuzu':{q:'12 kuzunun 5’i kaçarsa ağılda kaç kuzu kalır?',a:'7',w:['5','8'],h:'12 − 5 = 7'}});
/* şişe postası kelimeleri resimle sorar */
Object.assign(WORDS,{
 lake:{tr:'göl',g:'yer',d:c=>{po(c,[-56,-4,-26,-42,0,-10,24,-36,56,-4],'#7f9a8c');el(c,0,16,56,26,'#d9cfa0');el(c,0,15,50,21,'#4fa6cf');for(const [x,y] of [[-20,10],[12,19],[-6,26]])ln(c,[x,y,x+18,y],'rgba(255,255,255,.8)',3)}},
 mountain:{tr:'dağ',g:'yer',d:c=>{po(c,[-56,42,-14,-20,30,42],'#7d8d99');po(c,[-26,42,16,-46,58,42],'#94a5b1');po(c,[2,-17,16,-46,30,-17,22,-23,16,-13,9,-23],'#d3e6f2')}},
 eagle:{tr:'kartal',g:'şey',d:c=>{po(c,[-6,-4,-58,-30,-46,-4,-52,4,-36,8,-38,18,-6,14],'#6b4a2f');po(c,[6,-4,58,-30,46,-4,52,4,36,8,38,18,6,14],'#6b4a2f');po(c,[-9,18,9,18,14,42,-14,42],'#4d3421');el(c,0,8,12,20,'#5a3d26');el(c,0,-18,11,11,'#dfe7ea');po(c,[-5,-14,5,-14,0,-3],'#f2a93b');el(c,-4,-20,2,2,'#22313b');el(c,4,-20,2,2,'#22313b')}}});
Object.assign(CAST,{
 tan_merdan:{name:'Merdan Ağa',skin:'#cf9a6c',hair:'#f4efe2',hs:'afro',top:'#a8323a',pants:'#33302c',skirt:1,mous:1},
 tan_cildiz:{name:'Cıldız',kid:1,skin:'#e6b88c',hair:'#1d1410',hs:'long',top:'#2f8f9f',vest:'#c4433a',pants:'#3a3f4a'},
 tan_lily:{name:'Lily',skin:'#f6d3b4',hair:'#c9853f',hs:'bun',top:'#6b9a5a',pants:'#8a7355'},
 tan_bakit:{name:'Bakıt Amca',skin:'#c98f62',hair:'#2a1d17',hs:'cap',cap:'#f4f0e4',top:'#4a5a7a',pants:'#3a3028',skirt:1,beard:'#5b5048'}});
FLAG.kg={r:5/3,d(c,h){c.fillStyle='#e0202c';c.fillRect(0,0,h*5/3,h);const X=h*5/6,Y=h/2,S='#ffe13a';c.fillStyle=S;c.beginPath();for(let i=0;i<80;i++){const a=i*TAU/80,r=h*(i%2?.23:.31);c.lineTo(X+Math.sin(a)*r,Y+Math.cos(a)*r)}c.fill();c.fillStyle='#e0202c';c.beginPath();c.arc(X,Y,h*.2,0,TAU);c.fill();c.fillStyle=S;c.beginPath();c.arc(X,Y,h*.17,0,TAU);c.fill();c.strokeStyle='#e0202c';c.lineWidth=h*.02;for(const k of [-1,1])for(let i=-1;i<2;i++){c.beginPath();c.moveTo(X-k*h*.12+i*h*.035,Y-h*.12);c.quadraticCurveTo(X+i*h*.035,Y-h*.02,X+k*h*.12+i*h*.035,Y+h*.12);c.stroke()}}};

/* ================= YER ŞEKLİ ================= */
const tanYum=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)};
const TNYUK=(x,z)=>{const k=tanYum(17,34,Math.hypot(x-2,(z-25)*1.1)),g=Math.hypot(x-TNGX,z-TNGZ);let h=(1.7*Math.sin(x*.055+.6)*Math.cos(z*.06)+.55*Math.sin(x*.13)*Math.sin(z*.11+1))*k;
  h+=tanYum(-46,-78,z)*(3+2*Math.sin(x*.07))+tanYum(72,100,x)*4+tanYum(44,70,z)*3;return lerp(-1.5,h,tanYum(22.5,31,g))};
const TNKUTUK=[[-6,4],[20,2],[30,-22],[-22,-16],[2,-22],[44,8],[-30,24]],TNKUZU=[[-36,-22],[24,-32],[56,4],[-30,34],[38,34]];
const TNFOTO=[{w:'lake',t:'göl',x:-33,z:8,kam:[-31,4.6,9,-64,2.4,8],c:'The lake is beautiful!',d:'Göl çok güzel!'},{w:'eagle',t:'kartal',x:46,z:-10.6,kam:[48.1,3.2,-9.9,48,2.75,-13.4],c:'The eagle is strong!',d:'Kartal çok güçlü!'},{w:'mountain',t:'dağ',x:4,z:-37,kam:[4,6,-34,0,33,-230],c:'The mountain is very high!',d:'Dağ çok yüksek!'}];
/* karlı dağ: yüksekliğe göre çimen, kaya, kar */
function karliDag(L){const p=[],c=[],K=new T3.Color(),v=new T3.Vector3();for(const [x,z,w,h,to] of L){const R=seeded(to),g=new T3.ConeGeometry(1,1,13,7),P=g.attributes.position,ek={};for(let i=0;i<P.count;i++){const X=P.getX(i),Y=P.getY(i)+.5,Z=P.getZ(i),k=[X,Y,Z].map(q=>Math.round(q*90)+0).join(),q=ek[k]||(ek[k]=[.88+R()*.26,(R()-.5)*.09]);P.setXYZ(i,X*q[0],Y>.97?1:Math.max(0,Y+(Y>.02?q[1]:0)),Z*q[0])}
  const f=g.toNonIndexed(),F=f.attributes.position;for(let i=0;i<F.count;i+=3){const o=(F.getY(i)+F.getY(i+1)+F.getY(i+2))/3,hh=o*h,s=R()*.1;K.set(o>.52+s||hh>44?'#f3f8fd':o>.44+s?'#c9d6e2':hh<5?'#8d9a78':i%2?'#7c8697':'#8a94a4');for(let k=0;k<3;k++){v.fromBufferAttribute(F,i+k);p.push(x+v.x*w/2,v.y*h-1,z+v.z*w*.38);c.push(K.r,K.g,K.b)}}}
  const g=new T3.BufferGeometry();g.setAttribute('position',new T3.Float32BufferAttribute(p,3));g.setAttribute('color',new T3.Float32BufferAttribute(c,3));g.computeVertexNormals();return new T3.Mesh(g,MATC)}

/* ================= AT ================= */
/* yüzü +z'ye bakar; bacaklar iki parça */
function ahalAt(R='#d9a441',K='#8a5a2a',eyerli=1){const mat=new T3.MeshPhongMaterial({vertexColors:true,shininess:70,specular:'#e8c070'}),kok=new T3.Group(),gov=new T3.Group();gov.position.y=1.42;kok.add(gov);const A={kok,gov,mat,b:[]},mk=(p,f,m=mat)=>{const q=new Yigin();f(q);const o=q.ag(1,m);p.add(o);return o};
  mk(gov,q=>{q.kap(.33,.98,R,0,.02,-.02,{r:[Math.PI/2,0,0],s:[.92,1,1.06]});q.top(.36,R,0,.05,-.56,{s:[.92,1,1]});q.top(.34,R,0,.02,.5,{s:[.9,1.06,1]})});
  A.boy=new T3.Group();A.boy.position.set(0,.16,.62);gov.add(A.boy);mk(A.boy,q=>{q.sil(.13,.25,.98,R,0,-.06,.24,{r:[.5,0,0],k:14});q.top(.17,R,0,.84,.5,{s:[.9,1,1.1]});q.sil(.09,.155,.52,R,0,.4,.78,{r:[Math.PI/2+.62,0,0],k:12});q.top(.1,K,0,.52,1.02,{s:[1,.85,.9]});for(const k of [-1,1]){q.ekle(new T3.ConeGeometry(.055,.22,6),R,k*.085,1.08,.46,{r:[-.1,0,k*-.15]});q.top(.036,'#1d1410',k*.135,.84,.6);q.top(.012,'#fff',k*.155,.86,.62)}
    for(let i=0;i<8;i++)q.top(.075,K,0,.98-i*.125,.33-i*.075,{k:7,k2:5,s:[.6,1,1]});q.top(.07,K,0,1.02,.56,{k:7,k2:5,s:[.8,.8,1.4]});q.hal(.125,.014,'#6b3a1c',0,.62,.86,{r:[-.62,0,0],k:16});for(const k of [-1,1])q.kutu(.014,.024,1.02,'#6b3a1c',k*.2,.52,.36,{r:[-.35,0,0]});q.hal(.2,.03,'#c4433a',0,.5,.2,{r:[.5+Math.PI/2,0,0],k:18});for(let i=0;i<5;i++){const a=(i-2)*.5;q.top(.035,'#f4f0e4',Math.sin(a)*.2,.42-Math.cos(a)*.03,.2+Math.cos(a)*.19,{k:7,k2:5})}});
  for(const [x,z] of [[-.17,.5],[.17,.5],[-.17,-.56],[.17,-.56]]){const u=new T3.Group();u.position.set(x,-.12,z);gov.add(u);mk(u,q=>{q.sil(z<0?.15:.125,.075,.66,R,0,-.64,0,{k:10});q.top(.082,R,0,-.64,0,{k:9,k2:7})});const l=new T3.Group();l.position.y=-.64;u.add(l);mk(l,q=>{q.sil(.068,.05,.52,R,0,-.54,0,{k:9});q.sil(.06,.062,.16,'#f4efe2',0,-.55,0,{k:9});q.sil(.062,.085,.11,'#3a2c22',0,-.66,.01,{k:9})});A.b.push([u,l])}
  A.kuy=new T3.Group();A.kuy.position.set(0,.2,-.9);gov.add(A.kuy);mk(A.kuy,q=>{q.kap(.075,.62,K,0,-.4,-.1,{r:[.16,0,0]});q.top(.09,K,0,-.8,-.15,{s:[.9,1.5,.9]})});
  A.ey=new T3.Group();gov.add(A.ey);mk(A.ey,q=>{q.kutu(.78,.05,.86,'#c4433a',0,.3,-.06);for(const k of [-1,1]){q.kutu(.05,.44,.86,'#c4433a',k*.365,-.1,-.06);q.kutu(.055,.05,.86,'#f2c23b',k*.37,-.08,-.06);q.hal(.075,.016,'#8b98a3',k*.42,-.36,.1,{k:12});q.kutu(.02,.36,.04,'#6b3a1c',k*.42,-.3,.1)}q.kutu(.4,.1,.56,'#6b3a1c',0,.35,-.06);q.kutu(.36,.17,.09,'#6b3a1c',0,.4,-.34);q.kutu(.18,.15,.09,'#6b3a1c',0,.4,.22)},MAT);A.ey.visible=!!eyerli;return A}
/* v: 0 durur, 1 dörtnala */
function atOynat(A,t,v,f,h=0){const tr=v<.55,G=tr?[0,Math.PI,Math.PI,0]:[0,.7,Math.PI,Math.PI+.7],gn=tr?.55:.95;A.b.forEach(([u,l],i)=>{const s=Math.sin(f+G[i]),c=Math.cos(f+G[i]);if(h>.15){u.rotation.x=i<2?-1:.75;l.rotation.x=i<2?1.2:.35}else{u.rotation.x=-s*gn*Math.min(1,v*1.7);l.rotation.x=Math.max(0,c)*1.15*Math.min(1,v*1.7)}});
  A.gov.position.y=1.42+(v>.05?Math.abs(Math.sin(f))*.07*(tr?1:1.6):Math.sin(t*1.7)*.01);A.gov.rotation.x=h>.15?-.12:v>.55?Math.sin(f)*.055:0;A.boy.rotation.x=v>.55?.28+Math.sin(f+.6)*.1:v>.05?.1+Math.sin(f)*.04:Math.sin(t*.6)*.06;A.kuy.rotation.x=.12+v*.85+Math.sin(t*3)*.05;A.kuy.rotation.z=Math.sin(t*(v>.05?6:1.7))*.16}
const kuzuYap=y=>{y.top(.3,'#f7f3e8',0,.46,0,{k:10,k2:7,s:[.85,.82,1.2]});for(const [a,b] of [[.13,.2],[-.13,.2],[.13,-.2],[-.13,-.2]]){y.sil(.04,.035,.26,'#4a4038',a,0,b,{k:6})}y.top(.14,'#4a4038',0,.62,.4,{k:9,k2:7,s:[.85,1,1.2]});y.top(.13,'#f7f3e8',0,.73,.33,{k:8,k2:6});for(const k of [-1,1]){y.top(.06,'#4a4038',k*.15,.64,.33,{k:7,k2:5,s:[1.5,.5,.8]});y.top(.022,'#ffffff',k*.075,.67,.53)}y.top(.08,'#f7f3e8',0,.5,-.38,{k:7,k2:5})};
{const s=U3.sec;U3.sec=function(id){const d=this.simdi;s.call(this,id);if(d!==id){Object.assign(TAN,{bin:0,x:TNAX,z:TNAZ,a:Math.PI/2,h:6,v:0});const y=this.yav;if(y&&y.bacak)y.bacak.forEach(m=>m.rotation.z=0)}}}
const atBin=k=>{const y=U3.yav;if(k){if(TAN.bin)return;TAN.bin=1;y.x=TAN.x;y.z=TAN.z;y.a=TAN.a;TAN.h=6;U3.yawH=y.a+Math.PI;Snd.pick();toast('Koştukça hızlanır. Kütüklerin üstünden kendi atlar!',3600)}else{TAN.bin=0;TAN.x=TNAX;TAN.z=TNAZ;TAN.a=Math.PI/2;y.bacak.forEach(m=>m.rotation.z=0);y.x=TNAX;y.z=TNAZ+1.8;U3.pus.x=y.x+1;U3.pus.z=y.z+.4;Snd.back()}hud()};

const tanBitti=()=>TANSIRA.every(k=>S.q[k]);
U3.yer.tanri={sinir:[-70,-44,140,86],alan:[[-66,66,-40,39]],yuk:TNYUK,sira:()=>tanBitti()?null:enAz(TANSIRA),get yolda(){return TAN.bin?'Altın’la istediğin gibi gez!':'Altın’a bin, yaylada gez'},get zip(){return TAN.bin?[.85,1.9]:null},get sessiz(){return TAN.bin},get kD(){return TAN.bin?9.6:0},get kY(){return TAN.bin?4.3:0},sis:'#dbe9f2',hava:{gok:['#e6f0f4','#9fd0ee','#3a86d6'],yarim:['#eaf5ff','#a8b87a',1.6],gunes:['#fff4d6',2.6],bulut:1},
kur(sc){sc.fog.near=120;sc.fog.far=620;const y=new Yigin(),u=new Yigin(),R=seeded(45);
  {const q=new T3.PlaneGeometry(260,240,130,120);q.rotateX(-Math.PI/2);const p=q.attributes.position,c=[],K=new T3.Color(),B=new T3.Color();for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),h=TNYUK(x,z),g=Math.hypot(x-TNGX,z-TNGZ);p.setY(i,h);const n=.5+.5*Math.sin(x*.19+Math.sin(z*.13)*2)*Math.cos(z*.17);K.set('#86b357').lerp(B.set('#6f9f4c'),n);if(h>1)K.lerp(B.set('#a9bf68'),Math.min(.5,(h-1)*.35));if(g<30)K.lerp(B.set('#d9cba0'),1-tanYum(25,30,g));const k=.96+R()*.08;c.push(K.r*k,K.g*k,K.b*k)}q.setAttribute('color',new T3.Float32BufferAttribute(c,3));q.computeVertexNormals();const m=new T3.Mesh(q,new T3.MeshLambertMaterial({vertexColors:true}));m.receiveShadow=true;sc.add(m)}
  this.zemin(-420,420,-420,420,new T3.MeshLambertMaterial({color:'#7fa857'}),-1.6);
  {const m=new T3.Mesh(new T3.CircleGeometry(28,48),new T3.MeshPhongMaterial({color:'#2f8fc4',specular:'#bfe6ff',shininess:90,transparent:true,opacity:.9}));m.rotation.x=-Math.PI/2;m.position.set(TNGX,-.62,TNGZ);sc.add(m);this.engel.push({x:TNGX,z:TNGZ,r:26});for(let i=0;i<22;i++){const a=R()*TAU,r=26.5+R()*2,x=TNGX+Math.sin(a)*r,z=TNGZ+Math.cos(a)*r;y.ekle(new T3.DodecahedronGeometry(.3+R()*.4),'#a7aba6',x,TNYUK(x,z),z,{s:[1,.6,1]})}}
  // karlı dağlar; ortadaki sivri tepe Han Tengri
  sc.add(karliDag([[0,-250,230,112,3],[-110,-235,190,74,4],[118,-240,200,80,5],[-60,-185,130,46,6],[62,-190,140,50,7],[-190,-150,170,66,8],[190,-140,170,64,9],[-210,-20,170,60,10],[215,0,170,54,11],[-180,110,170,46,12],[185,120,170,44,13],[0,210,220,40,14],[-100,-130,80,20,15],[110,-125,90,22,16]]));
  // ladinler
  const ladin=(q,x,z,s)=>{const h=TNYUK(x,z);q.sil(.14*s,.2*s,1*s,'#6b4a2f',x,h-.1,z,{k:7});for(let i=0;i<4;i++)q.ekle(new T3.ConeGeometry((1.15-i*.24)*s,1.7*s,8),i%2?'#2f6b4a':'#37784f',x,h+(1.4+i*1.05)*s,z,{g:.25})};
  for(let i=0;i<190;i++){const a=R()*TAU,r=52+R()*46,x=Math.sin(a)*r*1.12,z=Math.cos(a)*r*.86;if(Math.abs(x)<67&&z>-41&&z<40||Math.hypot(x-TNGX,z-TNGZ)<31||Math.abs(x-4)<17&&z<0)continue;ladin(u,x,z,.9+R()*.9)}
  for(const [x,z,s] of [[-26,-30,1.3],[-29,-27,1],[-23,-33,1.1],[52,-28,1.3],[55,-24,1],[58,-30,1.2],[60,20,1.2],[57,25,1],[-6,-12,1.1],[14,-8,1],[-18,6,1.2],[28,12,1.1],[-44,-32,1.2],[-10,37,1],[34,-4,1]]){ladin(y,x,z,s);this.engel.push({x,z,r:.45})}
  for(const [x,z] of TNKUTUK){const h=TNYUK(x,z);y.sil(.3,.34,4.2,'#8a5f3c',x,h-1.8,z,{r:[0,0,Math.PI/2],k:10});for(const k of [-1,1])y.sil(.24,.24,.03,'#d9b98a',x+k*2.1,h+.28,z,{r:[0,0,Math.PI/2],k:10})}
  // çiçekler ve otlar
  {const q=new T3.InstancedMesh(new T3.IcosahedronGeometry(.1),new T3.MeshLambertMaterial({color:'#ffffff'}),520),o=new T3.InstancedMesh(new T3.ConeGeometry(.12,.5,4),new T3.MeshLambertMaterial({color:'#ffffff'}),520),C=['#f2c23b','#e8556a','#ffffff','#8f6fd0','#f0913a'],k=new T3.Color();for(let i=0;i<520;i++){let x,z,n=0;do{const kume=i%3&&n++<3;x=kume?(-50+(i*7%11)*11)+(R()-.5)*9:(R()-.5)*130;z=kume?(-34+(i*5%7)*11)+(R()-.5)*8:(R()-.5)*78}while(Math.hypot(x-TNGX,z-TNGZ)<30||Math.hypot(x-TNAX,z-TNAZ-2)<5);const h=TNYUK(x,z);_m.makeTranslation(x,h+.2,z);q.setMatrixAt(i,_m);q.setColorAt(i,k.set(C[(i*7%11)%5]));const X=x+R()*3,Z=z+R()*3;_m.makeTranslation(X,TNYUK(X,Z)+.2,Z);o.setMatrixAt(i,_m);o.setColorAt(i,k.set(i%2?'#5f9040':'#9ab85a'))}q.frustumCulled=o.frustumCulled=false;sc.add(q,o)}
  // oba: keçe otağlar, bayrak, sofra
  for(const [x,z,r,a] of [[-4,35.6,2.7,Math.PI],[5.6,36,2.5,Math.PI+.2],[13,34.6,2.4,Math.PI-.5]]){otag3(y,x,z,r,a);this.engel.push({x,z,r:r+.4});this.duvar.push([x-r,x+r,z-r,z+r,3.4])}
  y.sil(.06,.08,6,'#e9e2d0',-4.4,0,13,{k:8});{const b=bayrak('kg',1.4);b.position.set(-4.35,4.5,13);sc.add(b)}this.engel.push({x:-4.4,z:13,r:.3});
  otobus3(sc,25.4,30,-Math.PI/2,'HAVAALANI');this.engel.push({k:[23.8,27,25.9,34.1]});this.duvar.push([24,26.8,26.1,33.9,4]);
  // Altın'ın bağ yeri
  for(const k of [-1.6,1.6])y.sil(.08,.1,1.2,'#7a5638',TNAX+1.9,0,TNAZ+k,{k:8});y.kutu(.1,.1,3.5,'#8a6238',TNAX+1.9,1,TNAZ);this.engel.push({k:[TNAX+1.7,TNAX+2.1,TNAZ-1.7,TNAZ+1.7]});y.sil(.42,.34,.5,'#7a5638',TNAX+1.2,0,TNAZ-2.6,{k:14});y.sil(.37,.37,.03,'#7fc4d6',TNAX+1.2,.44,TNAZ-2.6,{k:14});
  // ağıl
  for(let i=0;i<20;i++){const a=i*TAU/20,X=AGILX+Math.sin(a)*4.6,Z=AGILZ+Math.cos(a)*4.6;y.sil(.07,.08,1.05,'#7a5638',X,0,Z,{k:7});y.it(AGILX+Math.sin(a+.157)*4.54,0,AGILZ+Math.cos(a+.157)*4.54,a+.157);for(const h of [.4,.8])y.kutu(1.5,.08,.06,'#9a7248',0,h,0);y.cik()}this.engel.push({x:AGILX,z:AGILZ,r:4.9});
  {const q=new Yigin();kuzuYap(q);const g=q.ag(1);this.tnK=[];for(let i=0;i<12;i++){const m=new T3.Mesh(g.geometry,MAT);m.castShadow=true;sc.add(m);const a=i*2.399,r=.9+(i%4)*.8;m.ev=[AGILX+Math.sin(a)*r,AGILZ+Math.cos(a)*r,a*2];this.tnK.push(m)}}
  // Bakıt Amca'nın kartalı
  {const h=TNYUK(48,-13);y.sil(.08,.1,1.7,'#7a5638',48,h,-13.4,{k:8});y.sil(.05,.05,.8,'#7a5638',48,h+1.3,-13.4,{r:[0,0,Math.PI/2],k:7});y.it(48,h+1.78,-13.4,0);y.top(.3,'#5b3d24',0,.34,0,{s:[.85,1.25,.85]});for(const k of [-1,1])y.top(.26,'#44301d',k*.2,.32,-.06,{s:[.42,1.35,.8],r:[0,0,k*.1]});y.top(.17,'#a8783a',0,.78,.06);y.ekle(new T3.ConeGeometry(.06,.2,7),'#e2b24a',0,.75,.26,{r:[Math.PI/2+.3,0,0]});for(const k of [-1,1]){y.top(.026,'#1d1410',k*.09,.82,.2);y.sil(.035,.035,.14,'#e2b24a',k*.1,-.04,.04,{k:6})}y.kutu(.24,.05,.4,'#44301d',0,.02,-.3,{r:[.6,0,0]});y.cik();this.engel.push({x:48,z:-13.4,r:.6})}
  {const q=new Yigin();q.top(.34,'#6b4a2c',0,0,0,{k:9,k2:7,s:[.7,.6,1.7]});q.top(.2,'#a8783a',0,.08,.62,{k:8,k2:6});q.ekle(new T3.ConeGeometry(.07,.2,6),'#e2b24a',0,.04,.84,{r:[Math.PI/2,0,0]});q.kutu(.5,.04,.6,'#5b3d24',0,0,-.75);const g=q.ag(0),kn=s=>{const w=new Yigin();w.kutu(1.3,.05,.62,'#6b4a2c',s*.65,0,0);for(let i=0;i<4;i++)w.kutu(.15,.04,.62,'#3f2a1a',s*(.9+i*.18),0,-.28);return w.ag(0)};this.tnE=new T3.Group();this.tnE.k=[kn(-1),kn(1)];this.tnE.add(g,...this.tnE.k);sc.add(this.tnE)}
  // yer levhaları (İngilizce kelimeler resimle)
  for(const [f,x,z,a] of [[0,-31.6,12.4,.5],[1,44,-12.6,.2],[2,8,-38,0]]){const F=TNFOTO[f],h=TNYUK(x,z),l=yaziLevha(F.w,1.9,.6,'#fff6dc','#2b3a42',104);y.it(x,h,z,a);y.sil(.06,.07,1.3,'#7a5638',0,0,-.08,{k:8});y.kutu(2.06,.76,.1,'#7a5638',0,1.02,-.08);y.cik();l.position.set(x,h+1.4,z);l.position.x+=Math.sin(a)*.01;l.position.z+=Math.cos(a)*.01;l.rotation.y=a;sc.add(l);this.engel.push({x,z,r:.5})}
  // atlar: Altın ve otlayan arkadaşları
  this.tnA=ahalAt('#e0ac48','#9a6a30');sc.add(this.tnA.kok);this.tnS=[['#4a3428','#1d1410',-24,14,.6],['#efe6d2','#b7a98a',20,18,2.4],['#8a4f2c','#2b1c14',26,-14,4]].map(([r,k,x,z,a])=>{const A=ahalAt(r,k,0);A.kok.position.set(x,TNYUK(x,z),z);A.kok.rotation.y=a;sc.add(A.kok);this.engel.push({x,z,r:1.1});return A});
  // tanışma eşyaları
  this.tnO=[['Elma',q=>{q.top(.26,'#d8352f',0,.3,0,{s:[1,.92,1]});q.sil(.02,.02,.14,'#5b3d24',0,.52,0,{k:5});q.top(.08,'#6fa24f',.1,.6,0,{s:[1.4,.4,.8]})}],['Davul',q=>{q.sil(.36,.36,.5,'#c4433a',0,.04,0,{k:18});for(const h of [.02,.5])q.sil(.38,.38,.07,'#f2c23b',0,h,0,{k:18});q.sil(.33,.33,.02,'#fff6dc',0,.57,0,{k:18})}],['Fırça',q=>{q.kutu(.66,.14,.3,'#a8683a',0,.34,0);for(let i=0;i<7;i++)for(const k of [-.08,.08])q.kutu(.05,.2,.05,'#f4efe2',-.27+i*.09,.14,k)}],['Eyer',q=>{q.kutu(.7,.1,.6,'#c4433a',0,.18,0);q.kutu(.42,.16,.56,'#6b3a1c',0,.26,0);q.kutu(.38,.22,.1,'#6b3a1c',0,.36,-.26);q.kutu(.18,.2,.1,'#6b3a1c',0,.36,.24)}]].map(([ad,f],i)=>{const o=new T3.Group(),q=new Yigin();f(q);o.add(q.ag(1));const l=yaziLevha(ad,1.2,.4,'#fff6dc','#2b3a42',108);l.material=new T3.MeshBasicMaterial({map:l.material.map});l.rotation.x=-.7;l.position.set(0,.14,.66);o.add(l);o.position.set(TNAX+(i-1.5)*1.6,.02,TNAZ+2.9);sc.add(o);return o});
  {const q=new Yigin();q.kutu(.3,.14,.52,'#a8683a',0,0,.09);for(let i=0;i<5;i++)q.kutu(.24,.08,.05,'#f4efe2',0,.03,-.12+i*.1);this.tnF=q.ag(1);sc.add(this.tnF);const s=new Yigin();s.ekle(new T3.ConeGeometry(.2,.38,4),'#ffcf4a',0,0,0,{r:[Math.PI,0,0]});this.tnI=s.ag(0);sc.add(this.tnI)}
  // toz bulutu
  {const m=new T3.InstancedMesh(new T3.SphereGeometry(1,7,5),new T3.MeshLambertMaterial({color:'#d9cfae',transparent:true,opacity:.5,depthWrite:false}),26);m.frustumCulled=false;m.count=0;sc.add(m);this.tnT=m;m.L=[]}
  sc.add(y.ag(3),u.ag(0));for(const [id,x,z,a] of [['tan_merdan',TNAX-5.2,TNAZ+1.2,.7],['tan_cildiz',AGILX+6.6,AGILZ+.4,.9],['tan_lily',12.6,23.4,-.6],['tan_bakit',51.8,-12.4,-.5]]){this.koy(id,x,z,a);this.engel.push({x,z,r:.42})}},
once(){return[TAN.bin?TAN.h:6]},
adim(dt,t,can){const y=this.yav;if(!TAN.bin)return;TAN.h=y.v>.3?Math.min(14,TAN.h+dt*4.2):Math.max(6,TAN.h-dt*16);const L=this.tnT.L;
  if(y.v>.4&&this.ziplaT<0)for(const [x,z] of TNKUTUK){const a=x-y.x,b=z-y.z,f=a*Math.sin(y.a)+b*Math.cos(y.a);if(f>0&&f<3.4&&Math.abs(b)<3.4&&Math.abs(a)<2.4+Math.abs(Math.sin(y.a))*1.4){this.ziplaT=0;Snd.tone(260,0,.2,.05,'triangle',520);break}}
  const n0=Math.floor(TAN.f/TAU*3);TAN.f+=dt*(y.v>.05?5+TAN.h*.62:0);if(Math.floor(TAN.f/TAU*3)!==n0&&this.ziplaT<0&&y.v>.1){Snd.tone(150+rnd(40),0,.05,.035,'triangle',80);if(TAN.h>9&&L.length<26)L.push([y.x-Math.sin(y.a)*1.1+(Math.random()-.5)*.6,y.z-Math.cos(y.a)*1.1+(Math.random()-.5)*.6,0])}
  // kuzular
  const D=Q&&Q.id==='tan-kuzu'&&Q.data.k;if(D&&!Q.data.ev){for(const k of D)if(!k.g&&Math.hypot(k.x-y.x,k.z-y.z)<3.4){k.g=1+D.filter(q=>q.g).length;Snd.good();Snd.tone(620,.35,.3,.05,'sawtooth',540);const n=D.filter(q=>q.g).length;objective(n<5?`Kayıp kuzuları bul: <b>${n} / 5</b>`:'Kuzuları <b>ağıla</b> götür')}
    if(D.every(k=>k.g)&&Math.hypot(y.x-AGILX,y.z-AGILZ)<8.4){Q.data.ev=.01;Snd.fanfare();objective('<b>Cıldız</b> ile konuş')}}},
oynat(dt,t){const y=this.yav,c=this.pus,A=this.tnA,M=this.mod,K=M&&M.atd,zi=this.ziplaT>=0,b=TAN.bin;
  if(b){TAN.x=y.x;TAN.z=y.z;TAN.a+=aci(TAN.a,y.a)*(1-Math.pow(.004,dt));const zy=zi?Math.max(0,Math.sin(this.ziplaT/.85*Math.PI))*1.9:0,Y=TNYUK(y.x,y.z);TAN.v=lerp(TAN.v,y.v>.05?clamp((TAN.h-3)/10,.35,1)*y.v:0,1-Math.pow(.01,dt));A.kok.position.set(y.x,Y+zy,y.z);A.kok.rotation.set(zi?-Math.cos(this.ziplaT/.85*Math.PI)*.28:0,TAN.a,0,'YXZ');atOynat(A,t,TAN.v,TAN.f,zy);
    const s=Math.sin(TAN.a),k=Math.cos(TAN.a),g=A.gov.position.y-1.42;y.kok.rotation.y=TAN.a;y.kok.position.set(y.x-s*.06,Y+zy+1.46+g,y.z-k*.06);y.bacak.forEach((m,i)=>{m.rotation.x=-.55;m.rotation.z=(i?1:-1)*.62});y.kol.forEach((m,i)=>{m.rotation.x=-.95+Math.sin(TAN.f)*.08*TAN.v;m.rotation.z=(i?-1:1)*.1});y.gov.rotation.x=TAN.v*.16;y.gov.position.y=0;
    c.x=y.x-s*.7;c.z=y.z-k*.7;c.a=TAN.a;c.kok.position.set(c.x,Y+zy+1.72+g,c.z);c.kok.rotation.y=TAN.a;c.bacak.forEach((m,i)=>m.rotation.x=i<2?-.5:.9)}
  else{A.kok.position.set(TAN.x,TNYUK(TAN.x,TAN.z),TAN.z);A.kok.rotation.set(0,TAN.a,0);atOynat(A,t,0,0);if(K&&K.sev>0)A.boy.rotation.x=.35+Math.sin(t*5)*.06}
  // tanışma: toz ve eyer
  const tam=!!S.q['tan-dost'],p=K?K.p:tam?1:0;A.mat.color.setScalar(1).lerp(_c.set('#8f8478'),(1-p)*.75);A.mat.shininess=10+p*70;A.mat.specular.set('#e8c070').multiplyScalar(p);A.ey.visible=K?K.ey:tam;
  this.tnO.forEach((o,i)=>{o.visible=!!K&&!K.fir&&!K.bit&&!K.al[i];o.scale.setScalar(K&&K.c===i?1.18:1)});this.tnI.visible=!!K&&!K.fir&&!K.bit;if(K)this.tnI.position.set(TNAX+(K.c-1.5)*1.6,1.35+Math.sin(t*6)*.06,TNAZ+2.9);this.tnF.visible=!!K&&!!K.fir;if(K&&K.fir)this.tnF.position.set(TNAX-.75+(K.yon>0?1:0)*1.2+Math.sin(t*3)*.05,1.5+Math.sin(K.p*9)*.16,TNAZ+.42);
  for(const S2 of this.tnS){atOynat(S2,t+S2.kok.position.x,0,0);S2.boy.rotation.x=1.25+Math.sin(t*.8+S2.kok.position.x)*.12}
  // kuzular
  const D=Q&&Q.id==='tan-kuzu'&&Q.data.k,ev=S.q['tan-kuzu']||D&&Q.data.ev;this.tnK.forEach((m,i)=>{let X=m.ev[0],Z=m.ev[1],a=m.ev[2]+Math.sin(t*.3+i)*.6,z=Math.max(0,Math.sin(t*1.3+i*2)-.93)*2;if(i>6){const k=D&&D[i-7];if(!D&&!S.q['tan-kuzu']){m.visible=false;return}if(k){if(Q.data.ev){const dx=X-k.x,dz=Z-k.z,L=Math.hypot(dx,dz),h=Math.min(L,7*dt);if(L>.05){k.x+=dx/L*h;k.z+=dz/L*h;a=Math.atan2(dx,dz);z=Math.abs(Math.sin(t*9+i))*.5}}
      else if(k.g){const o=k.g>1?D.find(q=>q.g===k.g-1):{x:y.x-Math.sin(TAN.a)*1.4,z:y.z-Math.cos(TAN.a)*1.4},dx=o.x-k.x,dz=o.z-k.z,L=Math.hypot(dx,dz);if(L>1.3){const h=Math.min(L-1.3,(L>6?17:12)*dt);k.x+=dx/L*h;k.z+=dz/L*h;z=Math.abs(Math.sin(t*10+i))*.32;k.a=Math.atan2(dx,dz)}a=k.a||0}else{a=i+Math.sin(t*.5+i)*.8;z=Math.abs(Math.sin(t*2.2+i))*.12}X=k.x;Z=k.z}}m.visible=true;m.position.set(X,TNYUK(X,Z)+z,Z);m.rotation.y=a});
  // kartal
  {const a=t*.2,e=this.tnE;e.position.set(10+Math.sin(a)*26,17+Math.sin(t*.4)*1.6,-14+Math.cos(a)*18);e.rotation.y=Math.atan2(Math.cos(a)*26,-Math.sin(a)*18);e.rotation.z=-.22;const w=Math.sin(t*.7)>.5?Math.sin(t*8)*.45:.14;e.k[0].rotation.z=-w;e.k[1].rotation.z=w}
  // toz
  {const T=this.tnT;T.L=T.L.filter(q=>(q[2]+=dt*1.5)<1);T.count=T.L.length;T.L.forEach((q,i)=>{const s=.14+q[2]*.4;_m.makeScale(s,s*.7,s);_m.setPosition(q[0],TNYUK(q[0],q[1])+.15+q[2]*.4,q[1]);T.setMatrixAt(i,_m)});T.instanceMatrix.needsUpdate=true}},
hedef(){const K=this.kisi,y=this.yav,at={x:TNAX,z:TNAZ+1.2,hale:1};if(Q&&!TANSIRA.includes(Q.id))return{x:DURAKTN[0],z:DURAKTN[1],hale:1};if(!Q&&tanBitti())return TAN.bin?null:at;
  if(Q&&!TAN.bin&&(Q.id==='tan-kuzu'&&!Q.data.ev||Q.id==='tan-foto'&&Q.data.s<3))return at;
  if(Q&&Q.id==='tan-kuzu'&&!Q.data.ev){const L=Q.data.k.filter(k=>!k.g).sort((a,b)=>Math.hypot(a.x-y.x,a.z-y.z)-Math.hypot(b.x-y.x,b.z-y.z))[0];return L?{x:L.x,z:L.z,hale:1}:{x:AGILX+5.6,z:AGILZ-3.4,hale:1}}
  if(Q&&Q.id==='tan-foto'&&Q.data.s<3){const F=TNFOTO[Q.data.L[Q.data.s]];return Q.miss||Game.t-Q.data.t0>22?{x:F.x,z:F.z,hale:1}:null}
  const k=K[VEREN[Q?Q.id:enAz(TANSIRA)]];return{x:k.x,z:k.z,k,un:1}}};

/* ---- Altın'la tanışma: elma, tımar, eyer ---- */
const TNADIM=[[0,'Altın seni daha tanımıyor. Ona <b>yavaşça</b> ne uzatalım?'],[2,'Seni sevdi! Ama tüyleri <b>tozlanmış</b>. Neyle temizleyelim?'],[3,'Artık pırıl pırıl! <b>Sırtına</b> ne koyalım?']];
const TanDost={async talk(){const id='tan-dost';if(!S.q[id])await talk('tan_merdan','Hoş geldin! Ben Türkmenistan’dan <b>Merdan</b>. Bu da atım <b>Altın</b>. O bir <b>Ahal Teke</b>!','Atla zorla dost olunmaz. <b>Sabır</b> ve <b>şefkat</b> ister. Dener misin?');else await say('tan_merdan','Altın seni özledi. Yine tımar edelim mi?');
    if(!await begin(id,'tan_merdan','Altın’la dost ol'))return;if(TAN.bin)atBin(0);if(!await this.oyna()){objective('<b>Merdan Ağa</b> ile konuş');await sonra('tan_merdan');return}
    await talk('tan_merdan','Bak nasıl <b>altın gibi</b> parlıyor! Türkmenler bu atı evladı gibi sever.');const c=await choose('tan_merdan','Altın çok koştu, terledi. Önce ne yaparız?',['Dinlendirir, su veririz','Biraz daha koştururuz']);await say('tan_merdan',c?'O zaman hastalanır. Bize güvenen hayvana <b>iyi bakmak</b> borcumuzdur.':'Aferin! Bize güvenen hayvana <b>iyi bakmak</b> borcumuzdur.');await finish(id);if(U3.simdi==='tanri'&&!TAN.bin)atBin(1)},
  oyna(){const y=U3.yav,es=[y.x,y.z,y.a],K={s:0,c:1,al:{},p:0,fir:0,yon:1,ey:false,sev:0,bit:0};let bek=0;return U3.bolum({atd:K,kam:()=>K.bit||K.fir?[TNAX-.3,2.6,TNAZ+4.8,TNAX+.1,1.45,TNAZ]:[TNAX,3.7,TNAZ+8,TNAX,.55,TNAZ+1],get ipucu(){return`<span>${g('MOVE')} Seç, tımar et</span><span>${g('A')} Ver</span>`},durum:()=>({at:K.s,c:K.c,fir:K.fir,p:K.p,bit:K.bit}),
    init(){y.x=TNAX-3;y.z=TNAZ+.9;y.a=1.6;U3.pus.x=TNAX-3.8;U3.pus.z=TNAZ+1.6;TAN.a=Math.PI/2;this.yaz()},kapat(){[y.x,y.z,y.a]=es;U3.kp=null},yaz(){bas3(K.fir?`Tımar et! <b>◀ ▶</b><br>${kac(Math.round(K.p*8),8)}`:TNADIM[K.s][1])},
    tikla(p){if(K.bit)return;if(K.fir){this.firca(-K.yon);return}let b=-1,d=130;U3.tnO.forEach((o,i)=>{if(K.al[i])return;const v=new T3.Vector3(o.position.x,.4,o.position.z).project(U3.cam),q=Math.hypot((v.x+1)*960-p.x,(1-v.y)*540-p.y);if(q<d){d=q;b=i}});if(b>=0){K.c=b;this.A()}},
    firca(a){K.yon=a;K.p=Math.min(1,K.p+.125);Snd.tone(a>0?300:250,0,.12,.04,'sawtooth',180);if(K.p>=1){K.fir=0;K.s=2;K.c=3;Snd.good()}this.yaz()},
    A(){if(K.bit)return;if(K.fir){this.firca(-K.yon);return}if(K.al[K.c])return;if(K.c===1){Snd.hint();toast('Davul sesi onu <b>korkutur</b>! Sakin olalım.',2600);return}if(K.c!==TNADIM[K.s][0]){Snd.hint();toast(K.s===0?'Önce bir <b>ikramla</b> kendimizi sevdirelim.':K.s===1?'Eyerden önce tüyleri <b>temizlenmeli</b>.':'Onu zaten kullandık.',2600);return}
      K.al[K.c]=1;Snd.pick();if(K.s===0){K.sev=2;K.s=1;K.c=2}else if(K.s===1){K.fir=1;y.x=TNAX-1.75;y.z=TNAZ+.95}else{K.ey=true;K.bit=.01;Snd.fanfare();bas3('<b>Altın</b> artık dostun!');return}this.yaz()},
    tik(dt){K.sev=Math.max(0,K.sev-dt);if(K.bit){K.bit+=dt;if(K.bit>2.4)this.bit(true);return}bek-=dt;const a=Input.x>.45?1:Input.x<-.45?-1:0;if(!a){bek=0;return}if(bek>0)return;bek=.24;if(K.fir){if(a!==K.yon||K.p===0)this.firca(a);return}let c=K.c;do c+=a;while(c>=0&&c<4&&K.al[c]);if(c>=0&&c<4){K.c=c;Snd.move()}}})}};

/* ---- kayıp kuzular ---- */
const TanKuzu={async talk(){const id='tan-kuzu';if(!S.q['tan-dost']){await say('tan_cildiz','Merhaba, ben <b>Cıldız</b>! Adım “yıldız” demek. Önce <b>Merdan Ağa</b> ile Altın’ı tanı, sonra bana gel.');return}
    if(Q&&Q.id===id){if(!Q.data.ev)return say('tan_cildiz',Q.data.k.every(k=>k.g)?'Hepsini buldun! Onları <b>ağıla</b> kadar getir.':'Kuzular yaylada bir yerde. Altın’la yanlarına git, peşine takılırlar.');return this.say()}
    if(!S.q[id])await talk('tan_cildiz','Ben <b>Cıldız</b>, adım “yıldız” demek. Beş kuzum kaçtı! Yayla çok büyük, yaya <b>yetişemem</b>.','Altın’la onları bulur musun? Yanlarına gidince <b>peşine takılırlar</b>.');else await say('tan_cildiz','Yaramazlar yine kaçtı! Yardım eder misin?');
    if(await begin(id,'tan_cildiz','Kayıp kuzuları bul: <b>0 / 5</b>',{k:TNKUZU.map(([x,z])=>({x,z}))})&&!TAN.bin)toast('Önce <b>Altın’a</b> bin!',2600)},
  async say(){await say('tan_cildiz','Yaşasın, hepsi geldi! Haydi sayalım. Sürümde toplam <b>12 kuzu</b> var.');while(await choose('tan_cildiz','5 kuzu kaçınca ağılda kaç kuzu kalmıştı?',['7','5','8'])!==0){Snd.hint();await say('tan_cildiz','12’den geriye 5 say: 11, 10, 9, 8, <b>…</b>')}Snd.good();await talk('tan_cildiz','Doğru, 12 − 5 = <b>7</b>! Teşekkür ederim. Dedem “dostu <b>zor günde</b> tanırsın” der.');await finish('tan-kuzu')}};

/* ---- Lily'nin fotoğrafları: İngilizce istek, doğru yer ---- */
const TanFoto={ist(F){return`Please take a photo of the <b>${F.w}</b>.`},
  async talk(){const id='tan-foto';if(!S.q['tan-dost']){await say('tan_lily','Hello! Ben <b>Lily</b>. Önce şu güzel atla tanış, sonra bana gel.');return}
    if(Q&&Q.id===id){if(Q.data.s>2)return this.son();return say('tan_lily',this.ist(TNFOTO[Q.data.L[Q.data.s]]))}
    if(!S.q[id])await talk('tan_lily','Hello! Ben <b>Lily</b>. Ayağım yoruldu ama üç <b>fotoğraf</b> istiyorum. Makinemi sana versem?','Kelimeler kolay: <b>lake</b> göl, <b>mountain</b> dağ, <b>eagle</b> kartal.');else await say('tan_lily','Hello! Üç yeni fotoğraf çeker misin?');
    const L=shuffle([0,1,2]);if(!await begin(id,'tan_lily',this.ist(TNFOTO[L[0]]),{L,s:0,t0:Game.t}))return;await this.iste();if(!TAN.bin)toast('Önce <b>Altın’a</b> bin!',2600)},
  async iste(){const F=TNFOTO[Q.data.L[Q.data.s]];objective(this.ist(F));Q.miss=0;Snd.say(`Please take a photo of the ${F.w}.`);await say('tan_lily',this.ist(F));Q.data.t0=Game.t},
  async cek(i){const F=TNFOTO[i],H=TNFOTO[Q.data.L[Q.data.s]];if(F!==H){Q.miss++;Snd.hint();await say('pusula',`Burası <b>${F.w}</b>, yani ${F.t}. Lily <b>${H.w}</b> istedi. Hangisiydi?`);return}
    const r=await this.poz(F);if(!r)return;Snd.say(F.c);await new Promise(res=>{const p=UI.open({cls:'card',html:`<div class="cd"><img alt="" src="${r}" style="width:800px;height:450px;border:14px solid #fff;border-radius:8px;box-shadow:0 6px 18px rgba(0,0,0,.3);display:block;margin:0 auto 14px"><h2>${F.c}</h2><p>${F.d}</p><button class="btn f">${g('A')} Devam</button></div>`,onPress(){p.close();res()},onB(){p.close();res()}})});
    Q.data.s++;if(Q.data.s<3)await this.iste();else{objective('Fotoğrafları <b>Lily’ye</b> götür');toast('Üç fotoğraf da tamam! Lily seni bekliyor.',2600)}},
  poz(F){let u=0,r='';return new Promise(res=>U3.bolum({kam:()=>F.kam.map((v,i)=>i===1||i===4&&F.w!=='mountain'?v+TNYUK(F.kam[0],F.kam[2]):v),ipucu:'<span>📷</span>',durum:()=>({foto:1}),init(){U3.kp=null;Game.fade=1;U3.yav.kok.visible=U3.pus.kok.visible=U3.tnA.kok.visible=false},kapat(){U3.yav.kok.visible=U3.pus.kok.visible=U3.tnA.kok.visible=true;U3.kp=null},
    tik(dt){u+=dt;if(u>1.1&&!r){U3.r.render(U3.sc,U3.cam);const c=document.createElement('canvas');c.width=960;c.height=540;c.getContext('2d').drawImage(U3.r.domElement,0,0,960,540);r=c.toDataURL('image/jpeg',.85);Snd.tone(1800,0,.03,.06,'square');Snd.tone(900,.05,.04,.05,'square');Game.fade=1}if(u>1.5)this.bit(true)}}).then(()=>res(r)))},
  async son(){await say('tan_lily','Wow! <b>Thank you</b>, Yavuz Selim! Hepsi harika olmuş.');while(await choose('tan_lily','“Mountain” hangisiydi?',['Dağ','Göl','Kartal'])!==0){Snd.hint();await say('tan_lily','Hani en yüksek olanı, tepesi <b>karlı</b>…')}Snd.good();await finish('tan-foto')}};

SCN.tanri=()=>{if(TAN.bin){Object.assign(TAN,{bin:0,x:TNAX,z:TNAZ,a:Math.PI/2,h:6,v:0});U3.yav.bacak.forEach(m=>m.rotation.z=0)}U3.sec('tanri');const dost=()=>!!S.q['tan-dost']&&!(Q&&Q.id==='tan-dost');
  const E=[U3.kisiEnt('tan_merdan',()=>TanDost.talk()),U3.kisiEnt('tan_cildiz',()=>TanKuzu.talk(),{r:2.6}),U3.kisiEnt('tan_lily',()=>TanFoto.talk(),{r:2.6}),
   U3.kisiEnt('tan_bakit',()=>talk('tan_bakit','Selamün aleyküm! Bu <b>kartalı</b> yavruyken buldum, yarasını sardım. Şimdi en iyi dostum.','Kırgızlar <b>Manas Destanı’nı</b> da böyle gözü gibi korur. Dünyanın en uzun destanlarındandır.'),{r:2.6}),
   {x:TNAX,z:TNAZ,r:2.3,label:'Altın’a bin',at:1,on:()=>!TAN.bin&&dost(),act:()=>atBin(1)},{x:TNAX,z:TNAZ,r:1.9,label:'Attan in',at:2,on:()=>!!TAN.bin&&!Q,act:()=>atBin(0)},
   ...TNFOTO.map((F,i)=>({x:F.x,z:F.z,r:4,label:'📷 Fotoğraf çek',foto:i,on:()=>!!(Q&&Q.id==='tan-foto'&&Q.data.s<3),act:()=>TanFoto.cek(i)})),
   {x:-33,z:8,r:3,label:'Göle bak',on:()=>!(Q&&Q.id==='tan-foto'),act:()=>say('pusula','Bu <b>Isık Göl</b>! Adı “ılık göl” demek. Kışın bile kolay kolay <b>donmaz</b>.')},
   {x:4,z:-37,r:3,label:'Dağa bak',on:()=>!(Q&&Q.id==='tan-foto'),act:()=>say('pusula','Şu sivri tepe <b>Han Tengri</b>! Yaklaşık <b>7 bin metre</b>. Tepesindeki kar yazın da erimez.')},
   {x:DURAKTN[0],z:DURAKTN[1],r:2.3,label:'Yolculuğa çık',oto:1,act:otobusSor(['Uçakla İstanbul’a',()=>ucakla('istanbul','tanri')],['Uçakla Baykonur’a',()=>ucakla('baykonur','tanri')],['Uçakla Türkistan’a',()=>ucakla('turkistan','tanri')],['Uçakla Kaşgar’a',()=>ucakla('kasgar','tanri')])}];
  return U3.sahne({city:1,yon:.1,start:[3,27],at:{gemi:[3,27]},ents:E})};
