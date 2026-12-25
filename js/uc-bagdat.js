'use strict';
/* 3D Bağdat: Dicle'nin doğu kıyısı, Kitapçılar Çarşısı ve Müstansıriye Medresesi'nin avlusu. Yalnız 3D oyunda vardır.
   Irmak kuzeybatıdan güneydoğuya akar: burada +x güneydoğu (akış yönü), -z kuzeydoğudur; ırmak +z yanındadır. */
const BAGSIRA=['bag-kitap','bag-kufa'],DURAKB=[-36,5.2];
Object.assign(VEREN,{'bag-kitap':'bag_meryem','bag-kufa':'kasim'});
CITYQ.bagdat=BAGSIRA;CITYN.bagdat='BAĞDAT';
if(U3.q.get('eski')!=='1')PORTS.bagdat={n:'Bağdat',u:'Irak',p:[44.4,33.3],hi:'IQ',ok:1,hava:1,y:'Dicle Irmağı’nın kıyısında. Uçakla gideriz.'};
VAR.bagdat='Bağdat’a geldik! Dicle Irmağı ne kadar geniş. Burası <b>kitapların</b> şehri!';
YER.push([43.2,36.6,'Dicle Irmağı','Türkiye’de doğar, Bağdat’ın içinden geçer.'],[39.2,36.2,'Fırat Irmağı','O da Türkiye’de doğar. Dicle’nin kardeşi gibidir.']);
Object.assign(QUESTS,{
 'bag-kitap':{t:'Uçan kitaplar',i:'📚',learn:['b:hikme','b:sifir'],fact:'Beytü’l-Hikme, “Bilgelik Evi” demektir. 1200 yıl önce bilginler Bağdat’ta dünyanın kitaplarını okuyup çevirdi.'},
 'bag-kufa':{t:'Dicle’de ikram',i:'🛶',learn:['b:dicle'],fact:'Kufa, sepet gibi örülen yuvarlak bir kayıktır. İçine su girmesin diye dışına zift sürülürdü.'}});
Object.assign(FACTS,{
 'b:hikme':{q:'“Bilgelik Evi” hangi şehirdeydi?',a:'Bağdat',w:['Tokyo','Londra'],h:'Beytü’l-Hikme, Bağdat’ta kitaplarla dolu bir bilim eviydi.'},
 'b:sifir':{q:'El-Harizmî neyi anlatan kitaplar yazdı?',a:'Sayıları',w:['Yemekleri','Gemileri'],h:'“Algoritma” sözü el-Harizmî’nin adından gelir.'},
 'b:dicle':{q:'Bağdat’ın içinden hangi ırmak geçer?',a:'Dicle',w:['Thames','Nil'],h:'Dicle, Türkiye’de doğar ve Irak’a akar.'}});
Object.assign(CAST,{
 bag_meryem:{name:'Meryem Hanım',skin:'#e8bd92',hair:'#2f7f7a',hs:'scarf',top:'#2f7f7a',pants:'#1f5a57',skirt:1,glasses:1},
 kasim:{name:'Kasım Dayı',skin:'#c68f62',hair:'#efe9dc',hs:'cap',cap:'#efe9dc',top:'#e6dcc2',vest:'#6d4a2c',pants:'#cbbd98',mous:1},
 b1:{name:'Zehra Nine',skin:'#dcaa7e',hair:'#7a4a86',hs:'scarf',top:'#7a4a86',pants:'#573462',skirt:1,glasses:1},
 b2:{name:'Ali Dede',skin:'#c08a5e',hair:'#fff',hs:'cap',cap:'#fff',top:'#d8cba6',pants:'#b9a97e',skirt:1,mous:1},
 b3:{name:'Nur',kid:1,skin:'#e3b488',hair:'#2a1a14',hs:'long',top:'#e0a33a',pants:'#7a5a2a',skirt:1},
 b4:{name:'Balıkçı Yusuf',skin:'#b97f52',hair:'#1c1512',hs:'short',top:'#3f7fa0',pants:'#4a4a3f',mous:1}});
const BAGHALK=[{top:'#e6dcc2',skin:'#cf9a6c',hair:'#efe9dc'},{top:'#2c3340',skin:'#e6b88c',hair:'#2c3340',hs:'scarf'},{top:'#8a6a4a',skin:'#c68f62',hair:'#1f1a1a'},{top:'#3f7f8f',skin:'#e8bd92',hair:'#e6d0a0',hs:'scarf'},{top:'#cbbd98',skin:'#b97f52',hair:'#c4433a'},{top:'#9a4f5f',skin:'#e6b88c',hair:'#5a3a5f',hs:'scarf'}];

/* ================= MODELLER ================= */
const TG='#d8b27a',TGK='#b98d56',AHS='#7a4f2c',FRZ='#239aa8';
const tugDoku=()=>doku(512,512,(c,w)=>{const R=seeded(3);c.fillStyle='#c79d63';c.fillRect(0,0,w,w);for(let j=0;j<16;j++)for(let i=-1;i<8;i++){c.fillStyle=['#dcb781','#d3ab71','#e0bf8c','#cda469','#d8b27a'][Math.floor(R()*5)];c.fillRect(i*64+(j%2)*32+1.5,j*32+1.5,61,29)}},[1,1]);
const uvT=(a,b,c,nx,ny)=>Math.abs(ny)>.5?[.05,.03]:[(Math.abs(nx)>.5?c:a)/3.6,b/3.6];
/* tuğla örgülü süs: kare içinde sekiz köşeli yıldızlar */
function orgu(c,x,y,q){c.fillStyle='#b5824a';c.fillRect(x,y,q,q);star(c,x+q/2,y+q/2,q*.5,8,.7,Math.PI/8,'#e7c892');star(c,x+q/2,y+q/2,q*.3,8,.62,0,'#a8743c');star(c,x+q/2,y+q/2,q*.15,8,.6,0,'#2fa6b4')}
const yuzKD=()=>doku(320,416,(c,w,h)=>{const d=tugDoku().image;c.drawImage(d,0,0,512,512,0,0,460,460);c.fillStyle='#e0bd88';c.fillRect(0,0,w,h*.045);c.strokeStyle='#a8743c';c.lineWidth=7;c.strokeRect(16,24,w-32,h);for(const k of [0,1]){c.save();c.translate(k?w-58:58,74);star(c,0,0,30,8,.68,0,'#a8743c');star(c,0,0,22,8,.62,0,'#ecd09c');star(c,0,0,11,8,.6,0,'#2fa6b4');c.restore()}star(c,w/2,48,12,8,.62,0,'#2fa6b4')});
const yuzED=()=>doku(640,880,(c,w,h)=>{const m=80,d=tugDoku().image;for(let i=0;i<2;i++)for(let j=0;j<2;j++)c.drawImage(d,i*460,j*460,460,460);const q=58;for(let i=0;i<Math.ceil(w/q);i++){orgu(c,i*q+1,22,q-2);orgu(c,i*q+1,h-900,q-2)}for(let j=1;j<16;j++)for(const x of [1,w-q+1])orgu(c,x,22+j*q,q-2);c.strokeStyle='#efd9ab';c.lineWidth=8;c.strokeRect(q+8,q+30,w-2*q-16,h);c.strokeStyle='#2fa6b4';c.lineWidth=5;c.strokeRect(q+18,q+40,w-2*q-36,h);for(const k of [-1,1]){star(c,w/2+k*2.05*m,2*m,46,8,.7,0,'#a8743c');star(c,w/2+k*2.05*m,2*m,35,8,.64,0,'#efd9ab');star(c,w/2+k*2.05*m,2*m,18,8,.6,0,'#2fa6b4')}});
const yk=(x,z,ry)=>(a,b)=>[x+Math.cos(ry)*a+Math.sin(ry)*b,z-Math.sin(ry)*a+Math.cos(ry)*b];
/* iki katlı kemerli kanat; ön yüzü yerel z=0, +z'ye bakar */
function kanatB(T,S3,y,x,z,ry,n,kg,o={}){const N=yk(x,z,ry),K=4.3,a=2.45,b=2.1,t=3.35;for(let i=0;i<n;i++)for(let j=0;j<2;j++){const X=(i-(n-1)/2)*kg,Y=j*K;let p=N(X,0);T.ekle(sivriGovde(kg,K,a,b,t,1.1),p[0],Y,p[1],ry,uvT);p=N(X,.02);S3.ekle(sivriYuz(kg,K,a,b,t),p[0],Y,p[1],ry,(q,w)=>[q/kg+.5,w/K]);y.it(x,0,z,ry);y.ekle(kemerIci(a,b,t),'#5a4227',X,Y,-1.05);y.kutu(1.15,2.05,.1,AHS,X,Y+.05,-1.02);y.kutu(.07,2.05,.14,'#53331b',X,Y+.05,-1.01);if(j){y.kutu(a,.09,.09,AHS,X,Y+.85,-.3);for(let k=0;k<7;k++)y.kutu(.07,.85,.07,AHS,X-1+k*.33,Y,-.3)}y.cik()}
  if(o.d){const p=N(0,-1.1-o.d/2);T.ekle(new T3.BoxGeometry(n*kg,2*K,o.d),p[0],K,p[1],ry,uvT)}y.it(x,0,z,ry);y.kutu(n*kg+.1,.35,1.5,TGK,0,2*K,-.55);for(let i=0;i<n*3;i++)y.kutu(kg/3*.55,.45,.35,TG,(i-(n*3-1)/2)*kg/3,2*K+.35,-.15);y.cik()}
/* yüksek eyvan ya da kapı */
function eyvanB(T,E,y,x,z,ry,d,o={}){const N=yk(x,z,ry),G=8,HT=11,A=[G,HT,4.9,5.2,8.5];T.ekle(sivriGovde(...A,d),x,0,z,ry,uvT);let p=N(0,.03);E.ekle(sivriYuz(...A),p[0],0,p[1],ry,(a,b)=>[a/G+.5,b/HT]);if(o.arka){p=N(0,-d-.03);E.ekle(sivriYuz(...A),p[0],0,p[1],ry+Math.PI,(a,b)=>[a/G+.5,b/HT])}else{y.it(x,0,z,ry);y.ekle(kemerIci(4.9,5.2,8.5),'#c79a60',0,0,-d+.3);y.cik()}y.it(x,0,z,ry);y.kutu(G+.4,.4,d+.4,TGK,0,HT,-d/2);for(let i=0;i<9;i++)y.kutu(.5,.55,.4,i%2?FRZ:TG,-3.7+i*.925,HT+.4,-.05);y.cik()}
/* Bağdat evi: düz dam, ahşap kafesli cumba (şenaşil), altında dükkân */
function evB(T,y,x,z,ry,w,h,o={}){const d=o.d||7,p=yk(x,z,ry)(0,-d/2),n=Math.max(1,Math.round(w/3.6)),q=w/n;T.ekle(new T3.BoxGeometry(w,h,d),p[0],h/2,p[1],ry,uvT);y.it(x,0,z,ry);y.kutu(w+.2,.3,d+.2,TGK,0,h,-d/2);for(const k of [-1,1])y.kutu(w,.7,.2,TG,0,h+.3,k>0?-.1:-d+.1);for(let i=0;i<n;i++){const X=(i-(n-1)/2)*q;
    if(o.duz){y.ekle(kemerIci(1.5,1.6,2.4),CAM,X,.9,.03);y.ekle(kemerIci(1.5,1.6,2.4),CAM,X,4.4,.03)}
    else{y.kutu(q-.7,2.7,.12,'#4a2f1a',X,.05,.02);y.kutu(q-1,2.2,.14,'#f0c987',X,.3,.03);for(let k=0;k<3;k++){y.kutu(q-1.1,.07,.3,AHS,X,.8+k*.65,.12);for(let m=0;m<8;m++)y.kutu(.16,.36+(m*7+k*3+i)%3*.05,.2,['#c4433a','#2f7f7a','#24508c','#e0a33a','#7a4a86','#f3e6c4'][(m+k*2+i)%6],X-(q-1.6)/2+m*(q-1.6)/7,.87+k*.65,.14)}y.kutu(q-.4,.09,1.4,o.c||['#c4433a','#2f7f7a','#d9973a'][i%3],X,2.95,.65,{r:[.25,0,0]});
      const sh=h-4.2;y.kutu(2.5,sh,1,AHS,X,3.6,.5,{g:.2});y.kutu(2.8,.16,1.25,'#5c3a1f',X,3.5,.55);y.kutu(2.8,.2,1.25,'#5c3a1f',X,3.6+sh,.55);for(const s of [-.8,0,.8]){y.ekle(kemerIci(.62,.95,1.4),'#e9cf9c',X+s,3.6+sh*.36,1.02);for(let k=0;k<3;k++){y.kutu(.62,.05,.05,'#5c3a1f',X+s,3.6+sh*.36+.25+k*.32,1.04);}y.kutu(.05,1.35,.05,'#5c3a1f',X+s,3.6+sh*.36,1.04)}}}y.cik()}
function minareB(y,x,z,h){y.sil(2,2.2,2.4,TG,x,0,z,{k:8});y.sil(1.05,1.4,h,TG,x,2.4,z,{k:16,g:.12});for(let i=1;i<6;i++)y.sil(1.4-i*.05,1.42-i*.05,.28,i%2?FRZ:TGK,x,2.4+h*i/6,z,{k:16});y.sil(1.8,1.05,1,TGK,x,h+2.4,z,{k:16});y.sil(1.85,1.85,.7,TG,x,h+3.4,z,{k:16});y.sil(.75,.8,2.6,TG,x,h+4.1,z,{k:12});y.top(1,FRZ,x,h+7,z,{k:14,k2:10,s:[1,1.25,1]});y.sil(.05,.06,1,P.saf,x,h+8,z,{k:6})}
/* hurma ağacı: kavisli, ucu incelen yapraklar */
function hurmaB(y,x,z,s=1,az=0){y.it(x,0,z,x*2,s);for(let i=0;i<8;i++)y.sil(.13,.17,.54,i%2?'#8a6a48':'#7a5b3c',Math.sin(i*.2)*.1,i*.5,0,{k:7});const n=az?7:11,X=.1,Y=4;for(let i=0;i<n;i++){y.it(X,Y,0,i*TAU/n+(i%2)*.12);let r=.05,h=0,e=i%2?.95:.55;for(let k=0;k<5;k++){const L=.52,r1=r+Math.cos(e)*L,h1=h+Math.sin(e)*L,g2=(az?.42:.27)*(1-k*.17),c=(i+k)%2?'#6f9a4f':'#658f49';for(const q of az?[0]:[-1,1])y.kutu(g2,.04,L*1.25,c,q*g2*.46,(h+h1)/2,(r+r1)/2,{r:[-e,0,q*-.4]});r=r1;h=h1;e-=.42}y.cik()}if(!az)for(let i=0;i<9;i++)y.top(.09,i%3?'#a5622a':'#c98a3a',X+Math.sin(i*2.1)*.24,Y-.2-(i%3)*.12,Math.cos(i*2.1)*.24,{k:6,k2:5,s:[1,1.3,1]});y.cik()}
/* kitap yığılı tezgâh */
function kitapT(y,x,z,ry,R){y.it(x,0,z,ry);y.kutu(2.6,.72,1.1,AHS,0,0,0,{g:.3});y.kutu(2.8,.08,1.3,P.woodL,0,.72,0);const C=['#c4433a','#2f7f7a','#24508c','#e0a33a','#7a4a86','#5a8a4a','#f3e6c4'];for(let i=0;i<6;i++)for(let j=0;j<2;j++){const m=1+Math.floor(R()*5);for(let k=0;k<m;k++){const a=R()*.5-.25;y.kutu(.36,.07,.46,C[Math.floor(R()*7)],-1.1+i*.44,.8+k*.08,-.28+j*.56,{r:[0,a,0]});y.kutu(.33,.05,.47,'#fff6df',-1.09+i*.44,.81+k*.08,-.27+j*.56,{r:[0,a,0]})}}y.cik()}
/* açık kitap: iki kanat; kuş gibi çırpar */
function ucanKitap(renk){const G=new T3.Group();G.kn=[-1,1].map(k=>{const v=new Yigin();v.kutu(.46,.04,.62,renk,k*.23,-.03,0);v.kutu(.42,.05,.56,'#fff8e4',k*.22,.01,0);for(let i=0;i<4;i++)v.kutu(.3,.012,.035,'#a08a66',k*.22,.058,-.17+i*.11);const m=v.ag(1);G.add(m);return m});return G}
/* kufa: yuvarlak, ziftli sepet kayık */
function kufaYap(){const G=new T3.Group(),y=new Yigin(),pr=[[0,-.42],[1.1,-.36],[1.75,-.05],[1.98,.35],[1.9,.72],[1.76,.72],[1.82,.35],[1.6,.04],[1,-.16],[0,-.2]].map(q=>new T3.Vector2(...q));y.ekle(new T3.LatheGeometry(pr,26),'#4b3a2d');for(const [r,h] of [[1.9,.12],[1.99,.36],[1.95,.56]])y.hal(r,.035,'#8a6540',0,h,0,{r:[Math.PI/2,0,0],k:30});y.hal(1.83,.1,'#c99c5e',0,.74,0,{r:[Math.PI/2,0,0],k:30});for(let i=0;i<20;i++){const a=i*TAU/20;y.sil(.035,.035,.66,'#8a6540',Math.sin(a)*1.93,.1,Math.cos(a)*1.93,{k:5})}y.sil(1.5,1.4,.06,'#8a6540',0,-.12,0,{k:22});G.add(y.ag(3,MATC));
  G.sp=[0,1,2,3].map(i=>{const v=new Yigin(),a=i*TAU/4+.78;v.sil(.33,.25,.3,'#c98d58',0,0,0,{k:12,g:.25});for(let k=0;k<11;k++)v.top(.1,k%3?'#7a3f1e':'#a5622a',Math.sin(k*2.4)*.055*Math.sqrt(k)*1.3,.3+(k<4?.07:0),Math.cos(k*2.4)*.055*Math.sqrt(k)*1.3,{k:6,k2:5,s:[1,.8,1.4]});const m=v.ag(1);m.position.set(Math.sin(a)*1.22,-.05,Math.cos(a)*1.22);G.add(m);return m});return G}

/* ================= KÜTÜPHANE ================= */
/* [ad, simge, renk, x, z, yön, kitabın sorusu, öğrenilen] */
const RAF=[['Gökyüzü','🌙','#24508c',8.6,-28.9,0,'Ay neden bazen ince, bazen yuvarlak görünür?','Bağdat’ta yıldızlara bakmak için bir gözlemevi de vardı.'],
 ['Sayılar','🔢','#c4433a',18,-30.4,0,'Sıfır ne işe yarar? 5 ile 50 nasıl ayrılır?','El-Harizmî sayıları anlatan kitabını Bağdat’ta yazdı.'],
 ['Sağlık','🩺','#2f8a5f',27.4,-28.9,0,'Ateşin çıkınca neden dinlenir, su içersin?','Hekim er-Râzî, Bağdat’taki hastanede çalıştı.'],
 ['Haritalar','🗺️','#b8742a',5.1,-16,Math.PI/2,'Bağdat’tan Semerkant’a hangi yoldan gidilir?','Bağdatlı bilginler dünyanın büyüklüğünü ölçmeye çalıştı.'],
 ['Hayvanlar','🐝','#7a4a86',30.9,-16,-Math.PI/2,'Arılar balı nasıl yapar? Develer nasıl susuz kalır?','El-Câhiz, hayvanları anlatan yedi ciltlik bir kitap yazdı.']];
const KYER=[[8,8.4],[-7,6.6],[-20.4,-6],[-22,-19],[-20,-33]];
function rafB(sc,y,i){const [ad,sm,r,x,z,ry]=RAF[i],R=seeded(60+i),C=[r,'#c4433a','#2f7f7a','#24508c','#e0a33a','#7a4a86','#f3e6c4'];y.it(x,0,z,ry);y.kutu(3,2.95,.12,'#5c3a1f',0,0,-.32);for(const k of [-1.5,0,1.5])y.kutu(.12,2.95,.7,AHS,k,0,0);for(let j=0;j<4;j++)y.kutu(3.1,.1,.72,AHS,0,.12+j*.93,0);for(let j=0;j<3;j++)for(const k of [-1,1])for(let m=0;m<7;m++){const X=k*.76-.55+m*.18;if(j===1&&k===1&&m>1&&m<6)continue;y.kutu(.14,.58+R()*.22,.42,C[Math.floor(R()*7)],X,.22+j*.93,.02,{r:[0,0,R()>.85?.14:0]})}y.kutu(3.2,.8,.2,r,0,2.98,.2);y.cik();const l=yaziLevha(`${sm} ${ad}`,3,.68,r,'#fff',96),N=yk(x,z,ry)(0,.32);l.position.set(N[0],3.38,N[1]);l.rotation.y=ry;sc.add(l)}

/* ================= BAĞDAT ================= */
const ISK=[{k:'b1',ad:'kırmızı',c:'#d9382f',x:-38,z:59,hx:-38,hz:56.4,n:'Karşı kıyıda'},{k:'b2',ad:'sarı',c:'#f2c02b',x:2,z:59,hx:2,hz:56.4,n:'Karşı kıyıda'},{k:'b4',ad:'yeşil',c:'#2f9a55',x:41,z:59,hx:41,hz:56.4,n:'Karşı kıyıda'},{k:'b3',ad:'mavi',c:'#2f6fd0',x:-16,z:34.4,hx:-16,hz:31.8,n:'Küçük adada'}];
const KUFAY=[29,16.6],SUY=-.62;
const bagSira=()=>BAGSIRA.every(k=>S.q[k])&&!dunyaBitti()?null:enAz(BAGSIRA); // Bağdat bitince yol Kudüs'ü gösterir
U3.yer.bagdat={sinir:[-60,-46,121,108],alan:[[-41,41,.6,13.2],[-24.4,-17.4,-41,1],[4.8,31.2,-29.4,-6],[15.9,20.1,-6.4,1]],yuk:(x,z)=>z>14.3?-.75:0,sira:bagSira,yolda:'Kudüs’e gitmek için durağa git',sis:'#f5d9a8',hava:{gok:['#ffe0ac','#a9d6e4','#3f97d2'],yarim:['#e6f1ff','#dcb380',1.6],gunes:['#ffe6b4',2.6],bulut:1,bulutR:'#b5b0b2'},
kur(sc){const y=new Yigin(),u=new Yigin(),T=new Dokulu(),S3=new Dokulu(),E=new Dokulu(),R=seeded(23);
  // ırmak yalnız kayıkla geçilir; yol ızgarasında kıyıdan kopuktur
  this.ozelYer=(x,z,g)=>x>-56&&x<56&&z>17&&z<57.4&&!!(g||this.mod&&this.mod.kayik);
  this.zemin(-220,220,-220,14.1,detay(new T3.MeshLambertMaterial({color:'#c6b27e'})),-.08);
  const tas=(a,b,cz,tx,ty)=>detay(new T3.MeshLambertMaterial({map:doku(512,512,c=>{c.fillStyle=a;c.fillRect(0,0,512,512);const Q2=seeded(8);for(let j=0;j<8;j++)for(let i=0;i<8;i++){c.fillStyle=`rgba(${Q2()>.5?'255,248,225':b},${.05+Q2()*.12})`;c.fillRect(i*64+1.5,j*64+1.5,61,61)}c.strokeStyle=cz;c.lineWidth=2;for(let i=0;i<=8;i++){ln(c,[i*64,0,i*64,512],cz,2);ln(c,[0,i*64,512,i*64],cz,2)}},[tx,ty])}),{temiz:1,parlak:.3});
  this.zemin(-75,75,-1.9,14.1,tas('#e4cda0','130,95,50','rgba(125,90,50,.28)',18.7,2));this.zemin(-27.3,-14.7,-60,-1.9,tas('#d9bd8c','115,80,40','rgba(110,75,40,.3)',1.6,7.3),.005);
  this.zemin(3.8,32.2,-35,-.5,detay(new T3.MeshLambertMaterial({map:doku(852,1035,(c,W2,H2)=>{const m=30,Q2=seeded(6);c.fillStyle='#dfc391';c.fillRect(0,0,W2,H2);for(let j=0;j<35;j++)for(let i=0;i<29;i++){c.fillStyle=`rgba(${Q2()>.5?'255,248,225':'130,95,50'},${.05+Q2()*.12})`;c.fillRect(i*m+1,j*m+1,m-2,m-2)}const X=14.2*m,Y=17*m;c.strokeStyle='#a8743c';c.lineWidth=9;c.strokeRect(X-11.6*m,Y-10*m,23.2*m,20*m);c.strokeStyle='#2fa0ae';c.lineWidth=5;c.strokeRect(X-11*m,Y-9.4*m,22*m,18.8*m);star(c,X,Y,6.6*m,8,.72,Math.PI/8,'rgba(168,116,60,.6)');star(c,X,Y,6*m,8,.72,Math.PI/8,'#ead2a2');star(c,X,Y,4.4*m,8,.66,0,'rgba(47,160,174,.55)');star(c,X,Y,3.8*m,8,.66,0,'#ead2a2')})}),{temiz:1,parlak:.45}),.008);
  // medrese: avluya bakan dört kanat ve ırmağa bakan ön yüz
  const kg=10/3;for(const s of [-1,1]){kanatB(T,S3,y,18+s*9,-30,0,3,kg,{d:4});kanatB(T,S3,y,18+s*9,-6,Math.PI,3,kg,{d:2.9});kanatB(T,S3,y,18+s*9,-.9,0,3,kg)}kanatB(T,S3,y,4,-18,Math.PI/2,7,24/7,{d:4});kanatB(T,S3,y,32,-18,-Math.PI/2,7,24/7,{d:4});
  for(const [x,z] of [[1.4,-3.45],[34.6,-3.45],[1.4,-32.6],[34.6,-32.6]])T.ekle(new T3.BoxGeometry(5.2,8.6,5.1),x,4.3,z,0,uvT);for(const x of [1.4,34.6]){y.kutu(5.3,.35,5.2,TGK,x,8.6,-3.45);for(let i=0;i<2;i++)y.ekle(kemerIci(1.5,1.9,2.9),'#5a4227',x,.6+i*4.3,-.87)}
  eyvanB(T,E,y,18,-30+.35,0,5);eyvanB(T,E,y,18,-.55,0,5.8,{arka:1});
  this.duvar.push([-1.6,4.4,-36,-.6,9.2],[31.6,37.6,-36,-.6,9.2],[4,32,-36,-30,9.2],[4,15.4,-6.2,-.6,9.2],[20.6,32,-6.2,-.6,9.2]);
  {const l=yaziLevha('Müstansıriye Medresesi',5.6,.8,'#1f6f7a','#fff',78);l.position.set(18,9.2,-.46);sc.add(l)}
  // avlu: havuz, ağaçlar, raflar, Harizmî levhası
  y.sil(2.5,2.6,.45,'#e0c594',18,0,-17,{k:8});y.sil(2.2,2.2,.05,'#5fc0c8',18,.42,-17,{k:8});y.sil(.3,.42,1,'#e7d0a0',18,0,-17,{k:8});y.sil(.8,.35,.22,'#e0c594',18,1,-17,{k:8});y.sil(.7,.7,.04,'#8fd8dc',18,1.2,-17,{k:8});this.engel.push({x:18,z:-17,r:2.6});
  for(const [x,z] of [[11,-23],[25,-23],[11,-11.4],[25,-11.4]]){portakalA(sc,this.agac,x,z,.85);this.engel.push({x,z,r:.7});y.kutu(1.7,.3,1.7,TGK,x,0,z);y.kutu(1.5,.32,1.5,'#8a6a48',x,0,z)}
  RAF.forEach((r,i)=>{rafB(sc,y,i);const yan=Math.abs(r[5])>1;this.engel.push({k:yan?[r[3]-.4,r[3]+.4,r[4]-1.5,r[4]+1.5]:[r[3]-1.5,r[3]+1.5,r[4]-.4,r[4]+.4]})});this.rafB=RAF.map(r=>{const l=yaziBalon(`${r[1]} ${r[0]}`,r[2],'#ffffff');l.position.set(r[3],4.7,r[4]);l.visible=false;sc.add(l);return l});this.rafK=RAF.map(r=>{const v=new Yigin(),N=yk(r[3],r[4],r[5])(.72,.1);for(let i=0;i<3;i++)v.kutu(.19,.76,.44,r[2],(i-1)*.21,0,0);v.kutu(.64,.06,.46,'#ffe09a',0,.36,.01);const m=v.ag(1);m.position.set(N[0],1.15,N[1]);m.rotation.y=r[5];m.visible=false;sc.add(m);return m});
  {const l=yaziLevha('0 1 2 3 4 5',2.1,.8,'#f6e8c6','#7a3f1e',84);l.position.set(9.6,1.75,-8.13);l.rotation.y=Math.PI;sc.add(l);y.kutu(2.3,1,.1,AHS,9.6,1.25,-8.05);for(const k of [-1,1])y.kutu(.1,1.5,.1,AHS,9.6+k,0,-8.05);this.engel.push({k:[8.5,10.7,-8.3,-7.8]})}
  // Kitapçılar Çarşısı
  [-38,-30,-22,-14].forEach((z,i)=>{evB(T,y,-27.2,z,Math.PI/2,8,7.6+(i%3)*1.1);evB(T,y,-14.8,z,-Math.PI/2,8,8.4-(i%2)*1.2);});evB(T,y,-27.2,-6,Math.PI/2,8,8);evB(T,y,-14.8,-6,-Math.PI/2,8,7.6);
  evB(T,y,-30.75,-1.88,0,7,8.02);evB(T,y,-8.15,-1.88,0,13,7.62);evB(T,y,-38.6,-1.86,0,8.4,7);evB(T,y,41.8,-1.86,0,8,8.4);[[-47,8,8.6],[-55.4,8.6,7.4],[-64,8.4,8.8],[50.2,8.6,7.2],[59,8.6,8.8],[67.6,8.4,7.6]].forEach(q=>evB(T,y,q[0],-1.86,0,q[1],q[2]));
  this.duvar.push([-75,-26.8,-44,-1.5,10],[-15.2,-1,-44,-1.5,10],[37.4,75,-20,-1.5,10]);
  for(const z of [-37,-29.6,-22.4,-15,-7.6])for(const s of [-1,1]){const x=-20.9+s*4.7;if(z===-7.6&&s>0)continue;kitapT(y,x,z,s*-Math.PI/2,R);this.engel.push({k:[x-.7,x+.7,z-1.5,z+1.5]})}
  // çarşının kapısı; ötesinde sokak sürer
  {T.ekle(sivriGovde(13,8.6,6.6,4.2,6.9,1.4),-21,0,-42,0,uvT);for(const s of [0,Math.PI]){E.ekle(sivriYuz(13,8.6,6.6,4.2,6.9),-21,0,s?-43.44:-41.96,s,(a,b)=>[a/13+.5,b/8.6]);const l=yaziLevha('Kitapçılar Çarşısı',5.2,.8,'#1f6f7a','#fff',88);l.position.set(-21,7.55,s?-43.5:-41.9);l.rotation.y=s;sc.add(l)}y.kutu(13.3,.4,1.8,TGK,-21,8.6,-42.7);for(const z of [-50,-58]){evB(T,y,-27.2,z,Math.PI/2,8,8,{duz:1});evB(T,y,-14.8,z,-Math.PI/2,8,7.4,{duz:1})}evB(T,y,-21,-66,0,16,9,{duz:1})}
  // ipte sallanan renkli bezler
  for(const z of [-33.5,-26,-18.5,-11]){y.kutu(11.6,.03,.03,'#5c3a1f',-21,6.2,z);for(let i=0;i<9;i++)y.ekle(new T3.ConeGeometry(.42,.75,3),['#c4433a','#e0a33a','#2f7f7a','#f3e6c4','#24508c'][i%5],-25.4+i*1.1,5.8,z,{r:[Math.PI,0,0],s:[1,1,.08]})}
  // çayhane köşesi
  {const x=-6.6,z=1.5;y.kutu(2.6,.85,.9,'#2f7f7a',x,0,z,{g:.2});y.kutu(2.8,.08,1.1,P.woodL,x,.85,z);y.sil(.26,.2,.2,'#c9922f',x-.6,.93,z,{k:14});y.sil(.3,.24,.6,'#d9a53f',x-.6,1.1,z,{k:16});y.top(.28,'#d9a53f',x-.6,1.7,z,{k:14,k2:8,t1:Math.PI/2});y.sil(.05,.05,.3,'#c9922f',x-.6,1.95,z,{k:8});for(let i=0;i<4;i++){y.sil(.12,.12,.02,'#fff',x+.1+i*.3,.94,z+.15,{k:12});y.sil(.055,.045,.15,'#b8501f',x+.1+i*.3,.95,z+.15,{k:10})}const l=yaziLevha('Çayhane',2.6,.62,'#7a3f1e','#ffe6a8',96);l.position.set(x,2.7,z+.62);sc.add(l);for(const k of [-1.25,1.25])y.kutu(.09,3.05,.09,AHS,x+k,0,z+.5);this.engel.push({k:[x-1.5,x+1.5,z-.7,z+.7]})}
  for(const [x,z] of [[-11.5,4.6],[-2,4.8]]){y.sil(.7,.7,.07,P.woodL,x,.62,z,{k:16});y.sil(.08,.1,.62,AHS,x,0,z,{k:8});for(let i=0;i<3;i++){const a=i*TAU/3+x;y.sil(.27,.24,.4,'#c98d58',x+Math.sin(a)*1.15,0,z+Math.cos(a)*1.15,{k:10});y.sil(.05,.04,.13,'#b8501f',x+Math.sin(a)*.4,.69,z+Math.cos(a)*.4,{k:8})}this.engel.push({x,z,r:1.4})}
  // kordon: korkuluk, hurma ağaçları, fenerler, banklar
  y.kutu(150,2,.7,TGK,0,-1.95,14.1,{g:.3});for(let i=0;i<38;i++){const x=-74+i*4;if(x>26&&x<32)continue;y.kutu(.42,1,.42,TG,x,0,14);if(x+4<=26||x>=32){y.kutu(4,.14,.26,TGK,x+2,.86,14);y.kutu(4,.12,.2,TGK,x+2,.3,14)}}
  for(let i=0;i<4;i++)y.kutu(4.6,.2,.6,TG,29,-.2-i*.2,14.4+i*.45);
  for(const [x,z] of [[-33,11],[-14,11.2],[1.4,11.2],[22,11],[37,10.6]]){const q=new Yigin();palmiye3(q,0,0,1.4);const m=q.ag(3,detay(new T3.MeshLambertMaterial({vertexColors:true}),{sallan:1}));m.position.set(x,0,z);sc.add(m);this.agac.push({m,x,z,s:.7});this.engel.push({x,z,r:.5});y.sil(.95,1.05,.24,TGK,x,0,z,{k:8})}
  for(const [x,z] of [[-25,11.6],[-7,11.8],[11.4,11.6],[33,3],[-13.6,1.2]]){fener(y,x,z);this.engel.push({x,z,r:.35})}for(const [x,z,r] of [[-29,12,Math.PI],[-3,12,Math.PI],[16,12,Math.PI],[25,1.2,0]]){bank(y,x,z,r);this.engel.push({k:[x-1,x+1,z-.4,z+.4]})}for(const [x,z] of [[14.8,.9],[21.2,.9],[8,.8],[29.6,.8]]){saksi(y,x,z);this.engel.push({x,z,r:.5})}
  otobus3(sc,-36,2,0,'HAVAALANI');this.kutuE(-40,-32,.6,3.4,4);
  // Dicle, ada ve iskeleler
  {const m=denizMat(false,undefined,[14.4,60.6]),p=new T3.PlaneGeometry(170,48,100,30);p.rotateX(-Math.PI/2);const a=new T3.Mesh(p,m);a.position.set(0,SUY,38);a.receiveShadow=true;sc.add(a);for(const s of [-1,1])this.zemin(s<0?-260:85,s<0?-85:260,14,62,m,SUY)}
  this.zemin(-260,260,60.6,240,detay(new T3.MeshLambertMaterial({color:'#a9ad6c'})),-.1);y.ekle(new T3.BoxGeometry(520,1.6,1.4),'#a8915f',0,-.9,60.8,{r:[.5,0,0]});
  y.top(1,'#c9b071',-16,-1.1,40.4,{k:24,k2:10,s:[8,1.55,5.6]});y.top(1,'#8fa85c',-16.4,-.9,41,{k:20,k2:8,s:[6,1.6,4]});this.engel.push({x:-13.4,z:40.4,r:5.4},{x:-18.6,z:40.4,r:5.4},{k:[-18.4,-13.6,33.4,40]});for(const [x,z,s] of [[-19,42,1.4],[-13.4,42.4,1.2],[-16.4,43.6,1.55]]){y.it(0,.3,0);palmiye3(y,x,z,s);y.cik()}y.kutu(2.6,2,2.2,'#e2c48f',-20.4,.2,40,{g:.2});y.kutu(3,.18,2.6,'#8a6540',-20.4,2.2,40);y.kutu(.8,1.4,.1,AHS,-20.4,.25,41.12);y.kutu(.8,1.4,.1,AHS,-20.4,.25,38.88);
  this.bez=ISK.map(q=>{y.kutu(4.6,.22,4.4,P.woodL,q.x,-.16,q.z+1.6);for(let i=0;i<8;i++)y.kutu(4.62,.03,.05,AHS,q.x,.06,q.z-.4+i*.55);for(const a of [-2.1,2.1])for(const b of [-.4,3.4])y.sil(.12,.14,1.7,AHS,q.x+a,-1.3,q.z+b,{k:8});
    for(const a of [-2,2]){y.sil(.06,.07,2.6,AHS,q.x+a,0,q.z+3,{k:8});y.sil(.06,.07,2.6,AHS,q.x+a,0,q.z+1.2,{k:8})}for(let i=0;i<8;i++)y.kutu(.56,.06,2.6,i%2?'#fff6df':q.c,q.x-1.96+i*.56,2.6,q.z+2.1,{r:[.1,0,0]});y.sil(.07,.09,5.4,'#f1ece0',q.x-2.1,0,q.z-.3,{k:8});y.top(.14,P.saf,q.x-2.1,5.5,q.z-.3,{k:8,k2:6});const g3=new T3.PlaneGeometry(2.3,1.35,10,1);g3.translate(1.15,0,0);const mt=new T3.MeshLambertMaterial({color:q.c,side:T3.DoubleSide});dalga(mt,'transformed.z+=sin(position.x*2.6-uZaman*4.)*.16*position.x*.5;');const b=new T3.Mesh(g3,mt);b.position.set(q.x-2.05,4.65,q.z-.3);sc.add(b);if(q.k!=='b3')this.engel.push({k:[q.x-2.7,q.x+2.7,58.2,66]});return b});
  // sazlar ve ördekler
  for(let i=0;i<70;i++){const s=i%2,x=-70+R()*140,z=s?58.8+R()*1.4:16+R()*.8;if(s&&ISK.some(q=>Math.abs(q.x-x)<3.6)||!s&&Math.abs(x-29)<5)continue;for(let k=0;k<4;k++)y.sil(.02,.045,1.1+R()*.8,k%2?'#8a9a4f':'#6f8442',x+R()*.7,SUY-.1,z+R()*.4,{k:5,r:[R()*.2-.1,0,R()*.2-.1]})}
  this.ordek=Array.from({length:7},(_,i)=>{const v=new Yigin(),b=i%3?'#f4efe2':'#8a6a4a';v.top(.26,b,0,.1,0,{k:10,k2:8,s:[.85,.75,1.35]});v.top(.15,i%3?'#f4efe2':'#2f7a4f',0,.42,.26,{k:9,k2:7});v.kap(.07,.14,i%3?'#f4efe2':'#2f7a4f',0,.28,.22);v.ekle(new T3.ConeGeometry(.06,.16,6),'#f2a93b',0,.4,.45,{r:[Math.PI/2,0,0]});v.ekle(new T3.ConeGeometry(.1,.2,5),b,0,.2,-.36,{r:[-1.9,0,0]});const m=v.ag(1);sc.add(m);return{m,x:-34+i*11,z:26+(i*7)%19,vx:.4,vz:.1,a:i}});
  // yelkenli bir kayık ve köprü
  {const v=new Yigin();v.kap(.8,4,'#7a4f2c',0,0,0,{r:[0,0,Math.PI/2],s:[.6,1,1.2]});v.sil(.07,.09,5,AHS,0,.2,0,{k:8});v.ekle(new T3.ConeGeometry(2.1,4.2,3),'#fff3d6',.1,2.9,.1,{s:[1,1,.05]});this.yelkenB=v.ag(1);sc.add(this.yelkenB)}
  for(const X of [-92,96]){u.kutu(7,.8,60,'#6f8f86',X,4.6,38);for(let i=0;i<5;i++)u.kutu(5,6,1.6,TGK,X,-1.4,16+i*11);for(const s of [-1,1])for(let i=0;i<5;i++){u.hal(5.4,.22,'#4f7f78',X+s*3.3,5.2,16+i*11,{r:[0,Math.PI/2,0],a:Math.PI,k:16});for(let k=-2;k<3;k++)u.kutu(.14,Math.sqrt(29-k*k*4),.14,'#4f7f78',X+s*3.3,5.2,16+i*11+k*2)}}
  // karşı kıyı ve şehir
  const mescit=(x,z,s)=>{u.kutu(17*s,8*s,15*s,TG,x,0,z,{g:.12});kubbeS(u,x,8*s,z,5.2*s,.05);for(const k of [-1,1])minareB(u,x+k*11*s,z-6*s,15*s)};mescit(20,92,1);mescit(-52,96,.9);mescit(-2,-74,1);
  {const RK=['#dcb983','#cfa66c','#e6cc9c','#c99c62'];for(let i=0;i<84;i++){const s=i%2,x=-130+R()*260,z=s?75+R()*52:-46-R()*70,w=6+R()*4;if(s&&(Math.abs(x-20)<19||Math.abs(x+52)<17)||!s&&(Math.abs(x+21)<15&&z>-77||Math.abs(x+2)<18&&z>-91))continue;yamacEv(u,x,z,0,w,4+R()*4.6,RK[i%4],i%7?i*3+1:i*3,0)}for(let i=0;i<22;i++)yamacEv(u,i%2?45+R()*66:-49-R()*60,-15-R()*26,0,7,5+R()*4,RK[i%4],i*3+1,0)}
  for(let i=0;i<44;i++){const x=-84+i*3.9+R()*2;if(ISK.some(q=>Math.abs(q.x-x)<3.4))continue;palmiye3(u,x,64+R()*7,1.3+R()*.8)}for(let i=0;i<14;i++)palmiye3(u,-90+R()*180,-44-R()*30,1.6+R()*.6);for(let i=0;i<30;i++){const x=-100+R()*200,z=62.4+R()*10;if(ISK.some(q=>Math.abs(q.x-x)<4))continue;u.top(.6+R()*.8,i%2?'#6f9a3f':'#5f8a36',x,0,z,{k:8,k2:6,s:[1.4,.8,1.2]})}
  for(const [x,z,ry,h,k] of [[1.4,-.84,0,5.2,2],[34.4,-.84,0,5.4,3],[-13.6,-1.7,0,3.4,4]])sarmasik(y,x+1.7,z,ry,h,['#c43d86','#d9559b','#e27ab2','#b8327a'],k);
  const tm=detay(new T3.MeshLambertMaterial({map:tugDoku()}));sc.add(T.ag(tm,3),S3.ag(detay(new T3.MeshLambertMaterial({map:yuzKD()}),{temiz:1})),E.ag(detay(new T3.MeshLambertMaterial({map:yuzED()}),{temiz:1})),y.ag(3,MATT),u.ag(0,MATT),dipGolge(this.engel.filter(e=>(e.k?e.k[3]:e.z)<14),()=>0));this.guvB=guvercinler(sc,14,[-30,13,5,9.6],14,[6,24,24,15]);
  // kitaplar ve kayık
  this.kitB=RAF.map(r=>{const m=ucanKitap(r[2]);m.visible=false;sc.add(m);return m});
  if(!this.elKB){this.elKB=RAF.map(r=>{const m=ucanKitap(r[2]);m.kn[0].rotation.z=-.25;m.kn[1].rotation.z=.25;m.rotation.x=.45;m.position.set(0,.98,.46);m.visible=false;this.yav.gov.add(m);return m})}
  this.kufa=kufaYap();sc.add(this.kufa);{const v=new Yigin();v.sil(.045,.045,2.5,P.woodL,0,-1.2,0,{k:8});v.kutu(.34,.62,.06,P.woodL,0,-1.6,0);this.kurekB=v.ag(1);sc.add(this.kurekB)}
  const K=(id,x,z,a)=>{this.koy(id,x,z,a);this.engel.push({x,z,r:.5})};K('bag_meryem',12.6,3.6,-.2);K('kasim',26.4,11.6,-.9);for(const q of ISK)this.koy(q.k,q.x+.4,q.z+(q.k==='b3'?.5:.7),Math.PI);
  this.bagli=Array.from({length:16},(_,i)=>i%3?{d:i%2?1:-1,x:-38+R()*76,z:[8.6,9.8,5.8][i%3]+R()*.6,v:.8+R()*.5,k:0}:{d:i%2?1:-1,z:-38+R()*36,x:-20.9+(i%2?1.7:-1.7),v:.7+R()*.4,k:0,s:1});this.yer.bagdat.kal=new Kalabalik(sc,16,BAGHALK)},
adim(dt,t,can){if(Q&&Q.id==='bag-kitap'&&can)Kitap3.tik(dt,t)},
oynat(dt,t){const K=this.kisi,y=this.yav,c=this.pus,M=this.mod,H=this.yer.bagdat.kal,su=M&&M.kayik;this.guvB(dt,t,y.x,y.z);
  this.bagli.forEach((h,i)=>{const A=h.s?'z':'x',[a,b]=h.s?[-39,-1]:[-39,39];h[A]+=h.d*h.v*dt;if(h[A]>b)h.d=-1;if(h[A]<a)h.d=1;const yak=Math.hypot(h.x-y.x,h.z-y.z)<1.3?.9:0;h.k=lerp(h.k,yak,1-Math.pow(.1,dt));if(h.s)H.koy(i,h.x+h.k,h.z,h.d>0?0:Math.PI);else H.koy(i,h.x,h.z-h.k,h.d>0?Math.PI/2:-Math.PI/2)});H.bitir();
  // kitap görevi
  const D=Q&&Q.id==='bag-kitap'?Q.data:null;this.kitB.forEach((m,i)=>{const q=D&&D.k[i],g3=!!(q&&!q.al);m.visible=g3;if(g3){m.position.set(q.x,1.15+Math.sin(t*2.2+i)*.2+q.h,q.z);m.rotation.y=t*.7+i;const f=Math.sin(t*(q.h>0?17:6)+i)*.55+.25;m.kn[0].rotation.z=-f;m.kn[1].rotation.z=f}});
  const el=D&&D.s?D.s[D.n]:-1;this.elKB.forEach((m,i)=>m.visible=i===el);if(el>=0)y.kol.forEach((k,i)=>{k.rotation.x=-1.15;k.rotation.z=i?-.12:.12});this.rafB.forEach(l=>{l.visible=el>=0&&!UI.top()&&y.z<-3;if(l.visible)l.boy(.85)});this.rafK.forEach((m,i)=>m.visible=!!(D&&D.s&&D.s.indexOf(i)<D.n)||!D&&!!S.q['bag-kitap']);
  // iskeledekiler ve kayık
  for(const q of ISK)K[q.k].kok.position.y=.08;const B=this.kufa,bob=Math.sin(t*1.5)*.05;if(su){const w=M.durum();B.position.set(y.x,SUY+.36+bob,y.z);B.rotation.set(Math.sin(t*1.2)*.02,w.don,Math.cos(t*1.4)*.02);const f=B.position.y-.06,s=Math.sin(y.a),k=Math.cos(y.a),ks=K.kasim;y.kok.position.set(y.x+s*.25-k*.5,f,y.z+k*.25+s*.5);y.bacak.forEach(b=>b.rotation.x=0);y.gov.position.y=0;
    ks.kok.position.set(y.x+k*.8,f,y.z-s*.8);ks.kok.rotation.y=y.a;const e=Math.sin(t*(1.4+(y.v||0)*2.6));ks.kol[0].rotation.x=-1.1+e*.35;ks.kol[1].rotation.x=-1+e*.35;ks.gov.rotation.x=.06+e*.05*(y.v||0);this.kurekB.position.set(y.x+k*1.45+s*.3,f+.75,y.z-s*1.45+k*.3);this.kurekB.rotation.set(e*.45,y.a,.5,'YXZ');
    c.x=y.x+s*1.15+k*.15;c.z=y.z+k*1.15-s*.15;c.kok.position.set(c.x,f,c.z);c.kok.rotation.y=y.a+.4;B.sp.forEach((m,i)=>m.visible=i>=w.n)}
  else{B.position.set(KUFAY[0],SUY+.36+bob,KUFAY[1]);B.rotation.set(0,t*.05,0);B.sp.forEach(m=>m.visible=true);this.kurekB.position.set(KUFAY[0]+1,.55+bob,KUFAY[1]);this.kurekB.rotation.set(0,0,-.5)}
  for(const o of this.ordek){const dx=o.x-y.x,dz=o.z-y.z,d=Math.hypot(dx,dz);if(su&&d<6){o.vx=dx/d*3;o.vz=dz/d*3}else{o.vx=lerp(o.vx,Math.sin(t*.2+o.a*2)*.7,dt);o.vz=lerp(o.vz,Math.cos(t*.23+o.a)*.4,dt)}const nx=clamp(o.x+o.vx*dt,-60,60),nz=clamp(o.z+o.vz*dt,18.5,56);if(Math.hypot((nx+16)/9,(nz-39.4)/7.4)>1){o.x=nx;o.z=nz}else{o.x+=(o.x<-16?-1:1)*dt}o.m.position.set(o.x,SUY+.05+Math.sin(t*2+o.a)*.04,o.z);o.m.rotation.y=Math.atan2(o.vx,o.vz)}
  this.yelkenB.position.set(((t*1.5+60)%190)-95,SUY+.2+Math.sin(t)*.05,49);this.yelkenB.rotation.x=Math.sin(t*.8)*.03},
hedef(){const K=this.kisi,y=this.yav;if(Q&&!BAGSIRA.includes(Q.id))return{x:DURAKB[0],z:DURAKB[1],hale:1};
  if(Q&&Q.id==='bag-kitap'){const D=Q.data;if(!D.s){const L=D.k.filter(q=>!q.al).sort((a,b)=>Math.hypot(a.x-y.x,a.z-y.z)-Math.hypot(b.x-y.x,b.z-y.z))[0];return L?{x:L.x,z:L.z,hale:1}:null}if(y.z>-7)return{x:18,z:-9.6,hale:1};if(D.yan||Game.t-D.t0>16){const r=RAF[D.s[D.n]],N=yk(r[3],r[4],r[5])(0,1.3);return{x:N[0],z:N[1],hale:1}}return null}
  const id=Q?Q.id:bagSira();if(!id)return{x:DURAKB[0],z:DURAKB[1],hale:1};const k=K[VEREN[id]];return{x:k.x,z:k.z,k,un:1}}};
{const s=U3.sec;U3.sec=function(id){s.call(this,id);if(this.elKB)this.elKB.forEach(m=>m.visible=false)}}

/* ---- Uçan kitaplar: yakala, sorusunu oku, doğru rafa koy ---- */
const Kitap3={async talk(){const id='bag-kitap';if(Q&&Q.id===id)return say('bag_meryem',Q.data.s?'Kitapları <b>medresenin avlusundaki</b> raflara koyalım.':'Kitaplar kanat çırpıyor! Üstlerine koş, yakala.');
    if(!S.q[id])await talk('bag_meryem','Çok eskiden Bağdat’ta <b>Beytü’l-Hikme</b> vardı, yani <b>Bilgelik Evi</b>. İçi kitap doluydu!','Rüzgâr benim kitaplarımı da uçurdu. Yakalamama yardım eder misin?');else await say('bag_meryem','Rüzgâr kitapları yine uçurdu! Yakalayalım mı?');
    if(await begin(id,'bag_meryem','Uçan kitapları yakala: <b>0 / 5</b>',{k:KYER.map((q,i)=>({x:q[0],z:q[1],kac:i%2?1:0,vx:0,vz:0,h:0,al:0}))}))toast('Kitapların üstüne koş!')},
  tik(dt){const D=Q.data,y=U3.yav;if(D.s)return;for(const c of D.k){if(c.al)continue;const dx=c.x-y.x,dz=c.z-y.z,d=Math.hypot(dx,dz);
      if(d<1.05&&c.h<.9){c.al=1;Snd.pick();const n=D.k.filter(q=>q.al).length;if(n<5)objective(`Uçan kitapları yakala: <b>${n} / 5</b>`);else{Snd.good();D.s=shuffle([0,1,2,3,4]);D.n=0;this.yaz();toast('Beş kitap da elinde! Şimdi <b>avludaki raflara</b>.',4200)}return}
      if(d<3&&c.kac>0&&c.h<=0){c.kac--;const a=Math.atan2(dz,dx)+(Math.random()-.5)*1.2;c.vx=Math.cos(a)*4.4;c.vz=Math.sin(a)*4.4;c.vy=3.6;Snd.tone(520,0,.16,.04,'triangle',820)}
      if(c.vy!==undefined){c.h+=c.vy*dt;c.vy-=7*dt;const nx=c.x+c.vx*dt,nz=c.z+c.vz*dt;if(U3.serbest(nx,c.z))c.x=nx;else c.vx*=-1;if(U3.serbest(c.x,nz))c.z=nz;else c.vz*=-1;if(c.h<=0){c.h=0;c.vy=undefined}}}},
  yaz(){const D=Q.data;D.t0=Game.t;D.yan=0;objective(`${kac(D.n,5)}<br><b>“${RAF[D.s[D.n]][6]}”</b><br>Bu kitap hangi rafa?`)},
  async raf(i){const D=Q&&Q.id==='bag-kitap'&&Q.data;if(!D||!D.s)return say('pusula',`Bu raf <b>${RAF[i][0]}</b> rafı. ${RAF[i][7]}`);const r=RAF[D.s[D.n]];
    if(D.s[D.n]!==i){Q.miss++;D.yan=1;Snd.hint();return say('bag_meryem',`Burası <b>${RAF[i][0]}</b> rafı. Kitap ise şunu soruyor: “${r[6]}”`)}
    Snd.good();D.n++;if(D.n<5){this.yaz();toast(r[7],4600);return}await say('bag_meryem',`${r[7]} Bütün kitaplar yerinde. <b>Şükran!</b> Teşekkür ederim!`);await finish('bag-kitap')}};

/* ---- Kufa ile Dicle: dört komşuya hurma götür ---- */
const Kufa3={async talk(){const id='bag-kufa';if(!S.q[id])await talk('kasim','Bu yuvarlak kayığın adı <b>kufa</b>. Sepet gibi örülür, suda döne döne gider!','Komşularımıza <b>hurma ikram</b> edeceğiz. Dümene geçer misin?');else await say('kasim','Komşulara yine hurma götürelim mi?');if(!await begin(id,'kasim','Komşulara hurma götür'))return;if(await this.oyna())await finish(id);else await sonra('kasim')},
  soru(n){const kar=(d,L)=>{const O=[d,...shuffle(L.filter(q=>q!==d&&q>0)).slice(0,2)];return shuffle(O)};if(n===2){const a=S.kolay?2:3+rnd(2),b=S.kolay?2+rnd(3):3+rnd(3);return{q:`<b>${a*b} hurmayı</b> ${a} çocuğa <b>eşit</b> paylaştıracağım. Her birine kaç hurma düşer?`,d:b,o:kar(b,[b+1,b-1,a*b-a,b+2]),h:`Birer birer dağıtalım: ${a} kere kaç, <b>${a*b}</b> eder?`}}
    const [a,b]=S.kolay?[[2,2],[2,3],0,[3,2]][n]:[[2+rnd(2),5],[3+rnd(3),4],0,[4+rnd(3),pick([5,6,10])]][n];return{q:`<b>${a} tabak</b> hazırladım. Her tabağa <b>${b} hurma</b> koyacağım. Kaç hurma gerekir?`,d:a*b,o:kar(a*b,[a*b+b,a*b-b,a+b,a*b+2]),h:`Tabak tabak sayalım: <b>${Array(a).fill(b).join(' + ')}</b>`}},
  oyna(){const y=U3.yav,K=U3.kisi,g0=[y.x,y.z,y.a,U3.yaw],L=shuffle([0,1,2,3]);let n=0,sor=0,son=0,don=0,guc=0,tm=0,uy=-1,ilk=1;const self=this,q=()=>ISK[L[n]],goster=b=>bas3(`${kac(n,4)}<br>${b||`${q().n}, <b>${q().ad} bayraklı</b> iskeleye git`}`);
    return U3.bolum({kayik:1,yuru:1,D:11.5,Y:5.6,hiz:()=>son?.01:2+guc*6.4,ipucu:`<span>${g('MOVE')} Kayığı sür</span>`,durum:()=>({n,don,son,h:son?null:[q().hx,q().hz]}),
      init(){y.x=KUFAY[0];y.z=19;y.a=0;U3.yaw=Math.PI;U3.kp=null;U3.izT=0;U3.son=null;Game.fade=1;goster()},tikla:p=>U3.yere(p),
      hedef:()=>!son&&tm>7?{x:q().hx,z:q().hz,hale:1}:null,
      async var(){const i=q(),k=K[i.k],s=self.soru(n);sor=1;Game.path=null;Snd.pick();{const mx=(y.x+k.x)/2,mz=(y.z+k.z)/2,s2=Math.abs(aci(Math.PI/2,U3.yaw))<Math.PI/2?1:-1;this.kam=()=>[mx+s2*5.4,3.5,mz-4.6,mx,-1.1,mz]}let m=ilk?'Hoş geldiniz! '+s.q:s.q;ilk=0;while(true){const c=await choose(i.k,m,s.o.map(String));if(s.o[c]===s.d)break;if(Q)Q.miss++;Snd.hint();m=s.h}
        Snd.good();this.kam=null;U3.kp=null;Game.fade=.6;n++;tm=0;uy=-1;sor=0;if(n===4){son=.01;bas3(`${kac(4,4)}<br>Bütün komşular sevindi!`)}else{goster();toast(['<b>Şükran!</b> Arapça “teşekkürler” demek.','<b>Selamün aleyküm</b>, güle güle!','Paylaşınca hurma daha tatlı!'][n-1],3400)}},
      tik(dt,t){if(sor)return;tm+=dt;guc=lerp(guc,(y.v||0)>.15||Input.x||Input.y||Game.path?1:0,1-Math.pow(.25,dt));don+=dt*(.12+(y.v||0)*.75);
        // ırmak hafifçe güneydoğuya akar
        if(!son&&(y.v||0)>.1&&U3.serbest(y.x+.5*dt,y.z))y.x+=.5*dt;
        if(son){son+=dt;if(son>2.4){son=-1e9;this.bit(true)}return}
        const e=ISK.findIndex(i=>Math.hypot(i.hx-y.x,i.hz-y.z)<2.7);if(e===L[n])this.var();else if(e>=0&&uy!==e){uy=e;Snd.hint();toast(`Bu bayrak <b>${ISK[e].ad}</b>. Biz <b>${q().ad}</b> bayrağı arıyoruz.`,2800)}},
      kapat(){[y.x,y.z,y.a,U3.yaw]=g0;U3.pus.x=y.x-1;U3.pus.z=y.z-.6;U3.kp=null;U3.son=null;U3.izT=0;U3.kon=null;Game.path=null;Game.fade=1}})}};

SCN.bagdat=()=>{U3.sec('bagdat');const E=[U3.kisiEnt('bag_meryem',()=>Kitap3.talk()),U3.kisiEnt('kasim',()=>Kufa3.talk())];
  RAF.forEach((r,i)=>{const N=yk(r[3],r[4],r[5])(0,1.1);E.push({x:N[0],z:N[1],r:2,raf:i,label:()=>Q&&Q.id==='bag-kitap'&&Q.data.s?`${r[0]} rafına koy`:`${r[0]} rafına bak`,act:()=>Kitap3.raf(i)})});
  E.push({x:9.6,z:-9.4,r:1.7,label:'Sayılara bak',act:()=>say('pusula','<b>El-Harizmî</b> Bağdat’ta sayıları ve <b>sıfırı</b> anlattı. “Algoritma” sözü onun adından gelir!')},{x:18,z:2.4,r:2.1,label:'Medreseye bak',act:()=>say('pusula','Müstansıriye Medresesi <b>800 yaşında</b>! Kocaman bir kütüphanesi vardı.')},{x:-21,z:-40,r:2.4,label:'Çarşıya bak',act:()=>say('pusula','Bağdatlılar cuma günleri buraya <b>kitap</b> bakmaya gelir.')},{x:-6.6,z:3.2,r:1.5,label:'Çaya bak',act:()=>say('pusula','Irak’ta çay, bizimki gibi <b>ince belli</b> küçük bardakta içilir.')},{x:-20,z:12.4,r:2,label:'Dicle’ye bak',act:()=>say('pusula','Bu ırmak <b>Dicle</b>! Türkiye’de doğar, buraya kadar akar.')},
   {x:DURAKB[0],z:DURAKB[1],r:2.4,label:'Yolculuğa çık',oto:1,act:otobusSor(['Uçakla Kudüs’e, Gazze’ye',()=>ucakla('kudus','bagdat')],['Uçakla Şam’a',()=>ucakla('sam','bagdat')],['Uçakla İstanbul’a',()=>ucakla('istanbul','bagdat')],['Uçakla Semerkant’a',()=>ucakla('semerkant','bagdat')],['Uçakla Medine’ye',()=>ucakla('medine','bagdat')])});
  return U3.sahne({city:1,yon:-.42,start:[2,8.6],at:{gemi:[2,8.6]},ents:E})};
/* seyahat defteri: uçak sayfasına Bağdat da eklenir */
{const b=Menu.book;Menu.book=function(...a){b.apply(this,a);const p=UI.top(),h=p&&[...p.el.querySelectorAll('h3')].find(q=>q.textContent==='Tokyo');if(!h)return;h.textContent='Tokyo ve Bağdat';h.nextElementSibling.insertAdjacentHTML('beforeend',BAGSIRA.map(id=>`<div class="sl ${S.q[id]?'has':''}"><span>${S.q[id]?QUESTS[id].i:'·'}</span><em>${QUESTS[id].t}</em></div>`).join(''))}}
