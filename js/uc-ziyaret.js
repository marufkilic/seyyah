'use strict';
/* Mekke ve Medine'nin ziyaret yerleri: Arafat, Hira (Mekke'den), Uhud, Kuba, Kıbleteyn (Medine'den). Otobüsle gidilir.
   Peygamberler ve sahabiler çizilmez, kabir gösterilmez; ibadetin karşılığı altın değildir. Ayetin metni bilgisayara okutulmaz.
   Yönler: -z kuzeydir (yalnız Kuba'da -z kıble yönüdür). */
const ARFSIRA=['arf-cadir','arf-dua'],HIRSIRA=['hir-oku'],UHUSIRA=['uhu-soz','uhu-selam'],KUBSIRA=['kub-ayak','kub-namaz'],KIBSIRA=['kib-yon'];
Object.assign(VEREN,{'arf-cadir':'arf_salman','arf-dua':'arf_safiye','hir-oku':'hir_salih','uhu-soz':'uhu_enes','uhu-selam':'uhu_dede','kub-ayak':'kub_nuri','kub-namaz':'kub_zehra','kib-yon':'kib_idris'});
Object.assign(CITYQ,{arafat:ARFSIRA,hira:HIRSIRA,uhud:UHUSIRA,kuba:KUBSIRA,kibleteyn:KIBSIRA});
Object.assign(CITYN,{arafat:'ARAFAT',hira:'HİRA',uhud:'UHUD',kuba:'KUBA',kibleteyn:'KIBLETEYN'});
MSIRA.push(...ARFSIRA,...HIRSIRA);for(const q of ARFSIRA)MYER[q]='arafat';MYER['hir-oku']='hira';Object.assign(MAD,{arafat:'Arafat’a',hira:'Hira’ya'});
MEDSIRA.push(...UHUSIRA,...KUBSIRA,...KIBSIRA);
const MEDYER={'uhu-soz':'uhud','uhu-selam':'uhud','kub-ayak':'kuba','kub-namaz':'kuba','kib-yon':'kibleteyn'},MEDAD={medine:'Medine’ye',uhud:'Uhud’a',kuba:'Kuba’ya',kibleteyn:'Kıbleteyn’e'};
const medYolda=id=>id?`${MEDAD[MEDYER[id]||'medine']} gitmek için otobüse bin`:'Semerkant’a uçmak için Medine’deki durağa git';
U3.yer.medine.yolda=id=>id?medYolda(id):'Semerkant’a uçmak için durağa git';
{const h=U3.yer.medine.hedef;U3.yer.medine.hedef=function(){const id=Q?Q.id:medSira();return MEDYER[id]?{x:DURAK3[0],z:DURAK3[1],hale:1}:h.call(this)}}
/* yol: önce bulunulan yerin yapılmamış görevleri, sonra Mekke ya da Medine'nin sırası */
const ziySira=(L,genel)=>()=>L.find(k=>!S.q[k])||genel();
const ziyHedef=(L,dur,ozel)=>function(){const y=this.yav,yk=(x,z)=>Math.hypot(y.x-x,y.z-z),D={x:dur[0],z:dur[1],hale:1};if(Q)return L.includes(Q.id)?ozel.call(this,Q.data,yk):D;const id=this.yer[this.simdi].sira(),k=id&&this.kisi[VEREN[id]];return k?{x:k.x,z:k.z,k,un:1}:D};
Object.assign(VAR,{
 mina:'Burası <b>Mina</b>. Hacılar burada çadırlarda kalır.',
 arafat:'Burası <b>Arafat</b>. Hacılar Kurban Bayramı’ndan bir gün önce burada toplanır.',
 hira:'<b>Hira</b> mağarasının önündeyiz! Aşağıdaki şehir <b>Mekke</b>.',
 uhud:'Şu kızıl dağ <b>Uhud</b>. Peygamberimiz (s.a.s.) onu çok severdi.',
 kuba:'Burası <b>Kuba Mescidi</b>: İslam’ın <b>ilk mescidi</b>!',
 kibleteyn:'Burası <b>Kıbleteyn</b> Mescidi. Adı “<b>iki kıble</b>” demek.'});
Object.assign(QUESTS,{
 'arf-cadir':{t:'Kayıp çadırlar',i:'⛺',learn:['b:arafat'],fact:'Arafat’ta her ülkeden hacı bir araya gelir. Hepsi kardeştir.'},
 'arf-dua':{t:'Arafat’ta dua',i:'🤲',iy:()=>'🤍 Arafat’ta bir dua',learn:['b:vakfe'],fact:'Haccın en önemli bölümü Arafat’ta durup dua etmektir. Buna “vakfe” denir.'},
 'hir-oku':{t:'İlk kelime',i:'📖',learn:['b:ilk'],fact:'Kur’an’ın ilk inen ayeti Alak suresindedir: “Yaratan Rabbinin adıyla oku!”'},
 'uhu-soz':{t:'Okçular Tepesi',i:'🏹',learn:['b:okcu'],fact:'Söz verince yerinde dururuz. Uhud’da tepeden erken inilince Müslümanlar zor duruma düştü.'},
 'uhu-selam':{t:'Uhud şehitlerine selam',i:'🌿',iy:()=>'🤍 Uhud şehitlerine selam verdin',learn:['b:hamza'],fact:'Peygamberimiz (s.a.s.) “Uhud bizi sever, biz de onu severiz” buyurdu.'},
 'kub-ayak':{t:'Ayakkabı çiftleri',i:'👟',learn:['b:kuba'],fact:'Kuba Mescidi, İslam’ın ilk mescididir. Yapımında Peygamberimiz (s.a.s.) de çalıştı.'},
 'kub-namaz':{t:'Kuba’da iki rekât',i:'🕌',iy:()=>'🤍 Kuba’da iki rekât namaz',learn:['b:cuma'],fact:'Peygamberimiz (s.a.s.) cumartesi günleri Kuba’ya gelir, namaz kılardı.'},
 'kib-yon':{t:'İki kıble',i:'🧭',learn:['b:ikikible'],fact:'Müslümanlar önce Kudüs’e doğru namaz kılardı. Sonra Allah’ın emriyle Kâbe’ye döndüler.'}});
Object.assign(FACTS,{
 'b:arafat':{q:'Hacılar bayramdan bir gün önce nerede toplanır?',a:'Arafat’ta',w:['Uhud’da','Kuba’da'],h:'Bembeyaz çadırların olduğu ova.'},
 'b:vakfe':{q:'Arafat’ta durup dua etmeye ne denir?',a:'Vakfe',w:['Tavaf','Sa’y'],h:'“Durmak” demektir.'},
 'b:ilk':{q:'İlk inen ayetler nerede geldi?',a:'Hira mağarasında',w:['Kuba Mescidi’nde','Arafat’ta'],h:'Nur Dağı’nın tepesindedir.'},
 'b:okcu':{q:'Söz verince ne yaparız?',a:'Sözümüzde dururuz',w:['Sıkılınca bırakırız','Unuturuz'],h:'Okçular Tepesi’ni hatırla.'},
 'b:hamza':{q:'Hz. Hamza nerede şehit oldu?',a:'Uhud’da',w:['Hira’da','Mina’da'],h:'Medine’nin kuzeyindeki kızıl dağ.'},
 'b:kuba':{q:'İslam’ın ilk mescidi hangisidir?',a:'Kuba Mescidi',w:['Ayasofya','Kıbleteyn Mescidi'],h:'Medine’nin yakınındadır.'},
 'b:cuma':{q:'Peygamberimiz Kuba’ya hangi gün giderdi?',a:'Cumartesi',w:['Pazartesi','Çarşamba'],h:'Cumadan sonraki gün.'},
 'b:ikikible':{q:'Müslümanların ilk kıblesi neresiydi?',a:'Mescid-i Aksâ',w:['Uhud Dağı','Hira'],h:'Kudüs’tedir.'}});
Object.assign(CAST,{
 arf_salman:{name:'Görevli Salman',skin:'#b97a50',hair:'#1f1815',hs:'cap',cap:'#2f8f6a',top:'#f2efe4',vest:'#2f8f6a',pants:'#d8d2c0',beard:'#1f1815'},
 arf_safiye:{name:'Safiye Teyze',skin:'#e5b187',hair:'#f4f1e6',hs:'scarf',top:'#dfe6ea',pants:'#c9d3d9',skirt:1},
 arf_tr:{name:'Osman Dede',skin:'#e0a880',hair:'#eeeae0',hs:'short',top:'#fbfaf5',pants:'#f0eee6',skirt:1,beard:'#eeeae0'},
 arf_id:{name:'Dewi Teyze',skin:'#c98f62',hair:'#ffffff',hs:'scarf',top:'#f4f2ec',pants:'#e8e5da',skirt:1},
 arf_ng:{name:'Musa Amca',skin:'#6b4630',hair:'#15100d',hs:'short',top:'#fbfaf5',pants:'#f0eee6',skirt:1,beard:'#15100d'},
 hir_salih:{...CAST.salih},
 uhu_enes:{name:'Enes Ağabey',skin:'#c98f62',hair:'#1f1815',hs:'short',top:'#4f7f9a',pants:'#3a4650'},
 uhu_dede:{name:'Mustafa Dede',skin:'#cf9a6c',hair:'#f0ece2',hs:'cap',cap:'#ffffff',top:'#d9cdb0',pants:'#cbbd9c',skirt:1,beard:'#f0ece2'},
 uhu_ali:{name:'Ali',kid:1,skin:'#d3a075',hair:'#241812',hs:'boy',top:'#e0703a',pants:'#3f5a6f'},
 uhu_selma:{name:'Selma',kid:1,skin:'#e8bd92',hair:'#c45a7a',hs:'scarf',top:'#c45a7a',pants:'#7a4a6a',skirt:1},
 kub_nuri:{name:'Nuri Amca',skin:'#c98f62',hair:'#f4efe2',hs:'cap',cap:'#f4efe2',top:'#6f8f7a',pants:'#4c5a50',mous:1},
 kub_zehra:{name:'Zehra Teyze',skin:'#e5b187',hair:'#5a7fa0',hs:'scarf',top:'#5a7fa0',pants:'#4a6a88',skirt:1},
 kib_idris:{name:'İdris Amca',skin:'#b97a50',hair:'#2a1d17',hs:'cap',cap:'#ffffff',top:'#efe9da',pants:'#d8cfb8',skirt:1,beard:'#3a2a20',glasses:1}});

/* ---------- Ortak parçalar ---------- */
const MEDYER_YER=['arafat','hira','uhud','kuba','kibleteyn'];
const ZHAVA={gok:['#fbe6bd','#b4dbe8','#5aa6d6'],yarim:['#f3f6ff','#d9b98a',1.55],gunes:['#fff0cc',2.5],bulut:1};
/* yerinde duran hacılar: [x,z,yön]; yükseklik yerden alınır */
function durgun(sc,L){const G=HACI.map(p=>haciGeo(p)),B=G.map(()=>[]);L.forEach((q,i)=>B[(i*5+(i/6|0))%6].push(q));G.forEach((g3,k)=>{const m=new T3.InstancedMesh(g3,MAT,B[k].length);B[k].forEach(([x,z,a],i)=>{const s=.92+(i*7%5)*.03;_m.compose(_v.set(x,YUK(x,z),z),_q.setFromEuler(_e.set(0,a,0)),new T3.Vector3(s,s,s));m.setMatrixAt(i,_m)});m.castShadow=true;m.frustumCulled=false;sc.add(m)})}
/* yumuşak tepe yüzeyi */
function tepe3(sc,cx,cz,R,yuk,renk,koyu){const n=44,q=new T3.PlaneGeometry(R*2+4,R*2+4,n,n);q.rotateX(-Math.PI/2);q.translate(cx,0,cz);const p=q.attributes.position,c=[],A=new T3.Color(renk),B=new T3.Color(koyu),K=new T3.Color(),S2=seeded(5);for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),h=yuk(x,z);p.setY(i,h<.02?-.12:h);K.copy(A).lerp(B,S2()*.6);c.push(K.r,K.g,K.b)}q.setAttribute('color',new T3.Float32BufferAttribute(c,3));q.computeVertexNormals();const m=new T3.Mesh(q,new T3.MeshLambertMaterial({vertexColors:true}));m.receiveShadow=true;sc.add(m)}
const levha3=(sc,t,w,h,x,yy,z,r=0,zem='#2f6b4c',ren='#ffe6a8')=>{const l=yaziLevha(t,w,h,zem,ren,104);l.position.set(x,yy,z);l.rotation.y=r;sc.add(l);return l};
/* kişiyi bir noktaya yürüt; vardıysa true */
const kisiYuru=(k,x,z,dt,v=3.2)=>{const a=x-k.x,b=z-k.z,L=Math.hypot(a,b);if(L<.12){k.yv=0;return true}const h=Math.min(L,v*dt);k.x+=a/L*h;k.z+=b/L*h;k.a+=aci(k.a,Math.atan2(a,b))*(1-Math.pow(.004,dt));k.yv=1;k.faz=(k.faz||0)+h*2.6;return false};
/* kısa durgun sahne: kamera bakar, süre dolunca biter */
const bakis=(sn,kam,o={})=>{let u=0;return U3.bolum({kam:()=>kam(Math.min(1,u/sn)),ipucu:'<span>🤍</span>',durum:()=>({bakis:1}),init(){U3.kp=null;Game.fade=1;o.init&&o.init.call(this)},tik(dt){u+=dt;if(u>=sn)this.bit(true)},kapat(){U3.kp=null;Game.fade=1;o.kapat&&o.kapat()}})};
/* “Sonra” denirse görev bitmez, eski görev yazısı geri gelir */
const ziyBol=async f=>{const o=Q&&Q.obj,r=await f();if(!r&&Q)objective(o);return r};
const ziyDua=async(who,soru,yer,a,kam,sonraki='')=>{const y=U3.yav,c=await choose(who,soru,DUALAR.map(v=>v[0]));let u=0;return U3.bolum({el:1,kam,ipucu:'<span>🤲</span>',durum:()=>({bakis:1}),init(){y.x=yer[0];y.z=yer[1];y.a=a;U3.kp=null;Game.fade=1;bas3(sonraki||'Ellerimizi açtık, dua ediyoruz');U3.dua('اٰمِينَ',DUALAR[c][1],null,3400)},tik(dt){u+=dt;if(u>3.8)this.bit(true)},kapat(){U3.kp=null;Game.fade=1}})};

/* dua ederken eller açık */
{const c=U3.canlandir;U3.canlandir=function(dt,t){c.call(this,dt,t);if(this.mod&&this.mod.el&&MEDYER_YER.includes(this.simdi))this.yav.kol.forEach((k,i)=>{k.rotation.x=-1.25;k.rotation.z=i?-.16:.16})}}

/* ================= ARAFAT ================= */
const ARH=[0,-26],DURAKA=[25,27],ARCAD=[['tr',-27,18,.9],['id',-13,24.6,Math.PI],['ng',28,12,-Math.PI/2],['bd',28,0,-Math.PI/2]],ARHAC=[['arf_tr','tr',9,9],['arf_id','id',-7,10],['arf_ng','ng',-19,6]];
const ARTAR={tr:'kırmızı, <b>ay yıldızlı</b>',id:'üstü <b>kırmızı</b>, altı <b>beyaz</b>',ng:'<b>yeşil, beyaz, yeşil</b>'},ARAD={tr:'Türkiye',id:'Endonezya',ng:'Nijerya',bd:'Bangladeş'};
const ARYUK=(x,z)=>8.4*tanYum(21,5,Math.hypot(x-ARH[0],z-ARH[1]));
const DUAA=[4.6,-2];
U3.yer.arafat={sinir:[-40,-34,80,68],alan:[[-34,34,-3,31],[-2,2,-22,-2.8],[-4.2,4.2,-30.4,-21.6]],yuk:ARYUK,sira:ziySira(ARFSIRA,mSira),yolda:mYolda,sis:'#f6e2bd',hava:ZHAVA,
kur(sc){sc.fog.far=420;const y=new Yigin(),u=new Yigin(),R=seeded(61);this.zemin(-220,220,-220,220,kumDoku('#dcc493',40),-.06);this.zemin(-36,36,-4.6,32,mermer('#ddcfae',12,6),0);
  tepe3(sc,ARH[0],ARH[1],21,ARYUK,'#a98a66','#8a6c4d');
  for(let i=0;i<200;i++){const a=R()*TAU,r=5.6+R()*15,x=ARH[0]+Math.sin(a)*r,z=ARH[1]+Math.cos(a)*r;if(Math.abs(x)<2.9&&z>ARH[1])continue;y.ekle(new T3.DodecahedronGeometry(.4+R()*.95),['#9c7d5b','#b39470','#8a6c4d'][i%3],x,ARYUK(x,z),z,{s:[1,.75,1],r:[0,a,0]})}
  for(let i=0;i<30;i++){const z=-5+(-16.4)*i/29,h=ARYUK(0,z);y.kutu(4.2,.34,.6,i%2?'#e6dcc4':'#d6c9ac',0,h-.3,z)}for(const k of [-2.25,2.25])for(let i=0;i<10;i++){const z=-5-i*1.75,h=ARYUK(0,z);y.sil(.05,.05,1,'#d8d2c0',k,h,z,{k:6})}
  y.sil(4.7,5,.3,'#d6c9ac',ARH[0],ARYUK(...ARH)-.24,ARH[1],{k:24});y.kutu(1.5,.5,1.5,'#d8ccb2',0,8.4,-27);y.kutu(.9,4.6,.9,'#fbfaf5',0,8.9,-27);y.ekle(new T3.ConeGeometry(.64,.5,4),'#fbfaf5',0,13.75,-27,{r:[0,Math.PI/4,0]});this.engel.push({x:0,z:-27,r:.9});
  this.rahB=yaziBalon('Rahmet Dağı','#1f5f5a','#ffe6a8');this.rahB.position.set(0,16,-27);sc.add(this.rahB);
  // hacılar: tepede ve eteğinde
  {const L=[];for(let i=0;i<150;i++){const a=(R()-.5)*3.6,r=6+R()*15.4,x=ARH[0]+Math.sin(a)*r,z=ARH[1]+Math.cos(a)*r;if(Math.abs(x)<3||z>-4.6)continue;L.push([x,z,-Math.PI/2+(R()-.5)*.5])}for(let i=0;i<26;i++)L.push([-31+R()*18,-1.9+R()*3,-Math.PI/2+(R()-.5)*.4]);for(let i=0;i<16;i++)L.push([12+R()*16,-2+R()*1.2,-Math.PI/2]);durgun(sc,L);this.engel.push({k:[-31.6,-12.6,-3,1.3]},{k:[11.6,28.4,-3,-.6]})}
  // Mescid-i Nemire: batıda
  y.kutu(24,8,38,'#efe7d4',-62,0,4,{g:.1});y.kutu(24.6,.5,38.6,'#d8ccb2',-62,8,4);for(let i=0;i<8;i++){y.it(-49.9,0,-12+i*4.6,Math.PI/2);y.ekle(kemerGeo(3.6,6.2,2,3.4,.4),'#fbf6e8',0,0,0);y.kutu(1.9,4.4,.1,'#8f8570',0,0,-.1);y.cik()}for(const z of [-10,4,18])kubbe3(y,-60,8.4,z,3,'#d9e0dc');for(const [x,z] of [[-51,-14],[-51,22],[-73,-14],[-73,22]])minareM(y,x,z,26);levha3(sc,'Mescid-i Nemire',7,1.2,-49.3,7,4,Math.PI/2);
  // ülke çadırları
  {const g3=cadirGeo();ARCAD.forEach(([f,x,z,a])=>{const m=new T3.Mesh(g3,MAT);m.position.set(x,0,z);m.rotation.y=a;m.castShadow=true;sc.add(m);this.engel.push({k:[x-2,x+2,z-2,z+2]});const X=x+Math.sin(a)*2.6+Math.cos(a)*1.9,Z=z+Math.cos(a)*2.6-Math.sin(a)*1.9;y.sil(.06,.08,5.4,'#f1ece0',X,0,Z,{k:8});y.top(.12,P.saf,X,5.5,Z,{k:8,k2:6});const b=bayrak(f,1.5);b.position.set(X+.06,3.8,Z);sc.add(b);this.engel.push({x:X,z:Z,r:.25})});
   const N=[];for(let r=0;r<8;r++)for(let i=0;i<34;i++)N.push([-76+i*4.6,36+r*4.8,Math.PI]);for(let r=0;r<9;r++)for(let i=0;i<9;i++)N.push([40+i*4.6,-26+r*6.4,-Math.PI/2]);for(let i=0;i<8;i++)for(let r=0;r<3;r++)N.push([-44+r*1.2-i*4.6,-26-r*5,0]);const I=new T3.InstancedMesh(g3,MAT,N.length);N.forEach(([x,z,a],i)=>{_m.compose(_v.set(x,0,z),_q.setFromEuler(_e.set(0,a,0)),new T3.Vector3(1,1+R()*.08,1));I.setMatrixAt(i,_m)});I.castShadow=I.receiveShadow=true;I.frustumCulled=false;sc.add(I);this.duvar.push([-80,80,33.4,80,3.2])}
  // nimler ve su serinleten direkler
  for(const [x,z] of [[-33,27],[-20,13.6],[33,20],[33,6],[-33,9]]){agac(y,x,z,1.05,0,'#6f9a5c');this.engel.push({x,z,r:.5})}
  this.sis3=[];for(const [x,z] of [[-10,4],[14,14]]){y.sil(.07,.1,4.4,'#e9eef0',x,0,z,{k:8});y.hal(.4,.05,'#c9d6dc',x,4.4,z,{r:[Math.PI/2,0,0]});this.engel.push({x,z,r:.3});for(let i=0;i<4;i++){const m=new T3.Mesh(new T3.SphereGeometry(.5,8,6),new T3.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:.2,depthWrite:false}));m.position.set(x,4,z);m.f=i/4;m.X=x;sc.add(m);this.sis3.push(m)}}
  otobus3(sc,25,30.4,Math.PI,'MEKKE');this.kutuE(21,29,29,31.8);{const S2=seeded(9);for(let i=0;i<14;i++){const a=i/14*TAU,r=150+S2()*40;dag(u,Math.cos(a)*r,Math.sin(a)*r-10,90+S2()*50,20+S2()*24,70,['#b9926c','#c9a27a','#ab8560'][i%3],90+i)}}
  sc.add(y.ag(3),u.ag(0));for(const [id,x,z,a] of [['arf_salman',3,18,.2],['arf_safiye',9.4,1.2,-.5],...ARHAC.map(q=>[q[0],q[2],q[3],.3])]){this.koy(id,x,z,a)}for(const id of ['arf_salman','arf_safiye'])this.engel.push({x:this.kisi[id].x,z:this.kisi[id].z,r:.5});
  const S3=seeded(3);this.arfG=Array.from({length:12},(_,i)=>({x:-30+S3()*60,z:i%2?20.4+S3():15.2+S3(),d:i%3?1:-1,v:1+S3()*.4}));this.yer.arafat.kal=new Kalabalik(sc,12)},
adim(dt){const D=Q&&Q.id==='arf-cadir'?Q.data:null,y=this.yav;if(!D||!D.w)return;const k=this.kisi[D.w],a=y.x-k.x,b=y.z-k.z,L=Math.hypot(a,b);if(L>1.9)kisiYuru(k,y.x-a/L*1.7,y.z-b/L*1.7,dt,L>6?9:6);else k.yv=0},
oynat(dt,t){const K=this.yer.arafat.kal,y=this.yav;this.arfG.forEach((h,i)=>{h.x+=h.d*h.v*dt;if(h.x>20)h.d=-1;if(h.x<-23)h.d=1;const yak=Math.hypot(h.x-y.x,h.z-y.z)<1.3?.9:0;h.k=lerp(h.k||0,yak,1-Math.pow(.1,dt));K.koy(i,h.x,h.z+h.k,h.d>0?Math.PI/2:-Math.PI/2)});K.bitir();this.rahB.visible=!UI.top();this.rahB.boy(.8);this.sis3.forEach(m=>{const f=(t*.3+m.f)%1;m.position.y=4.3-f*2.4;m.position.x=m.X+Math.sin(f*5+m.f*9)*.5;m.scale.setScalar(.5+f*1.4);m.material.opacity=.26*(1-f)});
  ARHAC.forEach(([id,f,x,z])=>{const k=this.kisi[id],D=Q&&Q.id==='arf-cadir'?Q.data:null;if(!D&&!this.mod&&!Game.busy&&k.x!==x){k.x=x;k.z=z;k.yv=0}})},
hedef:ziyHedef(ARFSIRA,DURAKA,function(d,yk){if(Q.id==='arf-dua')return{x:DUAA[0],z:DUAA[1],hale:1};if(d.w){const c=ArfCadir.kapi(ARCAD.find(q=>q[0]===d.f));return d.y?{x:c[0],z:c[1],hale:1}:null}const L=ARHAC.filter(q=>!d.v[q[1]]).map(q=>this.kisi[q[0]]).sort((a,b)=>yk(a.x,a.z)-yk(b.x,b.z))[0];return L?{x:L.x,z:L.z,k:L,un:1}:null})};
const ArfCadir={kapi:([,x,z,a])=>[x+Math.sin(a)*3,z+Math.cos(a)*3],
  async talk(){const id='arf-cadir';if(Q&&Q.id===id)return say('arf_salman',Q.data.w?'Bayraklara bak. Doğru çadırı bulursun.':'Çadırını bulamayan bir hacıyla konuş.');
    if(!S.q[id])await talk('arf_salman','Selâmün aleyküm! Her yer <b>bembeyaz çadır</b>. Üç hacı kendi çadırını bulamıyor.','Her çadırın önünde ülkesinin <b>bayrağı</b> var. Onlara yolu gösterir misin?');else await say('arf_salman','Yine kaybolan hacılar var. Yardım eder misin?');
    if(await begin(id,'arf_salman','Çadırını arayan hacıyla konuş',{v:{},w:0}))this.yaz()},
  yaz(){const D=Q.data,n=Object.keys(D.v).length;objective(`${kac(n,3)}<br>${D.w?'Bayrak: '+ARTAR[D.f]:'Çadırını arayan <b>hacıyla</b> konuş'}`)},
  async hacı(id){const [,f]=ARHAC.find(q=>q[0]===id),D=Q&&Q.id==='arf-cadir'?Q.data:null;if(!D)return say(id,{tr:'Selâmün aleyküm evladım. Ben <b>Türkiye’den</b> geldim.',id:'Selâmün aleyküm! Ben <b>Endonezya’dan</b> geldim.',ng:'Selâmün aleyküm! Ben <b>Nijerya’dan</b> geldim.'}[f]);
    if(D.v[f])return say(id,'Çadırımı buldum, elhamdülillah!');if(D.w)return D.w===id?say(id,`Bayrağımız ${ARTAR[f]}.`):say(id,'Önce arkadaşımı götür, ben beklerim.');
    await say(id,{tr:'Evladım, ben <b>Türkiye’denim</b>. Çadırım hangisiydi?',id:'Ben <b>Endonezya’danım</b>. Bayrağımızın üstü <b>kırmızı</b>, altı <b>beyaz</b>.',ng:'Ben <b>Nijerya’danım</b>. Bayrağımız <b>yeşil, beyaz, yeşil</b>.'}[f]);D.w=id;D.f=f;D.y=0;Snd.pick();this.yaz();toast('Peşinden geliyor. Çadırına götür!',2600)},
  async cadir(f){const D=Q&&Q.id==='arf-cadir'?Q.data:null;if(!D||!D.w)return say('pusula',`Bu çadırda <b>${ARAD[f]}</b> hacıları kalıyor.`);if(f!==D.f){D.y=1;Snd.hint();return say(D.w,`Burası <b>${ARAD[f]}</b> çadırı. Bizim bayrak ${ARTAR[D.f]}.`)}
    const w=D.w,k=U3.kisi[w],c=ARCAD.find(q=>q[0]===f);D.v[f]=1;D.w=0;k.yv=0;k.x=c[1]+Math.sin(c[3])*2.7-Math.cos(c[3])*1.4;k.z=c[2]+Math.cos(c[3])*2.7+Math.sin(c[3])*1.4;k.a=c[3];Snd.good();
    await say(w,{tr:'İşte burası! <b>Allah razı olsun</b> evladım.',id:'İşte burası! <b>Terima kasih</b>! Bizim dilimizde “teşekkür ederim” demek.',ng:'İşte burası! <b>Na gode</b>! Bizim oralarda “teşekkür ederim” demek.'}[f]);
    if(Object.keys(D.v).length<3)return this.yaz();await say('arf_salman','Üçü de çadırına kavuştu! Dilleri ayrı ama hepsi <b>kardeş</b>.');await finish('arf-cadir')}};
const ArfDua={async talk(){const id='arf-dua';if(Q&&Q.id===id)return say('arf_safiye','Işıklı yere geç, birlikte dua edelim.');
    if(!S.q[id])await talk('arf_safiye','Peygamberimiz (s.a.s.) “<b>Hac Arafat’tır</b>” buyurdu. Hacılar burada güneş batana kadar <b>dua eder</b>.','Buna <b>vakfe</b> denir. Sen de dua etmek ister misin?');else await say('arf_safiye','Yine dua edelim mi?');await begin(id,'arf_safiye','Dağın eteğindeki <b>ışıklı yere</b> yürü')},
  async et(){if(!(Q&&Q.id==='arf-dua'))return this.talk();if(!await ziyBol(()=>ziyDua('arf_safiye','Kıbleye dönelim. <b>Allah’tan</b> ne isteyelim?',DUAA,-Math.PI/2,()=>[DUAA[0]-4.4,1.9,DUAA[1]+3.4,DUAA[0]+.6,1.7,DUAA[1]-1.2])))return;await say('arf_safiye','Allah kabul etsin. Allah, içten yapılan duayı <b>duyar</b>.');await finish('arf-dua')}};
SCN.arafat=()=>{U3.sec('arafat');const E=[U3.kisiEnt('arf_salman',()=>ArfCadir.talk()),U3.kisiEnt('arf_safiye',()=>ArfDua.talk()),...ARHAC.map(([id])=>U3.kisiEnt(id,()=>ArfCadir.hacı(id),{on:()=>!(Q&&Q.id==='arf-cadir'&&Q.data.w)}))];
  for(const c of ARCAD){const p=ArfCadir.kapi(c);E.push({x:p[0],z:p[1],r:2.4,label:()=>Q&&Q.id==='arf-cadir'&&Q.data.w?'Bu çadır mı?':'Çadıra bak',cad:c[0],act:()=>ArfCadir.cadir(c[0])})}
  E.push({x:DUAA[0],z:DUAA[1],r:1.9,label:'Dua et',dua:1,act:()=>ArfDua.et()},{x:0,z:-24.4,r:2.4,label:'Çevreye bak',tepe:1,act:()=>talk('pusula','Burası <b>Rahmet Dağı</b>. Peygamberimiz (s.a.s.) Veda Haccı’nda bu dağın <b>eteğinde</b> dua etti.','O gün on binlerce kişiye seslendi: Kimsenin <b>canına ve malına</b> dokunulmaz.')},
   {x:-33,z:4,r:2.6,label:'Mescide bak',act:()=>say('pusula','Uzaktaki <b>Mescid-i Nemire</b>. Arefe günü öğle ve ikindi namazı orada <b>birlikte</b> kılınır.')},
   {x:DURAKA[0],z:DURAKA[1],r:2.4,label:'Otobüse bin',oto:1,act:otobusSor(['Mekke’ye dön',()=>otobusle('mekke')],['Hira’ya git',()=>otobusle('hira')],['Mina’ya git',()=>otobusle('mina')],['Medine’ye git',()=>medineyeGit()])});
  return U3.sahne({city:'mekke',yon:.1,start:[14,26],at:{gemi:[14,26]},ents:E})};

/* ================= HİRA: Nur Dağı'nın tepesi ================= */
const DURAKH2=[11.4,2],HIRK=['Yaratan','Rabbinin','adıyla','oku'],HIRY=[[3,5.4],[-7.2,-1.6],[-3.4,5.6],[6.6,-.6]],MAGA=[-1.6,-4.6];
U3.yer.hira={sinir:[-16,-10,34,24],alan:[[-9.6,12.4,-3.6,6.8]],sira:ziySira(HIRSIRA,mSira),yolda:mYolda,sis:'#f3dfbb',hava:ZHAVA,
kur(sc){sc.fog.near=120;sc.fog.far=520;const y=new Yigin(),u=new Yigin(),R=seeded(12),Y0=-46;
  // tepe düzlüğü ve dağın gövdesi
  {const q=new T3.CylinderGeometry(15,70,46,34,9),p=q.attributes.position,c=[],K=new T3.Color(),ek={};for(let i=0;i<p.count;i++){const X=p.getX(i),Yy=p.getY(i),Z=p.getZ(i),k=[X,Yy,Z].map(v=>Math.round(v*10)).join(),s=ek[k]||(ek[k]=1+(Yy<22?(R()-.5)*.22:0));p.setX(i,X*s);p.setZ(i,Z*s)}const f=q.toNonIndexed();f.computeVertexNormals();for(let i=0;i<f.attributes.position.count;i+=3){K.set(['#a98662','#b8946e','#977553'][(R()*3)|0]);for(let k=0;k<3;k++)c.push(K.r,K.g,K.b)}f.setAttribute('color',new T3.Float32BufferAttribute(c,3));const m=new T3.Mesh(f,new T3.MeshLambertMaterial({vertexColors:true}));m.position.y=-23.05;m.receiveShadow=true;sc.add(m)}
  {const q=kumDoku('#bb9a70',3);this.zemin(-10.6,13.4,-4.6,7.8,q,.01)}
  // kayalar: mağara iki iri kayanın arasında
  const kaya=(x,z,w,h,d2,r,i)=>dag(y,x,z,w,h,d2,r,i);kaya(MAGA[0]-3.1,MAGA[1]-1.7,5.6,5.2,4.6,'#a07c58',21);kaya(MAGA[0]+3.2,MAGA[1]-1.9,5.8,4.6,4.8,'#94714f',22);kaya(MAGA[0],MAGA[1]-4.4,8,6.6,5.4,'#ab8762',23);
  y.ekle(new T3.DodecahedronGeometry(1.7),'#8a6848',MAGA[0]+.1,3.55,MAGA[1]-.9,{s:[1.55,.62,1.1],r:[.2,.3,.1]});y.top(1,'#1f1610',MAGA[0],1.1,MAGA[1]-.75,{k:18,k2:12,s:[.95,1.75,.5]});
  for(const [x,z,s] of [[9.4,-5.6,2.6],[13.4,-3.6,2.2],[-10.6,-5,2.4],[-11.6,1.4,1.5],[14.6,6.6,1.8],[5.4,-5.8,1.8]])dag(y,x,z,s*1.5,s,s*1.3,'#a5825c',40+x|0);this.engel.push({x:-9.9,z:-3.8,r:1.5},{x:9.4,z:-4.6,r:1.6},{x:12.8,z:-3.6,r:1.4},{x:MAGA[0]-3.4,z:-4.2,r:1.7},{x:MAGA[0]+3.6,z:-4.4,r:1.8},{x:5.6,z:-5,r:1.2});
  // alçak taş korkuluk
  for(let i=0;i<26;i++){const x=-10.4+i*.92;y.ekle(new T3.DodecahedronGeometry(.42+R()*.16),['#b39470','#a07c58','#c2a67e'][i%3],x,.28,7.5,{s:[1.15,1,.8],r:[R(),R(),0]})}for(let i=0;i<9;i++)y.ekle(new T3.DodecahedronGeometry(.42+R()*.16),['#b39470','#a07c58'][i%2],-10.4,.28,-1+i*.95,{s:[.8,1,1.15],r:[R(),R(),0]});
  // Mekke: güneybatıda, aşağıda
  this.zemin(-500,500,-500,500,new T3.MeshLambertMaterial({color:'#cdb185'}),Y0);{const KX=-96,KZ=92,D=['#eadfc8','#dccdb0','#f3ead8','#d6c3a2'];for(let i=0;i<260;i++){const a=R()*TAU,r=26+R()*92,x=KX+Math.cos(a)*r,z=KZ+Math.sin(a)*r;if(Math.hypot(x,z)<78)continue;/* Kâbe'nin önü açık kalsın */const on=Math.abs(x*KZ-z*KX)/Math.hypot(KX,KZ)<17&&Math.hypot(x,z)<Math.hypot(KX,KZ);if(on)continue;u.kutu(6+R()*5,5+R()*(i%9?9:26),6+R()*5,D[i%4],x,Y0,z,{g:.25})}
   u.sil(22,22,.4,'#f3efe4',KX,Y0,KZ,{k:40});for(let i=0;i<28;i++){const a=i/28*TAU;u.kutu(5,7,4,'#efe8d8',KX+Math.sin(a)*21,Y0,KZ+Math.cos(a)*21,{r:[0,a,0]})}for(let i=0;i<8;i++){const a=i/8*TAU+.2,x=KX+Math.sin(a)*22,z=KZ+Math.cos(a)*22;u.sil(.8,1.1,20,'#f6f1e4',x,Y0,z,{k:8});u.sil(1.5,1.2,.9,'#d8ccb2',x,Y0+14,z,{k:8});u.ekle(new T3.ConeGeometry(1,3,8),'#d8ccb2',x,Y0+21.4,z)}u.kutu(6,6.6,5.4,'#17171b',KX,Y0,KZ,{r:[0,.8,0]});u.kutu(6.1,.8,5.5,'#e9c566',KX,Y0+4.6,KZ,{r:[0,.8,0]});this.kabeB=yaziBalon('Kâbe','#1f5f5a','#ffe6a8');this.kabeB.position.set(KX,Y0+13,KZ);sc.add(this.kabeB)}
  {const S2=seeded(6);for(let i=0;i<18;i++){const a=i/18*TAU,r=230+S2()*70;const q=new Yigin();dag(q,0,0,110+S2()*60,34+S2()*36,90,['#b9926c','#c9a27a','#ab8560'][i%3],30+i);const m=q.ag(0);m.position.set(Math.cos(a)*r,Y0,Math.sin(a)*r);sc.add(m)}}
  // yol işareti ve dört kelime
  y.it(12.6,0,6.6,-2.3);y.sil(.06,.07,1.7,'#7a5638',0,0,0,{k:8});y.kutu(1.9,.6,.09,'#7a5638',0,1.4,0);y.cik();levha3(sc,'İniş yolu',1.8,.5,12.6+Math.sin(-2.3)*.06,1.7,6.6+Math.cos(-2.3)*.06,-2.3,'#fff6dc','#2b3a42');this.engel.push({x:12.6,z:6.6,r:.5});
  this.kel3=HIRK.map((k,i)=>{const s=yaziBalon(k,'#fff6dc','#7a3f1e'),h=new T3.Mesh(new T3.CircleGeometry(.85,26),new T3.MeshBasicMaterial({color:'#fff0a8',transparent:true,opacity:.6,depthWrite:false}));h.rotation.x=-Math.PI/2;h.position.set(HIRY[i][0],.04,HIRY[i][1]);s.position.set(HIRY[i][0],1.7,HIRY[i][1]);s.h=h;sc.add(s,h);return s});
  sc.add(y.ag(3),u.ag(0));this.koy('hir_salih',4,-2.6,-.3);this.engel.push({x:4,z:-2.6,r:.5})},
oynat(dt,t){const D=Q&&Q.id==='hir-oku'&&!this.mod?Q.data:null;this.kel3.forEach((s,i)=>{const v=!!D&&D.n<=i;s.visible=v&&!UI.top();s.h.visible=v;s.position.y=1.75+Math.sin(t*2+i)*.12;s.boy(.85);s.h.scale.setScalar(1+Math.sin(t*3+i)*.1)});this.kabeB.visible=!UI.top();this.kabeB.boy(.7)},
hedef:ziyHedef(HIRSIRA,DURAKH2,function(d,yk){if(d.n>3)return{x:MAGA[0],z:MAGA[1]+1.6,hale:1};if(d.y)return{x:HIRY[d.n][0],z:HIRY[d.n][1],hale:1};const L=HIRY.filter((_,i)=>i>=d.n).sort((a,b)=>yk(...a)-yk(...b))[0];return{x:L[0],z:L[1]}})};
const HirOku={async talk(){const id='hir-oku';if(Q&&Q.id===id)return say('hir_salih','Cümle şöyle başlıyor: <b>“Yaratan…”</b>');
    if(!S.q[id])await talk('hir_salih','İşte <b>Hira</b>! Peygamberimiz (s.a.s.) burada yalnız kalır, <b>düşünürdü</b>.','Kur’an’ın <b>ilk ayetleri</b> burada geldi. Kelimelerini sırayla bulur musun?');else await say('hir_salih','İlk ayeti bir daha kuralım mı?');
    if(await begin(id,'hir_salih','İlk ayetin kelimelerini sırayla topla',{n:0,y:0}))this.yaz()},
  yaz(){const n=Q.data.n;objective(`“${HIRK.slice(0,n).join(' ')}${n?' ':''}…”<br>${n>3?'Mağaranın <b>önüne</b> yürü':'Sıradaki <b>kelimeyi</b> bul'}`)},
  async al(i){const D=Q.data;if(i!==D.n){D.y=1;Snd.hint();return void toast(D.n?`“${HIRK.slice(0,D.n).join(' ')}…” Sonra ne gelir?`:'Cümle <b>“Yaratan”</b> ile başlıyor.',2800)}D.n++;D.y=0;Snd.good();this.yaz();if(D.n>3)toast('Cümle tamam! Şimdi mağaranın önüne git.',2600)},
  async magara(){const D=Q&&Q.id==='hir-oku'?Q.data:null;if(!D||D.n<4)return say('pusula','<b>Hira mağarası</b> çok küçüktür. İçine ancak <b>bir kişi</b> rahatça sığar.');
    $('#toast').classList.remove('show');let u=0;if(!await ziyBol(()=>U3.bolum({nur:1,kam:()=>[MAGA[0]+.4,2.3-Math.min(1,u/4)*.3,MAGA[1]+7.4-Math.min(1,u/4)*1.8,MAGA[0],1.5,MAGA[1]],ipucu:'<span>📖</span>',durum:()=>({bakis:1}),init(){U3.kp=null;Game.fade=1;U3.yav.x=MAGA[0]+1.8;U3.yav.z=MAGA[1]+2.6;U3.yav.a=-2.5;bas3('Kur’an’ın ilk inen ayeti');U3.dua('اِقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ','“Yaratan Rabbinin adıyla <b>oku</b>!”',null,4600)},tik(dt){u+=dt;if(u>5)this.bit(true)},kapat(){U3.kp=null;Game.fade=1}})))return;
    while(await choose('hir_salih','Demek ki ilk emir neydi?',['Oku','Koş','Sus'])!==0){Snd.hint();await say('hir_salih','Son topladığın kelimeyi hatırla.')}Snd.good();await say('hir_salih','Evet, <b>Oku</b>! Öğrenmek bu yüzden çok değerli.');await finish('hir-oku')},
  sehir:async()=>{await bakis(3.6,k=>[-7,3.4-k*.5,4,-60-k*20,-30,58+k*18],{init(){toast('Aşağıdaki şehir <b>Mekke</b>',3400)}});await say('pusula','Eskiden buradan <b>Kâbe’nin</b> göründüğü anlatılır.')}};
SCN.hira=()=>{U3.sec('hira');const E=[U3.kisiEnt('hir_salih',()=>HirOku.talk()),...HIRY.map(([x,z],i)=>({x,z,r:1.7,label:'“'+HIRK[i]+'”',kel:i,on:()=>!!(Q&&Q.id==='hir-oku'&&Q.data.n<=i),act:()=>HirOku.al(i)})),{x:MAGA[0],z:MAGA[1]+1.4,r:2,label:'Mağaraya bak',mag:1,act:()=>HirOku.magara()},{x:-8.8,z:6,r:2,label:'Mekke’ye bak',act:()=>HirOku.sehir()},{x:DURAKH2[0],z:DURAKH2[1],r:1.9,label:'Aşağı in',oto:1,act:otobusSor(['Mekke’ye dön',()=>otobusle('mekke')],['Arafat’a git',()=>otobusle('arafat')],['Mina’ya in',()=>otobusle('mina')],['Medine’ye git',()=>medineyeGit()])}];
  return U3.sahne({city:'mekke',yon:Math.PI/2+.25,start:[7.6,2.6],at:{gemi:[7.6,2.6]},ents:E})};

/* ================= UHUD ================= */
const OKT=[15,-1],DURAKU=[-22,21],SEHIT=[-17,-4.2],UHYUK=(x,z)=>3.8*tanYum(11,3.6,Math.hypot(x-OKT[0],z-OKT[1]));
U3.yer.uhud={sinir:[-34,-18,68,46],alan:[[-30,30,-13,25]],yuk:UHYUK,sira:ziySira(UHUSIRA,medSira),yolda:medYolda,sis:'#f3dfc4',hava:ZHAVA,
kur(sc){sc.fog.far=460;const y=new Yigin(),u=new Yigin(),R=seeded(33);this.zemin(-240,240,-240,240,kumDoku('#d3ae84',40),-.06);this.zemin(-31,31,5,24,mermer('#dfd0b0',10,4),0);this.zemin(-20,-14,-4.4,5,mermer('#dfd0b0',1,2),0);
  tepe3(sc,OKT[0],OKT[1],11,UHYUK,'#b58a66','#94694a');for(let i=0;i<60;i++){const a=R()*TAU,r=4.4+R()*6.4,x=OKT[0]+Math.sin(a)*r,z=OKT[1]+Math.cos(a)*r;if(x<OKT[0]+1&&z>OKT[1]-2)continue;y.ekle(new T3.DodecahedronGeometry(.25+R()*.4),['#94694a','#a87c58'][i%2],x,UHYUK(x,z),z,{s:[1,.7,1],r:[0,a,0]})}
  // Uhud Dağı: kuzeyde boydan boya uzanır
  {const r=['#a9604a','#b56d55','#9a5340','#bd7a60'];for(let i=0;i<9;i++)dag(u,-150+i*38,-96-(i%2)*16,78,34+((i*5)%4)*7,54,r[i%4],50+i);for(let i=0;i<14;i++)dag(u,-140+i*22,-66-(i%3)*5,34,11+((i*7)%4)*3,24,r[(i+1)%4],70+i)}
  this.uhB=yaziBalon('Uhud Dağı','#1f5f5a','#ffe6a8');this.uhB.position.set(4,32,-80);sc.add(this.uhB);this.okB=yaziBalon('Okçular Tepesi','#7a3f1e','#ffe6a8');this.okB.position.set(OKT[0],7.4,OKT[1]);sc.add(this.okB);
  // şehitlik: sade duvar; içeride kabir gösterilmez
  {const x0=-28,x1=-6,z0=-20,z1=-6;this.zemin(x0,x1,z0,z1,new T3.MeshLambertMaterial({color:'#c79f76'}),.015);for(const [a,b,c,d2] of [[(x0+SEHIT[0]-2)/2,z1,SEHIT[0]-2-x0,.5],[(x1+SEHIT[0]+2)/2,z1,x1-SEHIT[0]-2,.5],[(x0+x1)/2,z0,x1-x0,.5]]){y.kutu(c,1.3,d2,'#efe6d2',a,0,b,{g:.12});y.kutu(c+.2,.16,d2+.2,'#d8ccb2',a,1.3,b)}for(const x of [x0,x1]){y.kutu(.5,1.3,z1-z0,'#efe6d2',x,0,(z0+z1)/2,{g:.12});y.kutu(.7,.16,z1-z0+.2,'#d8ccb2',x,1.3,(z0+z1)/2)}
   y.ekle(kemerGeo(5.2,5.4,3,2.6,.9),'#f6f0e0',SEHIT[0],0,z1);y.kutu(5.6,.3,1.2,'#d8ccb2',SEHIT[0],5.4,z1);for(let i=0;i<7;i++)y.sil(.05,.05,2.1,'#3f6f5a',SEHIT[0]-1.35+i*.45,0,z1,{k:6});y.kutu(2.9,.08,.08,'#3f6f5a',SEHIT[0],1.95,z1);levha3(sc,'Uhud Şehitliği',3.9,.8,SEHIT[0],4.75,z1+.5);this.engel.push({k:[x0-.3,x1+.3,z0-.3,z1+.4]});this.duvar.push([x0,x1,z0,z1,2])}
  for(const [x,z,s] of [[-29,6,1.1],[-4,4.4,1],[-29,18,1.2],[29,14,1.15]]){palmiye3(y,x,z,s);this.engel.push({x,z,r:.45})}
  // hurma tezgâhı ve dondurmacı
  {const X=-3,Z=14.6;y.kutu(2.4,1,1.1,'#ffffff',X,0,Z,{g:.1});y.kutu(2.42,.24,1.12,'#e8759a',X,.3,Z);for(const k of [-.8,.8])y.sil(.28,.28,.14,'#33414d',X+k,-.02,Z+.5,{r:[Math.PI/2,0,0],k:14});y.sil(.04,.04,2.5,'#e9eef0',X,1,Z,{k:7});for(let i=0;i<8;i++)y.ekle(new T3.CylinderGeometry(.02,1.7,.6,3,1,true,i*TAU/8,TAU/8),i%2?'#ffffff':'#e8759a',X,3.5,Z);for(let i=0;i<4;i++){y.ekle(new T3.ConeGeometry(.1,.3,9),'#d9a05a',X-.75+i*.5,1.28,Z+.2,{r:[Math.PI,0,0]});y.top(.13,['#fff2c9','#e8759a','#8fc98a','#7a4a2c'][i],X-.75+i*.5,1.48,Z+.2,{k:10,k2:8})}this.engel.push({k:[X-1.4,X+1.4,Z-.7,Z+.8]})}
  // tepedeki çantalar: yalnız görevde
  {const q=new Yigin();for(const [x,z,r,h] of [[-.7,0,'#c4433a',.7],[0,.25,'#2f8f9f',.6],[.65,-.1,'#d9973a',.75]]){q.kutu(.6,h,.36,r,x,0,z,{g:.2});q.kutu(.44,h*.4,.12,'#33414d',x,.08,z+.2);q.hal(.12,.03,'#33414d',x,h+.04,z,{k:12})}this.canta=q.ag(1);this.canta.position.set(OKT[0]-1.6,UHYUK(OKT[0]-1.6,OKT[1]-1.2),OKT[1]-1.2);this.canta.visible=false;sc.add(this.canta)}
  otobus3(sc,-22,24.4,Math.PI,'MEDİNE');this.kutuE(-26,-18,23,25.6);{const D=['#eadfc8','#dccdb0','#f3ead8','#d6c3a2'];for(let i=0;i<46;i++){const x=-130+R()*260,z=46+R()*80;apartman(u,x,z,8+R()*6,6+R()*9,8+R()*4,D[i%4],0)}for(let i=0;i<30;i++)palmiye3(u,-70+i*5,34+R()*6,1+R()*.5)}
  {const q=new Yigin();q.top(.28,'#ffffff',0,0,0,{k:14,k2:10});for(let i=0;i<5;i++)q.top(.1,'#2b3a42',Math.sin(i*TAU/5)*.2,Math.cos(i*TAU/5)*.2,.04,{k:6,k2:5});this.top3=q.ag(1);sc.add(this.top3)}
  sc.add(y.ag(3),u.ag(0));for(const [id,x,z,a] of [['uhu_enes',8.6,10.4,-.3],['uhu_dede',-13.6,-3,-.4],['uhu_ali',1.6,18.6,.4],['uhu_selma',-5.4,12.4,.6]]){this.koy(id,x,z,a);this.engel.push({x,z,r:.45})}},
oynat(dt,t){const M=this.mod,k=this.kisi.uhu_ali;this.uhB.visible=this.okB.visible=!UI.top()&&!M;this.uhB.boy(.85);this.okB.boy(.75);this.canta.visible=!!(M&&M.nob);this.top3.position.set(k.x+Math.sin(k.a)*.7,UHYUK(k.x,k.z)+.28+Math.abs(Math.sin(t*4))*.5,k.z+Math.cos(k.a)*.7)},
hedef:ziyHedef(UHUSIRA,DURAKU,function(){return Q.id==='uhu-selam'?{x:SEHIT[0],z:SEHIT[1],hale:1}:{x:OKT[0],z:OKT[1],hale:1}})};
const NOBET=[['uhu_ali','Gel <b>top oynayalım</b>! Çantalara bir şey olmaz.'],['uhu_selma','Aşağıda <b>dondurma</b> var! Koş, hemen gel!'],['uhu_ali','Enes Ağabey <b>görmez</b> ki! Bir dakikacık ayrılsan?']];
const UhuSoz={async talk(){const id='uhu-soz';if(Q&&Q.id===id)return say('uhu_enes','Tepeye çık, <b>çantaların</b> yanında bekle.');
    if(!S.q[id])await talk('uhu_enes','Şu <b>Okçular Tepesi</b>. Uhud Savaşı’nda Peygamberimiz (s.a.s.) oraya <b>elli okçu</b> koydu: “Yerinizden <b>ayrılmayın</b>!”','Çoğu erken indi ve Müslümanlar <b>zor duruma</b> düştü. Yerinde kalanlar ise sözünü tuttu.');
    await say('uhu_enes','Ben dedemi getireceğim. Tepede <b>çantalarımızı</b> bekler misin? Ben gelene kadar <b>ayrılma</b>.');await begin(id,'uhu_enes','<b>Okçular Tepesi’ne</b> çık')},
  async nobet(){if(!(Q&&Q.id==='uhu-soz'))return say('pusula','Buradan bütün ova görünüyor. Okçular bu yüzden burada bekledi.');
    if(!await this.oyna()){objective('<b>Okçular Tepesi’ne</b> çık');return sonra('uhu_enes')}
    await say('uhu_dede','Evladım, sen <b>sözünün eri</b> çıktın. Allah razı olsun!');await say('uhu_enes','Üç kez çağırdılar, yine de ayrılmadın. Sana <b>güvenilir</b>.');await finish('uhu-soz')},
  oyna(){const K=U3.kisi,y=U3.yav,X=OKT[0],Z=OKT[1],E=K.uhu_enes,D=K.uhu_dede,eski=['uhu_ali','uhu_selma','uhu_enes','uhu_dede'].map(id=>[K[id],K[id].x,K[id].z,K[id].a]);let i=0,ph='bek',u=0,sor=0;
    return U3.bolum({nob:1,kam:()=>[X-8.2,UHYUK(X,Z)+4.1,Z+7.6,X-1.7,UHYUK(X,Z)-.1,Z+.9],ipucu:`<span>Sözünü tut: tepede bekle</span>`,durum:()=>({nob:i,ph}),
     init(){y.x=X;y.z=Z;y.a=-.7;U3.kp=null;Game.fade=1;E.x=X-9;E.z=Z+12;D.x=X-11;D.z=Z+12;this.yaz()},yaz(){bas3(`${kac(i,3)}<br>${i<3?'Enes gelene kadar <b>ayrılma</b>':'Enes ve dedesi geliyor!'}`)},
     kapat(){for(const [k,x,z,a] of eski){k.x=x;k.z=z;k.a=a;k.yv=0}y.x=X-1.4;y.z=Z+2.6;U3.kp=null;U3.yaw=.6;Game.fade=1},
     tik(dt){if(sor)return;u+=dt;if(ph==='bek'){if(u>1.3){if(i<3){ph='gel';const k=K[NOBET[i][0]];k.x=X-7.6;k.z=Z+4.4}else ph='son';u=0}return}
      if(ph==='gel'){const k=K[NOBET[i][0]];if(kisiYuru(k,X-3.2,Z+1.9,dt,3.4)){k.a=Math.atan2(X-k.x,Z-k.z);sor=1;(async()=>{const dg=rnd(2),op=['Söz verdim. Buradan ayrılmam.','Tamam, bir dakika geleyim.'];if(dg)op.reverse();while(await choose(NOBET[i][0],NOBET[i][1],op)!==(dg?1:0)){Snd.hint();await say('pusula','Çantalar <b>sahipsiz</b> kalır. Enes sana güvendi.')}if(U3.mod!==this)return;Snd.good();await say(NOBET[i][0],['Haklısın, söz sözdür. Sonra oynarız!','Tamam, senin için bir tane ayırırım!','Doğru, <b>Allah</b> hep görür. Aferin sana!'][i]);i++;this.yaz();ph='git';sor=0;u=0})()}}
      else if(ph==='git'){const k=K[NOBET[i-1][0]];if(kisiYuru(k,X-8,Z+5.6,dt,3.6)||u>1.8){const q=eski.find(q=>q[0]===k);k.x=q[1];k.z=q[2];k.a=q[3];k.yv=0;ph='bek';u=0}}
      else if(ph==='son'){const a=kisiYuru(E,X-3,Z+1.4,dt,4.6),b=kisiYuru(D,X-2.6,Z+3,dt,4.6);if(a&&b){E.a=Math.atan2(X-E.x,Z-E.z);D.a=Math.atan2(X-D.x,Z-D.z);ph='bit';u=0;Snd.fanfare();bas3(`${kac(3,3)}<br>Sözünü tuttun!`)}}
      else if(ph==='bit'&&u>1.8)this.bit(true)}})}};
const UhuSelam={async talk(){const id='uhu-selam';if(Q&&Q.id===id)return say('uhu_dede','Kapının önünde selam verelim.');
    if(!S.q[id])await talk('uhu_dede','Burada Peygamberimizin (s.a.s.) amcası <b>Hz. Hamza</b> ve Uhud’un şehitleri yatıyor.','<b>Şehit</b>, Allah yolunda canını veren kişidir. Onlara selam verelim mi?');else await say('uhu_dede','Yine selam verelim mi evladım?');await begin(id,'uhu_dede','Şehitliğin kapısında <b>selam ver</b>')},
  async ver(){if(!(Q&&Q.id==='uhu-selam'))return say('pusula','Burası <b>Uhud Şehitliği</b>. Sessiz olur, selam verir, dua ederiz.');await say('yavuz','Es-selâmü aleyküm, ey Uhud’un şehitleri.');let u=0;const y=U3.yav;
    if(!await ziyBol(()=>U3.bolum({el:1,kam:()=>[SEHIT[0]+3.6,2.4,SEHIT[1]+5.6,SEHIT[0],1.9,SEHIT[1]-3],ipucu:'<span>🤲</span>',durum:()=>({bakis:1}),init(){y.x=SEHIT[0];y.z=SEHIT[1]+.6;y.a=Math.PI;U3.kp=null;Game.fade=1;bas3('Uhud şehitleri için dua ediyoruz');U3.dua('اٰمِينَ','Allah’ım, onlardan razı ol. Âmin.',null,3400)},tik(dt){u+=dt;if(u>3.8)this.bit(true)},kapat(){U3.kp=null;Game.fade=1}})))return;
    await say('uhu_dede','Peygamberimiz (s.a.s.) şu dağ için “<b>Uhud bizi sever, biz de onu severiz</b>” buyurdu.');await finish('uhu-selam')}};
SCN.uhud=()=>{U3.sec('uhud');const E=[U3.kisiEnt('uhu_enes',()=>UhuSoz.talk()),U3.kisiEnt('uhu_dede',()=>UhuSelam.talk()),U3.kisiEnt('uhu_ali',()=>say('uhu_ali','Selâmün aleyküm! Bu dağ hep böyle <b>kızıl</b>.')),U3.kisiEnt('uhu_selma',()=>say('uhu_selma','Ben Medine’de yaşıyorum. En sevdiğim yer <b>Uhud</b>!')),
   {x:OKT[0],z:OKT[1],r:2.4,label:()=>Q&&Q.id==='uhu-soz'?'Nöbete başla':'Çevreye bak',nob:1,act:()=>UhuSoz.nobet()},{x:SEHIT[0],z:SEHIT[1],r:2,label:'Selam ver',seh:1,act:()=>UhuSelam.ver()},
   {x:DURAKU[0],z:DURAKU[1],r:2.4,label:'Otobüse bin',oto:1,act:otobusSor(['Medine’ye dön',()=>otobusle('medine')],['Kuba’ya git',()=>otobusle('kuba')],['Kıbleteyn’e git',()=>otobusle('kibleteyn')])}];
  return U3.sahne({city:'medine',yon:-.15,start:[-6,19],at:{gemi:[-6,19]},ents:E})};

/* ================= KUBA ================= */
const DURAKKB=[20,13],CESK=[-15,2.6],RAFK=[11,-5.9],KAPK=[0,-7.2],AYR=['#d8433a','#2f7fc4','#f2b430','#3f9a5f'];
/* ince beyaz minare */
const minareAk=(y,x,z,h=26)=>{y.it(x,0,z);const A='#fbfaf4',B='#e2dccb';y.kutu(2.6,h*.42,2.6,A,0,0,0,{g:.06});y.kutu(3.1,.4,3.1,B,0,h*.42,0);y.sil(1.05,1.2,h*.28,A,0,h*.43,0,{k:8});y.sil(1.6,1.1,.6,B,0,h*.7,0,{k:8});y.sil(.75,.8,h*.15,A,0,h*.73,0,{k:12});y.top(.85,A,0,h*.89,0,{k:14,k2:9,s:[1,1.3,1]});y.sil(.05,.07,1.2,P.saf,0,h*.93,0,{k:6});y.hal(.2,.05,P.saf,0,h*.93+1.4,0,{a:Math.PI*1.5,r:[0,0,Math.PI*.75]});y.cik()};
const ayakYap=(y,r)=>{y.kutu(.3,.07,.72,'#4a3a2c',0,0,0);y.top(.19,r,0,.14,.16,{k:12,k2:8,s:[.82,.72,1.15]});y.kutu(.28,.2,.34,r,0,.06,-.17);y.sil(.13,.13,.02,'#2b2018',0,.25,-.16,{k:12});y.kutu(.2,.03,.05,'#ffffff',0,.26,.1,{r:[.3,0,0]})};
U3.yer.kuba={sinir:[-28,-12,56,32],alan:[[-24,24,-7.6,16.4]],sira:ziySira(KUBSIRA,medSira),yolda:medYolda,sis:'#f4e6c8',hava:ZHAVA,
kur(sc){const y=new Yigin(),u=new Yigin(),R=seeded(17);this.zemin(-220,220,-220,220,kumDoku('#d8bf92',40),-.06);this.zemin(-26,26,-10,18,tasYer('#d9cfb8',['#ece4d2','#e2d8c2','#f3ecdc'],[8,5],5),0);
  // mescit: bembeyaz, dört minareli, çok kubbeli
  y.kutu(46,7.4,26,'#fbfaf4',0,0,-22.4,{g:.08});y.kutu(46.6,.4,26.6,'#e2dccb',0,7.4,-22.4);for(let i=0;i<24;i++)y.kutu(.9,.7,.4,'#fbfaf4',-22.4+i*1.95,7.8,-9.4);for(let i=0;i<11;i++){if(i===5)continue;y.it(-20+i*4,0,-9.3);y.ekle(kemerGeo(3.4,5.8,1.7,3,.35),'#ffffff',0,0,0);y.kutu(1.6,3.9,.1,'#7f96a0',0,0,-.1);y.cik()}
  y.ekle(kemerGeo(5.6,8.8,3.2,4.2,1.1),'#ffffff',0,0,-9);y.kutu(6,.35,1.5,'#e2dccb',0,8.8,-9);y.kutu(3.1,5.4,.1,'#3a2a1c',0,0,-9.3);for(const k of [-.78,.78]){y.kutu(1.45,4,.12,'#7a4f2a',k,0,-9.16);for(let j=0;j<4;j++)y.ekle(new T3.CylinderGeometry(.34,.34,.08,8),'#d9b04a',k,.6+j*.92,-9.08,{r:[Math.PI/2,0,0]})}levha3(sc,'Kuba Mescidi',4.4,.85,0,7.9,-8.36);
  for(let j=0;j<3;j++)for(let i=0;i<9;i++){if(j===1&&i===4)continue;kubbe3(y,-19+i*4.75,7.7,-14-j*7.6,1.45,'#fbfaf4',{kas:'#efe9da'})}kubbe3(y,0,7.7,-22,3.8,'#fbfaf4',{kas:'#efe9da'});for(const [x,z] of [[-23,-10],[23,-10],[-23,-35],[23,-35]])minareAk(y,x,z);this.duvar.push([-24.6,24.6,-40,-9,12]);
  // çeşme
  {const [X,Z]=CESK;y.kutu(5,2.6,.7,'#efe9da',X-.2,0,Z-1.8,{g:.1});y.kutu(5.4,.3,1,'#cdbf9c',X-.2,2.6,Z-1.8);y.kutu(4.6,.5,.7,'#d8ccb2',X-.2,0,Z-1.1);for(let i=0;i<3;i++){y.sil(.05,.05,.3,'#c9a24a',X-1.6+i*1.4,1.15,Z-1.4,{r:[Math.PI/2,0,0],k:8});y.kutu(.6,.4,.6,'#c9b48c',X-1.6+i*1.4,0,Z-.1)}levha3(sc,'Abdest',1.7,.5,X-.2,2.1,Z-1.42,0,'#2f7f9a','#ffffff');this.engel.push({k:[X-2.9,X+2.5,Z-2.4,Z-.6]});this.kubSu=[0,1,2].map(i=>{const m=new T3.Mesh(new T3.CylinderGeometry(.03,.04,.7,6),new T3.MeshBasicMaterial({color:'#a8dcf0',transparent:true,opacity:.75}));m.position.set(X-1.6+i*1.4,.8,Z-1.2);sc.add(m);return m})}
  // ayakkabılık
  {const [X,Z]=RAFK;y.kutu(5,.12,.8,'#9a6c42',X,.3,Z-1.2);y.kutu(5,.12,.8,'#9a6c42',X,1.15,Z-1.2);y.kutu(5,.12,.8,'#9a6c42',X,2,Z-1.2);for(const k of [-2.5,0,2.5])y.kutu(.12,2.1,.8,'#7a5230',X+k,0,Z-1.2);y.kutu(5.1,2.1,.08,'#b98a5a',X,0,Z-1.62);for(const [i,j,c] of [[0,0,'#5b4636'],[1,0,'#8b98a3'],[3,0,'#33414d']])for(const s of [-.2,.2]){y.it(X-1.9+i*1.25+s,.42+j*.85,Z-1.15);ayakYap(y,c);y.cik()}this.engel.push({k:[X-2.7,X+2.7,Z-1.8,Z-.7]})}
  this.ayk=AYR.flatMap((r,i)=>[0,1].map(()=>{const q=new Yigin();ayakYap(q,r);const m=q.ag(1);m.c=i;m.scale.setScalar(1.35);sc.add(m);return m}));{const m=new T3.Mesh(new T3.RingGeometry(.56,.7,30),new T3.MeshBasicMaterial({color:'#f2a93b',transparent:true,opacity:.95,depthWrite:false}));m.rotation.x=-Math.PI/2;sc.add(m);this.ayH=m}
  for(const [x,z,s] of [[-22,10,1.2],[-20,13.6,1.1],[-22,-4,1],[22,-3,1],[22,6,1.15],[-7.4,-4.8,.9]]){palmiye3(y,x,z,s);y.sil(1,1.1,.22,'#cdbf9c',x,0,z,{k:12});this.engel.push({x,z,r:1})}for(const [x,z] of [[-4.6,6],[4.6,6],[14,8]]){fener(y,x,z);this.engel.push({x,z,r:.35})}bank(y,-14,11.4,Math.PI);this.engel.push({k:[-15,-13,11,11.9]});
  otobus3(sc,20,16.6,Math.PI,'MEDİNE');this.kutuE(16,24,15.2,18);{const D=['#eadfc8','#dccdb0','#f3ead8','#d6c3a2'];for(let i=0;i<40;i++){const a=i/40*TAU,r=60+R()*34,x=Math.cos(a)*r,z=Math.sin(a)*r;if(z<-6&&Math.abs(x)<34)continue;apartman(u,x,z,8+R()*6,7+R()*8,8+R()*4,D[i%4],-a+Math.PI/2)}for(let i=0;i<34;i++)palmiye3(u,-44+i*2.7,25+R()*7,1+R()*.5);for(let i=0;i<9;i++)dag(u,-190+i*46,-170-R()*20,90,20+R()*18,60,['#b98a6c','#a9785c'][i%2],33+i)}
  sc.add(y.ag(3),u.ag(0));for(const [id,x,z,a] of [['kub_nuri',6.4,-4.6,.3],['kub_zehra',-9.4,1.2,.6]]){this.koy(id,x,z,a);this.engel.push({x,z,r:.5})}const S3=seeded(5);this.kubG=Array.from({length:8},(_,i)=>({x:-7+S3()*26,z:i%2?4+S3()*.6:1.6+S3()*.6,d:i%3?1:-1,v:1+S3()*.4}));this.yer.kuba.kal=new Kalabalik(sc,8)},
oynat(dt,t){const K=this.yer.kuba.kal,y=this.yav,M=this.mod;this.kubG.forEach((h,i)=>{h.x+=h.d*h.v*dt;if(h.x>20)h.d=-1;if(h.x<-8)h.d=1;const yak=Math.hypot(h.x-y.x,h.z-y.z)<1.3?.9:0;h.k=lerp(h.k||0,yak,1-Math.pow(.1,dt));K.koy(i,h.x,h.z+h.k,h.d>0?Math.PI/2:-Math.PI/2)});K.bitir();this.kubSu.forEach((m,i)=>m.scale.set(1+Math.sin(t*20+i)*.15,1,1));
  const D=M&&M.ayk,bit=!!S.q['kub-ayak'];this.ayH.visible=!!D&&D.n<4;this.ayk.forEach((m,i)=>{const h=RAFK,raf=[h[0]-1.9+m.c*1.25+(i%2?.24:-.24),1.27,h[1]-1.1];if(!D){m.visible=bit;m.position.set(...raf);m.rotation.y=0;return}m.visible=true;const p=D.yer(D.L.indexOf(i));if(D.al[i]){for(const [e,k] of [['x',0],['y',1],['z',2]])m.position[e]=lerp(m.position[e],raf[k],1-Math.pow(.01,dt));m.rotation.y=lerp(m.rotation.y,0,.1)}else{m.position.set(p[0],D.s===i?.45+Math.sin(t*6)*.06:.02,p[1]);m.rotation.y=(i*1.7)%1.1-.5}});if(D){const p=D.yer(D.c);this.ayH.position.set(p[0],.05,p[1]);this.ayH.scale.setScalar(1+Math.sin(t*6)*.06)}},
hedef:ziyHedef(KUBSIRA,DURAKKB,function(d){if(Q.id==='kub-ayak')return{x:RAFK[0],z:RAFK[1]+1.4,hale:1};return d.ab?{x:KAPK[0],z:KAPK[1],hale:1}:{x:CESK[0],z:CESK[1],hale:1}})};
const KubAyak={async talk(){const id='kub-ayak';if(Q&&Q.id===id)return this.basla();if(!S.q[id])await talk('kub_nuri','Hoş geldin! Burası İslam’ın <b>ilk mescidi</b>. Yapılırken Peygamberimiz (s.a.s.) de <b>taş taşıdı</b>.','Kapıda ayakkabılar karışmış. <b>Çiftlerini</b> bulur musun?');else await say('kub_nuri','Ayakkabılar yine karışmış! Toplayalım mı?');if(await begin(id,'kub_nuri','Ayakkabıların <b>çiftini</b> bul'))await this.basla()},
  async basla(){if(!(Q&&Q.id==='kub-ayak'))return say('pusula','Mescide <b>ayakkabısız</b> gireriz. Ayakkabıyı da düzgün koyarız.');if(!await this.oyna()){objective('Ayakkabılığa git');return sonra('kub_nuri')}await say('kub_nuri','Pırıl pırıl oldu! Kimse sana söylemeden iyilik yapmak ne güzel.');await finish('kub-ayak')},
  oyna(){const y=U3.yav,es=[y.x,y.z,y.a],[X,Z]=RAFK,D={L:shuffle([0,1,2,3,4,5,6,7]),al:{},s:-1,c:0,n:0,yer:k=>[X+(k%4-1.5)*1.45,Z+1.1+(k>>2)*1.5]};let bek=0,u=0;return U3.bolum({ayk:D,kam:()=>[X,4.9,Z+7.4,X,.55,Z+.6],ipucu:`<span>${g('MOVE')} Seç</span><span>${g('A')} Al</span>`,durum:()=>({ayk:1,L:D.L,al:D.al,s:D.s,c:D.c,n:D.n}),
    init(){y.x=X-4;y.z=Z+2.4;y.a=1.6;U3.kp=null;Game.fade=1;this.yaz()},yaz(){bas3(`${kac(D.n,4)}<br>${D.n>3?'Hepsi yerinde!':D.s<0?'Bir ayakkabı seç':'Şimdi <b>eşini</b> bul'}`)},kapat(){[y.x,y.z,y.a]=es;U3.kp=null;Game.fade=1},
    tikla(p){let b=-1,d=120;D.L.forEach((i,k)=>{if(D.al[i])return;const q=D.yer(k),v=new T3.Vector3(q[0],.25,q[1]).project(U3.cam),m=Math.hypot((v.x+1)*960-p.x,(1-v.y)*540-p.y);if(m<d){d=m;b=k}});if(b>=0){D.c=b;this.A()}},
    A(){const i=D.L[D.c];if(D.n>3||D.al[i])return;if(D.s<0){D.s=i;Snd.pick()}else if(D.s===i){D.s=-1;Snd.back()}else if(i>>1===D.s>>1){D.al[i]=D.al[D.s]=1;D.s=-1;D.n++;D.n>3?Snd.fanfare():Snd.good();if(D.n<4){let k=0;while(D.al[D.L[k]])k++;D.c=k}}else{Snd.hint();toast('Renkleri aynı değil. Eşini ara.',2000)}this.yaz()},
    tik(dt){if(D.n>3){u+=dt;if(u>1.7)this.bit(true);return}bek-=dt;const a=Input.x>.45?1:Input.x<-.45?-1:0,b=Input.y>.45?1:Input.y<-.45?-1:0;if(!a&&!b){bek=0;return}if(bek>0)return;bek=.24;let c=D.c%4,r=D.c>>2;if(b)r=clamp(r+b,0,1);else c=clamp(c+a,0,3);if(r*4+c!==D.c){D.c=r*4+c;Snd.move()}}})}};
const KubNamaz={async talk(){const id='kub-namaz';if(Q&&Q.id===id)return say('kub_zehra',Q.data.ab?'Abdestin tamam. Şimdi mescide girelim.':'Önce çeşmede <b>abdest</b> alalım.');
    if(!S.q[id])await talk('kub_zehra','Peygamberimiz (s.a.s.) cumartesi günleri Kuba’ya gelirdi. Bazen <b>yürüyerek</b>, bazen <b>binekle</b>.','“Güzelce abdest alıp Kuba’da namaz kılana <b>umre sevabı</b> vardır” buyurdu. Sen de kılmak ister misin?');else await say('kub_zehra','Yine iki rekât kılalım mı?');await begin(id,'kub_zehra','Çeşmede <b>abdest al</b>',{ab:0})},
  async abdest(){const D=Q&&Q.id==='kub-namaz'?Q.data:null;if(!D)return say('pusula','Namazdan önce burada <b>abdest</b> alırız.');if(D.ab)return say('pusula','Abdest aldık bile. Şimdi mescide!');
    while(await choose('pusula','Abdeste nasıl başlarız?',['Niyet eder, besmele çekeriz','Önce ayağımızı yıkarız'])!==0){Snd.hint();await say('pusula','Ayaklar <b>en son</b> yıkanır. Başta ne yaparız?')}
    for(const s of ['Eller…','Ağız ve burun…','Yüz…','Kollar…','Baş ve kulaklar…','Ayaklar…']){toast(s,650);Snd.tone(520,0,.16,.04,'sine',360);await new Promise(r=>setTimeout(r,680))}if(!(Q&&Q.data===D))return;D.ab=1;Snd.lamp();objective('Mescidin <b>kapısına</b> yürü')},
  async gir(){const D=Q&&Q.id==='kub-namaz'?Q.data:null;if(!D)return this.talk();if(!D.ab)return say('pusula','Önce <b>abdest</b> alalım. Çeşme solda.');let u=0;const y=U3.yav;
    if(!await ziyBol(()=>U3.bolum({el:1,kam:()=>[-3.2,2.3,-1.2,0,2.4-Math.min(1,u/4)*.6,KAPK[1]-.4],ipucu:'<span>🤍</span>',durum:()=>({bakis:1}),init(){y.x=0;y.z=KAPK[1]+.6;y.a=Math.PI;U3.kp=null;Game.fade=1;bas3('Mescitte iki rekât namaz kıldık.<br>Şimdi <b>dua</b> ediyoruz');U3.dua('اٰمِينَ','Allah’ım, namazımızı kabul et. Âmin.',null,3600)},tik(dt){u+=dt;if(u>4)this.bit(true)},kapat(){U3.kp=null;Game.fade=1}})))return;await say('kub_zehra','Allah kabul etsin!');await finish('kub-namaz')}};
SCN.kuba=()=>{U3.sec('kuba');const E=[U3.kisiEnt('kub_nuri',()=>KubAyak.talk()),U3.kisiEnt('kub_zehra',()=>KubNamaz.talk()),{x:RAFK[0],z:RAFK[1]+1.4,r:2.1,label:'Ayakkabılığa bak',ayk:1,act:()=>KubAyak.basla()},{x:CESK[0],z:CESK[1],r:2.2,label:'Abdest al',ces:1,act:()=>KubNamaz.abdest()},{x:KAPK[0],z:KAPK[1],r:2.1,label:'Mescide gir',kapi:1,act:()=>KubNamaz.gir()},
   {x:DURAKKB[0],z:DURAKKB[1],r:2.4,label:'Otobüse bin',oto:1,act:otobusSor(['Medine’ye dön',()=>otobusle('medine')],['Uhud’a git',()=>otobusle('uhud')],['Kıbleteyn’e git',()=>otobusle('kibleteyn')])}];
  return U3.sahne({city:'medine',yon:.1,start:[3,8],at:{gemi:[3,8]},ents:E})};

/* ================= KIBLETEYN ================= */
/* pusula açısı: kuzey 0, saat yönünde. Medine'den Kudüs kuzey-kuzeybatı, Mekke güney */
const DURAKBzy=[15,12],KIBM=[0,2],KIBYON=[['Kudüs',-.49,'🕌'],['Semerkant',.88,'✨'],['Mekke',3.09,'🕋']],KIBU=9;
U3.yer.kibleteyn={sinir:[-22,-14,44,34],alan:[[-18,18,-9,15]],sira:ziySira(KIBSIRA,medSira),yolda:medYolda,sis:'#f4e6c8',hava:ZHAVA,
kur(sc){const y=new Yigin(),u=new Yigin(),R=seeded(27);this.zemin(-220,220,-220,220,kumDoku('#d8bf92',40),-.06);this.zemin(-20,20,-11,17,tasYer('#d6cbb2',['#e9e0cc','#dfd5bd','#f0e8d6'],[7,5],6),0);
  y.kutu(34,8,18,'#fbfaf4',0,0,-20.6,{g:.08});y.kutu(34.6,.4,18.6,'#e2dccb',0,8,-20.6);for(let i=0;i<9;i++){if(i===4)continue;y.it(-14.4+i*3.6,0,-11.5);y.ekle(kemerGeo(2.9,6.6,1.3,4,.35),'#ffffff',0,0,0);y.kutu(1.2,4.8,.1,'#7f96a0',0,0,-.1);y.cik()}y.ekle(kemerGeo(5,9,2.8,4.6,1),'#ffffff',0,0,-11.3);y.kutu(2.7,5.6,.1,'#7a4f2a',0,0,-11.5);y.kutu(5.4,.35,1.3,'#e2dccb',0,9,-11.3);levha3(sc,'Kıbleteyn Mescidi',4.6,.85,0,8.1,-10.74);
  for(const x of [-7.4,7.4]){kubbe3(y,x,8.3,-20,4.2,'#fbfaf4',{kas:'#efe9da'})}for(const x of [-15.6,15.6])minareAk(y,x,-13,25);this.duvar.push([-17.6,17.6,-40,-10.6,12]);
  // yerdeki büyük pusula
  {const m=new T3.Mesh(new T3.CircleGeometry(4.6,56),new T3.MeshLambertMaterial({map:doku(1024,1024,(c,w)=>{const o=w/2;c.fillStyle='#e9dfc6';c.fillRect(0,0,w,w);for(const [r,k,l] of [[500,'#1f5f5a',16],[430,'#c9a24a',8],[200,'#c9a24a',6]]){c.strokeStyle=k;c.lineWidth=l;c.beginPath();c.arc(o,o,r,0,TAU);c.stroke()}star(c,o,o,400,8,.34,0,'#cbb98f');star(c,o,o,410,4,.2,-Math.PI/2,'#1f5f5a');c.font='bold 92px '+FONT;c.textAlign='center';c.textBaseline='middle';c.fillStyle='#7a3f1e';for(const [t,x,z] of [['K',0,-466],['D',466,0],['G',0,466],['B',-466,0]])c.fillText(t,o+x,o+z)})}));m.rotation.x=-Math.PI/2;m.position.set(KIBM[0],.025,KIBM[1]);m.receiveShadow=true;sc.add(m)}
  this.kibL=KIBYON.map(([t,a,i])=>{const x=KIBM[0]+Math.sin(a)*KIBU,z=KIBM[1]-Math.cos(a)*KIBU;y.sil(.07,.09,2,'#7a5638',x,0,z,{k:8});y.top(.12,P.saf,x,2.05,z,{k:8,k2:6});this.engel.push({x,z,r:.35});const s=yaziBalon(`${i} ${t}`,'#fff6dc','#1f5f5a');s.position.set(x,2.5,z);sc.add(s);return s});
  {const s=new T3.Shape();s.moveTo(0,1.5);s.lineTo(.8,.2);s.lineTo(.3,.3);s.lineTo(.3,-1.2);s.lineTo(-.3,-1.2);s.lineTo(-.3,.3);s.lineTo(-.8,.2);const m=new T3.Mesh(new T3.ShapeGeometry(s),new T3.MeshBasicMaterial({color:'#f2a93b',side:T3.DoubleSide,transparent:true,opacity:.92}));m.rotation.order='YXZ';m.visible=false;sc.add(m);this.kibOk=m}
  for(const [x,z,s] of [[-17,4,1.1],[-16.4,-7,1],[17,-4,1.1],[-13,13.4,1.15]]){palmiye3(y,x,z,s);y.sil(1,1.1,.22,'#cdbf9c',x,0,z,{k:12});this.engel.push({x,z,r:1})}for(const [x,z] of [[-8.4,-8],[8.4,-8],[-15,10]]){fener(y,x,z);this.engel.push({x,z,r:.35})}
  otobus3(sc,15,15.6,Math.PI,'MEDİNE');this.kutuE(11,19,14.2,17);{const D=['#eadfc8','#dccdb0','#f3ead8','#d6c3a2'];for(let i=0;i<44;i++){const a=i/44*TAU,r=48+R()*34,x=Math.cos(a)*r,z=Math.sin(a)*r;if(z<-4&&Math.abs(x)<24)continue;apartman(u,x,z,8+R()*5,7+R()*9,8+R()*4,D[i%4],-a+Math.PI/2)}for(let i=0;i<9;i++)dag(u,-190+i*46,-180-R()*20,90,24+R()*22,60,['#a9604a','#b56d55'][i%2],63+i)}
  sc.add(y.ag(3),u.ag(0));this.koy('kib_idris',-6.6,3.4,.9);this.engel.push({x:-6.6,z:3.4,r:.5})},
oynat(dt,t){const M=this.mod,y=this.yav,k=M&&M.kib;this.kibL.forEach(s=>{s.visible=!UI.top();s.boy(.95)});this.kibOk.visible=!!k;if(k){this.kibOk.position.set(y.x+Math.sin(y.a)*2.4,.09,y.z+Math.cos(y.a)*2.4);this.kibOk.rotation.set(-Math.PI/2,y.a+Math.PI,0)}},
hedef:ziyHedef(KIBSIRA,DURAKBzy,()=>({x:KIBM[0],z:KIBM[1],hale:1}))};
const KibYon={async talk(){const id='kib-yon';if(Q&&Q.id===id)return this.basla();if(!S.q[id])await talk('kib_idris','Namazda döndüğümüz yöne <b>kıble</b> deriz. Bu mescidin adı “<b>iki kıble</b>” demek. Neden mi?','Yerdeki <b>pusulanın</b> ortasında dur. Birlikte görelim!');else await say('kib_idris','Yönleri bir daha bulalım mı?');if(await begin(id,'kib_idris','<b>Pusulanın</b> ortasına yürü'))await this.basla()},
  async basla(){if(!(Q&&Q.id==='kib-yon'))return say('pusula','Yerde kocaman bir <b>pusula</b> var. K harfi <b>kuzeyi</b> gösterir.');if(!await this.oyna()){objective('<b>Pusulanın</b> ortasına yürü');return sonra('kib_idris')}
    while(await choose('kib_idris','Bugün namazda nereye döneriz?',['Kâbe’ye','Kudüs’e','Kuzeye'])!==0){Snd.hint();await say('kib_idris','En son hangi yöne döndük? Hatırla.')}Snd.good();await say('kib_idris','Evet, <b>Kâbe’ye</b>! Ama ilk kıblemiz Mescid-i Aksâ da kalbimizdedir.');await finish('kib-yon')},
  oyna(){const y=U3.yav;let n=0,sor=0,hd=null;const yon=i=>Math.PI-KIBYON[i][1],HD=[0,2];return U3.bolum({kib:1,kam:()=>[y.x-Math.sin(y.a)*6.6,3.7,y.z-Math.cos(y.a)*6.6,y.x+Math.sin(y.a)*4,1.7,y.z+Math.cos(y.a)*4],ipucu:`<span>${g('MOVE')} Sağa, sola dön</span><span>${g('A')} Bu yön!</span>`,durum:()=>({kib:n,sor,a:y.a,h:yon(HD[Math.min(n,1)])}),
    init(){y.x=KIBM[0];y.z=KIBM[1];y.a=Math.PI/2+.25;U3.kp=null;Game.fade=1;this.yaz()},yaz(){bas3(n?`${kac(1,2)}<br>Yeni kıble: <b>Kâbe</b>! <b>Mekke’ye</b> dön`:`${kac(0,2)}<br>İlk kıble: Mescid-i Aksâ. <b>Kudüs’e</b> dön`)},kapat(){U3.yaw=y.a+Math.PI;U3.kp=null},
    bak(){let b=-1,d=.32;KIBYON.forEach((_,i)=>{const q=Math.abs(aci(y.a,yon(i)));if(q<d){d=q;b=i}});return b},
    tikla(p){let b=-1,d=170;U3.kibL.forEach((s,i)=>{const v=s.position.clone().project(U3.cam);if(v.z>1)return;const m=Math.hypot((v.x+1)*960-p.x,(1-v.y)*540-p.y);if(m<d){d=m;b=i}});if(b>=0)hd=b},
    A(){if(sor)return;const i=this.bak();if(i<0){Snd.hint();return void toast('Bir <b>levhaya</b> doğru dön, sonra bas.',2200)}if(i!==HD[n]){Snd.hint();return void toast(`Orası <b>${KIBYON[i][0]}</b>. ${n?'Mekke':'Kudüs'} hangi yanda?`,2400)}
      sor=1;Snd.good();y.a=yon(i);(async()=>{if(!n){await say('kib_idris','Müslümanlar önce <b>Kudüs’e</b>, Mescid-i Aksâ’ya doğru namaz kılardı.');if(U3.mod!==this)return;await say('kib_idris','Sonra Allah’tan <b>yeni emir</b> geldi: Artık <b>Kâbe’ye</b> dönün!');if(U3.mod!==this)return;n=1;this.yaz();sor=0}else{Snd.lamp();await say('kib_idris','Emir gelince cemaat burada, <b>namazın içinde</b> Kâbe’ye döndü.');this.bit(true)}})()},
    tik(dt){if(sor)return;const ix=yon3()[0];if(hd!==null){const f=aci(y.a,yon(hd));y.a+=clamp(f,-2.8*dt,2.8*dt);if(Math.abs(f)<.03){hd=null;this.A()}}else if(Math.abs(ix)>.25)y.a-=ix*1.7*dt}})}};
SCN.kibleteyn=()=>{U3.sec('kibleteyn');const E=[U3.kisiEnt('kib_idris',()=>KibYon.talk()),{x:KIBM[0],z:KIBM[1],r:2,label:'Pusulaya bak',pus:1,act:()=>KibYon.basla()},{x:DURAKBzy[0],z:DURAKBzy[1],r:2.2,label:'Otobüse bin',oto:1,act:otobusSor(['Medine’ye dön',()=>otobusle('medine')],['Uhud’a git',()=>otobusle('uhud')],['Kuba’ya git',()=>otobusle('kuba')])}];
  return U3.sahne({city:'medine',yon:.35,start:[6.4,9],at:{gemi:[6.4,9]},ents:E})};

/* ---------- Seyahat defterinde ziyaret yerleri sayfası ---------- */
{const ZIY=['arafat','hira','uhud','kuba','kibleteyn'],b=Menu.book;Menu.book=function(pg){if(pg===undefined&&Game.sc&&ZIY.includes(U3.simdi)&&Game.sc.city)pg=6;else if(pg===undefined&&Game.sc&&Game.sc.city&&['turkistan','baykonur','tanri'].includes(S.port))pg=5;
  if(pg!==6){b.call(this,pg);const e=UI.top()&&$('[data-v=pg]',UI.top().el);if(pg===5&&e){e.textContent='Ziyaret yerleri →';const p=UI.top(),o=p.onPress;p.onPress=function(v,f){if(v==='pg'){p.close();return Menu.book(6)}return o.call(this,v,f)}}return}
  const row=(h,L)=>`<h3>${h}</h3><div class="sr">${L.map(id=>`<div class="sl ${S.q[id]?'has':''}"><span>${S.q[id]?QUESTS[id].i:'·'}</span><em>${QUESTS[id].t}</em></div>`).join('')}</div>`;
  const p=UI.open({cls:'card book',html:`<div class="cd wide"><h2>Yavuz Selim'in seyahat defteri</h2>${row('Arafat ve Hira',[...ARFSIRA,...HIRSIRA])+row('Uhud',UHUSIRA)+row('Kuba ve Kıbleteyn',[...KUBSIRA,...KIBSIRA])}<div class="row jc"><button class="btn f" data-v="x">${g('A')} Kapat</button><button class="btn f sec" data-v="pg">← İstanbul, Londra, Mektep</button></div></div>`,onPress(v){p.close();if(v==='pg')Menu.book(0)},onB(){p.close()}})}}
