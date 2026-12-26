'use strict';
/* 3D parçalar: tek ağda birleşen boyalı biçimler, kişiler, kedi, evler, gemi.
   Ölçü metredir. y yukarı, +z deniz tarafı (güney), -z şehir tarafı (kuzey). */
const T3=THREE;
/* Yumuşak gölge 16 okuma yapar. Önce 8 noktaya bakılır; hepsi aynıysa piksel gölge kenarında değildir, kalan 8 okunmaz. */
{const C=T3.ShaderChunk,a='shadowmap_pars_fragment',b=/uv -= f \* texelSize;\s*shadow = \([\s\S]*?\) \* \( 1\.0 \/ 9\.0 \);/,q=(x,y)=>`texture2DCompare(shadowMap,uv+vec2(${x}.*dx,${y}.*dy),shadowCoord.z)`;
 C[a]=C[a].replace(b,`uv-=f*texelSize;float o0=${q(0,0)}+${q(1,0)}+${q(0,1)}+${q(1,1)};vec4 k=vec4(${q(-1,-1)},${q(2,-1)},${q(-1,2)},${q(2,2)});float on=o0+k.x+k.y+k.z+k.w;
  if(on<.5)shadow=0.;else if(on>7.5)shadow=1.;else shadow=(o0+mix(${q(-1,0)},${q(2,0)},f.x)+mix(${q(-1,1)},${q(2,1)},f.x)+mix(${q(0,-1)},${q(0,2)},f.y)+mix(${q(1,-1)},${q(1,2)},f.y)+mix(mix(k.x,k.y,f.x),mix(k.z,k.w,f.x),f.y))*(1./9.);`)}
const uZaman={value:0};
/* ---------- Birleştirici: çok parça, tek çizim ---------- */
const _m=new T3.Matrix4(),_q=new T3.Quaternion(),_e=new T3.Euler(),_v=new T3.Vector3(),_n=new T3.Matrix3(),_c=new T3.Color(),_c2=new T3.Color();
class Yigin{
  constructor(){this.p=[];this.n=[];this.c=[];this.i=[];this.b=[];this.st=[new T3.Matrix4()]} // i: köşe sırası, b: her şeklin yeri (dilimlemek için)
  get M(){return this.st[this.st.length-1]}
  it(x=0,y=0,z=0,ry=0,s=1){this.st.push(this.M.clone().multiply(new T3.Matrix4().compose(new T3.Vector3(x,y,z),new T3.Quaternion().setFromEuler(new T3.Euler(0,ry,0)),new T3.Vector3(s,s,s))));return this}
  cik(){this.st.pop();return this}
  /* o: {r:[x,y,z] dönüş, s:[x,y,z] ölçek, g: alta doğru koyulaşma} */
  ekle(geo,renk,x=0,y=0,z=0,o={}){
    const g=geo,P=g.attributes.position,N=g.attributes.normal,X=g.index,v0=this.p.length/3,i0=this.i.length,r=o.r||[0,0,0],s=o.s||[1,1,1];
    _m.compose(_v.set(x,y,z),_q.setFromEuler(_e.set(r[0],r[1],r[2])),new T3.Vector3(...s)).premultiply(this.M);_n.getNormalMatrix(_m);
    _c.set(renk);let y0=1e9,y1=-1e9;if(o.g)for(let i=0;i<P.count;i++){const v=P.getY(i);y0=Math.min(y0,v);y1=Math.max(y1,v)}
    for(let i=0;i<P.count;i++){_v.fromBufferAttribute(P,i);const k=o.g?1-o.g*(1-(_v.y-y0)/(y1-y0||1)):1;_v.applyMatrix4(_m);this.p.push(_v.x,_v.y,_v.z);_v.fromBufferAttribute(N,i).applyMatrix3(_n).normalize();this.n.push(_v.x,_v.y,_v.z);this.c.push(_c.r*k,_c.g*k,_c.b*k)}
    if(X)for(let i=0;i<X.count;i++)this.i.push(v0+X.getX(i));else for(let i=0;i<P.count;i++)this.i.push(v0+i);
    this.b.push([v0,P.count,i0,this.i.length-i0]);return this}
  kutu(w,h,d,renk,x,y,z,o){return this.ekle(new T3.BoxGeometry(w,h,d),renk,x,y+h/2,z,o)}
  sil(r1,r2,h,renk,x,y,z,o={}){return this.ekle(new T3.CylinderGeometry(r1,r2,h,o.k||14,1,!!o.acik,o.a0||0,o.a1||Math.PI*2),renk,x,y+h/2,z,o)}
  top(r,renk,x,y,z,o={}){return this.ekle(new T3.SphereGeometry(r,o.k||(r<.03?8:r<.1?12:16),o.k2||(r<.03?6:r<.1?8:12),o.f0||0,o.f1||Math.PI*2,o.t0||0,o.t1||Math.PI),renk,x,y,z,o)}
  hal(r,t,renk,x,y,z,o={}){return this.ekle(new T3.TorusGeometry(r,t,8,o.k||18,o.a||Math.PI*2),renk,x,y,z,o)}
  kap(r,h,renk,x,y,z,o){return this.ekle(new T3.CapsuleGeometry(r,h,4,10),renk,x,y,z,o)}
  /* L: alınacak şekiller; boşsa hepsi. Ortak köşeler bir kez saklanır (üçgen başına 3 yerine yaklaşık 0,7 köşe) */
  geo(L=this.b){let N=0,I=0;for(const q of L){N+=q[1];I+=q[3]}const g=new T3.BufferGeometry(),p=new Float32Array(N*3),n=new Int8Array(N*4),c=new Uint16Array(N*4),x=N>65535?new Uint32Array(I):new Uint16Array(I);let v=0,w=0;
    for(const [v0,vn,i0,ic] of L){for(let i=0;i<vn;i++){const a=(v+i)*4,b=(v0+i)*3;for(let k=0;k<3;k++){p[(v+i)*3+k]=this.p[b+k];n[a+k]=Math.round(this.n[b+k]*127);c[a+k]=Math.round(Math.min(1,this.c[b+k])*65535)}c[a+3]=65535}for(let i=0;i<ic;i++)x[w+i]=this.i[i0+i]-v0+v;v+=vn;w+=ic}
    g.setAttribute('position',new T3.BufferAttribute(p,3));g.setAttribute('normal',new T3.BufferAttribute(n,4,true));g.setAttribute('color',new T3.BufferAttribute(c,4,true));g.setIndex(new T3.BufferAttribute(x,1));return g} // 36 yerine 24 bayt: televizyon belleği
  /* büyük yığını yan yana dilimlere böler: kameranın ve güneşin görmediği dilim hiç çizilmez */
  dilim(){const L=this.b,D=[],G=[],kes=(A,d)=>{let I=0,s=[0,0],e=[1e9,-1e9,1e9,-1e9];for(const q of A){I+=q[3];for(const k of [0,1]){s[k]+=q[4+k];e[k*2]=Math.min(e[k*2],q[4+k]);e[k*2+1]=Math.max(e[k*2+1],q[4+k])}}const u=e[1]-e[0],v=e[3]-e[2],k=u>v?0:1;if(I<24000||Math.max(u,v)<14||d>5){D.push(A);return}const o=s[k]/A.length,a=[],b=[];for(const q of A)(q[4+k]<o?a:b).push(q);if(!a.length||!b.length){D.push(A);return}kes(a,d+1);kes(b,d+1)};
    const K=[];for(const q of L){let a=1e9,b=-1e9,c=1e9,d=-1e9;for(let i=q[0];i<q[0]+q[1];i++){const x=this.p[i*3],z=this.p[i*3+2];if(x<a)a=x;if(x>b)b=x;if(z<c)c=z;if(z>d)d=z}q[4]=(a+b)/2;q[5]=(c+d)/2;(Math.max(b-a,d-c)>26?G:K).push(q)}if(K.length)kes(K,0);if(G.length)D.push(G);return D}
  /* dilimler ilk ağın çocuğudur: yer, dönüş ve görünürlük birlikte değişir */
  ag(golge=3,mat=MAT){const yap=L=>{const m=new T3.Mesh(this.geo(L),mat);m.castShadow=!!(golge&1);m.receiveShadow=!!(golge&2);return m};if(this.i.length<30000)return yap();const[a,...D]=this.dilim(),m=yap(a);for(const q of D)m.add(yap(q));return m}
}
const MAT=new T3.MeshLambertMaterial({vertexColors:true}),MATC=new T3.MeshLambertMaterial({vertexColors:true,side:T3.DoubleSide});
const doku=(w,h,fn,tekrar)=>{const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new T3.CanvasTexture(c);t.colorSpace=T3.SRGBColorSpace;t.anisotropy=8;if(tekrar){t.wrapS=t.wrapT=T3.RepeatWrapping;t.repeat.set(...tekrar)}return t};
const yaziLevha=(txt,w,h,zem,renk,px=90)=>new T3.Mesh(new T3.PlaneGeometry(w,h),new T3.MeshLambertMaterial({map:doku(Math.round(160*w/h),160,(c,W2,H2)=>{c.fillStyle=zem;c.fillRect(0,0,W2,H2);c.fillStyle=renk;c.font=`bold ${px}px ${FONT}`;c.textAlign='center';c.textBaseline='middle';c.fillText(txt,W2/2,H2/2+4,W2-30)})}));

/* ---------- Kişi: oyuncak gibi büyük başlı; yüzü +z'ye bakar ---------- */
function kisiYap(who,giy){
  const p=who==='yavuz'?{...CAST[who],...KIY[giy||Kiy.su()].p}:CAST[who],E=p.ek||{},kok=new T3.Group(),gov=new T3.Group();kok.add(gov);
  if(p.cat)return kediYap();
  const ps={kok,gov,kol:[],bacak:[],kid:!!p.kid};
  // gövde
  const b=new Yigin();
  if(p.skirt){b.sil(.2,.4,.92,p.top,0,.16,0,{g:.18});b.top(.2,p.top,0,1.06,0,{s:[1.15,.6,1]})}
  else{b.sil(.21,.27,.52,p.top,0,.52,0,{g:.12});b.top(.21,p.top,0,1.03,0,{s:[1.12,.55,1]});b.sil(.265,.25,.12,p.pants,0,.44,0)}
  if(p.vest&&!p.apron)b.sil(.235,.3,.5,p.vest,0,.54,0,{a0:.55,a1:Math.PI*2-1.1,acik:1,g:.15});
  if(p.apron)b.sil(.232,p.skirt?.4:.295,.6,p.apron,0,.4,0,{a0:-.75,a1:1.5,acik:1});
  if(p.scarf)b.hal(.17,.065,p.scarf,0,1.1,.01,{r:[Math.PI/2,0,0]});
  if(p.bag){b.ekle(new T3.TorusGeometry(.33,.022,8,30).rotateY(Math.PI/2),'#6d4526',-.035,.84,0,{r:[0,0,-.7],s:[1,1.08,.89]});b.kutu(.26,.24,.13,'#7a4a29',-.24,.44,-.17,{r:[0,.7,0]});b.kutu(.27,.11,.14,'#8f5b36',-.24,.58,-.17,{r:[0,.7,0]})}
  if(E.gov)E.gov(b);ps.govM=b.ag(3,MATC);gov.add(ps.govM);
  if(p.scarf&&!p.duz){const s=new Yigin();s.kutu(.13,.42,.035,p.scarf,0,-.42,0,{g:.15});s.top(.062,p.scarf,0,0,.005,{s:[1.25,.9,.8]});if(E.atki)E.atki(s);const m=s.ag(1);m.position.set(.06,1.09,-.27);m.rotation.x=.17;gov.add(m);ps.atki=m}
  // kollar ve bacaklar
  for(const k of [-1,1]){
    const a=new Yigin();a.kap(.078,.3,p.kolR||p.top,0,-.19,0);a.top(.082,p.skin,0,-.43,.01);if(E.kol)E.kol(a,k);const m=a.ag(1);m.position.set(k*.27,1.03,0);m.rotation.z=k*.16;gov.add(m);ps.kol.push(m);
    const l=new Yigin();l.kap(.095,.26,p.pants,0,-.2,0);l.top(.115,p.pab||'#3b2a22',0,-.42,.05,{s:[1,.68,1.45]});const n=l.ag(1);n.position.set(k*.125,.5,0);kok.add(n);ps.bacak.push(n)}
  // baş
  const h=new Yigin(),H0=p.hair,on=Math.PI/2;
  h.top(.36,p.skin,0,0,0,{k:22,k2:16,s:[1,.98,.96]});
  if(p.hs!=='scarf')for(const k of [-1,1])h.top(.075,p.skin,k*.355,-.03,0,{s:[.6,1,.8]});
  const tepe=(r,t,ex,col=H0)=>h.top(r,col,0,.015,-.012,{k:22,k2:12,t1:t,r:[ex,0,0]});
  if(p.hs==='boy'){tepe(.387,1.5,-.5);h.ekle(new T3.ConeGeometry(.1,.2,8),H0,.05,.4,.05,{r:[.5,0,-.5]});h.ekle(new T3.ConeGeometry(.08,.17,8),H0,-.06,.39,.04,{r:[.4,0,.3]});h.top(.12,H0,.13,.25,.25,{s:[1.25,.6,.7],r:[0,0,-.35]});h.top(.11,H0,-.1,.27,.25,{s:[1.3,.55,.7],r:[0,0,.3]})}
  if(p.hs==='short')tepe(.385,1.45,-.45);
  if(p.hs==='bun'){tepe(.385,1.55,-.5);h.top(.15,H0,0,.4,-.12)}
  if(p.hs==='long'){tepe(.39,1.6,-.5);h.kap(.27,.3,H0,0,-.18,-.13,{s:[1.28,1,.7]})}
  if(p.hs==='afro')h.top(.5,H0,0,.1,-.14,{k:18});
  if(p.hs==='scarf'){h.top(.4,H0,0,0,-.03,{k:24,k2:16,t0:.98,t1:Math.PI-.98,r:[on,0,0]});h.sil(.27,.36,.26,H0,0,-.5,-.03,{g:.12})}
  if(p.hs==='cap'){tepe(.375,1.5,-.45);h.top(.4,p.cap,0,.05,-.01,{k:22,t1:1.25,r:[-.12,0,0]});if(p.takke)for(let i=0;i<8;i++){const a=i*Math.PI/4;h.top(.032,i%2?'#f2c23b':'#fff4dc',Math.sin(a)*.36,.2,Math.cos(a)*.36-.02,{k:7,k2:5})}else if(p.cap!=='#fff')h.sil(.2,.22,.035,p.cap,0,.13,.27,{s:[1.15,1,.9]})}
  if(p.hs==='chef'){tepe(.38,1.5,-.45);h.sil(.3,.31,.22,'#ffffff',0,.24,-.02);for(const q of [[-.16,.52,.06],[.16,.52,.06],[0,.55,-.12],[0,.5,.12]])h.top(.2,'#ffffff',...q)}
  for(const k of [-1,1]){h.top(.056,'#2a1c17',k*.125,.02,.325,{s:[.85,1.2,.5]});h.top(.019,'#ffffff',k*.125+.018,.052,.353);h.top(.062,'#ee9a86',k*.215,-.09,.27,{s:[1,.7,.4],r:[0,k*.6,0]});h.kap(.012,.07,p.hs==='scarf'||H0==='#fff'?'#6b4a35':H0,k*.125,.125,.332,{r:[0,0,on+k*(p.uz?-.45:-.12)]});if(p.glasses)h.hal(.092,.012,'#4b4038',k*.125,.015,.35)}
  if(p.glasses)h.kutu(.07,.014,.014,'#4b4038',0,.01,.362);
  h.top(.036,p.skin,0,-.045,.36);
  if(p.mous)for(const k of [-1,1])h.top(.075,H0,k*.058,-.105,.33,{s:[1.15,.5,.5],r:[0,0,k*-.25]});
  h.hal(p.uz?.06:.075,.014,'#8a3b2c',0,p.uz?-.2:p.mous?-.14:-.1,p.uz?.315:.325,{a:Math.PI*.8,r:[.25,0,Math.PI*(p.uz?.1:1.1)]}); // uz: üzgün yüz
  if(E.bas)E.bas(h,tepe);const bas=h.ag(1);bas.position.y=1.42;gov.add(bas);ps.bas=bas;
  const s=p.kid?.82:1;kok.scale.setScalar(s);if(p.kid)bas.scale.setScalar(1.12);
  ps.boy=(1.42+.5)*s;golgeEkle(kok,.36);return ps}
const golgeler=[];
const golgeMat=new T3.MeshBasicMaterial({color:'#14232d',transparent:true,opacity:.26,depthWrite:false});
function golgeEkle(k,r){const m=new T3.Mesh(new T3.CircleGeometry(r,18),golgeMat);m.rotation.x=-Math.PI/2;m.position.y=.03;m.visible=U3.sev>=3;k.add(m);golgeler.push(m)}
/* yürüme, nefes, el sallama */
function oynat(k,t,yuru,faz,o={}){
  const s=Math.sin(faz)*yuru;
  k.bacak[0].rotation.x=-s*.85;k.bacak[1].rotation.x=s*.85;
  const tasi=o.tasi?-1.15:0;k.kol[0].rotation.x=tasi||s*.8;k.kol[1].rotation.x=tasi||-s*.8;k.kol[0].rotation.z=o.tasi?.12:-.16;k.kol[1].rotation.z=o.tasi?-.12:.16;
  if(o.salla){k.kol[1].rotation.z=2.5+Math.sin(t*9)*.3;k.kol[1].rotation.x=0}
  k.gov.position.y=yuru?Math.abs(Math.cos(faz))*.055:Math.sin(t*2.1+(o.f||0))*.012;k.gov.rotation.x=yuru*.07;k.bas.rotation.z=yuru?Math.sin(faz)*.04:Math.sin(t*.9+(o.f||0))*.03;
  if(k.atki){k.atki.rotation.x=.2+yuru*.34+Math.sin(t*(3+yuru*6))*(.03+yuru*.12);k.atki.rotation.z=Math.sin(t*2.2)*(.03+yuru*.06)}}

function kediYap(){
  const kok=new T3.Group(),gov=new T3.Group();kok.add(gov);const A='#f0913a',B='#fff1dc',D='#c4661f',b=new Yigin();
  b.kap(.15,.3,A,0,.32,0,{r:[Math.PI/2,0,0]});b.top(.13,B,0,.26,.04,{s:[.9,.75,1.6]});for(const z of [-.14,0,.13])b.hal(.142,.02,D,0,.33,z,{a:Math.PI});b.hal(.12,.03,P.teal,0,.4,.22,{r:[.4,0,0]});b.sil(.075,.075,.03,'#e8b23a',0,.285,.325,{r:[Math.PI/2,0,0],k:16});b.sil(.056,.056,.036,'#fffaf0',0,.285,.327,{r:[Math.PI/2,0,0],k:14});b.kutu(.014,.045,.01,'#d9483f',0,.285,.362);b.kutu(.014,.045,.01,'#2b3a42',0,.24,.362);gov.add(b.ag(1));
  const h=new Yigin();h.top(.21,A,0,0,0,{s:[1.08,.95,.95]});h.top(.1,B,0,-.07,.14,{s:[1.15,.75,.8]});for(const k of [-1,1]){h.ekle(new T3.ConeGeometry(.08,.16,4),A,k*.12,.2,-.01,{r:[0,.78,k*-.25]});h.ekle(new T3.ConeGeometry(.045,.1,4),'#f3b7a2',k*.12,.19,.03,{r:[0,.78,k*-.25]});h.top(.036,'#23351f',k*.085,.03,.183,{s:[.8,1.2,.5]});h.top(.012,'#ffffff',k*.085+.012,.05,.202);h.kutu(.1,.006,.006,'#7a4a29',k*.17,-.055,.17,{r:[0,k*-.5,k*.12]})}
  h.top(.02,'#d2604a',0,-.03,.225);for(const x of [-.05,0,.05])h.kutu(.018,.09,.02,D,x,.1,.165,{r:[-.5,0,0]});const bas=h.ag(1);bas.position.set(0,.52,.28);gov.add(bas);
  const q=new Yigin(),yol=new T3.CatmullRomCurve3([[0,0,0],[0,.1,-.13],[0,.3,-.17],[0,.42,-.1]].map(v=>new T3.Vector3(...v)));q.ekle(new T3.TubeGeometry(yol,10,.042,7),A);q.top(.048,D,0,.42,-.1);const kuy=q.ag(1);kuy.position.set(0,.36,-.27);gov.add(kuy);
  const ps={kok,gov,bas,kuy,bacak:[],kedi:1,boy:.8};for(const p of [[-.09,.17],[.09,.17],[-.09,-.17],[.09,-.17]]){const l=new Yigin();l.kap(.044,.14,A,0,-.1,0);l.top(.05,B,0,-.2,.015,{s:[1,.7,1.2]});const m=l.ag(1);m.position.set(p[0],.25,p[1]);kok.add(m);ps.bacak.push(m)}
  golgeEkle(kok,.24);return ps}
function oynatKedi(k,t,yuru,faz){k.bacak.forEach((l,i)=>l.rotation.x=Math.sin(faz+(i===0||i===3?0:Math.PI))*.8*yuru);k.kuy.rotation.z=Math.sin(t*2.4)*.35;k.kuy.rotation.x=-yuru*.4;k.gov.position.y=yuru?Math.abs(Math.sin(faz))*.05:0;k.bas.rotation.z=Math.sin(t*1.1)*.08;k.bas.rotation.y=yuru?0:Math.sin(t*.6)*.4}

/* ---------- Ev: x,z ön cephenin ortası; cephe +z ---------- */
function ev(y,x,z,w,h,d,renk,o={}){
  y.it(x,o.y||0,z,o.ry||0);const cat=o.cat||'#b9543a',kat=Math.max(2,Math.round(h/3)),n=Math.max(2,Math.round(w/2.1)),kh=h/kat,cer=o.cer||'#fff4dc';
  y.kutu(w,h,d,renk,0,0,-d/2,{g:.22});y.kutu(w+.3,.35,d+.3,'#cbb491',0,0,-d/2);y.kutu(w+.36,.22,d+.36,cer,0,h-.1,-d/2);
  // kiremit çatı
  const c=new T3.ConeGeometry(1,1,4,1);c.rotateY(Math.PI/4);y.ekle(c,cat,0,h+.12+(o.ch||1.5)/2,-d/2,{s:[(w+1)/1.414,o.ch||1.5,(d+1)/1.414]});
  if(o.baca)y.kutu(.55,1.5,.55,'#a5553f',w*.28,h+.3,-d*.6);
  const kapi=o.kapi===undefined?(n>>1):o.kapi;
  const pen=(px,py,pz,r)=>{y.kutu(.98,1.36,.1,cer,px,py-.08,pz+.03);y.kutu(.76,1.14,.12,r||'#4c7486',px,py+.03,pz+.04);y.kutu(.06,1.14,.14,cer,px,py+.03,pz+.05);y.kutu(.76,.06,.14,cer,px,py+.6,pz+.05);y.kutu(1.16,.12,.26,cer,px,py-.18,pz+.08)};
  for(let k=0;k<kat;k++)for(let i=0;i<n;i++){const px=(i-(n-1)/2)*(w/n),py=k*kh+.95;
    if(!k&&i===kapi&&!o.dukkan){y.kutu(1.3,2.2,.14,cer,px,.1,.04);y.kutu(1.02,2,.16,o.kr||'#2f6f6b',px,.1,.06);y.sil(.51,.51,.17,o.kr||'#2f6f6b',px,2.02,.06,{r:[Math.PI/2,0,0],k:18});y.top(.06,P.saf,px+.34,1.1,.17);y.kutu(1.6,.14,.7,'#cbb491',px,0,.3);continue}
    if(!k&&o.dukkan)continue;
    if(o.cumba&&k&&i===o.cumba)continue;
    pen(px,py,0,(i*7+k*3)%5===0?'#ffdf96':0);
    if(o.cicek&&(i+k)%2){y.kutu(1.05,.24,.3,'#8a5a33',px,py-.42,.18);for(let f=0;f<5;f++)y.top(.12,['#e2574c','#f2c23b','#e98bb0'][(f+i)%3],px-.4+f*.2,py-.12,.2,{k:7,k2:6})}}
  if(o.cumba){const px=(o.cumba-(n-1)/2)*(w/n),hh=h-kh-.5;y.kutu(1.9,hh,.9,o.cr||cer,px,kh+.25,.45,{g:.15});y.kutu(2.1,.16,1.05,'#8a5a33',px,kh+.12,.5);y.kutu(2.1,.16,1.05,'#8a5a33',px,kh+.25+hh,.5);for(const s of [-.7,.7])y.kutu(.12,.5,.6,'#8a5a33',px+s,kh-.35,.3,{r:[.5,0,0]});for(let k=1;k<kat;k++)for(const q of [-.45,.45]){y.kutu(.7,1.3,.1,'#8a5a33',px+q,k*kh+.75,.9);y.kutu(.54,1.12,.12,'#4c7486',px+q,k*kh+.84,.91)}}
  if(o.dukkan){y.kutu(w-.7,2.2,.14,'#5b3a22',0,.15,.04);y.kutu(w-1.1,1.7,.16,'#ffd98a',0,.55,.05);const N=Math.round(w/.55);for(let i=0;i<N;i++)y.kutu(w/N,.08,1.5,i%2?'#ffffff':o.dukkan,(i-(N-1)/2)*(w/N),2.5,.72,{r:[.32,0,0]})}
  y.cik()}

function agac(y,x,z,s=1,yy=0,renk='#6fa24f'){y.it(x,yy,z,x*3,s);y.sil(.14,.24,1.7,'#7a5233',0,0,0,{k:9});y.top(1.05,renk,0,2.5,0,{k:12,k2:9,g:.3});y.top(.75,renk,.65,2.15,.25,{k:11,k2:8,g:.3});y.top(.72,'#83b45e',-.55,2.3,-.3,{k:11,k2:8,g:.3});y.top(.62,'#93c169',.1,3.2,.1,{k:11,k2:8,g:.3});y.cik()}
function fener(y,x,z,yy=0){y.it(x,yy,z);y.sil(.2,.26,.3,'#2b3a42',0,0,0,{k:10});y.sil(.055,.075,3.2,'#2b3a42',0,.3,0,{k:9});y.sil(.22,.15,.45,'#ffe9ad',0,3.5,0,{k:6});y.ekle(new T3.ConeGeometry(.32,.28,6),'#2b3a42',0,4.09,0);y.top(.06,'#2b3a42',0,4.27,0,{k:8,k2:6});y.cik()}
function bank(y,x,z,ry=0){y.it(x,0,z,ry);for(const k of [-.75,.75]){y.kutu(.09,.45,.5,'#2b3a42',k,0,0);y.kutu(.09,.55,.08,'#2b3a42',k,.45,-.22,{r:[-.15,0,0]})}for(const q of [-.16,0,.16])y.kutu(1.9,.06,.13,P.woodL,0,.45,q);for(const q of [.62,.82])y.kutu(1.9,.13,.05,P.wood,0,q,-.24,{r:[-.15,0,0]});y.cik()}
function saksi(y,x,z,yy=0){y.it(x,yy,z);y.sil(.42,.3,.5,'#c98d58',0,0,0,{k:12,g:.2});y.top(.42,'#6fa24f',0,.65,0,{k:10,k2:8,g:.3});for(let i=0;i<7;i++){const a=i*.9;y.top(.09,['#e2574c','#f2c23b','#ffffff'][i%3],Math.cos(a)*.3,.8+(i%2)*.12,Math.sin(a)*.3,{k:7,k2:6})}y.cik()}

/* ---------- Galata Kulesi ---------- */
function galata(y,x,z,yy){y.it(x,yy,z);const T='#dcc49a',K='#c2a679',R='#5d7480';
  y.sil(4.7,5.2,1.2,K,0,0,0,{k:32});y.sil(4.05,4.6,14.5,T,0,1.1,0,{k:32,g:.16});
  for(const h of [4.5,8.6,12.2])y.sil(4.45-h*.03,4.48-h*.03,.28,K,0,h,0,{k:32});
  // taş sıraları
  const R2=seeded(4);for(let i=0;i<90;i++){const a=R2()*6.28,h=1.6+R2()*13.2,r=4.6-h*.036;y.kutu(.75,.34,.12,R2()>.5?'#cfb487':'#e7d3ad',Math.sin(a)*r,h,Math.cos(a)*r,{r:[0,a,0]})}
  y.kutu(1.7,2.9,.4,'#8a6a48',0,.1,4.75);y.kutu(1.3,2.5,.5,'#5b3a22',0,.1,4.76);
  for(const [h,n,s] of [[6,8,1],[10,10,1]])for(let i=0;i<n;i++){const a=i*TAU/n,r=4.52-h*.036;y.kutu(.62*s,1.35,.2,'#4b5a63',Math.sin(a)*r,h,Math.cos(a)*r,{r:[0,a,0]});y.sil(.31,.31,.2,'#4b5a63',Math.sin(a)*r,h+1.25,Math.cos(a)*r,{r:[Math.PI/2,0,-a],k:12})}
  y.sil(4.75,4.15,.9,K,0,15.4,0,{k:32});y.sil(4.95,4.95,.25,T,0,16.2,0,{k:32});for(let i=0;i<30;i++){const a=i*TAU/30;y.kutu(.09,.75,.09,'#6d5a44',Math.sin(a)*4.75,16.45,Math.cos(a)*4.75)}y.hal(4.75,.07,'#6d5a44',0,17.2,0,{r:[Math.PI/2,0,0],k:40});
  y.sil(3.7,3.7,3.5,T,0,16.4,0,{k:32,g:.1});for(let i=0;i<14;i++){const a=i*TAU/14;y.kutu(.85,1.7,.2,'#4b5a63',Math.sin(a)*3.68,17.2,Math.cos(a)*3.68,{r:[0,a,0]});y.sil(.42,.42,.2,'#4b5a63',Math.sin(a)*3.68,18.8,Math.cos(a)*3.68,{r:[Math.PI/2,0,-a],k:12})}
  y.sil(4.15,3.9,.4,K,0,19.9,0,{k:32});y.ekle(new T3.ConeGeometry(4.2,6.6,32),R,0,23.6,0,{g:.18});for(let i=0;i<8;i++){const a=(i+.5)*TAU/8;y.kutu(.55,.8,.6,T,Math.sin(a)*3,21.2,Math.cos(a)*3,{r:[0,a,0]})}
  y.sil(.05,.09,1.5,P.saf,0,26.7,0,{k:8});y.top(.24,P.saf,0,27.1,0,{k:10});y.top(.15,P.saf,0,27.7,0,{k:10});y.cik()}

/* ---------- Karşı kıyıdaki camiler (uzakta, sade) ---------- */
function uzakCami(y,x,z,s,min,a,b,m){y.it(x,0,z,Math.PI,s);y.kutu(22,7,20,a,0,0,0,{g:.12});y.kutu(16,4,16,a,0,7,0);y.sil(7,7.4,2,b,0,11,0,{k:24});y.top(7.2,m,0,12.6,0,{k:24,k2:10,t1:Math.PI/2,s:[1,.86,1]});for(const q of [[-8,0],[8,0],[0,8],[0,-8]])y.top(4.3,m,q[0],7.4,q[1],{k:16,k2:8,t1:Math.PI/2});for(const q of [[-8,8],[8,8]])y.top(2.4,m,q[0],9.2,q[1],{k:12,k2:6,t1:Math.PI/2});for(let i=0;i<7;i++)y.kutu(1.3,3,.3,b,-9+i*3,2.5,10.05);
  y.sil(.1,.1,2.4,P.saf,0,18.6,0,{k:6});for(const q of min){y.sil(.85,1,19*(q[2]||1),a,q[0],0,q[1],{k:10});y.sil(1.35,1.1,.8,b,q[0],12*(q[2]||1),q[1],{k:10});y.ekle(new T3.ConeGeometry(1.05,5,10),m,q[0],19*(q[2]||1)+2.5,q[1])}y.cik()}

/* ---------- Gemi: kesitlerden örülen tekne; burun +x ---------- */
function gemiYap(up={}){
  const g=new T3.Group(),y=new Yigin(),R=up.boya?'#1b8f93':'#c4533a',L=11,N=22,U=[];
  const kes=u=>{const s=u*2-1,gen=2.5*Math.pow(Math.max(0,1-Math.pow(Math.max(0,s*.98+.02),2.6)),.62)*(s<-.6?1-(-.6-s)*.55:1)+.02,ust=1.75+Math.pow(Math.abs(s),2.4)*(s>0?1.25:.95),dip=-1.1+Math.pow(Math.max(0,s),4)*1.4;return[(s*L),gen,ust,dip]};
  const halka=[[.5,0],[.8,.3],[.95,.62],[1,.8],[1,.88],[1,1]],renk=['#6b2f22',R,R,'#f2c25a',R];
  const poz=[],ren=[],ek=(a,b,c,d,col)=>{_c.set(col);for(const v of [a,b,c,a,c,d]){poz.push(...v);ren.push(_c.r,_c.g,_c.b)}};
  for(let i=0;i<N;i++){const A=kes(i/N),B=kes((i+1)/N);for(let k=0;k<halka.length-1;k++)for(const yan of [1,-1]){const nk=(C,h)=>[C[0],C[3]+(C[2]-C[3])*h[1],yan*C[1]*h[0]],a=nk(A,halka[k]),b=nk(B,halka[k]),c=nk(B,halka[k+1]),d=nk(A,halka[k+1]);yan>0?ek(a,b,c,d,renk[k]):ek(d,c,b,a,renk[k])}
    const f=(C,s)=>[C[0],C[2]-.55,s*C[1]*.96];ek(f(A,1),f(B,1),f(B,-1),f(A,-1),i%2?'#c08a55':'#b57f4b')}
  {const A=kes(0);const nk=(h,s)=>[A[0],A[3]+(A[2]-A[3])*h[1],s*A[1]*h[0]];for(let k=0;k<halka.length-1;k++)ek(nk(halka[k],-1),nk(halka[k],1),nk(halka[k+1],1),nk(halka[k+1],-1),renk[k])}
  const G=new T3.BufferGeometry();G.setAttribute('position',new T3.Float32BufferAttribute(poz,3));G.setAttribute('color',new T3.Float32BufferAttribute(ren,3));G.computeVertexNormals();const tek=new T3.Mesh(G,MATC);tek.castShadow=tek.receiveShadow=true;g.add(tek);
  for(let i=0;i<N;i++)for(const s of [1,-1]){const A=kes((i+.5)/N);if(A[1]>.3)y.kutu(L*2/N+.05,.12,.16,P.woodL,A[0],A[2],s*A[1])}
  for(let i=0;i<6;i++)for(const s of [1,-1]){const A=kes(.2+i*.1);y.sil(.2,.2,.1,'#ffe3a0',A[0],A[3]+(A[2]-A[3])*.55,s*A[1]*.93,{r:[Math.PI/2,0,0],k:14})}
  // kıç kamarası, direkler
  y.kutu(3.6,1.9,3.3,'#a5653a',-8.4,1.5,0,{g:.1});y.kutu(4,.2,3.8,P.woodL,-8.4,3.4,0);for(const z of [-.9,.9])y.kutu(.1,.8,.9,'#ffe3a0',-6.58,2.1,z);y.kutu(.12,1.3,.8,P.woodD,-6.58,1.6,0);for(const z of [1.67,-1.67])for(const x of [-9.2,-7.8])y.kutu(.8,.8,.08,'#ffe3a0',x,2.1,z);
  const dir=(x,h,r)=>{y.sil(r*.6,r,h,P.woodD,x,1,0,{k:10});y.top(r*1.1,P.saf,x,h+1.05,0,{k:8})};dir(-2,12.6,.26);dir(5,10.4,.22);y.sil(.07,.14,5,P.woodD,11.8,2.6,0,{r:[0,0,-1.15],k:8});
  const ser=(x,h,w)=>y.sil(.1,.1,w,P.wood,x,h-w/2,0,{r:[Math.PI/2,0,0],k:8});
  const yel=(x,h0,h1,w,c1,c2)=>{ser(x,h1,w+.6);ser(x,h0,w+.5);const q=new T3.PlaneGeometry(w,h1-h0,10,6),pp=q.attributes.position,cc=[];for(let i=0;i<pp.count;i++){const a=pp.getX(i)/w,b=pp.getY(i)/(h1-h0);pp.setZ(i,Math.cos(a*Math.PI)*Math.cos(b*Math.PI)*1.15);}q.computeVertexNormals();const nn=q.toNonIndexed(),P2=nn.attributes.position;for(let i=0;i<P2.count;i++){const f=Math.floor(i/6)%10;_c.set(f%4<2?c1:c2);cc.push(_c.r,_c.g,_c.b)}nn.setAttribute('color',new T3.Float32BufferAttribute(cc,3));const m=new T3.Mesh(nn,MATC);m.position.set(x+.12,(h0+h1)/2,0);m.rotation.y=Math.PI/2;m.castShadow=true;g.add(m)};
  const c1=up.yelken?'#f6b73c':'#fff8e8',c2=up.yelken?'#e39a22':'#efe2c4';yel(-2,4.1,8,6.4,c1,c2);yel(-2,8.5,11.6,4.8,c1,c2);yel(5,3.9,7.3,5.4,c1,c2);yel(5,7.7,10,3.9,c1,c2);
  g.add(y.ag(3));const b=bayrak('tr',1.5);b.position.set(-1.95,12.6,0);b.rotation.y=0;g.add(b);return g}

/* ---------- Dalgalanan bayrak ---------- */
function bayrak(id,h){const F=FLAG[id],w=F.r*h,m=new T3.MeshLambertMaterial({map:doku(Math.round(256*F.r),256,c=>F.d(c,256)),side:T3.DoubleSide});dalga(m,`transformed.z+=sin(uZaman*4.+position.x*2.6)*.13*(position.x/${w.toFixed(2)});transformed.y+=sin(uZaman*3.+position.x*2.)*.05*(position.x/${w.toFixed(2)});`);const g=new T3.PlaneGeometry(w,h,16,1);g.translate(w/2,0,0);const a=new T3.Mesh(g,m);a.castShadow=true;return a}
function dalga(m,kod){m.onBeforeCompile=s=>{s.uniforms.uZaman=uZaman;s.vertexShader='uniform float uZaman;\n'+s.vertexShader.replace('#include <begin_vertex>','vec3 transformed=vec3(position);'+kod)};m.customProgramCacheKey=()=>kod}
