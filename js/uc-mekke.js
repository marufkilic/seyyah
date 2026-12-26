'use strict';
/* 3D Mekke, Mina ve Muallâ. Metinler ve kurallar mekke.js / sehirler.js ile aynıdır.
   İbadetin karşılığı altın değildir; peygamberler çizilmez; dua ve tekbir bilgisayara okutulmaz.
   Yönler gerçektir: +x doğu, -z kuzey. Hacerülesved doğu köşesinde, kapı kuzeydoğu yüzünde, Hicr kuzeybatıdadır. */

/* ================= MODELLER ================= */
const KB={w:8.8,d:7.6,h:9.8,ry:Math.PI*.75};
/* Kâbe'nin kendi eksenindeki bir noktayı dünyaya çevirir */
const kbNok=(x,z)=>[x*Math.cos(KB.ry)+z*Math.sin(KB.ry),-x*Math.sin(KB.ry)+z*Math.cos(KB.ry)];
function kabeYap(){
  const {w,d,h}=KB,g=new T3.Group(),y=new Yigin(),A='#c9992f',B='#e9c566';
  const ortu=(gen,on)=>doku(1024,Math.round(1024*h/gen),(c,W2,H2)=>{c.fillStyle='#1c1c21';c.fillRect(0,0,W2,H2);const m=W2/gen;
    // örtünün ince dokusu
    c.strokeStyle='rgba(255,255,255,.045)';c.lineWidth=3;for(let j=0;j<22;j++)for(let i=0;i<12;i++){const X=i*W2/11+(j%2)*W2/22,Y=j*H2/21;c.beginPath();c.moveTo(X-34,Y+18);c.lineTo(X,Y-16);c.lineTo(X+34,Y+18);c.stroke()}
    const by=H2*.2,bh=.95*m;c.fillStyle='#15151a';c.fillRect(0,by-10,W2,bh+20);c.fillStyle=A;c.fillRect(0,by-8,W2,7);c.fillRect(0,by+bh+1,W2,7);
    // sırma kuşak: yazı taklidi yapmayan geometrik süsler
    const n=9,q=W2/n;for(let i=0;i<n;i++){const X=(i+.5)*q,Y=by+bh/2;c.save();c.translate(X,Y);c.strokeStyle=B;c.lineWidth=7;c.strokeRect(-q*.44,-bh*.4,q*.88,bh*.8);star(c,0,0,bh*.33,8,.62,0,A);star(c,0,0,bh*.17,8,.6,0,'#fff0bd');for(const k of [-1,1]){el(c,k*q*.33,0,9,bh*.24,B);el(c,k*q*.33,0,4,bh*.13,'#1c1c21')}c.restore()}
    for(let i=0;i<4;i++){const X=(i+.5)*W2/4;c.save();c.translate(X,by+bh+.62*m);rr(c,-.42*m,-.2*m,.84*m,.4*m,.2*m,A);rr(c,-.36*m,-.14*m,.72*m,.28*m,.14*m,'#1c1c21');star(c,0,0,.11*m,8,.6,0,B);c.restore()}});
  const yuz=(gen,x,z,ry)=>{const m=new T3.Mesh(new T3.PlaneGeometry(gen,h),new T3.MeshLambertMaterial({map:ortu(gen)}));m.position.set(x,h/2,z);m.rotation.y=ry;m.castShadow=m.receiveShadow=true;g.add(m)};
  yuz(w,0,d/2,0);yuz(w,0,-d/2,Math.PI);yuz(d,w/2,0,Math.PI/2);yuz(d,-w/2,0,-Math.PI/2);
  y.kutu(w-.02,.1,d-.02,'#d9d4c6',0,h-.09,0);for(const k of [-1,1]){y.kutu(w,.34,.22,'#e7e2d4',0,h,k*(d/2-.11));y.kutu(.22,.34,d,'#e7e2d4',k*(w/2-.11),h,0)}
  // şazervan: mermer etek
  for(const k of [-1,1]){y.kutu(w+.7,.42,.4,'#d8d1c0',0,0,k*(d/2+.15),{r:[k*.35,0,0]});y.kutu(.4,.42,d+.7,'#d8d1c0',k*(w/2+.15),0,0,{r:[0,0,k*-.35]})}
  // kapı: yerden yüksekte, Hacerülesved'e yakın
  {const X=-1.9,Z=d/2;y.kutu(1.95,3,.1,A,X,1.55,Z+.02);y.kutu(1.66,2.72,.16,B,X,1.64,Z+.02);y.kutu(.05,2.72,.18,'#a67a22',X,1.64,Z+.03);for(const a of [-.42,.42])for(const b of [.2,1.08,1.96]){y.kutu(.62,.7,.2,'#c9992f',X+a,1.64+b,Z+.02);y.kutu(.42,.48,.23,'#f2d684',X+a,1.75+b,Z+.02)}y.kutu(2.5,.5,.12,'#26262c',X,4.7,Z);for(let i=0;i<7;i++)y.top(.09,B,X-1+i*.33,4.95,Z+.08,{k:8,k2:6})}
  // Hacerülesved: gümüş yuva
  y.it(-w/2-.02,0,d/2+.02,-Math.PI/4);y.top(.33,'#7f878d',0,1.2,-.05,{k:16,k2:12,s:[1,1.25,.4]});y.top(.25,'#2a1d1a',0,1.2,.03,{k:14,k2:10,s:[1,1.25,.4]});y.cik();
  // altın oluk
  y.kutu(1.5,.16,.32,B,w/2+.55,h-.15,0);
  g.add(y.ag(3));
  // Hicr: yarım ay duvar
  const c=new Yigin(),hx=5;c.sil(4.9,4.9,1.15,'#ece7da',hx,0,0,{acik:1,a0:0,a1:Math.PI,k:26});c.sil(4.1,4.1,1.15,'#d9d2c1',hx,0,0,{acik:1,a0:0,a1:Math.PI,k:26});c.ekle(new T3.RingGeometry(4.05,4.95,26,1,-Math.PI/2,Math.PI),'#f6f2e8',hx,1.15,0,{r:[-Math.PI/2,0,0]});for(const k of [-1,1])c.kutu(.05,1.15,.86,'#e2dccd',hx,0,k*4.5);g.add(c.ag(3,MATC));
  g.rotation.y=KB.ry;return g}
/* Makam-ı İbrahim: altın kafesli küçük muhafaza */
function makam3(y,x,z){y.it(x,0,z);y.sil(.62,.7,.35,'#e2dccd',0,0,0,{k:8});y.sil(.42,.42,1.5,'#f1dc9a',0,.35,0,{k:8});for(let i=0;i<8;i++){const a=(i+.5)*TAU/8;y.sil(.035,.035,1.55,'#b98a2e',Math.sin(a)*.45,.35,Math.cos(a)*.45,{k:6})}for(const h of [.35,1.1,1.88])y.sil(.5,.5,.08,'#c9992f',0,h,0,{k:8});y.top(.46,'#d9a93c',0,1.94,0,{k:12,k2:8,t1:Math.PI/2});y.sil(.03,.05,.5,'#d9a93c',0,2.35,0,{k:6});y.top(.07,'#d9a93c',0,2.85,0,{k:8,k2:6});y.cik()}
/* kemer biçimi: g genişlik, h yükseklik, a açıklık, b kemerin başladığı yer */
const kemerCer=(()=>{let g=null;return()=>{if(g)return g;const p=new T3.Shape();p.absarc(0,0,1.72,0,Math.PI,false);p.absarc(0,0,1.45,Math.PI,0,true);return g=new T3.ExtrudeGeometry(p,{depth:.1,bevelEnabled:false,curveSegments:6})}})(); // kemerin taş çerçevesi
const _km={};const kemerGeo=(gen,h,a,b,k=.5)=>{const ad=[gen,h,a,b,k].join();if(_km[ad])return _km[ad];const s=new T3.Shape();s.moveTo(-gen/2,0);s.lineTo(-a/2,0);s.lineTo(-a/2,b);for(let i=1;i<12;i++){const q=Math.PI-i*Math.PI/12;s.lineTo(Math.cos(q)*a/2,b+Math.sin(q)*a/2)}s.lineTo(a/2,b);s.lineTo(a/2,0);s.lineTo(gen/2,0);s.lineTo(gen/2,h);s.lineTo(-gen/2,h);s.closePath();const q=new T3.ExtrudeGeometry(s,{depth:k,bevelEnabled:false});q.translate(0,0,-k/2);return _km[ad]=q};
/* kubbeli revak ve arkasındaki iki sıra kemerli mermer yapı */
function revak3(y,x,z,ry,n,o={}){const A='#efe9db',B='#ddd4c0';y.it(x,0,z,ry);const L=n*4;
  for(let i=0;i<n;i++){const X=(i-(n-1)/2)*4;y.ekle(kemerGeo(4,5.4,2.9,2.7),A,X,0,0);y.kutu(.9,.3,.75,B,X-2,2.55,0);y.top(1.75,'#dfe3df',X,5.5,-2,{k:12,k2:5,t1:Math.PI/2,s:[1,.8,1]});y.sil(.04,.06,.55,P.saf,X,6.85,-2,{k:6});y.ekle(kemerCer(),B,X,2.7,.27);y.sil(.012,.012,1.1,'#6b5a34',X,3.3,-1.1,{k:3});y.top(.17,'#ffd98a',X,3.2,-1.1,{k:6,k2:4,s:[1,1.3,1]});y.kutu(3.1,.5,.1,'#a4977d',X,0,-3.86);y.kutu(2.2,2.6,.1,'#a39478',X,.5,-3.88)}
  y.kutu(.9,.3,.75,B,L/2,2.55,0);y.kutu(L,.3,4.3,B,0,5.35,-2);y.kutu(L,5.3,.2,'#b7ab95',0,0,-4);
  if(!o.alcak){for(let i=0;i<n;i++){const X=(i-(n-1)/2)*4;y.ekle(kemerGeo(4,5.2,2.2,2.4),A,X,5.4,-5.2);y.kutu(1.2,.9,.4,A,X-1,11.2,-5.2);y.kutu(1.2,.9,.4,A,X+1,11.2,-5.2)}y.kutu(L,.5,.7,B,0,10.6,-5.2);y.kutu(L,10.6,.2,'#a99f8d',0,0,-6.4);y.kutu(L,.3,6,B,0,10.6,-8)}
  y.cik()}
function minare3(y,x,z,h=30){y.it(x,0,z);const A='#f1ece0',B='#d9cfba';y.kutu(3.4,h*.34,3.4,A,0,0,0,{g:.1});y.kutu(3.9,.5,3.9,B,0,h*.34,0);y.sil(1.35,1.45,h*.3,A,0,h*.34,0,{k:12});y.sil(2.1,1.5,.9,B,0,h*.62,0,{k:12});y.sil(1.1,1.2,h*.2,A,0,h*.65,0,{k:12});y.sil(1.7,1.2,.7,B,0,h*.84,0,{k:12});y.sil(.75,.9,h*.09,A,0,h*.86,0,{k:10});y.top(.95,'#7f9f86',0,h*.95,0,{k:12,k2:9,s:[1,1.25,1]});y.sil(.06,.1,2.2,P.saf,0,h*.98,0,{k:6});y.top(.26,P.saf,0,h*.98+2.3,0,{k:8,k2:6});y.cik()}
/* kayalık dağ: yüzeyi köşeli */
function dag(y,x,z,w,h,d,renk,to){const R=seeded(to),s=new T3.SphereGeometry(1,15,7,0,TAU,0,Math.PI/2),pp=s.attributes.position,ek={};for(let i=0;i<pp.count;i++){const k=[pp.getX(i),pp.getY(i),pp.getZ(i)].map(v=>Math.round(v*100)+0).join();const q=ek[k]||(ek[k]=[.82+R()*.36,.72+R()*.5]);pp.setXYZ(i,pp.getX(i)*q[0],pp.getY(i)*(pp.getY(i)>.9?1:q[1]),pp.getZ(i)*q[0])}const f=s.toNonIndexed();f.computeVertexNormals();y.ekle(f,renk,x,-.2,z,{s:[w/2,h,d/2],g:.18})}
function palmiye3(y,x,z,s=1){y.it(x,0,z,x*2,s);for(let i=0;i<9;i++)y.sil(.17-.004*i,.125,.47,i%2?'#8d6d4a':'#795a3c',Math.sin(i*.2)*.12,i*.435,0,{k:8,g:.2});const X=.13,Y=3.95;y.top(.2,'#6b5a34',X,Y,0,{k:8,k2:6});for(const[k,n,o]of[[2,6,.2],[1,6,.7],[0,4,.3]])for(let i=0;i<n;i++)y.ekle(hurmaDali(k),['#7d9a45','#6b8f3a','#5b7f33'][(i+k)%3],X,Y+.02+(2-k)*.05,0,{r:[0,o+i*TAU/n,0]});for(let i=0;i<4;i++){const a=i*1.6+.4;y.top(.13,i%2?'#b3702f':'#9a5526',X+Math.sin(a)*.24,Y-.26,Math.cos(a)*.24,{k:7,k2:6,s:[.8,1.5,.8]})}y.cik()}
function otobus3(g,x,z,ry,yz){const y=new Yigin();y.kutu(7.6,2.5,2.5,'#f6f3ea',0,.55,0);y.kutu(7.3,.2,2.3,'#e4dfd0',0,3.05,0);y.kutu(7.64,.34,2.54,P.teal,0,1,0);y.kutu(7.64,.1,2.54,P.saf,0,.82,0);for(let i=0;i<4;i++)y.kutu(1.2,.95,2.56,'#3f5f70',-2.8+i*1.4,1.75,0);y.kutu(1,2.05,2.56,'#33505e',2.75,.75,0);y.kutu(.06,2.05,2.58,'#f6f3ea',2.75,.75,0);y.kutu(7.66,1.1,2.1,'#3f5f70',0,1.65,0);for(const a of [-2.3,1.9])for(const b of [-1.15,1.15]){y.sil(.5,.5,.3,'#22313b',a,.35,b,{r:[Math.PI/2,0,0],k:16});y.sil(.24,.24,.33,'#cfd6d9',a,.335,b,{r:[Math.PI/2,0,0],k:12})}const o=new T3.Group();o.add(y.ag(3));const l=yaziLevha(yz,4.6,.75,P.ink,'#ffe6a8',92);l.position.set(-.2,3.62,.9);o.add(l);o.position.set(x,0,z);o.rotation.y=ry;g.add(o);return o}
const cadirGeo=()=>{const y=new Yigin();y.kutu(3.6,1.7,3.6,'#f4f2ec',0,0,0,{g:.12});const c=new T3.ConeGeometry(1,1,4,1);c.rotateY(Math.PI/4);y.ekle(c,'#ffffff',0,2.35,0,{s:[2.75,1.35,2.75]});y.kutu(.9,1.3,.1,'#8b98a0',0,0,1.8);y.sil(.05,.05,.5,'#9aa7ad',0,2.95,0,{k:5});return y.geo()};
function apartman(y,x,z,w,h,d,renk,ry=0){const R=seeded(Math.round(Math.abs(x*7+z*13))+3),cu=R()>.55;y.it(x,0,z,ry);y.kutu(w,h,d,renk,0,-.2,0,{g:.12});for(let k=1;k*3<h-.8;k++)y.kutu(w-1.2,1.25,d+.08,CAM,0,k*3-1.3,0);for(let i=1;i<w/2;i++)y.kutu(.62,h-.6,d+.14,renk,i*2-w/2,0,0);
  y.kutu(w+.3,.35,d+.3,'#d8ccb2',0,h-.2,0);y.kutu(w*.34,1.7,d*.4,renk,(R()-.5)*w*.4,h,0);y.sil(.55,.55,1.1,'#eef0ee',(R()-.5)*w*.7,h+.15,d*.3,{k:9});
  for(const s of [-1,1])if(cu)for(let k=1;k*3<h-1.5;k++)y.kutu(1.5,1.9,d+.9,k%2?'#8a6038':'#7a5330',s*(w/2-1.7),k*3-1.7,0);y.cik()}

/* ---------- Kalabalık: altı kılıkta hacılar, tek çizimde yüzlerce ---------- */
function haciGeo(p){const y=new Yigin(),on=Math.PI/2;y.sil(.2,.38,.92,p.top,0,.17,0,{k:11,g:.16});y.top(.21,p.top,0,1.06,0,{k:10,k2:6,s:[1.15,.6,1]});for(const k of [-1,1]){y.kap(.075,.3,p.top,k*.29,.86,0,{r:[0,0,k*.16]});y.top(.08,p.skin,k*.34,.61,.02,{k:7,k2:5});y.top(.11,'#3b2a22',k*.13,.08,.06,{k:7,k2:5,s:[1,.7,1.5]})}
  y.top(.34,p.skin,0,1.42,0,{k:13,k2:10});if(p.hs==='scarf'){y.top(.385,p.hair,0,1.42,-.03,{k:14,k2:9,t0:.98,t1:Math.PI-.98,r:[on,0,0]});y.sil(.26,.36,.27,p.hair,0,.92,-.03,{k:11})}else{y.top(.368,p.hair,0,1.435,-.015,{k:13,k2:7,t1:1.45,r:[-.45,0,0]});y.sil(.25,.33,.2,p.top,.03,1,0,{k:10,r:[0,0,.12]})}
  for(const k of [-1,1])y.top(.05,'#2a1c17',k*.12,1.44,.31,{k:6,k2:5,s:[.85,1.2,.5]});return y.geo()}
const _kf=new T3.Frustum(),_ks=new T3.Sphere(new T3.Vector3(),4),_kb=new T3.Vector3();
class Kalabalik{
  constructor(sc,n,L=HACI,G=haciGeo){this.n=n;this.g=[];this.P=[];const say=Array(6).fill(0);for(let i=0;i<n;i++)say[i%6]++;
    this.m=L.map((p,t)=>{const geo=G(p),f=new Float32Array(say[t]);for(let i=0;i<f.length;i++)f[i]=(i*2.399+t)%TAU;geo.setAttribute('aFaz',new T3.InstancedBufferAttribute(f.slice(),1));this.g.push(f);const mat=new T3.MeshLambertMaterial({vertexColors:true}),kod='float yr=sin(uZaman*7.5+aFaz);if(position.y<.2)transformed.z+=yr*sign(position.x)*.17;if(abs(position.x)>.22&&position.y<1.&&position.y>.5)transformed.z-=yr*sign(position.x)*.16*(1.05-position.y)*2.;transformed.y+=abs(cos(uZaman*7.5+aFaz))*.05;';
      mat.onBeforeCompile=s=>{s.uniforms.uZaman=uZaman;s.vertexShader='uniform float uZaman;\nattribute float aFaz;\n'+s.vertexShader.replace('#include <begin_vertex>','vec3 transformed=vec3(position);'+kod)};mat.customProgramCacheKey=()=>'haci';
      const m=new T3.InstancedMesh(geo,mat,say[t]);m.castShadow=true;m.frustumCulled=false;sc.add(m);return m})}
  koy(i,x,z,a,h=0){const q=this.P[i]||(this.P[i]=[]);q[0]=x;q[1]=z;q[2]=a;q[3]=h}
  /* yalnız görünenler çizilir: arkada kalan, çok uzağa konan ya da kameraya yapışan kişi atlanır (4 m pay gölgesi için) */
  bitir(){U3.kalK.push(this)} // kamera yerine oturunca yazılır (U3.ciz)
  yaz(){const c=U3.cam,p=c.position,az=U3.sev>1?.6:1,yak=U3.mod&&U3.mod.tavaf?5.4:4.6,say=this.m.map(()=>0);c.updateMatrixWorld();_kf.setFromProjectionMatrix(_m.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse));
    for(let i=0;i<this.P.length;i++){const q=this.P[i],t=i%6,k=(i/6)|0,m=this.m[t];if(!q||k>=Math.ceil(m.instanceMatrix.count*az)||Math.hypot(q[0]-p.x,q[1]-p.z)<yak)continue;_ks.center.set(q[0],q[3]+1,q[1]);if(!_kf.intersectsSphere(_ks))continue;
      const s=.94+(i%5)*.03,n=say[t]++;_m.compose(_v.set(q[0],q[3],q[1]),_q.setFromEuler(_e.set(0,q[2],0)),_kb.set(s,s,s));m.setMatrixAt(n,_m);m.geometry.attributes.aFaz.array[n]=this.g[t][k]}
    this.m.forEach((m,t)=>{m.count=say[t];m.visible=say[t]>0;m.instanceMatrix.needsUpdate=m.geometry.attributes.aFaz.needsUpdate=true})}
}
/* yazılı balon: her uzaklıkta aynı boyda okunur */
function yaziBalon(txt,zem,ren){const c=document.createElement('canvas'),x=c.getContext('2d');x.font='bold 46px '+FONT;const w=Math.ceil(x.measureText(txt).width)+70;c.width=w;c.height=104;x.font='bold 46px '+FONT;rr(x,2,2,w-4,84,40,zem);po(x,[w/2-15,82,w/2+15,82,w/2,103],zem);x.fillStyle=ren;x.textAlign='center';x.textBaseline='middle';x.fillText(txt,w/2,45);const t=new T3.CanvasTexture(c);t.colorSpace=T3.SRGBColorSpace;const s=new T3.Sprite(new T3.SpriteMaterial({map:t,fog:false,depthTest:false,transparent:true}));s.renderOrder=5;s.oran=w/104;s.boy=(k=1)=>{const d=U3.cam.position.distanceTo(s.position)*.082*k;s.scale.set(d*s.oran,d,1)};return s}
const mermer=(renk,tx,tz)=>detay(new T3.MeshLambertMaterial({map:doku(256,256,c=>{c.fillStyle=renk;c.fillRect(0,0,256,256);const R=seeded(4);for(let j=0;j<4;j++)for(let i=0;i<4;i++){c.fillStyle=`rgba(${R()>.5?'255,255,255':'140,125,95'},${.04+R()*.07})`;c.fillRect(i*64,j*64,64,64);c.strokeStyle='rgba(130,115,85,.2)';c.lineWidth=2;c.strokeRect(i*64,j*64,64,64)}},[tx,tz])}),{parlak:.6});
U3.zemin=function(x0,x1,z0,z1,m,h=0){const p=new T3.Mesh(new T3.PlaneGeometry(x1-x0,z1-z0),m);p.rotation.x=-Math.PI/2;p.position.set((x0+x1)/2,h,(z0+z1)/2);p.receiveShadow=true;this.sc.add(p);return p};
U3.kutuE=function(x0,x1,z0,z1,h){this.engel.push({k:[x0,x1,z0,z1]});if(h)this.duvar.push([x0-.4,x1+.4,z0-.4,z1+.4,h])};

/* ================= GÖREV SIRASI ================= */
/* zemzem kapları; muslukları yerel +z'ye bakar */
function zemzemKap(y,x,z,ry){y.it(x,0,z,ry);y.kutu(3.6,.12,.9,P.woodL,0,.85,0);for(const k of [-1.6,1.6])y.kutu(.12,.85,.8,P.woodD,k,0,0);for(const k of [-1.1,0,1.1]){y.sil(.36,.38,.85,'#e8dcc0',k,.97,0,{k:12});y.sil(.385,.385,.22,'#3f8f6a',k,1.25,0,{k:12});y.sil(.3,.36,.16,'#3f8f6a',k,1.82,0,{k:12});y.kutu(.07,.07,.2,'#8f9aa0',k,1.08,.4)}y.cik()}
/* zemzemin hikâyesi ve içme edebi: besmele, üç yudum, hamd */
const zemzemIc=async ek=>{await say('pusula',`Bu <b>zemzem</b>! Hz. Hacer, bebeği İsmail için su aradı. Allah bu suyu çıkardı. ${ek||'Binlerce yıldır akıyor.'}`);const c=await choose('pusula','Zemzemi nasıl içelim?',['Besmeleyle, üç yudumda','Hızlıca, bir dikişte']);if(c)await say('pusula','Yavaş içelim. Önce <b>besmele</b> çeker, sonra <b>üç yudumda</b> içeriz.');
  if(!U3.zemB){const v=new Yigin();v.sil(.12,.09,.3,'#dff1f8',0,-.15,0,{k:12});v.sil(.112,.112,.02,'#6fbfe0',0,.12,0,{k:12});U3.zemB=v.ag(1);U3.yav.gov.add(U3.zemB);U3.zemB.position.set(0,1.2,.5)}
  U3.zemB.visible=true;for(let i=1;i<4;i++){toast(['','Bismillah…','İkinci yudum…','Üçüncü yudum…'][i],750);Snd.tone(420+i*70,0,.14,.05,'sine',300+i*60);await new Promise(r=>setTimeout(r,800))}U3.zemB.visible=false;await say('pusula','<b>Elhamdülillah!</b> Zemzem içerken içimizden <b>dua</b> da ederiz.')};
const MSIRA=['mek-tavaf','mek-say','mek-zemzem','mek-sadaka','mek-namaz','mek-bes','mek-tas','mek-besmele','mek-gayret','mek-mualla'];
Object.assign(VEREN,{'mek-tavaf':'abdullah','mek-say':'hatice','mek-zemzem':'meryem','mek-sadaka':'zeyd','mek-namaz':'bilal','mek-bes':'halime','mek-tas':'omer','mek-besmele':'yusuf','mek-gayret':'salih','mek-mualla':'hamza'});
const CM={x:28,z:-1}; // büyük cemrenin yeri
const MYER={'mek-tas':'mina','mek-besmele':'mina','mek-gayret':'mina','mek-mualla':'mualla'},MAD={mekke:'Mekke’ye',mina:'Mina’ya',mualla:'Cennetü’l-Muallâ’ya'};
const mYer=id=>MYER[id]||'mekke',mSira=()=>MSIRA.every(k=>S.q[k])&&!dunyaBitti()?null:enAz(MSIRA),mYolda=id=>`${id?MAD[mYer(id)]:'Medine’ye'} gitmek için otobüse bin`; // Mekke bitince yol Medine'yi gösterir
const mHedef=(dur,ozel)=>function(){const y=this.yav,yk=(x,z)=>Math.hypot(y.x-x,y.z-z);if(!Q||!MSIRA.includes(Q.id)){const id=Q?null:mSira(),k=id&&this.kisi[VEREN[id]];return k?{x:k.x,z:k.z,k,un:1}:{x:dur[0],z:dur[1],hale:1}}if(mYer(Q.id)!==this.simdi)return{x:dur[0],z:dur[1],hale:1};return ozel.call(this,Q.data,yk)};
const otobusSor=(...L)=>{const f=async()=>{const M=yolSec(L),k=await choose('pusula','Nereye gidelim?',M.map(q=>q[0]),{back:true});if(k>=0)await M[k][1]()};f.L=L;return f};

/* ================= MEKKE: MESCİD-İ HARAM ================= */
const MEKHAVA={gok:['#fde6bd','#a5daee','#3b96d8'],yarim:['#e4f1ff','#d6b88e',1.55],gunes:['#ffecc2',2.5],bulut:1,bulutR:'#b3b2b8'},MEKDAG=['#c39a70','#a9805a','#8c6a4e'];
U3.yer.mekke={hava:MEKHAVA,sinir:[-34,-32,102,64],alan:[[-29.2,29.2,-27.2,27.2],[29,38,-4.2,4.2],[37.6,44.6,-24.5,20.5],[44.4,48.2,-4.2,4.2],[48,65,-10.5,10.5]],sira:mSira,yolda:mYolda,sis:'#f7dfbd',
kur(sc){
  const y=new Yigin(),z2=new Yigin();
  this.zemin(-190,190,-190,190,detay(new T3.MeshLambertMaterial({color:'#cbb591'})),-.12);
  // metaf: Kâbe'yi saran halkalı beyaz mermer
  this.zemin(-31,31,-29,29,detay(new T3.MeshLambertMaterial({map:doku(1536,1436,(c,W2,H2)=>{const m=W2/62,X=W2/2,Y=H2/2;c.fillStyle='#dedacf';c.fillRect(0,0,W2,H2);const R=seeded(9);for(let r=26;r>5;r--){const a0=R();for(let k=0;k<r*3;k++){const a=(k+a0)*TAU/(r*3);c.beginPath();c.arc(X,Y,r*m,a,a+TAU/(r*3));c.arc(X,Y,(r-1)*m,a+TAU/(r*3),a,true);c.closePath();c.fillStyle=`rgba(${R()>.5?'255,255,255':'150,138,110'},${.05+R()*.1})`;c.fill()}c.beginPath();c.arc(X,Y,r*m,0,TAU);c.strokeStyle=r%5?'rgba(130,118,90,.2)':'rgba(120,105,75,.45)';c.lineWidth=r%5?2:5;c.stroke()}})}),{parlak:.7}));
  const ms=mermer('#dcd6c8',8,8);this.zemin(29,37,-5,5,mermer('#d9d2c2',2,2.5),.01);this.zemin(36,46.4,-32,28,mermer('#e0dacb',2.5,15),0);this.zemin(45,49,-5,5,mermer('#d9d2c2',1,2.5),.01);this.zemin(46.4,84,-24,24,mermer('#d2c4a6',9,12),-.02);
  const kb=kabeYap();sc.add(kb);this.engel.push({x:0,z:0,r:5.9});{const h=kbNok(5,0);this.engel.push({x:h[0],z:h[1],r:4.95});const m=kbNok(-.3,8.3);makam3(y,m[0],m[1]);this.engel.push({x:m[0],z:m[1],r:.75})}this.duvar.push([-4.6,4.6,-4.6,4.6,9.8]);
  // başlangıç çizgisi: Hacerülesved hizası, doğuya doğru
  {const m=new T3.Mesh(new T3.PlaneGeometry(11.5,.5),new T3.MeshBasicMaterial({color:'#3fae74',transparent:true,opacity:.75,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.set(12.4,.03,0);sc.add(m);this.yer.mekke.cizgi=m}
  // çepeçevre revak; doğuda Selam Kapısı
  revak3(y,0,-28.2,0,15);revak3(y,0,28.2,Math.PI,15);revak3(y,-30.2,0,Math.PI/2,14);for(const s of [-1,1])revak3(y,30.2,s*17,-Math.PI/2,5,{alcak:1});
  this.duvar.push([-46,46,-50,-27.6,12],[-30,36,27.6,50,12],[-50,-29.6,-50,50,12],[29.8,35.6,6.6,27,6.5],[29.8,35.6,-27,-6.6,6.5]);
  y.ekle(kemerGeo(13,11.5,8.8,5,1.2),'#efe9db',33,0,0,{r:[0,Math.PI/2,0]});y.kutu(1.7,.6,13.6,'#d9cfba',33,11.4,0);for(let i=0;i<6;i++)y.kutu(1.3,.8,1.3,'#efe9db',33,12,-5.6+i*2.24);for(const s of [-1,1]){minare3(y,33,s*8.4,29);y.kutu(1.3,.45,9,'#8cb39a',33,10.4,0)}
  for(const [x,z] of [[-34,-32],[-34,32],[34,32],[34,-32],[-34,-8],[-34,8],[-8,-34],[8,34]])minare3(y,x,z,33);
  // sa'y yolu: Safa (güney) ile Merve (kuzey) arası
  for(const x of [36.7,45.5]){for(let i=0;i<14;i++){const z=-28+i*4,gec=Math.abs(z)<5;if(gec)continue;const ye=z>=6&&z<=14.1;y.sil(.24,.28,6.2,ye?'#8ed0a8':'#f1ece0',x,0,z,{k:10});y.kutu(.8,.3,.8,'#d9cfba',x,5.9,z);y.kutu(.66,.5,.66,'#d9cfba',x,0,z)}y.kutu(.6,.9,57,'#efe9db',x,6.2,-2.3);for(const [a,b] of [[-29,-5],[5,24]])y.kutu(.3,.75,b-a,'#e6dfce',x,0,(a+b)/2);this.engel.push({k:[x-.3,x+.3,-30,-4.6]},{k:[x-.3,x+.3,4.6,26]})}
  for(let i=0;i<8;i++)y.kutu(9.2,.35,.5,'#e6dfce',41.1,6.7,-28+i*8);
  for(const z of [6,14]){y.kutu(9,.28,.3,'#2fae6a',41.1,6.2,z)}{const m=new T3.Mesh(new T3.PlaneGeometry(8.4,8),new T3.MeshBasicMaterial({color:'#4cc98a',transparent:true,opacity:.2,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.set(41.1,.03,10);sc.add(m)}
  dag(y,41.1,32.5,12,4.6,9,'#9b8469',3);dag(y,44,29.5,5,2.2,4,'#ab947a',5);dag(y,41.1,-36.6,12,4.4,9,'#9b8469',8);dag(y,38.4,-33.4,5,2.1,4,'#ab947a',9);
  for(const [t,z,r] of [['Safa',27.6,Math.PI],['Merve',-31.7,0]]){const l=yaziLevha(t,3,.95,P.teal,'#fff',110);l.position.set(41.1,4.6,z);l.rotation.y=r;sc.add(l);y.kutu(3.2,1.1,.12,'#d9cfba',41.1,4.05,z+(r?.1:-.1));for(const k of [-1.3,1.3])y.sil(.06,.06,4.2,'#d9cfba',41.1+k,0,z+(r?.1:-.1),{k:7})}
  // otobüs meydanı
  otobus3(sc,60,8.8,Math.PI,'MİNA - MEDİNE');otobus3(sc,52,-9.4,0,'CİDDE LİMANI');this.kutuE(56,64,7.4,10.4);this.kutuE(48,56,-11,-8);
  for(const [x,z] of [[50,8.5],[64,-8],[49.6,-6.2]]){palmiye3(y,x,z,1.15);this.engel.push({x,z,r:.45})}for(const [x,z] of [[47.5,5.6],[47.5,-5.6],[64.4,4.6]]){fener(y,x,z);this.engel.push({x,z,r:.35})}bank(y,54.5,9.6,Math.PI);this.engel.push({k:[53.5,55.5,9.2,10]});saksi(y,58.2,-9.8);this.engel.push({x:58.2,z:-9.8,r:.5});
  // sadaka kutusu ve kuyu maketi
  y.sil(.09,.12,.75,P.woodD,62.2,0,-2.8,{k:8});y.kutu(1,.95,.75,'#2f7f63',62.2,.72,-2.8,{g:.12});y.kutu(.5,.08,.3,'#173f32',62.2,1.64,-2.8);{const l=yaziLevha('SADAKA',.9,.3,'#2f7f63','#fff',96);l.position.set(62.2,1.2,-2.41);sc.add(l)}this.engel.push({x:62.2,z:-2.8,r:.7},{x:63.4,z:1.2,r:1.2});
  // şadırvan
  y.sil(1.9,2.05,.55,'#d8ccb2',-3,0,23.6,{k:12});y.sil(1.65,1.65,.05,'#7cc7d2',-3,.52,23.6,{k:12});y.sil(.75,.8,1.35,'#efe7d6',-3,0,23.6,{k:12});for(let i=0;i<8;i++){const a=i*TAU/8;y.kutu(.09,.08,.36,'#c9992f',-3+Math.sin(a)*.88,.95,23.6+Math.cos(a)*.88,{r:[0,a,0]});y.sil(.022,.03,.42,'#a9def0',-3+Math.sin(a)*1.05,.55,23.6+Math.cos(a)*1.05,{k:5});y.sil(.08,.1,2.7,'#efe7d6',-3+Math.sin(a+.4)*2,.3,23.6+Math.cos(a+.4)*2,{k:7})}y.sil(2.4,2.4,.2,'#d8ccb2',-3,3,23.6,{k:16});y.top(2.1,'#7f9f86',-3,3.2,23.6,{k:16,k2:8,t1:Math.PI/2,s:[1,.62,1]});y.top(.14,P.saf,-3,4.6,23.6,{k:8,k2:6});this.engel.push({x:-3,z:23.6,r:2.25});
  // zemzem kapları
  zemzemKap(y,19.5,22,Math.PI);this.engel.push({k:[17.6,21.4,21.5,22.6]});
  // beş şart levhası
  for(const k of [-1.2,1.2])y.kutu(.12,2.7,.12,P.woodD,16.5+k,0,-23.4);{y.kutu(2.9,1.7,.1,P.wood,16.5,1,-23.4);const l=yaziLevha("İslam'ın beş şartı",2.7,1.5,'#2f5a50','#f3ead8',26);l.position.set(16.5,1.85,-23.33);sc.add(l)}this.engel.push({k:[15,18,-23.7,-23.1]});
  sc.add(y.ag(3,MATT));sc.add(dipGolge(this.engel.filter(e=>e.x!==63.4),()=>0)); // kuyu sonradan yapılır
  // çevre: evler ve kayalık dağlar
  {const R=seeded(17),D=['#eadfc8','#dccdb0','#f3ead8','#d6c3a2'];for(let i=0;i<54;i++){const a=i/54*TAU+R()*.08,r=70+R()*34,x=Math.cos(a)*r+8,z=Math.sin(a)*r*.86,h=9+R()*17;apartman(z2,x,z,8+R()*7,h,8+R()*5,D[i%4],-a+Math.PI/2)}saatKulesi(z2,-14,118,.78);sc.add(dagHalka({r0:104,r1:168,x:8,h:a=>25+13*Math.sin(a*3+1)*Math.sin(a*1.5+.4)-(Math.sin(a)>.86&&Math.cos(a)<.15?9:0),renk:MEKDAG,to:1}),dagHalka({r0:158,r1:235,x:8,h:a=>54+18*Math.sin(a*2+2)+9*Math.sin(a*5),renk:['#b58e6c','#9c795b','#86664e'],to:2}));sc.add(z2.ag(0,MATT))}
  // kuyu maketi beş adımda büyür
  this.kuyu3=[1,2,3,4,5].map(n=>{const v=new Yigin(),h=Math.min(3,n)*.3;for(let j=0;j<Math.min(3,n);j++)for(let i=0;i<10;i++){const a=(i+(j%2)*.5)*TAU/10;v.kutu(.46,.27,.26,(i+j)%2?'#cdbb9c':'#a8967a',Math.sin(a)*.72,j*.3,Math.cos(a)*.72,{r:[0,a,0]})}v.sil(.62,.62,.04,n>=5?'#4aa3c4':'#4a3a2c',0,h-.12,0,{k:14});if(n>=4){for(const k of [-.72,.72])v.kutu(.12,1.5,.12,P.woodD,k,h,0);const c=new T3.ConeGeometry(1,1,4,1);c.rotateY(Math.PI/4);v.ekle(c,P.brick,0,h+1.8,0,{s:[1.35,.7,.95]})}if(n>=5){v.sil(.015,.015,.8,'#e6d2a6',0,h+.65,0,{k:5});v.sil(.16,.13,.26,P.wood,0,h+.4,0,{k:9})}const m=v.ag(3);m.position.set(63.4,0,1.2);sc.add(m);return m});
  {const v=new Yigin();v.sil(.12,.09,.3,'#dff1f8',0,-.15,0,{k:12});v.sil(.112,.112,.02,'#6fbfe0',0,.12,0,{k:12});if(this.bardak3)this.yav.gov.remove(this.bardak3);this.bardak3=v.ag(1);this.yav.gov.add(this.bardak3);this.bardak3.position.set(0,.95,.45);this.bardak3.visible=false}
  // kişiler
  const E=(id,x,z,a)=>{this.koy(id,x,z,a);this.engel.push({x,z,r:.5})};
  E('abdullah',19.5,-2.6,Math.PI/2);E('hatice',38.9,17.2,Math.PI*.75);E('meryem',16.4,20.6,-.5);E('zeyd',59.8,-2,-.6);E('bilal',.8,21.4,Math.PI);E('halime',13.6,-21.8,.3);
  this.yer.mekke.hk={ng:[10.5,24.2,2.6],id:[23.6,12.6,-1.2],bd:[24.6,18.6,-1.7],tr:[12.2,17.6,2.4]};
  {const d=new Yigin();for(const k in this.yer.mekke.hk){const q=this.yer.mekke.hk[k],w=HK[k].w;E(w,...q);d.sil(.035,.04,2.7,'#8a7a5c',q[0]+.62,0,q[1],{k:7});const b=bayrak(k,.62);b.position.set(q[0]+.65,2.35,q[1]);sc.add(b)}sc.add(d.ag(1))}
  // tavaf edenler ve sa'y yapanlar
  const R=seeded(3);this.tavafci=Array.from({length:78},(_,i)=>({f:R()*TAU,r:10.9+R()*5.6,v:.75+R()*.5,k:0}));this.sayci=Array.from({length:18},(_,i)=>({z:-23+R()*43,x:i%2?42.2+R()*1.9:38.2+R()*1.6,d:i%2?1:-1,v:1.2+R()*.7}));
  this.yer.mekke.kal=new Kalabalik(sc,96);this.guvK=guvercinler(sc,16,[50.5,57,2.6,7],13,[6,0,34,19])},
oynat(dt,t){this.guvK(dt,t,this.yav.x,this.yav.z);const Y=this.yer.mekke,y=this.yav,K=Y.kal,yr=Math.hypot(y.x,y.z),T=this.mod&&this.mod.tavaf;
  this.tavafci.forEach((h,i)=>{h.f+=h.v*dt*1.9/h.r;const r=h.r+h.k,x=Math.cos(h.f)*r,z=-Math.sin(h.f)*r,d=Math.hypot(x-y.x,z-y.z),it=d<(T?2.6:1.5)?(h.r>=yr?1:-1)*(T?1.5:.9):0;h.k=lerp(h.k,it,1-Math.pow(.08,dt));K.koy(i,x,z,Math.atan2(-Math.sin(h.f),-Math.cos(h.f)))});
  this.sayci.forEach((h,i)=>{h.z+=h.d*h.v*dt;if(h.z>20)h.d=-1;if(h.z<-24)h.d=1;const yak=Math.hypot(h.x-y.x,h.z-y.z)<1.1?(h.x>y.x?.8:-.8):0;h.k=lerp(h.k||0,yak,1-Math.pow(.1,dt));K.koy(78+i,h.x+h.k,h.z,h.d>0?0:Math.PI)});K.bitir();
  Y.cizgi.material.opacity=.55+Math.sin(t*2.4)*.2;this.kuyu3.forEach((m,i)=>m.visible=i===Math.min(5,S.sad||0)-1);this.bardak3.visible=!!(Q&&Q.id==='mek-zemzem'&&Q.data.su)},
hedef:mHedef([60,6.4],function(d){const K=this.kisi;switch(Q.id){
  case'mek-zemzem':if(!d.su)return{x:19.5,z:20.8,hale:1};if(Q.miss){const q=this.yer.mekke.hk[d.L[0]];return{x:q[0],z:q[1],hale:1}}return null;
  case'mek-sadaka':return{x:62.2,z:-1.5,hale:1}}return null})};
if(U3.q.get('eski')!=='1'){const v=Zemzem.ver,q=Zemzem.doldur;Zemzem.ver=async function(k){const g0=Q&&Q.id==='mek-zemzem';await v.call(this,k);if(g0&&!Q){await say('meryem','Sıra sende! Buyur, sen de iç.');await zemzemIc()}};Zemzem.doldur=async function(){return Q?q.call(this):zemzemIc()}}
SCN.mekke=()=>{U3.sec('mekke');const E=[],k=(id,act,o)=>E.push(U3.kisiEnt(id,act,o));
  k('abdullah',()=>Tavaf.talk());k('hatice',()=>Say.talk());k('meryem',()=>Zemzem.talk());k('zeyd',()=>Sadaka.talk());k('bilal',()=>Namaz.talk());k('halime',()=>Bes.talk());
  for(const q in HK)k(HK[q].w,()=>Zemzem.ver(q),{hk:q,label:()=>Q&&Q.id==='mek-zemzem'&&Q.data.su?'Zemzem ikram et':'Selam ver'});
  E.push({x:62.2,z:-1.8,r:1.6,label:'Sadaka kutusu',kutu:1,act:()=>Sadaka.kutu()},{x:61.9,z:1.2,r:1.5,label:'Kuyu maketine bak',act:()=>say('zeyd',(S.sad||0)>=5?'Köydeki kuyu tamam! Maketi de suyla doldurduk.':`Köydeki kuyunun maketi. Her iyilikle biraz büyüyor: <b>${S.sad||0} / 5</b>`)},
   {x:19.5,z:20.9,r:1.7,label:'Zemzem doldur',zem:1,act:()=>Zemzem.doldur()},{x:-3,z:21,r:1.6,label:'Abdest al',act:()=>Namaz.talk()},{x:16.5,z:-22.4,r:1.5,label:'Levhaya bak',act:()=>Bes.talk()},
   {x:18.4,z:.9,r:1.5,label:'Tavaf yap',act:()=>Tavaf.talk()},
   {x:60,z:6.6,r:2.6,label:'Otobüse bin',oto:1,act:otobusSor(['Mina: şeytan taşlama',()=>Game.enter('mina')],['Cennetü’l-Muallâ',()=>Game.enter('mualla')],['Arafat ve Hira →',otobusSor(['Arafat’a git',()=>otobusle('arafat')],['Hira’ya git',()=>otobusle('hira')])],['Medine’ye git',()=>medineyeGit()])},
   {x:52,z:-7.2,r:2.6,label:'Limana dön',liman:1,act:otobusSor(['İstanbul’a git',()=>Game.enter('istanbul','gemi')],['Gemiye bin',()=>Game.enter('gemi','iskele')])});
  return U3.sahne({city:1,yon:Math.PI/2,start:[56,.6],at:{gemi:[56,.6],mina:[58,4.6],medine:[58,4.6]},ents:E})};

/* ================= DÜNYANIN İÇİNDE OYNANAN BÖLÜMLER ================= */
{const d=document.createElement('div');d.className='dua ust';d.id='dua3';d.style.top='190px';$('#stage').insertBefore(d,$('#ui'))}
U3.dua=function(ar,tr,ses,ms=2600){const e=$('#dua3');e.innerHTML=`<span class="ar">${ar}</span>${tr}`;e.classList.add('show');clearTimeout(this.duaT);this.duaT=setTimeout(()=>e.classList.remove('show'),ms);if(ses&&Rec.has[ses])Rec.play(ses);else Snd.lamp()};
/* m.tik her karede; m.bit(true) bitirir, B ile bırakılır. m.dondu: bitti ama çocuk yerinde kalsın */
U3.bolum=function(m){return new Promise(res=>{let b=0;this.mod=m;this.yawH=null;Game.path=null;m.bit=ok=>{if(b)return;b=1;if(m.kapat)m.kapat();$('#dua3').classList.remove('show');if(m.kal&&ok)m.dondu=1;else this.mod=null;hud();res(ok)};m.init&&m.init();hud()})};
{const h0=hud;hud=function(){h0();if(U3.mod&&U3.mod.ipucu&&!U3.mod.dondu)$('#hints').innerHTML=U3.mod.ipucu+`<span>${g('B')} Sonra</span>`}}
const bas3=h=>objective(h),kac=(n,top)=>`<span style="letter-spacing:6px">${'●'.repeat(n)}${'○'.repeat(top-n)}</span>`;
/* fareyle basılı tutarken ekranın ortasına göre yön */
const yon3=()=>{let x=Input.x,y=Input.y;if(Input.dev==='mouse'&&Input.mouse.down){const a=Input.mouse.x-960,b=Input.mouse.y-560,L=Math.hypot(a,b);if(L>60){x=a/L;y=b/L}}return[x,y]};
{const eski={T:Tavaf.oyna,S:Say.oyna,V:Vesv.oyna,A:Tas.oyna,G:Gayret.oyna},uc=()=>U3.hazir&&Game.sc&&Game.sc.uc;

/* ---- Tavaf: kendiliğinden yürür; çocuk yaklaşır, uzaklaşır, hızlanır ---- */
Tavaf.oyna=function(){if(!uc())return eski.T.call(this);const y=U3.yav;let f=0,n=0,bas=0,ro=11.7,v=0,bitti=0,tt=0;const goster=()=>bas3(`${kac(n,7)}<br>${n===6?'Son şavta geldik!':'Kâbe hep <b>solunda</b>. İçinden say!'}`);
  const el3=()=>{U3.selamT=Game.t+1.5;U3.dua(AR.tekbir,TEKBIR,'tekbir')};
  return U3.bolum({tavaf:1,hiz:()=>9,ipucu:`<span>${g('A')} Basılı tut: hızlı yürü</span><span>${g('MOVE')} Yaklaş, uzaklaş</span>`,
    init(){y.x=ro;y.z=0;y.a=-Math.PI/2;U3.pus.x=ro+1;U3.pus.z=1;bas3(`Hacerülesved’i selamla: elini kaldır ${g('A')}`)},
    A(){if(!bas&&!bitti){bas=1;el3();goster()}},
    tik(dt){const [ix,iy]=yon3();if(!bas&&!bitti&&Math.hypot(ix,iy)>.4)this.A();v=lerp(v,bas?(Input.aHeld||iy<-.35||Input.dev==='mouse'&&Input.mouse.down?9:6.4):0,1-Math.pow(.08,dt));ro=clamp(ro+ix*dt*2.6*(bas?1:0),11.1,15.4);f+=v*dt/ro;y.x=Math.cos(f)*ro;y.z=-Math.sin(f)*ro;
      if(bas||bitti){y.a+=aci(y.a,Math.atan2(-Math.sin(f),-Math.cos(f)))*(1-Math.pow(.002,dt))}
      if(bas&&f>=(n+1)*TAU){n++;el3();if(n===7){bas=0;bitti=1;bas3(`${kac(7,7)}<br>Tavaf bitti! Ne güzel döndün.`);this.dondu=1;setTimeout(async()=>{while(await choose('abdullah','Kaç şavt döndük? Sayabildin mi?',['5 şavt','6 şavt','7 şavt'])!==2){Snd.hint();await say('abdullah','Birlikte sayalım: 1, 2, 3, 4, 5, 6, <b>7</b>!')}Snd.good();this.bit(true)},1900)}else goster()}},
    /* kamera dıştan ve biraz yukarıdan bakar: Kâbe hep görünür */
    kam(){const a=f-.66,r=ro+6.4;return[Math.cos(a)*r,5.4,-Math.sin(a)*r,Math.cos(f+.42)*(ro-5.2),3.3,-Math.sin(f+.42)*(ro-5.2)]},
    kapat(){U3.yaw=Math.PI/2;y.x=17.6;y.z=.4;y.a=-Math.PI/2;U3.pus.x=18.6;U3.pus.z=1.4;U3.kp=null}})};

/* ---- Sa'y: Safa ile Merve arasında yedi yürüyüş ---- */
Say.oyna=function(){if(!uc())return eski.S.call(this);const y=U3.yav,A=18.6,B=-22.6;let n=0,sor=0,bitti=0,yes=0;const kuz=()=>n%2===0,goster=()=>bas3(`${kac(n,7)}<br>${kuz()?'Safa’dan <b>Merve’ye</b> yürü':'Merve’den <b>Safa’ya</b> yürü'}`),yesilde=()=>y.z>6&&y.z<14;
  return U3.bolum({yuru:1,alan:[37.7,44.5,-24.4,20.4],hiz:()=>yesilde()?9:6.6,ipucu:`<span>${g('MOVE')} Yürü</span><span>${g('A')} Basılı tut: ilerle</span>`,
    init(){y.x=41;y.z=18.4;y.a=Math.PI;U3.yaw=0;U3.kp=null;U3.pus.x=40;U3.pus.z=19;goster()},
    ileri:()=>bitti||sor?[0,0]:[clamp((41.1-y.x)*.4,-.5,.5),kuz()?-1:1],hedef:()=>bitti?null:{x:41.1,z:kuz()?B:A,hale:1},tikla:p=>U3.yere(p),
    tik(dt,t){if(bitti||sor)return;if(yesilde()&&!yes&&n<2){yes=1;toast('Yeşil ışıkların arasında adımlar <b>hızlanır</b>.',3000)}
      if(kuz()?y.z<=B+1:y.z>=A-1){n++;Snd.good();U3.yawH=kuz()?0:Math.PI;Game.path=null;if(n===7){bitti=1;bas3(`${kac(7,7)}<br>Yedi kez tamam! Sa’y Merve’de biter.`);Snd.lamp();{this.dondu=1;setTimeout(()=>this.bit(true),2200)};return}goster();
        if(n===4){sor=1;(async()=>{while(await choose('hatice','Şimdi Safa’dayız. Kaç kez yürüdük?',['3','4','5'])!==1){Snd.hint();await say('hatice','Say bakalım: Merve bir, Safa iki, Merve üç, Safa…')}Snd.good();sor=0;goster()})()}}
      else if(Input.aHeld&&!Input.x&&!Input.y&&U3.yawH===null){U3.yaw+=aci(U3.yaw,kuz()?0:Math.PI)*(1-Math.pow(.2,dt))}},
    kapat(){if(bitti){y.x=40.4;y.z=15.6;y.a=0;U3.yaw=Math.PI;U3.pus.x=41.4;U3.pus.z=15;U3.kp=null}}})};

/* ---- Vesvese: gri bulutlar çevrede dolaşır, kandilin ışığıyla küçülür ---- */
const bulutYap=()=>{const y=new Yigin();for(const [x,h,z,r,c] of [[-.85,0,0,.62,'#6e757d'],[.8,.02,0,.66,'#6e757d'],[-.3,.42,0,.72,'#7b838b'],[.45,.36,-.05,.66,'#7b838b'],[0,-.15,.1,.85,'#6e757d'],[-.25,.72,.05,.38,'#929aa1'],[1.35,-.35,-.1,.24,'#868e96'],[1.7,-.52,-.1,.15,'#868e96']])y.top(r,c,x,h,z,{k:12,k2:9});for(const k of [-1,1]){y.kutu(.36,.17,.1,'#ffe9ad',k*.34,.05,.92,{r:[0,k*.2,k*.24]});y.top(.075,'#22313b',k*.32,.13,.98,{k:8,k2:6})}y.hal(.17,.035,'#3a4148',0,-.33,.93,{a:Math.PI*.8,r:[0,0,Math.PI*.1]});return y.ag(1,new T3.MeshLambertMaterial({vertexColors:true,transparent:true}))};
Vesv.oyna=function(){if(!uc())return eski.V.call(this);const y=U3.yav,sc=U3.sc,L=shuffle(VES).slice(0,6),SON=['Kimseyi dinleme! Hep ben! Hep ben!','Önce düşünür, doğruyu yaparım'];let ph='dua',B=[],I=[],Y=[],i=0,dog=.4,ates=0,yk=0,tm=0;
  const K=new T3.Group();{const v=new Yigin();v.sil(.2,.14,.3,'#ffd873',0,-.15,0,{k:6});v.sil(.16,.22,.08,'#b98a35',0,.15,0,{k:6});v.sil(.15,.12,.06,'#b98a35',0,-.21,0,{k:6});v.hal(.08,.016,'#b98a35',0,.28,0);K.add(v.ag(1,new T3.MeshLambertMaterial({vertexColors:true,emissive:'#7a5a10'})));K.hl=new T3.Mesh(new T3.SphereGeometry(.42,14,10),new T3.MeshBasicMaterial({color:'#ffe07a',transparent:true,opacity:.35,depthWrite:false}));K.hl.visible=false;K.add(K.hl)}y.gov.add(K);K.position.set(0,1,.5);
  const ig=new T3.OctahedronGeometry(.2,0),im=new T3.MeshBasicMaterial({color:'#fff0a8'}),ip=new T3.MeshBasicMaterial({color:'#ffd873'});
  const son=()=>i>=L.length,sil=o=>{sc.remove(o)},en=()=>B.filter(b=>!b.kac).sort((a,b)=>a.u-b.u)[0];
  const yeni=()=>{const big=son(),m=big?SON:L[i],a=U3.yaw+Math.PI+(i%2?.3:-.3)*(big?0:1)+(Math.random()-.5)*.3,g3=bulutYap(),yz=yaziBalon(m[0],'#eef0f2','#4b525a');sc.add(g3,yz);B.push({m,g:g3,yz,a,u:big?13:14.5,k:.1,s:big?1.7:1,can:big?6:2,mx:big?6:2,v:big?1:1.5,no:i,w:(i%2?1:-1)*(.16+i*.02),vur:0,big,fx:y.x,fz:y.z});i++};
  const goster=()=>bas3(son()&&en()&&en().big?'En büyüğü geldi! Işık atmaya devam!':`${kac(L.length-(L.length-i)-B.filter(b=>!b.kac).length,L.length)}<br>Kötü fikirlere <b>ışık at</b>, küçülsünler`);
  return U3.bolum({yuru:1,alan:[-19,20,-12.4,11],D:8.6,Y:3.7,ipucu:`<span>${g('MOVE')} Yürü</span><span>${g('A')} Işık at</span>`,
    init(){bas3(`Kandili yak: ${g('A')} ile <b>Eûzü-Besmele</b> çek`)},hedef:()=>null,
    tikla(p){this.A(p)},
    A(p){if(ph==='dua'){ph='oyun';K.hl.visible=true;U3.dua(`${AR.euzu}<br>${AR.besmele}`,EUZU,'besmele',3400);goster();return}if(ph!=='oyun')return;
      if(yk){B.forEach(b=>{if(b.u<9)b.it=.8});yk=0;U3.dua(AR.besmele,'Bismillâhirrahmânirrahîm','besmele',1600);toast('Allah’a sığınınca vesvese kaçar.',1800);return}
      if(ates>0)return;const b=en();if(!b||b.u>15.5){if(p)U3.yere(p);return}ates=.36;y.a=Math.atan2(b.g.position.x-y.x,b.g.position.z-y.z);const m=new T3.Mesh(ig,im);m.position.set(y.x+Math.sin(y.a)*.6,1.1,y.z+Math.cos(y.a)*.6);sc.add(m);I.push({m,b,t:0});Snd.tone(620,0,.14,.04,'triangle',980)},
    tik(dt,t){tm+=dt;ates-=dt;K.hl.scale.setScalar(1+Math.sin(t*6)*.1);
      if(ph==='oyun'){if(Input.aHeld&&!yk&&ates<=-.02)this.A();dog-=dt;const c=B.filter(b=>!b.kac).length;if(dog<=0&&i<=L.length&&(son()?!B.length:c<2)){yeni();dog=son()?.6:2.2;goster()}}
      for(const b of B){b.vur=Math.max(0,b.vur-dt);if(b.kac){b.kac+=dt;b.u+=dt*(5+b.kac*9);b.k=lerp(b.k,0,1-Math.pow(.18,dt))}else{b.k=lerp(b.k,b.s*(.5+.5*b.can/b.mx),1-Math.pow(.05,dt));if(b.it>0){b.it-=dt;b.u=Math.min(14,b.u+13*dt)}else if(b.u>3.1){b.u-=b.v*dt;b.dedi=0}else if(!b.dedi){b.dedi=1;yk=1;Snd.hint();toast(`Çok yaklaştı! ${g('A')} ile <b>besmele</b> çek, uzaklaşsın`,4000)}const q=aci(U3.yaw+Math.PI,b.a);if(Math.abs(q)>.42&&q*b.w>0)b.w*=-1;b.a+=b.w*dt*(Math.abs(q)>.6?4:b.u>5?1:.2)}
        b.fx=lerp(b.fx,y.x,1-Math.pow(.25,dt));b.fz=lerp(b.fz,y.z,1-Math.pow(.25,dt));const X=b.fx+Math.sin(b.a)*b.u,Z=b.fz+Math.cos(b.a)*b.u,h=1.6+b.k*.35+Math.sin(t*1.7+b.a)*.25+(b.kac?b.kac*2:0);b.g.position.set(X+(b.vur?Math.sin(t*90)*.12:0),h,Z);b.g.rotation.y=Math.atan2(y.x-X,y.z-Z)+(b.kac?Math.PI:0);b.g.scale.setScalar(Math.max(.01,b.k));b.g.material.opacity=b.kac?Math.max(0,1-b.kac*.6):.96;b.yz.visible=!b.kac&&!UI.top();b.yz.position.set(X,h+b.k*1.15+.75+(b.no%2)*(b.u+8)*.065,Z);b.yz.boy(.72)}
      if(yk&&!B.some(b=>!b.kac&&b.u<5))yk=0;
      for(const q of I){q.t+=dt;const P=q.m.position,T=q.b.g.position,d=P.distanceTo(T),h=Math.min(d,21*dt);P.lerp(T,d?h/d:1);q.m.rotation.y=t*9;q.m.scale.setScalar(1+Math.sin(t*20)*.2);if(q.b.kac||q.t>2)q.g=1;else if(d<.7*q.b.k+.3){q.g=1;const b=q.b;b.can--;b.vur=.18;b.u=Math.min(14,b.u+(b.big?.5:.9));for(let k=0;k<7;k++){const m=new T3.Mesh(ig,ip);m.position.copy(P);sc.add(m);Y.push({m,t:0,v:new T3.Vector3(Math.random()*5-2.5,Math.random()*4,Math.random()*5-2.5)})}
          if(b.can<=0){b.kac=.01;Snd.good();sil(b.yz);const s=yaziBalon(b.m[1],'#5aa36b','#ffffff');s.position.copy(T);s.position.y+=1.3;sc.add(s);Y.push({m:s,t:0,yazi:1,v:new T3.Vector3(0,.5,0)});if(b.big){ph='son';tm=0;bas3('Vesvese kaçtı! Işığın hep yanında.');Snd.lamp()}else goster()}else Snd.tone(210,0,.12,.06,'sine',120)}if(q.g)sil(q.m)}I=I.filter(q=>!q.g);
      for(const q of Y){q.t+=dt/(q.yazi?2.6:.55);q.m.position.addScaledVector(q.v,dt);if(q.yazi){q.m.boy(.78);q.m.material.opacity=1-q.t*q.t}else q.m.scale.setScalar(Math.max(.01,.6*(1-q.t)));if(q.t>=1)sil(q.m)}Y=Y.filter(q=>q.t<1);for(const b of B)if(b.kac>1.9){sil(b.g);b.g.geometry.dispose()}B=B.filter(b=>!(b.kac>1.9));
      if(ph==='son'&&tm>2.2){ph='-';(async()=>{const q=pick(L),dg=rnd(2),op=dg?[q[2],q[1]]:[q[1],q[2]];while(await choose('yusuf',`Vesvese “${q[0]}” dedi. Sen ne yaparsın?`,op)!==(dg?1:0)){Snd.hint();await say('yusuf','Hmm, bu tam da vesvesenin istediği şey. Bir daha düşünelim.')}Snd.good();this.bit(true)})()}},
    durum:()=>({ph,yk,B,i}),
    kapat(){B.forEach(b=>{sil(b.g);sil(b.yz)});I.forEach(q=>sil(q.m));Y.forEach(q=>sil(q.m));y.gov.remove(K)}})};

/* ---- Cemreye yedi küçük taş ---- */
Tas.oyna=function(){if(!uc())return eski.A.call(this);const y=U3.yav,sc=U3.sc,X=CM.x-1.1;let n=0,az=2.6,ay=2.2,at=null,bek=.4,isb=0;const nis=new T3.Mesh(new T3.RingGeometry(.34,.48,28),new T3.MeshBasicMaterial({color:'#12616e',depthTest:false,transparent:true})),nk=new T3.Mesh(new T3.CircleGeometry(.09,12),nis.material),be=new T3.Mesh(new T3.RingGeometry(.48,.56,28),new T3.MeshBasicMaterial({color:'#ffffff',depthTest:false,transparent:true}));nis.add(nk,be);nis.rotation.y=-Math.PI/2;nis.renderOrder=4;sc.add(nis);const tg=new T3.IcosahedronGeometry(.13,0),tm=new T3.MeshLambertMaterial({color:'#a48a74'}),T=[];
  const goster=q=>bas3(`${kac(n,7)}<br>${q||'Taşları <b>teker teker</b> at'}`);
  const nisan=p=>{const r=U3.isin(p),s=(X-r.origin.x)/r.direction.x;if(s>0){az=clamp(r.origin.z+r.direction.z*s-CM.z,-6,6);ay=clamp(r.origin.y+r.direction.y*s,.3,8)}};
  return U3.bolum({ipucu:`<span>${g('MOVE')} Nişan al</span><span>${g('A')} Taşı at</span>`,
    init(){y.x=CM.x-9.5;y.z=CM.z;y.a=Math.PI/2;U3.pus.x=y.x-1;U3.pus.z=y.z+1.6;goster()},
    tikla(p){nisan(p);this.A()},A(){if(at||bek>0||n>=7)return;const m=new T3.Mesh(tg,tm);m.castShadow=true;sc.add(m);T.push(m);at={m,t:0,z:az,h:ay};U3.selamT=Game.t+.35;Snd.tone(300,0,.12,.04,'triangle',520)},
    tik(dt,t){bek-=dt;if(!at&&n<7){if(Input.dev==='mouse')nisan(Input.mouse);else{az=clamp(az+Input.x*4.6*dt,-6,6);ay=clamp(ay-Input.y*4.6*dt,.3,8)}}
      nis.visible=!at&&n<7;nis.position.set(X-.1,ay,CM.z+az);
      if(at){at.t+=dt/.6;const a=Math.min(1,at.t);at.m.position.set(lerp(y.x+.5,X,a),lerp(1.5,at.h,a)+Math.sin(a*Math.PI)*1.7,lerp(y.z+.3,CM.z+at.z,a));at.m.rotation.x=t*8;
        if(at.t>=1){const ok=Math.abs(at.z)<2.65&&at.h<6.6;if(ok){n++;at.m.position.set(X-.5-(n%3)*.3,.72,CM.z-1.5+n*.4);U3.dua(AR.tekbir,TEKBIR,'tekbir',1500);Snd.tone(180,0,.09,.07,'triangle');goster(n===7?'Hepsi tamam!':'“Sana uymayacağım!”');bek=.8;if(n===7){this.dondu=1;setTimeout(()=>this.bit(true),2300)}else{az=(rnd(2)?1:-1)*(2.9+Math.random()*1.8);ay=1.2+Math.random()*4.5}}
          else{at.m.position.y=.13;Snd.hint();const y2=[];if(Math.abs(at.z)>=2.65)y2.push(at.z<0?'sağa →':'sola ←');if(at.h>=6.6)y2.push('aşağı ↓');goster(`Olsun, yerine bir tane daha atarız. Biraz <b>${y2.join(' ve ')}</b>`);bek=.3}at=null}}},
    durum:()=>({n,az,ay,at}),
    kam:()=>[CM.x-15.4,3.7,CM.z+2.6,CM.x,2.7,CM.z],kapat(){sc.remove(nis);T.forEach(m=>sc.remove(m));U3.yaw=-Math.PI/2;U3.kp=null}})};

/* ---- Nur Dağı: dağın çevresinde dönerek çıkan yol, dört gayret durağı ---- */
Gayret.oyna=function(){if(!uc())return eski.G.call(this);const y=U3.yav,sa=U3.kisi.salih,D=U3.nur,tot=D.boy,DR=[.18,.42,.66,.88].map(a=>a*tot),Sr=shuffle(GAY).slice(0,4);let s=.5,n=0,v=0,dur=0,son=0;const goster=q=>bas3(`${kac(n,4)}<br>${q||'Yolu izle, tepeye tırman'}`);
  const koy=(k,q)=>{const p=D.nok(clamp(q,0,tot)),p2=D.nok(clamp(q,0,tot)+.3);k.x=p[0];k.z=p[2];if(q<tot-.4)k.a+=aci(k.a,Math.atan2(p2[0]-p[0],p2[2]-p[2]))*.2};
  return U3.bolum({kal:1,yuk:(x,z)=>D.yukseklik(x,z),hiz:()=>6.4,ipucu:`<span>${g('MOVE')} Tırman</span><span>${g('A')} Basılı tut: ilerle</span>`,
    init(){const p=D.nok(0);U3.pus.x=p[0]+.6;U3.pus.z=p[2]+.8;U3.kp=null;goster();D.durak.forEach(m=>m.material.color.set('#f2a93b'))},
    tik(dt){const [ix,iy]=yon3(),w=!dur&&!son&&(Input.aHeld||iy<-.3||Input.dev==='mouse'&&Input.mouse.down)?1:0;v=lerp(v,w*(6.4-s/tot*1.4),1-Math.pow(.03,dt));s=Math.min(tot,s+v*dt);koy(y,s);koy(sa,s-1.9);sa.yv=v>.6?1:0;sa.faz=(sa.faz||0)+v*dt*2.2;U3.pus.x=lerp(U3.pus.x,D.nok(Math.max(0,s-1))[0],.2);U3.pus.z=lerp(U3.pus.z,D.nok(Math.max(0,s-1))[2],.2);
      if(!dur&&n<4&&s>=DR[n]){dur=1;v=0;(async()=>{const G=Sr[n],dg=rnd(2),op=dg?[G[2],G[1]]:[G[1],G[2]];while(await choose('salih',G[0],op)!==(dg?1:0)){Snd.hint();await say('salih','Bu kolay olanı. Peki Allah’ın sevdiği ve gayret isteyen hangisi?')}Snd.good();D.durak[n].material.color.set('#5fc47f');n++;goster(G[3]);dur=0})()}
      if(s>=tot-.05&&!son){son=1;goster('Hira’ya vardık! Gayret ettin ve başardın.');Snd.lamp();{this.dondu=1;setTimeout(()=>this.bit(true),2600)}}},
    kam(){const k=s/tot,C=D.C,p=D.nok(s),a=Math.atan2(p[0]-C[0],p[2]-C[1]),r=Math.hypot(p[0]-C[0],p[2]-C[1]),b=a-Math.min(.75,6.2/(r+3))*Math.min(1,s/14),R=r+4.4+k*1.5+Math.max(0,1-s/16)*6,q=D.nok(Math.min(tot,s+2.5));return[C[0]+Math.sin(b)*R,p[1]+3.4,C[1]+Math.cos(b)*R,q[0],p[1]+1.4,q[2]]},
    kapat(){if(!son)this.in()},in(){sa.x=1.6;sa.z=-14.6;sa.a=sa.a0;sa.yv=0;y.x=2.6;y.z=-11.4;y.a=Math.PI;U3.yaw=0;U3.pus.x=3.6;U3.pus.z=-11;U3.kp=null;U3.son=null}})};
const t0=Gayret.talk;Gayret.talk=async function(){try{await t0.call(this)}finally{const M=U3.mod;if(M&&M.dondu){U3.mod=null;M.in();Game.fade=1;hud()}}}}

/* ================= MİNA ================= */
const TAS3=[[-17,6],[-12,-7],[-8,8.5],[-3,-9],[1,5],[6,-6],[10,8.6],[14,-9.4],[17,4.5],[-14,.5]];
U3.yer.mina={hava:MEKHAVA,sinir:[-42,-20,82,36],alan:[[-37,24.5,-13,11.6],[-3,6.6,-16.8,-12]],sira:mSira,yolda:mYolda,sis:'#f8dcae',
kur(sc){const y=new Yigin(),u=new Yigin();
  const kum=doku(512,512,c=>{c.fillStyle='#dcbf8c';c.fillRect(0,0,512,512);const R=seeded(6);for(let i=0;i<900;i++)el(c,R()*512,R()*512,1+R()*3,1+R()*2,`rgba(${R()>.5?'255,240,205':'120,88,50'},${.12+R()*.2})`)},[40,40]);this.zemin(-190,190,-190,190,detay(new T3.MeshLambertMaterial({map:kum})),-.02);this.zemin(16,42,-14,12,mermer('#d8cbb0',7,7),.01);this.zemin(-37,16,-1.6,2.4,mermer('#d5c4a2',16,1.2),.008);
  // Nur Dağı: yükseklik, sarmal yoldan hesaplanır
  const C=[4,-45],DON=1.55,r0=24,r1=4.6,HT=20,nok1=u2=>{const a=u2*TAU*DON,r=lerp(r0,r1,u2);return[C[0]+Math.sin(a)*r,u2*HT,C[1]+Math.cos(a)*r]},P2=[];for(let i=0;i<=420;i++)P2.push(nok1(i/420));const L=[0];for(let i=1;i<P2.length;i++)L.push(L[i-1]+Math.hypot(...P2[i].map((v,k)=>v-P2[i-1][k])));const boy=L[420];
  const yuk=(r,a)=>{a=((a%TAU)+TAU)%TAU;const A=[[29,0]];for(let k=0;k<2;k++){const u2=(a/TAU+k)/DON;if(u2<=1){const r2=lerp(r0,r1,u2);A.push([r2+1.5,u2*HT],[r2-1.5,u2*HT])}}A.push([0,HT+2.6]);if(r>=29)return 0;for(let i=1;i<A.length;i++)if(r>=A[i][0]){const q=(A[i-1][0]-r)/((A[i-1][0]-A[i][0])||1);return lerp(A[i-1][1],A[i][1],q)}return HT+2.6};
  this.nur={C,boy,yukseklik(x,z){const r=Math.hypot(x-C[0],z-C[1]),a=Math.atan2(x-C[0],z-C[1]);return a<0&&a>-.4&&r>20?0:yuk(r,a)},nok(s){let a=0,b=420;while(b-a>1){const m=(a+b)>>1;L[m]<=s?a=m:b=m}const q=clamp((s-L[a])/(L[b]-L[a]||1),0,1);return P2[a].map((v,k)=>lerp(v,P2[b][k],q))}};
  {const NA=120,NR=46,poz=[],R=seeded(31),g3=[];for(let j=0;j<=NR;j++){g3.push([]);for(let i=0;i<=NA;i++){const a=i/NA*TAU,r=30*(1-j/NR);let h=yuk(r,a),yol=0;for(let k=0;k<2;k++){const u2=((i%NA)/NA+k)/DON;if(u2<=1&&Math.abs(r-lerp(r0,r1,u2))<1.9)yol=1}if(!yol&&r<29&&j<NR&&i<NA)h+=(R()-.5)*1.1;if(i===NA)h=g3[j][0][1];g3[j].push([C[0]+Math.sin(a)*r,h-.05,C[1]+Math.cos(a)*r])}}
   for(let j=0;j<NR;j++)for(let i=0;i<NA;i++){const a=g3[j][i],b=g3[j][i+1],c=g3[j+1][i+1],d=g3[j+1][i];poz.push(...a,...b,...c,...a,...c,...d)}const G=new T3.BufferGeometry();G.setAttribute('position',new T3.Float32BufferAttribute(poz,3));G.computeVertexNormals();const cc=[],A=new T3.Color('#ab8560'),B=new T3.Color('#c79f76');for(let i=0;i<poz.length/9;i++){const q=A.clone().lerp(B,R());for(let k=0;k<3;k++)cc.push(q.r,q.g,q.b)}G.setAttribute('color',new T3.Float32BufferAttribute(cc,3));const m=new T3.Mesh(G,MATK3);m.castShadow=m.receiveShadow=true;sc.add(m);
   // yol şeridi ve basamak taşları
   const s=[],uz=(p,n2,w)=>[p[0]+n2[0]*w,p[1]+.06,p[2]+n2[1]*w];for(let i=0;i<420;i++){const a=P2[i],b=P2[i+1],na=[a[0]-C[0],a[2]-C[1]],nb=[b[0]-C[0],b[2]-C[1]],la=Math.hypot(...na),lb=Math.hypot(...nb);const A1=uz(a,[na[0]/la,na[1]/la],1.05),A2=uz(a,[na[0]/la,na[1]/la],-1.05),B1=uz(b,[nb[0]/lb,nb[1]/lb],1.05),B2=uz(b,[nb[0]/lb,nb[1]/lb],-1.05);s.push(...A1,...B1,...B2,...A1,...B2,...A2)}const G2=new T3.BufferGeometry();G2.setAttribute('position',new T3.Float32BufferAttribute(s,3));G2.computeVertexNormals();const yl=new T3.Mesh(G2,new T3.MeshLambertMaterial({color:'#e2c79a',side:T3.DoubleSide}));yl.receiveShadow=true;sc.add(yl);
   for(let i=6;i<420;i+=9){const p=P2[i],n2=[p[0]-C[0],p[2]-C[1]],l=Math.hypot(...n2);y.top(.2,'#8f7358',p[0]+n2[0]/l*1.25,p[1]+.08,p[2]+n2[1]/l*1.25,{k:6,k2:5,s:[1,.8,1.3]})}
   this.nur.durak=[.18,.42,.66,.88].map(q=>{const p=this.nur.nok(q*boy+1.2),n2=[p[0]-C[0],p[2]-C[1]],l=Math.hypot(...n2),d=new T3.Mesh(new T3.SphereGeometry(.3,14,10),new T3.MeshLambertMaterial({color:'#f2a93b',emissive:'#5a3a08'}));d.position.set(p[0]-n2[0]/l*1.3,p[1]+1.5,p[2]-n2[1]/l*1.3);sc.add(d);y.sil(.05,.07,1.3,P.woodD,p[0]-n2[0]/l*1.3,p[1],p[2]-n2[1]/l*1.3,{k:7});return d});
   // Hira: iki kayanın arasında küçük mağara ağzı
   const e=P2[420],a=Math.atan2(e[0]-C[0],e[2]-C[1]),ig=[C[0]+Math.sin(a)*2.2,C[1]+Math.cos(a)*2.2];y.it(ig[0],HT-.1,ig[1],a);for(const k of [-1,1])dag(y,k*1.35,0,1.7,2.4,2.2,'#8f7055',50+k);dag(y,0,-.7,3.6,3.3,2,'#9d7c5e',54);y.top(.85,'#2b1f18',0,.5,.5,{k:14,k2:9,s:[.8,1.35,.4]});y.cik()}
  // büyük cemre: oval havuzun içinde taş duvar
  y.it(CM.x,0,CM.z);{const s=[2.3,1,3.9];y.sil(1,1.04,.7,'#e3d9c4',0,0,0,{k:32,s});y.sil(.88,.88,.06,'#9a8b74',0,.66,0,{k:32,s});for(let j=0;j<10;j++)for(let i=0;i<4;i++)y.kutu(1.5,.68,1.27,['#cdbb9c','#c4b08e','#d6c6a9'][(i*2+j*3)%3],0,.1+j*.66,-1.98+i*1.32+(j%2?.12:-.12));y.kutu(1.65,.3,5.6,'#d8ccb2',0,6.7,0)}y.cik();this.engel.push({k:[CM.x-2.5,CM.x+2.5,-5.2,3.2]});this.duvar.push([CM.x-1.2,CM.x+1.2,CM.z-3.2,CM.z+3.2,7]);
  otobus3(sc,-33,-6.4,0,'MEKKE');this.kutuE(-37,-29,-7.9,-4.9);
  for(const [x,z] of [[-26,9.6],[-20,-10.5],[12,10.4],[-34,8],[22,9.8]]){palmiye3(y,x,z,1.25);this.engel.push({x,z,r:.45})}
  for(const [t,x,z,r] of [['Nur Dağı',-4.4,-12.6,0],['Mina',-24.6,4.4,-1.2],['Büyük Cemre',16.5,8.4,-1.2]]){y.it(x,0,z,r);y.kutu(.12,1.6,.12,P.woodD,0,0,0);const w=t.length*.24+.7,l=yaziLevha(t,w,.6,P.woodL,'#3a2414',96);l.position.set(x+Math.sin(r)*.09,1.85,z+Math.cos(r)*.09);l.rotation.y=r;sc.add(l);y.kutu(w+.12,.72,.08,P.wood,0,1.5,0);y.cik();this.engel.push({x,z,r:.35})}
  serp(y,170,4,R=>{const x=-42+R()*82,z=-15+R()*28;return z>-2.4&&z<3.2||x>15&&x<43?null:[x,z]},['#b8946c','#a07e5c','#cbab80']);serp(y,60,5,R=>[-42+R()*52,R()>.4?12.3+R()*.9:-13.8-R()*2.4],['#b8946c','#a07e5c'],.42);sc.add(y.ag(3,MATD));sc.add(dipGolge(this.engel,()=>0));
  // beyaz çadırlar
  {const N=[],R=seeded(12);for(let r=0;r<4;r++)for(let i=0;i<30;i++)N.push([-66+i*4.4,16+r*4.6]);for(let r=0;r<9;r++)for(let i=0;i<13;i++){const x=-32-i*4.4,z=-17-r*4.6;N.push([x+4,z])}for(let r=0;r<9;r++)for(let i=0;i<11;i++)N.push([40+i*4.4,-17-r*4.6]);for(let r=0;r<7;r++)for(let i=0;i<6;i++)N.push([44+i*4.4,-14+r*4.4],[-46-i*4.4,-13+r*4.4]);const m=new T3.InstancedMesh(cadirGeo(),MATD,N.length);N.forEach((q,i)=>{_m.compose(_v.set(q[0],0,q[1]),_q.setFromEuler(_e.set(0,q[1]>0?Math.PI:0,0)),new T3.Vector3(1,1+R()*.06,1));m.setMatrixAt(i,_m)});m.castShadow=m.receiveShadow=true;sc.add(m);this.duvar.push([-70,70,14,34,3.2])}
  sc.add(dagHalka({r0:92,r1:150,h:a=>21+8*Math.sin(a*4+.6),renk:MEKDAG,to:3}),dagHalka({r0:140,r1:215,h:a=>56+9*Math.sin(a*2)+9*Math.sin(a*5+1),renk:['#b58e6c','#9c795b','#86664e'],to:4}));
  // yerdeki küçük taşlar
  {const g3=new T3.IcosahedronGeometry(.2,0);this.tas3=TAS3.map(([x,z])=>{const m=new T3.Mesh(g3,new T3.MeshLambertMaterial({color:'#8f7763',flatShading:true}));m.castShadow=true;m.position.set(x,.15,z);const h=new T3.Mesh(new T3.CircleGeometry(.7,20),new T3.MeshBasicMaterial({color:'#fff0a8',transparent:true,opacity:.6,depthWrite:false}));h.rotation.x=-Math.PI/2;h.position.y=-.12;m.add(h);sc.add(m);return m})}
  const E=(id,x,z,a)=>{this.koy(id,x,z,a);this.engel.push({x,z,r:.5})};E('omer',-20.6,-2.6,.2);E('yusuf',-6.5,-4,.2);this.koy('salih',1.6,-14.6,.2);this.engel.push({x:1.6,z:-14.6,r:.5});
  const R=seeded(2);this.minaci=Array.from({length:16},(_,i)=>({x:-30+R()*50,z:i%2?9+R()*2:-11.6+R()*2,d:i%3?1:-1,v:1+R()*.6}));this.yer.mina.kal=new Kalabalik(sc,18)},
oynat(dt,t){const K=this.yer.mina.kal,V=this.mod&&!this.mod.kam;this.minaci.forEach((h,i)=>{h.x+=h.d*h.v*dt;if(h.x>22)h.d=-1;if(h.x<-36)h.d=1;const y=this.yav,yak=Math.hypot(h.x-y.x,h.z-y.z)<1.2?.9:0;h.k=lerp(h.k||0,yak,1-Math.pow(.1,dt));K.koy(i,h.x,V?400:h.z+(h.z>0?h.k:-h.k),h.d>0?Math.PI/2:-Math.PI/2)});K.koy(16,24.2,6.2,1.9);K.koy(17,23.4,-8,1.2);K.bitir();
  this.tas3.forEach((m,i)=>{m.visible=!!(Q&&Q.id==='mek-tas'&&Q.data.yer&&Q.data.yer.includes(i)&&!Q.data.got.includes(i));m.children[0].scale.setScalar(1+Math.sin(t*3+i)*.15)})},
hedef:mHedef([-33,-3.6],function(d,yk){if(Q.id==='mek-tas'){if(!d.got)return null;if(d.got.length>=7)return{x:CM.x-4.2,z:CM.z,hale:1};const i=d.yer.filter(i=>!d.got.includes(i)).sort((a,b)=>yk(...TAS3[a])-yk(...TAS3[b]))[0];return{x:TAS3[i][0],z:TAS3[i][1],hale:1}}return null})};
SCN.mina=()=>{U3.sec('mina');const E=[],k=(id,act)=>E.push(U3.kisiEnt(id,act));k('omer',()=>Tas.talk());k('yusuf',()=>Vesv.talk());k('salih',()=>Gayret.talk());
  TAS3.forEach(([x,z],i)=>E.push({x,z,r:1.5,label:'Taşı al',tas:i,on:()=>!!(Q&&Q.id==='mek-tas'&&Q.data.yer.includes(i)&&!Q.data.got.includes(i)),act:()=>Tas.al(i)}));
  E.push({x:CM.x-3.4,z:CM.z,r:2.6,cemre:1,label:()=>Q&&Q.id==='mek-tas'&&Q.data.got.length>=7?'Taşları at':'Cemreye bak',act:()=>Tas.cemre()},{x:-33,z:-3.8,r:2.6,label:'Otobüse bin',oto:1,act:otobusSor(['Mekke’ye dön',()=>Game.enter('mekke','mina')],['Cennetü’l-Muallâ',()=>Game.enter('mualla')],['Arafat ve Hira →',otobusSor(['Arafat’a git',()=>otobusle('arafat')],['Hira’ya git',()=>otobusle('hira')])])});
  return U3.sahne({city:'mekke',yon:-Math.PI/2,start:[-29.5,.4],at:{gemi:[-29.5,.4]},ents:E})};

/* ================= CENNETÜ'L-MUALLÂ ================= */
U3.yer.mualla={hava:MEKHAVA,sinir:[-24,-14,48,28],alan:[[-19,-6.6,-6.5,7],[-7,-3.6,-1.5,1.5],[-4,17,-2.3,2.3]],sira:mSira,yolda:mYolda,sis:'#f6dcb8',
kur(sc){const y=new Yigin(),u=new Yigin();this.zemin(-190,190,-190,190,detay(new T3.MeshLambertMaterial({color:'#cdb68e'})),-.03);this.zemin(-20,-5,-7.5,8,mermer('#d9cdb4',5,5),0);this.zemin(-5,18,-2.7,2.7,mermer('#e0d6c0',7,1.7),.01);
  // giriş kapısı ve alçak duvar
  y.ekle(kemerGeo(5.4,5.6,3.2,2.6,.9),'#efe7d6',-5,0,0,{r:[0,Math.PI/2,0]});y.kutu(1.2,.35,5.8,'#d8ccb2',-5,5.5,0);{const l=yaziLevha('el-Muallâ',2.9,.7,'#2f6b4c','#fff',96);l.position.set(-5.5,4.95,0);l.rotation.y=-Math.PI/2;sc.add(l)}
  for(const s of [-1,1]){y.kutu(.5,2.1,9.6,'#e6dcc4',-5,0,s*7.5,{g:.12});y.kutu(.7,.2,9.7,'#d8ccb2',-5,2.1,s*7.5);this.duvar.push([-5.8,-4.2,s>0?2.4:-13,s>0?13:-2.4,5.6]);y.kutu(23,.28,.3,'#cdbfa3',6.5,0,s*2.75)}
  // sade kabirler: yalnız küçük taşlar
  {const R=seeded(5);for(let r=0;r<7;r++)for(let i=0;i<13;i++)for(const s of [-1,1]){const x=-2.6+i*1.75+(r%2)*.6,z=s*(4.4+r*1.9);if(s>0&&r<2&&x>10.4)continue;y.top(.55,'#c4ab80',x,-.12,z,{k:9,k2:5,s:[.8,.42,1.4]});y.top(.17,'#a99b84',x,.18,z-.7,{k:6,k2:5,s:[1,1.35,.7]});if(R()>.4)y.top(.13,'#b9ab92',x,.12,z+.7,{k:6,k2:5})}}
  // Hz. Hatice annemizin kabri
  {const X=13.4,Z=4.5;for(let i=0;i<22;i++){const a=i/22*TAU;y.top(.2,i%2?'#cdbfa3':'#ddd0b6',X+Math.cos(a)*1.25,.08,Z+Math.sin(a)*1.7,{k:6,k2:5,s:[1.1,.8,1]})}y.top(1,'#d3bd94',X,-.18,Z,{k:12,k2:7,s:[.95,.42,1.4]});y.kutu(.42,.95,.16,'#efe7d6',X,0,Z-1.25);y.sil(.21,.21,.16,'#efe7d6',X,.87,Z-1.25,{r:[Math.PI/2,0,0],k:14});for(let i=0;i<7;i++){const x=X-.7+i*.23;y.sil(.015,.02,.42,'#6f9a5c',x,.05,Z+1.35,{k:5});y.top(.085,['#e88aa0','#ffffff','#f2c23b'][i%3],x,.5,Z+1.35,{k:7,k2:5})}}
  otobus3(sc,-14,-6.8,0,'MEKKE');this.kutuE(-18,-10,-8.4,-5.4);for(const[x,z,s]of[[-17.6,5.6,1],[-8.6,5.8,.9]]){y.it(x,0,z);agacDolgun(y,s,0);y.cik()}palmiye3(y,2,-3.6,1);palmiye3(y,-2.4,4.2,1);this.engel.push({x:-17.6,z:5.6,r:.5},{x:-8.6,z:5.8,r:.5});serp(y,110,6,R=>{const x=-3.6+R()*27,z=(R()>.5?1:-1)*(3.3+R()*14);return Math.hypot(x-13.4,z-4.5)<2.6?null:[x,z]},['#b8a07a','#a58c68'],.13);sc.add(y.ag(3,MATT));sc.add(dipGolge(this.engel,()=>0));
  {const R=seeded(8),D=['#eadfc8','#dccdb0','#f3ead8'];for(let i=0;i<26;i++){const a=i/26*TAU,r=46+R()*22;apartman(u,Math.cos(a)*r+4,Math.sin(a)*r,8+R()*5,6+R()*9,8,D[i%3],-a+Math.PI/2)}sc.add(dagHalka({r0:72,r1:125,h:a=>24+8*Math.sin(a*3),renk:MEKDAG,to:5}),dagHalka({r0:120,r1:190,h:a=>48+15*Math.sin(a*2+1),renk:['#b58e6c','#9c795b','#86664e'],to:6}));sc.add(u.ag(0,MATT))}
  this.koy('hamza',-9.4,-2.8,-.9);this.engel.push({x:-9.4,z:-2.8,r:.5})},
hedef:mHedef([-14,-4],d=>d.s?{x:13.4,z:1.8,hale:1}:{x:-7.4,z:0,hale:1})};
SCN.mualla=()=>{U3.sec('mualla');const E=[U3.kisiEnt('hamza',()=>Mualla.talk())];
  E.push({x:-7,z:.2,r:1.6,label:'Selam ver',kapi:1,act:()=>Mualla.selam()},{x:13.4,z:2.6,r:1.7,label:'Sessizce ziyaret et',kabir:1,act:()=>Mualla.kabir()},{x:-14,z:-4.2,r:2.4,label:'Otobüse bin',oto:1,act:otobusSor(['Mekke’ye dön',()=>Game.enter('mekke','mina')],['Mina: şeytan taşlama',()=>Game.enter('mina')])});
  return U3.sahne({city:'mekke',yon:-Math.PI/2,start:[-16.4,1.6],at:{gemi:[-16.4,1.6]},ents:E,action(a){if(a==='Y'){U3.yawH=U3.yav.a+Math.PI;return true}return a==='A'&&!Game.near},hints:`<span>${g('MOVE')} Sessizce yürü</span><span>${g('A')} Konuş</span><span>${g('Y')} Kamerayı düzelt</span><span>${g('START')} Menü</span>`})};
