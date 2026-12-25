'use strict';
/* 3D Semerkant: Registan Meydanı, gece gökyüzü ve kâğıt atölyesi. Metinler ve kurallar sehirler.js ile aynıdır.
   Yönler gerçektir: +x doğu, -z kuzey. Uluğ Bey Medresesi batıda, Şîrdâr doğuda, Tilla-Kari kuzeydedir.
   Yıldızlar gerçek yerlerindedir: 39,65° enleminde bir yaz gecesi. */
const SEMSIRA=['sem-yildiz','sem-kagit'],DURAKS=[-14,24.6];
Object.assign(VEREN,{'sem-yildiz':'nigar','sem-kagit':'timur'});

/* ================= ORTAK: hava, dokulu yığın, uçak ================= */
/* her şehrin gökyüzü ve ışığı */
const GUNDUZ={gok:['#fde0b2','#a9dbe6','#4fa7d8'],yarim:['#dff0ff','#d9a878',1.55],gunes:['#fff0cf',2.5],bulut:1};
U3.hava=function(o=GUNDUZ){uIsik.value=1;{const q=o.yansi||['#a8def2','#ffe9c8'];uGok.value.set(q[0]);uUfuk.value.set(q[1])}const P=this.gok.geometry.attributes.position,C=this.gok.geometry.attributes.color,[a,b,d]=o.gok.map(q=>new T3.Color(q));for(let i=0;i<P.count;i++){const h=clamp(P.getY(i)/380,0,1),k=h<.28?a.clone().lerp(b,h/.28):b.clone().lerp(d,Math.min(1,(h-.28)/.5));C.setXYZ(i,k.r,k.g,k.b)}C.needsUpdate=true;
  this.gok.material.color.set('#ffffff');this.gok.visible=true;this.yarim.color.set(o.yarim[0]);this.yarim.groundColor.set(o.yarim[1]);this.yarim.intensity=o.yarim[2];this.gunes.color.set(o.gunes[0]);this.gunes.intensity=o.gunes[1];this.bulut.visible=!!o.bulut;this.bulut.material.emissive.set(o.bulutR||'#8a7a70')};
{const s=U3.sec;U3.sec=function(id){const d=this.simdi;s.call(this,id);if(d!==id)this.hava(this.yer[id].hava)}}
/* resimli yüzeyleri tek çizimde toplar */
class Dokulu{constructor(){this.p=[];this.n=[];this.u=[]}
  ekle(geo,x=0,y=0,z=0,ry=0,uv){const q=geo.index?geo.toNonIndexed():geo,P=q.attributes.position,N=q.attributes.normal,U=q.attributes.uv,m=new T3.Matrix4().makeRotationY(ry).setPosition(x,y,z),v=new T3.Vector3();for(let i=0;i<P.count;i++){v.fromBufferAttribute(P,i).applyMatrix4(m);this.p.push(v.x,v.y,v.z);v.fromBufferAttribute(N,i).transformDirection(m);this.n.push(v.x,v.y,v.z);const t=uv?uv(P.getX(i),P.getY(i),P.getZ(i),N.getX(i),N.getY(i)):[U.getX(i),U.getY(i)];this.u.push(t[0],t[1])}return this}
  ag(mat,golge=2){const q=new T3.BufferGeometry();q.setAttribute('position',new T3.Float32BufferAttribute(this.p,3));q.setAttribute('normal',new T3.Float32BufferAttribute(this.n,3));q.setAttribute('uv',new T3.Float32BufferAttribute(this.u,2));const m=new T3.Mesh(q,mat);m.castShadow=!!(golge&1);m.receiveShadow=!!(golge&2);return m}}
const ucakla=(to,from)=>{Voy.from=from;Voy.to=to;Game.enter('ucus')};
/* yumuşak ışık lekesi */
const isikDoku=()=>U3.isikD||(U3.isikD=doku(128,128,c=>{const q=c.createRadialGradient(64,64,2,64,64,64);q.addColorStop(0,'rgba(255,255,255,1)');q.addColorStop(.25,'rgba(255,255,255,.55)');q.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=q;c.fillRect(0,0,128,128)}));

/* ================= MODELLER ================= */
/* sivri kemerli yüzey: g geniş, h yüksek; a açıklık, b kemerin başı, t tepesi */
function sivriSekil(gen,h,a,b,t){const s=new T3.Shape();s.moveTo(-gen/2,0);s.lineTo(-a/2,0);s.lineTo(-a/2,b);s.bezierCurveTo(-a/2,b+(t-b)*.6,-a*.24,t-(t-b)*.16,0,t);s.bezierCurveTo(a*.24,t-(t-b)*.16,a/2,b+(t-b)*.6,a/2,b);s.lineTo(a/2,0);s.lineTo(gen/2,0);s.lineTo(gen/2,h);s.lineTo(-gen/2,h);s.closePath();return s}
const _sk={};const sivriGovde=(...a)=>{const k=a.join();if(_sk[k])return _sk[k];const q=new T3.ExtrudeGeometry(sivriSekil(...a.slice(0,5)),{depth:a[5],bevelEnabled:false,curveSegments:9});q.translate(0,0,-a[5]);return _sk[k]=q};
const sivriYuz=(...a)=>{const k='y'+a.join();return _sk[k]||(_sk[k]=new T3.ShapeGeometry(sivriSekil(...a),9))};
const kemerIci=(a,b,t)=>{const k='i'+[a,b,t];if(_sk[k])return _sk[k];const s=new T3.Shape();s.moveTo(-a/2,0);s.lineTo(-a/2,b);s.bezierCurveTo(-a/2,b+(t-b)*.6,-a*.24,t-(t-b)*.16,0,t);s.bezierCurveTo(a*.24,t-(t-b)*.16,a/2,b+(t-b)*.6,a/2,b);s.lineTo(a/2,0);s.closePath();return _sk[k]=new T3.ShapeGeometry(s,9)};
/* dilimli soğan kubbe */
const dilimGeo=(n,dl)=>{const k='d'+n+dl;if(_sk[k])return _sk[k];const pr=new T3.CatmullRomCurve3([[1,0],[1.09,.3],[1.08,.62],[.93,1],[.64,1.34],[.3,1.58],[.02,1.76]].map(q=>new T3.Vector3(q[0],q[1],0))),J=16,I=n*6,p=[],ix=[];for(let j=0;j<=J;j++){const v=pr.getPoint(j/J);for(let i=0;i<=I;i++){const a=i/I*TAU,r=v.x*(1-dl+dl*Math.abs(Math.cos(a*n/2)));p.push(Math.sin(a)*r,v.y,Math.cos(a)*r)}}for(let j=0;j<J;j++)for(let i=0;i<I;i++){const a=j*(I+1)+i,b=a+1,c=a+I+1,d=c+1;ix.push(a,b,d,a,d,c)}const q=new T3.BufferGeometry();q.setAttribute('position',new T3.Float32BufferAttribute(p,3));q.setIndex(ix);q.computeVertexNormals();return _sk[k]=q};
const TQ='#1fa3b8',LAC='#24508c',TUG='#dfbd8a',TUGK='#c9a26c';
function kubbeS(y,x,h,z,r,dl=.1){y.sil(r*.98,r*1.02,r*1.05,TUG,x,h,z,{k:28});for(const q of [.12,.5,.88])y.sil(r*1.035,r*1.035,r*.13,q===.5?LAC:TQ,x,h+r*q,z,{k:28});y.ekle(dilimGeo(28,dl),TQ,x,h+r*1.05,z,{s:[r,r,r],g:.22});y.sil(.05,.08,r*.35,P.saf,x,h+r*2.78,z,{k:6});y.top(.16,P.saf,x,h+r*3.15,z,{k:8,k2:6})}
/* çini resimleri: P taçkapı, K kanat kemeri, M minare */
const ciniP=gunes=>doku(960,1088,(c,w,h)=>{const m=64;c.fillStyle=TUG;c.fillRect(0,0,w,h);const bant=(i,k,z,s,s2)=>{c.fillStyle=z;c.fillRect(i,i,w-2*i,k);c.fillRect(i,i,k,h);c.fillRect(w-i-k,i,k,h);const q=k*.95;for(let x=i+k/2;x<w-i;x+=q){star(c,x,i+k/2,k*.4,8,.62,0,s);star(c,x,i+k/2,k*.17,8,.6,0,s2)}for(let yy=i+k/2+q;yy<h;yy+=q)for(const x of [i+k/2,w-i-k/2]){star(c,x,yy,k*.4,8,.62,0,s);star(c,x,yy,k*.17,8,.6,0,s2)}c.strokeStyle='#f6ecd2';c.lineWidth=5;c.strokeRect(i,i,w-2*i,h);c.strokeRect(i+k,i+k,w-2*(i+k),h)};
    bant(.18*m,1.15*m,'#1c8fa6','#f6e3b0','#24508c');bant(1.62*m,.62*m,'#24508c','#5fd0d8','#f6e3b0');
    // kemerin üstü: lacivert zemin, dallar ve çiçekler
    const i=2.45*m;c.fillStyle='#21497f';c.fillRect(i,i,w-2*i,h-i);for(const k of [-1,1]){c.save();c.translate(w/2+k*3.1*m,i+1.55*m);c.scale(k,1);if(gunes){for(let a=0;a<16;a++){c.save();c.rotate(a*TAU/16);po(c,[-9,-54,9,-54,0,-88],'#f4b43c');c.restore()}el(c,0,0,56,56,'#f4b43c');el(c,0,0,47,47,'#ffe09a');el(c,-16,-8,5,7,'#7a4a1c');el(c,16,-8,5,7,'#7a4a1c');c.beginPath();c.arc(0,4,20,.35,Math.PI-.35);c.strokeStyle='#7a4a1c';c.lineWidth=5;c.stroke()}else{star(c,0,0,74,8,.66,0,'#5fd0d8');star(c,0,0,50,8,.62,0,'#f6e3b0');star(c,0,0,26,8,.6,0,'#c65a3a')}
      c.strokeStyle='#5fd0d8';c.lineWidth=7;c.beginPath();c.moveTo(92,10);c.bezierCurveTo(140,40,150,130,100,170);c.stroke();c.beginPath();c.moveTo(-96,-10);c.bezierCurveTo(-150,-40,-150,40,-190,20);c.stroke();for(const [x,q] of [[128,60],[116,140],[-140,-10],[84,196],[134,-40]])star(c,x,q,19,6,.55,0,'#f6e3b0');c.restore()}
    for(let k=0;k<9;k++)star(c,i+30+k*(w-2*i-60)/8,h-60,16,6,.6,0,'#5fd0d8')});
const ciniK=()=>doku(276,288,(c,w,h)=>{c.fillStyle=TUG;c.fillRect(0,0,w,h);c.strokeStyle='#1c8fa6';c.lineWidth=16;c.strokeRect(12,12,w-24,h);c.strokeStyle='#24508c';c.lineWidth=6;c.strokeRect(27,27,w-54,h);c.fillStyle='#24508c';c.fillRect(32,32,w-64,92);for(const x of [58,w-58]){star(c,x,60,22,8,.62,0,'#5fd0d8');star(c,x,60,9,8,.6,0,'#f6e3b0')}star(c,w/2,46,10,6,.6,0,'#f6e3b0');for(let j=0;j<6;j++)for(const x of [12,w-12])star(c,x,30+j*50,7,4,.5,0,'#f6e3b0')});
const ciniM=()=>doku(512,512,(c,w)=>{c.fillStyle=TUG;c.fillRect(0,0,w,w);const q=64;for(let j=-1;j<9;j++)for(let i=-1;i<9;i++){const x=i*q+(j%2?q/2:0),z=j*q;po(c,[x,z-30,x+30,z,x,z+30,x-30,z],(i+j)%2?'#1c8fa6':'#24508c');po(c,[x,z-17,x+17,z,x,z+17,x-17,z],'#f0dcae');po(c,[x,z-8,x+8,z,x,z+8,x-8,z],'#1c8fa6')}});
function minareS(y,dm,x,z,h){y.sil(2,2.2,1.4,TUGK,x,0,z,{k:8});const q=new T3.CylinderGeometry(1.15,1.7,h-1.4,22,1,true);dm.ekle(q,x,1.4+(h-1.4)/2,z,0,(a,b,c)=>[(Math.atan2(a,c)/TAU+.5)*3,(b+h/2)/3.4]);for(const k of [.3,.62])y.sil(1.72-k*.55,1.76-k*.55,.4,LAC,x,h*k,z,{k:22});y.sil(1.95,1.1,1.5,TUG,x,h,z,{k:22});for(let i=0;i<14;i++){const a=i*TAU/14;y.kutu(.3,.7,.16,i%2?TQ:LAC,x+Math.sin(a)*1.72,h+.7,z+Math.cos(a)*1.72,{r:[0,a,0]})}y.sil(2,2,.28,TQ,x,h+1.5,z,{k:22})}
/* medrese: ön yüzü z=0'da, +z'ye bakar; ortada taçkapı, iki yanda iki katlı kemerler */
function medrese(sc,x,z,ry,o){const y=new Yigin(),k=new Dokulu(),p=new Dokulu(),dm=new Dokulu(),n=3,G=15,HT=o.h||17,kg=4.3,KW=n*kg,KH=9.2,KOYU='#54432f';
  y.ekle(sivriGovde(G,HT,8.6,6.4,12.2,4.6),TUG,0,0,1.4);p.ekle(sivriYuz(G,HT,8.6,6.4,12.2),0,0,1.43,0,(a,b)=>[a/G+.5,b/17]);y.kutu(G,HT,.5,TUGK,0,0,-3.4);y.kutu(G+.5,.5,5.4,TUGK,0,HT,-1);for(let i=0;i<9;i++)y.kutu(.9,.5,.5,TQ,-6.6+i*1.65,HT+.5,1.1);
  // taçkapının içi: çini duvar ve kapı
  y.ekle(kemerIci(8.6,6.4,12.2),'#2f6a94',0,0,-3.1);for(let j=0;j<5;j++)for(let i=0;i<5;i++)if(Math.abs(i-2)*1.5<3.6-j*.35)y.ekle(new T3.CylinderGeometry(.42,.42,.1,8),(i+j)%2?'#5fd0d8':'#f0dcae',(i-2)*1.5,5.9+j*1.15,-3.05,{r:[Math.PI/2,0,0]});
  y.ekle(sivriGovde(5,5.4,2.9,2.6,4.3,.3),TUG,0,0,-2.75);y.ekle(kemerIci(2.9,2.6,4.3),'#7a4f2a',0,0,-2.98);for(const q of [-.72,.72])for(let j=0;j<3;j++)y.kutu(1.05,.75,.1,'#93622f',q,.25+j*1,-2.95);y.kutu(.07,3.9,.12,'#5a381c',0,.1,-2.94);for(const q of [-1,1]){y.kutu(1.3,2.7,.12,'#24508c',q*3.4,.6,-3.05);y.kutu(1,2.4,.16,'#5fd0d8',q*3.4,.75,-3.05)}
  for(const q of [-1,1]){const X0=q*(G/2+KW/2);y.kutu(KW,KH,9,TUG,X0,0,-5.6,{g:.12});y.kutu(KW+.3,.35,1.4,TUGK,X0,KH,-.6);for(let i=0;i<n*2;i++)y.kutu(1.2,.55,.4,TQ,X0-KW/2+1.07+i*2.15,KH+.35,-.3);
    for(let i=0;i<n;i++)for(let j=0;j<2;j++){const X=X0+(i-(n-1)/2)*kg,Y=j*4.55;y.ekle(sivriGovde(kg,4.55,2.7,2.15,3.55,1.05),TUG,X,Y,0);k.ekle(sivriYuz(kg,4.55,2.7,2.15,3.55),X,Y,.02,0,(a,b)=>[a/kg+.5,b/4.55]);y.ekle(kemerIci(2.7,2.15,3.55),KOYU,X,Y,-.98);y.kutu(1.2,2.1,.1,j?'#8c6a3e':'#6d4526',X,Y+.05,-.95);if(j)y.kutu(2.7,.65,.12,'#8c6a3e',X,Y,-.35)}
    if(o.minare)minareS(y,dm,q*(G/2+KW+1.7),-1,o.minare);else{y.sil(1.5,1.7,KH+2.2,TUG,q*(G/2+KW+1.3),0,-1,{k:18});y.sil(1.6,1.6,.4,TQ,q*(G/2+KW+1.3),KH+1,-1,{k:18});y.top(1.45,TQ,q*(G/2+KW+1.3),KH+2.2,-1,{k:18,k2:8,t1:Math.PI/2})}}
  for(const [a,b,r,dl] of o.kubbe||[])kubbeS(y,a,KH,b,r,dl);
  const g3=new T3.Group();g3.add(y.ag(3,MATT),p.ag(detay(new T3.MeshLambertMaterial({map:ciniP(o.gunes)}),{temiz:1})),k.ag(U3.ciniK||(U3.ciniK=detay(new T3.MeshLambertMaterial({map:ciniK()}),{temiz:1}))));if(o.minare)g3.add(dm.ag(U3.ciniM||(U3.ciniM=detay(new T3.MeshLambertMaterial({map:(()=>{const t=ciniM();t.wrapS=t.wrapT=T3.RepeatWrapping;return t})()}),{temiz:1})),3));g3.position.set(x,0,z);g3.rotation.y=ry;sc.add(g3);return g3}
/* halkalı gök küresi */
function gokKuresi(y,x,z){y.it(x,0,z);y.sil(.7,.8,.25,'#c9a26c',0,0,0,{k:8});for(let i=0;i<3;i++){const a=i*TAU/3;y.sil(.05,.07,1.15,P.woodD,Math.sin(a)*.32,.25,Math.cos(a)*.32,{r:[-Math.cos(a)*.3,0,Math.sin(a)*.3],k:7})}for(const r of [[0,0,0],[Math.PI/2,0,0],[1.1,.5,0],[.4,1.2,.3]])y.hal(.72,.035,'#c9922f',0,2,0,{r,k:30});y.top(.2,TQ,0,2,0);y.sil(.02,.02,1.7,'#c9922f',0,1.15,0,{r:[0,0,.4],k:6});y.cik()}

/* ================= KALABALIK KILIKLARI ================= */
const SEMHALK=[{top:'#2f7f9f',skin:'#e2b285',hair:'#22384f'},{top:'#b8434a',skin:'#f0c39c',hair:'#e0a33a',hs:'scarf'},{top:'#7a5fa8',skin:'#e6b88c',hair:'#22384f'},{top:'#d9973a',skin:'#edc39a',hair:'#2f7f6f',hs:'scarf'},{top:'#4f8a5a',skin:'#dcaa7c',hair:'#1f1a1a'},{top:'#3f5f9a',skin:'#f0c8a2',hair:'#c4594a',hs:'scarf'}];

/* ================= KÂĞIT ATÖLYESİ ================= */
const ATL=[['Soy',9.4,20.6],['Kaynat',16.4,12.6],['Döv',21,21.4],['Süz',10.6,13.2],['Kurut',15.4,26.6],['Parlat',21.6,14.8]]; // [ad, x, z] adımların sırasıyla
const atolyeKur=function(sc,y){const tz=(x,z,ry=0)=>{y.it(x,0,z,ry);for(const a of [-.75,.75])for(const b of [-.38,.38])y.kutu(.1,.76,.1,P.woodD,a,0,b);y.kutu(1.9,.12,1.05,P.woodL,0,.76,0);y.cik()};
  this.alet=ATL.map(([ad,x,z],i)=>{const g3=new T3.Group();g3.position.set(x,0,z);sc.add(g3);const l=yaziBalon(ad,'#22384f','#ffe6a8');l.position.set(x,[1.75,2.35,2.75,1.75,2.5,1.75][i],z);l.visible=false;sc.add(l);this.engel.push({x,z,r:i===1||i===2?1.15:1});return{g:g3,l,v:0,h:new T3.Group(),x,z}});
  const el3=(i,f,p=[0,0,0])=>{const v=new Yigin();f(v);const m=v.ag(1),h=this.alet[i].h;h.add(m);h.position.set(...p);h.y0=p[1];this.alet[i].g.add(h)};
  // soyma tezgâhı: dut dalları ve bıçak
  {const [,x,z]=ATL[0];tz(x,z);for(let i=0;i<4;i++)y.sil(.05,.06,1.5,'#8a5a33',x-.7+i*.02,.93+(i%2)*.09,z-.28+i*.14,{r:[0,0,-Math.PI/2],k:7});for(let i=0;i<5;i++)y.top(.1,'#6fa24f',x-1+i*.1,1.02,z-.3+i*.13,{k:6,k2:5,s:[1.6,.4,1]});y.sil(.3,.24,.5,'#c98d58',x+1.35,0,z+.2,{k:12});for(let i=0;i<5;i++)y.sil(.05,.05,1,'#8a5a33',x+1.25+i*.05,.3,z+.1+i*.05,{r:[.1*i-.2,0,.12*i-.2],k:6});el3(0,v=>{v.kutu(.36,.03,.07,'#cfd8dc',.1,0,0);v.kutu(.18,.05,.07,P.woodD,-.17,-.01,0)},[.45,1.12,.15])}
  // kazan
  {const [,x,z]=ATL[1];for(let i=0;i<7;i++){const a=i*TAU/7;y.top(.2,'#9a8b78',x+Math.sin(a)*.85,.12,z+Math.cos(a)*.85,{k:7,k2:5})}for(let i=0;i<5;i++)y.ekle(new T3.ConeGeometry(.14,.5,6),i%2?'#f2a93b':'#e8602c',x+Math.sin(i*1.3)*.35,.28,z+Math.cos(i*1.3)*.35);y.sil(.9,.62,.8,'#4b5a61',x,.45,z,{k:20});y.hal(.9,.07,'#33424a',x,1.25,z,{r:[Math.PI/2,0,0],k:24});y.sil(.82,.82,.04,'#cdb98a',x,1.17,z,{k:20});for(const k of [-1,1])y.hal(.14,.035,'#33424a',x+k*.98,1.05,z);el3(1,v=>{v.sil(.04,.04,1.5,P.woodL,0,0,0,{r:[.25,0,.3],k:7});v.kutu(.22,.3,.05,P.woodL,0,-.1,0,{r:[.25,0,.3]})},[0,1.05,0]);
    this.buhar=Array.from({length:5},()=>{const s=new T3.Sprite(new T3.SpriteMaterial({map:isikDoku(),color:'#ffffff',transparent:true,opacity:0,depthWrite:false}));s.position.set(x,1.4,z);sc.add(s);return s})}
  // su çarkı ve tokmak
  {const [,x,z]=ATL[2];y.sil(.62,.7,.55,'#8a5a33',x,0,z,{k:14,g:.2});y.sil(.5,.5,.03,'#efe2bd',x,.54,z,{k:14});for(const k of [-1,1])y.kutu(.16,2.1,.16,P.woodD,x+.95,0,z+k*.55);y.kutu(.18,.18,1.4,P.woodD,x+.95,2,z);el3(2,v=>{v.kutu(1.9,.14,.16,P.woodL,.1,.75,0);v.sil(.24,.2,.85,P.wood,-.75,0,0,{k:10});v.sil(.25,.25,.1,'#4b5a61',-.75,-.05,0,{k:10})},[.75,.72,0]);
    const c=new Yigin();c.hal(1.25,.08,P.wood,0,0,-.3,{k:26});c.hal(1.25,.08,P.wood,0,0,.3,{k:26});for(let i=0;i<10;i++){const a=i*TAU/10;c.kutu(.34,.05,.74,P.woodL,Math.cos(a)*1.25,Math.sin(a)*1.25-.02,0,{r:[0,0,a]});if(i<5)c.kutu(2.4,.07,.07,P.woodD,0,-.035,0,{r:[0,0,i*TAU/10]})}c.sil(.13,.13,1,P.woodD,0,-.5,0,{r:[Math.PI/2,0,0],k:10});c.p.length&&(this.cark=c.ag(3));this.cark.position.set(x+2.6,1.15,z);sc.add(this.cark);for(const k of [-.62,.62])y.kutu(.16,1.3,.2,P.woodD,x+2.6,0,z+k);
    const su=new T3.Mesh(new T3.PlaneGeometry(1.5,16),new T3.MeshLambertMaterial({color:'#5fc0cf'}));su.rotation.x=-Math.PI/2;su.position.set(x+2.6,.05,z);sc.add(su);for(const k of [-.85,.85])y.kutu(.22,.2,16,'#c9a26c',x+2.6+k,0,z);this.engel.push({k:[x+1.7,x+3.5,z-8,z+8]})}
  // elek teknesi
  {const [,x,z]=ATL[3];y.kutu(1.9,.7,1.25,P.wood,x,0,z,{g:.25});y.kutu(1.66,.04,1.02,'#7fcbd6',x,.68,z);for(const k of [-1,1])y.kutu(.12,.16,1.3,P.woodL,x+k*.92,.64,z);el3(3,v=>{for(const k of [-1,1]){v.kutu(1.2,.09,.08,P.woodL,0,0,k*.36);v.kutu(.08,.09,.8,P.woodL,k*.58,0,0)}v.kutu(1.12,.03,.68,'#f3e9cc',0,.02,0)},[0,.95,0])}
  // kurutma ipi
  {const [,x,z]=ATL[4];for(const k of [-1.5,1.5])y.sil(.06,.08,2,P.woodD,x+k,0,z,{k:8});y.kutu(3.05,.04,.04,'#8a5a33',x,1.92,z);el3(4,v=>{for(let i=0;i<4;i++)v.kutu(.52,.78,.025,i%2?'#fbf1dc':'#efe2bd',-1.02+i*.68,0,0,{r:[.06*(i%2?1:-1),0,0]})},[0,1.12,0])}
  // parlatma taşı
  {const [,x,z]=ATL[5];tz(x,z);for(let i=0;i<5;i++)y.kutu(.62,.025,.8,i%2?'#fbf1dc':'#fffaf0',x-.55,.88+i*.026,z,{r:[0,.03*i,0]});y.kutu(.72,.03,.84,'#fffaf0',x+.35,.89,z);el3(5,v=>v.top(.17,'#7f8f98',0,0,0,{s:[1.25,.75,1]}),[.35,1.04,0])}
  y.kutu(.1,2.5,.1,P.woodD,8,0,10);{const l=yaziLevha('Kâğıt Atölyesi',2.7,.62,P.woodL,'#3a2414',88);l.position.set(8,2.35,10.07);sc.add(l)}this.engel.push({x:8,z:10,r:.25});
  // elde taşınan: her adımın sonunda biraz değişir
  this.elde=[v=>{for(let i=0;i<3;i++)v.sil(.035,.04,.9,'#8a5a33',.45,-.03+i*.06,-.06+i*.06,{r:[0,0,Math.PI/2],k:7});v.top(.09,'#6fa24f',.48,.03,0,{k:6,k2:5,s:[1.3,.5,1]})},v=>{for(let i=0;i<5;i++)v.kutu(.6,.025,.06,i%2?'#d9c08a':'#c9a26c',0,i*.03,-.12+i*.06,{r:[0,i*.2-.4,0]})},v=>{v.sil(.24,.18,.18,P.wood,0,-.06,0,{k:14});v.top(.2,'#cdb98a',0,.1,0,{s:[1,.5,1]})},v=>{v.sil(.24,.18,.18,P.wood,0,-.06,0,{k:14});v.top(.21,'#f3e9cc',0,.12,0,{s:[1,.7,1]})},v=>{v.kutu(.66,.05,.5,P.woodL,0,-.02,0);v.kutu(.56,.03,.4,'#e6dcc0',0,.02,0)},v=>v.kutu(.56,.02,.42,'#efe2bd',0,.03,0,{r:[.25,0,0]}),v=>{v.kutu(.58,.02,.44,'#fffdf4',0,.03,0,{r:[.25,0,0]});for(let i=0;i<3;i++)v.kutu(.36,.024,.03,'#c9922f',0,.06-i*.03,-.08+i*.1,{r:[.25,0,0]})}].map(f=>{const v=new Yigin();f(v);const m=v.ag(1);m.position.set(0,.93,.44);m.visible=false;this.yav.gov.add(m);return m})};

/* ================= SEMERKANT ================= */
const semSira=()=>SEMSIRA.every(k=>S.q[k])&&!dunyaBitti()?null:enAz(SEMSIRA);
U3.yer.semerkant={sinir:[-28,-31,57,63],alan:[[-24.6,24.6,-27.4,29.4]],sira:semSira,yolda:'Tokyo’ya uçmak için durağa git',sis:'#f7e2c0',hava:{...GUNDUZ,gok:['#fde5bd','#9fd6ec','#3591d6'],bulutR:'#b3b2b8'},
kur(sc){const y=new Yigin(),u=new Yigin();
  this.zemin(-190,190,-190,190,detay(new T3.MeshLambertMaterial({color:'#a8ab72'})),-.08);
  this.zemin(-60,60,-34,34,detay(new T3.MeshLambertMaterial({map:doku(1536,870,(c,W2,H2)=>{const m=W2/120;c.fillStyle='#e3cfa6';c.fillRect(0,0,W2,H2);const R=seeded(12);for(let j=0;j<34;j++)for(let i=0;i<60;i++){c.fillStyle=`rgba(${R()>.5?'255,250,232':'135,100,55'},${.03+R()*.09})`;c.fillRect(i*2*m,j*2*m,2*m-1,2*m-1)}
    // meydanın taş halısı
    const X=W2/2,Y=H2/2-1*m;c.strokeStyle='#b98a52';c.lineWidth=.35*m;c.strokeRect(X-20*m,Y-21*m,40*m,42*m);c.strokeStyle='#5fa9a8';c.lineWidth=.2*m;c.strokeRect(X-19.2*m,Y-20.2*m,38.4*m,40.4*m);star(c,X,Y,9.5*m,8,.72,Math.PI/8,'rgba(185,138,82,.55)');star(c,X,Y,8.6*m,8,.72,Math.PI/8,'#ecdcb8');star(c,X,Y,6*m,8,.66,0,'rgba(63,140,150,.6)');star(c,X,Y,5.2*m,8,.66,0,'#ecdcb8');star(c,X,Y,2.6*m,8,.6,0,'rgba(185,138,82,.7)');for(let i=0;i<12;i++)for(const q of [-17,17])star(c,X+(i-5.5)*3.2*m,Y+q*m,1*m,8,.64,0,i%2?'rgba(63,140,150,.5)':'rgba(185,138,82,.5)')})}),{temiz:1,parlak:.35}),0);
  // üç medrese
  medrese(sc,-27,-3.5,Math.PI/2,{minare:16.5});medrese(sc,27,-3.5,-Math.PI/2,{minare:16.5,gunes:1,kubbe:[[-13.8,-6,3.1,.11],[13.8,-6,3.1,.11]]});medrese(sc,0,-30.5,0,{h:15.5,kubbe:[[-13.6,-6.2,4.5,.03]]});
  this.duvar.push([-60,-26.4,-24.6,17.6,9.8],[-60,-25,-11.4,4.4,17.5],[26.4,60,-24.6,17.6,9.8],[25,60,-11.4,4.4,17.5],[-22,22,-70,-29.6,9.8],[-7.9,7.9,-70,-28.4,16]);
  for(const s of [-1,1]){this.engel.push({k:[s<0?-60:25.2,s<0?-25.2:60,-11.2,4.2]},{x:s*27.6,z:18.8,r:2.4},{x:s*27.6,z:-25.8,r:2.4})}this.engel.push({k:[-7.7,7.7,-60,-28.8]});
  // meydanın kıyısı: ağaçlar, banklar, saksılar
  for(const [x,z,s] of [[-22.6,10,1.15],[-22.4,22,1.25],[2.6,28.8,1.1],[-6,28.6,1.2],[23.2,-15.4,1.1],[-22.6,-17,1.1]]){const q=new Yigin();agacDolgun(q,s);const m=q.ag(3,detay(new T3.MeshLambertMaterial({vertexColors:true}),{sallan:1}));m.position.set(x,0,z);sc.add(m);this.agac.push({m,x,z,s});this.engel.push({x,z,r:.6});y.sil(1.05*s,1.15*s,.22,'#c9a26c',x,0,z,{k:8})}
  for(const [x,z,r] of [[-22.9,16,Math.PI/2],[-22.9,-14,Math.PI/2],[22.9,-19,-Math.PI/2],[-10,-26,0],[10,-26,0]]){bank(y,x,z,r);this.engel.push(Math.abs(r)>1?{k:[x-.4,x+.4,z-1,z+1]}:{k:[x-1,x+1,z-.4,z+.4]})}
  for(const [x,z] of [[-22.8,12.6],[-22.8,-10.4],[22.8,-12],[-13,-26],[13,-26]]){saksi(y,x,z);this.engel.push({x,z,r:.5})}for(const [x,z] of [[-18,9],[4,9],[-18,-18],[18,-18],[4,24]]){fener(y,x,z);this.engel.push({x,z,r:.35})}
  // meydanı anlatan büyük tabela ve medreselerin adları
  {const X=-4.4,Z=15,l=new T3.Mesh(new T3.PlaneGeometry(4.4,2.75),new T3.MeshLambertMaterial({map:doku(1056,660,(c,w,h)=>{c.fillStyle='#1f5f73';c.fillRect(0,0,w,h);c.strokeStyle='#f2c869';c.lineWidth=12;c.strokeRect(16,16,w-32,h-32);c.textAlign='center';c.textBaseline='middle';c.fillStyle='#ffe6a8';c.font='bold 78px '+FONT;c.fillText('REGİSTAN MEYDANI',w/2,92);c.fillStyle='#fff';c.font='bold 44px '+FONT;c.fillText('“Kumluk yer” demek. Eski şehrin',w/2,176);c.fillText('pazar ve buluşma meydanı.',w/2,232);
      const kem=(x,y,ad,yil)=>{rr(c,x-120,y-62,240,112,8,'#dcb277');rr(c,x-58,y-92,116,142,6,'#2f9aa8');c.fillStyle='#123d4a';c.beginPath();c.moveTo(x-34,y+50);c.lineTo(x-34,y-20);c.quadraticCurveTo(x-30,y-58,x,y-70);c.quadraticCurveTo(x+30,y-58,x+34,y-20);c.lineTo(x+34,y+50);c.closePath();c.fill();c.fillStyle='#fff';c.font='bold 36px '+FONT;c.fillText(ad,x,y+84);c.fillStyle='#ffe6a8';c.font='bold 32px '+FONT;c.fillText(yil,x,y+124)};kem(205,440,'Uluğ Bey','1420');kem(528,440,'Tilla-Kari','1660');kem(851,440,'Şîrdâr','1636');c.fillStyle='#fff';c.font='bold 34px '+FONT;c.fillText('Üç medrese: eski zamanın okulları',w/2,612)})}));l.position.set(X,2.35,Z+.08);sc.add(l);y.kutu(4.7,3,.12,'#7a5230',X,.85,Z);for(const k of [-2,2])y.kutu(.2,3.9,.2,'#5f3f24',X+k,0,Z-.05);y.kutu(5.1,.18,.5,'#5f3f24',X,3.9,Z);this.engel.push({k:[X-2.4,X+2.4,Z-.4,Z+.4]});
   for(const [t,x,z,r] of [['Uluğ Bey Medresesi',-21.4,6.4,Math.PI/2],['Şîrdâr Medresesi',21.4,6.4,-Math.PI/2],['Tilla-Kari Medresesi',-6.6,-25.4,0]]){const v=yaziLevha(t,3.4,.7,'#1f5f73','#ffe6a8',92),n=[Math.sin(r)*.08,Math.cos(r)*.08];v.position.set(x+n[0],1.95,z+n[1]);v.rotation.y=r;sc.add(v);y.it(x,0,z,r);y.kutu(3.6,.9,.1,'#7a5230',0,1.5,0);for(const k of [-1.5,1.5])y.kutu(.12,2.4,.12,'#5f3f24',k,0,-.02);y.cik();this.engel.push(r?{k:[x-.4,x+.4,z-1.8,z+1.8]}:{k:[x-1.8,x+1.8,z-.4,z+.4]})}}
  otobus3(sc,-14,27.6,Math.PI,'HAVAALANI');this.kutuE(-18,-10,26.2,29,4);
  gokKuresi(y,-13.6,1.2);this.engel.push({x:-13.6,z:1.2,r:1});
  // Nigâr'ın halısı
  y.kutu(4.6,.04,3,'#a8343c',-11.6,0,4.2);y.kutu(4.2,.05,2.6,'#e0a33a',-11.6,0,4.2);y.kutu(3.9,.06,2.3,'#7a2f3f',-11.6,0,4.2);for(let i=0;i<3;i++)y.ekle(new T3.CylinderGeometry(.55,.55,.02,8),i%2?'#e0a33a':'#1f93b0',-12.9+i*1.3,.07,4.2);
  atolyeKur.call(this,sc,y);
  /* meydanın güneyinde gül bahçesi */otlar(y,170,9,Q=>[-46+Q()*92,34.6+Q()*8]);{const Q=seeded(14);for(let i=0;i<46;i++){const x=-44+Q()*88,z=35.4+Q()*6,r=.5+Q()*.45;y.top(r,i%2?'#5f8f3a':'#4f7f34',x,r*.4,z,{k:8,k2:6,s:[1.2,.85,1.1]});for(let k=0;k<7;k++){const a=Q()*TAU,b=.3+Q()*.9;y.top(.1,['#d8392f','#e27ab2','#f6f2e4','#f0a93a'][i%4],x+Math.sin(a)*Math.sin(b)*r*1.2,r*.4+Math.cos(b)*r*.88,z+Math.cos(a)*Math.sin(b)*r*1.1,{k:6,k2:4})}}}
  sc.add(y.ag(3,MATT),dipGolge(this.engel,()=>0));this.guvR=guvercinler(sc,16,[-11,11,-19,-4],14,[0,-12,20,22]);
  // şehir, uzakta bir turkuaz kubbe ve dağlar
  /* güneyde karlı Zerefşan Dağları, önünde kuru tepeler; kuzey alçak */{const R=seeded(31),D=['#e6d2a8','#d9bf92','#efe0bf','#cfb286'],TP=dagHalka({r0:112,r1:182,h:a=>7+15*Math.max(0,Math.sin(a+.2)),renk:['#b9b27c','#a59f6c','#8f9560'],to:41,yumusak:1});sc.add(TP,dagHalka({r0:160,r1:240,n:170,h:a=>9+56*Math.pow(Math.max(0,Math.sin(a+.25)*.62+.38),1.6),renk:['#a39f93','#8790a0','#77839a'],to:42,kar:20}));
    for(let i=0;i<92;i++){const a=R()*TAU,r=60+R()*52,x=Math.cos(a)*r,z=Math.sin(a)*r;if(Math.abs(x)<50&&z<44&&z>-52)continue;yamacEv(u,x,z,TP.kot(x,z),5.5+R()*4,3.6+R()*4,D[i%4],i,R());if(i%3===0)agac(u,x+6,z+5,1.4+R()*.8,0,'#6f9a3f')}
    /* kavaklar */for(let i=0;i<54;i++){const a=i<26?.25+R()*2.6:R()*TAU,r=i<26?48+R()*14:70+R()*40,x=Math.cos(a)*r,z=Math.sin(a)*r,q=1+R()*.6;if(Math.abs(x)<50&&z<44)continue;u.sil(.12*q,.2*q,1.6*q,'#8a7a62',x,0,z,{k:6});u.sil(.72*q,.5*q,3.4*q,'#6f9a3f',x,1.2*q,z,{k:8,g:.25});u.sil(.05,.72*q,4*q,'#7fa845',x,4.6*q,z,{k:8,g:.2})}
    u.kutu(14,13,14,TUG,52,0,-86,{g:.12});kubbeS(u,52,13,-86,6.4,.05);for(const [x,z] of [[-64,-70],[74,-30],[-82,10]]){u.kutu(6.4,6,6.4,TUG,x,0,z,{g:.12});kubbeS(u,x,6,z,3,.1)}sc.add(u.ag(0,MATT))}
  gokyuzuKur.call(this,sc);
  this.koy('nigar',-11.6,4.4,.7);this.koy('timur',6.6,16.2,-.6);this.engel.push({x:-11.6,z:4.4,r:.55},{x:6.6,z:16.2,r:.55});
  const R=seeded(5);this.semli=Array.from({length:14},(_,i)=>({x:-20+R()*40,z:i%2?-22+R()*5:-13+R()*5,d:i%3?1:-1,v:.8+R()*.5,k:0}));this.yer.semerkant.kal=new Kalabalik(sc,14,SEMHALK)},
oynat(dt,t){const K=this.yer.semerkant.kal,y=this.yav,M=this.mod;this.semli.forEach((h,i)=>{h.x+=h.d*h.v*dt;if(h.x>21)h.d=-1;if(h.x<-21)h.d=1;const yak=Math.hypot(h.x-y.x,h.z-y.z)<1.3?.9:0;h.k=lerp(h.k,yak,1-Math.pow(.1,dt));K.koy(i,h.x,h.z-h.k,h.d>0?Math.PI/2:-Math.PI/2)});K.bitir();
  this.guvR(dt,t,y.x,y.z,!this.gece3.visible);this.cark.rotation.z=-t*.7;this.buhar.forEach((s,i)=>{const k=(t*.33+i/5)%1;s.position.y=1.35+k*1.9;s.position.x=ATL[1][1]+Math.sin(t+i*2)*.2*k;s.scale.setScalar(.5+k*1.1);s.material.opacity=.42*(1-k)*Math.min(1,k*6)});
  const ka=M&&M.kagit;this.alet.forEach((a,i)=>{a.v=Math.max(0,a.v-dt*3.4);const q=Math.sin(a.v*Math.PI);if(i===2){a.h.rotation.z=-.32+q*.62}else if(i===1){a.h.rotation.y=a.v*TAU;a.h.position.x=Math.sin(a.v*TAU)*.25}else if(i===4)a.h.rotation.x=Math.sin(t*1.6)*.07+q*.5;else if(i===5)a.h.position.x=.35+Math.sin(a.v*TAU)*.25;else if(i===3)a.h.position.y=a.h.y0-q*.28;else a.h.position.x=.45-q*.7;a.l.visible=!!ka;if(ka)a.l.boy(.95)});
  this.elde.forEach((m,i)=>m.visible=!!(ka&&M.el()===i))},
hedef(){const K=this.kisi;if(Q&&!SEMSIRA.includes(Q.id))return{x:DURAKS[0],z:DURAKS[1],hale:1};const id=Q?Q.id:semSira();if(!id)return{x:DURAKS[0],z:DURAKS[1],hale:1};const k=K[VEREN[id]];return{x:k.x,z:k.z,k,un:1}}};
if(U3.q.get('eski')!=='1')VAR.semerkant='Semerkant’a geldik! Burası <b>Registan Meydanı</b>, yani eski şehrin kalbi. Üç yanında üç büyük <b>okul</b> var.';
const regOku=()=>talk('pusula','<b>Registan</b>, “kumluk yer” demek. Burası eskiden kalabalık bir <b>pazar meydanıydı</b>.','Çevresindeki üç büyük yapı <b>medrese</b>, yani eski zamanın okulları. Yanlarına git, adlarını oku!');
SCN.semerkant=()=>{U3.sec('semerkant');const E=[U3.kisiEnt('nigar',()=>Yildiz.talk()),U3.kisiEnt('timur',()=>Kagit.talk())];
  E.push({x:-4.4,z:16.6,r:1.9,label:'Tabelayı oku',act:regOku});
  E.push({x:-13.6,z:1.2,r:1.9,label:'Gökyüzüne bak',act:()=>Yildiz.talk()},
   {x:0,z:-26.6,r:2.6,label:'Medreseye bak',act:()=>say('pusula','Medrese, eskiden <b>okul</b> demekti. Bunun adı <b>Tilla-Kari</b>: altın işlemeli!')},{x:-24,z:-3.5,r:2.4,label:'Medreseye bak',act:()=>say('pusula','Uluğ Bey Medresesi! Burada öğrenciler <b>matematik</b> ve <b>yıldızları</b> da öğrenirdi.')},{x:24,z:-3.5,r:2.4,label:'Medreseye bak',act:()=>say('pusula','Şîrdâr Medresesi! Kapısının üstündeki <b>güneşleri</b> gördün mü?')},
   {x:DURAKS[0],z:DURAKS[1],r:2.4,label:'Yolculuğa çık',oto:1,act:otobusSor(['Uçakla Tokyo’ya',()=>ucakla('tokyo','semerkant')],['Uçakla İstanbul’a',()=>ucakla('istanbul','semerkant')])});
  return U3.sahne({city:1,yon:0,start:[0,20],at:{gemi:[0,20]},ents:E})};

/* ================= GÖKYÜZÜ ================= */
const YE=39.65*Math.PI/180,YSAAT=278; // enlem ve yaz gecesi yıldız saati (derece)
const yilYon=(ra,d)=>{const h=(YSAAT-ra)*Math.PI/180,e=d*Math.PI/180;return new T3.Vector3(-Math.cos(e)*Math.sin(h),Math.sin(YE)*Math.sin(e)+Math.cos(YE)*Math.cos(e)*Math.cos(h),-(Math.cos(YE)*Math.sin(e)-Math.sin(YE)*Math.cos(e)*Math.cos(h)))};
const YIL3=[[[206.9,49.3],[200.9,54.9],[193.5,56],[183.9,57],[178.5,53.7],[165.5,56.4],[165.9,61.8]],[[38,89.3]],[[2.3,59.1],[10.1,56.5],[14.2,60.7],[21.5,60.2],[28.6,63.7]]].map(L=>L.map(q=>yilYon(...q)));
const GR=330; // yıldızların uzaklığı
const gokyuzuKur=function(sc){const G=this.gece3=new T3.Group();G.visible=false;sc.add(G);const R=seeded(17),bas=(n,r0,op)=>{const p=[],c=[];for(let i=0;i<n;i++){const h=R()*.98+.02,a=R()*TAU,q=Math.sqrt(1-h*h);p.push(Math.sin(a)*q*GR*1.05,h*GR*1.05,Math.cos(a)*q*GR*1.05);const k=.45+R()*.55;_c.set(['#ffffff','#cfe0ff','#ffe9c8'][i%3]);c.push(_c.r*k,_c.g*k,_c.b*k)}const g3=new T3.BufferGeometry();g3.setAttribute('position',new T3.Float32BufferAttribute(p,3));g3.setAttribute('color',new T3.Float32BufferAttribute(c,3));const m=new T3.Points(g3,new T3.PointsMaterial({size:r0,sizeAttenuation:false,vertexColors:true,transparent:true,opacity:0,depthWrite:false,fog:false,map:isikDoku(),blending:T3.AdditiveBlending}));m.op=op;G.add(m);return m};
  G.serp=[bas(900,5,.75),bas(120,10,.9)];
  const sp=(renk,o={})=>{const s=new T3.Sprite(new T3.SpriteMaterial({map:isikDoku(),color:renk,transparent:true,depthWrite:false,fog:false,blending:T3.AdditiveBlending,...o}));G.add(s);return s};
  G.y=YIL3.map(L=>L.map(d=>{const s=sp('#dfe9ff');s.position.copy(d).multiplyScalar(GR);return s}));G.nok=Array.from({length:9},()=>sp('#ffd873'));
  const yuvar=doku(128,128,c=>{c.strokeStyle='#fff';c.lineWidth=9;c.beginPath();c.arc(64,64,48,0,TAU);c.stroke();el(c,64,64,7,7,'#fff')});G.nis=new T3.Sprite(new T3.SpriteMaterial({map:yuvar,transparent:true,depthTest:false,depthWrite:false,fog:false}));G.nis.scale.setScalar(21);G.nis.renderOrder=6;G.add(G.nis);
  G.cg=new T3.CylinderGeometry(1,1,1,6,1,true);G.cz=[];G.ad=[['Büyük Ayı',0],['Kutup Yıldızı',1],['Kraliçe',2]].map(([a,i])=>{const l=yaziBalon(a,'#22384f','#bfe0ff'),v=new T3.Vector3();YIL3[i].forEach(d=>v.add(d));v.normalize();v.y-=i===1?.07:.17;l.position.copy(v.normalize()).multiplyScalar(GR);l.visible=false;G.add(l);return l})};
/* iki yıldız arasına ışıktan çizgi */
U3.yilCizgi=function(a,b,renk='#8fd0ff',r=.75){const m=new T3.Mesh(this.gece3.cg,new T3.MeshBasicMaterial({color:renk,transparent:true,opacity:.85,depthWrite:false,fog:false,blending:T3.AdditiveBlending})),A=a.clone().multiplyScalar(GR),B2=b.clone().multiplyScalar(GR),d=B2.clone().sub(A),L=d.length();m.position.copy(A).addScaledVector(d,.5);m.quaternion.setFromUnitVectors(new T3.Vector3(0,1,0),d.normalize());m.scale.set(r,L*.94,r);this.gece3.add(m);this.gece3.cz.push(m);return m};
/* k: 0 gündüz, 1 gece */
U3.geceOl=function(k){const o=this.yer.semerkant.hava;this.gok.material.color.set('#ffffff').lerp(_c2.set('#1b2866'),k);this.yarim.color.set(o.yarim[0]).lerp(_c2.set('#6f86d8'),k);this.yarim.groundColor.set(o.yarim[1]).lerp(_c2.set('#3d3a66'),k);this.yarim.intensity=lerp(1.55,.95,k);this.gunes.color.set(o.gunes[0]).lerp(_c2.set('#a9bdff'),k);this.gunes.intensity=lerp(2.5,.75,k);this.sc.fog.color.set(this.yer.semerkant.sis).lerp(_c2.set('#1d2756'),k);this.bulut.visible=k<.35;uIsik.value=1-k;const G=this.gece3;G.visible=k>.02;G.serp.forEach(m=>m.material.opacity=m.op*k)};

{const eski={Y:Yildiz.oyna,K:Kagit.talk},uc=()=>U3.hazir&&Game.sc&&Game.sc.uc;
/* ---- Yıldızlar: başını gökyüzüne kaldır, yıldızları birleştir ---- */
Yildiz.oyna=function(){if(!uc())return eski.Y.call(this);const y=U3.yav,G=U3.gece3,g0=[y.x,y.z,y.a,U3.yaw],B=[['Büyük Ayı','Yedi yıldızı sırayla birleştir. Cezveye benziyor!','Büyük Ayı tamam!'],['Kutup Yıldızı','Cezvenin ucundaki iki yıldız onu gösterir.','Kutup Yıldızı hep <b>kuzeyi</b> gösterir!'],['Kraliçe','Son beş yıldız: “W” harfi gibi.','Kraliçe takımyıldızı da tamam!']];
  const az=v=>Math.atan2(v.x,-v.z),al=v=>Math.asin(clamp(v.y/v.length(),-1,1)),yv=(a,h)=>new T3.Vector3(Math.sin(a)*Math.cos(h),Math.sin(h),-Math.cos(a)*Math.cos(h)),hed=()=>YIL3[b]&&YIL3[b][k];
  let b=0,k=0,bek=0,son=0,gece=0,a=az(YIL3[0][0])+.2,h=al(YIL3[0][0])-.16,ka=a,kh=h,ok=null;const goster=(i,q)=>bas3(`<b>${B[i][0]}</b><br>${q}`);
  return U3.bolum({ipucu:`<span>${g('MOVE')} Yıldıza git</span><span>${g('A')} Birleştir</span>`,durum:()=>({b,k,a,h,ha:hed()&&az(hed()),hh:hed()&&al(hed()),bek}),
    init(){y.x=0;y.z=15;U3.pus.x=1.2;U3.pus.z=15;U3.kp=null;Game.fade=1;goster(0,B[0][1])},hedef:()=>null,
    A(){if(son||bek>0||gece<.5)return;const t=hed();if(Input.dev==='mouse'){const d=U3.isin(Input.mouse).direction;a=az(d);h=al(d)}
      if(yv(a,h).angleTo(t)<.085){Snd.tone(NOTA[(k+b*2)%10],0,.4,.06,'triangle');a=az(t);h=al(t);if(k)U3.yilCizgi(YIL3[b][k-1],t);k++;if(k===YIL3[b].length){Snd.good();goster(b,B[b][2]);G.ad[b].visible=true;if(ok){G.remove(ok);ok=null}b++;k=0;if(b===3)son=.01;else{bek=2.2}}}
      else{Snd.hint();goster(b,'Parlayan yıldıza biraz daha yaklaş.')}},
    tikla(){this.A()},
    tik(dt,t){gece=Math.min(1,gece+dt*.8);U3.geceOl(gece);if(bek>0){bek-=dt;if(bek<=0){goster(b,B[b][1]);if(b===1)ok=U3.yilCizgi(YIL3[0][6],YIL3[1][0],'#ffd873',.4)}}
      const T=hed(),fare=Input.dev==='mouse';if(fare){const d=U3.isin(Input.mouse).direction;a=az(d);h=al(d);if(T){const s=1-Math.pow(.5,dt);ka+=aci(ka,az(T))*s;kh+=(al(T)-.1-kh)*s}}
      else{a+=Input.x*dt*.85/Math.max(.5,Math.cos(h));h=clamp(h-Input.y*dt*.62,.1,1.15);if(T&&!Input.x&&!Input.y&&yv(a,h).angleTo(T)<.13){const s=1-Math.pow(.002,dt);a+=aci(a,az(T))*s;h+=(al(T)-h)*s}ka+=aci(ka,a)*(1-Math.pow(.02,dt));kh+=(h-.1-kh)*(1-Math.pow(.02,dt))}
      y.a=Math.PI-ka;
      // yıldızların parlaması, nişan ve yol gösteren ışıklar
      G.y.forEach((L,i)=>L.forEach((s,j)=>{const yn=i<b||i===b&&j<k,he=i===b&&j===k&&!son&&bek<=0,q=he?30+Math.sin(t*5)*7:yn?22:i===b?13:10;s.scale.setScalar(q);s.material.color.set(he?'#ffae1f':yn?'#ffe9a8':'#c9d6ee');s.material.opacity=gece*(he||yn?1:.8)}));
      const N=yv(a,h);G.nis.visible=!fare&&!son&&gece>.5;G.nis.position.copy(N).multiplyScalar(GR*.9);const ac=T&&bek<=0&&!son?N.angleTo(T):0;G.nok.forEach((s,i)=>{s.visible=!fare&&ac>.16&&gece>.6;if(s.visible){const f=((i+t*1.6%1)/9);s.position.copy(N).lerp(T,.06+f*.88).normalize().multiplyScalar(GR*.92);s.scale.setScalar(7)}});G.ad.forEach(l=>l.visible&&l.boy(.8));
      if(son){son+=dt;if(son>3.2){son=-1e9;this.bit(true)}}},
    kam(){const u=6.2,yk=.95+Math.max(0,.3-kh)*3;return[y.x-Math.sin(ka)*u,yk,y.z+Math.cos(ka)*u,y.x+Math.sin(ka)*(20-u),yk+Math.tan(Math.max(.12,kh))*20,y.z-Math.cos(ka)*(20-u)]},
    kapat(){U3.geceOl(0);U3.hava(U3.yer.semerkant.hava);G.visible=false;G.cz.forEach(m=>{G.remove(m);m.material.dispose()});G.cz.length=0;G.ad.forEach(l=>l.visible=false);[y.x,y.z,y.a,U3.yaw]=g0;U3.pus.x=y.x+1;U3.pus.z=y.z+.5;U3.kp=null;U3.son=null;U3.izT=0;Game.fade=1}})};

/* ---- Kâğıt atölyesi: altı tezgâhı doğru sırayla dolaş ---- */
const IPC=['Dut dalları geldi. <b>Önce</b> ne yaparız?','Kabuk çok sert. Nasıl <b>yumuşar?</b>','Yumuşadı. Nasıl <b>hamur</b> olur?','Hamur sulu. Suyu nasıl <b>ayrılır?</b>','Kâğıt ıslak. Nasıl <b>kurur?</b>','Kurudu ama pürüzlü. Nasıl <b>parlar?</b>'],YAP=['Dut dalının kabuğunu soyduk.','Fokur fokur, yumuşadı.','Tokmakla döve döve hamur oldu.','Suyu süzüldü, ince bir tabaka kaldı.','Güneşte kurudu.','Pürüzsüz ve parlak!'],KEZ=[3,3,6,3,2,4];
const atolye=()=>{const y=U3.yav;let i=0,n=0,yan=0,bek=0,tm=0,son=0,sn=-9;const goster=q=>bas3(`${kac(i,6)}<br>${q||IPC[i]}`),en=()=>ATL.map((p,j)=>({j,d:Math.hypot(p[1]-y.x,p[2]-y.z)})).sort((a,b)=>a.d-b.d)[0];
  return U3.bolum({kagit:1,yuru:1,alan:[7,23.6,9.5,29.2],D:8.4,Y:4.3,tasi:()=>1,el:()=>son?6:i,hiz:()=>6,ipucu:`<span>${g('MOVE')} Yürü</span><span>${g('A')} Tezgâhta çalış</span>`,durum:()=>({i,n,son}),
    init(){goster()},hedef:()=>!son&&bek<=0&&(yan||tm>14)?{x:ATL[i][1],z:ATL[i][2],hale:1}:null,
    tikla(p){let iyi=null,d0=130;ATL.forEach((q,j)=>{const v=new T3.Vector3(q[1],1.2,q[2]).project(U3.cam),d=Math.hypot((v.x+1)*960-p.x,(1-v.y)*540-p.y);if(v.z<1&&d<d0){d0=d;iyi=j}});if(iyi===null)return U3.yere(p);if(en().j===iyi&&en().d<2.5)this.A();else U3.git(ATL[iyi][1],ATL[iyi][2],null)},
    A(){if(son||bek>0||Game.t-sn<.22)return;const e=en();if(e.d>2.5){goster(IPC[i]+'<br>Bir tezgâha yaklaş.');return}sn=Game.t;y.a=Math.atan2(ATL[e.j][1]-y.x,ATL[e.j][2]-y.z);
      if(e.j!==i){Snd.hint();yan++;if(Q)Q.miss++;goster(`<b>${ATL[e.j][0]}</b> sırası daha değil. ${IPC[i]}`);return}
      U3.alet[i].v=1;n++;Snd.tone([420,300,150,520,640,760][i],0,.12,.09,i===2?'square':'triangle');if(n<KEZ[i]){bas3(`<b>${ATL[i][0]}!</b><br>${kac(n,KEZ[i])}`);return}
      Snd.good();bas3(`${kac(i+1,6)}<br>${YAP[i]}`);i++;n=0;yan=0;tm=0;if(i===6){son=.01;i=5}else bek=1.5},
    tik(dt){tm+=dt;if(bek>0){bek-=dt;if(bek<=0)goster()}if(son){son+=dt;if(son>2.4){son=-1e9;this.bit(true)}}},
    kapat(){U3.elde.forEach(m=>m.visible=false);U3.alet.forEach(a=>a.l.visible=false)}})};
U3.kagitOyna=atolye;
Kagit.talk=async function(){if(!uc())return eski.K.call(this);const id='sem-kagit';if(!S.q[id])await talk('timur','Semerkant kâğıdı ipek gibidir! <b>Dut kabuğundan</b> yapılır. Bana yardım eder misin?');else await say('timur','Bir kâğıt daha yapalım mı?');if(!await begin(id,'timur','Kâğıdı sırayla yap'))return;if(await atolye())await finish(id);else await sonra('timur')};
}
