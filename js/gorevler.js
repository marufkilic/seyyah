'use strict';
/* Görevler, ödül, günlük öneri */
let Q=null; // etkin görev {id,obj,data,hold}
const CITYQ={istanbul:['ist-bayrak','ist-harita','ist-kule','ist-simit','ist-ingilizce'],londra:['lon-bayrak','lon-harita','lon-kopru','lon-sira','lon-ingilizce']};
const QUESTS={
 'ist-bayrak':{t:'Limana bayrak',i:'🚩',learn:['f:tr'],fact:'Türkiye bayrağı kırmızı zemin üzerinde beyaz ay ve beş köşeli yıldızdır.'},
 'ist-harita':{t:'Haritada İstanbul',i:'🗺️',learn:['b:kita','b:ankara'],fact:"İstanbul'un bir yakası Avrupa'da, bir yakası Asya'dadır. Türkiye'nin başkenti ise Ankara'dır."},
 'ist-kule':{t:'Galata Kulesi',i:'🏰',learn:['b:galata'],fact:"Bugünkü Galata Kulesi'ni 1348'de Cenevizliler yaptı. Evliya Çelebi, Hezârfen Ahmed Çelebi'nin bu kuleden kanat takıp uçtuğunu anlatır."},
 'ist-simit':{t:'Sıcak simit',i:'🥯',learn:['b:simit'],fact:'Simit hamuru halka yapılır, pekmezli suya batırılır, susama bulanır ve fırında pişer.'},
 'ist-ingilizce':{t:"Emily'nin alışverişi",i:'🍎',learn:[],fact:'İngilizcede bir şey isterken sonuna “please” eklemek kibarlıktır: “lütfen” demektir.'},
 'lon-bayrak':{t:'Londra limanına bayrak',i:'🚩',learn:['f:gb'],fact:'Birleşik Krallık bayrağında üç haç üst üstedir: İngiltere, İskoçya ve İrlanda için.'},
 'lon-harita':{t:'Haritada Londra',i:'🗺️',learn:['b:ada','b:thames'],fact:"Londra, Birleşik Krallık'ın başkentidir. Büyük Britanya adasındadır ve içinden Thames Irmağı geçer."},
 'lon-kopru':{t:'Tower Bridge',i:'🌉',learn:['b:tower'],fact:"Tower Bridge 1894'te açıldı. Yüksek gemiler geçerken ortadaki yol ikiye ayrılıp yukarı kalkar."},
 'lon-sira':{t:'Sıraya gir',i:'🍟',learn:['w:please','b:fish'],fact:'Britanya’da sıraya girmek çok önemlidir. Sıraya İngilizcede “queue” (kyu) denir.'},
 'lon-ingilizce':{t:"Oliver'ın kayıp eşyası",i:'☂️',learn:[],fact:'“under” altında, “on” üstünde, “in” içinde, “next to” yanında demektir.'}
};
const mark=id=>Q&&Q.id===id?'?':S.q[id]?'↻':'!';
async function begin(id,who,obj,data={}){
  if(Q&&Q.id!==id){const c=await choose(who,`Şu an başka bir işin var: <b>${QUESTS[Q.id].t}</b>. Onu bırakıp bana yardım etmek ister misin?`,['Önce onu bitireyim','Evet, sana yardım edeyim']);if(c!==1)return false}
  Q={id,obj,data,hold:null,miss:0};hud();return true}
const objective=h=>{if(Q){Q.obj=h;hud()}};
const CITYN={istanbul:'İSTANBUL',londra:'LONDRA'};
/* q.h: satılmayan hatıra, q.iy: iyilik sonucu. İbadetin karşılığı altın değildir. */
async function finish(id,extra=[]){
  const first=!S.q[id],q=QUESTS[id],gold=q.h||q.iy?0:first?20:8;S.q[id]=(S.q[id]||0)+1;S.gold+=gold;[...q.learn,...extra].forEach(k=>Srs.add(k));Save.rollDay();S.day.n++;Q=null;Save.write();hud();if(gold)Snd.fanfare();else Snd.lamp();
  const gain=gold?`<span class="coin"></span>+${gold} altın`:q.h?(first?`🎁 ${q.h}`:`${q.h} gemideki rafta`):q.iy();
  await new Promise(res=>{const p=UI.open({cls:'reward',html:`<div class="rw"><div class="stamp">${q.i}<i>${CITYN[Object.keys(CITYQ).find(k=>CITYQ[k].includes(id))]}</i></div><h2>${first?'Görev tamam!':'Yine başardın!'}</h2><h3>${q.t}</h3><p>${q.fact}</p><div class="gain${gold?'':' hg'}">${gain}</div><button class="btn f">${g('A')} Devam</button></div>`,onPress(){p.close();res()},onB(){}})});
  await Day.maybe()}

/* ---------- Günlük süre: yalnızca öneri, kilit yok ---------- */
const Day={acc:0,
  tick(dt){Save.rollDay();S.day.sec+=dt;this.acc+=dt;if(this.acc>10){this.acc=0;Save.write()}if(S.day.sec>=S.day.nextSec&&!Game.busy&&!UI.top()&&Game.sc.ents)Game.run(()=>this.maybe())},
  async maybe(){const d=S.day;if(d.n<d.nextN&&d.sec<d.nextSec)return;d.nextN=d.n+3;d.nextSec=d.sec+1200;Save.write();
    const c=await choose('pusula','Bugün çok güzel gezdin, Yavuz Selim! Gözlerimizi dinlendirelim mi? Gemimiz seni burada bekler, her şey kayıtlı.',['Bugünlük bu kadar','Biraz daha gezeyim']);
    if(c===0)await Menu.goodbye()}};

/* ================= BAYRAK ================= */
const FINFO={tr:'Kırmızı zemin, beyaz ay ve beş köşeli beyaz yıldız.',az:'Mavi, kırmızı ve yeşil üç yatay şerit; ortada beyaz ay ve sekiz köşeli yıldız.',ma:'Kırmızı zeminin ortasında yeşil bir yıldız.',jp:'Beyaz zeminin ortasında kırmızı bir güneş.',
  gb:'Koyu mavi zeminde üst üste kırmızı ve beyaz haçlar.',no:'Kırmızı zeminde beyaz çerçeveli lacivert haç.',is:'Mavi zeminde beyaz çerçeveli kırmızı haç.',fr:'Dikey üç şerit: mavi, beyaz, kırmızı.'};
const Flags={city:null,
  async talk(city){const id=CITYQ[city][0],who=city==='istanbul'?'deniz':'grace',home=city==='istanbul'?'tr':'gb',set=city==='istanbul'?['tr','az','ma','jp']:['gb','no','is','fr'];
    if(Q&&Q.id===id)return say(who,`<b>${FLAG[Q.data.f].n}</b> bayrağını arıyoruz. ${Q.miss?FINFO[Q.data.f]:'Direklerin yanına git ve bayraklara bak.'}`);
    const first=!S.q[id],f=first?home:pick(set.filter(k=>k!==Q?.data?.f));
    if(first)await talk(who,city==='istanbul'?'Hoş geldin Yavuz Selim! Ben limanda çalışıyorum. Bugün limanda dört ülkenin bayrağı var.':'Merhaba! Benim adım Grace. Londra limanına hoş geldin. Burada dört ülkenin bayrağı var.',`Bana <b>${FLAG[f].n}</b> bayrağını bulur musun? Direğin yanına gidip bayrağı seç.`);
    else await say(who,`Yeni bir gemi geliyor! Bu kez <b>${FLAG[f].n}</b> bayrağını bulur musun?`);
    await begin(id,who,`<b>${FLAG[f].n}</b> bayrağını bul`,{f})},
  async look(f){const id=['ist-bayrak','lon-bayrak'].find(k=>Q&&Q.id===k);
    if(!id)return this.show(f,'Bayrağı tanı');
    const who=id==='ist-bayrak'?'deniz':'grace',T=Q.data.f;
    if(f===T){Snd.good();await this.show(f,'Doğru bayrak!');return finish(id,['f:'+f])}
    Q.miss++;Snd.hint();await this.show(f,'Bu başka bir bayrak');await say(who,`Aradığımız <b>${FLAG[T].n}</b> bayrağı: ${FINFO[T]} Acele yok, bakmaya devam et.`)},
  show(f,h){return new Promise(res=>{const p=UI.open({cls:'card',html:`<div class="cd"><small>${h}</small><div class="pc"></div><h2>${FLAG[f].n}</h2><p>${FINFO[f]}</p><button class="btn f">${g('A')} Tamam</button></div>`,onPress(){p.close();res()},onB(){p.close();res()}});$('.pc',p.el).appendChild(flagPic(f,300))})}};

/* ================= HARİTADA BUL ================= */
const TARGET={istanbul:{n:'İstanbul',i:"İstanbul'u",p:[28.98,41.01],hi:'TR',h:'Karadeniz ile Marmara Denizi arasındaki boğazın iki yakasında.'},londra:{n:'Londra',i:"Londra'yı",p:[-.13,51.51],hi:'GB',h:'Büyük Britanya adasının güneydoğusunda.'},
  ankara:{n:'Ankara',i:"Ankara'yı",p:[32.86,39.93],hi:'TR',h:"Türkiye'nin başkenti. Anadolu'nun ortasına yakın."},kahire:{n:'Kahire',i:"Kahire'yi",p:[31.24,30.04],hi:'EG',h:"Mısır'ın başkenti. Akdeniz'in güneyinde, Nil Irmağı boyunda."},
  roma:{n:'Roma',i:"Roma'yı",p:[12.5,41.9],h:"İtalya'nın başkenti. Çizmeye benzeyen yarımadanın batı kıyısına yakın."},atina:{n:'Atina',i:"Atina'yı",p:[23.73,37.98],h:"Yunanistan'ın başkenti. Ege Denizi'nin batı kıyısında."},
  paris:{n:'Paris',i:"Paris'i",p:[2.35,48.86],h:"Fransa'nın başkenti. Manş Denizi'nin güneyinde."},madrid:{n:'Madrid',i:"Madrid'i",p:[-3.7,40.42],h:"İspanya'nın başkenti. Büyük yarımadanın tam ortasında."}};
const SEAS=[['KARADENİZ',34,43.3],['AKDENİZ',18.4,34.3],['ATLAS OKYANUSU',-17,44.5],['KUZEY DENİZİ',3.4,56.4],['EGE',25.1,38.7,22],['KIZILDENİZ',36.6,24.2,22]];
const MapQ={
  async talk(city){const id=CITYQ[city][1],who=city==='istanbul'?'zeynep':'amelia';
    if(!Q||Q.id!==id){const first=!S.q[id];let T=city;
      if(first)await talk(who,city==='istanbul'?'Merhaba Yavuz Selim! Ben haritalar çiziyorum. Haritada yukarısı kuzey, aşağısı güney, sağ doğu, sol batıdır.':'Merhaba! Benim adım Amelia. Eski haritaları çok severim. Unutma: haritada yukarısı kuzeydir.',`Haydi pusulayı tut ve <b>${TARGET[city].i}</b> haritada bul!`);
      else{const L=Object.keys(TARGET).filter(k=>k!==city&&k!==this.last);T=pick(L);await say(who,`Bu kez <b>${TARGET[T].i}</b> arıyoruz. Hazır mısın?`)}
      if(!await begin(id,who,`<b>${TARGET[T].i}</b> haritada bul`,{T}))return}
    this.last=Q.data.T;const ok=await this.pin(Q.data.T);if(ok)await finish(id);else await say(who,'Olur, hazır olunca yine gel. Harita burada.')},
  pin(k){const T=TARGET[k];return new Promise(res=>{const pr=Geo.mk(-27,62,31.7,.71);let x=960,y=640,miss=0,won=0,tm=0;const tx=pr.x(T.p[0]),ty=pr.y(T.p[1]);if(Math.hypot(x-tx,y-ty)<260)x=600;
    const p=UI.open({cls:'full map',html:`<canvas width="1920" height="1080"></canvas><div class="mh"><b>${T.i} bul</b><span>${T.h}</span></div><div class="mb"><span>${g('MOVE')} Pusulayı gezdir</span><span>${g('A')} İşaretle</span><span>${g('B')} Vazgeç</span></div>`,
      tick(dt){tm+=dt;if(!won){if(Input.dev==='mouse'){x=Input.mouse.x;y=Input.mouse.y}else{x=clamp(x+Input.x*640*dt,40,1880);y=clamp(y+Input.y*640*dt,40,1040)}}
        const c=$('canvas',p.el).getContext('2d');c.drawImage(bg,0,0);
        if(miss>1||won){const a=.5+Math.sin(tm*4)*.3;el(c,tx,ty,64+Math.sin(tm*4)*8,64+Math.sin(tm*4)*8);c.strokeStyle=`rgba(196,83,58,${a})`;c.lineWidth=8;c.stroke()}
        if(won){po(c,[tx-20,ty-50,tx+20,ty-50,tx,ty],P.brick);el(c,tx,ty-56,30,30,P.brick);el(c,tx,ty-56,12,12,'#fff');c.font='bold 46px '+FONT;c.textAlign='center';c.lineWidth=10;c.strokeStyle='#fff';c.lineJoin='round';c.strokeText(T.n,tx,ty+54);c.fillStyle=P.ink;c.fillText(T.n,tx,ty+54);won+=dt;if(won>2.4){p.close();res(true)}return}
        c.save();c.translate(x,y);el(c,0,0,46,46,'rgba(255,255,255,.35)');c.strokeStyle=P.ink;c.lineWidth=7;c.stroke();ln(c,[-62,0,-18,0],P.ink,6);ln(c,[62,0,18,0],P.ink,6);ln(c,[0,-62,0,-18],P.ink,6);ln(c,[0,62,0,18],P.ink,6);el(c,0,0,7,7,P.brick);c.restore()},
      onAct(a){if(a==='A'){if(!won)chk();return true}},onB(){if(!won){p.close();res(false)}}});
    const chk=()=>{const dx=tx-x,dy=ty-y;if(Math.hypot(dx,dy)<74){won=.01;Snd.good();$('.mh',p.el).innerHTML=`<b>Buldun!</b><span>İşte ${T.n}.</span>`;return}
      miss++;Q&&Q.miss++;Snd.hint();const d=[];if(Math.abs(dy)>40&&Math.abs(dy)>Math.abs(dx)*.35)d.push(dy<0?'<b>kuzeyde ↑</b>':'<b>güneyde ↓</b>');if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)*.35)d.push(dx>0?'<b>doğuda →</b>':'<b>batıda ←</b>');
      $('.mh',p.el).innerHTML=`<b>${T.n} daha ${Math.hypot(dx,dy)<200?'yakında: biraz ':''}${d.join(' ve ')}</b><span>${T.h}</span>`};
    const bg=document.createElement('canvas');bg.width=1920;bg.height=1080;const b=bg.getContext('2d');Geo.draw(b,pr,0,0,1920,1080,{hi:T.hi?[T.hi]:[]});labels(b,pr);rose(b,1740,850,86);
    $('canvas',p.el).addEventListener('click',e=>{if(!won){const q=Stage.pt(e);x=q.x;y=q.y;chk()}})})}};
function labels(c,pr){c.textAlign='center';c.textBaseline='middle';for(const q of SEAS){c.font=`italic bold ${q[3]||30}px Georgia,serif`;c.fillStyle='rgba(18,80,92,.72)';c.fillText(q[0],pr.x(q[1]),pr.y(q[2]))}}
function rose(c,x,y,r){c.save();c.translate(x,y);el(c,0,0,r*1.28,r*1.28,'rgba(251,241,220,.9)');for(let i=0;i<4;i++){c.save();c.rotate(i*TAU/4);po(c,[0,-r*.86,r*.2,0,0,0],i?'#12616e':P.brick);po(c,[0,-r*.86,-r*.2,0,0,0],i?'#5b98a0':'#e08a74');c.restore()}c.font='bold 30px '+FONT;c.fillStyle=P.ink;c.textAlign='center';c.textBaseline='middle';c.fillText('K',0,-r*1.06);c.fillText('G',0,r*1.08);c.fillText('D',r*1.07,2);c.fillText('B',-r*1.07,2);c.restore()}

/* ================= YAPIYI KUR ================= */
const Puzzle={
  async talk(city){const ist=city==='istanbul',id=CITYQ[city][2],who=ist?'selin':'arthur',N=ist?"Galata Kulesi'nin":"Tower Bridge'in",obj=n=>`Meydandaki sandıkları topla: <b>${n} / 5</b>`;
    if(!Q||Q.id!==id){
      if(!S.q[id])await talk(who,ist?'Merhaba! Ben maket yapıyorum. Arkadaki yüksek kuleyi görüyor musun? O, Galata Kulesi.':'Merhaba delikanlı! Benim adım Arthur, maket yaparım. Nehrin üstündeki iki kuleli köprü Tower Bridge.',`${N} maketini yapacaktım ama rüzgâr sandıkları dağıttı. Beş sandığı bulup bana getirir misin?`);
      else await say(who,'Maketi bir kez daha kuralım mı? Sandıklar yine meydanda.');
      await begin(id,who,obj(0),{got:[]});return}
    if(Q.data.got.length<5)return say(who,`${5-Q.data.got.length} sandık daha var. Parlayan sandıkları ara; meydanın başında ve sonunda da olabilir.`);
    await say(who,'Harika, hepsi burada! Şimdi parçaları yerlerine koyalım.');
    if(await this.build(ist?GALATA:TOWERB,ist?1.24:1.14,ist))await finish(id);else await say(who,'Parçalar masada duruyor. İstediğin zaman devam ederiz.')},
  async take(city,i){if(!Q||!Q.data.got)return;Q.data.got.push(i);Snd.pick();const n=Q.data.got.length;objective(n<5?`Meydandaki sandıkları topla: <b>${n} / 5</b>`:`Sandıklar tamam! <b>${city==='istanbul'?"Selin'e":"Arthur'a"}</b> götür`)},
  build(M,s,ist){return new Promise(res=>{const done={},slotUsed={},ox=ist?1240:1200,oy=ist?940:760;let held=null,hx=0,hy=0,tm=0,end=0,miss=0;const tray=shuffle(M.parts);
    const p=UI.open({cls:'full puz',html:`<canvas width="1920" height="1080"></canvas><div class="tray">${tray.map(q=>`<button class="f pcb" data-v="${q.id}"><span></span><em>${q.n}</em></button>`).join('')}</div><div class="mh"><b>${ist?'Galata Kulesi':'Tower Bridge'}</b><span class="hint">Soldan bir parça seç, sonra yerine götür.</span></div><div class="mb"></div>`,
      onPress(v){if(done[v]||end)return;if(held)$(`[data-v=${held.id}]`,p.el).classList.remove('taken');held=M.parts.find(q=>q.id===v);const b=$(`[data-v=${v}]`,p.el);b.classList.add('taken');hx=600;hy=560;if(Input.dev==='mouse'){hx=Input.mouse.x;hy=Input.mouse.y}bar();hint(`<b>${held.n}</b> nereye gelmeli? Çizgili yere bırak.`)},
      onAct(a){if(!held)return;if(a==='A'){drop();return true}if(a==='B'){Snd.back();$(`[data-v=${held.id}]`,p.el).classList.remove('taken');held=null;bar();return true}if(['up','down','left','right'].includes(a))return true},
      onB(){if(!end){p.close();res(false)}},
      tick(dt){tm+=dt;const c=$('canvas',p.el).getContext('2d');c.fillStyle=gr(c,0,1080,'#e9dfc4','#d8c8a2');c.fillRect(0,0,1920,1080);c.strokeStyle='rgba(18,97,110,.10)';c.lineWidth=2;for(let x=0;x<1920;x+=60)ln(c,[x,0,x,1080],'rgba(18,97,110,.10)',2);for(let y=0;y<1080;y+=60)ln(c,[0,y,1920,y],'rgba(18,97,110,.10)',2);
        c.save();c.translate(ox,oy);c.scale(s,s);
        // çizgili yerler
        const slots=[];M.parts.forEach(q=>{const i=q.id==='kuleR'?1:0;slots.push({q,i,k:q.k+i})});
        for(const o of slots){if(slotUsed[o.k])continue;const S0=o.q.s[o.i]||o.q.s[0],b=o.q.b,glow=held&&held.k===o.q.k&&miss>0;c.setLineDash([12,9]);c.strokeStyle=glow?`rgba(196,83,58,${.6+Math.sin(tm*5)*.35})`:'rgba(18,70,84,.55)';c.lineWidth=glow?7:4;c.fillStyle='rgba(18,97,110,.07)';c.beginPath();c.roundRect(S0[0]-b[0]/2,S0[1]-b[1]/2,b[0],b[1],10);c.fill();c.stroke()}c.setLineDash([]);
        const ord=ist?M.parts:[M.parts[4],M.parts[2],M.parts[3],M.parts[0],M.parts[1]];for(const q of ord)if(done[q.id]){const d=done[q.id];c.save();c.translate(d[0],d[1]);M.draw(c,q.id);c.restore()}
        c.restore();
        if(held){if(Input.dev==='mouse'){hx=Input.mouse.x;hy=Input.mouse.y}else{hx=clamp(hx+Input.x*760*dt,60,1860);hy=clamp(hy+Input.y*760*dt,60,1040)}const h=held.s[held.id==='kuleR'?1:0];c.save();c.globalAlpha=.93;c.shadowColor='rgba(20,35,45,.4)';c.shadowBlur=24;c.shadowOffsetY=14;c.translate(hx,hy);c.scale(s,s);c.translate(-h[0],-h[1]);M.draw(c,held.id);c.restore()}
        if(end){end+=dt;const R=seeded(8);for(let i=0;i<40;i++){const a=(R()+end*.4)%1;star(c,ox+(R()-.5)*1100,1000-a*950,12+R()*12,5,.45,tm+i,`rgba(242,169,59,${1-a})`)}if(end>2.6){p.close();res(true)}}}
      });
    const bar=()=>$('.mb',p.el).innerHTML=held?`<span>${g('MOVE')} Taşı</span><span>${g('A')} Bırak</span><span>${g('B')} Geri koy</span>`:`<span>${g('MOVE')} Seç</span><span>${g('A')} Al</span><span>${g('B')} Sonra</span>`;const hint=h=>$('.hint',p.el).innerHTML=h;bar();
    const drop=()=>{const i0=held.id==='kuleR'?1:0;let ok=null;held.s.forEach((q,i)=>{if(held.s.length===1&&i)return;const sx=ox+q[0]*s,sy=oy+q[1]*s;if(!slotUsed[held.k+i]&&Math.hypot(sx-hx,sy-hy)<105)ok=i});
      if(ok===null){miss++;Snd.hint();const T=held.s.map((q,i)=>[ox+q[0]*s,oy+q[1]*s,i]).filter(q=>!slotUsed[held.k+q[2]]).sort((a,b)=>Math.hypot(a[0]-hx,a[1]-hy)-Math.hypot(b[0]-hx,b[1]-hy))[0];const d=[];if(Math.abs(T[1]-hy)>60)d.push(T[1]<hy?'yukarıda ↑':'aşağıda ↓');if(Math.abs(T[0]-hx)>60)d.push(T[0]<hx?'solda ←':'sağda →');hint(`Bu parçanın yeri biraz daha <b>${d.join(' ve ')||'yakında'}</b>.`);return}
      const base=held.s[i0],q=held.s[ok];done[held.id]=[q[0]-base[0],q[1]-base[1]];slotUsed[held.k+ok]=1;miss=0;Snd.good();const b=$(`[data-v=${held.id}]`,p.el);b.classList.add('off');b.classList.remove('f');hint(`<b>${held.n}</b> yerine oturdu!`);held=null;bar();if(Object.keys(done).length===5){end=.01;hint('Tamamlandı! Ne güzel oldu.');Snd.fanfare();$('.tray',p.el).style.opacity=0}else UI.focus($('.pcb.f',p.el))};
    p.el.addEventListener('click',e=>{if(held&&!e.target.closest('.pcb')){const q=Stage.pt(e);hx=q.x;hy=q.y;drop()}});
    M.parts.forEach(q=>{const b=q.b,k=Math.min(150/b[0],92/b[1]);$(`[data-v=${q.id}] span`,p.el).appendChild(pic(160,100,c=>{const h=q.s[q.id==='kuleR'?1:0];c.translate(80,50);c.scale(k,k);c.translate(-h[0],-h[1]);M.draw(c,q.id)}))})})}};

/* ================= SİMİT ================= */
const Simit={say:['Hamuru halka yaptın.','Halkayı pekmezli suya batırdın.','Simidi susama buladın.','Simit fırında pişti. Mis gibi kokuyor!'],
  async talk(){const id='ist-simit';if(Q&&Q.id===id){if(Q.data.st===4)return say('hasan','Ne güzel oldu! Soğumadan limandaki <b>Deniz’e</b> götür.');return say('hasan',`Sırası şöyle: önce <b>hamuru halka yap</b>, sonra <b>pekmezli suya batır</b>, sonra <b>susama bula</b>, en son <b>fırına ver</b>.`)}
    if(!S.q[id])await talk('hasan','Hoş geldin Yavuz Selim! Burası simit fırını. Bir simit yapmak ister misin?','İyi dinle: önce <b>hamuru halka yap</b>. Sonra <b>pekmezli suya batır</b>. Sonra <b>susama bula</b>. En son <b>fırına ver</b>.');
    else await say('hasan','Yine hoş geldin! Sırasını hatırlıyor musun? Haydi, bu kez kendin yap.');
    await begin(id,'hasan','Simidi sırasıyla hazırla',{st:0})},
  async at(i){const nm=['Bu, simit hamuru.','Bu, pekmezli su. Simide güzel rengini verir.','Bunlar susam taneleri.','Bu taş fırın çok sıcak. Yanına büyüklerle gidilir.'];
    if(!Q||Q.id!=='ist-simit')return say('hasan',nm[i]);const st=Q.data.st;
    if(st===4)return say('hasan','Simidin hazır! Limandaki <b>Deniz’e</b> götürelim.');
    if(i===st){Q.data.st++;Q.hold=(c,s)=>Item.simit(c,.85*s,Q?Q.data.st:4);Snd.pick();await say('hasan',this.say[i]);if(Q.data.st===4)objective("Sıcak simidi limandaki <b>Deniz'e</b> götür");return}
    Snd.hint();Q.miss++;await say('hasan',i<st?'Bu adımı yaptın bile. Şimdi: '+['','pekmezli suya batır.','susama bula.','fırına ver.'][st]:['Önce hamuru halka yapmalıyız. Soldaki masaya bak.','Önce pekmezli suya batıralım. Yoksa susam yapışmaz!','Fırından önce susama bulayalım.'][st])},
  async deliver(){await say('deniz','Mmm, sıcacık simit! Yarısı senin, yarısı benim. Paylaşınca daha güzel oluyor. Eline sağlık!');Q.hold=null;await finish('ist-simit')}};
{const old=Flags.talk;Flags.talk=async function(c){if(c==='istanbul'&&Q&&Q.id==='ist-simit'&&Q.data.st===4)return Simit.deliver();return old.call(Flags,c)}}

/* ================= PAZAR (İngilizce) ================= */
const NUM=['','one','two','three','four','five'],NUMTR=['','bir','iki','üç','dört','beş'];
const STALL=[{id:'ra',k:'apple',c:'red',en:'red apple',pl:'red apples',tr:'kırmızı elma',lab:'Elma tezgâhı',aw:P.brick,w:['red','apple']},{id:'ga',k:'apple',c:'green',en:'green apple',pl:'green apples',tr:'yeşil elma',lab:'Elma tezgâhı',aw:'#5f9a48',w:['green','apple']},{id:'le',k:'lemon',en:'lemon',pl:'lemons',tr:'limon',lab:'Limon tezgâhı',aw:'#d9a514',w:['lemon']},{id:'or',k:'orange',en:'orange',pl:'oranges',tr:'portakal',lab:'Portakal tezgâhı',aw:'#de7a1c',w:['orange']}];
const ALLW=[...new Set(STALL.flatMap(s=>s.w))];
const Market={
  ask(L){const f=(k)=>L.map(o=>k==='en'?`${NUM[o.n]} ${o.s.pl}`:`${NUMTR[o.n]} ${o.s.tr}`).join(k==='en'?' and ':' ve ');return{en:`I need ${f('en')}, please.`,tr:`${f('tr')[0].toLocaleUpperCase('tr')+f('tr').slice(1)} istiyorum, lütfen.`}},
  obj(){const b=Q.data.b,n=Object.values(b).reduce((a,c)=>a+c,0);objective(`<span class="en">“${Q.data.m.en}”</span><small class="bk">Sepet: ${n?STALL.filter(s=>b[s.id]).map(s=>`<i data-ic="${s.id}"></i>× ${b[s.id]}`).join(' &nbsp; '):'boş'}</small>`);$$('#goal [data-ic]').forEach(e=>{const s=STALL.find(q=>q.id===e.dataset.ic);e.appendChild(itemPic(s.k,s.c,46))})},
  async talk(){const id='ist-ingilizce';
    if(Q&&Q.id===id)return this.give();const times=S.q[id]||0;
    if(!times)await talk('emily',{en:'Hello! My name is Emily.',tr:'Merhaba! Benim adım Emily.'},{en:'I am from London. I love this market!',tr:"Ben Londralıyım. Bu pazarı çok sevdim!"});else await say('emily',{en:'Hello again, my friend!',tr:'Yine merhaba arkadaşım!'});
    let L;do{L=[{s:pick(STALL),n:2+rnd(times?4:2)}];if(times){const o=pick(STALL.filter(s=>s!==L[0].s));L.push({s:o,n:1+rnd(3)+1})}}while(this.last===L.map(o=>o.s.id+o.n).join());this.last=L.map(o=>o.s.id+o.n).join();
    const words=[];L.forEach(o=>{words.push([NUM[o.n],NUMTR[o.n]]);o.s.w.forEach(w=>words.push([w,WORDS[w].tr]))});words.push(['please','lütfen']);
    if(!await begin(id,'emily','',{L,b:{},m:this.ask(L)})){return}Q.obj='Yeni kelimeleri dinle';hud();
    await Words.show(words);await say('emily',Q.data.m);this.obj()},
  async stall(s){if(!Q||Q.id!=='ist-ingilizce')return Words.show([...(s.c?[[s.c,WORDS[s.c].tr]]:[]),[s.k,WORDS[s.k].tr]]);
    const b=Q.data.b,have=b[s.id]||0;if(!have){b[s.id]=1;Snd.pick();Snd.say(s.en);this.obj();toast(`<span class="en">1 ${s.en}</span>`,1600);return}
    const c=await choose('pusula',{en:`${have} ${have>1?s.pl:s.en}`,tr:`${have} ${s.tr}`},have<9?['Bir tane daha al','Bir tane geri koy','Tamam']:['Bir tane geri koy','Tamam']);const act=have<9?c:c+1;
    if(act===0){b[s.id]++;Snd.pick();this.obj();return this.stall2(s)}if(act===1){b[s.id]--;if(!b[s.id])delete b[s.id];Snd.back();this.obj()}},
  async stall2(s){const b=Q.data.b;Snd.say(`${b[s.id]} ${s.pl}`);while(b[s.id]<9){const c=await choose('pusula',{en:`${NUM[b[s.id]]||b[s.id]} ${s.pl}`,tr:`${b[s.id]} ${s.tr}`},['Bir tane daha al','Bir tane geri koy','Tamam']);if(c===0){b[s.id]++;Snd.pick()}else if(c===1){b[s.id]--;Snd.back();if(!b[s.id]){delete b[s.id];this.obj();return}}else break;this.obj()}},
  async give(){const{L,b,m}=Q.data,tot=Object.keys(b).length;if(!tot)return say('emily',m);
    const okAll=L.every(o=>b[o.s.id]===o.n)&&tot===L.length;
    if(okAll){await say('emily',{en:`${L.map((o,i)=>`${i?NUM[o.n]:NUM[o.n][0].toUpperCase()+NUM[o.n].slice(1)} ${o.s.pl}`).join(' and ')}. Perfect! Thank you!`,tr:`${L.map((o,i)=>`${i?NUMTR[o.n]:NUMTR[o.n][0].toLocaleUpperCase('tr')+NUMTR[o.n].slice(1)} ${o.s.tr}`).join(' ve ')}. Harika! Teşekkür ederim!`});return finish('ist-ingilizce',L.flatMap(o=>['w:'+NUM[o.n],...o.s.w.map(w=>'w:'+w)]))}
    Q.miss++;Snd.hint();const wrong=STALL.find(s=>b[s.id]&&!L.some(o=>o.s===s)),off=L.find(o=>(b[o.s.id]||0)!==o.n);
    if(wrong){await say('emily',{en:`These are ${wrong.pl}. I need ${L.map(o=>o.s.pl).join(' and ')}.`,tr:`Bunlar ${wrong.tr}. Bana ${L.map(o=>o.s.tr).join(' ve ')} lazım.`});return say('pusula',`${wrong.tr[0].toLocaleUpperCase('tr')+wrong.tr.slice(1)} tezgâhına dönüp geri koyabilirsin.`)}
    const h=b[off.s.id]||0;await say('emily',{en:h?`I have ${NUM[h]||h}. I need ${NUM[off.n]}. ${h<off.n?'More':'Fewer'}, please!`:`And ${NUM[off.n]} ${off.s.pl}, please!`,tr:h?`Bende ${NUMTR[h]||h} tane oldu. Bana ${NUMTR[off.n]} tane lazım. ${h<off.n?'Daha çok':'Daha az'}, lütfen!`:`Bir de ${NUMTR[off.n]} ${off.s.tr}, lütfen!`})}};

/* ================= KAYIP EŞYA (İngilizce) ================= */
const SPOT={'under the bench':{x:2600,y:752,up:26,z:-12,sc:.56,tr:'bankın altında',w:'under'},'on the bench':{x:2200,y:752,up:90,z:6,tr:'bankın üstünde',w:'on'},'next to the tree':{x:2090,y:752,up:28,tr:'ağacın yanında',w:'next to',sc:.85},'in the box':{x:2770,y:765.5,up:78,h:140,tr:'kutunun içinde',w:'in'},'on the table':{x:2400,y:757,up:116,z:4,h:160,tr:'masanın üstünde',w:'on'}};
const LOSTK=['umbrella','hat','ball','bag'],LOSTC=['blue','red','yellow','green'];
const Lost={
  async talk(){const id='lon-ingilizce';if(Q&&Q.id===id)return Q.data.found?0:say('oliver',Q.data.m);const times=S.q[id]||0;
    if(!times)await talk('oliver',{en:'Hi! I am Oliver. Can you help me?',tr:'Selam! Ben Oliver. Bana yardım eder misin?'});else await say('oliver',{en:'Oh no! I lost something again!',tr:'Olamaz! Yine bir şeyimi kaybettim!'});
    let k,col,sp;do{k=pick(LOSTK);col=pick(LOSTC);sp=pick(Object.keys(SPOT))}while(this.last===k+col+sp||(!times&&SPOT[sp].w==='in'));this.last=k+col+sp;
    const at={[sp]:{k,c:col}},rest=shuffle(Object.keys(SPOT).filter(q=>q!==sp)),con=sp==='under the bench'?'on the bench':sp==='on the bench'?'under the bench':rest[0];at[con]={k,c:col};const r2=rest.filter(q=>q!==con);at[r2[0]]={k,c:pick(LOSTC.filter(c=>c!==col))};at[r2[1]]={k:pick(LOSTK.filter(q=>q!==k)),c:col};
    const m={en:`My ${k} is ${col}. It is ${sp}.`,tr:`Benim ${WORDS[k].tr2} ${WORDS[col].tr}. ${SPOT[sp].tr[0].toLocaleUpperCase('tr')+SPOT[sp].tr.slice(1)}.`};
    if(!await begin(id,'oliver','',{at,sp,k,col,m}))return;Q.obj='Yeni kelimeleri dinle';hud();
    const pl=sp.split(' ').pop();await Words.show([[k,WORDS[k].tr],[col,WORDS[col].tr],[SPOT[sp].w,WORDS[SPOT[sp].w].tr],[pl,WORDS[pl].tr]]);await say('oliver',m);objective(`<span class="en">“${m.en}”</span>`)},
  async look(k){const D=Q.data,o=D.at[k];
    if(k===D.sp){Snd.good();const id=Q.id,ex=['w:'+D.k,'w:'+D.col,'w:'+SPOT[k].w];const it=o;delete D.at[k];Q.hold=(c,s)=>Item[it.k](c,.8*s,it.c);await say('oliver',{en:`Yes! That is my ${D.col} ${D.k}! Thank you!`,tr:`Evet! Bu benim ${WORDS[D.col].tr} ${WORDS[D.k].tr2}! Teşekkürler!`});return finish(id,ex)}
    Q.miss++;Snd.hint();if(o.k!==D.k)await say('oliver',{en:`This is ${o.k==='umbrella'?'an':'a'} ${o.k}. I need my ${D.k}.`,tr:`Bu bir ${WORDS[o.k].tr}. Bana ${WORDS[D.k].tr} lazım.`});
    else if(o.c!==D.col)await say('oliver',{en:`This is ${o.c}. My ${D.k} is ${D.col}.`,tr:`Bunun rengi ${WORDS[o.c].tr}. Benim ${WORDS[D.k].tr2} ${WORDS[D.col].tr}.`});
    else await say('oliver',{en:`This one is ${k}. My ${D.k} is ${D.sp}.`,tr:`Bu ${SPOT[k].tr}. Benimki ${SPOT[D.sp].tr}.`})}};

/* ================= SIRAYA GİR ================= */
const QX=[3330,3425,3520],QEND=3615;
const Queue={ppl:null,on(){return Q&&Q.id==='lon-sira'},
  people(){const c=['k1','k2','k3'];this.ents=c.map((w,i)=>({...npc(w,QX[i],800,{label:'Konuş'}),x:QX[i],who:w,on:()=>this.on()&&i>=(Q.data.gone||0),act:()=>say(w,{en:'I am in the queue.',tr:'Ben sıradayım.'})}));
    this.spot={x:QEND,y:800,h:90,hw:46,oy:0,r:110,label:'Sıranın sonuna geç',on:()=>this.on()&&!Q.data.joined,act:()=>this.join(),draw(c,t){el(c,QEND,804,44+Math.sin(t*3)*4,13,'rgba(242,169,59,.55)')}};
    return[...this.ents,this.spot]},
  async talk(){const id='lon-sira';if(this.on())return say('emily','Balık ve patates dükkânında sıra var. <b>Sıranın sonunu</b> bul ve orada bekle.');
    if(!S.q[id])await talk('emily',{en:'Hello, Yavuz Selim! Welcome to my city!',tr:'Merhaba Yavuz Selim! Benim şehrime hoş geldin!'},'Karnım acıktı! Bana <b>fish and chips</b> alır mısın? Kızarmış balık ve patates demek. Burada çok sevilir.','Ama dikkat: burada herkes sıraya girer. Önce sıranın sonunu bul.');
    else await say('emily',{en:'I am hungry again! Fish and chips, please!',tr:'Yine acıktım! Balık ve patates, lütfen!'});
    this.ents.forEach((e,i)=>e.x=QX[i]);if(await begin(id,'emily','Balık dükkânında sıranın sonunu bul',{gone:0}))this.ents.forEach((e,i)=>{e.x=QX[i];e.y=800})},
  async front(){if(!this.on())return talk('sam',{en:'Hello! Fish and chips!',tr:'Merhaba! Balık ve patates!'});if(Q.data.got)return say('emily','Yemeği Emily’ye götürelim.');Q.miss++;Snd.hint();await say('sam',{en:'Sorry! The end of the queue is over there.',tr:'Üzgünüm! Sıranın sonu orada, sağ tarafta.'})},
  async join(){Q.data.joined=1;objective('Sıranı bekle');const p=Game.pl;const glide=async(o,x,y,ms)=>{const x0=o.x,y0=o.y,t0=performance.now();o.moving=true;o.dir=x<x0?-1:1;while(true){const a=clamp((performance.now()-t0)/ms,0,1);o.x=lerp(x0,x,a);o.y=lerp(y0,y,a);o.walk=(o.walk||0)+.16;if(a>=1)break;await wait(16)}o.moving=false};
    await glide(p,QEND,800,500);p.dir=-1;
    for(let i=0;i<3;i++){await wait(500);await say(this.ents[i].who,{en:'Fish and chips, please.',tr:'Balık ve patates, lütfen.'});await glide(this.ents[i],3140,930,900);Q.data.gone=i+1;for(let j=i+1;j<3;j++)await glide(this.ents[j],QX[j-i-1],800,320);
      await choose('pusula','Sıra ilerledi.',['Bir adım ilerle']);await glide(p,i===2?QX[0]:QEND-95*(i+1),800,420);p.dir=-1}
    const opts=shuffle([{en:'Fish and chips, please.',tr:'Balık ve patates, lütfen.',ok:1},{en:'Give me fish!',tr:'Balık ver!'},{en:'Goodbye!',tr:'Hoşça kal!',bye:1}]);
    let c;while(true){c=await choose('sam',{en:'Next, please! What would you like?',tr:'Sıradaki lütfen! Ne istersin?'},opts);const o=opts[c];if(o.ok)break;Snd.hint();await say('pusula',o.bye?'“Goodbye” hoşça kal demek. Öndekilerin ne dediğini hatırla.':'Anlaşılır ama biraz kaba. İsterken <b>“please”</b> diyelim: lütfen.')}
    Snd.good();await say('sam',{en:'Here you are! Enjoy!',tr:'Buyur! Afiyet olsun!'});Q.data.got=1;Q.hold=(c2,s)=>Item.fish(c2,.9*s);objective("Yemeği <b>Emily'ye</b> götür")}};
{const o=Queue.talk;Queue.talk=async function(){if(this.on()&&Q.data.got){await say('emily',{en:'Thank you! You are very kind.',tr:'Teşekkür ederim! Çok naziksin.'});Q.hold=null;return finish('lon-sira')}return o.call(this)}}

/* ================= KELİMELER ================= */
const prepPic=k=>c=>{const bx=()=>{rr(c,-40,-14,80,54,4,P.wood);box(c,-40,-14,80,6,P.woodL);box(c,-40,14,80,3,P.woodD)};const b=(x,y)=>{c.save();c.translate(x,y);Item.ball(c,.72,'red');c.restore()};
  if(k==='in'){b(0,-18);bx()}else if(k==='on'){c.translate(0,14);bx();b(0,-36)}else if(k==='next to'){c.translate(-26,0);bx();b(66,20)}else{c.translate(0,-10);box(c,-50,-26,100,12,P.woodL);box(c,-46,-14,9,66,P.wood);box(c,37,-14,9,66,P.wood);b(0,30)}};
const numPic=n=>c=>{const q=[[],[[0,0]],[[-24,0],[24,0]],[[-26,18],[26,18],[0,-24]],[[-25,-24],[25,-24],[-25,24],[25,24]],[[-30,-28],[30,-28],[0,0],[-30,28],[30,28]]][n];for(const p of q){c.save();c.translate(p[0],p[1]);Item.apple(c,.62,'red');c.restore()}};
const colPic=k=>c=>{po(c,[-34,-30,6,-44,38,-22,42,18,14,42,-26,36,-44,4],COL[k]);el(c,-10,-14,14,7,'rgba(255,255,255,.4)',-.5)};
const it=(k,col)=>c=>Item[k](c,1.15,col);
const WORDS={apple:{tr:'elma',g:'şey',d:it('apple','red')},lemon:{tr:'limon',g:'şey',d:it('lemon')},orange:{tr:'portakal',g:'şey',d:it('orange')},umbrella:{tr:'şemsiye',tr2:'şemsiyem',g:'şey',d:it('umbrella','blue')},hat:{tr:'şapka',tr2:'şapkam',g:'şey',d:it('hat','red')},ball:{tr:'top',tr2:'topum',g:'şey',d:it('ball','green')},bag:{tr:'çanta',tr2:'çantam',g:'şey',d:it('bag','yellow')},
  bench:{tr:'bank',g:'yer',d:c=>{for(const k of [-40,32])box(c,k,-20,8,56,'#2b3a42');rr(c,-50,-24,100,9,3,P.wood);rr(c,-50,-8,100,9,3,P.wood);rr(c,-52,10,104,10,3,P.woodL)}},tree:{tr:'ağaç',g:'yer',d:c=>{c.translate(0,48);tree(c,0,0,.36)}},box:{tr:'kutu',g:'yer',d:c=>{rr(c,-44,-26,88,62,4,P.wood);box(c,-44,-26,88,8,P.woodL);box(c,-44,4,88,3,P.woodD)}},table:{tr:'masa',g:'yer',d:c=>{box(c,-44,-14,9,54,P.woodD);box(c,35,-14,9,54,P.woodD);rr(c,-54,-24,108,12,4,P.woodL)}},
  red:{tr:'kırmızı',g:'renk',d:colPic('red')},green:{tr:'yeşil',g:'renk',d:colPic('green')},blue:{tr:'mavi',g:'renk',d:colPic('blue')},yellow:{tr:'sarı',g:'renk',d:colPic('yellow')},
  one:{tr:'bir',g:'sayı',d:numPic(1)},two:{tr:'iki',g:'sayı',d:numPic(2)},three:{tr:'üç',g:'sayı',d:numPic(3)},four:{tr:'dört',g:'sayı',d:numPic(4)},five:{tr:'beş',g:'sayı',d:numPic(5)},
  in:{tr:'içinde',g:'nerede',d:prepPic('in')},on:{tr:'üstünde',g:'nerede',d:prepPic('on')},under:{tr:'altında',g:'nerede',d:prepPic('under')},'next to':{tr:'yanında',g:'nerede',d:prepPic('next to')},
  please:{tr:'lütfen',g:'söz',d:c=>{rr(c,-48,-34,96,56,22,'#bfe0ee');po(c,[-18,18,8,18,-22,42],'#bfe0ee');c.fillStyle=P.brick;c.beginPath();c.moveTo(0,10);c.bezierCurveTo(-34,-10,-14,-32,0,-16);c.bezierCurveTo(14,-32,34,-10,0,10);c.fill()}}};
const wordPic=(w,s=190)=>pic(s,s,c=>{c.translate(s/2,s/2);c.scale(s/124,s/124);WORDS[w].d(c)});
const Words={show(list){list=list.filter((q,i)=>list.findIndex(z=>z[0]===q[0])===i);return new Promise(res=>{
  const p=UI.open({cls:'card words',html:`<div class="cd wide"><small>Kelimeler</small><div class="wr">${list.map(([e,t])=>`<button class="f wc" data-v="${e}"><span class="pc"></span><b class="en">${e}</b><em>${t}</em></button>`).join('')}</div><p class="tip">${Snd.hasVoice()&&S.set.speech?'Dinlemek için kelimenin üstüne gel ve seç.':'Kelimeleri birlikte okuyun.'}</p><button class="btn f" data-v="!">${g('A')} Hazırım</button></div>`,focus:'[data-v="!"]',
    onPress(v){if(v==='!'){Snd.hush();p.close();res()}else Snd.say(v)},onB(){}});
  $$('.wc',p.el).forEach(b=>$('.pc',b).appendChild(wordPic(b.dataset.v,170)));Snd.say(list.map(q=>q[0]).join('. '))})}};
