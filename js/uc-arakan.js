'use strict';
/* Arakan (Myanmar): nehir kıyısında bir köy; nehrin karşısında (x<-44) Bangladeş'teki kamp.
   Rahim hayalîdir, anlatılan gerçektir. Film sakindir: şiddet gösterilmez. Kampta olmak = Yavuz'un x'i -44'ten küçük. */
const ARASIRA=['ara-cati','ara-pirinc','ara-kamp'],DURAKAR=[18.4,2.5];
Object.assign(VEREN,{'ara-cati':'a_nine','ara-pirinc':'a_salim','ara-kamp':'a_rahim'});
CITYQ.arakan=ARASIRA;CITYN.arakan='ARAKAN';
if(U3.q.get('eski')!=='1')PORTS.arakan={n:'Arakan',u:'Myanmar',p:[92.4,20.8],ok:1,hava:1,y:'Yemyeşil pirinç tarlaları ve geniş bir nehir. Uçakla gideriz.'};
VAR.arakan='Burası Myanmar’daki <b>Arakan</b>. Köyü bize <b>Rahim</b> gezdirecek. Burası onun <b>hatırası</b>.';
Object.assign(QUESTS,{
 'ara-cati':{t:'Palmiye çatı',i:'🌴',learn:['b:cati'],fact:'Arakan köylerinde çatılar palmiye yaprağından örülür. Üstteki yaprak alttakini örter, yağmur içeri girmez.'},
 'ara-pirinc':{t:'Pirinç tarlası',i:'🌾',learn:['b:pirinc'],fact:'Pirinç fidanı suyun içine, sıra sıra dikilir. Sıra sayısı ile sıradaki fidanı çarpınca hepsini buluruz.'},
 'ara-kamp':{t:'Rahim’in mahallesi',i:'🤲',iy:()=>'🤍 Arakan’ı unutmayacağız',learn:['b:arakan'],fact:'Arakanlı Müslümanlara Rohingya da denir. Yaklaşık bir milyonu Bangladeş’teki kamplarda yaşıyor.'}});
Object.assign(FACTS,{
 'b:cati':{q:'Palmiye çatıyı örmeye nereden başlanır?',a:'En alt sıradan',w:['En üst sıradan','Kapıdan'],h:'Üstteki yaprak alttakini örtsün ki yağmur kaysın.'},
 'b:pirinc':{q:'4 sıraya 6’şar fidan dikersek kaç fidan olur?',a:'24',w:['10','20'],h:'6 + 6 + 6 + 6'},
 'b:arakan':{q:'Arakanlı Müslümanlar “fani” deyince ne ister?',a:'Su',w:['Kitap','Ekmek'],h:'Kampta nine çok susamıştı.'}});
{const G2='#a4714b';Object.assign(CAST,{
 a_rahim:{name:'Rahim',kid:1,skin:G2,hair:'#1d1410',hs:'cap',cap:'#fff',top:'#3f8fd0',pants:'#5b7f4a',skirt:1},
 a_rahimK:{name:'Rahim',kid:1,skin:G2,hair:'#1d1410',hs:'cap',cap:'#fff',top:'#7f9fb8',pants:'#6b7a5a',skirt:1},
 a_nine:{name:'Fatıma Nine',skin:'#966544',hair:'#d9a03a',hs:'scarf',top:'#a83f5f',pants:'#a83f5f',skirt:1,apron:'#e8c25a'},
 a_salim:{name:'Çiftçi Salim',skin:'#966544',hair:'#1d1410',hs:'cap',cap:'#fff',top:'#e8dcc0',pants:'#3f6f8a',skirt:1,mous:1},
 a_kerim:{name:'Balıkçı Kerim',skin:'#8a5c3c',hair:'#1d1410',hs:'cap',cap:'#fff',top:'#6f9f8a',pants:'#8a4a3a',skirt:1},
 a_nur:{name:'Nur',kid:1,skin:G2,hair:'#e06f8a',hs:'scarf',top:'#f2c23b',pants:'#d97a3a',skirt:1},
 a_sahra:{name:'Sahra Nine',skin:'#966544',hair:'#7f8fb0',hs:'scarf',top:'#6f7f9f',pants:'#6f7f9f',skirt:1},
 a_anne:{name:'Rahim’in annesi',skin:G2,hair:'#3f8a6b',hs:'scarf',top:'#4f9a7a',pants:'#4f9a7a',skirt:1},
 a_cafer:{name:'Cafer Amca',skin:'#8a5c3c',hair:'#1d1410',hs:'cap',cap:'#fff',top:'#b89a6a',pants:'#5b5246',skirt:1,mous:1},
 a_hoca:{name:'Öğretmen Ayşe',skin:G2,hair:'#8a4a9a',hs:'scarf',top:'#a06ab0',pants:'#a06ab0',skirt:1,glasses:1},
 a_elif:{name:'Gönüllü Elif',skin:'#eebb92',hair:'#f4efe2',hs:'scarf',top:'#d9483f',pants:'#3a4d63'}})}
const HASIR=['#c9a864','#bd9a56','#d4b574','#b08d4c'],CATX=-3,CATZ=-7.7,PIRX=7,PIRZ=13.4;
const PIRT=[[3,5,[12,15,18]],[4,6,[24,20,28]],[6,7,[36,48,42]],[2,3,[6,5,8]],[3,3,[6,9,12]],[2,5,[12,7,10]]],pirNo=t=>t+(S.kolay?3:0),pirt=t=>PIRT[pirNo(t)]; // son üçü kolay sorular
/* köy evi: toprak taban, hasır duvar, palmiye çatı; ön yüz +z. bos=1: ön çatı çıplak iskele */
function koyEvi(y,x,z,w=5.4,d=4.4,ry=0,i=0,bos=0){const A='#8a6238',B='#a67c4a';y.it(x,0,z,ry);y.kutu(w+.8,.35,d+1.6,'#a87d55',0,0,-d/2+.3,{g:.15});y.kutu(w,2.2,d,HASIR[i%4],0,.35,-d/2,{g:.12});
  for(let k=0;k<=6;k++)y.kutu(.08,2.2,.06,B,-w/2+k*w/6,.35,.03);for(let k=1;k<5;k++)y.kutu(w,.04,.05,B,0,.35+k*.46,.03);y.kutu(1.1,1.85,.1,'#5b3f26',-w*.2,.35,.05);y.kutu(1.1,.8,.1,'#5b3f26',w*.24,1.15,.05);for(let k=0;k<4;k++)y.kutu(.05,.8,.12,B,w*.24-.42+k*.28,1.15,.07);
  for(const k of [-1,1])y.sil(.08,.09,2.2,A,k*(w/2+.1),.35,.75,{k:7});y.kutu(w+.5,.1,.1,A,0,2.45,.75);
  const H=2.2,L=d/2+1,a=Math.atan2(H,L),u=Math.hypot(H,L);for(const s of [1,-1]){if(bos&&s>0){for(let k=0;k<=8;k++)y.kutu(.07,.07,u,A,-w/2-.2+k*(w+.4)/8,2.5+H/2-.05,1-L/2,{r:[a,0,0]});for(let k=0;k<4;k++)y.kutu(w+.5,.07,.07,B,0,2.5+H*k/3,1-L*k/3);continue}
    for(let k=0;k<4;k++){const t=(k+.5)/4;y.kutu(w+.9-(k%2)*.12,.16,u/4+.22,HASIR[(i+k)%4],0,2.42+H*t+k*.02,s>0?1-L*t:-d-1+L*t,{r:[s*a,0,0],g:.1})}}
  y.kutu(w+1,.2,.5,'#a5834a',0,2.45+H,1-L);y.cik()}
function kayik3(y,r='#6b4a30'){y.ekle(new T3.SphereGeometry(1,20,8,0,TAU,Math.PI/2,Math.PI/2),r,0,.55,0,{s:[3.3,.62,.8],g:.2});y.ekle(new T3.CylinderGeometry(1,1,.04,20),'#a67c4a',0,.5,0,{s:[3.05,1,.68]});y.ekle(new T3.TorusGeometry(1,.09,6,28),'#8a6238',0,.57,0,{r:[Math.PI/2,0,0],s:[3.3,.82,1]});for(const k of [-1,1])y.ekle(new T3.ConeGeometry(.2,1.1,6),r,k*3.35,.86,0,{r:[0,0,k*-.85]});for(const q of [-1.4,.5])y.kutu(.32,.08,1.35,'#8a6238',q,.6,0)}
/* hindistan cevizi palmiyesi: yapraklar kıvrılarak sarkar */
function palm3(y,x,z,s=1,yz=9){const a0=x*2.3+z,uz=yz<9,YS=['#5f9a48','#74ad54','#4f8a3c'];y.it(x,0,z,a0,s);if(uz)for(let i=0;i<3;i++)y.sil(.12,.15,1.5,'#8f7050',0,i*1.4,i*i*.13,{k:5});else for(let i=0;i<9;i++)y.sil(.11,.16,.52,i%2?'#9a7b56':'#836543',0,i*.47,i*i*.0133,{k:8});const T=[4.25,.95],X=Math.sin(a0)*T[1]*s,Z=Math.cos(a0)*T[1]*s;y.cik();
  const n=uz?yz:14;for(let i=0;i<n;i++){y.it(x+X,T[0]*s,z+Z,i*(uz?TAU/n:2.4)+a0,s*(1+(i%3)*.08));y.ekle(hurmaDali(uz?i%3:i<5?0:i<10?1:2),YS[i%3],0,0,0,{});y.cik()}
  y.it(x+X,T[0]*s-.15,z+Z,0,s);if(!uz)for(let i=0;i<6;i++)y.top(.15,i%2?'#8a5a34':'#7f9a3f',Math.sin(i*1.05)*.22,(i%2)*-.12,Math.cos(i*1.05)*.22,{k:8,k2:6});y.cik()}
/* muz ağacı: geniş yapraklar, bir hevenk muz */
function muz3(y,x,z,s=1){y.it(x,0,z,x*3+z,s);for(const [q,b,h] of [[0,0,1.5],[.5,.3,1],[-.4,.4,.8]]){y.sil(.09,.15,h,'#8fa85a',q,0,b,{k:7});for(let i=0;i<6;i++)y.ekle(hurmaDali(i%2),['#6fae3f','#86c04e','#5c9a36'][i%3],q,h-.05,b,{r:[0,i*1.05+q,0],s:[.62,.62*h/1.5+.15,.5]})}for(let i=0;i<7;i++)y.kap(.05,.16,'#e8c93a',.16+(i%3)*.07,1.18-(i/3|0)*.14,.1+(i%2)*.07,{r:[.3,0,.3]});y.cik()}
/* su mandası ve ak balıkçıl: pirinç tarlasının sakinleri */
function manda3(y,x,z,a,s=1){const r='#4a4650';y.it(x,0,z,a,s);y.top(.62,r,0,1,0,{k:12,k2:9,s:[.9,.9,1.55],g:.2});y.top(.34,r,0,1.12,1.12,{k:10,k2:8,s:[.8,.85,1.2]});y.top(.2,'#6b6570',0,.98,1.46,{k:8,k2:6});for(const k of [-1,1]){y.top(.13,r,k*.36,1.2,1,{k:7,k2:5,s:[1.5,.6,.6]});for(let i=0;i<4;i++)y.sil(.055-i*.012,.065-i*.012,.24,'#c9bda6',k*(.24+i*.15),1.34+i*.05,.95-i*.09,{k:6,r:[-.4,0,k*-(1.35-i*.25)]});y.top(.04,'#1d1a1c',k*.2,1.22,1.36,{k:6,k2:4});for(const q of [-.6,.6])y.sil(.14,.12,.7,r,k*.32,0,q,{k:8})}y.cik()}
function balikcil3(y,x,z,a,s=1){const b='#fbfbf6';y.it(x,0,z,a,s);for(const k of [-.05,.05])y.sil(.012,.014,.5,'#3f3a34',k,0,0,{k:4});y.top(.17,b,0,.62,0,{k:9,k2:7,s:[.75,.8,1.6]});for(let i=0;i<5;i++)y.top(.05,b,0,.72+i*.09,.2+Math.sin(i*.9)*.06,{k:6,k2:5,s:[1,1.4,1]});y.top(.065,b,0,1.18,.22,{k:7,k2:5});y.ekle(new T3.ConeGeometry(.02,.2,5),'#e0a33a',0,1.17,.37,{r:[Math.PI/2,0,0]});y.cik()}
/* kamp barınağı: bambu iskele, muşamba örtü */
function barinak(y,x,yy,z,ry=0,i=0){const R=['#e9e6da','#d9d6c8','#5f8fb8','#e6dfca'][i%4];y.it(x,yy,z,ry);y.kutu(4,1.8,3.2,['#cdb27c','#c2a66e'][i%2],0,0,-1.6,{g:.14});for(let k=0;k<6;k++)y.kutu(.07,1.8,.06,'#a5834a',-1.9+k*.76,0,.03);y.kutu(.95,1.6,.1,'#5b4a38',-.7,0,.04);const a=.5;for(const s of [1,-1])y.kutu(4.4,.08,2.25,s>0?R:['#d9d6c8','#e9e6da'][i%2],0,2.2,s>0?-.62:-2.58,{r:[s*a,0,0]});y.kutu(4.44,.1,.16,'#a5834a',0,2.7,-1.6);for(const q of [-1.6,1.6])y.kutu(.05,.05,2.3,'#a5834a',q,2.28,-.6,{r:[a,0,0]});y.cik()}
function fil3(y){const r='#8f8f94';y.top(1.15,r,0,1.95,0,{k:14,k2:10,g:.2,s:[.9,.92,1.35]});y.top(.66,r,0,2.35,1.6,{k:12,k2:9});for(const k of [-1,1]){y.top(.55,'#9c9ca1',k*.72,2.35,1.4,{k:10,k2:7,s:[.9,1,.2],r:[0,k*.5,0]});y.top(.05,'#23221f',k*.36,2.5,2.12,{k:7,k2:5});y.sil(.05,.02,.6,'#f4efe0',k*.25,1.75,2.2,{k:7,r:[.9,0,0]});for(const q of [-.85,.85])y.sil(.27,.3,1.4,r,k*.48,0,q,{k:10})}for(let i=0;i<6;i++)y.top(.24-i*.024,r,0,2.1-i*.3,2.2+Math.sin(i*.5)*.2,{k:9,k2:7})}

const araBitti=()=>ARASIRA.every(k=>S.q[k])&&!dunyaBitti();
U3.yer.arakan={sinir:[-80,-10,104,28],alan:[[-12,19.4,-6.6,7.2],[-12,.8,7,13],[-18.6,-11.6,1.2,4],[-77,-50,-6,8.6],[-50.4,-45.4,1.2,4]],sira:()=>U3.simdi==='arakan'&&U3.yav.x<-44?S.q['ara-kamp']?null:'ara-kamp':araBitti()?null:enAz(ARASIRA),get yolda(){return U3.simdi==='arakan'&&U3.yav.x<-44?'Köye dönmek için kayığa bin':araBitti()?'Türkistan’a gitmek için durağa git':'Arakan’ı gez'},sis:'#dcebd6',hava:{gok:['#f7f0cd','#a5dcea','#3d9bd6'],yarim:['#ecf8ff','#abb884',1.65],gunes:['#fff1c8',2.4],bulut:1,bulutR:'#aeb6b8'},
kur(sc){const y=new Yigin(),u=new Yigin(),kp=new Yigin(),pw=new Yigin(),R=seeded(97),dz=(r,o)=>new T3.MeshLambertMaterial(Object.assign({color:r},o));
  const cim=detay(dz('#86b052')),top3=()=>detay(dz('#c9a272'));this.zemin(-16,300,-300,300,cim,-.06);this.zemin(-300,-47,-300,300,detay(dz('#a5a863')),-.06);this.zemin(-12.6,20,-7.2,7.6,top3(),0);this.zemin(-12.6,1.2,7.4,13.6,top3(),0);this.zemin(-78,-49.4,-7,9.4,detay(dz('#cfa878')),0);
  // Naf nehri
  this.zemin(-47.5,-15.5,-300,300,denizMat(false,undefined,[-47,-16,'x']),-.03);
  for(let i=0;i<60;i++){const z=-90+i*3.1;u.top(1.1+R()*.8,'#a5936a',-15.8+R()*.8,-.35,z,{k:8,k2:5,s:[1.2,.4,1.5]});u.top(1.1+R()*.8,'#a5936a',-47.4-R()*.8,-.35,z,{k:8,k2:5,s:[1.2,.4,1.5]})}
  for(const [x0,x1] of [[-19,-12],[-50,-44.8]]){for(let x=x0+.2;x<x1;x+=.42)y.kutu(.36,.1,3.3,Math.round(x*7)%2?'#a67c4a':'#97703f',x,.02,2.6);for(const x of [x0+.3,(x0+x1)/2])for(const z of [1,4.2])y.sil(.1,.1,1.1,'#7a5638',x,-.4,z,{k:7})}
  // kayıklar
  this.kay=[[-19.4,6.2,.1],[-43.4,.2,-.2],[-30,-12,.5],[-28,16,-.3]].map(([x,z,a],i)=>{const q=new Yigin();kayik3(q,['#6b4a30','#3f6f7a','#7a4a34','#5b5a3a'][i]);const m=q.ag(1);m.position.set(x,0,z);m.rotation.y=a+Math.PI/2;m.x0=x;m.z0=z;sc.add(m);return m});
  // köy: evler, cami, ağaçlar
  koyEvi(y,CATX,CATZ,6,4.4,0,0,1);koyEvi(y,-10,-8.6,5,4.2,0,1);koyEvi(y,4,-10.6,4.6,4,0,2);koyEvi(y,18.4,-8.8,5,4.2,0,3);koyEvi(y,26,11.6,5.4,4.4,-Math.PI/2,1);koyEvi(y,-6,14.6,5,4,Math.PI,2);koyEvi(y,28,-3,5,4.2,-Math.PI/2,0);this.engel.push({k:[-6.6,.6,-12,-6.7]},{k:[-13,-7,-13,-7.4]},{k:[15.4,21,-13,-7.4]});this.duvar.push([-13,-7,-13,-7.6,5],[-6.4,.4,-13,-6.8,5],[1.4,6.6,-15,-9.6,5],[15.6,21.2,-13,-7.6,5],[-8.8,-3.2,13.8,19,5]);
  {const X=11,Z=-7.6;y.it(X,0,Z);y.kutu(7.6,.4,6.6,'#e3d6b8',0,0,-2.8);y.kutu(7,3.2,5.4,'#f6f2e4',0,.4,-2.9,{g:.1});y.kutu(7.5,.24,6,'#4f9a72',0,3.6,-2.9);for(const q of [-2.3,2.3]){y.ekle(kemerIci(1.1,1.1,1.75),'#4f9a72',q,1.1,-.17);y.ekle(kemerIci(.8,1,1.55),'#3f5f58',q,1.15,-.15)}y.ekle(kemerIci(1.9,1.7,2.7),'#4f9a72',0,.4,-.16);y.ekle(kemerIci(1.5,1.6,2.4),'#7a5230',0,.4,-.13);y.top(1.35,'#4f9a72',0,3.8,-2.9,{k:18,k2:10,t1:Math.PI/2,s:[1,1.1,1]});for(const q of [-3.4,3.4]){y.sil(.3,.36,5,'#f6f2e4',q,.4,-.5,{k:12});y.sil(.44,.44,.16,'#4f9a72',q,5.3,-.5,{k:12});y.top(.36,'#4f9a72',q,5.45,-.5,{k:12,k2:8,t1:Math.PI/2,s:[1,1.4,1]})}y.sil(.04,.05,.7,ALTIN,0,5.2,-2.9,{k:7});y.hal(.2,.05,ALTIN,0,6.1,-2.9,{k:16,a:Math.PI*1.45,r:[0,0,2.435]});y.cik();this.engel.push({k:[7.2,14.8,-14,-7.2]});this.duvar.push([7.2,14.8,-14,-7.5,6])}
  const AG=[[-11.2,-5.4],[1.8,-5.4],[15.6,5.8],[-11,11.6],[-2.6,11.8]];AG.forEach(([x,z],i)=>{const q=new Yigin();palm3(q,0,0,1.05+(i%3)*.12);const m=q.ag(3,detay(new T3.MeshLambertMaterial({vertexColors:true}),{sallan:1}));m.position.set(x,0,z);sc.add(m);this.agac.push({m,x,z,s:1});this.engel.push({x,z,r:.45})});
  this.oto=new T3.Group();sc.add(this.oto);otobus3(this.oto,21.4,2.5,-Math.PI/2,'HAVAALANI');this.engel.push({k:[19.8,23,-1.6,6.6]});this.duvar.push([20,22.8,-1.4,6.4,4]);
  // balık kurutma sergisi, küpler, tavuklar
  for(const q of [-1.4,1.4])for(const p of [-.4,.4])y.sil(.05,.06,1.1,'#8a6238',-9+q,0,.2+p,{k:6});y.kutu(3.2,.08,1.1,'#c9a864',-9,1.1,.2);for(let i=0;i<10;i++)y.top(.13,'#b9c4c8',-10.2+(i%5)*.6,1.24,-.05+(i>4?.5:0),{k:8,k2:5,s:[1.6,.4,.7]});this.engel.push({k:[-10.7,-7.3,-.5,.9]});
  for(const [x,z] of [[1.6,-6.4],[14.9,-6],[6.8,-5.9]]){y.top(.36,'#b8683f',x,.36,z,{k:12,k2:9});y.sil(.2,.26,.2,'#a5583a',x,.62,z,{k:10});this.engel.push({x,z,r:.45})}
  this.tav=[[-1,1.5],[.4,2.6],[-2.2,3],[13,.4]].map(([x,z],i)=>{const q=new Yigin(),r=['#f4efe2','#b8683f','#e0a33a','#f4efe2'][i];q.top(.18,r,0,.28,0,{k:9,k2:7,s:[.8,.9,1.2]});q.top(.1,r,0,.52,.16,{k:8,k2:6});q.top(.05,'#d9483f',0,.63,.16,{k:6,k2:5});q.ekle(new T3.ConeGeometry(.03,.1,5),'#e0a33a',0,.5,.28,{r:[Math.PI/2,0,0]});for(const k of [-.06,.06])q.sil(.015,.015,.16,'#e0a33a',k,0,0,{k:5});const m=q.ag(1);m.x0=x;m.z0=z;sc.add(m);return m});
  // palmiye çatının yaprakları
  {const q=new Yigin();for(let i=0;i<9;i++)q.kutu(.2,.07,1.42+(i%3)*.12,['#8fa354','#a3b061','#7f9449'][i%3],(i-4)*.185,0,(i%2)*.05);q.kutu(1.7,.09,.08,'#8a6238',0,.05,-.62);const g=q.ag(1);const a=Math.atan2(2.2,3.2);this.yap=Array.from({length:12},(_,k)=>{const c=k%4,r=k/4|0,t=(r+.5)/3,m=new T3.Mesh(g.geometry,g.material);m.castShadow=true;m.position.set(CATX+(c-1.5)*1.6,2.62+2.2*t+r*.05,CATZ+1-3.2*t);m.rotation.x=a;m.y0=m.position.y;sc.add(m);return m});const s=new T3.Mesh(new T3.PlaneGeometry(1.6,1.2),new T3.MeshBasicMaterial({color:'#ffcf4a',transparent:true,opacity:.75,side:T3.DoubleSide,depthTest:false}));s.rotation.x=a-Math.PI/2;s.renderOrder=4;sc.add(s);this.yapS=s;for(let i=0;i<4;i++)y.kutu(1.5,.1,.9,['#8fa354','#7f9449'][i%2],.6+R()*.1,.05+i*.1,-5.4,{r:[0,(i%2)*.2,0]});this.engel.push({x:.6,z:-5.4,r:.8})}
  const im=(g,m,n)=>{const q=new T3.InstancedMesh(g,m,n);q.frustumCulled=false;sc.add(q);return q},M4=new T3.Matrix4();this.yag=im(new T3.BoxGeometry(.025,.5,.025),new T3.MeshBasicMaterial({color:'#d3ecf6',transparent:true,opacity:.8}),110);this.yagP=Array.from({length:110},()=>[R(),R(),R()]);this.M4=M4;
  // pirinç tarlaları
  const tar=(x,z,w,d,dolu)=>{y.kutu(w+.8,.16,d+.8,'#9a7b4c',x,-.08,z);pw.kutu(w,.04,d,'#6fa596',x,.09,z);if(dolu)for(let i=0;i<w/.9;i++)for(let j=0;j<d/.9;j++)for(const q of [-.2,0,.2])y.kutu(.05,.62,.05,i%2?'#7fb04a':'#93c05a',x-w/2+.5+i*.9+q*.5,.1,z-d/2+.5+j*.9,{r:[q*.8,0,q]})};tar(PIRX,PIRZ,11,9.2,0);tar(20.5,15.4,10,9,1);tar(8,25,12,9,1);tar(-6,26,12,9,1);tar(22,26.5,11,9,1);this.engel.push({k:[1,14,8.2,19]});
  {const q=new Yigin();for(let k=0;k<5;k++){const a=k*1.26;q.kutu(.06,.62,.05,['#6fae3f','#8cc452'][k%2],Math.sin(a)*.08,0,Math.cos(a)*.08,{r:[Math.cos(a)*.28,0,-Math.sin(a)*.28]})}const g=q.ag(0);this.fid=im(g.geometry,g.material,42);this.nok=im(new T3.CylinderGeometry(.17,.17,.03,10),new T3.MeshBasicMaterial({color:'#6f5a3a'}),42);this.pirK='';
   this.sep=[0,1,2].map(i=>{const o=new T3.Group(),b=new Yigin();b.sil(.72,.55,.55,'#b98a4c',0,0,0,{k:16});b.hal(.72,.07,'#8a6238',0,.55,0,{r:[Math.PI/2,0,0],k:18});for(let k=0;k<16;k++)b.kutu(.07,.6,.07,['#6fae3f','#8cc452'][k%2],Math.sin(k*2.4)*.42*(k%4)/3,.45,Math.cos(k*2.4)*.42*(k%4)/3,{r:[Math.cos(k)*.2,0,Math.sin(k)*.2]});o.add(b.ag(1));o.yz=PIRT.map(q=>{const m=yaziLevha(String(q[2][i]),1.05,.62,'#fff6dc','#2b3a42',118);m.material=new T3.MeshBasicMaterial({map:m.material.map});m.rotation.set(-.75,Math.PI,0,'YXZ');m.scale.setScalar(1.25);m.position.set(0,.62,-.98);o.add(m);return m});o.position.set(PIRX-(i-1)*2.3,.1,PIRZ-5.5);sc.add(o);return o});const s=new Yigin();s.ekle(new T3.ConeGeometry(.24,.42,4),'#ffcf4a',0,0,0,{r:[Math.PI,0,0]});this.pirI=s.ag(0);sc.add(this.pirI)}
  // ---- karşı kıyı: kamp ----
  for(let k=0;k<4;k++){kp.kutu(46,1.3*(k+1),5.2,k%2?'#c49d6c':'#cfa878',-64,-.1,-11.6-k*5,{g:.16});for(let i=0;i<8;i++)barinak(kp,-84+i*5.4+(k%2)*1.6,1.3*(k+1)-.1,-9.8-k*5,0,i+k*3)}for(let i=0;i<4;i++)barinak(kp,-74+i*6.6,0,-7,0,i);for(let i=0;i<3;i++)barinak(kp,-70.4+i*5.4,0,10.2,Math.PI,i+1);for(let k=0;k<3;k++){kp.kutu(46,1.2*(k+1),5.2,k%2?'#cfa878':'#c49d6c',-66,-.1,17.6+k*5,{g:.16});for(let i=0;i<8;i++)barinak(kp,-86+i*5.4+(k%2)*1.4,1.2*(k+1)-.1,16+k*5,Math.PI,i+k)}
  this.engel.push({k:[-80,-52,-11,-6.6]},{k:[-73,-57,9.6,14]});this.duvar.push([-90,-42,-32,-6.8,6],[-90,-42,10,32,6]);
  // yardım kamyonu
  kp.it(-54.2,0,6.2,0);kp.kutu(5,.3,2.3,'#4a5560',0,.7,0);kp.kutu(3.2,1.9,2.3,'#f4f1e6',-.9,1,0);kp.kutu(1.6,1.7,2.2,'#d9483f',1.7,1,0);kp.kutu(.1,.8,1.9,'#3f5f70',2.5,1.7,0);for(const a of [-1.7,1.7])for(const b of [-1.1,1.1])kp.sil(.48,.48,.3,'#22313b',a,.35,b,{r:[Math.PI/2,0,0],k:16});kp.cik();this.engel.push({k:[-57.2,-51.2,4.7,7.7]});this.duvar.push([-56.8,-51.6,5,7.4,3.4]);{const m=yaziLevha('YARDIM',2.6,.8,'#f4f1e6','#d9483f',100);m.position.set(-55.1,2,5.02);m.rotation.y=Math.PI;this.kampT=[m]}
  // fil kulesi, orman ve filler
  for(const a of [-1,1])for(const b of [-1,1])kp.sil(.09,.12,5,'#8a6238',-75.4+a*.9,0,6.8+b*.9,{k:7});kp.kutu(2.4,.14,2.4,'#a67c4a',-75.4,3.6,6.8);for(let i=0;i<7;i++)kp.kutu(.7,.07,.09,'#a67c4a',-74.4,.4+i*.46,6.8);for(const k of [-1,1]){kp.kutu(2.4,.08,.08,'#8a6238',-75.4,4.4,6.8+k*1.15);kp.kutu(.08,.08,2.4,'#8a6238',-75.4+k*1.15,4.4,6.8)}kp.ekle(new T3.ConeGeometry(2,1,4),'#bd9a56',-75.4,5.5,6.8,{r:[0,Math.PI/4,0]});this.engel.push({x:-75.4,z:6.8,r:1.4});
  for(let i=0;i<26;i++)agac(kp,-86-R()*14,-8+R()*24,1.3+R()*.9,0,['#5f9a4c','#6fa95a'][i%2]);{const q=new Yigin();q.it(-83.4,0,3.4,1.1,1);fil3(q);q.cik();q.it(-85,0,6.4,1.3,.55);fil3(q);q.cik();this.fil=q.ag(1)}
  // okul gölgeliği
  for(const a of [-1.7,1.7])for(const b of [-1.2,1.2])kp.sil(.06,.07,2.3,'#a67c4a',-62+a,0,-3.4+b,{k:7});kp.kutu(3.9,.08,3,'#5f8fb8',-62,2.3,-3.4,{r:[.06,0,0]});kp.kutu(1.5,1,.08,'#2f5a4a',-62,.8,-4.5);for(const a of [-1.62,1.62])this.engel.push({x:-62+a,z:-3.4,r:.3});this.engel.push({k:[-62.9,-61.1,-4.8,-4.2]});
  this.kampG=new T3.Group();this.kampG.add(kp.ag(2,MATT),this.fil,...this.kampT);sc.add(this.kampG);
  // taşınan yardım: su, pirinç, battaniye, kitap
  this.tas=[q=>{q.kutu(.4,.5,.28,'#4f9fd0',0,0,0);q.sil(.07,.07,.1,'#f4f1e6',.1,.5,0,{k:8})},q=>{q.top(.3,'#e9dcb8',0,.26,0,{k:10,k2:8,s:[1,.9,.8]});q.top(.1,'#c9a864',0,.55,0,{k:7,k2:5})},q=>{for(let i=0;i<3;i++)q.kutu(.6,.12,.42,['#c4433a','#e0a33a','#c4433a'][i],0,i*.13,0)},q=>{for(let i=0;i<4;i++)q.kutu(.44,.09,.32,['#2f6b57','#c9a24a','#23507a','#8f2f2c'][i],0,i*.1,0,{r:[0,(i%2)*.2,0]})}].map(f=>{const q=new Yigin();f(q);const m=q.ag(1);m.visible=false;sc.add(m);return m});
  // filmdeki duman: uzakta, tarlaların ötesinde
  this.dum=Array.from({length:32},(_,i)=>{const m=new T3.Sprite(new T3.SpriteMaterial({map:isikDoku(),color:i%2?'#35302d':'#4a4440',transparent:true,depthWrite:false,fog:false,rotation:i*1.3}));m.renderOrder=2;m.i=i;m.visible=false;sc.add(m);return m});this.isl=[0,1,2,3].map(i=>{const s=new T3.Sprite(new T3.SpriteMaterial({map:isikDoku(),color:'#ff5a22',transparent:true,depthWrite:false,blending:T3.AdditiveBlending,fog:false}));s.position.set(72+i*5,3,-34+i*20);s.scale.set(32,20,1);s.visible=false;sc.add(s);return s});
  // çevre: palmiyeler, köyler; doğuda ormanlı Mayu Dağları, batıda alçak Teknaf tepeleri; nehrin yolu açık
  for(let i=0;i<72;i++){const x=32+R()*80,z=-90+R()*180;if(i%4)palm3(u,x,z,.9+R()*.6,6);else agac(u,x,z,1.3+R()*.9,0,'#5f9a42')}for(let i=0;i<32;i++){const x=-13+R()*44,z=(i%2?-18-R()*50:33+R()*50);if(i%4)palm3(u,x,z,.9+R()*.5,7);else agac(u,x,z,1.3+R()*.8,0,'#6aa548')}/* filmde görünen komşu köy */for(let i=0;i<17;i++)koyEvi(u,[37,46,56][i%3]+(i*7%4),-42+i*5.2,5,4.2,-Math.PI/2+(i*5%7-3)*.09,i);
  const dg=q=>clamp(q,0,1),nY=(d,b)=>a=>{const c=Math.cos(a);return d*Math.pow(dg((c-.02)/.45),.8)+b*Math.pow(dg((-c-.47)/.3),.8)};sc.add(dagHalka({r0:112,r1:182,n:150,h:nY(21,13),renk:['#7fac58','#6b9a4b','#578741'],to:91,yumusak:1}),dagHalka({r0:158,r1:246,n:170,h:nY(62,20),renk:['#5f8a52','#527a55','#6a8a78'],to:92,yumusak:1}));
  for(let i=0;i<50;i++){const x=118+R()*34,z=-80+R()*160,q=2.4+R()*1.8;u.top(q,['#4f8038','#5f9242','#6fa24c'][i%3],x,(x-112)*.16+q*.2,z,{k:7,k2:5,g:.3,s:[1.2,.9,1.2]})}
  /* köyün bahçesi: muz, gül hatmi, ot */for(const [x,z,q] of [[-6.6,-9.6,1.1],[1.2,-9.8,1],[15.2,-9.6,1.1],[22.4,-7.6,1.15],[22.6,8.6,1.2],[-12.7,9.6,1]])muz3(y,x,z,q);
  for(const [x,z,q,h,n] of [[-8.1,-8.5,0,2.2,3],[2.4,-10.5,0,2.2,4],[20.5,-8.7,0,2.2,5],[-4.2,14.5,Math.PI,2.2,6]])sarmasik(y,x,z,q,h,n%2?['#e0355a','#f06a8a','#f7a8b8']:['#f2b632','#f7d06a','#e8842f'],n);
  otlar(y,160,31,Q=>{const n=Q();return n<.35?[-12+Q()*34,-7.6-Q()*7]:n<.6?[20.4+Q()*9,-7+Q()*15]:n<.8?[-15.2+Q()*2.4,-14+Q()*14]:[-14+Q()*15,14+Q()*6]},['#e0355a','#f6f2e4','#f2b632']);
  serp(y,60,7,Q=>[-12+Q()*31,(Q()>.5?1:-1)*(5.9+Q()*1.1)],['#b08a5c','#a07a50'],.07);
  /* kıyıda sazlar */for(let i=0;i<60;i++){const z=-46+i*1.55,x=-15.3+R()*.9;if(z>-1&&z<8)continue;for(let k=0;k<4;k++)y.ekle(new T3.ConeGeometry(.05,1+R()*.7,4),['#7f9f42','#93ad52','#6b8d38'][k%3],x+(R()-.5)*.6,.4,z+(R()-.5)*.8,{r:[(R()-.5)*.3,0,(R()-.5)*.3]})}
  /* tarlada manda ve ak balıkçıllar */manda3(y,24.2,20.4,-2.2,1);manda3(y,27.4,16.4,.8,.72);for(const [x,z,q] of [[13.4,10,2.2],[13.1,16.2,3.6],[17.2,11.6,1],[18.8,19.4,-1],[2.2,22,.6],[9.4,21.4,2.6],[-1.6,22.2,4],[24,12.6,5]])balikcil3(y,x,z,q,1.05);
  sc.add(y.ag(3,MATT),u.ag(0,MATT),pw.ag(2,detay(new T3.MeshLambertMaterial({vertexColors:true}),{temiz:1,parlak:1})),dipGolge(this.engel.filter(e=>(e.k?e.k[0]:e.x)>-14&&!(e.k&&e.k[2]===8.2)),()=>0));this.guvA=guvercinler(sc,9,[9,15,-6,-2.4],10,[4,-6,14,14]);this.dumA=Canli.duman(sc,[[-10,4.6,-10.6,.7],[4,4.6,-12.4,.7]]);this.halk3=new Kalabalik(sc,14,KUDHALK);sc.fog.far=Math.max(sc.fog.far,380);
  this.koy('a_rahim',-9.4,3.6,1.2);this.koy('a_nine',-6.4,-5.2,.7);this.koy('a_salim',-.2,8.4,2.2);this.koy('a_kerim',-17.6,3.3,1.7);this.koy('a_nur',8.2,-4.2,.3);
  this.koy('a_rahimK',-52.4,.4,.9);this.koy('a_sahra',-58.6,-5.2,.2);this.koy('a_anne',-67,-5.2,.2);this.koy('a_cafer',-72.6,3.4,1.4);this.koy('a_hoca',-63.2,-2.2,.3);this.koy('a_elif',-56.4,3.6,3.3);
  for(const id of ['a_rahim','a_nine','a_salim','a_kerim','a_nur','a_rahimK','a_sahra','a_anne','a_cafer','a_hoca','a_elif'])this.engel.push({x:this.kisi[id].x,z:this.kisi[id].z,r:.42})},
oynat(dt,t){const M=this.mod,F=M&&M.film?M:null,C=M&&M.cati?M.cati:null,P2=M&&M.pir?M.pir:null,K=this.kisi,H=this.halk3,D=Q&&Q.id==='ara-kamp'?Q.data:null,kmp=F?!!F.kampA:this.yav.x<-44,m4=this.M4;
  const L=F?F.isik:['#ffffff',1.65,2.4],a=1-Math.pow(F?.12:.06,dt);this.gok.material.color.lerp(_c.set(L[0]),a);this.yarim.intensity=lerp(this.yarim.intensity,L[1],a);this.gunes.intensity=lerp(this.gunes.intensity,L[2],a);this.sc.fog.color.lerp(_c.set(F?F.sis:'#dcebd6'),a);
  this.kampG.visible=kmp;this.oto.visible=!F;const bos=F&&F.bos;for(const id of ['a_rahim','a_nine','a_salim','a_kerim','a_nur'])K[id].kok.visible=!bos&&!kmp&&!(P2&&id==='a_nur');for(const id of ['a_rahimK','a_sahra','a_anne','a_cafer','a_hoca','a_elif'])K[id].kok.visible=kmp;
  uIsik.value=clamp((this.gunes.intensity-.6)/1.7,0,1);this.guvA(dt,t,this.yav.x,this.yav.z,!kmp&&!F);{const d=this.dumA(t);d.visible=!F&&!kmp}this.kay.forEach((m,i)=>{m.position.y=.02+Math.sin(t*1.3+i)*.05;m.rotation.z=Math.sin(t*1.1+i*2)*.03;if(F&&F.gec){const q=((F.gecU||0)*2.2+i*2.6);m.rotation.y=Math.PI;m.position.x=-19-q-(i%2)*3;m.position.z=[-1,3.4,8,12][i]}else{m.rotation.y=[.1,-.2,.5,-.3][i]+Math.PI/2;m.position.x=m.x0;m.position.z=m.z0+(i>1?Math.sin(t*.12+i)*5:0)}});
  this.tav.forEach((m,i)=>{m.visible=!bos;const q=t*.35+i*2;m.position.set(m.x0+Math.sin(q)*1.1,0,m.z0+Math.cos(q*.8)*.8);m.rotation.y=Math.atan2(Math.cos(q)*1.1,-Math.sin(q*.8)*.64);m.rotation.x=Math.max(0,Math.sin(t*4+i*2))*.25});
  // insanlar: köyde gezenler, filmde yola düşenler, kampta mahalle
  for(let i=0;i<14;i++){let x=-300,z=0,q=0;if(F&&F.gec){const k=this.kay[i%4],w=(i/4|0);if(w<3&&i<12){x=k.position.x-1.6+w*1.5;z=k.position.z;q=-Math.PI/2}}else if(F&&F.yol){x=17-i*2.1-(F.u||0)*1.15;z=2.2+(i%3)*.7;q=-Math.PI/2;if(x<-17)x=-300}else if(kmp){const S3=[[-68.6,1.4],[-67.4,2.3],[-69.4,2.8],[-61.4,-1.3],[-62.6,-1],[-60.4,-.9],[-70,-4.6]];if(i<7){[x,z]=S3[i];q=i<3?t*.9+i*2.1:i<6?Math.PI:.3;if(i<3){x=-68.6+Math.sin(q)*1.5;z=2.2+Math.cos(q)*1.5;q+=Math.PI/2}}else if(i<11){const U=26,v=((t*.7+i*7)%(U*2)+U*2)%(U*2),b=v<U;x=-51-(b?v:U*2-v);z=[-1.8,4,-1.2,3.2][i-7];if(i===8||i===10)x=Math.max(-76,Math.min(-58,x));q=b?-Math.PI/2:Math.PI/2}else{[x,z]=[[-60,-11],[-70,-10.8],[-79,-11.2]][i-11];x=-300}}else if(!bos){if(i<6){const U=26,v=((t*(.8+i*.07)+i*8.7)%(U*2)+U*2)%(U*2),b=v<U;x=-9+(b?v:U*2-v);z=[-2.6,-1.6,.6,4.8,5.6,-3.4][i];q=b?Math.PI/2:-Math.PI/2}else if(i<9){[x,z]=[[18+i*.7,13],[21,17.2],[23,14]][i-6];q=i}}H.koy(i,x,z,q)}H.bitir();
  // çatı
  const cd=C?C.v:null,tam=!C&&!!S.q['ara-cati'];this.yap.forEach((m,k)=>{m.visible=C?!!cd[k]:tam;if(C&&C.y[k]>0){C.y[k]=Math.max(0,C.y[k]-dt*3);m.position.y=m.y0+C.y[k]*.9}else m.position.y=m.y0});this.yapS.visible=!!C&&!C.yag;if(C){const m=this.yap[C.r*4+C.c];this.yapS.position.set(m.position.x,m.y0+.08,m.position.z);this.yapS.material.opacity=.45+Math.sin(t*6)*.2}
  const yg=C&&C.yag;this.yag.visible=!!yg;if(yg){this.yagP.forEach((q,i)=>{const X=CATX-5+q[0]*10,Z=CATZ-1.6+q[1]*6.4,v=(q[2]+t*1.3)%1;let Y=8-v*8;const sl=Z<CATZ+1&&Math.abs(X-CATX)<3.3?2.7+2.2*(CATZ+1-Z)/3.2:0;if(Y<sl)Y=-5;m4.makeTranslation(X,Y,Z);this.yag.setMatrixAt(i,m4)});this.yag.instanceMatrix.needsUpdate=true}
  // pirinç
  const tr=P2?pirt(P2.t):S.q['ara-pirinc']?PIRT[2]:PIRT[0],n=P2?Math.floor(P2.n):S.q['ara-pirinc']?42:0,ky=tr[0]+'x'+tr[1];if(this.pirK!==ky){this.pirK=ky;let k=0;for(let r=0;r<tr[0];r++)for(let c=0;c<tr[1];c++,k++){const X=PIRX-(c-(tr[1]-1)/2)*1.4,Z=PIRZ-(tr[0]-1)*.66+r*1.32;m4.makeTranslation(X,.13,Z);this.nok.setMatrixAt(k,m4);m4.makeScale(1.35,1.35,1.35);m4.setPosition(X,.1,Z);this.fid.setMatrixAt(k,m4)}this.nok.count=k;this.nok.instanceMatrix.needsUpdate=this.fid.instanceMatrix.needsUpdate=true}this.fid.count=Math.min(n,tr[0]*tr[1]);this.fid.visible=this.fid.count>0;
  this.sep.forEach((o,i)=>{o.visible=!!P2;if(P2){o.yz.forEach((m,k)=>m.visible=k===pirNo(P2.t));const s=P2.c===i?1.14:1;o.scale.setScalar(s)}});this.pirI.visible=!!P2&&!P2.ek;if(P2)this.pirI.position.set(this.sep[P2.c].position.x,1.75+Math.sin(t*6)*.06,PIRZ-5.5);
  // taşınan yardım
  this.tas.forEach((m,i)=>{m.visible=!!(D&&D.e===i&&kmp&&!F);if(m.visible){const y=this.yav;m.position.set(y.x+Math.sin(y.a)*.42,.62,y.z+Math.cos(y.a)*.42);m.rotation.y=y.a}});
  // duman
  const du=!!(F&&F.duman);this.isl.forEach((s,i)=>{s.visible=du;s.material.opacity=.6+Math.sin(t*3+i*2)*.12});this.dum.forEach(m=>{m.visible=du;if(du){const f=(t*.05+m.i/32*3)%1,k=m.i%4;m.position.set(74+k*5+f*14+Math.sin(m.i*2.1)*2,3+f*36,-34+k*20+f*12+Math.cos(m.i*1.7)*3);m.scale.setScalar(13+f*34);m.material.opacity=.95*Math.min(1,f*8)*(1-f)}})},
hedef(){const K=this.kisi,y=this.yav,D=Q&&Q.id==='ara-kamp'?Q.data:null;if(y.x<-44){if(D){if(D.v.every(q=>q))return{x:K.a_rahimK.x,z:K.a_rahimK.z,k:K.a_rahimK,un:1};if(D.e<0&&D.s>=0)return{x:-56,z:3.9,hale:1};const i=D.s>=0?D.s:D.e>=0?D.e:KAMPQ.findIndex((_,j)=>!D.v[j]),k=K[KAMPQ[i][0]];return{x:k.x,z:k.z,k,un:1}}return{x:-46.6,z:2.6,hale:1}}
  if(Q?!ARASIRA.includes(Q.id):araBitti())return{x:DURAKAR[0],z:DURAKAR[1],hale:1};const k=K[VEREN[Q?Q.id:enAz(ARASIRA)]];return{x:k.x,z:k.z,k,un:1}}};
const karsiya=k=>{const y=U3.yav;ugultu(300,500,1.4,.05);Game.fade=1;[y.x,y.z,y.a]=k?[-48.2,2.4,-Math.PI/2]:[-14,2.4,Math.PI/2];U3.pus.x=y.x+(k?1:-1);U3.pus.z=3;U3.yaw=k?Math.PI/2:-Math.PI/2;U3.yawH=null;U3.kp=null;hud()};

/* ---- palmiye çatı: alttan üste doğru ör, sonra yağmurda dene ---- */
const Cati3={async talk(){const id='ara-cati';if(!S.q[id])await talk('a_nine','Hoş geldin yavrum! Burada çok <b>yağmur</b> yağar. Çatımızı örmeme <b>yardım</b> eder misin?');else await say('a_nine','Çatıyı yeniden örelim mi yavrum?');
    if(!await begin(id,'a_nine','Çatıyı palmiye yaprağıyla ör'))return;if(!await this.oyna()){objective(`<b>${CAST.a_nine.name}</b> ile konuş`);await sonra('a_nine');return}await talk('a_nine','Maşallah, içerisi <b>kupkuru</b>! Allah senden <b>razı olsun</b> yavrum.');await finish(id)},
  oyna(){const y=U3.yav,es=[y.x,y.z,y.a],K={v:Array(12).fill(0),y:Array(12).fill(0),c:0,r:1,yag:0};let bek=0;const alt=()=>K.v.findIndex(q=>!q);return U3.bolum({cati:K,kam:()=>[CATX,5.7,CATZ+9.4,CATX,3,CATZ],ipucu:`<span>${g('MOVE')} Seç</span><span>${g('A')} Yaprağı koy</span>`,durum:()=>({v:K.v.join(''),c:K.c,r:K.r,yag:K.yag}),
      init(){y.x=CATX+3.4;y.z=CATZ+3.2;y.a=-2.6;U3.pus.x=CATX+4.2;U3.pus.z=CATZ+3.6;this.yaz()},kapat(){[y.x,y.z,y.a]=es;U3.kp=null},
      yaz(){const n=K.v.filter(q=>q).length;bas3(n?`${kac(n/4|0,3)}<br>Yaprakları <b>sıra sıra</b> diz`:'Nereden başlayalım? <b>Yağmuru</b> düşün.')},
      tikla(p){if(K.yag)return;let b=-1,d=95;U3.yap.forEach((m,k)=>{const v=new T3.Vector3(m.position.x,m.y0,m.position.z).project(U3.cam),q=Math.hypot((v.x+1)*960-p.x,(1-v.y)*540-p.y);if(q<d){d=q;b=k}});if(b>=0){K.c=b%4;K.r=b/4|0;this.A()}},
      A(){if(K.yag)return;const k=K.r*4+K.c;if(K.v[k]){Snd.move();return}if(K.r&&!K.v[k-4]){Snd.hint();toast('Altı boş kalırsa yağmur <b>içeri akar</b>. Önce <b>alttaki</b> sıra.',3000);const n=alt();K.c=n%4;K.r=n/4|0;return}K.v[k]=1;K.y[k]=1;Snd.tone(300+K.r*90,0,.13,.07,'triangle',240+K.r*90);this.yaz();const n=alt();if(n<0){K.yag=.01;bas3('Bakalım <b>yağmur</b> geçecek mi?');ugultu(900,2600,4,.05);return}if(K.v[K.r*4+K.c]){K.c=n%4;K.r=n/4|0}},
      tik(dt){if(K.yag){const o=K.yag;K.yag+=dt;if(o<2.2&&K.yag>=2.2){Snd.fanfare();bas3('Tek damla bile <b>geçmedi</b>!')}if(K.yag>4.2)this.bit(true);return}bek-=dt;const a=Input.x>.45?1:Input.x<-.45?-1:0,b=Input.y>.5?-1:Input.y<-.5?1:0;if(!a&&!b){bek=0;return}if(bek>0)return;bek=.22;const c=clamp(K.c+a,0,3),r=clamp(K.r+(a?0:b),0,2);if(c!==K.c||r!==K.r){K.c=c;K.r=r;Snd.move()}}})}};

/* ---- pirinç tarlası: sıra × fidan ---- */
const Pirinc3={async talk(){const id='ara-pirinc';if(!S.q[id])await talk('a_salim','Selâmün aleyküm! <b>Pirinç</b> dikiyoruz. Kaç fidan lazım, <b>sayar</b> mısın?');else await say('a_salim','Yeni fidanlar geldi. Yine sayalım mı?');
    if(!await begin(id,'a_salim','Doğru sepeti seç'))return;if(!await this.oyna()){objective(`<b>${CAST.a_salim.name}</b> ile konuş`);await sonra('a_salim');return}await talk('a_salim','Hiç fidan <b>israf</b> olmadı! Pirinç olunca ilk tabağı <b>komşuya</b> götürürüz.');await finish(id)},
  oyna(){const y=U3.yav,es=[y.x,y.z,y.a],K={t:0,c:1,n:0,ek:0};let bek=0,hed=0,bk=0,son=0;return U3.bolum({pir:K,kam:()=>[PIRX,7.8,PIRZ-11.6,PIRX,.2,PIRZ-2.1],ipucu:`<span>${g('MOVE')} Sepet seç</span><span>${g('A')} Dik</span>`,durum:()=>({t:K.t,c:K.c,n:K.n,ek:K.ek,dog:pirt(K.t)[2].indexOf(pirt(K.t)[0]*pirt(K.t)[1])}),
      init(){y.x=-.6;y.z=9.6;y.a=1.6;U3.pus.x=-1.4;U3.pus.z=10;this.yaz()},kapat(){[y.x,y.z,y.a]=es;U3.kp=null},yaz(){const [r,c]=pirt(K.t);bas3(`${kac(K.t,3)}<br><b>${r} sıra</b> var. Her sırada <b>${c} fidan</b>. Kaç fidan lazım?`)},
      tikla(p){if(K.ek)return;let b=-1,d=130;U3.sep.forEach((o,i)=>{const v=new T3.Vector3(o.position.x,.6,o.position.z).project(U3.cam),q=Math.hypot((v.x+1)*960-p.x,(1-v.y)*540-p.y);if(q<d){d=q;b=i}});if(b>=0){K.c=b;this.A()}},
      A(){if(K.ek)return;K.ek=1;hed=pirt(K.t)[2][K.c];K.n=0;son=0;Snd.pick()},
      tik(dt){const [r,c]=pirt(K.t),T=r*c;if(K.ek===1){K.n=Math.min(Math.min(hed,T),K.n+dt*c*1.9);const s=Math.floor(K.n/c+.001);if(s>son){son=s;Snd.tone(330*Math.pow(2,s/12*2),0,.18,.07,'triangle');bas3(`${s} sıra: <b>${s*c}</b> fidan`)}if(K.n>=Math.min(hed,T)-.001){K.n=Math.min(hed,T);K.ek=2;bk=hed===T?1.5:3.2;if(hed===T){Snd.good();toast(`${r} × ${c} = <b>${T}</b>. Tam oldu!`,1700)}else{Snd.hint();toast(hed<T?`<b>${T-hed}</b> yer boş kaldı. Say: ${Array(r).fill(c).join(' + ')}`:`<b>${hed-T}</b> fidan arttı. Say: ${Array(r).fill(c).join(' + ')}`,3200)}}return}
        if(K.ek===2){bk-=dt;if(bk>0)return;K.ek=0;if(hed===T){if(K.t>1){Snd.fanfare();this.bit(true);return}K.t++;K.c=1}K.n=0;this.yaz();return}
        bek-=dt;const a=Input.x>.45?1:Input.x<-.45?-1:0;if(!a){bek=0;return}if(bek>0)return;bek=.24;const q=clamp(K.c+a,0,2);if(q!==K.c){K.c=q;Snd.move()}}})}};

/* ---- kısa film ---- */
const AraFilm={oyna(){const y=U3.yav,yazi=$('#film p');let s=-1,u=0;
  const GUN=['#ffffff',1.65,2.4],KAR=['#a08a7c',1,1],SAB=['#c9c4c0',1.3,1.5];
  const L=[
   [6.5,q=>[-13+q*2,5.2,8.6,6,1.6,-5],'Köyümüz <b>yemyeşildi</b>. Pirinç eker, balık tutardık.',GUN,()=>{}],
   [6.5,q=>[9+q*.6,2.6,-1.4,11,2.6,-8],'Camimizde birlikte <b>namaz</b> kılardık.',GUN,()=>{}],
   [7,q=>[15-q*2,3,3.4,2,1.6,-6],'Ama bizi kendi ülkemizin <b>vatandaşı</b> saymadılar.',SAB,m=>{m.bos=1;Ney.cal(.14)}],
   [7,q=>[19,4.6+q,4.4,70,9,-7],'2017’de <b>Myanmar ordusu</b> saldırdı. Yüzlerce köyü <b>yaktı</b>.',KAR,m=>{m.duman=1;ugultu(120,70,6,.06)}],
   [6.5,q=>[-1.4,1.5,-2.6-q*.8,-4.6,1.4,-7.6],'<b>Binlerce</b> insan öldürüldü. Babam da eve <b>dönmedi</b>.',KAR,m=>{Ney.cal(.22)}],
   [7,q=>[-8-q*4,3.2,9.4,-2-q*8,1,2.4],'<b>700 binden fazla</b> insan yollara düştü. Biz de yürüdük.',KAR,m=>{m.yol=1}],
   [7,q=>[-20-q*3,3.4,17,-27-q*3,.6,3],'Nehri küçük <b>kayıklarla</b> geçtik.',SAB,m=>{m.yol=0;m.duman=0;m.gec=1}],
   [7,q=>[-50-q*2,7+q*2,6,-68,3.4,-10],'Şimdi yaklaşık <b>bir milyon</b> kişi <b>kamplarda</b> yaşıyoruz.',SAB,m=>{m.gec=0;m.kampA=1}],
   [7.5,q=>[-66+q*2,2.2,4.6,-70,1.2,-3],'2026’da <b>Dünya Mahkemesi</b> kararını verdi: Myanmar <b>soykırım</b> yaptı.',GUN,()=>{}],
   [8,q=>[-51.6+q*2.4,2.7,-.6+q,-30,1.5,1.4],'Evimiz karşıda kaldı. Bizi <b>unutma</b>, herkese anlat.',GUN,()=>{}]];
  const esk=[y.x,y.z,y.a];return U3.bolum({film:1,isik:GUN,sis:'#dcebd6',bos:0,ipucu:'',durum:()=>({s,u}),kam:()=>{const q=L[clamp(s,0,L.length-1)];return q[1](clamp(u/q[0],0,1))},
    init(){filmAc(true);$('#film small').innerHTML=`${g('A')} İleri &nbsp; ${g('B')} Kapat`;y.x=-12;y.z=6.4;y.kok.visible=U3.pus.kok.visible=false;this.gec2()},
    gec2(){s++;u=0;if(s>=L.length){this.bit(true);return}const q=L[s];yazi.innerHTML=`<span>${q[2]}</span>`;this.isik=q[3];this.sis=q[3]===KAR?'#b8a08c':q[3]===SAB?'#cfd0c8':'#dcebd6';q[4](this);U3.kp=null;Game.fade=.5},
    kapat(){filmAc(false);y.kok.visible=U3.pus.kok.visible=true;[y.x,y.z,y.a]=esk;U3.kp=null;Game.fade=1;Ney.sus(4)},A(){if(u>.7)this.gec2()},
    tik(dt){u+=dt;this.u=u;if(this.gec)this.gecU=u;if(u>=L[s][0])this.gec2()}})}};

/* ---- kamp: komşunun neye ihtiyacı var? [kişi, yardım, ipucu, teşekkür, yanlış] ---- */
const YARDIM=['Su','Pirinç','Battaniye','Kitap'];
const KAMPQ=[['a_sahra','“<b>Fani</b>… fani…” Kovam boş yavrum. Çok <b>susadım</b>.','Oh, buz gibi! Bizim dilimizde suya <b>fani</b> deriz.','Sağ ol yavrum, ama çok <b>susadım</b>.'],
 ['a_anne','Çocuklar acıktı ama <b>tencere boş</b>.','Bu akşam <b>pilav</b> var! Bir tabak da komşuya.','Sağ ol, ama <b>tencere</b> hâlâ boş.'],
 ['a_cafer','Yağmurda her şey ıslandı. Bebek <b>üşüyor</b>.','Bebek şimdi <b>mışıl mışıl</b> uyur!','Sağ ol, ama bebek hâlâ <b>üşüyor</b>.'],
 ['a_hoca','Çocukların <b>okuyacak</b> bir şeyi yok.','Harika! Okuyan çocuk <b>umut</b> demektir.','Sağ ol, ama biz <b>okumak</b> istiyoruz.']];
const Kamp3={async talk(){const id='ara-kamp',y=U3.yav;if(Q&&Q.id===id){await say('a_rahim','Komşular bizi bekliyor. <b>Karşıya</b> geçelim!');karsiya(1);return}
    if(!S.q[id])await talk('a_rahim','Merhaba! Ben <b>Rahim</b>. Arakanlı bir Müslümanım.','Bu köy benim <b>hatıram</b>. Neden gittiğimizi anlatayım mı?');
    else{const c=await choose('a_rahim','Yine geldin! Ne yapalım?',['Kampta yardım edelim','Filmi yeniden izleyelim'],{back:true});if(c<0)return;if(c===1){await AraFilm.oyna();return}karsiya(1);return this.basla()}
    const c=await choose('pusula','Bu hikâye <b>üzücü</b>. İstersen yanına bir büyüğünü çağır.',['Hazırım','Sonra izleyelim']);if(c)return;if(!await AraFilm.oyna())return;
    karsiya(1);y.x=-51.4;y.z=1.9;y.a=-2.6;U3.pus.x=-50.4;U3.pus.z=2.6;await talk('a_rahimK','Soykırım, bir halkı <b>yok etmeye</b> çalışmaktır. Ama biz <b>buradayız</b>!','Yardım kamyonu geldi. Birlikte <b>dağıtalım</b> mı?');return this.basla()},
  async basla(){if(!await begin('ara-kamp','a_rahimK','',{v:[0,0,0,0],e:-1,s:-1})){karsiya(0);return}this.yaz()},
  yaz(){const D=Q.data,n=D.v.filter(q=>q).length;objective(n>3?'<b>Rahim’in</b> yanına dön':`${kac(n,4)}<br>${D.e>=0?`<b>${YARDIM[D.e]}</b> götür`:D.s>=0?'<b>Kamyondan</b> doğru yardımı al':'Komşulara <b>neye ihtiyaçları</b> olduğunu sor'}`)},
  async rahim(){if(Q&&Q.id==='ara-kamp'){if(Q.data.v.some(q=>!q))return say('a_rahimK','Önce komşuya <b>sor</b>, sonra kamyondan al.');return this.son()}const c=await choose('a_rahimK','Ne yapalım?',['Yardım dağıtalım','Köye dönelim'],{back:true});if(c===0)return this.basla();if(c===1)karsiya(0)},
  async komsu(i){const [k,ip,tes,yan]=KAMPQ[i],D=Q&&Q.id==='ara-kamp'?Q.data:null;if(!D)return say(k,['Hoş geldin yavrum. Bir selam bile içimizi <b>ısıtır</b>.','Köyümüzün <b>pirinç tarlalarını</b> çok özlüyorum.','Bir gün evimize <b>döneceğiz</b> inşallah.','Çocuklar burada <b>okumayı</b> çok seviyor.'][i]);if(D.v[i])return say(k,tes);
    if(D.e<0){D.s=i;await say(k,ip);this.yaz();return}if(D.e!==i){Snd.hint();D.s=i;D.e=-1;await say(k,yan);this.yaz();return}D.v[i]=1;D.e=D.s=-1;Snd.good();await say(k,tes);if(Q&&Q.id==='ara-kamp')this.yaz()},
  async kamyon(){const D=Q&&Q.id==='ara-kamp'?Q.data:null;if(!D)return say('a_elif','Bu kamyondaki her şeyi, hiç tanımadığımız insanlar <b>hediye</b> etti.');if(D.v.every(q=>q))return say('a_elif','Hepsi dağıtıldı. Eline sağlık!');const L=[0,1,2,3].filter(i=>!D.v[i]),c=await choose('a_elif','Hangisini götürelim?',L.map(i=>YARDIM[i]),{back:true});if(c<0||!Q||Q.id!=='ara-kamp')return;D.e=L[c];Snd.pick();this.yaz()},
  async son(){const c=await choose('a_rahimK','Herkesin yüzü <b>güldü</b>! Uzaktaki kardeşlerimize nasıl yardım ederiz?',['Dua eder, paylaşır, anlatırız','Çok uzaklar, unuturuz']);await say('a_rahimK',c?'Uzak da olsa <b>unutmayız</b>. Dua eder, paylaşır, anlatırız.':'Evet! Uzaktaki kardeşini hatırlamak da <b>iyiliktir</b>.');await say('yavuz','<b>Söz!</b> Seni ve Arakan’ı herkese anlatacağım.');await finish('ara-kamp')}};

SCN.arakan=()=>{U3.sec('arakan');const koyde=()=>U3.yav.x>-44,kampta=()=>U3.yav.x<-44,k=(id,act,on,o)=>({...U3.kisiEnt(id,act,{on}),...o}),kis=(id,act,on,r)=>{const e=U3.kisiEnt(id,act,{on});if(r)e.r=r;return e};
  const E=[kis('a_rahim',()=>Kamp3.talk(),koyde),kis('a_nine',()=>Cati3.talk(),koyde),kis('a_salim',()=>Pirinc3.talk(),koyde),
   kis('a_kerim',()=>talk('a_kerim','Bu <b>Naf Nehri</b>. Karşı kıyısı <b>Bangladeş</b>.'),koyde),
   kis('a_nur',()=>say('a_nur','Ben <b>Nur</b>! Sabahları camide <b>Kur’an</b> öğreniyoruz.'),koyde),
   kis('a_rahimK',()=>Kamp3.rahim(),kampta),...KAMPQ.map((q,i)=>kis(q[0],()=>Kamp3.komsu(i),kampta)),
   {x:-55.6,z:3.9,r:2,label:'Yardım kamyonu',kam:1,on:kampta,act:()=>Kamp3.kamyon()},
   {x:-73.6,z:6.6,r:1.6,label:'Kuleye bak',on:kampta,act:()=>talk('pusula','Bu bir <b>fil kulesi</b>! Kampa fil yaklaşırsa gönüllüler onu <b>ormana</b> geri yolluyor.')},
   {x:-46.4,z:2.6,r:1.6,label:'Kayıkla köye dön',kay:1,on:()=>kampta()&&!(Q&&Q.id==='ara-kamp'),act:()=>karsiya(0)},
   {x:-18,z:1.8,r:1.4,label:'Kayıkla karşıya geç',kay:2,on:()=>koyde()&&!!S.q['ara-kamp'],act:()=>karsiya(1)},
   {x:11,z:-6.4,r:1.8,label:'Camiye bak',on:koyde,act:()=>say('pusula','Köyün <b>camisi</b>. Arakan’da Müslümanlar yüzyıllardır yaşıyor.')},
   {x:DURAKAR[0],z:DURAKAR[1],r:2.1,label:'Yolculuğa çık',oto:1,on:koyde,act:otobusSor(['Uçakla Türkistan’a',()=>ucakla('turkistan','arakan')],['Uçakla İstanbul’a',()=>ucakla('istanbul','arakan')],['Uçakla Kaşgar’a',()=>ucakla('kasgar','arakan')],['Uçakla Tokyo’ya',()=>ucakla('tokyo','arakan')])}];
  return U3.sahne({city:1,yon:Math.PI/2,start:[14.4,1.6],at:{gemi:[14.4,1.6]},ents:E})};

/* ================= PUSULA: tanışma ve “Pusula’ya sor” ================= */
/* 3D oyunda kedi yoktur: 2D çizimlerin yerine de pirinç bir pusula gelir */
function pusulaCiz(c,x,y,r,t=0){c.save();c.translate(x,y);const d=(R,k)=>{c.beginPath();c.arc(0,0,R,0,TAU);c.fillStyle=k;c.fill()};c.beginPath();c.arc(0,-r*1.13,r*.15,0,TAU);c.lineWidth=r*.09;c.strokeStyle='#b98226';c.stroke();d(r,'#b98226');d(r*.95,'#f0b94a');d(r*.8,'#fff8e6');
  c.fillStyle='#2b3a42';for(let i=0;i<16;i++){c.save();c.rotate(i*TAU/16);c.fillRect(-r*.015,-r*.77,r*.03,i%4?r*.07:r*.02);c.restore()}c.font=`bold ${r*.24}px "Trebuchet MS",sans-serif`;c.textAlign='center';c.textBaseline='middle';[['K',0,-1],['D',1,0],['G',0,1],['B',-1,0]].forEach(([h,a,b])=>c.fillText(h,a*r*.62,b*r*.62));
  c.rotate(.5+Math.sin(t*1.6)*.12);for(const [k,b] of [['#d8443a',-1],['#4d7a94',1]]){c.fillStyle=k;c.beginPath();c.moveTo(0,b*r*.56);c.lineTo(r*.14,0);c.lineTo(-r*.14,0);c.fill()}d(r*.09,'#b98226');c.restore()}
cat=function(c,x,y,s,o={}){if('moving'in o||s===.6)return;pusulaCiz(c,x,y-46*s,40*s,o.t||0)}; // yürüyen ve güvertedeki kedi hiç çizilmez
{const p=Art.portrait;Art.portrait=function(c,who){if(!CAST[who].cat)return p.call(this,c,who);c.save();c.beginPath();c.arc(220,220,215,0,TAU);c.fillStyle='#bfe0dc';c.fill();c.restore();pusulaCiz(c,220,238,150)}}
{const s0=sahne;sahne=function(o){const r=s0(o),b=o.bas;if(b)o.bas=(h,y)=>b.call(o,h,typeof y==='string'?y.replace(' Miyav!',''):y);return r}}
const PusSor={tm:0,
  async tanis(){S.pus3=1;Save.write();await talk('pusula','Merhaba! Ben <b>Pusula</b>. Sana hep <b>yolu</b> gösteririm.',`Ne yapacağını unutursan ${g('X')} ile <b>bana sor</b>!`)},
  async sor(){Snd.tone(520,0,.16,.06,'triangle',860);Snd.tone(860,.17,.2,.05,'triangle',560);U3.pus.sev=1.4;const e=$('#goal'),yz=Q?String(Q.obj||'').replace(/<span[^>]*>.*?<\/span>(<br>)?/g,'').trim():'';await say('pusula',yz?`Şimdi işimiz şu: ${yz}${/[.!?]$/.test(yz.replace(/<[^>]+>/g,''))?'':'.'}`:`${(e&&!e.hidden&&e.querySelector('span')||{textContent:'Haydi, gezelim'}).textContent}. Yerdeki <b>ışıklı yolu</b> izle!`)}};
{const s0=U3.sahne;U3.sahne=o=>{const s=s0(o);if(!s.city&&!o.city)return s;const a=s.action,h=s.hints;if(h&&!/Pusula/.test(h))s.hints=h.replace(/(<span>[^<]*(?:<[^>]+>[^<]*<\/[^>]+>)?[^<]*Menü<\/span>)$/,`<span>${g('X')} Pusula</span>$1`);s.action=function(k){if(k==='X'&&!U3.mod&&!UI.top()){PusSor.sor();return true}return a?a.call(this,k):undefined};return s};
 const g0=U3.guncelle;U3.guncelle=function(dt){g0.call(this,dt);if(S.pus3||UI.top()||this.mod||Q||!Game.sc||!Game.sc.city||!Game.started){PusSor.tm=0;return}PusSor.tm+=dt;if(PusSor.tm>1.6)PusSor.tanis()}}
