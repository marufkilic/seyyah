'use strict';
/* Ay yolculuğu: Kazakistan'daki Baykonur uzay üssü, roketle uçuş (kısa film) ve Ay yüzeyi.
   Filmin uzay bölümü Baykonur sahnesinde, x = AYUX çevresindedir. */
const BAYSIRA=['ay-roket'],AYSIRA=['ay-zipla','ay-evre'],DURAKBY=[13.6,8.6],AYRX=0,AYRZ=-20,AYUX=2000;
Object.assign(VEREN,{'ay-roket':'ay_serik','ay-zipla':'ay_aysulu','ay-evre':'ay_zehra'});
CITYQ.baykonur=BAYSIRA;CITYN.baykonur='BAYKONUR';CITYQ.ay=AYSIRA;CITYN.ay='AY';
if(U3.q.get('eski')!=='1')PORTS.baykonur={n:'Baykonur',u:'Kazakistan',p:[63.31,45.96],ok:1,hava:1,y:'Bozkırın ortasında gerçek bir uzay üssü. Roketler buradan kalkar.'};
VAR.baykonur='Burası <b>Baykonur</b>, gerçek bir <b>uzay üssü</b>! Uzaya giden ilk insan buradan yola çıktı.';
VAR.ay='<b>Ay’dayız!</b> Burada hava yok. Kaskımızı hiç çıkarmıyoruz. Hadi <b>zıpla</b>, bak ne olacak!';
Object.assign(QUESTS,{
 'ay-roket':{t:'Geri sayım',i:'🚀',learn:['b:gagarin'],fact:'Uzaya giden ilk insan Yuri Gagarin, 12 Nisan 1961’de Baykonur’dan yola çıktı.'},
 'ay-zipla':{t:'Ay taşları',i:'🌑',learn:['b:altida'],fact:'Ay bizi Dünya’dan 6 kat daha zayıf çeker. Bu yüzden orada çok yükseğe zıplarız.'},
 'ay-evre':{t:'Ay’ın yüzleri',i:'🌙',learn:['b:hilal'],fact:'Ay’ın yarısı hep aydınlıktır. Dünya’dan baktığımızda aydınlık kısmın bazen azını, bazen tamamını görürüz.'}});
Object.assign(FACTS,{
 'b:gagarin':{q:'Uzaya giden ilk insan kimdi?',a:'Yuri Gagarin',w:['Evliya Çelebi','İbn Battûta'],h:'1961’de Baykonur’dan yola çıktı.'},
 'b:altida':{q:'Dünya’da 30 kilo gelen taş, Ay’da kaç kilo gelir?',a:'5',w:['30','10'],h:'Ay 6 kat zayıf çeker: 30 ÷ 6 = 5'},
 'b:hilal':{q:'Ramazan ayı, gökte ne görününce başlar?',a:'Hilal',w:['Dolunay','Güneş'],h:'Hilal, Ay’ın incecik göründüğü hâlidir.'}});
Object.assign(CAST,{
 ay_serik:{name:'Serik Amca',skin:'#d9a878',hair:'#3a3f4a',hs:'cap',cap:'#e8792f',top:'#3f6f9a',vest:'#e8792f',pants:'#33414d',mous:1},
 ay_aysulu:{name:'Aysulu',skin:'#e6b88c',hair:'#1d1410',hs:'bun',top:'#3f6f9a',pants:'#33414d'},
 ay_zehra:{name:'Zehra',skin:'#eec39a',hair:'#c4433a',hs:'scarf',top:'#f4f6f8',pants:'#dfe5ea'}});

/* ================= ORTAK PARÇALAR ================= */
/* uzay kıyafeti: kişinin üstüne giydirilir, parçalar geri verilir (Yavuz Selim'de açılıp kapanır) */
function uzayGiy(k){const L=[],BY='#f4f6f8',GR='#cfd7de',TR='#e8792f',mk=(p,f)=>{const q=new Yigin();f(q);const m=q.ag(1);p.add(m);L.push(m);return m};
  const cam=(p,r,yy,zz)=>{const m=new T3.Mesh(new T3.SphereGeometry(r,24,16),new T3.MeshLambertMaterial({color:'#dff4ff',transparent:true,opacity:.2,depthWrite:false}));m.position.set(0,yy,zz);m.renderOrder=3;p.add(m);L.push(m)};
  if(k.kedi){cam(k.bas,.33,.05,0);mk(k.bas,q=>q.hal(.2,.04,BY,0,-.2,-.04,{r:[Math.PI/2-.4,0,0]}));mk(k.gov,q=>{q.kap(.185,.26,BY,0,.33,-.02,{r:[Math.PI/2,0,0]});q.kutu(.18,.14,.2,GR,0,.49,-.06);q.hal(.19,.02,TR,0,.33,-.12)});return L}
  cam(k.bas,.53,.03,0);mk(k.bas,q=>q.hal(.3,.06,BY,0,-.36,-.01,{r:[Math.PI/2,0,0]}));
  mk(k.gov,q=>{q.sil(.27,.34,.6,BY,0,.47,0,{k:18,g:.1});q.top(.27,BY,0,1.05,0,{s:[1.1,.42,1]});q.sil(.345,.345,.06,TR,0,.5,0,{k:18});q.kutu(.3,.2,.1,GR,0,.76,.27);for(const [x,r] of [[-.08,'#e0483a'],[0,'#f2c23b'],[.08,'#3fae6a']])q.top(.024,r,x,.88,.325);q.kutu(.52,.6,.26,GR,0,.5,-.4);q.kutu(.4,.1,.28,TR,0,.9,-.4);for(const s of [-1,1])q.sil(.05,.05,.4,BY,s*.16,.58,-.54,{k:8})});
  k.kol.forEach(m=>mk(m,q=>{q.kap(.106,.27,BY,0,-.17,0);q.hal(.105,.022,TR,0,-.34,0,{r:[Math.PI/2,0,0],k:12});q.top(.1,GR,0,-.44,.01)}));
  k.bacak.forEach(m=>mk(m,q=>{q.kap(.122,.24,BY,0,-.2,0);q.top(.14,GR,0,-.41,.05,{s:[1,.72,1.45]})}));if(k.atki)L.atki=k.atki;return L}
const uzayGoster=a=>{for(const k of [U3.yav,U3.pus]){if(a&&!k.uzL)k.uzL=uzayGiy(k);if(k.uzL){k.uzL.forEach(m=>m.visible=a);if(k.uzL.atki)k.uzL.atki.visible=!a}}};
{const s=U3.sec;U3.sec=function(id){s.call(this,id);uzayGoster(id==='ay')}}
/* Dünya'nın resmi: gerçek kıta şekilleri */
const dunyaTopu=(r,o={})=>{const m=new T3.Mesh(new T3.SphereGeometry(r,r>30?72:40,r>30?48:24),new T3.MeshLambertMaterial({fog:false,map:doku(1024,512,(c,w,h)=>{const X=l=>(l+180)/360*w,Y=a=>(90-a)/180*h;c.fillStyle='#2f7fc4';c.fillRect(0,0,w,h);c.fillStyle='#5fa85a';for(const q of GEO.land){c.beginPath();for(let i=0;i<q.length;i+=2)c.lineTo(X(q[i]),Y(q[i+1]));c.fill()}
  c.save();c.globalCompositeOperation='source-atop';c.fillStyle='rgba(226,196,128,.85)';for(const [a,b,p,q] of [[8,22,30,8],[45,24,12,8],[62,42,14,6],[100,42,14,5],[133,-25,14,7]]){c.beginPath();c.ellipse(X(a),Y(b),p/360*w,q/180*h,0,0,TAU);c.fill()}c.restore();
  c.fillStyle='#f4f8fb';c.fillRect(0,Y(-68),w,h);c.fillRect(0,0,w,Y(82));const R=seeded(8);c.fillStyle='rgba(255,255,255,.5)';for(let i=0;i<46;i++){const x=R()*w,y=h*.14+R()*h*.7,L=30+R()*80;for(let k=0;k<5;k++){c.beginPath();c.ellipse(x+k*L*.2,y+Math.sin(k+i)*6,L*.3,5+R()*7,0,0,TAU);c.fill()}}})}));m.rotation.y=-(Math.PI/2+(o.lon??35)*Math.PI/180);return m};
const aySiyah={gok:['#04060d','#04060d','#02030a'],yarim:['#9fb2d8','#4a4a55',.85],gunes:['#fffaf0',3.1],bulut:0};
function yildizlar(r,n,to){const R=seeded(to),p=[],c=[];for(let i=0;i<n;i++){const h=R()*2-1,a=R()*TAU,q=Math.sqrt(1-h*h);p.push(Math.sin(a)*q*r,h*r,Math.cos(a)*q*r);const k=.4+R()*.6;_c.set(['#ffffff','#cfe0ff','#ffe9c8'][i%3]);c.push(_c.r*k,_c.g*k,_c.b*k)}const q=new T3.BufferGeometry();q.setAttribute('position',new T3.Float32BufferAttribute(p,3));q.setAttribute('color',new T3.Float32BufferAttribute(c,3));return new T3.Points(q,new T3.PointsMaterial({size:7,sizeAttenuation:false,vertexColors:true,transparent:true,depthWrite:false,fog:false,map:isikDoku(),blending:T3.AdditiveBlending}))}
/* roketin üç parçası: yan motorlar, gövde, kapsül. Tabanı y=0 */
const ROKET=[y=>{for(let i=0;i<4;i++){y.it(0,0,0,i*Math.PI/2+Math.PI/4);y.sil(.16,.74,6.4,'#f4f6f8',0,.7,1.55,{k:18,r:[-.09,0,0]});y.sil(.62,.75,.9,'#d8352f',0,.72,1.8,{k:18,r:[-.09,0,0]});y.sil(.34,.52,.7,'#5b6670',0,.08,1.86,{k:14});y.cik()}},
 y=>{y.sil(1.02,1.12,8.6,'#f4f6f8',0,.8,0,{k:26});for(const [h,b] of [[1.5,.5],[7.9,.7]])y.sil(1.13,1.13,b,'#d8352f',0,h,0,{k:26});y.sil(1.1,1.1,.16,'#33414d',0,9.3,0,{k:26});for(const [x,z] of [[-.4,-.4],[.4,-.4],[-.4,.4],[.4,.4]])y.sil(.2,.36,.8,'#5b6670',x,.05,z,{k:12})},
 y=>{y.sil(1.02,1.02,1.7,'#f4f6f8',0,9.46,0,{k:26});y.sil(.34,1.02,1.9,'#e9eef2',0,11.16,0,{k:26});y.sil(.05,.32,1,'#d8352f',0,13.06,0,{k:16});y.sil(.04,.05,.9,'#d8352f',0,14,0,{k:6});y.sil(1.04,1.04,.2,'#d8352f',0,9.7,0,{k:26});for(let i=0;i<4;i++){y.it(0,10.55,0,i*Math.PI/2);y.hal(.24,.05,'#8b98a3',0,0,1.02,{k:18});y.top(.22,'#2f6f9f',0,0,.96,{s:[1,1,.4]});y.cik()}}];
/* motor uğultusu: yalnızca Dünya'da duyulur */
const aySes={ac(){if(!S.set.sfx||!Snd.ready||this.g)return;const c=Snd.ctx,n=c.sampleRate*2|0,b=c.createBuffer(1,n,c.sampleRate),D=b.getChannelData(0);let v=0;for(let i=0;i<n;i++){v=v*.97+(Math.random()*2-1)*.06;D[i]=v}const s=c.createBufferSource(),f=c.createBiquadFilter(),q=this.g=c.createGain();s.buffer=b;s.loop=true;f.type='lowpass';f.frequency.value=260;q.gain.setValueAtTime(0,c.currentTime);q.gain.linearRampToValueAtTime(.5,c.currentTime+1.6);s.connect(f);f.connect(q);q.connect(c.destination);s.start();this.s=s},
 kes(sn=1){const q=this.g,s=this.s;if(!q)return;this.g=null;const c=Snd.ctx;q.gain.cancelScheduledValues(c.currentTime);q.gain.setValueAtTime(q.gain.value,c.currentTime);q.gain.linearRampToValueAtTime(0,c.currentTime+sn);try{s.stop(c.currentTime+sn+.1)}catch(e){}}};

/* ================= BAYKONUR ================= */
const SAYI={10:'ten',9:'nine',8:'eight',7:'seven',6:'six',5:'five',4:'four',3:'three',2:'two',1:'one'};
U3.yer.baykonur={sinir:[-19,-11,39,26],alan:[[-17,17,-8.4,12.4]],sira:()=>S.q['ay-roket']?null:'ay-roket',get yolda(){return AYSIRA.every(k=>S.q[k])?'Tanrı Dağları’na gitmek için durağa git':'Ay’a gitmek için rokete bin'},sis:'#ecdcb8',hava:{gok:['#f7e4bc','#a9d4ea','#3f8fd2'],yarim:['#f3f8ff','#cdb27a',1.6],gunes:['#fff1cc',2.5],bulut:1},
kur(sc){const y=new Yigin(),u=new Yigin(),R=seeded(77),dz=(r,o)=>new T3.MeshLambertMaterial(Object.assign({color:r},o)),BT='#c9ced2',CL='#7d8a94';
  this.zemin(-300,300,-300,300,dz('#c2b070'),-.08);this.zemin(-18.4,18.4,-9.4,14,tasYer('#aab1b5',['#c6ccd0','#bcc3c7','#d0d5d8'],[6,4],3),0);this.zemin(-12,12,-32,-9.4,dz('#b4bbbf'),-.02);this.zemin(-3,3,-300,-32,dz('#a8afb3'),-.04);
  // sarı siyah güvenlik çizgisi
  for(let i=0;i<34;i++)y.kutu(1.04,.05,.4,i%2?'#f2c23b':'#33414d',-17.2+i*1.04,0,-9);for(let i=0;i<12;i++){const x=-16.5+i*3;y.sil(.06,.06,1,'#f4f6f8',x,0,-9.3,{k:7});y.kutu(3,.07,.05,'#d8352f',x+(i<11?1.5:0),.86,-9.3,{s:[i<11?1:.02,1,1]})}
  // fırlatma masası ve kule
  y.sil(4.6,5.2,.9,BT,AYRX,-.05,AYRZ,{k:28});y.sil(3,3,.2,'#5b6670',AYRX,.85,AYRZ,{k:24});for(let i=0;i<4;i++){y.it(AYRX,0,AYRZ,i*Math.PI/2);y.kutu(.3,2.6,.3,CL,0,.9,2.5,{r:[-.25,0,0]});y.cik()}
  {const X=AYRX-5.2,Z=AYRZ;for(const a of [-1,1])for(const b of [-1,1])y.kutu(.26,16,.26,'#d8683a',X+a*1.1,0,Z+b*1.1);for(let i=0;i<8;i++){for(const b of [-1.1,1.1]){y.kutu(2.4,.14,.14,'#d8683a',X,i*2+1.9,Z+b);y.kutu(2.9,.1,.1,'#c4582c',X,i*2+.9,Z+b,{r:[0,0,i%2?.68:-.68]})}for(const a of [-1.1,1.1])y.kutu(.14,.14,2.4,'#d8683a',X+a,i*2+1.9,Z)}for(const h of [6.4,10.4])y.kutu(3.1,.24,1,CL,X+2.4,h,Z);y.sil(.05,.05,3,CL,X,16,Z,{k:6});y.top(.16,'#ff5544',X,19,Z)}
  // kumanda binası, çanak anten
  y.kutu(9,3.6,5,'#e9e4d6',-13,0,-14.6);y.kutu(9.3,.3,5.3,'#3f6f9a',-13,3.6,-14.6);y.kutu(8,1.1,.1,'#4f8fb5',-13,1.5,-12.08);for(let i=0;i<7;i++)y.kutu(.1,1.1,.14,'#e9e4d6',-16.4+i*1.14,1.5,-12.08);
  {const l=yaziLevha('BAYKONUR UZAY ÜSSÜ',7.4,.9,'#3f6f9a','#ffffff',92);l.position.set(-13,3.2,-11.98);sc.add(l)}
  y.sil(.3,.5,3.2,BT,19,0,-15.4,{k:12});{const q=new Yigin();q.top(2,'#f4f6f8',0,0,0,{k:26,k2:8,t0:Math.PI*.64,t1:Math.PI*.36,s:[1,.9,1]});q.sil(.04,.04,1.3,CL,0,-1.7,0,{k:6});q.top(.14,'#d8352f',0,-.3,0);const m=q.ag(1,MATC);m.position.set(19,4.7,-15.4);m.rotation.set(.9,0,.35);sc.add(m)}
  this.duvar.push([-17.6,-8.4,-17.2,-12,3.9],[AYRX-6.6,AYRX+2,AYRZ-2,AYRZ+2,16]);
  // Gagarin'in adı yazılı küçük anıt: gökyüzüne kalkan iz
  {const X=-8.6,Z=-5.4;y.sil(1,1.2,.5,'#8b98a3',X,0,Z,{k:20});y.sil(.05,.34,3.6,'#dfe5ea',X,.5,Z,{k:12,r:[0,0,-.16]});y.it(X+.36,4.4,Z);y.ekle(new T3.ConeGeometry(.2,.7,10),'#d8352f',0,0,0,{r:[0,0,-.16]});y.cik();const l=yaziLevha('12 NİSAN 1961',1.7,.34,'#33414d','#f2c23b',96);l.position.set(X,.32,Z+1.21);l.rotation.x=-.1;sc.add(l);this.engel.push({x:X,z:Z,r:1.3})}
  // roket
  this.byP=ROKET.map(f=>{const q=new Yigin();f(q);return q.ag(1)});const kop=()=>{const g=new T3.Group();g.p=this.byP.map(m=>{const c=new T3.Mesh(m.geometry,MAT);c.castShadow=true;g.add(c);return c});const l=new T3.Mesh(new T3.PlaneGeometry(3.6,.9),new T3.MeshLambertMaterial({transparent:true,map:doku(512,128,c=>{c.fillStyle='#d8352f';c.font=`bold 108px ${FONT}`;c.textAlign='center';c.textBaseline='middle';c.fillText('HİLÂL',256,70)})}));l.rotation.z=Math.PI/2;l.position.set(0,5.2,1.12);g.p[1].add(l);
    const a=new T3.Mesh(new T3.ConeGeometry(1.2,4.6,18,1,true),new T3.MeshBasicMaterial({color:'#ffb347',transparent:true,opacity:.85,fog:false,depthWrite:false,side:T3.DoubleSide})),b=new T3.Mesh(new T3.ConeGeometry(.65,3,14,1,true),new T3.MeshBasicMaterial({color:'#fff3c4',fog:false}));for(const m of [a,b])m.rotation.x=Math.PI;a.position.y=-2.1;b.position.y=-1.3;g.al=new T3.Group();g.al.add(a,b);g.al.visible=false;g.add(g.al);sc.add(g);return g};
  this.byR=kop();this.byR.position.set(AYRX,1.05,AYRZ);this.byU=kop();
  {const m=new T3.InstancedMesh(new T3.SphereGeometry(1,10,8),dz('#f6f2ea'),60);m.frustumCulled=false;m.count=0;sc.add(m);this.byD=m}
  // uzay bölümü: yıldızlar, Dünya, Ay
  {const g=this.byG=new T3.Group();g.position.set(AYUX,0,0);const e=this.byE=dunyaTopu(60,{lon:46});e.position.set(-30,-74,-46);e.rotation.x=-.42;const h=new T3.Mesh(new T3.SphereGeometry(61.2,72,48),new T3.MeshBasicMaterial({color:'#4fa8ff',transparent:true,opacity:.45,fog:false,side:T3.BackSide,depthWrite:false}));e.add(h);
   const a=this.byA=new T3.Mesh(new T3.SphereGeometry(10,36,24),new T3.MeshLambertMaterial({fog:false,map:ayDoku(5)}));a.position.set(44,19,-70);g.add(e,a,yildizlar(300,700,4));g.visible=false;sc.add(g)}
  // geri sayım: büyük sayı tablosu ve kelime levhaları
  y.kutu(5.4,4.4,.4,'#33414d',11.4,2.2,-13);for(const k of [-2,2])y.kutu(.3,2.3,.3,'#33414d',11.4+k,0,-13);
  this.bySay={};for(const n in SAYI){const t=doku(256,204,(c,w,h)=>{c.fillStyle='#10202a';c.fillRect(0,0,w,h);c.fillStyle='#ffcf4a';c.font=`bold 170px ${FONT}`;c.textAlign='center';c.textBaseline='middle';c.fillText(n,w/2,h/2+10)});this.bySay[n]=t}
  this.byT=new T3.Mesh(new T3.PlaneGeometry(5,4),new T3.MeshBasicMaterial({map:this.bySay[10]}));this.byT.position.set(11.4,4.4,-12.78);sc.add(this.byT);
  this.byK={};for(let n=1;n<6;n++){const g=new T3.Group(),q=new Yigin();q.kutu(2.7,1.2,.16,'#3f6f9a',0,0,-.1);for(const k of [-1,1])q.kutu(.12,1.9,.12,'#5b6670',k,-1.9,-.1);g.add(q.ag(1));const l=yaziLevha(SAYI[n],2.5,1,'#fff6dc','#2b3a42',118);l.material=new T3.MeshBasicMaterial({map:l.material.map});l.position.set(0,.6,.01);g.add(l);g.visible=false;sc.add(g);this.byK[n]=g}
  {const s=new Yigin();s.ekle(new T3.ConeGeometry(.24,.42,4),'#ffcf4a',0,0,0,{r:[Math.PI,0,0]});this.byI=s.ag(0);this.byI.visible=false;sc.add(this.byI)}
  // bayraklar, araçlar, bozkır
  y.sil(.06,.08,6,'#e9eef2',-4.6,0,-8.2,{k:8});{const b=bayrak('kz',1.4);b.position.set(-4.55,4.5,-8.2);sc.add(b)}y.sil(.06,.08,6,'#e9eef2',4.6,0,-8.2,{k:8});{const b=bayrak('tr',1.4);b.position.set(4.65,4.5,-8.2);sc.add(b)}this.engel.push({x:-4.6,z:-8.2,r:.3},{x:4.6,z:-8.2,r:.3});
  otobus3(sc,16.6,8.6,-Math.PI/2,'TÜRKİSTAN');this.engel.push({k:[15,18,4.5,12.7]});this.duvar.push([15.2,18,4.7,12.5,4]);
  for(let i=0;i<150;i++){const a=R()*TAU,r=26+R()*120,x=Math.sin(a)*r,z=Math.cos(a)*r;if(Math.abs(x)<20&&z>-36&&z<16||Math.abs(x)<5&&z<0)continue;for(let k=0;k<3;k++)u.ekle(new T3.ConeGeometry(.24,.6+R()*.4,4),['#b7a95c','#a69a50','#cbbd70'][k],x+k*.3,.25,z+R()*.4)}
  for(const [x,z,a,r,k] of [[-27,10,1.2,'#a8683a','#3a2618'],[-30,4,.4,'#d9c39a','#8a6a44'],[27,-2,-1.4,'#6b4a36','#2b1c14']]){u.it(x,0,z,a);at3(u,r,k);u.cik()}
  for(const [x,z,w,h,to] of [[90,-210,190,10,3],[-110,-200,170,9,4],[210,-60,150,8,5],[-210,-20,150,8,6]])dag(u,x,z,w,h,w*.45,'#b3a274',to);
  sc.add(y.ag(3),u.ag(0));this.koy('ay_serik',3.4,-4.4,-.3);this.koy('ay_aysulu',-3.6,-4.2,.5);for(const id of ['ay_serik','ay_aysulu'])this.engel.push({x:this.kisi[id].x,z:this.kisi[id].z,r:.42})},
oynat(dt,t){const M=this.mod,C=M&&M.say,F=M&&M.film3;for(const n in this.byK){const i=C&&C.sec?C.sec.indexOf(+n):-1,g=this.byK[n];g.visible=i>=0;if(i>=0){const s=C.c===i;g.position.set((i-1)*3.1,2+(s?.12:0),-2.4);g.scale.setScalar(s?1.12:1)}}
  this.byI.visible=!!(C&&C.sec);if(C&&C.sec)this.byI.position.set((C.c-1)*3.1,3.95+Math.sin(t*6)*.07,-2.3);const m=this.bySay[C?clamp(C.n,1,10):10];if(this.byT.material.map!==m)this.byT.material.map=m;
  this.byG.visible=this.byU.visible=!!F&&F.s>1;this.byR.visible=!(F&&F.s>1);if(!F){this.byR.position.y=1.05;this.byR.al.visible=false;this.byD.count=0}else F.ciz.call(this,dt,t)},
hedef(){const k=this.kisi.ay_serik;if(Q&&![...BAYSIRA,...AYSIRA].includes(Q.id))return{x:DURAKBY[0],z:DURAKBY[1],hale:1};if(!Q&&BAYSIRA.concat(AYSIRA).every(k=>S.q[k]))return{x:DURAKBY[0],z:DURAKBY[1],hale:1};if(Q?AYSIRA.includes(Q.id):S.q['ay-roket'])return{x:0,z:-7.4,hale:1};return{x:k.x,z:k.z,k,un:1}}};
/* Ay'ın gri, kraterli resmi */
function ayDoku(to,w=512){return doku(w,w/2,(c,W2,h)=>{const R=seeded(to);c.fillStyle='#b9babd';c.fillRect(0,0,W2,h);c.fillStyle='rgba(120,124,134,.55)';for(let i=0;i<9;i++){c.beginPath();c.ellipse(W2*(.3+R()*.4),h*(.25+R()*.45),18+R()*40,12+R()*26,R(),0,TAU);c.fill()}for(let i=0;i<150;i++){const x=R()*W2,y=h*.08+R()*h*.84,r=1.5+R()*R()*13;c.fillStyle='rgba(225,226,230,.75)';c.beginPath();c.arc(x,y,r,0,TAU);c.fill();c.fillStyle='rgba(135,138,148,.8)';c.beginPath();c.arc(x+r*.12,y+r*.12,r*.76,0,TAU);c.fill()}})}

/* ---- geri sayım: sayının İngilizcesini bul ---- */
const AyRoket={async talk(){const id='ay-roket';if(!S.q[id])await talk('ay_serik','Selâm Yavuz Selim! Roketimizin adı <b>Hilâl</b>. Kalkıştan önce <b>geri sayım</b> yaparız.','Uzayda herkes İngilizce de konuşur: 5 <b>five</b>, 4 <b>four</b>, 3 <b>three</b>, 2 <b>two</b>, 1 <b>one</b>.','Ben başlayayım, sonunu sen sayar mısın?');else await say('ay_serik','Roket hazır! Yine geri sayım yapalım mı?');
    if(!await begin(id,'ay_serik','Geri sayımı tamamla'))return;if(!await this.say()){objective('<b>Serik Amca</b> ile konuş');await sonra('ay_serik');return}await this.git(1)},
  say(){const y=U3.yav,es=[y.x,y.z,y.a],K={n:10,sec:null,c:1,bit:0};let sr=-.9,bek=0;return U3.bolum({say:K,kam:()=>[0,4.4,7.4,1.4,6.6,-20],ipucu:`<span>${g('MOVE')} Kelime seç</span><span>${g('A')} Söyle</span>`,durum:()=>({n:K.n,sec:K.sec,c:K.c,bit:K.bit}),
    init(){y.x=-7;y.z=1;y.a=Math.PI;U3.pus.x=-8;U3.pus.z=1.4;bas3('Serik Amca sayıyor. <b>Dinle!</b>')},kapat(){[y.x,y.z,y.a]=es;U3.kp=null},
    yaz(){bas3(`<span style="font-size:1.7em"><b>${K.n}</b></span> &nbsp;İngilizce nasıl söylenir?`)},
    sor(){const o=shuffle([1,2,3,4,5].filter(n=>n!==K.n)).slice(0,2);K.sec=shuffle([K.n,...o]);K.c=1;this.yaz()},
    tikla(p){if(!K.sec)return;let b=-1,d=230;K.sec.forEach((n,i)=>{const v=new T3.Vector3((i-1)*3.1,2.6,-2.4).project(U3.cam),q=Math.hypot((v.x+1)*960-p.x,((1-v.y)*540-p.y)*1.6);if(q<d){d=q;b=i}});if(b>=0){K.c=b;this.A()}},
    yardim(){return K.sec&&!K.bit?`${K.n} = <b>${SAYI[K.n]}</b>. Onu seç!`:''},
    A(){if(!K.sec||K.bit)return;if(K.sec[K.c]!==K.n){Snd.hint();K.yan=(K.yan||0)+1;if(K.yan>1)Snd.say(SAYI[K.n]);toast(K.yan>1?this.yardim():`Bu <b>${K.sec[K.c]}</b> demek. Biz <b>${K.n}</b> arıyoruz.`,3000);return}K.yan=0;Snd.say(SAYI[K.n]);Snd.tone(300+(6-K.n)*70,0,.2,.07,'triangle');if(K.n===1){K.sec=null;K.bit=.01;bas3('<span style="font-size:1.5em"><b>Zero!</b></span> &nbsp;Sıfır, kalkış!');Snd.fanfare();return}K.n--;this.sor()},
    tik(dt){if(K.bit){K.bit+=dt;if(K.bit>1.7)this.bit(true);return}if(!K.sec){sr+=dt;if(sr>=0&&!K.bas){K.bas=1;this.soy()}if(sr>1.05){sr=0;K.n--;if(K.n===5){this.sor();return}this.soy()}return}
      bek-=dt;const a=Input.x>.45?1:Input.x<-.45?-1:0;if(!a){bek=0;return}if(bek>0)return;bek=.26;const c=clamp(K.c+a,0,2);if(c!==K.c){K.c=c;Snd.move()}},
    soy(){Snd.say(SAYI[K.n]);Snd.tone(300,0,.12,.05,'triangle');bas3(`<span style="font-size:1.7em"><b>${K.n}</b></span> &nbsp;<b>${SAYI[K.n]}</b>`)}})},
  /* film: kalkış, uzay, parçaların ayrılması, Ay */
  film(){const y=U3.yav,yazi=$('#film p'),Y=[['Motorlar çalıştı. <b>Bismillah</b>, yola çıkıyoruz!',3.6],['Çok hızlanmalıyız. Yoksa Dünya bizi <b>geri çeker</b>.',5.4],['Burası <b>uzay</b>! Hava yok, ses de yok. Yakıtı biten parçaları bırakalım.',0,'Bırak'],['Hafifledik, artık daha kolay gideriz! Büyük parçayı da bırakalım.',0,'Bırak'],['İşte Ay! Gerçekte bu yolculuk yaklaşık <b>üç gün</b> sürer.',6]];
    const K={s:-1,u:0,k:0,y:0};const S0=Array.from({length:60},(_,i)=>[i*2.399,.4+(i%7)/7,(i*.618)%1]);
    K.ciz=function(dt,t){const R=this.byR,U=this.byU,m5=this.byM||(this.byM=new T3.Matrix4());
      if(K.s<2){R.al.visible=true;R.al.scale.set(1.6,(K.s?1.5:.5+K.u*.15)*(1+Math.sin(t*50)*.08),1.6);R.position.y=1.05+K.y;const T=K.s?3.6+K.u:K.u;this.byD.count=60;S0.forEach(([a,h,f],i)=>{const u=((T*.35*h+f)%1),r=1.5+u*10,s=Math.min(1,T*.7)*(.7+u*2.4)*(1-Math.pow(u,5));m5.makeScale(s,s*.8,s);m5.setPosition(AYRX+Math.sin(a)*r,.5+u*2.4,AYRZ+Math.cos(a)*r*.8);this.byD.setMatrixAt(i,m5)});this.byD.instanceMatrix.needsUpdate=true;return}
      this.byD.count=0;U.position.set(AYUX,0,0);U.rotation.set(0,.25,-1.15);U.al.visible=K.s<4&&K.k<1||K.s===4&&K.u>.9;U.al.position.y=K.k>1?9.6:0;U.al.scale.set(.9,.8+Math.sin(t*50)*.08,.9);
      const a=K.a1||0,b=K.a2||0;if(K.k>0)K.a1=a+dt;if(K.k>1)K.a2=b+dt;U.p[0].position.set(0,-a*a*.5-a*1.3,0);U.p[0].rotation.y=a*.5;U.p[0].scale.setScalar(1+a*.12);U.p[0].visible=a<6;U.p[1].position.set(-b*.3,-b*b*.5-b*1.4,0);U.p[1].rotation.z=b*.1;U.p[1].visible=b<6;
      this.byE.rotation.y+=dt*.012;const L=K.s===4?Math.min(1,K.u/6):0;this.byE.position.y=-74-(K.top||0)*1.1;K.top=(K.top||0)+dt;this.byA.scale.setScalar(.55+L*1.7);this.byA.rotation.y=.4+t*.01};
    return U3.bolum({film3:K,durum:()=>({s:K.s,k:K.k}),kam:()=>{const h=K.y;if(K.s<1)return[6+K.u*.3,1.9,2.4,0,6.6,AYRZ];if(K.s<2)return[7,2.2+h*.35,3,0,7+h*1.02,AYRZ];if(K.s<4)return[AYUX+3.4-K.top*.05,4.6,19-K.top*.06,AYUX+4.4,1.6,0];return[AYUX+4-K.u*.2,5.6,15.4,AYUX+12+K.u*.5,5.6,0]},
      ileri2(){K.s++;K.u=0;if(K.s>=Y.length){this.bit(true);return}yazi.innerHTML=`<span>${Y[K.s][0]}</span>`;$('#film small').innerHTML=`${g('A')} ${Y[K.s][2]||'İleri'} &nbsp; ${g('B')} Geç`;if(K.s===0)aySes.ac();if(K.s===2){aySes.kes(.5);U3.hava(aySiyah);U3.kp=null;Game.fade=1;K.top=0}},
      init(){filmAc(true);y.kok.visible=U3.pus.kok.visible=false;this.ileri2()},
      kapat(){filmAc(false);aySes.kes(.6);y.kok.visible=U3.pus.kok.visible=true;U3.byU.p.forEach(p=>{p.position.set(0,0,0);p.rotation.set(0,0,0);p.scale.setScalar(1);p.visible=true});U3.hava(U3.yer.baykonur.hava);U3.kp=null;Game.fade=1},
      A(){if(K.u<.8)return;if(K.s===2||K.s===3){K.k++;Snd.tone(180,0,.3,.07,'triangle',90)}this.ileri2()},
      tik(dt){K.u+=dt;if(K.s===1)K.y=1.5*K.u*K.u;const d=Y[K.s][1];if(d&&K.u>d)this.ileri2()}})},
  async git(gorev){await this.film();await U3.yukle('ay');Game.enter('ay','gemi');if(gorev){await arrive('ay');if(Q&&Q.id==='ay-roket')await finish('ay-roket')}else await arrive('ay')}};
SCN.baykonur=()=>{U3.sec('baykonur');const E=[U3.kisiEnt('ay_serik',()=>AyRoket.talk()),
   U3.kisiEnt('ay_aysulu',()=>talk('ay_aysulu','Ben <b>Aysulu</b>. Adımın içinde de <b>ay</b> var! Astronotum, Ay’da seni bekleyeceğim.','Uzaya giden ilk Türk, <b>Alper Gezeravcı</b>. 2024’te gitti. Çok çalışırsan sıra <b>sana</b> da gelir!')),
   {x:0,z:-7.6,r:2.2,label:'Rokete bin',roket:1,act:async()=>{if(!S.q['ay-roket']){await say('pusula','Önce <b>Serik Amca</b> ile geri sayım yapalım.');return}await AyRoket.git(0)}},
   {x:-8.6,z:-3.6,r:1.7,label:'Anıta bak',act:()=>say('pusula','<b>Yuri Gagarin</b>, 12 Nisan 1961’de buradan uzaya çıktı. Uzaya giden <b>ilk insan</b> oydu!')},
   {x:DURAKBY[0],z:DURAKBY[1],r:2.1,label:'Yolculuğa çık',oto:1,act:otobusSor(['🐎 Tanrı Dağları’na',()=>ucakla('tanri','baykonur')],['Otobüsle Türkistan’a',()=>otobusle('turkistan')],['Uçakla İstanbul’a',()=>ucakla('istanbul','baykonur')],['Uçakla Semerkant’a',()=>ucakla('semerkant','baykonur')])}];
  return U3.sahne({city:1,yon:.35,start:[8.6,7.4],at:{gemi:[8.6,7.4],ay:[2.4,-3]},ents:E})};

/* ================= AY YÜZEYİ ================= */
/* kraterler: x, z, yarıçap, derinlik */
const AYKR=[[-13,-6.4,4.4,1.1],[12,-7.4,3.8,.95],[-1.6,-10.4,2.5,.6],[17.4,1.4,2.5,.65],[-17,7.4,3,.75],[-34,-26,11,2.6],[30,-32,15,3],[-2,-46,16,3.2],[44,4,12,2.6],[-46,8,13,2.8],[10,34,13,2.6],[-24,34,9,2],[36,30,9,2.2]];
const AYYUK=(x,z)=>{let h=Math.sin(x*.21+1)*Math.cos(z*.17)*.12;for(const [a,b,r,d] of AYKR){const q=Math.hypot(x-a,z-b)/r;if(q>1.7)continue;if(q<1)h-=d*(1-q*q);h+=d*.42*Math.exp(-(((q-1)/.2)**2))}return h};
const AYTAS=[[-8.4,.6],[5.6,-4.4],[14.4,-2.6],[-18,-.6],[-4.6,-5.6]],HOLX=-7,HOLZ=7.4,AYLX=10.6,AYLZ=8.6;
const EVRE=['Yeni ay','Hilal','İlk dördün','Şişkin ay','Dolunay','Şişkin ay','Son dördün','Son hilal'],EVSOR=[[1,'hilal','İncecik görünen Ay'],[2,'ilk dördün','Sağ yarısı aydınlık'],[4,'dolunay','Yusyuvarlak Ay'],[6,'son dördün','Sol yarısı aydınlık']];
U3.yer.ay={sinir:[-22,-14,45,30],alan:[[-20.4,20.4,-12,13.4]],yuk:AYYUK,zip:[1.9,2.7],sessiz:1,sira:()=>AYSIRA.every(k=>S.q[k])?null:enAz(AYSIRA),yolda:'Dünya’ya dönmek için uzay aracına bin',sis:'#04060d',hava:aySiyah,
kur(sc){sc.fog.near=260;sc.fog.far=900;const y=new Yigin(),R=seeded(19),GR='#a9abb0',KY='#86888f',AL='#d9a93a';
  {const q=new T3.PlaneGeometry(132,132,132,132);q.rotateX(-Math.PI/2);const p=q.attributes.position,c=[];for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),h=AYYUK(x,z);p.setY(i,h);const k=clamp(.62+h*.1+(R()-.5)*.05,.4,.8);c.push(k,k,k*1.03)}q.setAttribute('color',new T3.Float32BufferAttribute(c,3));q.computeVertexNormals();const m=new T3.Mesh(q,new T3.MeshLambertMaterial({vertexColors:true}));m.receiveShadow=true;sc.add(m)}
  for(const [a,b,c,d] of [[-400,400,-400,-65.6],[-400,400,65.6,400],[-400,-65.6,-65.6,65.6],[65.6,400,-65.6,65.6]])this.zemin(a,b,c,d,new T3.MeshLambertMaterial({color:'#c6c6cc'}),-.05);
  for(const [x,z,w,h,to] of [[-70,-120,90,20,3],[40,-140,120,16,4],[120,-70,80,20,5],[-130,-30,80,22,6],[-110,90,100,16,7],[110,90,90,18,8],[0,140,140,14,9]])dag(y,x,z,w,h,w*.6,to%2?'#a4a5ab':'#94959c',to);
  sc.add(yildizlar(360,900,12));
  // Dünya: gökte hep aynı yerde
  {const e=this.amE=dunyaTopu(19);e.position.set(-46,66,-215);sc.add(e);const s=new T3.Sprite(new T3.SpriteMaterial({map:isikDoku(),color:'#6fb6f0',opacity:.4,fog:false,depthWrite:false,transparent:true}));s.scale.setScalar(66);s.position.set(-47,67,-222);sc.add(s)}
  // küçük kayalar
  for(let i=0;i<150;i++){const x=(R()-.5)*120,z=(R()-.5)*110,s=.08+R()*R()*(Math.abs(x)<21&&Math.abs(z)<14?.22:1.3);y.ekle(new T3.DodecahedronGeometry(s),i%2?GR:KY,x,AYYUK(x,z)+s*.3,z,{r:[R()*3,R()*3,0],s:[1,.7,1]})}
  // üstünde Ay taşı duran yüksek kayalar
  const TS=['#7fd0e8','#f2c23b','#e88aa0','#9fe0a0','#c4a0f0'];this.amT=AYTAS.map(([x,z],i)=>{const h=AYYUK(x,z);y.ekle(new T3.DodecahedronGeometry(1),i%2?'#8f9198':'#999ba2',x,h+.7,z,{s:[.95,1.15,.9],r:[0,i,0],g:.3});this.engel.push({x,z,r:1});this.duvar.push([x-.8,x+.8,z-.8,z+.8,h+1.9]);
    const o=new T3.Group(),m=new T3.Mesh(new T3.IcosahedronGeometry(.27),new T3.MeshLambertMaterial({color:TS[i],emissive:TS[i],emissiveIntensity:.35,flatShading:true})),s=new T3.Sprite(new T3.SpriteMaterial({map:isikDoku(),color:TS[i],opacity:.5,depthWrite:false,transparent:true}));s.scale.setScalar(1.5);o.add(m,s);o.y0=h+2.2;o.position.set(x,o.y0,z);sc.add(o);return o});
  // uzay aracı
  {const h=AYYUK(AYLX,AYLZ);y.it(AYLX,h,AYLZ,-.5);y.sil(1.7,1.9,1.1,AL,0,1.1,0,{k:8,g:.2});y.sil(1.95,1.95,.12,'#5b6670',0,1.05,0,{k:8});y.sil(1.1,1.5,1.5,'#e9eef2',0,2.2,0,{k:10});y.top(.95,'#dfe5ea',0,3.7,0,{s:[1.1,.6,1.1],k:12});y.sil(.5,.8,.7,'#5b6670',0,.45,0,{k:14});for(const k of [-1,1]){y.hal(.3,.05,'#8b98a3',k*.62,3,1.16,{r:[-.2,k*.45,0]});y.top(.27,'#2f6f9f',k*.62,3,1.12,{s:[1,1,.4]})}
   for(let i=0;i<4;i++){y.it(0,0,0,i*Math.PI/2+Math.PI/4);y.sil(.08,.08,2.3,'#c9ced2',0,.05,2.15,{r:[-.6,0,0],k:8});y.sil(.42,.5,.1,AL,0,.02,2.75,{k:14});y.cik()}for(let i=0;i<5;i++)y.kutu(.8,.06,.16,'#c9ced2',0,.3+i*.36,2.5-i*.14);for(const k of [-.4,.4])y.kutu(.07,2.2,.07,'#c9ced2',k,.05,2.2,{r:[-.32,0,0]});
   y.sil(.03,.03,1.3,'#8b98a3',.5,4,0,{k:6});y.top(.09,'#ff5544',.5,5.35,0);y.cik();this.engel.push({x:AYLX,z:AYLZ,r:2.7});this.duvar.push([AYLX-1.9,AYLX+1.9,AYLZ-1.9,AYLZ+1.9,h+4.4])}
  // Türk bayrağı: rüzgâr yok, üstteki çubuk açık tutar
  {const X=8.8,Z=1.2,h=AYYUK(X,Z);y.sil(.05,.05,3.6,'#e9eef2',X,h,Z,{k:8});y.sil(.03,.03,1.9,'#e9eef2',X+.92,h+2.6,Z,{r:[0,0,Math.PI/2],k:6});const q=new T3.PlaneGeometry(1.8,1.2,14,4),p=q.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,Math.sin(p.getX(i)*6)*.05);q.computeVertexNormals();const m=new T3.Mesh(q,new T3.MeshLambertMaterial({side:T3.DoubleSide,map:doku(384,256,c=>FLAG.tr.d(c,256))}));m.position.set(X+.95,h+2.92,Z);m.castShadow=true;sc.add(m);this.engel.push({x:X,z:Z,r:.25})}
  // krater levhaları
  this.amL=[['ULUĞ BEY',-8.6,-3.2,.5],['İBN SÎNÂ',8.2,-6.6,-.5],['BÎRÛNÎ',1.6,-9.2,-.2],['İBNÜ’L-HEYSEM',-14.4,4.4,.5]].map(([ad,x,z,a])=>{const h=AYYUK(x,z);y.it(x,h,z,a);y.sil(.05,.06,1,'#c9ced2',0,0,-.05,{k:8});y.kutu(1.7,.62,.08,'#33414d',0,.86,-.06);y.cik();const l=yaziLevha(ad,1.56,.5,'#f4ecd2','#2b3a42',ad.length>9?74:92);l.position.set(x+Math.sin(a)*.01,h+1.17,z+Math.cos(a)*.01);l.rotation.y=a;sc.add(l);this.engel.push({x,z,r:.45});return[x,z]});
  // Zehra'nın masası: Güneş, Dünya, Ay
  {const h=this.amH=AYYUK(HOLX,HOLZ);y.sil(2.5,2.6,.16,'#33414d',HOLX,h+.72,HOLZ,{k:36});y.sil(.4,.7,.8,'#8b98a3',HOLX,h-.05,HOLZ,{k:14});y.hal(1.55,.02,'#7fd0e8',HOLX,h+.9,HOLZ,{r:[Math.PI/2,0,0],k:60});this.engel.push({x:HOLX,z:HOLZ,r:2.7});
   const gn=new T3.Mesh(new T3.SphereGeometry(.42,22,14),new T3.MeshBasicMaterial({color:'#ffd24a'}));gn.position.set(HOLX+3.1,h+1.35,HOLZ);const s=new T3.Sprite(new T3.SpriteMaterial({map:isikDoku(),color:'#ffd24a',opacity:.75,depthWrite:false,transparent:true}));s.scale.setScalar(1.8);s.position.copy(gn.position);y.sil(.05,.08,1.3,'#8b98a3',HOLX+3.1,h,HOLZ,{k:8});this.engel.push({x:HOLX+3.1,z:HOLZ,r:.5});
   const d=this.amD=dunyaTopu(.42);d.position.set(HOLX,h+1.35,HOLZ);const q=new Yigin();q.top(.21,'#f4f1e4',0,0,0,{k:22,k2:14,f0:Math.PI/2,f1:Math.PI});q.top(.21,'#33363f',0,0,0,{k:22,k2:14,f0:-Math.PI/2,f1:Math.PI});this.amA=new T3.Mesh(q.geo(),new T3.MeshBasicMaterial({vertexColors:true}));sc.add(gn,s,d,this.amA);
   const c=document.createElement('canvas');c.width=320;c.height=400;const t=new T3.CanvasTexture(c);t.colorSpace=T3.SRGBColorSpace;this.amC=c;this.amX=t;this.amV=new T3.Mesh(new T3.PlaneGeometry(2.4,3),new T3.MeshBasicMaterial({map:t}));this.amV.position.set(HOLX,h+3.15,HOLZ-2.9);y.kutu(2.6,3.2,.1,'#5b6670',HOLX,h+1.55,HOLZ-2.98);y.kutu(.16,1.6,.1,'#5b6670',HOLX,h,HOLZ-2.98);this.engel.push({k:[HOLX-1.3,HOLX+1.3,HOLZ-3.3,HOLZ-2.7]});sc.add(this.amV);this.amN=-1}
  // Tulpar: küçük gezici robot
  {const q=new Yigin();q.kutu(.8,.3,1.1,'#f4f6f8',0,.36,0);q.kutu(.86,.08,1.16,'#e8792f',0,.62,0);q.sil(.05,.05,.5,'#8b98a3',0,.7,.3,{k:8});q.kutu(.46,.3,.26,'#f4f6f8',0,1.16,.34);for(const k of [-1,1]){q.top(.085,'#2b3a42',k*.12,1.32,.47,{s:[1,1.2,.5]});q.top(.03,'#fff',k*.12+.025,1.36,.51)}q.kutu(1,.04,.6,'#2f5f9f',0,.78,-.34,{r:[.15,0,0]});const g=this.amR=new T3.Group();g.add(q.ag(1));const w=new Yigin();w.sil(.2,.2,.14,'#33414d',0,-.07,0,{k:14,r:[0,0,Math.PI/2]});w.kutu(.16,.1,.36,'#8b98a3',0,-.05,0);const wg=w.geo();g.w=[];for(const a of [-.5,.5])for(const b of [-.38,0,.38]){const m=new T3.Mesh(wg,MAT);m.castShadow=true;m.position.set(a,.2,b);g.add(m);g.w.push(m)}sc.add(g);this.amP={x:0,z:0}}
  // ayak izleri silinmez
  {const s=new T3.CircleGeometry(.1,12);s.scale(.85,1.75,1);s.rotateX(-Math.PI/2);const m=new T3.InstancedMesh(s,new T3.MeshBasicMaterial({color:'#3c3d44',transparent:true,opacity:.55,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}),600);m.frustumCulled=false;m.count=0;sc.add(m);this.amI={m,n:0,x:99,z:99,s:1}}
  sc.add(y.ag(3));for(const [id,x,z,a] of [['ay_aysulu',3.2,2.2,.2],['ay_zehra',HOLX+3.6,HOLZ-2.4,.6]]){uzayGiy(this.koy(id,x,z,a));this.engel.push({x,z,r:.42})}},
oynat(dt,t){const y=this.yav,M=this.mod,E=M&&M.evre,zi=this.ziplaT>=0,I=this.amI;
  // hafif adımlar
  if(!zi){y.kok.position.y+=Math.abs(Math.sin(y.faz*.5))*.22*(y.v||0);const c=this.pus;c.kok.position.y+=Math.abs(Math.sin(c.faz*.25))*.24*(c.v||0)}
  if(!zi&&Math.hypot(y.x-I.x,y.z-I.z)>.62){I.x=y.x;I.z=y.z;I.s*=-1;const X=y.x+Math.cos(y.a)*.13*I.s,Z=y.z-Math.sin(y.a)*.13*I.s;_m.compose(_v.set(X,AYYUK(X,Z)+.03,Z),_q.setFromEuler(_e.set(0,y.a,0)),new T3.Vector3(1,1,1));I.m.setMatrixAt(I.n%600,_m);I.n++;I.m.count=Math.min(600,I.n);I.m.instanceMatrix.needsUpdate=true}
  this.amE.rotation.y+=dt*.01;this.amD.rotation.y+=dt*.25;
  // Ay taşları
  const D=Q&&Q.id==='ay-zipla'&&Q.data.t;this.amT.forEach((o,i)=>{const v=!!D&&!(D[i]>=1);o.visible=v;if(!v)return;o.rotation.y=t+i;if(D[i]>0){D[i]=Math.min(1,D[i]+dt*2.6);const k=D[i];o.position.set(lerp(AYTAS[i][0],y.x,k),lerp(o.y0,y.kok.position.y+1,k),lerp(AYTAS[i][1],y.z,k));o.scale.setScalar(1-k*.6)}else{o.position.set(AYTAS[i][0],o.y0+Math.sin(t*2+i)*.05,AYTAS[i][1]);o.scale.setScalar(1)}});
  // Ay'ın yeri ve Dünya'dan görünüşü
  const n=E?E.n:1,a=E?E.a:TAU/8;this.amA.position.set(HOLX+Math.cos(a)*1.55,this.amH+1.35,HOLZ-Math.sin(a)*1.55);if(n!==this.amN){this.amN=n;evreCiz(this.amC,n);this.amX.needsUpdate=true}
  // Tulpar dolaşır
  {const P=this.amP,d=Math.hypot(P.x-y.x,P.z-y.z),h=d<2?0:dt*.42;P.a=(P.a||0)+h;P.x=-1.9+Math.sin(P.a)*1.7;P.z=-.6+Math.cos(P.a)*2.3;const r=this.amR;r.position.set(P.x,AYYUK(P.x,P.z),P.z);r.rotation.y=d<2.6?Math.atan2(y.x-P.x,y.z-P.z):Math.atan2(Math.cos(P.a)*1.7,-Math.sin(P.a)*2.3);for(const w of r.w)w.rotation.x+=h*9}},
hedef(){const K=this.kisi,y=this.yav;if(Q&&Q.id==='ay-zipla'&&Q.data.t){const L=AYTAS.map((p,i)=>({x:p[0],z:p[1],i})).filter(p=>!Q.data.t[p.i]).sort((a,b)=>Math.hypot(a.x-y.x,a.z-y.z)-Math.hypot(b.x-y.x,b.z-y.z))[0];if(L)return{x:L.x,z:L.z,hale:1};return{x:K.ay_aysulu.x,z:K.ay_aysulu.z,k:K.ay_aysulu,un:1}}
  if(Q&&!AYSIRA.includes(Q.id)||!Q&&AYSIRA.every(k=>S.q[k]))return{x:AYLX-2.4,z:AYLZ-2.4,hale:1};const k=K[VEREN[Q?Q.id:enAz(AYSIRA)]];return{x:k.x,z:k.z,k,un:1}}};
/* Dünya'dan görünen Ay: n * 45 derece */
function evreCiz(cv,n){const c=cv.getContext('2d'),w=320,X=160,Y=176,r=118,A=n*Math.PI/4;c.fillStyle='#0a1020';c.fillRect(0,0,w,400);const R=seeded(3);c.fillStyle='#cfe0ff';for(let i=0;i<26;i++){c.beginPath();c.arc(R()*w,R()*330,1+R()*1.4,0,TAU);c.fill()}c.fillStyle='#252b3a';c.beginPath();c.arc(X,Y,r,0,TAU);c.fill();
  const s=n<=4?1:-1,k=Math.cos(A);if(n){c.fillStyle='#fbf3d4';c.beginPath();for(let i=0;i<=40;i++){const q=-1+i/20;c.lineTo(X+s*r*Math.sqrt(1-q*q),Y+q*r)}for(let i=40;i>=0;i--){const q=-1+i/20;c.lineTo(X+s*k*r*Math.sqrt(1-q*q),Y+q*r)}c.fill();c.save();c.clip();c.fillStyle='rgba(190,182,160,.6)';for(const [a,b,q] of [[-40,-30,26],[20,-50,18],[46,10,24],[-20,40,30],[60,56,14],[-70,16,14]]){c.beginPath();c.arc(X+a,Y+b,q,0,TAU);c.fill()}c.restore()}
  c.fillStyle='#ffcf4a';c.font=`bold 46px ${FONT}`;c.textAlign='center';c.textBaseline='middle';c.fillText(EVRE[n],X,358)}

/* ---- Ay taşları: kayanın yanında zıpla ---- */
const AyZipla={async talk(){const id='ay-zipla';if(Q&&Q.id===id&&Q.data.t){if(Q.data.t.some(q=>!q))return say('ay_aysulu','Taşlar yüksek kayaların üstünde. Yanlarına git ve <b>zıpla</b>!');return this.tart()}
    if(!S.q[id])await talk('ay_aysulu','Ay’a hoş geldin! Ay bizi <b>zayıf</b> çeker. Burada kuş gibi hafifsin!','Şu yüksek kayaların üstünde <b>beş Ay taşı</b> var. Zıplayıp alır mısın?');else await say('ay_aysulu','Yeni taşlar buldum. Yine zıplayıp toplayalım mı?');
    await begin(id,'ay_aysulu','Zıpla, Ay taşlarını topla: <b>0 / 5</b>',{t:[0,0,0,0,0]})},
  async al(i){const D=Q.data.t;U3.ziplaT=0;Snd.tone(300,0,.5,.05,'triangle',900);await wait(U3.yer.ay.zip[0]*420);if(!Q||Q.id!=='ay-zipla'||D[i])return;D[i]=.01;Snd.pick();const n=D.filter(Boolean).length;objective(n<5?`Zıpla, Ay taşlarını topla: <b>${n} / 5</b>`:'Taşları <b>Aysulu’ya</b> götür')},
  async tart(){await say('ay_aysulu','Harikasın! Haydi tartalım. Bu taşlar Dünya’da <b>30 kilo</b> gelir. Ay ise <b>6 kat</b> zayıf çeker.');if(S.kolay){while(await choose('ay_aysulu','Bu taşlar Ay’da nasıl gelir?',['Daha hafif','Daha ağır'])!==0){Snd.hint();await say('ay_aysulu','Ay bizi <b>zayıf</b> çeker. Zıplayınca sen nasıl hissettin?')}}else{const o=['5 kilo','24 kilo','30 kilo'];while(await choose('ay_aysulu','30’u 6’ya bölersek, taşlar Ay’da kaç kilo gelir?',o)!==0){Snd.hint();await say('ay_aysulu','Altışar say: 6, 12, 18, 24, 30. <b>Kaç kere</b> saydık?')}}
    Snd.good();await talk('ay_aysulu','Evet, sadece <b>5 kilo</b>! Taş aynı taş, ama Ay onu daha az çekiyor.');await finish('ay-zipla')}};

/* ---- Ay'ın yüzleri: Ay'ı Dünya'nın çevresinde döndür ---- */
const AyEvre={async talk(){const id='ay-evre';if(!S.q[id])await talk('ay_zehra','Merhaba, ben <b>Zehra</b>. Türkiye’den geldim. Ay niye bazen ince, bazen yuvarlak görünür, biliyor musun?','Ay, Dünya’nın çevresinde <b>döner</b>. Güneş’in aydınlattığı yüzünü bazen az, bazen çok görürüz. Gel, deneyelim!');else await say('ay_zehra','Ay’ı yine döndürelim mi?');
    if(!await begin(id,'ay_zehra','Ay’ı döndür, istenen şekli bul'))return;if(!await this.oyna()){objective('<b>Zehra</b> ile konuş');await sonra('ay_zehra');return}
    await talk('ay_zehra','Dört şekli de buldun! Hepsi yaklaşık <b>bir ayda</b> olur. “Ay” kelimesi de oradan gelir.');while(await choose('ay_zehra','Ramazan’ın geldiğini anlamak için gökte neyi ararız?',['Hilali','Dolunayı'])!==0){Snd.hint();await say('ay_zehra','Dolunay, ayın <b>ortasında</b> görünür. Başında Ay incecik olur.')}Snd.good();await say('ay_zehra','Evet! İncecik <b>hilal</b> görününce Ramazan başlar.');await finish(id)},
  oyna(){const y=U3.yav,es=[y.x,y.z,y.a],K={t:0,n:0,a:0,bek:0};let bek=0;const h=U3.amH;return U3.bolum({evre:K,kam:()=>[HOLX+.5,h+4.9,HOLZ+5.6,HOLX+.5,h+1.95,HOLZ-.6],ipucu:`<span>${g('MOVE')} Ay’ı döndür</span><span>${g('A')} Buldum</span>`,durum:()=>({t:K.t,n:K.n,hed:EVSOR[K.t]&&EVSOR[K.t][0]}),
    init(){y.x=HOLX-3.6;y.z=HOLZ-1.6;y.a=1.2;U3.pus.x=HOLX-4.2;U3.pus.z=HOLZ-.4;this.yaz()},kapat(){[y.x,y.z,y.a]=es;U3.kp=null},yaz(){const q=EVSOR[K.t];bas3(`${kac(K.t,4)}<br><b>${EVRE[q[0]]}</b> nerede? Bul.<br>${q[2]}`)},
    don(k){K.n=(K.n+k+8)%8;Snd.move()},
    tikla(p){if(K.bek)return;let b=-1,d=95;for(let i=0;i<8;i++){const a=i*TAU/8,v=new T3.Vector3(HOLX+Math.cos(a)*1.55,h+1.35,HOLZ-Math.sin(a)*1.55).project(U3.cam),q=Math.hypot((v.x+1)*960-p.x,(1-v.y)*540-p.y);if(q<d){d=q;b=i}}if(b>=0&&b!==K.n){K.n=b;Snd.move();return}this.A()},
    A(){if(K.bek)return;const q=EVSOR[K.t];if(K.n===q[0]){K.bek=.01;Snd.good();toast(`Doğru! Bu <b>${q[1]}</b>.`,1400);return}Snd.hint();toast(K.n===7&&K.t===0?'Çok yakın! Bu <b>son hilal</b>. Karşısındaki <b>yeni hilali</b> bul.':`Bu <b>${EVRE[K.n].toLocaleLowerCase('tr')}</b>. Ekrana bakarak döndür.`,2600)},
    tik(dt){let f=(K.n*TAU/8-K.a)%TAU;if(f>Math.PI)f-=TAU;if(f<-Math.PI)f+=TAU;K.a+=f*(1-Math.pow(.0008,dt));if(K.bek){K.bek+=dt;if(K.bek>1.5){K.bek=0;K.t++;if(K.t>3){K.t=3;K.bek=.01;Snd.fanfare();this.bit(true);return}this.yaz()}return}
      bek-=dt;const a=Input.x>.45||Input.y<-.5?1:Input.x<-.45||Input.y>.5?-1:0;if(!a){bek=0;return}if(bek>0)return;bek=.3;this.don(a)}})}};

SCN.ay=()=>{U3.sec('ay');const L=['<b>Uluğ Bey</b>, Semerkant’ta yıldızları ölçen büyük astronomdu.','<b>İbn Sînâ</b> büyük bir hekimdi. Kitapları yüzyıllarca okutuldu.','<b>Bîrûnî</b>, Dünya’nın büyüklüğünü şaşırtıcı bir doğrulukla hesapladı.','<b>İbnü’l-Heysem</b>, gözümüzün nasıl gördüğünü ve ışığı araştırdı.'];
  const E=[U3.kisiEnt('ay_aysulu',()=>AyZipla.talk()),U3.kisiEnt('ay_zehra',()=>AyEvre.talk()),
   ...AYTAS.map(([x,z],i)=>({x,z,r:2.3,label:'Zıpla ve al',tas:i,on:()=>!!(Q&&Q.id==='ay-zipla'&&Q.data.t&&!Q.data.t[i]),act:()=>AyZipla.al(i)})),
   ...U3.amL.map(([x,z],i)=>({x,z,r:1.6,label:'Levhayı oku',lev:i,act:()=>say('pusula',L[i]+' Ay’daki gerçek bir kratere onun <b>adı</b> verildi!')})),
   {get x(){return U3.amP.x},get z(){return U3.amP.z},r:1.7,label:'Tulpar’a bak',act:()=>say('pusula','Gezici robotun adı <b>Tulpar</b>. Kazak masallarındaki <b>kanatlı atın</b> adı bu!')},
   {x:8.8,z:1.2,r:1.6,label:'Bayrağa bak',act:()=>say('pusula','Bayrağımız Ay’da! Burada <b>rüzgâr yok</b>. Onu üstteki çubuk açık tutuyor.')},
   {x:-1,z:-7.2,r:1.4,label:'Dünya’ya bak',act:()=>talk('pusula','Bak, şu mavi top bizim <b>Dünya’mız</b>! Bütün şehirler, bütün insanlar orada.','Ay’dan bakınca hep <b>aynı yerde</b> durur, ama kendi çevresinde döner.')},
   {x:AYLX-2.3,z:AYLZ-2.3,r:1.9,label:'Dünya’ya dön',arac:1,act:async()=>{const c=await choose('pusula','Dünya’ya dönelim mi?',['Evet, dönelim','Biraz daha gezelim'],{back:true});if(c!==0)return;await U3.yukle('baykonur');Game.enter('baykonur','ay');toast('Kapsülümüz paraşütle bozkıra indi.',3200)}}];
  return U3.sahne({city:'baykonur',yon:.2,start:[5.8,6.4],at:{gemi:[5.8,6.4]},ents:E})};
