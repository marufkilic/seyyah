'use strict';
/* Yolculuğu birbirine bağlayan üç küçük şey: anneye mektup, dostlardan selam, sonda büyük sofra.
   S.mek[yer]={c:seçilen cümle 0-2, n:kaçıncı mektup}, S.sel[yer]=selam geldi, S.sofra=sofra kuruldu.
   MEKYER'in sırası kayıt koduna girer: DEĞİŞMEZ, yeni yer sona eklenir. */
CAST.anne={name:'Annem',skin:'#eebb92',hair:'#d9829a',hs:'scarf',top:'#4f7fa8',pants:'#4f7fa8',skirt:1};CAST.anneU={...CAST.anne,uz:1}; // üzgün yüz

/* ad, yerler, [sevindim, üzüldüm, öğrendim], bugün evde yapılacak küçük iyilik */
const MEKTUP={
 mekke:['Mekke',['mekke','mina','mualla','arafat','hira'],['Kâbe’yi gördüm! Kalbim <b>küt küt</b> attı.','Yanımda olmadığın için <b>üzüldüm</b>. Sana da dua ettim.','<b>Paylaşmayı</b> öğrendim. Herkese zemzem ikram ettik.'],'Sofrada ilk suyu başkasına ver.'],
 medine:['Medine',['medine','uhud','kuba','kibleteyn'],['Cennet bahçesinde dua ettim. İçim <b>huzur</b> doldu.','Uhud’da söz tutulmamış. Çok <b>üzüldüm</b>.','“Emin” <b>güvenilir</b> demekmiş. Ben de öyle olacağım.'],'Verdiğin bir sözü tut.'],
 semerkant:['Semerkant',['semerkant'],['Kendi kâğıdımı yaptım. Bu mektup <b>o kâğıttan</b>!','Yıldızlar çok güzeldi. Keşke <b>sen de</b> görseydin.','Uluğ Bey <b>binden fazla</b> yıldızın yerini yazmış.'],'Bu akşam gökyüzüne birlikte bakın.'],
 tokyo:['Tokyo',['tokyo'],['Yeni dostlarımla <b>eğilerek</b> selamlaştık!','Akşam olunca seni çok <b>özledim</b>.','<b>Nazik söz</b> her dilde güzelmiş.'],'Üç kişiye “teşekkür ederim” de.'],
 bagdat:['Bağdat',['bagdat'],['Kufaya bindim. <b>Döne döne</b> gittik!','Rüzgâr kitapları savurunca <b>üzüldüm</b>. Ama hepsini topladık.','Bağdat’ta <b>Bilgelik Evi</b> varmış. İçi kitap doluymuş.'],'Evde birine kitap oku.'],
 kudus:['Kudüs',['kudus','elhalil'],['Ümmü Halil’le <b>zeytin</b> diktik. Çok sevindi.','Ümmü Halil’in <b>evini yıkmışlar</b>. Onunla birlikte ağladım.','El Halil’de <b>kimse aç kalmasın</b> diye her gün yemek dağıtılıyor.'],'Bir çiçeği sula.'],
 gazze:['Gazze',['gazze'],['Yunus’la uçurtmayı <b>onardık</b>. Bir an gülümsedi.','<b>Adem</b> artık yok, anne. Çok ağladım.','Arkadaşın ağlarken <b>yanında durmak</b> gerekirmiş.'],'Üzgün birinin yanına otur.'],
 sam:['Şam',['sam'],['Kerem <b>evine dönmüş</b>! Birlikte sevindik.','Kerem <b>çadırda</b> doğmuş. Savaş ne kötü anne.','Eskiden Şam’da hastalara <b>parasız</b> bakılırmış.'],'Hasta birini ara, hâlini sor.'],
 endulus:['Endülüs',['endulus','elhamra'],['Elhamra’da su <b>şarkı söylüyor</b> gibi!','Bu güzel yerleri seninle gezemedim. <b>Özledim</b>.','İbn Firnas <b>kanat takıp</b> uçmayı denemiş.'],'Suyu boşa akıtma.'],
 kasgar:['Kaşgar',['kasgar'],['Aygül’ün sokağında <b>fenerleri</b> yaktık!','Aygül babasından <b>haber alamıyor</b>. Seni düşündüm, ağladım.','Uygurca bizim dilimizin <b>kardeşiymiş</b>.'],'Sevdiğin birine sarıl.'],
 arakan:['Arakan',['arakan'],['Yardım dağıttık. Herkesin yüzü <b>güldü</b>!','Rahim köyüne <b>dönemiyor</b>. Çok üzüldüm.','Yardım etmeden önce <b>sormak</b> gerekirmiş.'],'“Yardım edeyim mi?” diye sor.'],
 turkistan:['Türkistan',['turkistan'],['Dana’yla <b>otağ</b> kurduk! İçi sıcacık oldu.','Akşam herkes evine gitti. Ben de <b>evimizi</b> özledim.','Misafir hep <b>baş köşeye</b> oturur.'],'Misafirine su ikram et.'],
 ay:['Ay',['baykonur'],['Ay’da <b>kocaman</b> zıpladım!','Ay çok sessizdi. <b>Sesini</b> özledim.','Ay’ın yarısı <b>hep aydınlıkmış</b>.'],'Ay bu gece nasıl? Pencereden bak.'],
 tanri:['Tanrı Dağları',['tanri'],['Altın’la yaylada <b>rüzgâr gibi</b> koştuk!','Kuzular kaybolunca Cıldız çok <b>üzüldü</b>.','Dost <b>zor günde</b> belli olurmuş.'],'Bir arkadaşının hâlini sor.']
};
const MEKYER='mekke,medine,semerkant,tokyo,bagdat,kudus,gazze,sam,endulus,kasgar,arakan,turkistan,ay,tanri'.split(',');
const SELAM={mekke:['meryem','Bugün yine zemzem dağıttım. Herkese <b>seni</b> anlattım.'],semerkant:['timur','Yaptığın kâğıda bir çocuk <b>gemi</b> çizdi. Belki seni çizmiştir!'],tokyo:['yuki','Artık Türkçe <b>“selam”</b> demeyi biliyorum. Selam!'],bagdat:['bag_meryem','Kurtardığın kitapları bugün <b>on çocuk</b> okudu.'],
 kudus:['halil2','Zeytin fidanımız iki <b>yeni yaprak</b> verdi yavrum!'],gazze:['yunus','Adem’in <b>uçurtması</b> hâlâ bende. Rüzgâr çıkınca seni anıyorum.'],sam:['s_kerem','Evimizin <b>çatısı</b> bitti! Artık içeri yağmur girmiyor.'],endulus:['e_meryem','Portakal ağaçları <b>çiçek açtı</b>. Mektubuma bir yaprak koydum.'],
 kasgar:['k_ayg','Bugün okulda herkese üç <b>Uygurca</b> kelime öğrettim!'],arakan:['a_rahim','Yeni komşumuza senin gibi sordum: <b>“Neye ihtiyacın var?”</b>'],turkistan:['tu_dana','Kardeşim doğdu! Kurduğumuz <b>otağda</b> mışıl mışıl uyuyor.'],tanri:['tan_cildiz','<b>Altın</b> her sabah yola bakıyor. Sanırım seni arıyor.']};

const mekN=()=>Object.keys(S.mek||{}).length,mekBiten=y=>MEKTUP[y][1].every(yerBitti);
const mekYeri=y=>MEKYER.find(k=>MEKTUP[k][1].includes(y)||k==='ay'&&y==='ay');
const gorevBitti=()=>Object.keys(QUESTS).every(k=>k.startsWith('lon-')||S.q[k]);
const sofraVar=()=>!S.sofra&&gorevBitti();

const Mektup={
  /* zarf kâğıdı: mektup da selam da aynı görünür */
  kart(ic,dug,o={}){return new Promise(res=>{const p=UI.open({cls:'card',html:`<div class="cd mk">${ic}<div class="row jc">${dug.map(([v,t],i)=>`<button class="btn f ${i?'sec':''}" data-v="${v}">${t}</button>`).join('')}</div></div>`,onPress(v){p.close();res(v)},onB(){if(o.geri){p.close();res('x')}}});if(o.who)$('.pw',p.el).appendChild(portrait(o.who))})},
  metin(y){const M=MEKTUP[y];return `<small>${M[0]}’dan mektup</small>`.replace(/’dan/,EK(M[0]))+`<h3>Canım annem,</h3><p>${M[2][(S.mek[y]||{c:0}).c]}</p><h4>Seni çok seven ${AD()}</h4>`},
  async yaz(y){if(S.mek&&S.mek[y])return;const M=MEKTUP[y],c=await choose('pusula',`${M[0]} bitti! <b>Annene</b> ne yazalım?`,M[2].map((s,i)=>['😊 ','😢 ','💡 '][i]+s));
    S.mek=S.mek||{};S.mek[y]={c,n:mekN()+1};Save.write();Snd.pick();await this.kart(this.metin(y)+`<div class="bugun">🌱 Bugün sen de: <b>${M[3]}</b></div>`,[['go',`${g('A')} Gönder`]]);Snd.lamp();
    if(sofraVar())await talk('pusula','Bütün yolları gezdin '+AD()+'! <b>Annen</b> seni <b>İstanbul’da</b> bekliyor.')},
  async ugurla(){S.ugur=1;Save.write();await talk('anne','Yolun açık olsun yavrum!','Gittiğin yerlerden bana <b>mektup</b> yaz, olur mu? Hepsini saklarım.')},
  selamYeri(){const n=mekN();return n>(S.selN||0)&&MEKYER.find(y=>SELAM[y]&&S.mek[y]&&!(S.sel&&S.sel[y])&&n-S.mek[y].n>1&&y!==mekYeri(U3.simdi))},
  async selam(y){const [who,m]=SELAM[y];S.sel=S.sel||{};S.sel[y]=1;S.selN=mekN();Save.write();Snd.lamp();await this.kart(`<div class="pw"></div><small>📬 ${MEKTUP[y][0]}${EK(MEKTUP[y][0])} selam var!</small><h3>${CAST[who].name}</h3><p>${m}</p>`,[['go',`${g('A')} Ne güzel!`]],{who})},
  /* defterden okuma */
  async oku(){const L=MEKYER.filter(y=>S.mek&&S.mek[y]).sort((a,b)=>S.mek[a].n-S.mek[b].n);let i=L.length-1;while(L.length){const v=await this.kart(`<div class="say">${i+1} / ${L.length}</div>`+this.metin(L[i]),[...(L.length>1?[['s','Sonraki →'],['o','← Önceki']]:[]),['x',`${g('B')} Kapat`]],{geri:1});if(v==='x')return;i=(i+(v==='s'?1:L.length-1))%L.length}},
  /* şehir girişinde bir kez: yazılmamış mektup, uğurlama ya da selam */
  t:0,sc:null,tik(dt){const s=Game.sc;if(!s||!s.uc||!s.city||!Game.started||this.sc===s)return;if(Q||Game.busy||UI.top()||U3.mod||U3.ziplaT>=0){this.t=0;return}this.t+=dt;if(this.t<2.5)return;this.t=0;this.sc=s;
    const y=mekYeri(U3.simdi),f=y&&!(S.mek&&S.mek[y])&&mekBiten(y)?()=>this.yaz(y):U3.simdi==='istanbul'&&!S.ugur&&!S.sofra&&yerBitti('istanbul')&&!gorevBitti()?()=>this.ugurla():null,z=!f&&this.selamYeri();if(f)Game.run(f);else if(z)Game.run(()=>this.selam(z))}
};
/* ayrılma eki: Mekke’den, Şam’dan, Ay’dan, Tokyo’dan, Tanrı Dağları’ndan */
const EK=ad=>ad==='Tanrı Dağları'?'’ndan':(/[fstkçşhp]$/i.test(ad)?'’t':'’d')+(/[eiöü][^aeıioöuü]*$/i.test(ad)?'en':'an');

/* görev bitince ödülün hemen ardından, dinlenme önerisinden önce */
{const f=finish,m=Day.maybe,k=Day.tick;let son=null;
 finish=async function(id,...a){son=id;try{return await f.call(this,id,...a)}finally{son=null}};
 Day.maybe=async function(){const id=son;son=null;if(id&&U3.hazir&&Game.sc&&Game.sc.uc){const i=isYeri(id),y=mekYeri(i);if(y&&mekBiten(y))await Mektup.yaz(y);else if(i==='istanbul'&&!S.ugur&&!S.sofra&&yerBitti('istanbul'))await Mektup.ugurla()}return m.call(this)};
 Day.tick=function(dt){k.call(this,dt);if(U3.hazir)Mektup.tik(dt)}}

/* defterde "Mektuplarım" */
{const b=Menu.book;Menu.book=function(...a){b.apply(this,a);const p=UI.top();if(!mekN()||!p||!p.el.classList.contains('book')||$('[data-v=mek]',p.el))return;const r=$('.row.jc',p.el)||$('.row',p.el);if(!r)return;const e=document.createElement('button');e.className='btn f sec';e.dataset.v='mek';e.textContent='✉️ Mektuplarım';r.appendChild(e);const f=p.onPress;p.onPress=function(v,x){return v==='mek'?Mektup.oku():f.call(this,v,x)}}}

/* ================= BÜYÜK SOFRA ================= */
const SOFX=-10,SOFZ=-15.4,BOSYER=[['Rahim',-3.3],['Yunus',-1.15],['Adem',1.15],['Aygül’ün babası',3.4]];
/* kim, x: masanın kuzeyinde, yüzü denize dönük; son ikisi masanın başlarında */
const SOFKIM=['hasan','tan_cildiz','s_kerem','yuki','k_ayg','yavuz','anne','tu_dana','e_meryem','timur','nine'].map((k,i)=>[k,(i-5)*.98,-1.12,0]).concat([['bag_meryem',-6,0,Math.PI/2],['emily',6,0,-Math.PI/2]]);
const sofraKur=()=>{const G=new T3.Group(),y=new Yigin(),x0=SOFX,z0=SOFZ,R=seeded(44),MIN=['#c4433a','#2f8f8a','#e0a33a','#5b7fc4'];
  y.kutu(15,.02,6,'#a8433c',x0,.005,z0);y.kutu(14.6,.02,5.6,'#d9a24a',x0,.012,z0);y.kutu(14.2,.02,5.2,'#8f3340',x0,.02,z0); // halı
  y.kutu(11.2,.1,1.35,P.woodL,x0,.4,z0);y.kutu(11.3,.03,.62,'#fff6e2',x0,.5,z0);for(const a of [-5.2,-1.8,1.8,5.2])for(const b of [-.5,.5])y.kutu(.14,.4,.14,P.woodD,x0+a,0,z0+b);
  for(const [,a,b] of SOFKIM)y.sil(.42,.46,.16,MIN[(a*7+40|0)%4],x0+a,.02,z0+b,{k:16,g:.2});
  BOSYER.forEach(([ad,a],i)=>{y.sil(.44,.48,.16,MIN[i],x0+a,.02,z0+1.35,{k:16,g:.2});y.sil(.22,.16,.05,'#ffffff',x0+a,.5,z0+.45,{k:18});y.sil(.05,.06,.12,'#3a4d63',x0+a+.36,.5,z0+.45,{k:8});y.top(.07,'#ffd36a',x0+a+.36,.7,z0+.45,{k:8,k2:6});
    const l=yaziLevha(ad,i===3?1.62:.92,.32,'#fff6e2','#3a2414',104);l.position.set(x0+a,.3,z0+1.9);l.rotation.x=-.2;G.add(l)});
  // yemekler: tabaklar, pilav, simit, karpuz, hurma, ekmek
  for(const [,a,b] of SOFKIM.slice(0,11))y.sil(.2,.15,.05,'#ffffff',x0+a,.5,z0-.45,{k:16}),y.top(.1,['#f0c24a','#c4633a','#7fae4a'][(a*5+30|0)%3],x0+a,.55,z0-.45,{k:9,k2:6,s:[1.2,.5,1.2]});
  for(const a of [-4.4,0,4.4]){y.sil(.42,.3,.12,'#b8742a',x0+a,.52,z0,{k:20});y.top(.36,'#fff4d6',x0+a,.62,z0,{k:14,k2:8,s:[1,.55,1]});for(let i=0;i<9;i++)y.top(.035,i%2?'#c4433a':'#5f8f4a',x0+a+Math.cos(i*2.4)*.2,.8,z0+Math.sin(i*2.4)*.2,{k:5,k2:4})}
  for(const a of [-3.1,3.1])for(let i=0;i<5;i++)y.hal(.13,.05,'#b9702f',x0+a+(i%3-1)*.24,.56+(i>2?.09:0),z0+(i>2?.02:(i%2?.12:-.1)),{r:[Math.PI/2,0,0],k:14});
  for(const a of [-1.6,1.6]){for(const q of [-.24,.24]){y.top(.23,'#3f8f4a',x0+a+q,.71,z0,{k:14,k2:10,t0:Math.PI/2});y.sil(.215,.215,.02,'#e2473c',x0+a+q,.705,z0,{k:18});for(let i=0;i<7;i++)y.top(.018,'#2a1c17',x0+a+q+Math.cos(i*2.4)*.12,.728,z0+Math.sin(i*2.4)*.12,{k:5,k2:4})}for(let i=0;i<8;i++)y.top(.05,'#6a3a1e',x0+a*1.72+(R()-.5)*.3,.56,z0+(R()-.5)*.24,{k:6,k2:5,s:[1.5,.9,.9]})}
  // direkler ve sıra sıra lambalar
  for(const a of [-7,7])y.sil(.06,.08,3.6,P.woodD,x0+a,0,z0-2.3,{k:8});G.add(y.ag(3));
  const w=new Yigin();for(let i=0;i<=22;i++){const u=i/22,X=x0-7+14*u,Y=3.55-Math.sin(u*Math.PI)*.75;w.top(.1,i%3?'#ffe39a':'#ffb35c',X,Y-.14,z0-2.3,{k:9,k2:7});if(i<22)w.kutu(.64,.02,.02,'#5a4a3a',X+.32,Y-.05,z0-2.3,{r:[0,0,-Math.cos((u+.02)*Math.PI)*.17]})}G.add(w.ag(0,new T3.MeshBasicMaterial({vertexColors:true})));
  const u=ucurtma3('#d23b3b','#fff4e0',.4);u.rotation.y=-Math.PI/2;u.position.set(x0+1.15,.62,z0+1.36);u.rotation.x=0;G.add(u);return G};

const Sofra={
  poz(){const M=U3.mod;for(const [id,a,b,yon] of SOFKIM){const k=U3.kisi[id],s=k.kid?.82:1;k.x=SOFX+a;k.z=SOFZ+b;k.a=yon;k.kok.position.set(k.x,.2-.5*s,k.z);k.kok.rotation.y=yon;const f=a*1.7,el=M.el&&!['yuki','emily'].includes(id);k.bacak.forEach((q,i)=>{q.rotation.x=-1.5;q.rotation.z=i?.12:-.12});k.gov.position.y=Math.sin(Game.t*1.8+f)*.01;k.gov.rotation.x=0;
      k.kol.forEach((q,i)=>{const h=i?1:-1;if(M.salla){q.rotation.x=i?0:-.5;q.rotation.z=i?2.5+Math.sin(Game.t*8+f)*.3:-.16}else{q.rotation.x=el?-1.25:-.62+Math.sin(Game.t*1.1+f+i)*.06;q.rotation.z=el?-h*.2:h*.1}});k.bas.rotation.x=M.el?.22:M.bos?.1:0;k.bas.rotation.z=Math.sin(Game.t*.9+f)*.03;k.bas.rotation.y=M.el||M.salla?0:clamp(((M.bak??0)-a)*.14,-.6,.6)}
    /* anneyle sarılma: birbirlerine döner, yaklaşır, kollar kavuşur */
    M.sr=clamp((M.sr||0)+(M.sar?.02:-.03),0,1);if(M.sr>0){const u=M.sr*M.sr*(3-2*M.sr);for(const [id,yn] of [['yavuz',1],['anne',-1]]){const k=U3.kisi[id];k.kok.position.x+=yn*.24*u;k.kok.position.z+=(id==='yavuz'?.06:-.04)*u;k.kok.rotation.y=yn*1.25*u;k.kol.forEach((q,i)=>{q.rotation.x=lerp(q.rotation.x,-1.45,u);q.rotation.z=lerp(q.rotation.z,(i?-1:1)*.35,u)});k.bacak.forEach(q=>q.rotation.y=0);k.bas.rotation.y*=1-u;k.bas.rotation.z=lerp(k.bas.rotation.z,yn*(id==='yavuz'?.28:-.2),u);k.bas.rotation.x=lerp(k.bas.rotation.x,id==='yavuz'?-.05:.22,u)}}},
  async oyna(){const K=U3.kisi,y=U3.yav,eski={},yeni=[];await new Promise(r=>{Game.fade=1;setTimeout(r,60)});
    const G=sofraKur(),gun=U3.gunes,yr=U3.yarim,gm=U3.gok.material,isik=[gun.color.clone(),gun.intensity,yr.intensity,gm.color.clone(),U3.sc.fog.color.clone()],yv=[y.x,y.z,y.a];
    for(const id in K)if(id!=='yavuz'&&id!=='pusula'){const k=K[id];eski[id]=[k.x,k.z,k.a,k.d];if(!SOFKIM.some(q=>q[0]===id))k.kok.visible=false;k.d=0}
    const M={sofra:1,dondu:1,kare:'genis',kam(){const q=typeof this.kare==='number'?this.sar?[SOFX+.9,1.5,SOFZ+2.1,SOFX+.49,.78,SOFZ-1.1]:[SOFX+this.kare*.86,1.75,SOFZ+3.5,SOFX+this.kare,.15,SOFZ-1]:{genis:[SOFX,3.1,SOFZ+8.6,SOFX,.25,SOFZ-.4],bos:[SOFX+Math.sin(Game.t*.12)*1.2,2.5,SOFZ+6.1,SOFX,-.15,SOFZ+.6],son:[SOFX,2.3,SOFZ+7.9,SOFX,1.35,SOFZ-1]}[this.kare];return q},ipucu:' ',
      init(){for(const [id] of SOFKIM)if(!K[id]){U3.koy(id,SOFX,SOFZ,0);yeni.push(id)}U3.sc.add(G);gun.color.set('#ffb877');gun.intensity=2;yr.intensity=1.25;gm.color.set('#ffc3a0');U3.sc.fog.color.set('#f7b98f');U3.kp=null;$('#hud').style.opacity=0;$('#toast').classList.remove('show')},
      kapat(){U3.sc.remove(G);for(const id of yeni){const k=K[id];U3.sc.remove(k.kok);k.kok.traverse(o=>{if(o.geometry)o.geometry.dispose()});golgeler.splice(0,golgeler.length,...golgeler.filter(m=>{let q=m;while(q.parent)q=q.parent;return q!==k.kok}));delete K[id]}
        G.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material&&o.material!==MAT&&o.material!==MATC){if(o.material.map)o.material.map.dispose();o.material.dispose()}});
        for(const id in eski){const k=K[id];[k.x,k.z,k.a,k.d]=eski[id];k.kok.visible=true}for(const id in K){const k=K[id];if(id==='pusula')continue;k.gov.position.y=0;k.bas.rotation.set(0,0,0);k.gov.rotation.set(0,0,0);k.bacak.forEach(q=>q.rotation.set(0,0,0))}
        gun.color.copy(isik[0]);gun.intensity=isik[1];yr.intensity=isik[2];gm.color.copy(isik[3]);U3.sc.fog.color.copy(isik[4]);[y.x,y.z,y.a]=yv;U3.kp=null;$('#hud').style.opacity='';Ney.sus(2);Game.fade=.8},tik(){}};
    const bek=ms=>new Promise(r=>setTimeout(r,ms)),de=async(id,m,yaz=id)=>{M.kare=M.bak=SOFKIM.find(q=>q[0]===id)[1];await say(yaz,m)};
    U3.bolum(M);try{Snd.fanfare();await bek(2600);
      await de('anne','Bak yavrum, <b>dostların</b> geldi! Hepsi seni çok özlemiş.');await de('s_kerem','Şam’dan <b>dondurma</b> getirdim. Çabuk yiyelim, eriyor!');await de('yuki','Selam! Ben Türkçe <b>çalıştım</b>.');await de('tu_dana','Misafir hep <b>baş köşeye</b>! Sen ortaya otur.');
      M.kare='bos';M.bos=1;M.bak=0;Ney.cal(.13);await bek(1500);await say('anneU','<b>Yunus</b> ile <b>Rahim</b> gelemedi. Ama yerleri hazır.');await say('k_aygU','Şu yer <b>babamın</b>. Geldiği gün oraya oturacak.');await say('yavuz','Yunus, <b>Adem’in uçurtmasını</b> yollamış. Onun yeri de burası.');
      const c=await choose('anneU','Onlar için ne yapalım?',['🤲 Dua edelim','🕯️ Onları hiç unutmayalım']);M.kare='genis';M.el=1;await bek(900);await say('yavuz',(c?'Unutmayacağız! ':'')+'Allah’ım, gelemeyen kardeşlerimizi <b>koru</b>. Bizi aynı sofrada <b>buluştur</b>. Âmin.',{go:'Âmin'});M.el=M.bos=0;Ney.sus(3);
      const L=MEKYER.filter(q=>S.mek&&S.mek[q]),e=['gazze','kasgar','kudus','arakan'].find(q=>L.includes(q))||L[0];await de('anne',L.length?'Mektuplarını <b>her gece</b> okudum. En çok da şunu…':'Seni her gün <b>özledim</b>. Hoş geldin yavrum!');if(e)await Mektup.kart(Mektup.metin(e),[['go',`${g('A')} Annene sarıl`]]);M.kare=.49;M.sar=1;await bek(3600);M.sar=0;
      await de('anne',L.length?'Dünyayı gezdin, ama en güzeli <b>kalbin</b> büyüdü yavrum.':'Dünyayı gezdin. En güzeli, <b>kalbin</b> büyüdü.');
      M.kare='son';M.salla=1;Snd.fanfare();S.sofra=1;Save.write();await bek(2400);
      await Mektup.kart(`<small>Büyük sofra</small><h2>Yolculuk tamam!</h2><p>${Object.keys(S.q).length} görev bitirdin, <b>${L.length}</b> mektup yazdın, her yerde dost edindin.</p><p><b>İyilik burada bitmez.</b> Her gün bir tane yap!</p>`,[['go',`${g('A')} Devam`]])
    }finally{M.bit(true)}},
  async konus(){if(sofraVar()){await talk('anne','Hoş geldin yavrum! Seni ne çok <b>özledim</b>!','Sana bir <b>sürprizimiz</b> var. Hazır mısın?');return this.oyna()}
    const k=await choose('anne','Yavrum! Ne yapalım?',['Sofrayı yeniden kuralım','✉️ Mektuplarımı okuyalım'],{back:true});if(k===0)await this.oyna();else if(k===1)mekN()?await Mektup.oku():await say('anne','Henüz mektup yok yavrum.')}
};

/* İstanbul: bütün görevler bitince anne rıhtımda bekler */
{const Y=U3.yer.istanbul,AX=-13.6,AZ=-7.6,an=()=>gorevBitti()||!!S.sofra,ek={};
 const h=Y.hedef,s=Y.sira,yo=Y.yolda,o=Y.oynat,sc=SCN.istanbul;
 Y.sira=()=>sofraVar()?null:s();Y.yolda=function(id){return sofraVar()?'Annen rıhtımda seni bekliyor':yo.call(this,id)};
 Y.hedef=function(){const k=this.kisi.anne;return !Q&&sofraVar()&&k?{x:k.x,z:k.z,k,un:1}:h.call(this)};
 Y.oynat=function(dt,t){o.call(this,dt,t);if(this.mod&&this.mod.sofra)Sofra.poz()};
 if(sc)SCN.istanbul=()=>{const r=sc();if(an()){if(!U3.kisi.anne){U3.koy('anne',AX,AZ,.4);U3.engel.push({x:AX,z:AZ,r:.5});U3.izgara()}r.ents.push(U3.kisiEnt('anne',()=>Sofra.konus(),{label:'Annenle konuş'}))}return r}}
/* öbür yerlerde yol artık İstanbul'u gösterir */
for(const y in U3.yer){if(y==='istanbul'||y==='ay')continue;const Y=U3.yer[y],d=Object.getOwnPropertyDescriptor(Y,'yolda');if(!d)continue;const al=function(id){const v=d.get?d.get.call(Y):d.value;return typeof v==='function'?v.call(Y,id):v};Object.defineProperty(Y,'yolda',{configurable:true,enumerable:true,get(){return sofraVar()?'İstanbul’a dönmek için yola çık':d.get?al():d.value}})}

{const st=document.createElement('style');st.textContent=`.cd.mk{width:1120px;background:#fffaf0;position:relative;border:10px solid #f1dfb6}.mk small{font-size:32px}.mk h3{font-size:46px;text-align:left;margin:18px 0 6px}.mk p{font-size:46px;line-height:1.35;white-space:normal;margin:6px 0 14px}.mk h3~p:not(.o){text-align:left}.mk h4{font-size:38px;text-align:right;margin:0 0 18px;font-weight:600;font-style:italic;color:#6d4526}.mk .bugun{background:#e4f1dc;border-radius:22px;padding:14px 26px;font-size:36px;margin:0 0 24px}.mk .say{position:absolute;right:34px;top:26px;font-size:28px;color:#6a6048}.mk .pw .por{display:block;margin:0 auto 10px;width:230px;height:230px}.mk .row{display:flex;gap:20px;justify-content:center}`;document.head.appendChild(st)}
