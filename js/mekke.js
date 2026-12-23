'use strict';
/* Mekke ve Mina: ibadet, yardımlaşma ve gayret görevleri.
   Kurallar: ibadetin karşılığı altın değildir; dua ve tekbir asla bilgisayara okutulmaz; peygamberler çizilmez. */
const AR={euzu:'أَعُوذُ بِاللهِ مِنَ الشَّيْطَانِ الرَّجِيمِ',besmele:'بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيمِ',tekbir:'بِسْمِ اللهِ اللهُ أَكْبَرُ'};
const EUZU='Eûzü billâhi mineşşeytânirracîm. Bismillâhirrahmânirrahîm.',TEKBIR='Bismillâhi Allâhü ekber';
CITYQ.mekke=['mek-tavaf','mek-say','mek-namaz','mek-sadaka','mek-zemzem','mek-bes','mek-besmele','mek-tas','mek-gayret'];CITYN.mekke='MEKKE';
Object.assign(QUESTS,{
 'mek-tavaf':{t:'Tavaf',i:'🕋',h:'Mekke mührü',learn:['b:savt','b:tavaf'],fact:'Tavaf, Kâbe’yi sola alıp etrafında yedi kez dönmektir. Her dönüşe “şavt” denir.'},
 'mek-say':{t:"Safa ile Merve",i:'⛰️',h:'Zemzem matarası',learn:['b:safa','b:hacer'],fact:'Hz. Hacer umudunu kesmedi, Allah da onlara zemzemi verdi. Sa’y Safa’da başlar, yedincide Merve’de biter.'},
 'mek-namaz':{t:'Abdest ve namaz',i:'🕌',h:'Küçük seccade',learn:['b:abdest','b:vakit','b:kible'],fact:'Namaz günde beş vakit kılınır. Rükûdan sonra doğrulur, sonra iki kez secde ederiz. Kıblemiz Kâbe’dir.'},
 'mek-sadaka':{t:'Sadaka',i:'🤲',iy:()=>`🪣 Kuyu: ${Math.min(5,S.sad||0)} / 5`,learn:['b:sadaka','b:guler'],fact:'Peygamberimiz (s.a.s.) “Sadaka malı eksiltmez” buyurur. Güler yüz ve yardım etmek de sadakadır.'},
 'mek-zemzem':{t:'Zemzem ikramı',i:'💧',learn:['b:kardes'],fact:'Hacılar dünyanın her yerinden gelir. Dilleri ayrıdır ama hepsi “Selâmün aleyküm” diye selamlaşır.'},
 'mek-bes':{t:"İslam'ın beş şartı",i:'🏛️',learn:['b:bes','b:zekat','b:oruc'],fact:'Beş şart: kelime-i şehadet getirmek, namaz kılmak, oruç tutmak, zekât vermek ve hacca gitmek.'},
 'mek-besmele':{t:'Vesvese bulutu',i:'☁️',h:'Işık kandili',learn:['b:besmele','b:vesvese'],fact:'Aklına kötü bir fikir gelince Allah’a sığın: Eûzü-Besmele çek, sonra doğru olanı yap.'},
 'mek-tas':{t:'Şeytan taşlama',i:'🪨',h:'Taş kesesi',learn:['b:cemre','b:sembol'],fact:'Orada gerçek bir şeytan yok. Cemreye yedi küçük taş atmak, “Kötülüğe uymayacağım” demenin sembolüdür.'},
 'mek-gayret':{t:"Nur Dağı'na gayret",i:'🌄',h:'Nur Dağı resmi',learn:['b:cihad','b:oku'],fact:'Cihad, Allah rızası için gayret etmektir. Öğrenmek, öfkeni tutmak, haksızlığa karşı durmak da gayrettir.'}});
Object.assign(FACTS,{
 'b:savt':{q:'Kâbe’nin etrafındaki bir tam dönüşe ne denir?',a:'Şavt',w:['Secde','Vakit'],h:'Yedi şavt bir tavaf eder.'},
 'b:tavaf':{q:'Tavafta Kâbe hangi yanımızda kalır?',a:'Sol yanımızda',w:['Sağ yanımızda','Arkamızda'],h:'Kâbe’yi solumuza, kalbimizin tarafına alırız.'},
 'b:safa':{q:'Sa’y hangi iki tepe arasında yapılır?',a:'Safa ile Merve',w:['Nur ile Uhud','Mina ile Arafat'],h:'Safa’da başlar, Merve’de biter.'},
 'b:hacer':{q:'Safa ile Merve arasında oğlu için su arayan kimdi?',a:'Hz. Hacer',w:['Hz. Meryem','Hz. Hatice'],h:'Hz. Hacer, oğlu Hz. İsmail için su aradı. Sonunda zemzem çıktı.'},
 'b:abdest':{q:'Namazdan önce ne alırız?',a:'Abdest',w:['Bilet','Zekât'],h:'Ellerimizi, yüzümüzü, kollarımızı yıkar, başımızı mesheder, ayaklarımızı yıkarız.'},
 'b:vakit':{q:'Günde kaç vakit namaz vardır?',a:'Beş',w:['Üç','Yedi'],h:'Sabah, öğle, ikindi, akşam, yatsı.'},
 'b:kible':{q:'Namaz kılarken hangi yöne döneriz?',a:'Kâbe’ye',w:['Kuzeye','Denize'],h:'Dünyanın her yerinde kıble Kâbe’dir.'},
 'b:sadaka':{q:'Sadaka vermek malı eksiltir mi?',a:'Hayır, eksiltmez',w:['Evet, bitirir','Yalnız kışın eksiltir'],h:'Peygamberimiz (s.a.s.) “Sadaka malı eksiltmez” buyurur.'},
 'b:guler':{q:'Hiç paramız yoksa nasıl sadaka verebiliriz?',a:'Güler yüzle ve yardımla',w:['Hiç veremeyiz','Borç alarak'],h:'Güler yüz de, bir işin ucundan tutmak da sadakadır.'},
 'b:kardes':{q:'Müslümanlar her ülkede nasıl selamlaşır?',a:'Selâmün aleyküm',w:['Good night','Afiyet olsun'],h:'“Selam, esenlik üzerinize olsun” demektir.'},
 'b:bes':{q:'Hangisi İslam’ın beş şartından biridir?',a:'Oruç tutmak',w:['Erken kalkmak','Spor yapmak'],h:'Şehadet, namaz, oruç, zekât, hac.'},
 'b:zekat':{q:'Zenginlerin malının bir kısmını ihtiyacı olanlara vermesine ne denir?',a:'Zekât',w:['Sa’y','Ezan'],h:'Zekât beş şarttan biridir.'},
 'b:oruc':{q:'Hangi ayda oruç tutarız?',a:'Ramazan',w:['Ocak','Eylül'],h:'Ramazan ayında oruç tutar, sonunda bayram ederiz.'},
 'b:besmele':{q:'İşe başlarken ne deriz?',a:'Bismillâhirrahmânirrahîm',w:['Hoşça kal','Geçmiş olsun'],h:'“Rahmân ve Rahîm olan Allah’ın adıyla” demektir.'},
 'b:vesvese':{q:'Aklımıza kötü bir fikir gelince önce ne yaparız?',a:'Allah’a sığınırız',w:['Hemen yaparız','Başkasına kızarız'],h:'Eûzü-Besmele çeker, sonra doğru olanı yaparız.'},
 'b:cemre':{q:'Bayramın ilk günü büyük cemreye kaç taş atılır?',a:'Yedi',w:['Üç','Yirmi'],h:'Yedi küçük taş, teker teker.'},
 'b:sembol':{q:'Şeytan taşlamak ne anlatır?',a:'Kötülüğe uymayacağımızı',w:['Taşların güzelliğini','Kimin uzağa attığını'],h:'Taş atmak bir semboldür: vesveseye “hayır” demek.'},
 'b:cihad':{q:'Cihad kelimesinin kökünde hangi anlam vardır?',a:'Gayret etmek',w:['Uyumak','Yarışmak'],h:'Allah rızası için iyilikte gayret etmek de cihaddır.'},
 'b:oku':{q:'Kur’an’ın ilk inen emri nedir?',a:'Oku',w:['Koş','Bekle'],h:'İlk vahiy Nur Dağı’ndaki Hira mağarasında geldi: “Yaratan Rabbinin adıyla oku!”'}});
Object.assign(FLAG,{
 id:{n:'Endonezya',r:1.5,d(c,h){box(c,0,0,1.5*h,h,'#fff');box(c,0,0,1.5*h,h/2,'#ce1126')}},
 ng:{n:'Nijerya',r:2,d(c,h){box(c,0,0,2*h,h,'#fff');box(c,0,0,2*h/3,h,'#008751');box(c,4*h/3,0,2*h/3,h,'#008751')}},
 bd:{n:'Bangladeş',r:5/3,d(c,h){box(c,0,0,5/3*h,h,'#006a4e');el(c,.75*h,.5*h,h/3,h/3,'#f42a41')}}});
Object.assign(FINFO,{id:'Üstte kırmızı, altta beyaz iki yatay şerit.',ng:'Dikey üç şerit: yeşil, beyaz, yeşil.',bd:'Yeşil zeminde kırmızı bir güneş.'});
const IH={top:'#fbfaf5',pants:'#efebe0',skirt:1};
Object.assign(CAST,{
 abdullah:{name:'Abdullah Dede',skin:'#d9a273',hair:'#c9c6c0',hs:'short',mous:1,...IH},hatice:{name:'Hatice Teyze',skin:'#eebf98',hair:'#3f7a6b',hs:'scarf',top:'#3f7a6b',pants:'#2f5a50',skirt:1},
 bilal:{name:'Bilal Ağabey',skin:'#6f452c',hair:'#fff',hs:'cap',cap:'#fff',top:'#e6efe9',pants:'#cfd9d2',skirt:1},zeyd:{name:'Zeyd',skin:'#c98d62',hair:'#2a1d17',hs:'short',top:'#c4933a',vest:'#7a4a29',pants:'#5a4a3a'},
 meryem:{name:'Meryem Abla',skin:'#f2c6a0',hair:'#5b7fc4',hs:'scarf',top:'#5b7fc4',pants:'#3f5a92',skirt:1,apron:'#e9edf0'},halime:{name:'Halime Öğretmen',skin:'#e2ae84',hair:'#a4485e',hs:'scarf',top:'#a4485e',pants:'#6d2f40',skirt:1,glasses:1},
 yusuf:{name:'Yusuf',kid:1,skin:'#c98d62',hair:'#1c1411',hs:'boy',top:'#e9e4d2',vest:'#5f8f58',pants:'#6a5a48'},omer:{name:'Ömer Amca',skin:'#d49b6c',hair:'#5d554d',hs:'short',mous:1,...IH},salih:{name:'Salih Amca',skin:'#dba275',hair:'#8d8a86',hs:'cap',cap:'#7a5a3a',top:'#8b7a55',pants:'#5a4a35',mous:1,bag:1},
 h_ng:{name:'Hacı',skin:'#5d3824',hair:'#17110f',hs:'short',...IH},h_id:{name:'Hacı',skin:'#d8a273',hair:'#f3f0e6',hs:'scarf',top:'#f3f0e6',pants:'#ddd8c8',skirt:1},h_bd:{name:'Hacı',skin:'#a86c43',hair:'#1f1815',hs:'short',mous:1,...IH},h_tr:{name:'Hacı',skin:'#eebd96',hair:'#d8cdb4',hs:'scarf',top:'#d8cdb4',pants:'#bfb396',skirt:1}});
const HACI=[{skin:'#6b4129',hair:'#17110f',hs:'short',...IH},{skin:'#eebd96',hair:'#f6f2e6',hs:'scarf',top:'#f6f2e6',pants:'#ddd',skirt:1},{skin:'#c98d62',hair:'#2a1d17',hs:'short',...IH},{skin:'#e2ae84',hair:'#8fa9b8',hs:'scarf',top:'#8fa9b8',pants:'#6d8696',skirt:1},{skin:'#f3cba8',hair:'#a5a09a',hs:'short',...IH},{skin:'#8a5636',hair:'#3a3f45',hs:'scarf',top:'#3a3f45',pants:'#2a2f35',skirt:1}].map((q,i)=>({name:'Hacı'+'.'.repeat(i),...q}));

/* ================= ÇİZİMLER ================= */
/* Kâbe: ön yüzde kapı; Hacerülesved kapının solundaki köşede. Taban ortası (0,0), genişlik 320 */
function kabe(c,x,y,s){c.save();c.translate(x,y);c.scale(s,s);po(c,[-160,-330,160,-330,176,-376,-144,-376],'#cfcabd');po(c,[-150,-334,156,-334,168,-370,-136,-370],'#e6e2d6');po(c,[160,-330,176,-376,176,-40,160,0],'#0d0d10');
  box(c,-160,-330,320,330,'#19191d');for(let i=-150;i<160;i+=20)box(c,i,-326,2,308,'rgba(255,255,255,.035)');box(c,-160,-262,320,34,'#b98a2e');box(c,-160,-258,320,3,'#f0d489');box(c,-160,-235,320,3,'#f0d489');for(let i=-150;i<160;i+=20)star(c,i+10,-245,8,8,.6,0,'#f3dc9c');for(let i=-130;i<150;i+=52)rr(c,i,-216,24,14,7,'#b98a2e');
  po(c,[-168,0,168,0,160,-20,-160,-20],'#c9c3b4');
  rr(c,-88,-146,54,96,[8,8,0,0],'#a87b22');rr(c,-83,-141,48,91,[6,6,0,0],'#e2b751');box(c,-60,-141,3,91,'#a87b22');for(const k of [-118,-92,-70]){box(c,-80,k,18,14,'#b98a2e');box(c,-54,k,18,14,'#b98a2e')}
  el(c,-152,-52,15,19,'#c9ced2');el(c,-152,-52,9,12,'#1d1512');c.restore()}
function hicr(c,x,y,s){c.save();c.translate(x,y);c.scale(s,s);c.lineCap='round';c.beginPath();c.ellipse(178,-44,100,62,0,-Math.PI/2,Math.PI/2);c.strokeStyle='#b9b3a3';c.lineWidth=30;c.stroke();c.beginPath();c.ellipse(178,-56,100,62,0,-Math.PI/2,Math.PI/2);c.strokeStyle='#f2efe6';c.lineWidth=26;c.stroke();c.restore()}
function makam(c,x,y,s){c.save();c.translate(x,y);c.scale(s,s);el(c,0,2,24,7,'rgba(20,35,45,.2)');box(c,-17,-12,34,12,'#d9d3c3');rr(c,-14,-54,28,44,4,'rgba(240,205,110,.75)');for(const k of [-14,-1,11])box(c,k,-54,3,44,'#b98a2e');el(c,0,-54,16,16,'#d9a93c');ln(c,[0,-68,0,-80],'#d9a93c',4);c.restore()}
function minare(c,x,y,h){box(c,x-15,y-h,30,h,'#efe7d6');box(c,x+4,y-h,11,h,'rgba(120,95,60,.16)');for(const k of [.35,.62,.86]){rr(c,x-24,y-h*k,48,12,4,'#d8ccb2')}box(c,x-10,y-h-60,20,60,'#efe7d6');po(c,[x-14,y-h-60,x+14,y-h-60,x,y-h-104],'#8fa58f');el(c,x,y-h-110,5,5,P.saf)}
function revak(c,x0,x1,y,h){box(c,x0,y-h,x1-x0,h,'#eadfc8');box(c,x0,y-h-14,x1-x0,16,'#d8ccb2');for(let x=x0+16;x<x1-50;x+=74){rr(c,x,y-h+26,48,h-26,[24,24,0,0],'#a9957a');rr(c,x+7,y-h+36,34,h-36,[17,17,0,0],'#6f6253')}for(let x=x0;x<x1;x+=74)po(c,[x+2,y-h-14,x+14,y-h-34,x+26,y-h-14],'#d8ccb2')}
function tepe(c,x,y,w,h,col,gl){c.beginPath();c.moveTo(x-w/2,y);c.bezierCurveTo(x-w*.3,y-h*.55,x-w*.16,y-h,x,y-h);c.bezierCurveTo(x+w*.14,y-h,x+w*.3,y-h*.45,x+w/2,y);c.closePath();c.fillStyle=col;c.fill();if(gl){c.save();c.clip();po(c,[x,y-h,x+w/2,y-h,x+w/2,y,x+w*.08,y,x-w*.04,y-h*.5],'rgba(60,35,20,.16)');c.restore()}}
function palmiye(c,x,y,s,t){c.save();c.translate(x,y);c.scale(s,s);el(c,0,2,40,9,'rgba(20,35,45,.2)');c.beginPath();c.moveTo(-10,0);c.quadraticCurveTo(-2,-110,8,-200);c.lineTo(20,-200);c.quadraticCurveTo(12,-100,12,0);c.fillStyle='#8a6a48';c.fill();for(let i=0;i<8;i++){const a=-2.9+i*.38+Math.sin(t+i)*.03,q=96;c.beginPath();c.moveTo(14,-200);c.quadraticCurveTo(14+Math.cos(a)*q*.6,-226+Math.sin(a)*q*.7,14+Math.cos(a)*q,-176+Math.sin(a)*q*.55);c.strokeStyle=i%2?'#6f9a5c':'#5a8450';c.lineWidth=15;c.lineCap='round';c.stroke()}el(c,14,-200,12,10,'#a5733a');c.restore()}
function otobus(c,x,y,yz){el(c,x,y+4,190,15,'rgba(20,35,45,.22)');rr(c,x-180,y-176,360,160,[26,34,12,12],'#f4f1e8');box(c,x-180,y-72,360,20,P.teal);box(c,x-180,y-48,360,8,P.saf);for(let i=0;i<4;i++)rr(c,x-164+i*66,y-158,56,64,8,'#4b6b7c');rr(c,x+104,y-158,64,136,8,'#37505c');box(c,x+134,y-158,4,136,'#f4f1e8');for(const k of [-110,60]){el(c,x+k,y-14,27,27,'#22313b');el(c,x+k,y-14,12,12,'#cfd6d9')}rr(c,x-120,y-206,240,38,8,P.ink);c.fillStyle='#ffe6a8';c.font='bold 25px '+FONT;c.textAlign='center';c.textBaseline='middle';c.fillText(yz,x,y-186)}
function cadir(c,x,y,s){c.save();c.translate(x,y);c.scale(s,s);box(c,-60,-56,120,56,'#f3f1ea');box(c,18,-56,42,56,'rgba(70,80,90,.08)');po(c,[-68,-54,68,-54,10,-112,-10,-112],'#fff');po(c,[14,-54,68,-54,10,-112],'#dfe3e3');po(c,[-14,0,14,0,0,-46],'#8b98a0');box(c,-1,-124,3,14,'#9aa7ad');c.restore()}
function cakil(c,x,y,s){el(c,x,y+5*s,15*s,4*s,'rgba(20,35,45,.25)');c.beginPath();c.ellipse(x,y-2*s,13*s,9*s,-.2,0,TAU);c.fillStyle='#a48a74';c.fill();el(c,x-4*s,y-5*s,5*s,2.6*s,'rgba(255,255,255,.4)',-.2)}
function cemre(c,x,y,s){c.save();c.translate(x,y);c.scale(s,s);el(c,0,0,200,44,'#a99b84');el(c,0,-10,200,44,'#e3d9c4');el(c,0,-10,172,34,'#8f806a');rr(c,-86,-380,172,382,[34,34,4,4],'#cdbb9c');rr(c,-86,-380,58,382,[34,0,0,4],'rgba(255,255,255,.18)');c.strokeStyle='rgba(100,75,45,.3)';c.lineWidth=3;for(let y2=-340,k=0;y2<-10;y2+=42,k++){ln(c,[-86,y2,86,y2],'rgba(100,75,45,.3)',3);for(let x2=-86+(k%2?30:58);x2<86;x2+=58)ln(c,[x2,y2,x2,y2+42],'rgba(100,75,45,.3)',3)}c.beginPath();c.ellipse(0,-10,200,44,0,0,Math.PI);c.strokeStyle='#efe7d6';c.lineWidth=16;c.stroke();c.restore()}
/* Vesvese: korkutmayan gri bir bulut. k: 1 büyük, 0 yok; kac: kaçıyor mu */
function vesv(c,x,y,k,t,kac){if(k<=.02)return;c.save();c.translate(x,y+Math.sin(t*2)*7);c.scale(k,k);const g1=kac?'#a9b0b6':'#6e757d',g2=kac?'#c6ccd0':'#868e96';for(const q of [[-66,14,52,38],[62,16,56,40],[-24,-26,56,48],[34,-22,52,44],[0,20,82,44]])el(c,q[0]+Math.sin(t*3+q[0])*4,q[1]+Math.cos(t*2.4+q[0])*3,q[2],q[3],g1);el(c,-20,-34,30,20,g2);el(c,38,-28,26,18,g2);for(let i=0;i<3;i++)el(c,96+i*24+Math.sin(t*4+i)*5,30+i*8,15-i*4,11-i*3,g1);
  if(kac){el(c,-34,-2,13,17,'#fff');el(c,10,-2,13,17,'#fff');el(c,-30,0,6,8,'#22313b');el(c,14,0,6,8,'#22313b');el(c,-12,30,11,13,'#3a4148')}else{c.save();c.translate(-34,0);c.rotate(.22);rr(c,-14,-6,28,12,6,'#ffe9ad');c.restore();c.save();c.translate(12,0);c.rotate(-.22);rr(c,-14,-6,28,12,6,'#ffe9ad');c.restore();el(c,-30,1,4,5,'#22313b');el(c,8,1,4,5,'#22313b');c.beginPath();c.arc(-11,22,13,.2,Math.PI-.2);c.strokeStyle='#3a4148';c.lineWidth=5;c.stroke()}c.restore()}
function bardak(c,s){c.save();c.scale(s,s);po(c,[-15,-20,15,-20,11,20,-11,20],'rgba(225,242,248,.9)');po(c,[-13,-8,13,-8,10.5,18,-10.5,18],'#6fbfe0');el(c,0,-8,13,3.5,'#a9def0');c.restore()}
function kuyu(c,x,y,n){el(c,x,y+4,74,12,'rgba(20,35,45,.2)');if(!n){c.setLineDash([9,8]);el(c,x,y-6,58,18);c.strokeStyle='#8a6a48';c.lineWidth=4;c.stroke();c.setLineDash([]);return}
  const h=Math.min(3,n)*20;box(c,x-58,y-h,116,h,'#b9a585');el(c,x,y,58,16,'#b9a585');for(let j=0;j<Math.min(3,n);j++)for(let i=0;i<5;i++)rr(c,x-57+i*23+(j%2)*4,y-18-j*20,20,16,5,j%2?'#cdbb9c':'#a8967a');el(c,x,y-h,58,16,'#d8c7a8');el(c,x,y-h,44,11,n>=5?'#4aa3c4':'#4a3a2c');
  if(n>=4){box(c,x-54,y-h-78,9,80,P.woodD);box(c,x+45,y-h-78,9,80,P.woodD);po(c,[x-70,y-h-74,x+70,y-h-74,x,y-h-116],P.brick)}if(n>=5){ln(c,[x,y-h-74,x,y-h-30],'#e6d2a6',3);rr(c,x-13,y-h-32,26,24,4,P.wood)}}
function ciddeFar(c,w){box(c,0,0,w,560,gr(c,0,560,'#8fc7dd','#d3e6e2','#f8e6c4'));el(c,1800,170,66,66,'rgba(255,250,225,.95)');for(const q of [[400,130,1.2],[1500,100,1]])cloud(c,q[0],q[1],q[2],'rgba(255,255,255,.6)');tepe(c,1500,500,1500,150,'#d9b991');tepe(c,2300,500,1000,190,'#cfae86');box(c,620,470,w,60,'#e8cfa2');const R=seeded(6);for(let i=0;i<54;i++){const x=1240+i*24,h=24+R()*58;box(c,x,480-h,22,h+20,['#f3e8d2','#e6d6b8','#fbf4e4'][i%3]);if(i%2)rr(c,x+6,488-h,9,12,2,'#a9957a')}cami(c,1700,486,.5,'#f3e8d2','#e0cfae','#b9a585');for(const x of [700,860,1130])palmiye(c,x,506,.62,x)}

/* ---------- Hatıralar ---------- */
const HP={'mek-tavaf':c=>{el(c,0,0,40,40,'#12616e');el(c,0,0,34,34,'#fbf1dc');kabe(c,-1,20,.115);c.strokeStyle='#12616e';c.lineWidth=3;el(c,0,0,34,34);c.stroke()},
 'mek-say':c=>{rr(c,-24,-22,48,56,18,'#4f97a8');rr(c,-10,-38,20,18,4,P.woodL);ln(c,[-24,-10,-36,-34,0,-46,36,-34,24,-10],'#7a4a29',4);el(c,-8,4,6,16,'rgba(255,255,255,.35)');star(c,4,8,11,8,.6,0,'#ffe6a8')},
 'mek-namaz':c=>{rr(c,-28,-42,56,84,4,'#2f6f6b');c.strokeStyle='#e6c98b';c.lineWidth=3;c.strokeRect(-23,-37,46,74);rr(c,-14,-24,28,54,[14,14,0,0],'#e6c98b');rr(c,-10,-18,20,46,[10,10,0,0],'#8c2f39');for(let i=-26;i<28;i+=8)ln(c,[i,42,i,49],'#e6c98b',3)},
 'mek-besmele':c=>{el(c,0,6,44,44,'rgba(255,214,120,.3)');ln(c,[0,-46,0,-30],'#8a6420',3);po(c,[-14,-30,14,-30,24,-8,-24,-8],'#b98a35');po(c,[-24,-6,24,-6,14,30,-14,30],'#ffd873');for(const k of [-9,0,9])ln(c,[k*1.6,-6,k,30],'#b98a35',2.5);rr(c,-16,29,32,8,3,'#b98a35')},
 'mek-tas':c=>{c.beginPath();c.moveTo(-14,-20);c.bezierCurveTo(-50,10,-34,38,0,38);c.bezierCurveTo(34,38,50,10,14,-20);c.closePath();c.fillStyle='#a5733a';c.fill();rr(c,-17,-24,34,9,4,'#6d4526');po(c,[-14,-24,14,-24,20,-40,-20,-40],'#b98455');cakil(c,-26,36,.8);cakil(c,24,38,.7)},
 'mek-gayret':c=>{rr(c,-42,-34,84,68,5,P.wood);box(c,-35,-27,70,54,'#f7cf9a');c.save();c.beginPath();c.rect(-35,-27,70,54);c.clip();el(c,16,-10,10,10,'#fff3c8');tepe(c,-4,30,74,46,'#a87f5a',1);c.restore()}};
const Hat={ids:()=>CITYQ.mekke.filter(k=>QUESTS[k].h),var(){return this.ids().some(k=>S.q[k])},
  html(){return this.ids().map(k=>`<div class="sl ${S.q[k]?'has':''}">${S.q[k]?`<span data-hat="${k}"></span>`:'<span>·</span>'}<em>${QUESTS[k].h}</em></div>`).join('')},
  koy(r){$$('[data-hat]',r).forEach(e=>e.appendChild(pic(60,60,c=>{c.translate(30,30);c.scale(.6,.6);HP[e.dataset.hat](c)})))},
  raf(x,y){return{x,y,h:230,hw:110,s:[84,14],oy:56,r:120,label:'Hatıralara bak',act:()=>new Promise(res=>{const p=UI.open({cls:'card',html:`<div class="cd wide"><small>Hatıra rafı</small><h2>Yolculuğumuzun hatıraları</h2><div class="og" style="grid-template-columns:repeat(3,330px)">${this.ids().map(k=>`<div class="oc" style="${S.q[k]?'':'opacity:.35'}"><span class="pc" data-h="${k}"></span>${S.q[k]?QUESTS[k].h:'Henüz yok'}</div>`).join('')}</div><button class="btn f">${g('A')} Tamam</button></div>`,onPress(){p.close();res()},onB(){p.close();res()}});$$('[data-h]',p.el).forEach(e=>e.appendChild(pic(150,120,c=>{if(!S.q[e.dataset.h])return;c.translate(75,60);c.scale(1.15,1.15);HP[e.dataset.h](c)})))}),
    draw:c=>{el(c,x,y+4,110,13,'rgba(40,20,10,.3)');for(const k of [-98,86])box(c,x+k,y-196,12,198,P.woodD);for(const k of [-190,-104,-14])box(c,x-102,y+k+0,204,11,P.woodL);this.ids().forEach((k,i)=>{if(!S.q[k])return;c.save();c.translate(x-62+(i%3)*62,y-(i<3?140:50));c.scale(.72,.72);HP[k](c);c.restore()})}}}};

/* ================= ORTAK: tam ekran oyun ve sıralama kartları ================= */
function sahne(o){return new Promise(res=>{let T=0;$('#toast').classList.remove('show');const p=UI.open({cls:'full oyn',html:`<canvas width="1920" height="1080"></canvas><div class="mh"><b class="hh"></b><span class="hint"></span></div><div class="dua ${o.ust?'ust':''}"></div><div class="mb">${o.bar}<span>${g('B')} ${o.cik||'Sonra'}</span></div>`,
    tick(dt){T+=dt;o.tick(c,dt,T)},onAct(a){if(a==='A'){o.A&&o.A();return true}if(a==='Y'&&o.Y)o.Y();if(a!=='B')return true},onB(){o.son=1;Rec.stop();p.close();res(false)}});
  p.o=o;const c=$('canvas',p.el).getContext('2d');p.el.addEventListener('click',e=>{if(UI.top()!==p)return;if(e.target.closest('.yd'))return o.Y&&o.Y();o.A&&o.A()});
  o.bas=(b,h)=>{$('.hh',p.el).innerHTML=b;$('.hint',p.el).innerHTML=h||''};o.bit=()=>{p.close();res(true)};let dT;
  o.dua=(ar,tr,ses,ms=2600)=>{const e=$('.dua',p.el);e.innerHTML=`<span class="ar">${ar}</span>${tr}`;e.classList.add('show');clearTimeout(dT);dT=setTimeout(()=>e.classList.remove('show'),ms);if(ses&&Rec.has[ses])Rec.play(ses);else Snd.lamp()};o.init&&o.init()})}
/* fare basılıyken imlece doğru yön */
const yon=(x,y)=>{let ix=Input.x,iy=Input.y;if(Input.dev==='mouse'&&Input.mouse.down){const dx=Input.mouse.x-x,dy=Input.mouse.y-y,d=Math.hypot(dx,dy);if(d>30){ix=dx/d;iy=dy/d}}return[ix,iy]};
/* L: [{t,d(c),no?}] ; sıralı seçim. hep:1 ise sıra önemsiz, no:'neden değil' olanlar yanlış */
function sirala(h,ip,L,o={}){return new Promise(res=>{const N=L.filter(q=>!q.no).length,S2=shuffle(L.map((q,i)=>i));let n=0,end=0;const kol=o.kol||4;
  const p=UI.open({cls:'card order',html:`<div class="cd wide"><small>${o.s||'Sıraya koy'}</small><h2>${h}</h2><div class="og" style="grid-template-columns:repeat(${kol},330px)">${S2.map(i=>`<button class="f oc" data-v="${i}"><span class="pc"></span>${L[i].t}</button>`).join('')}</div><p class="hint">${ip}</p></div>`,
    onPress(v){if(v==='go'){p.close();return res(true)}if(end)return;const q=L[v],b=$(`[data-v="${v}"]`,p.el),hint=$('.hint',p.el);if(b.classList.contains('ok'))return;if(q.no||(!o.hep&&+v!==n)){Q&&Q.miss++;Snd.hint();hint.innerHTML=q.no||`<b>${q.t}</b> için biraz bekle. ${n?`“${L[n-1].t}” adımından sonra ne gelir?`:'En başta ne yaparız?'} ${o.ip2&&o.ip2[n]||''}`;return}
      n++;Snd.good();b.classList.add('ok');b.insertAdjacentHTML('beforeend',`<i>${o.hep?'✓':n}</i>`);hint.innerHTML=q.a||'Doğru!';if(n===N){end=1;hint.innerHTML=o.son||'Hepsi tamam!';hint.insertAdjacentHTML('afterend',`<button class="btn f" data-v="go">${g('A')} Devam</button>`);UI.focus($('[data-v=go]',p.el))}},
    onB(){if(!end){p.close();res(false)}}});
  $$('.oc',p.el).forEach(b=>{const q=L[b.dataset.v];if(q.d)$('.pc',b).appendChild(pic(170,o.ph||120,c=>{c.translate(85,(o.ph||120)/2);q.d(c)}))})})}
const sonra=who=>say(who,'Olur, acelesi yok. Hazır olunca yine gel.');

/* ================= TAVAF ================= */
const Tavaf={async talk(){const id='mek-tavaf',f=!S.q[id];
    if(f)await talk('abdullah','İşte <b>Kâbe</b>! Onu <b>solumuza</b> alıp <b>yedi</b> kez döneceğiz. Sen içinden say, sonunda soracağım!');
    else await say('abdullah','Yine tavaf yapalım mı? Şavtları saymayı unutma.');
    if(!await begin(id,'abdullah','Kâbe’nin etrafında yedi şavt dön'))return;
    if(await this.oyna()){await finish(id)}else await sonra('abdullah')},
  oyna(){const X=960,Y=630,RX=560,RY=236,T0=2.62;let f=0,v=0,ro=1.05,n=0,bas=0,walk=0,tersT=0,mes=0,durdu=false;
    const H=Array.from({length:30},(_,i)=>({f:Math.random()*TAU,r:.86+Math.random()*.42,v:.55+Math.random()*.35,w:HACI[i%6],k:Math.random()*9}));
    const yer=(a,r)=>[X+RX*r*Math.cos(T0-a),Y+RY*r*Math.sin(T0-a)],ol=y=>.4+(y-390)/540*.3;
    const o={ust:1,bar:`<span>${g('A')} Basılı tut: hızlı yürü</span><span>${g('MOVE')} Yaklaş, uzaklaş</span>`,
      init(){o.bas('Hacerülesved’i selamla',`Elini kaldır: ${g('A')}`)},
      A(){if(!bas){bas=1;o.dua(AR.tekbir,TEKBIR,'tekbir');o.bas('Tavaf','Kâbe hep <b>solunda</b>. Yürüyoruz, sen içinden say!')}},
      tick(c,dt,t){const q=yer(f,ro),a=T0-f;let tx=RX*Math.sin(a),ty=-RY*Math.cos(a);const m=Math.hypot(tx,ty);tx/=m;ty/=m;const [ix,iy]=yon(q[0],q[1]),d=ix*tx+iy*ty,g2=Math.hypot(ix,iy);let w=0;
        if(!bas&&!durdu&&g2>.4)o.A();
        if(bas){w=.6;if(Input.aHeld||(g2>.2&&d>.35))w=1;else if(g2>.2&&d<-.55){w=.3;tersT+=dt;if(tersT>.6&&t-mes>3){mes=t;Snd.hint();o.bas('Tavaf','Öbür yöne! Kâbe <b>solunda</b> kalmalı.')}}else tersT=0}
        v=lerp(v,w,1-Math.pow(.03,dt));f+=v*dt*TAU/5.4;ro=clamp(ro+(g2>.2?(ix*Math.cos(a)+iy*Math.sin(a))*dt*.4:0),.88,1.26);walk+=v*dt*11;
        for(const h of H)h.f+=h.v*dt*TAU/9;
        if(f>=(n+1)*TAU&&n<7){n++;o.dua(AR.tekbir,TEKBIR,'tekbir');if(n===7){bas=0;durdu=true;o.bas('Tavaf bitti!','Ne güzel döndün.');setTimeout(async()=>{while(await choose('abdullah','Kaç şavt döndük? Sayabildin mi?',['5 şavt','6 şavt','7 şavt'])!==2){Snd.hint();await say('abdullah','Birlikte sayalım: 1, 2, 3, 4, 5, 6, <b>7</b>!')}Snd.good();o.bit()},1500)}else o.bas('Tavaf',n===6?'Son şavta geldik!':'Bir şavt daha bitti. Saymaya devam!')}
        ciz(c,t,q);rr(c,725,926,470,54,27,'rgba(18,42,52,.88)');for(let k=0;k<7;k++){const x=765+k*65;el(c,x,953,17,17,k<n?'#ffd873':'rgba(255,255,255,.22)');if(k===n&&bas){c.beginPath();c.moveTo(x,953);c.arc(x,953,17,-Math.PI/2,-Math.PI/2+clamp(f/TAU-n,0,1)*TAU);c.closePath();c.fillStyle='#ffb545';c.fill()}}}};
    const zemin=document.createElement('canvas');zemin.width=1920;zemin.height=1080;{const c=zemin.getContext('2d');box(c,0,0,W,H_,gr(c,0,1080,'#f1ede3','#fbf9f3','#e6e0d2'));}
    function ciz(c,t,q){c.drawImage(zemin,0,0);
      box(c,0,0,W,250,gr(c,0,250,'#9fc4d8','#e9e6d6'));revak(c,0,W,330,150);for(const x of [150,1330,1770])minare(c,x,190,150);
      c.strokeStyle='rgba(150,140,115,.28)';c.lineWidth=3;for(const r of [.8,.95,1.1,1.25,1.42]){el(c,X,Y,RX*r,RY*r);c.stroke()}
      const s0=yer(0,.62),s1=yer(0,1.4);c.globalAlpha=.5+Math.sin(t*2)*.12;ln(c,[X-152,Y+42,s0[0],s0[1],s1[0],s1[1]],'#3f9c6a',11);c.globalAlpha=1;
      const L=H.map(h=>{const p=yer(h.f,h.r),a=T0-h.f;return{y:p[1],d:()=>person(c,p[0],p[1],ol(p[1])*1.05,h.w,{t:t+h.k,dir:Math.sin(a)>0?.8:-.8,moving:true,walk:t*7*h.v+h.k})}});
      L.push({y:Y+58,d:()=>{hicr(c,X,Y+70,1);kabe(c,X,Y+70,1)}},{y:Y+128,d:()=>makam(c,X-30,Y+130,1)});
      const a=T0-f;L.push({y:q[1]+.5,d:()=>{el(c,q[0],q[1]+2,44*ol(q[1])*1.4,14*ol(q[1])*1.4,'rgba(242,169,59,.5)');person(c,q[0],q[1],ol(q[1])*1.5,'yavuz',{t,dir:bas?(Math.sin(a)>0?.8:-.8):.6,moving:v>.1,walk})}});
      L.sort((m,k)=>m.y-k.y).forEach(k=>k.d());const s=ol(q[1])*1.5;po(c,[q[0]-15,q[1]-206*s-14,q[0]+15,q[1]-206*s-14,q[0],q[1]-206*s+8],P.saf)}
    return sahne(o)}};
const H_=1080;

/* ================= SA'Y ================= */
const Say={async talk(){const id='mek-say';
    if(!S.q['mek-tavaf']&&!S.q[id])return say('hatice','Hoş geldin yavrum! Sa’y, <b>tavaftan sonra</b> yapılır. Önce Kâbe’nin yanındaki Abdullah Dede’ye git, sonra buraya gel.');
    if(!S.q[id])await talk('hatice','<b>Hz. Hacer</b>, oğlu Hz. İsmail’e su bulmak için bu iki tepe arasında <b>yedi</b> kez gidip geldi. Haydi biz de yürüyelim!');
    else await say('hatice','Hz. Hacer gibi umutla yürüyelim mi?');
    if(!await begin(id,'hatice','Safa ile Merve arasında yedi kez yürü'))return;
    if(await this.oyna()){await finish(id)}else await sonra('hatice')},
  oyna(){let x=300,n=0,v=0,walk=0,yn=1,bitti=0,sorma=false,yes=0;const A=290,B=1630,Y=880,kim=Array.from({length:12},(_,i)=>({x:A+Math.random()*(B-A),y:i%2?800-rnd(40):Y+rnd(3)*18-130,d:i%2?1:-1,v:90+rnd(60),w:HACI[i%6],k:i*2}));
    const o={bar:`<span>${g('MOVE')} Yürü</span><span>${g('A')} Basılı tut: ilerle</span>`,init(){o.bas('Safa’dan Merve’ye →','1. gidiş. Haydi bismillâh!')},
      tick(c,dt,t){let [ix]=yon(x,Y-100);let w=Input.aHeld?yn:Math.abs(ix)>.25?ix:0;if(bitti||sorma)w=0;const ys=x>760&&x<1160;v=lerp(v,w*(ys?520:350),1-Math.pow(.02,dt));x=clamp(x+v*dt,A-40,B+40);walk+=Math.abs(v)*dt/32;
        if(ys&&!yes&&n<2){yes=1;o.bas(yn>0?'Safa’dan Merve’ye →':'← Merve’den Safa’ya','Yeşil ışıkların arasında adımlar <b>hızlanır</b>.')}
        if(!bitti&&(yn>0?x>=B:x<=A)){n++;yn=-yn;Snd.good();if(n===7){bitti=1;o.bas('Yedi kez tamam!','Sa’y Merve’de biter.');Snd.lamp();setTimeout(()=>o.bit(),2200)}
          else{o.bas(yn>0?'Safa’dan Merve’ye →':'← Merve’den Safa’ya',n===4?'':`${n} tamam, sıra ${n+1}. yürüyüşte.`);if(n===4){sorma=true;(async()=>{while(await choose('hatice','Şimdi Safa’dayız. Kaç kez yürüdük?',['3','4','5'])!==1){Snd.hint();await say('hatice','Say bakalım: Merve bir, Safa iki, Merve üç, Safa…')}Snd.good();o.bas('Safa’dan Merve’ye →','4 tamam, sıra 5. yürüyüşte.');sorma=false})()}}}
        box(c,0,0,W,1080,gr(c,0,1080,'#efe7d6','#fbf7ec'));for(let i=0;i<9;i++){rr(c,i*230-60,150,170,560,[85,85,0,0],'#ddd0b4');rr(c,i*230-42,172,134,540,[67,67,0,0],'#cfe0e2')}box(c,0,100,W,26,'#cbbb98');
        box(c,0,700,W,380,gr(c,700,1080,'#f7f4ea','#dcd4c0'));for(let i=0;i<14;i++)ln(c,[i*160-80,700,i*200-340,1080],'rgba(150,135,105,.22)',3);for(const y of [760,850,960])ln(c,[0,y,W,y],'rgba(150,135,105,.22)',3);
        box(c,760,112,400,20,'#3fae74');c.globalAlpha=.12;box(c,760,132,400,948,'#3fae74');c.globalAlpha=1;for(const X of [760,1160]){rr(c,X-13,126,26,600,8,'#d9d2c0');rr(c,X-17,180,34,80,10,'#46c483')}
        for(const [X,a] of [[130,'Safa'],[1790,'Merve']]){tepe(c,X,830,430,210,'#8f7a63',1);tepe(c,X+40,840,260,120,'#a58d72',1);rr(c,X-90,560,180,60,12,P.teal);c.fillStyle='#fff';c.font='bold 38px '+FONT;c.textAlign='center';c.textBaseline='middle';c.fillText(a,X,592)}
        for(const h of kim){h.x+=h.d*h.v*dt;if(h.x>B+60)h.x=A-60;if(h.x<A-60)h.x=B+60;person(c,h.x,h.y,.86,h.w,{t:t+h.k,dir:h.d*.8,moving:true,walk:t*7+h.k})}
        el(c,x,Y+44,60,17,'rgba(242,169,59,.5)');person(c,x,Y+42,1.3,'yavuz',{t,dir:Math.abs(v)>20?Math.sign(v)*.8:yn*.8,moving:Math.abs(v)>20,walk});
        rr(c,1370,54,450,76,38,'rgba(18,42,52,.88)');for(let i=0;i<7;i++)el(c,1415+i*60,92,20,20,i<n?P.saf:'rgba(255,255,255,.25)')}};
    return sahne(o)}};

/* ================= ABDEST ve NAMAZ ================= */
const damla=(c,x,y,s=1)=>{c.beginPath();c.moveTo(x,y-13*s);c.quadraticCurveTo(x+11*s,y+3*s,x,y+9*s);c.quadraticCurveTo(x-11*s,y+3*s,x,y-13*s);c.fillStyle='#3f9fd0';c.fill()};
const TEN='#f0bf94';
const yuzR=(hx,hy,r)=>c=>{c.save();c.beginPath();c.rect(-85,-60,170,120);c.clip();c.save();c.translate(0,6);person(c,0,250,1.75,'yavuz',{noShadow:1,t:.1});c.restore();c.restore();c.strokeStyle='#3f9fd0';c.lineWidth=5;el(c,hx,hy,r[0],r[1]);c.stroke();damla(c,hx+r[0]+13,hy-6,1.2);damla(c,hx-r[0]-13,hy+4,1)};
const ABDEST=[{t:'Eller',a:'Besmeleyle ellerimizi yıkarız.',d(c){for(const k of [-1,1]){c.save();c.scale(k,1);rr(c,14,-14,38,46,14,TEN);for(let i=0;i<4;i++)rr(c,15+i*9.4,-38+Math.abs(i-1.5)*4,8,34,4,TEN);c.restore()}damla(c,0,-30,1.5);damla(c,-6,10,1.1);damla(c,66,-20,1.2);damla(c,-66,-10,1.2)}},
 {t:'Ağız',a:'Ağzımızı çalkalarız.',d:yuzR(0,31,[21,13])},{t:'Burun',a:'Burnumuza su çeker, temizleriz.',d:yuzR(1,17,[12,11])},{t:'Yüz',a:'Yüzümüzü yıkarız.',d:yuzR(0,6,[54,50])},
 {t:'Kollar',a:'Kollarımızı dirseklerle birlikte yıkarız. Önce sağ!',d(c){c.save();c.rotate(-.35);rr(c,-66,-17,36,36,8,'#2f8f8a');rr(c,-36,-13,80,28,13,TEN);el(c,50,1,18,16,TEN);c.restore();damla(c,-6,-32,1.4);damla(c,24,20,1.2);damla(c,-26,30,1.2)}},
 {t:'Baş',a:'Islak elle başımızı mesheder, kulaklarımızı sileriz.',d:yuzR(0,-36,[48,18])},{t:'Ayaklar',a:'Ayaklarımızı topuklarla birlikte yıkarız. Önce sağ!',d(c){rr(c,-40,-48,32,66,10,TEN);c.beginPath();c.moveTo(-42,4);c.quadraticCurveTo(-46,34,-26,34);c.lineTo(42,34);c.quadraticCurveTo(58,24,38,14);c.quadraticCurveTo(4,8,-8,-6);c.closePath();c.fillStyle=TEN;c.fill();damla(c,20,-14,1.5);damla(c,46,-2,1.1);damla(c,-58,4,1.2)}}];
/* yandan sade namaz duruşu: kalça, diz, ayak, omuz, baş, el */
const durus=q=>c=>{c.translate(0,52);rr(c,-66,0,132,7,3,'#2f6f6b');c.lineCap='round';c.lineJoin='round';const s=.74;c.scale(s,s);const [h,d,a,o,b,e]=q;ln(c,[...h,...d,...a],'#3a4d63',19);ln(c,[a[0]-2,a[1],a[0]+13,a[1]],TEN,11);ln(c,[...h,...o],'#2f8f8a',27);ln(c,[...o,(o[0]+e[0])/2+(q[6]?0:7),(o[1]+e[1])/2+6,...e],'#267671',13);el(c,e[0],e[1],7,7,TEN);el(c,b[0],b[1],20,20,TEN);c.save();c.translate(b[0],b[1]);c.rotate(q[7]||0);c.beginPath();c.arc(0,-2,21,Math.PI*.95,Math.PI*2.02);c.fillStyle='#fff';c.fill();el(c,-13,2,8,11,'#4a2f1f');c.restore();if(q[8]){c.strokeStyle=P.brick;c.lineWidth=6;c.beginPath();c.arc(b[0],b[1]-4,34,-2.5,-.6);c.stroke();po(c,[b[0]+20,b[1]-34,b[0]+40,b[1]-30,b[0]+26,b[1]-14],P.brick);po(c,[b[0]-20,b[1]-34,b[0]-40,b[1]-30,b[0]-26,b[1]-14],P.brick)}};
const NAMAZ=[{t:'Tekbir',a:'Niyet eder, “Allâhü ekber” diyerek namaza başlarız.',d:durus([[0,-60],[2,-32],[0,-6],[0,-108],[4,-138],[24,-132]])},{t:'Kıyam',a:'Ayakta durur, Kur’an okuruz.',d:durus([[0,-60],[2,-32],[0,-6],[0,-108],[4,-138],[16,-82]])},{t:'Rükû',a:'Eğiliriz. Sonra doğruluruz.',d:durus([[-16,-64],[-10,-34],[-14,-6],[34,-70],[62,-70],[-4,-36],1,.9])},{t:'Secde',a:'Alnımızı yere koyarız. İki kez.',d:durus([[-30,-40],[-6,-8],[-44,-7],[20,-28],[44,-22],[56,-6],1,1.6])},{t:'Oturuş',a:'Oturur, dualarımızı okuruz.',d:durus([[-20,-20],[24,-10],[-26,-6],[-14,-66],[-10,-96],[18,-24]])},{t:'Selam',a:'Önce sağa, sonra sola selam veririz.',d:durus([[-20,-20],[24,-10],[-26,-6],[-14,-66],[-10,-96],[18,-24],0,0,1])}];
const gok=(a,b,sx,sy,ay)=>c=>{rr(c,-80,-54,160,108,14,gr(c,-54,54,a,b));if(ay){el(c,22,-20,17,17,'#ffeebb');el(c,30,-24,14,14,a);for(const q of [[-50,-30],[-20,-38],[-36,-6],[56,-2]])star(c,q[0],q[1],5,5,.45,0,'#fff')}else el(c,sx,sy,17,17,'#ffe27a');c.save();c.beginPath();c.roundRect(-80,-54,160,108,14);c.clip();cami(c,-8,54,.24,'rgba(35,50,65,.75)','rgba(35,50,65,.75)','rgba(35,50,65,.75)');c.restore()};
const VAKIT=[{t:'Sabah',a:'Güneş doğmadan önce.',d:gok('#5c6f9c','#f3b58a',-58,44)},{t:'Öğle',a:'Güneş tepeyi geçince.',d:gok('#6cb6e0','#cfe9f5',4,-36)},{t:'İkindi',a:'Gölgeler uzayınca.',d:gok('#8cc0dc','#f6e2b0',42,-14)},{t:'Akşam',a:'Güneş batınca.',d:gok('#b0567a','#f59a5a',62,42)},{t:'Yatsı',a:'Hava iyice kararınca.',d:gok('#1d2b52','#3c4c80',0,0,1)}];
const Namaz={async talk(){const id='mek-namaz',n=S.q[id]||0;
    if(!n)await talk('bilal','Ezan okunacak, önce <b>abdest</b>! Sıra şöyle: eller, ağız, burun, yüz, kollar, baş, ayaklar.');else await say('bilal','Bakalım sırayı hatırlıyor musun?');
    if(!await begin(id,'bilal','Bilal Ağabey ile namaza hazırlan'))return;
    const ab=()=>sirala('Abdesti sırayla alalım','İlk adımı seç.',ABDEST,{son:'Abdestin tamam! Suyu da boşa akıtmadın.'}),nm=()=>sirala('Namazın bölümleri','Namaza nasıl başlarız?',NAMAZ,{kol:3,ph:130,son:'Çok güzel! Tekbirle başlar, selamla biter.'}),vk=()=>sirala('Beş vakit namaz','Günün ilk namazı hangisi?',VAKIT,{kol:3,son:'Sabah, öğle, ikindi, akşam, yatsı. Hepsi tamam!'});
    let ok;if(!n){ok=await ab();if(ok){await say('bilal','Şimdi namaz: <b>tekbir</b>, <b>kıyam</b>, <b>rükû</b>, <b>secde</b>, <b>oturuş</b>, <b>selam</b>.');ok=await nm()}}else{ok=await vk();if(ok)ok=await(n%2?ab:nm)()}
    if(!ok)return sonra('bilal');await finish(id)}};

/* ================= SADAKA ================= */
const Sadaka={kim:['Suyu uzaktan taşıyan çocuklara <b>kuyu</b> yapıyoruz. Gönlünden ne koparsa kutuya bırakır mısın?','Kuyunun taşları için yine yardım topluyoruz.','Köydeki kuyumuz için bir adım daha atalım mı?'],
  async talk(){const id='mek-sadaka',n=S.q[id]||0;if(Q&&Q.id===id)return say('zeyd',`Hemen yandaki <b>sadaka kutusuna</b> git. ${Q.data.i?'':'İçinden geldiği kadar.'}`);
    if(!n)await talk('zeyd',this.kim[0]);
    else await say('zeyd',(S.sad||0)>=5?'Kuyudan su çıktı! Çocuklar sana dua ediyor. Şimdi de yanına ağaç dikiyoruz.':this.kim[1+n%2]);
    await begin(id,'zeyd','Sadaka kutusuna git',{})},
  async kutu(){if(!Q||Q.id!=='mek-sadaka')return say('pusula','Bu bir sadaka kutusu. Zeyd ile konuşursak ne için olduğunu öğreniriz.');
    const L=[1,3,5,10].filter(k=>S.gold>=k),c=await choose('pusula',`Kesemizde <b>${S.gold}</b> altın var. Ne verelim? Hepsi değerli.`,[...L.map(k=>k+' altın'),'Altın yerine yardım edeyim','Şimdi değil'].filter(Boolean));
    if(c===L.length+1)return say('pusula','Olur. Sadaka içinden gelince verilir, zorla olmaz.');
    if(c<L.length){S.gold-=L[c];Save.write();hud();Snd.coin();await say('pusula','Kimse görmedi ama Allah biliyor.')}else{Snd.good();await say('zeyd','Taşları birlikte taşıdık. Bu da sadaka!')}
    S.sad=(S.sad||0)+1;await finish('mek-sadaka')}};

/* ================= ZEMZEM İKRAMI (yardımlaşma) ================= */
const HK={ng:{x:2860,y:930,w:'h_ng',i:'Nijeryalı'},id:{x:3060,y:840,w:'h_id',i:'Endonezyalı'},bd:{x:3230,y:935,w:'h_bd',i:'Bangladeşli'},tr:{x:3410,y:840,w:'h_tr',i:'Türkiyeli'}};
const Zemzem={async talk(){const id='mek-zemzem';if(Q&&Q.id===id)return say('meryem',Q.data.su?`Suyu <b>${HK[Q.data.L[0]].i}</b> hacıya götür. ${FINFO[Q.data.L[0]]}`:'Önce yandaki zemzem kabından bir bardak doldur.');
    if(!S.q[id])await talk('meryem','Hacılar çok susadı! <b>Zemzemi</b> doğru kişiye götürür müsün? <b>Bayrağından</b> tanırsın.');else await say('meryem','Yine susayan misafirlerimiz var. Yardım eder misin?');
    const L=shuffle(Object.keys(HK)).slice(0,3);if(await begin(id,'meryem','Zemzem kabından bir bardak doldur',{L,su:0}))this.obj()},
  obj(){const D=Q.data;objective(D.su?`Zemzemi <b>${HK[D.L[0]].i}</b> hacıya götür`:`Zemzem doldur <small class="bk">${D.L.length} hacı bekliyor</small>`)},
  async doldur(){if(!Q||Q.id!=='mek-zemzem')return say('pusula','Zemzem, Kâbe’nin yakınındaki çok eski bir kuyudan gelir. Hacılar bu suyu evlerine de götürür.');if(Q.data.su)return say('pusula','Bardağımız dolu. Dökmeden götürelim.');Q.data.su=1;Q.hold=(c,s)=>bardak(c,s);Snd.pick();this.obj()},
  async ver(k){const h=HK[k];if(!Q||Q.id!=='mek-zemzem')return say(h.w,`Selâmün aleyküm! Ben <b>${FLAG[k].n}</b>’${{ng:'dan',id:'dan',bd:'ten',tr:'den'}[k]} geldim.`);const D=Q.data;
    if(!D.su)return say(h.w,'Selâmün aleyküm! Su var mı küçük kardeşim?');
    if(D.L[0]!==k){Q.miss++;Snd.hint();return say('pusula',`Bu hacı <b>${FLAG[k].n}</b>’${{ng:'dan',id:'dan',bd:'ten',tr:'den'}[k]} gelmiş. Aradığımız bayrak: ${FINFO[D.L[0]]}`)}
    D.su=0;Q.hold=null;D.L.shift();Snd.good();if(k==='tr')await say(h.w,'Allah razı olsun evladım! İçim serinledi.');else await say(h.w,{en:'Peace be upon you! Thank you, my brother!',tr:'Selam üzerine olsun! Teşekkür ederim kardeşim!'});
    if(D.L.length)return this.obj();await finish('mek-zemzem')}};

/* ================= BEŞ ŞART ================= */
const BES=[{t:'Kelime-i şehadet',a:'Allah’tan başka ilah olmadığına, Hz. Muhammed’in (s.a.s.) O’nun kulu ve elçisi olduğuna inanırız.'},{t:'Namaz kılmak',a:'Günde beş vakit.'},{t:'Oruç tutmak',a:'Ramazan ayında.'},{t:'Zekât vermek',a:'Zenginler malının bir kısmını ihtiyacı olana verir.'},{t:'Hacca gitmek',a:'Gücü yeten, ömründe bir kez.'}];
const DEGIL=['Erken kalkmak','Spor yapmak','Kitap okumak','Ağaç dikmek','Diş fırçalamak','Oda toplamak'];
const Bes={async talk(){const id='mek-bes';if(!S.q[id])await talk('halime','İslam’ın beş direği var: <b>şehadet</b>, <b>namaz</b>, <b>oruç</b>, <b>zekât</b>, <b>hac</b>. Haydi dikelim!');else await say('halime','Beş direği yeniden dikelim mi? Bu kez hatırlayarak!');
    if(!await begin(id,'halime','İslam’ın beş şartını bul'))return;const D=shuffle(DEGIL).slice(0,3).map(t=>({t,no:`<b>${t}</b> güzel bir iş ama beş şarttan biri değil.`}));
    const pr=sirala('Beş direği dik','Beş şartı bul. Sırası önemli değil.',[...BES,...D],{hep:1,s:'İslam’ın beş şartı',son:'Beş direk de yerinde. Ne sağlam oldu!'}),p=UI.top();
    $('.og',p.el).insertAdjacentHTML('beforebegin','<div class="ks"></div>');const k=pic(620,210,c=>{},'');$('.ks',p.el).appendChild(k);k.style.margin='0 auto';const c=k.getContext('2d');let gor=-1;
    p.tick=()=>{const n=$$('.oc.ok',p.el).length;if(n===gor)return;gor=n;c.clearRect(0,0,620,210);box(c,40,190,540,16,'#cbbb98');for(let i=0;i<5;i++){const x=84+i*113;if(i<n){rr(c,x-17,66,34,126,4,'#efe3c6');for(const q of [-9,0,9])box(c,x+q-1,72,2,112,'#cbb78e');box(c,x-23,60,46,10,'#d9c394');box(c,x-23,184,46,8,'#d9c394')}else{c.setLineDash([7,7]);c.strokeStyle='#cbb78e';c.lineWidth=3;c.strokeRect(x-17,66,34,120);c.setLineDash([])}}if(n===5){box(c,46,46,528,16,'#d9c394');po(c,[40,46,580,46,310,4],P.teal);star(c,310,32,9,8,.6,0,'#ffe6a8')}};
    if(await pr)await finish(id);else await sonra('halime')}};

/* ================= VESVESE ================= */
const VES=[['Ödevini yarın yaparsın, boş ver…','Önce ödevimi bitiririm','Oyun oynar, yarına bırakırım'],['Vazoyu kedi kırdı de, kimse bilmez…','Doğruyu söyler, özür dilerim','Kediyi suçlarım'],['Bu oyuncağı gizlice al, görmezler…','Benim değilse almam','Cebime koyarım'],['Kardeşin oyununu bozdu, ona bağır…','Sakinleşir, güzelce konuşurum','Ben de onunkini bozarım'],['Yaşlı teyzeye yer verme, yorgunsun…','Kalkar, yer veririm','Uyuyor gibi yaparım'],['Suyu açık bırak, ne olacak…','Musluğu kapatırım','Akıp gitsin derim'],['Yeni gelen çocukla konuşma…','Yanına gidip selam veririm','Onu görmezden gelirim'],['Çöpü yere at, kim görecek…','Çöp kutusuna kadar taşırım','Çalının altına saklarım'],['Annen çağırdı ama duymamış gibi yap…','“Buyur anne” der, giderim','Sessizce saklanırım']];
const Vesv={son:null,
  async talk(){const id='mek-besmele';if(!S.q[id])await talk('yusuf','Şeytan bazen kötü şeyler fısıldar, buna <b>vesvese</b> denir. Gel, <b>Eûzü-Besmele</b> çekip onu kovalayalım!');else await say('yusuf','Gri bulut yine dolaşıyor. Birlikte yürüyelim mi?');
    if(!await begin(id,'yusuf','Vesveseye ışıkla karşı dur'))return;if(await this.oyna()){await finish(id)}else await sonra('yusuf')},
  /* Kandilin ışığını at, kötü fikirler küçülsün. Can ve süre yok; yaklaşan bulutu Eûzü-Besmele uzaklaştırır. */
  oyna(){const L=shuffle(VES).slice(0,6),SON=['Kimseyi dinleme! Hep ben! Hep ben!','Önce düşünür, doğruyu yaparım'];let ph='dua',tm=0,y=800,walk=0,ates=0,kar=0,i=0,dog=.5,bekle=0;const B=[],I=[],Y=[],tz=[];
    const son=()=>i>=L.length,yeni=()=>{const big=son();B.push({m:big?SON:L[i],x:2080,y:big?800:660+rnd(300),k:.3,can:big?6:2,mx:big?6:2,s:big?2.3:1.15,v:big?70:125+i*8,f:rnd(9),vur:0,big});i++};
    const yakin=()=>B.find(b=>!b.kac&&b.x<620);
    const o={ust:1,bar:`<span>${g('MOVE')} Yukarı, aşağı</span><span>${g('A')} Işık at</span>`,init(){o.bas('Kandili yak',`Önce ${g('A')} ile <b>Eûzü-Besmele</b> çek`)},
      A(){if(ph==='dua'){ph='oyun';kar=0;o.dua(`${AR.euzu}<br>${AR.besmele}`,EUZU,'besmele',3400);o.bas('Işığın yandı!','Kötü fikirler geliyor. Işık at, küçülsünler!');return}
        if(ph!=='oyun')return;if(yakin()){B.forEach(b=>{if(b.x<1100)b.it=.8});kar=0;o.dua(AR.besmele,'Bismillâhirrahmânirrahîm','besmele',1500);o.bas('Uzaklaştı!','Allah’a sığınınca vesvese kaçar.');return}
        if(ates<=0){ates=.42;I.push({x:560,y:y-120});Snd.tone(620,0,.14,.04,'triangle',980)}},
      tick(c,dt,t){tm+=dt;ates-=dt;const mo=Input.dev==='mouse';let iy=Input.y;if(mo){const d=Input.mouse.y+110-y;iy=Math.abs(d)>14?clamp(d/60,-1,1):0}if(ph!=='son')y=clamp(y+iy*560*dt,650,985);walk+=dt*(3+Math.abs(iy)*8);
        if(ph==='oyun'){if((Input.aHeld||mo&&Input.mouse.down)&&!yakin()&&ates<=-.02)o.A();dog-=dt;if(dog<=0&&i<=L.length&&(son()?!B.length:B.length<2)){yeni();dog=son()?1:2.4}
          kar=lerp(kar,yakin()?.45:0,1-Math.pow(.1,dt))}
        for(const b of B){b.vur=Math.max(0,b.vur-dt);if(b.kac){b.kac+=dt;b.x+=dt*(300+b.kac*500);b.k=lerp(b.k,0,1-Math.pow(.2,dt));continue}
          const h=b.s*(.5+.5*b.can/b.mx);b.k=lerp(b.k,h,1-Math.pow(.05,dt));if(b.it>0){b.it-=dt;b.x=Math.min(1700,b.x+900*dt)}else if(b.x>560)b.x-=(b.x>1600?420:b.v)*dt;else if(!b.dedi){b.dedi=1;Snd.hint();o.bas('Çok yaklaştı!',`${g('A')} ile <b>besmele</b> çek, uzaklaşsın`)}
          if(b.x>600)b.dedi=0;b.cy=clamp(b.y+Math.sin(t*(b.big?1.1:1.6)+b.f)*(b.big?110:46),620,960)}
        for(const q of I){q.x+=1250*dt;for(const b of B)if(!b.kac&&!q.g&&b.x<1600&&Math.abs(q.x-b.x)<95*b.k+20&&Math.abs(q.y-(b.cy-110))<85*b.k+34){q.g=1;b.can--;b.vur=.18;b.x=Math.min(1590,b.x+(b.big?30:60));for(let k=0;k<8;k++)tz.push({x:q.x,y:q.y,a:rnd(63)/10,t:0});if(b.can<=0){b.kac=.01;Snd.good();Y.push({m:b.m[1],x:b.x-120,y:b.cy-130,t:0});bekle=0;if(b.big){ph='son';tm=0;o.bas('Vesvese kaçtı!','Işığın hep yanında.');Snd.lamp()}else o.bas(`${L.length-B.filter(z=>!z.kac).length-(L.length-i)} / ${L.length}`,`Doğrusu: <b>${b.m[1]}</b>`)}else Snd.tone(210,0,.12,.06,'sine',120)}}
        for(let k=I.length;k--;)if(I[k].g||I[k].x>2000)I.splice(k,1);for(let k=B.length;k--;)if(B[k].kac>2)B.splice(k,1);
        if(ph==='son'&&tm>2){ph='-';(async()=>{const q=pick(L),dg=rnd(2),op=dg?[q[2],q[1]]:[q[1],q[2]];while(await choose('yusuf',`Vesvese “${q[0]}” dedi. Sen ne yaparsın?`,op)!==(dg?1:0)){Snd.hint();await say('yusuf','Hmm, bu tam da vesvesenin istediği şey. Bir daha düşünelim.')}Snd.good();o.bit()})()}
        box(c,0,0,W,500,gr(c,0,500,'#efa66f','#fbdca6','#fdeed0'));el(c,1500,230,70,70,'rgba(255,250,225,.9)');for(let q=0;q<6;q++)tepe(c,((q*520-t*14)%3120+3120)%3120-400,510,760,130+q%3*40,['#d3ab7f','#c99f74','#dcb78c'][q%3],1);for(let q=0;q<9;q++)cadir(c,((q*300-t*30)%2700+2700)%2700-200,520,.9);box(c,0,510,W,570,gr(c,510,1080,'#ecd3a4','#cfa871'));for(let q=0;q<26;q++)cakil(c,((q*173-t*60)%2200+2200)%2200-100,560+(q*67)%480,.6+(q%3)*.25);
        if(ph!=='dua'){const G=c.createRadialGradient(520,y-120,40,520,y-120,900);G.addColorStop(0,'rgba(255,236,160,.55)');G.addColorStop(1,'rgba(255,236,160,0)');c.fillStyle=G;c.fillRect(0,0,W,1080)}
        if(kar>.01)box(c,0,0,W,1080,`rgba(40,46,60,${kar})`);
        person(c,250,y+14>990?985:y+14,1.25,'yusuf',{t,dir:.8,moving:true,walk:walk+1});person(c,440,y,1.4,'yavuz',{t,dir:.8,moving:true,walk});const kx=525,ky=y-112;if(ph!=='dua')el(c,kx,ky,70+Math.sin(t*6)*6,66,'rgba(255,220,120,.35)');po(c,[kx-20,ky-22,kx+20,ky-22,kx+13,ky+22,kx-13,ky+22],ph==='dua'?'#8fa0a0':'#ffd873');rr(c,kx-24,ky-32,48,12,4,'#b98a35');rr(c,kx-17,ky+20,34,9,4,'#b98a35');
        for(const b of B){vesv(c,b.x+(b.vur?Math.sin(t*90)*9:0),b.cy===undefined?b.y-110:b.cy-110,b.k,t,!!b.kac||b.vur>0);if(!b.kac&&b.x<1900){c.font='italic bold 34px '+FONT;const w=c.measureText(b.m[0]).width+54,x=clamp(b.x,w/2+20,W-w/2-20),yy=(b.cy||b.y)-110-90*b.k-50;rr(c,x-w/2,yy-32,w,64,30,'#eef0f2');po(c,[b.x-14,yy+30,b.x+14,yy+30,b.x,yy+52],'#eef0f2');c.fillStyle='#4b525a';c.textAlign='center';c.textBaseline='middle';c.fillText(b.m[0],x,yy+2);if(b.big)for(let k=0;k<b.mx;k++)el(c,b.x-75+k*30,(b.cy||b.y)-110+75*b.k+20,10,10,k<b.can?'#6e757d':'#ffd873')}}
        for(const q of I){el(c,q.x,q.y,44,40,'rgba(255,225,130,.35)');star(c,q.x,q.y,26,8,.55,t*5,'#fff1b8')}
        for(const z of tz){z.t+=dt*1.8;star(c,z.x+Math.cos(z.a)*z.t*130,z.y+Math.sin(z.a)*z.t*130,Math.max(0,16*(1-z.t)),5,.45,z.a,'#ffd873')}for(let k=tz.length;k--;)if(tz[k].t>1)tz.splice(k,1);
        for(const q of Y){q.t+=dt/2.4;if(q.t<1){c.globalAlpha=1-q.t*q.t;c.font='bold 38px '+FONT;const w=c.measureText(q.m).width+60,x=clamp(q.x,w/2+20,W-w/2-20),yy=q.y-q.t*60;rr(c,x-w/2,yy-34,w,68,32,'#5aa36b');c.fillStyle='#fff';c.textAlign='center';c.textBaseline='middle';c.fillText(q.m,x,yy+2);c.globalAlpha=1}}}};
    return sahne(o)},
  /* görev bir kez yapıldıktan sonra öbür şehirlerde de arada bir görünür */
  gez(sc,id){if(!S.q||!S.q['mek-besmele']||!['istanbul','londra','mina'].includes(id)||Math.random()<.45)return;const e={x:sc.w*(.3+Math.random()*.4),y:955,h:190,hw:90,oy:20,r:150,label:'Eûzü-Besmele çek',on:()=>!e.git||e.t0,mark:()=>e.t0?null:'…',
      draw(c,t){if(e.t0){const a=(Game.t-e.t0);if(a>2.4){e.git=1;e.t0=0;return}vesv(c,e.x+a*a*150,e.y-110-a*40,Math.max(0,.75-a*.3),t,true)}else vesv(c,e.x,e.y-100,.75,t)},
      async act(){if(e.t0)return;e.t0=Game.t;e.act=null;const son=VES[rnd(VES.length)];toast(`<span class="ar">${AR.besmele}</span>Vesvese kaçtı! “${son[0]}” diyordu. Sen: ${son[1]}.`,5200);if(Rec.has.besmele)Rec.play('besmele');else Snd.lamp();await wait(900)}};sc.ents.push(e)}};

/* ================= ŞEYTAN TAŞLAMA ================= */
const TASX=[[470,960],[830,800],[1010,965],[1330,900],[1480,965],[1900,800],[2080,950],[2330,880],[2560,960],[760,970]];
const Tas={async talk(){const id='mek-tas';if(Q&&Q.id===id)return say('omer',Q.data.got.length<7?`${7-Q.data.got.length} taş daha topla. Küçücük olsunlar, kimsenin canı yanmasın.`:'Yedi taşın tamam! En sağdaki <b>büyük cemreye</b> gidelim.');
    if(!S.q[id])await talk('omer','Anlatılır ki Hz. İbrahim, onu kandırmak isteyen şeytanı taşlayıp kovmuş. Haydi, sen de <b>yedi</b> küçük taş topla!');else await say('omer','Yeniden yedi taş toplayalım mı?');
    await begin(id,'omer','Küçük taş topla: <b>0 / 7</b>',{got:[],yer:shuffle(TASX.map((_,i)=>i)).slice(0,7)})},
  async al(i){Q.data.got.push(i);Snd.pick();const n=Q.data.got.length;objective(n<7?`Küçük taş topla: <b>${n} / 7</b>`:'Taşlar tamam! Sağdaki <b>büyük cemreye</b> git')},
  async cemre(){if(!Q||Q.id!=='mek-tas')return say('omer','Burası büyük cemre. Hacılar bayramın ilk günü buraya yedi taş atar.');if(Q.data.got.length<7)return say('omer',`Önce yedi taş toplamalıyız. ${7-Q.data.got.length} tane kaldı.`);
    if(await this.oyna()){await finish('mek-tas')}else await sonra('omer')},
  oyna(){let n=0,ax=900,ay=420,at=null,bek=0,iz=[],isb=0;const X=1420,Y=850,o={bar:`<span>${g('MOVE')} Nişan al</span><span>${g('A')} Taşı at</span>`,init(){o.bas('Büyük cemre','Taşları <b>teker teker</b> at. Her birinde tekbir getir.')},
      A(){if(at||bek>0||n>=7)return;if(Input.dev==='mouse'){ax=Input.mouse.x;ay=Input.mouse.y}at={t:0,x:ax,y:ay};Snd.tone(300,0,.12,.04,'triangle',520)},
      tick(c,dt,t){bek-=dt;if(!at&&n<7){if(Input.dev==='mouse'){ax=Input.mouse.x;ay=Input.mouse.y}else{ax=clamp(ax+Input.x*620*dt,700,1860);ay=clamp(ay+Input.y*620*dt,240,900)}}
        if(at){at.t+=dt/.55;if(at.t>=1){const ok=(Math.abs(at.x-X)<108&&at.y>Y-400&&at.y<Y+10)||(((at.x-X)/200)**2+((at.y-Y+10)/50)**2<1);if(ok){n++;iz.push([at.x,at.y]);o.dua(AR.tekbir,TEKBIR,'tekbir',1500);Snd.tone(180,0,.09,.07,'triangle');o.bas(`${n} / 7`,n===7?'Hepsi tamam!':'“Sana uymayacağım!”');isb=1;bek=.9;if(n===7){setTimeout(()=>o.bit(),2300)}else{ax=clamp(X+(rnd(2)?1:-1)*(115+rnd(120)),760,1840);ay=450+rnd(280)}}else{Snd.hint();const yn2=[];if(Math.abs(at.x-X)>=100)yn2.push(at.x<X?'sağa →':'sola ←');if(at.y<=Y-400)yn2.push('aşağı ↓');else if(at.y>=Y+10)yn2.push('yukarı ↑');o.bas(`${n} / 7`,`Taş uzağa düştü. Olsun, yerine bir tane daha atarız. Biraz daha <b>${yn2.join(' ve ')}</b>`);bek=.3}at=null}}
        isb=Math.max(0,isb-dt);box(c,0,0,W,800,gr(c,0,800,'#7fb6d2','#d9e6df','#f8e7c6'));tepe(c,300,800,900,330,'#cda67b',1);tepe(c,1050,800,1000,250,'#d9b68b',1);tepe(c,1800,800,800,360,'#c79d72',1);for(let i=0;i<7;i++)cadir(c,60+i*150,806,1.05);box(c,0,790,W,290,gr(c,790,1080,'#e6d8ba','#cdb88f'));for(let i=0;i<6;i++)ln(c,[i*380-100,800,i*470-300,1080],'rgba(120,95,60,.16)',3);
        c.save();if(isb>0)c.translate(Math.sin(isb*50)*2,0);cemre(c,X,Y,1);c.restore();for(const q of iz)cakil(c,X-120+iz.indexOf(q)*40,Y-6+(iz.indexOf(q)%2)*12,1.1);
        for(const [i,h] of [[0,[760,860]],[1,[1790,880]],[2,[1880,940]]])person(c,h[0],h[1],1.02,HACI[i*2],{t:t+i*3,dir:h[0]<X?.8:-.8});
        person(c,420,985,1.7,'yavuz',{t,dir:.8});if(at){const a=at.t,px=lerp(500,at.x,a),py=lerp(780,at.y,a)-Math.sin(a*Math.PI)*170;cakil(c,px,py,1.7-a*.6)}
        if(n<7&&!at){c.save();c.translate(ax,ay);c.strokeStyle='#fff';c.lineWidth=11;el(c,0,0,40,40);c.stroke();c.strokeStyle=P.teal;c.lineWidth=6;el(c,0,0,40,40);c.stroke();el(c,0,0,7,7,P.teal);c.restore()}
        for(let i=0;i<7-n-(at?1:0);i++)cakil(c,560+i*36,925,1.2)}};
    return sahne(o)}};

/* ================= NUR DAĞI: GAYRET ================= */
const GAY=[['Arkadaşın sana kızdı ve bağırdı. Ne yaparsın?','Öfkemi tutar, sakin konuşurum','Ben daha çok bağırırım','Öfkeni tutmak büyük bir gayrettir.'],['Okulda birine haksızlık yapılıyor. Ne yaparsın?','Yanında durur, öğretmene söylerim','Ben de gülerim','Haksızlığa karşı durmak cesaret ister.'],['Kur’an harfleri zor geldi. Ne yaparsın?','Azar azar çalışmaya devam ederim','Bir daha bakmam','Öğrenmek için çabalamak da gayrettir.'],['Hava soğuk, sokaktaki kedi aç. Ne yaparsın?','Mama ve su veririm','Nasılsa biri verir derim','İyilik için yerinden kalkmak gayrettir.'],['Yalan söylersen ceza almayacaksın. Ne yaparsın?','Zor da olsa doğruyu söylerim','Yalan söylerim','Doğruluk bazen en zor gayrettir.'],['Komşu teyze ağır poşet taşıyor. Ne yaparsın?','Bir poşetini ben alırım','Görmemiş gibi geçerim','Yardım etmek de Allah rızası içindir.']];
const Gayret={async talk(){const id='mek-gayret';if(!S.q[id])await talk('salih','Şu <b>Nur Dağı</b>, tepesinde <b>Hira</b> mağarası var. Çıkmak <b>gayret</b> ister. Hazır mısın?');else await say('salih','Bir kez daha tırmanalım mı? Yolda yeni sorularım var.');
    if(!await begin(id,'salih','Nur Dağı’na gayretle tırman'))return;if(await this.oyna()){await talk('salih','İşte Hira! Peygamberimize (s.a.s.) ilk vahiy burada geldi: <b>“Oku!”</b>');await finish(id)}else await sonra('salih')},
  oyna(){const Y=[[330,985],[820,930],[1010,850],[640,770],[560,690],[980,610],[1090,530],[800,455],[860,385],[1010,330]],L=[0];for(let i=1;i<Y.length;i++)L.push(L[i-1]+Math.hypot(Y[i][0]-Y[i-1][0],Y[i][1]-Y[i-1][1]));const tot=L[L.length-1],yer=s=>{let i=1;while(i<L.length-1&&L[i]<s)i++;const a=clamp((s-L[i-1])/(L[i]-L[i-1]),0,1);return[lerp(Y[i-1][0],Y[i][0],a),lerp(Y[i-1][1],Y[i][1],a),Math.sign(Y[i][0]-Y[i-1][0])]};
    const D=[.18,.42,.66,.88].map(a=>a*tot),Sr=shuffle(GAY).slice(0,4);let s=0,n=0,v=0,walk=0,dur=false,son=0;const o={bar:`<span>${g('MOVE')} Tırman</span><span>${g('A')} Basılı tut: ilerle</span>`,init(){o.bas('Nur Dağı','Yolu izle. Her durakta bir gayret sorusu var.')},
      tick(c,dt,t){const q=yer(s),[ix,iy]=yon(q[0],q[1]);let w=0;if(!dur&&!son&&(Input.aHeld||iy<-.3||ix*q[2]>.3))w=1;v=lerp(v,w*(190-s/tot*50),1-Math.pow(.03,dt));s=Math.min(tot,s+v*dt);walk+=v*dt/20;
        if(!dur&&n<4&&s>=D[n]){dur=true;v=0;(async()=>{const G=Sr[n],dg=rnd(2),op=dg?[G[2],G[1]]:[G[1],G[2]];while(await choose('salih',G[0],op)!==(dg?1:0)){Snd.hint();await say('salih','Bu kolay olanı. Peki Allah’ın sevdiği ve gayret isteyen hangisi?')}Snd.good();n++;o.bas(`${n} / 4`,G[3]);dur=false})()}
        if(s>=tot&&!son){son=.01;o.bas('Hira’ya vardık!','Gayret ettin ve başardın.');Snd.lamp()}if(son){son+=dt;if(son>2.4){son=-1e9;o.bit();return}}
        box(c,0,0,W,1080,gr(c,0,1080,'#6fa3c8','#f3c795','#fbe3bd'));el(c,1560,330,74,74,'rgba(255,248,215,.95)');cloud(c,1500+Math.sin(t*.1)*40,210,1.6,'rgba(255,255,255,.6)');cloud(c,330,320,1.3,'rgba(255,255,255,.55)');tepe(c,1650,1080,1200,420,'#d2aa80',1);
        c.beginPath();c.moveTo(60,1080);c.bezierCurveTo(360,900,420,560,700,390);c.bezierCurveTo(800,300,940,230,1060,262);c.bezierCurveTo(1200,330,1240,600,1560,1080);c.closePath();c.fillStyle='#a98260';c.fill();c.save();c.clip();po(c,[1010,240,1600,1080,1180,1080,1120,640],'rgba(70,40,25,.2)');const R=seeded(11);for(let i=0;i<70;i++){const x=150+R()*1350,y=330+R()*740;po(c,[x,y,x+26+R()*30,y-12,x+44+R()*30,y+13,x+12,y+20],i%2?'rgba(80,50,30,.17)':'rgba(255,235,200,.16)')}c.restore();
        c.lineCap='round';c.lineJoin='round';const yl=Y.flat();ln(c,yl,'rgba(80,50,30,.3)',38);ln(c,yl,'#dcbf92',28);
        el(c,1052,322,52,40,'#5e4431');el(c,1056,332,34,28,'#2c1f18');if(son)el(c,1050,322,110+Math.sin(t*3)*10,90,'rgba(255,236,160,.35)');
        D.forEach((d,i)=>{const p=yer(d);el(c,p[0],p[1],19,19,i<n?'#5aa36b':'#fff');el(c,p[0],p[1],12,12,i<n?'#bfe6c8':P.saf)});
        const m=yer(s-46);person(c,m[0]-m[2]*30,m[1]+4,.72,'salih',{t,dir:q[2]*.8,moving:v>15,walk:walk+1});person(c,q[0],q[1]+6,.84,'yavuz',{t,dir:q[2]*.8,moving:v>15,walk})}};
    return sahne(o)}};

/* ================= SAHNELER ================= */
const durak=(x,yz,label,git)=>({x,y:745,h:220,hw:180,oy:70,r:150,s:[170,14],label,act(){return git()},draw(c){otobus(c,x,745,yz)}});
SCN.mekke=()=>{const w=4200,sc={w,city:1,b:[110,690,w-110,985],start:[420,850],at:{gemi:[430,850],mina:[3860,850]},ents:[],
  far(c){box(c,0,0,w,660,gr(c,0,640,'#7fb3d3','#cfe2e4','#faecd2'));for(const q of [[400,120,1.4],[1500,90,1.2],[3000,130,1.5],[3800,90,1.2]])cloud(c,q[0],q[1],q[2],'rgba(255,255,255,.6)');for(const q of [[300,900,240],[1100,1100,190],[3100,1200,230],[3950,1000,280]])tepe(c,q[0],620,q[1],q[2],'#cfae86',1);const R=seeded(13);for(let i=0;i<150;i++){const x=i*28,h=40+R()*80;box(c,x,600-h,27,h+30,['#eadfc8','#dccdb0','#f3ead8'][i%3]);if(i%3)rr(c,x+8,612-h,10,14,2,'#a9957a')}
    revak(c,560,3640,640,190);for(const x of [560,1300,2780,3640])minare(c,x,640,400)},
  mid(c,t){// Kâbe ve çevresinde ağır ağır dönenler
    const K=[];for(let i=0;i<26;i++){const a=2.6-(t*.13+i*TAU/26+((i*37)%10)*.02),r=1+(i%4)*.09;K.push([2050+430*r*Math.cos(a),612+44*r*Math.sin(a),Math.sin(a)>0?.8:-.8,i])}
    box(c,560,592,3080,90,'#f4f0e6');K.sort((a,b)=>a[1]-b[1]);const ciz=q=>person(c,q[0],q[1],.4,HACI[q[3]%6],{t:t+q[3],dir:q[2],moving:true,walk:t*5+q[3],noShadow:1});K.filter(q=>q[1]<612).forEach(ciz);hicr(c,2050,628,.98);kabe(c,2050,628,.98);K.filter(q=>q[1]>=612).forEach(ciz)},
  nearL(c){tile(c,672,H,w,'#f1ece0','rgba(150,135,105,.3)',140);box(c,0,666,w,10,'#d8ccb2');for(const x of [560,1320,2760,3620])lamp(c,x,700,240,true);
    tepe(c,3560,676,420,150,'#8f7a63',1);rr(c,3490,574,140,48,10,P.teal);c.fillStyle='#fff';c.font='bold 32px '+FONT;c.textAlign='center';c.textBaseline='middle';c.fillText('Safa',3560,599)}};
  const n=k=>()=>mark(k);
  sc.ents.push(durak(300,'CİDDE LİMANI','Gemiye dön',()=>Game.enter('gemi','iskele')),
   npc('halime',660,850,{mark:n('mek-bes'),act:()=>Bes.talk()}),{x:800,y:745,s:[70,12],draw(c){el(c,800,748,84,11,'rgba(20,35,45,.18)');for(const k of [-62,54])box(c,800+k,660,9,86,P.woodD);rr(c,724,560,152,112,8,P.wood);rr(c,734,570,132,92,4,'#2f5a50');c.fillStyle='#f3ead8';c.font='bold 23px '+FONT;c.textAlign='center';c.textBaseline='middle';c.fillText("İslam'ın",800,600);c.fillText('beş şartı',800,630)}},
   {x:1010,y:760,s:[96,20],h:190,hw:100,oy:60,label:'Abdest al',act:()=>Namaz.talk(),draw(c,t){el(c,1010,764,116,17,'rgba(20,35,45,.2)');rr(c,906,700,208,60,14,'#d8ccb2');el(c,1010,700,104,20,'#efe7d6');el(c,1010,700,88,14,'#7cc4dc');box(c,996,628,28,70,'#efe7d6');el(c,1010,626,34,12,'#e0d5bb');for(const k of [-1,1]){c.beginPath();c.moveTo(1010+k*20,632);c.quadraticCurveTo(1010+k*50,640,1010+k*56,694);c.strokeStyle='rgba(120,195,225,.9)';c.lineWidth=6+Math.sin(t*8)*1;c.stroke()}}},
   npc('bilal',1170,850,{mark:n('mek-namaz'),act:()=>Namaz.talk()}),
   npc('zeyd',1440,840,{mark:n('mek-sadaka'),act:()=>Sadaka.talk()}),{x:1580,y:790,h:150,hw:60,s:[40,12],oy:54,r:100,label:'Sadaka kutusu',mark:()=>Q&&Q.id==='mek-sadaka'?'?':null,act:()=>Sadaka.kutu(),draw(c){el(c,1580,794,52,10,'rgba(20,35,45,.2)');box(c,1566,736,28,56,P.woodD);rr(c,1534,656,92,84,10,'#2f7f63');rr(c,1556,668,48,9,4,'#173f32');c.fillStyle='#fff';c.font='bold 21px '+FONT;c.textAlign='center';c.textBaseline='middle';c.fillText('SADAKA',1580,706)}},
   {x:1730,y:760,s:[70,12],h:170,hw:80,oy:60,label:'Kuyu maketine bak',act:()=>say('zeyd',(S.sad||0)>=5?'Köydeki kuyu tamam! Maketi de suyla doldurduk.':`Köydeki kuyunun maketi. Her iyilikle biraz büyüyor: <b>${S.sad||0} / 5</b>`),draw(c){kuyu(c,1730,758,S.sad||0)}},
   {x:1880,y:735,h:150,hw:110,oy:50,r:125,label:'Tavaf yap',mark:n('mek-tavaf'),act:()=>Tavaf.talk(),draw(c,t){el(c,1880,742,60+Math.sin(t*3)*5,16,'rgba(63,156,106,.35)');el(c,1880,742,40,10,'rgba(63,156,106,.6)')}},
   npc('abdullah',2050,850,{mark:n('mek-tavaf'),act:()=>Tavaf.talk()}),
   npc('meryem',2480,850,{mark:n('mek-zemzem'),act:()=>Zemzem.talk()}),{x:2660,y:750,h:160,hw:100,s:[96,14],oy:58,label:'Zemzem doldur',act:()=>Zemzem.doldur(),draw(c){el(c,2660,754,110,12,'rgba(20,35,45,.2)');for(const k of [-90,80])box(c,2660+k,690,10,62,P.woodD);rr(c,2558,676,204,18,5,P.woodL);for(const k of [-56,30]){rr(c,2660+k-28,592,62,86,12,'#e8dcc0');box(c,2660+k-28,612,62,16,'#3f8f6a');rr(c,2660+k-20,584,46,12,5,'#3f8f6a');box(c,2660+k-2,656,10,12,'#8f9aa0')}c.save();c.translate(2736,656);bardak(c,.8);c.restore()}},
   ...Object.entries(HK).map(([k,h])=>npc(h.w,h.x,h.y,{label:()=>Q&&Q.id==='mek-zemzem'&&Q.data.su?'Zemzem ikram et':'Selam ver',act:()=>Zemzem.ver(k),draw(c,t){box(c,h.x+50,h.y-206,6,206,'#8a7a5c');flag(c,k,h.x+56,h.y-204,56,t+h.x);person(c,h.x,h.y,1.12,h.w,{t,dir:Math.abs(Game.pl.x-h.x)<420?(Game.pl.x>h.x?.7:-.7):0})}})),
   npc('hatice',3660,850,{mark:()=>S.q['mek-tavaf']||S.q['mek-say']?mark('mek-say'):null,act:()=>Say.talk()}),
   durak(3960,'MİNA - MUALLÂ','Otobüse bin',async()=>{const k=await choose('pusula','Nereye gidelim?',['Mina: şeytan taşlama','Cennetü’l-Muallâ'],{back:true});if(k>=0)Game.enter(k?'mualla':'mina')}));
  return sc};
SCN.mina=()=>{const w=3300,sc={w,city:'mekke',b:[110,690,w-110,985],start:[430,850],at:{gemi:[430,850]},ents:[],
  far(c){box(c,0,0,w,700,gr(c,0,660,'#86b8d2','#dbe4da','#fbe6c0'));for(const q of [[500,110,1.3],[1500,90,1.2],[2600,120,1.5]])cloud(c,q[0],q[1],q[2],'rgba(255,255,255,.6)');for(const q of [[250,1000,240],[900,900,200],[2300,1200,220],[3000,1000,300]])tepe(c,q[0],680,q[1],q[2],'#d3ab7f',1);
    tepe(c,1560,680,820,470,'#a98260',1);ln(c,[1290,660,1440,560,1590,480,1480,390,1560,300,1590,250],'#d8b98c',11);el(c,1604,250,20,15,'#4b3626')},
  mid(){},nearL(c){box(c,0,676,w,H-676,gr(c,676,H,'#ecd3a4','#d2ae78'));const R=seeded(21);for(let i=0;i<150;i++){const x=R()*w,y=700+R()*360;el(c,x,y,3+R()*5,2+R()*2,'rgba(110,80,50,.22)')}for(let j=0;j<2;j++)for(let i=0;i<9;i++)cadir(c,1990+i*92+j*40,664+j*36,.86);
    po(c,[2690,700,w,700,w,H,2560,H],'#ddd2b8');for(let i=0;i<5;i++)ln(c,[2740+i*140,704,2660+i*170,H],'rgba(120,95,60,.16)',3)}};
  sc.ents.push(durak(300,'MEKKE','Mekke’ye dön',()=>Game.enter('mekke','mina')),sign(560,720,'Müzdelife'),npc('omer',680,860,{mark:()=>mark('mek-tas'),act:()=>Tas.talk()}),
   npc('yusuf',1160,850,{mark:()=>mark('mek-besmele'),act:()=>Vesv.talk()}),npc('salih',1620,850,{mark:()=>mark('mek-gayret'),act:()=>Gayret.talk()}),sign(1960,720,'Mina'),
   {x:930,y:735,s:[20,8],draw(c,t){palmiye(c,930,735,1.05,t)}},{x:1830,y:740,s:[20,8],draw(c,t){palmiye(c,1830,740,1.15,t)}},
   ...TASX.map((q,i)=>({x:q[0],y:q[1],h:60,hw:46,oy:0,r:95,label:'Taşı al',on:()=>!!(Q&&Q.id==='mek-tas'&&Q.data.yer.includes(i)&&!Q.data.got.includes(i)),act:()=>Tas.al(i),draw(c,t){el(c,q[0],q[1]-2,34+Math.sin(t*3+i)*5,17,'rgba(255,240,170,.6)');cakil(c,q[0],q[1],1.25)}})),
   {x:2960,y:780,h:330,hw:180,s:[150,26],oy:76,r:170,label:()=>Q&&Q.id==='mek-tas'&&Q.data.got.length>=7?'Taşları at':'Cemreye bak',mark:()=>Q&&Q.id==='mek-tas'&&Q.data.got.length>=7?'?':null,act:()=>Tas.cemre(),draw(c){cemre(c,2960,780,.84)}});
  sc.start=[430,850];return sc};
