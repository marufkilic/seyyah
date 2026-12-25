'use strict';
/* Yöresel kıyafetler: her yerin insanı kendi kıyafetini hediye eder, adını öğretir. Giymek isteğe bağlıdır.
   KIY[id].p, Yavuz Selim'in ölçülerinin üstüne yazılır; ek: parçalara eklenenler (gov, kol, bas, atki). */

/* ---------- Ortak biçimler ---------- */
const YT=Math.PI/2;
/* önü açık uzun üstlük: renkler dikey şerit olur, kenarı süslüdür */
const ustluk=(b,R,kenar,{r1=.25,r2=.43,y=.15,h=.92,ac=.42,omuz=1}={})=>{const N=26,a=(Math.PI*2-ac*2)/N;for(let i=0;i<N;i++)b.sil(r1,r2,h,R[i%R.length],0,y,0,{k:1,a0:ac+i*a,a1:a+.012,acik:1,g:.12});
  if(omuz)b.top(.245,R[0],0,1.05,-.015,{s:[1.16,.56,1.04]});
  if(kenar){for(const k of [-1,1]){const x1=Math.sin(ac)*r1,z1=Math.cos(ac)*r1,x2=Math.sin(ac)*r2,z2=Math.cos(ac)*r2,L=Math.hypot(h,r2-r1);b.kutu(.045,L,.03,kenar,k*(x1+x2)/2,y+h/2-L/2,(z1+z2)/2+.012,{r:[-Math.atan2(z2-z1,h),0,k*Math.atan2(x2-x1,h)]})}
    b.sil(r2+.006,r2+.012,.05,kenar,0,y,0,{k:26,a0:ac,a1:Math.PI*2-ac*2,acik:1})}};
const kusakzy=(b,r,renk,y=.6,h=.1)=>b.sil(r-.01,r+.01,h,renk,0,y,0,{k:22});
const bilek=(a,renk)=>a.hal(.082,.018,renk,0,-.35,0,{r:[YT,0,0],k:12});
/* başın çevresine n tane küçük nakış */
const nakis=(h,n,r,y,f)=>{for(let i=0;i<n;i++){const q=(i+.5)*Math.PI*2/n;f(Math.sin(q)*r,y,Math.cos(q)*r-.015,q,i)}};
const badem=(h,x,y,z,q,renk,s=1)=>{h.top(.045*s,renk,x,y,z,{k:7,k2:5,s:[.62,1.15,.35],r:[0,q,.35]});h.top(.02*s,renk,x+Math.cos(q)*.02,y+.05*s,z-Math.sin(q)*.02,{k:6,k2:5})};
/* kefiye deseni: beyaz üstüne siyah ağ */
const agDesen=(s,x,y,z,w,hh)=>{for(let i=0;i<4;i++)for(const k of [-1,1])s.kutu(.011,.15,.006,'#23262b',x,y+i*hh/4+.0,z,{r:[0,0,k*.72]});for(const k of [-1,1])s.kutu(.012,hh,.006,'#23262b',x+k*w/2,y,z)};

/* ---------- Kıyafetler ---------- */
const KIY={
 kendi:{ad:'Kendi kıyafetin',p:{}},
 ihram:{ad:'İhram',p:{scarf:0,bag:0,vest:0,skirt:1,top:'#fdfcf7',pants:'#f0bf94',kolR:'#f0bf94',pab:'#a9794c',ek:{gov(b){b.top(.26,'#fdfcf7',0,1.02,0,{s:[1.32,.66,1.06]});b.sil(.305,.335,.42,'#f6f3ea',0,.58,0,{k:20});
   for(let i=0;i<3;i++)b.hal(.322-i*.002,.009,'#ddd6c2',0,.88-i*.09,0,{r:[YT,.5,0],s:[1.14,1,1],k:28})}}}},
 medine:{ad:'Entari ve takke',yer:'medine',q:'med-ravza',kim:'osman',s:['Bu sana hediyem: beyaz <b>entari</b> ve <b>takke</b>.','Bol ve beyaz giysi, Medine’nin sıcağında insanı <b>serin</b> tutar.'],
  p:{vest:0,skirt:1,top:'#fdfcf6',pants:'#f3f0e4',hs:'cap',cap:'#fff',ek:{gov(b){b.kutu(.07,.3,.02,'#e9e4d2',0,.72,.262,{r:[-.12,0,0]});for(let i=0;i<3;i++)b.top(.014,'#c9b98c',0,.79+i*.08,.285-i*.012)},bas(h){nakis(h,14,.385,.2,(x,y,z,q)=>h.kutu(.05,.05,.012,'#e2dcc6',x,y-.02,z,{r:[0,q,.78]}))}}}},
 semerkant:{ad:'Çapan ve doppi',yer:'semerkant',q:'sem-kagit',kim:'timur',s:['Bu <b>çapan</b>. Soğukta kıyafetin üstüne giyilir.','Bu küçük başlık da <b>doppi</b>. İkisi de sana çok yakışır.'],
  p:{vest:0,bag:0,duz:1,hs:'short',top:'#7a2f8a',ek:{gov(b){ustluk(b,['#7a2f8a','#e0a33a','#2f8f6a','#e0a33a','#b8354f','#f4e6c4'],'#26202e',{r1:.265,ac:.3});kusakzy(b,.374,'#c4413a',.58,.1);b.kutu(.09,.24,.03,'#c4413a',.1,.38,.4,{r:[-.15,0,.12]})},kol(a){for(let i=0;i<5;i++)a.hal(.074,.013,['#e0a33a','#2f8f6a','#b8354f'][i%3],0,-.08-i*.065,0,{r:[YT,0,0],k:12})},
    bas(h){h.ekle(new T3.CylinderGeometry(.31,.375,.2,4).rotateY(Math.PI/4),'#1f2430',0,.3,-.03,{s:[1.24,1,1.24]});h.ekle(new T3.ConeGeometry(.31,.07,4).rotateY(Math.PI/4),'#1f2430',0,.435,-.03,{s:[1.24,1,1.24]});for(const q of [0,YT,Math.PI,-YT]){const X=Math.sin(q),Z=Math.cos(q);for(const k of [-.12,.12])badem(h,X*.31+Z*k,.3,Z*.31-X*k-.03,q,'#ffffff')}}}}},
 tokyo:{ad:'Kimono',yer:'tokyo',q:'tok-selam',kim:'yuki',s:['Bu <b>kimono</b>. Adı “giyilecek şey” demek.','<b>Sol</b> yakası hep üstte durur. Beline de <b>obi</b> denen kuşak bağlanır.'],
  p:{vest:0,scarf:0,skirt:1,top:'#2f4a86',pants:'#f4f1e8',pab:'#b98a55',ek:{gov(b){b.kutu(.07,.3,.03,'#fbf7ea',-.078,.8,.226,{r:[-.2,0,.54]});b.kutu(.08,.42,.03,'#fbf7ea',.045,.69,.25,{r:[-.2,0,-.53]});b.kutu(.02,.52,.03,'#1f3363',-.09,.16,.365,{r:[-.16,0,0]});kusakzy(b,.312,'#d9a23a',.56,.2);kusakzy(b,.322,'#b8353f',.64,.035);b.kutu(.3,.22,.1,'#d9a23a',0,.57,-.34);
     const R=seeded(5);for(let i=0;i<16;i++){const q=.5+i*(Math.PI*2-1)/15,y=.22+R()*.28,r=.4-(y-.16)*.217+.004;b.top(.026,'#e8eefb',Math.sin(q)*r,y,Math.cos(q)*r,{k:7,k2:5,s:[1,1,.4],r:[0,q,0]})}},kol(a,k){a.kutu(.17,.32,.13,'#2f4a86',k*.02,-.4,-.02,{g:.12});a.kutu(.18,.03,.14,'#fbf7ea',k*.02,-.4,-.02)}}}},
 bagdat:{ad:'Aba',yer:'bagdat',q:'bag-kufa',kim:'kasim',s:['Bu <b>aba</b>. Önü açık, geniş bir üstlük.','Omzuna al. Çölün serin <b>akşamlarında</b> işine yarar.'],
  p:{vest:0,bag:0,duz:1,top:'#e9dfc6',ek:{gov(b){ustluk(b,['#6b4526'],'#e0b04a',{r1:.27,r2:.47,ac:.62,y:.1,h:.97});for(const k of [-1,1])b.top(.03,'#e0b04a',k*.16,.9,.23)}}}},
 kudus:{ad:'Kefiye',yer:'kudus',yer2:'gazze',q:'kud-zeytin',q2:'gaz-yardim',kim:'halil',kim2:'yunus',s:['Bu <b>kefiye</b>. Filistin’in atkısı. Torunlarım da takar.','Birçok kişi bu desende <b>zeytin yaprağını</b> ve <b>balık ağını</b> görür.'],s2:['Bu <b>kefiye</b>. Filistin’in atkısı. Biz onu çok severiz.','Bunu takınca <b>Gazze’yi</b> hatırla, olur mu?'],
  p:{scarf:'#fbfaf5',ek:{gov(b){b.top(.25,'#fbfaf5',0,1.07,.0,{s:[1.2,.52,1.12]});b.ekle(new T3.ConeGeometry(.2,.4,3).rotateY(Math.PI),'#fbfaf5',0,.84,.215,{r:[Math.PI-.12,0,0],s:[1.05,1,.3]});
     for(let i=0;i<5;i++)for(const k of [-1,1]){const w=.13-i*.026;if(w>0)b.kutu(.012,.12,.01,'#23262b',k*w*.5,.92-i*.05,.283-i*.004,{r:[-.08,0,k*.75]})}
     for(let i=0;i<15;i++){const q=i*Math.PI*2/15;b.kutu(.014,.13,.012,'#23262b',Math.sin(q)*.288,.985,Math.cos(q)*.268,{r:[0,q,i%2?.7:-.7]})}b.hal(.17,.072,'#fbfaf5',0,1.13,.01,{r:[YT,0,0]});for(let i=0;i<14;i++){const q=i*Math.PI*2/14;b.kutu(.012,.09,.012,'#23262b',Math.sin(q)*.236,1.085,Math.cos(q)*.236+.01,{r:[0,q,i%2?.6:-.6]})}},
    atki(s){for(const z of [.02,-.02])agDesen(s,0,-.4,z,.1,.38);for(const x of [-.045,0,.045])s.kutu(.012,.06,.02,'#23262b',x,-.47,0)}}}},
 sam:{ad:'Tarbuş ve yelek',yer:'sam',q:'sam-cami',kim:'s_sena',s:['Bu <b>tarbuş</b>, bu da desenli bir Şam yeleği.','İngilizler desenli kumaşa “<b>damask</b>” der. Bu ad <b>Şam</b>’ın adından gelir!'],
  p:{hs:'short',vest:'#8f2f3f',top:'#f6f0df',ek:{gov(b){for(let i=0;i<14;i++){const q=.75+i*(Math.PI*2-1.5)/13;b.kutu(.022,.44,.012,'#e0b04a',Math.sin(q)*.272,.57,Math.cos(q)*.272,{r:[-.13*Math.cos(q),q,0]})}},bas(h){h.sil(.24,.3,.3,'#a3283a',0,.24,-.03,{k:22});h.sil(.302,.306,.03,'#7f1c2c',0,.24,-.03,{k:22});h.top(.03,'#1c1a20',0,.55,-.03);h.kutu(.25,.018,.02,'#1c1a20',.12,.54,-.03);h.kap(.02,.17,'#1c1a20',.268,.44,-.03,{r:[0,0,.2]})}}}},
 endulus:{ad:'Burnus',yer:'elhamra',q:'end-yazi',kim:'e_leyla',s:['Bu <b>burnus</b>: başlıklı, kolsuz bir pelerin.','İspanyollar “<b>albornoz</b>” der, o söz de buradan gelir. Bizim <b>bornoza</b> ne kadar benziyor!'],
  p:{bag:0,duz:1,hs:'short',ek:{gov(b){ustluk(b,['#f4ecd8'],'#3f8f7a',{r1:.27,r2:.48,ac:.5,y:.12,h:.95});b.top(.04,'#3f8f7a',0,.98,.25)},bas(h){h.top(.425,'#f4ecd8',0,.02,-.04,{k:24,k2:16,t0:.92,t1:Math.PI-.92,r:[YT,0,0]});h.hal(.345,.022,'#3f8f7a',0,.02,.215,{k:26});h.ekle(new T3.ConeGeometry(.17,.34,12),'#f4ecd8',0,.36,-.3,{r:[-.95,0,0]});h.sil(.28,.34,.2,'#f4ecd8',0,-.45,-.04)}}}},
 kasgar:{ad:'Doppa',yer:'kasgar',q:'kas-sozluk',kim:'k_kitap',s:['Bu <b>doppa</b>: Uygurların işlemeli başlığı.','Her nakışın ayrı bir güzelliği var. Bunu takınca <b>Kaşgar’ı</b> unutma.'],
  p:{vest:0,hs:'short',top:'#fbf6e8',ek:{gov(b){b.kutu(.06,.32,.02,'#b8354f',0,.7,.245,{r:[-.1,0,0]});for(let i=0;i<4;i++)b.kutu(.04,.04,.024,i%2?'#f2c23b':'#2f8f6a',0,.72+i*.08,.258-i*.008,{r:[-.1,0,.78]});b.sil(.278,.284,.05,'#b8354f',0,.53,0,{k:20})},kol(a){bilek(a,'#b8354f')},
    bas(h){h.sil(.31,.385,.2,'#1f5a48',0,.16,-.02,{k:22});h.sil(.05,.31,.09,'#1f5a48',0,.36,-.02,{k:4});h.sil(.3,.31,.02,'#1f5a48',0,.355,-.02,{k:22});h.sil(.388,.39,.03,'#f2c23b',0,.15,-.02,{k:22});nakis(h,8,.352,.255,(x,y,z,q,i)=>{h.top(.036,['#e2574c','#f2c23b','#e98bb0','#ffffff'][i%4],x,y,z,{k:7,k2:5,s:[1,1,.5],r:[0,q,0]});for(const k of [-1,1])badem(h,x+Math.cos(q)*k*.06,y-.02,z-Math.sin(q)*k*.06,q,'#8fd0a0',.6)})}}}},
 arakan:{ad:'Lungi',yer:'arakan',q:'ara-cati',kim:'a_nine',s:['Çok şeyimiz yok ama <b>misafirimize</b> hediye vermek isteriz. Bu <b>lungi</b>.','Belden bağlanan uzun bir kumaştır. Erkekler onu <b>gömlekle</b> giyer.'],
  p:{vest:0,top:'#f3ead2',pants:'#f0bf94',pab:'#8a5a34',ek:{gov(b){b.sil(.272,.36,.5,'#2f6f8f',0,.12,0,{k:22});for(const y of [.18,.29,.4,.5])b.sil(.362-(y-.12)*.176,.366-(y-.12)*.176,.03,y===.29?'#f2c23b':'#e8f0ee',0,y,0,{k:22});for(let i=0;i<14;i++){const q=i*Math.PI*2/14;b.kutu(.02,.49,.012,i%2?'#1c4a63':'#e8f0ee',Math.sin(q)*.318,.12,Math.cos(q)*.318,{r:[-.18*Math.cos(q),q,.18*Math.sin(q)*0]})}b.top(.07,'#2f6f8f',0,.6,.265,{s:[1.2,.8,.7]});b.kutu(.1,.2,.03,'#2f6f8f',.02,.4,.325,{r:[-.18,0,.1]});for(let i=0;i<3;i++)b.top(.014,'#b98a55',0,.76+i*.09,.255-i*.014)}}}},
 turkistan:{ad:'Şapan ve börk',yer:'turkistan',q:'tur-kasik',kim:'tu_usta',s:['Bu <b>şapan</b>, başındaki de <b>börk</b>. Kazak kıyafeti.','Semerkant’ta şapana <b>çapan</b> derler. Dillerimiz <b>kardeş</b>!'],
  p:{vest:0,bag:0,duz:1,hs:'short',top:'#1f5fa8',ek:{gov(b){ustluk(b,['#1f5fa8'],'#f2c23b',{r1:.265,ac:.26});kusakzy(b,.374,'#e0a82a',.58,.08);b.kutu(.12,.1,.03,'#fff0b0',0,.57,.375);for(const q of [.75,-.75,1.6,-1.6,2.5,-2.5]){const r=.385;b.hal(.05,.012,'#f2c23b',Math.sin(q)*r,.32,Math.cos(q)*r,{r:[0,q,0],k:12});b.top(.02,'#f2c23b',Math.sin(q)*r,.32,Math.cos(q)*r)}},kol(a){bilek(a,'#f2c23b')},
    bas(h){h.top(.33,'#1f5fa8',0,.24,-.02,{k:20,k2:10,t1:YT,s:[1,.85,1]});h.hal(.335,.075,'#7a5233',0,.22,-.02,{r:[YT,0,0],k:24});for(let i=0;i<8;i++){const q=i*Math.PI/4;h.top(.026,'#f2c23b',Math.sin(q)*.25,.415,Math.cos(q)*.25-.02,{k:7,k2:5})}h.top(.04,'#f2c23b',0,.525,-.02)}}}},
 tanri:{ad:'Ak kalpak',yer:'tanri',q:'tan-kuzu',kim:'tan_cildiz',s:['Bu <b>ak kalpak</b>: Kırgızların beyaz keçe başlığı.','Bak, tepesi <b>karlı bir dağa</b> benziyor!'],
  p:{hs:'short',ek:{bas(h){h.sil(.355,.395,.1,'#fbf9f2',0,.13,-.03,{k:22});h.sil(.13,.35,.42,'#fbf9f2',0,.2,-.03,{k:4*5,g:.05});h.top(.13,'#fbf9f2',0,.62,-.03,{k:14,s:[1,.6,1]});h.sil(.43,.36,.12,'#26262c',0,.16,-.03,{k:24,a0:.28,a1:Math.PI*2-.56,acik:1});h.sil(.445,.375,.11,'#fbf9f2',0,.155,-.03,{k:24,a0:.28,a1:Math.PI*2-.56,acik:1});h.sil(.355,.36,.03,'#26262c',0,.19,-.03,{k:20});for(let i=0;i<4;i++){const q=i*YT+.0;h.kutu(.018,.42,.02,'#26262c',Math.sin(q)*.245,.2,Math.cos(q)*.245-.03,{r:[-.48*Math.cos(q),0,.48*Math.sin(q)]})}h.top(.035,'#b8353f',0,.71,-.03);nakis(h,8,.3,.34,(x,y,z,q)=>h.hal(.035,.01,'#26262c',x,y,z,{r:[-.48,q,0],k:9,a:4.4}))}}}}};
const KIYL=Object.keys(KIY).filter(k=>KIY[k].yer);

/* ================= GİYDİRME ================= */
const Kiy={
  /* umre bitene kadar ihram: tavafla başlar, sa'yle biter */
  ihram(){if(Q&&Q.id==='mek-say')return true;return U3.simdi==='mekke'&&!S.q['mek-say']&&!!(Q&&Q.id==='mek-tavaf'||S.q['mek-tavaf'])},
  su(){const k=S.giy;return this.gecici||(k&&KIY[k]&&(S.kiy||{})[k]?k:'kendi')},
  giydir(id){const y=U3.yav;if(!y||y.giy===id)return;y.giy=id;const n=kisiYap('yavuz',id),al=(a,b)=>{a.geometry.dispose();a.geometry=b.geometry};
    al(y.govM,n.govM);y.kol.forEach((m,i)=>al(m,n.kol[i]));y.bacak.forEach((m,i)=>al(m,n.bacak[i]));al(y.bas,n.bas);y.atkiYok=!n.atki;if(n.atki)al(y.atki,n.atki);if(U3.simdi!=='ay')y.atki.visible=!y.atkiYok;const g=golgeler.findIndex(m=>m.parent===n.kok);if(g>=0){golgeler[g].geometry.dispose();golgeler.splice(g,1)}},
  /* bulunulan yerde verilecek hediye */
  bekleyen(){const v=S.kiy||{};for(const id of KIYL){if(v[id])continue;const K=KIY[id],i=K.yer===U3.simdi?0:K.yer2===U3.simdi?1:-1;if(i<0||!(i?S.q[K.q2]:(CITYQ[K.yer]||[K.q]).some(q=>S.q[q])))continue;const k=U3.kisi[i?K.kim2:K.kim];if(k)return{id,k,kim:i?K.kim2:K.kim,s:i?K.s2:K.s}}return null},
  async ver({id,k,kim,s}){const K=KIY[id];U3.kon=k;U3.yav.a=Math.atan2(k.x-U3.yav.x,k.z-U3.yav.z);await say(kim,'Yavuz Selim, dur! Sana bir <b>hediyem</b> var. 🎁');for(const m of s)await say(kim,m);
    S.kiy={...S.kiy,[id]:1};const c=await choose(kim,'Şimdi giymek ister misin?',['Evet, giyeyim!','Sonra giyerim']);if(!c)S.giy=id;Save.write();hud();
    if(!c){Snd.fanfare();this.bak();await say('yavuz','Çok güzel oldu, <b>teşekkür ederim</b>!')}else await say(kim,'Olur, <b>dolabında</b> durur.');
    if(!S.kiyIlk){S.kiyIlk=1;Save.write();toast('Kıyafetlerin <b>menüdeki</b> dolapta. İstediğin zaman değiştir.',5200)}},
  bak(){const id=this.ihram()?'ihram':U3.simdi==='ay'?'kendi':this.su();this.giydir(id)},
  /* küçük resim: tam boy ya da yalnız yüz */
  res:{},
  resim(id,yuz){const ad=id+(yuz?'y':'');if(this.res[ad])return this.res[ad];const k=kisiYap('yavuz',id),s=new T3.Scene(),R=U3.r,N=yuz?440:300,cm=new T3.PerspectiveCamera(yuz?30:27,1,.1,20);s.background=new T3.Color('#f7dca6');s.add(new T3.HemisphereLight('#ffffff','#e0b083',2),k.kok);const l=new T3.DirectionalLight('#fff2d8',2.2);l.position.set(2,3,4);s.add(l);k.kok.rotation.y=.32;
    if(yuz){cm.position.set(0,1.26,2.35);cm.lookAt(0,1.13,0)}else{cm.position.set(0,1.25,3.85);cm.lookAt(0,.89,0)}k.kol[0].rotation.z=-.16;k.kol[1].rotation.z=.16;
    const w2=R.domElement.width,h=R.domElement.height,b=Math.min(N,h);R.setViewport(0,0,b,b);R.setScissor(0,0,b,b);R.setScissorTest(true);R.render(s,cm);const o=document.createElement('canvas');o.width=o.height=N;o.getContext('2d').drawImage(R.domElement,0,h-b,b,b,0,0,N,N);R.setScissorTest(false);R.setViewport(0,0,w2,h);
    k.kok.traverse(m=>{if(m.geometry)m.geometry.dispose()});golgeler.splice(0,golgeler.length,...golgeler.filter(m=>m.parent!==k.kok));if(R.getContext().isContextLost())return o;return this.res[ad]=o},
  dolap(){const v=S.kiy||{},su=S.giy&&v[S.giy]?S.giy:'kendi',L=['kendi',...KIYL],YAD={medine:'Medine',semerkant:'Semerkant',tokyo:'Tokyo',bagdat:'Bağdat',kudus:'Kudüs, Gazze',sam:'Şam',endulus:'Elhamra',kasgar:'Kaşgar',arakan:'Arakan',turkistan:'Türkistan',tanri:'Tanrı Dağları'},n=KIYL.filter(k=>v[k]).length;
    const p=UI.open({cls:'card dolap',free:1,html:`<div class="cd wide"><h2>Kıyafet dolabı <small>${n} / ${KIYL.length}</small></h2><div class="dl">${L.map(k=>k==='kendi'||v[k]?`<button class="kt f${k===su?' su':''}" data-v="${k}"><i></i><b>${KIY[k].ad}</b><em>${k===su?'Üstünde':YAD[k]||'İstanbul'}</em></button>`:`<div class="kt yok"><i>?</i><b>Hediye bekliyor</b><em>${YAD[k]}</em></div>`).join('')}</div><button class="btn f" data-v="x">${g('B')} Kapat</button></div>`,focus:`[data-v=${su}]`,
      onPress:q=>{if(q==='x')return p.close();S.giy=q==='kendi'?0:q;Save.write();this.bak();p.close();const a=UI.top();if(a&&/menu/.test(a.cls||''))a.close();U3.selamT=Game.t+1.6;toast(this.ihram()?'Umre bitince giyersin.':q==='kendi'?'Kendi kıyafetini giydin.':`<b>${KIY[q].ad}</b> giydin.`)},onB(){p.close()}});
    p.el.querySelectorAll('button.kt').forEach(e=>e.querySelector('i').appendChild(this.resim(e.dataset.v)))}};

/* ================= BAĞLANTI ================= */
{const st=document.createElement('style');st.textContent=`.dl{display:grid;grid-template-columns:repeat(6,236px);gap:16px;justify-content:center;margin:4px 0 20px}.kt{height:330px;border-radius:26px;border:6px solid transparent;background:#fff;color:var(--ink);padding:8px;display:block;text-align:center;font:inherit;overflow:hidden}.kt i{display:block;height:216px;border-radius:18px;overflow:hidden;background:#f7dca6;font-style:normal}.kt canvas{width:216px;height:216px;display:block;margin:0 auto}.kt b{display:block;font-size:27px;line-height:1.1;margin-top:8px}.kt em{display:block;font-style:normal;font-size:24px;color:#6a6048}.kt.su{border-color:var(--teal)}.kt.on{border-color:var(--saf);box-shadow:0 0 0 5px var(--teal)}.kt.yok{background:none;border:4px dashed #d9c394;color:#8b7f63}.kt.yok i{background:none;font-size:110px;line-height:216px;color:#d9c394}.dolap .cd{padding:28px 48px}.dolap .cd h2{font-size:46px;margin:0 0 12px}.menu.cok .ml{gap:10px}.menu.cok .btn{min-height:64px}`;document.head.appendChild(st);
 let bek=0,oncekiIh=0;const c=U3.canlandir;U3.canlandir=function(dt,t){
   if(Game.started&&Game.sc&&Game.sc.uc){const ih=Kiy.ihram();Kiy.bak();if(ih!==!!oncekiIh){if(U3.simdi!=='mekke')oncekiIh=ih;else if(!UI.top()&&!Game.busy){toast(ih?'Umre için <b>ihram</b> giydin: iki beyaz örtü.':'Umren bitti, <b>ihramdan</b> çıktın.',5200);oncekiIh=ih}}
     if(!Q&&!Game.busy&&!UI.top()&&!this.mod){const b=Kiy.bekleyen();bek=b&&Math.hypot(b.k.x-this.yav.x,b.k.z-this.yav.z)<3.6?bek+dt:0;if(bek>.5){bek=0;Game.run(()=>Kiy.ver(b))}}else bek=0}
   c.call(this,dt,t);if(this.yav.atkiYok)this.yav.atki.visible=false};
 /* bir yere gelince, dolapta oranın kıyafeti varsa onu giyer */
 const en=Game.enter;Game.enter=function(id,at){const k=KIYL.find(k=>(S.kiy||{})[k]&&(KIY[k].yer===id||KIY[k].yer2===id));if(k&&S.giy!==k){S.giy=k;Save.write()}return en.call(this,id,at)};
 /* hediye verecek kişiyle konuşunca önce hediye gelir */
 const us=Game.use;Game.use=function(e){const b=!Q&&!U3.mod&&this.sc&&this.sc.uc&&e.kk&&Kiy.bekleyen();if(b&&b.k===e.kk){Snd.ok();return this.run(()=>Kiy.ver(b))}return us.call(this,e)};
 /* ışıklı yol ve yazı hediyeyi de gösterir */
 const ayri=k=>U3.simdi==='turkistan'&&(k.x>40)!==(U3.yav.x>40);
 const h=U3.hedef;U3.hedef=function(){const b=!Q&&!this.mod&&Kiy.bekleyen();return b&&!ayri(b.k)?{x:b.k.x,z:b.k.z,k:b.k,un:1}:h.call(this)};
 const h0=hud;hud=function(){h0();if(Q||!Game.started||!Game.sc||!Game.sc.uc)return;const b=Kiy.bekleyen();if(b&&!ayri(b.k))$('#goal').innerHTML=`<b>Işıklı yolu izle</b><span>🎁 Hediye: ${CAST[b.kim].name}</span>`};
 const p0=portrait;portrait=function(who){if(who!=='yavuz'||!U3.hazir||!Game.sc||!Game.sc.uc)return p0(who);const c2=document.createElement('canvas');c2.width=c2.height=440;c2.className='por';const x=c2.getContext('2d');x.beginPath();x.arc(220,220,215,0,TAU);x.clip();x.drawImage(Kiy.resim(U3.yav.giy||Kiy.su(),1),0,0,440,440);return c2};
 const m=Menu.pause;Menu.pause=function(){m.call(this);const p=UI.top();if(!p||!Game.sc.uc)return;const e=$('[data-v=def]',p.el);if(!e)return;const b=document.createElement('button');b.className='btn f sec';b.dataset.v='kiy';b.textContent='Kıyafet dolabı';e.after(b);if(p.el.querySelectorAll('.btn').length>8)p.el.classList.add('cok');const f=p.onPress;p.onPress=function(v,q){return v==='kiy'?Kiy.dolap():f.call(this,v,q)}}}
