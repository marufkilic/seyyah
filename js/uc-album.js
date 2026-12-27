'use strict';
/* Seyahat albümü: çocuk her yerde bir hatıra fotoğrafı çeker, albümün boş sayfaları "burayı da gez" der.
   Fotoğraflar yalnızca bu tarayıcıda durur (IndexedDB: seyyah-album), hiçbir yere gönderilmez, kayıt koduna girmez.
   Her yer için bir fotoğraf vardır; yenisi eskisinin yerine geçer. Altın verilmez.
   Yeni yer: ALBYER'e ekle. Listede olmayan yerde (Cennetü'l-Muallâ gibi) fotoğraf çekilmez. */
const ALBYER={istanbul:'İstanbul',mekke:'Mekke',mina:'Mina',arafat:'Arafat',hira:'Hira',medine:'Medine',uhud:'Uhud',kuba:'Kuba',kibleteyn:'Kıbleteyn',semerkant:'Semerkant',tokyo:'Tokyo',bagdat:'Bağdat',
 kudus:'Kudüs',elhalil:'El Halil',gazze:'Gazze',sam:'Şam',endulus:'Endülüs',elhamra:'Elhamra',kasgar:'Kaşgar',arakan:'Arakan',turkistan:'Türkistan',baykonur:'Baykonur',ay:'Ay',tanri:'Tanrı Dağları'},
 ALBS=Object.keys(ALBYER),ALBIC={ravza:'medine',kible:'kudus'}; // iç mekânlar şehrin sayfasına girer

const Album={
  L:{},db:null,
  yer(){const i=ALBIC[U3.simdi]||U3.simdi;return ALBYER[i]?i:null},
  /* acı anlatılan yer: neşeli poz yok, sayfada "Unutmayacağız" yazar */
  aci(){const i=U3.simdi;return i==='gazze'?!!U3.gd:i==='kasgar'?!!U3.kd:i==='arakan'&&U3.yav.x<-44},
  /* el sallanmayan yerler */
  sakin(){return this.aci()||U3.simdi==='ravza'||U3.simdi==='uhud'},
  burada(){return U3.hazir&&Game.started&&!!Game.sc&&!!Game.sc.uc&&!!this.yer()&&!(Q&&Q.id==='tan-foto')},
  olur(){return this.burada()&&!UI.top()&&!Game.busy&&!U3.mod&&U3.ziplaT<0},
  ac(){return this.db?Promise.resolve(this.db):new Promise((r,j)=>{const q=indexedDB.open('seyyah-album',1);q.onupgradeneeded=()=>q.result.createObjectStore('f');q.onsuccess=()=>r(this.db=q.result);q.onerror=()=>j(q.error)})},
  async is(yaz,f){const d=await this.ac();return new Promise((r,j)=>{const t=d.transaction('f',yaz?'readwrite':'readonly'),q=f(t.objectStore('f'));t.oncomplete=()=>r(q&&q.result);t.onerror=t.onabort=()=>j(t.error)})},
  async oku(){try{const [k,v]=await Promise.all([this.is(0,s=>s.getAllKeys()),this.is(0,s=>s.getAll())]);k.forEach((y,i)=>{if(ALBYER[y]&&v[i]&&!this.L[y])this.L[y]=v[i]})}catch(e){}},
  async koy(y,o){this.L[y]=o;try{await this.is(1,s=>s.put(o,y));return true}catch(e){return false}},
  sil(){this.L={};this.is(1,s=>s.clear()).catch(()=>{})},
  n(){return Object.keys(this.L).length},

  /* o anki görüntüyü 960x540 resim yapar; televizyon düşük çözünürlükte oynasa da fotoğraf net çıkar */
  bas(){const R=U3.r,c=document.createElement('canvas');c.width=960;c.height=540;R.setSize(1280,720,false);R.render(U3.sc,U3.cam);c.getContext('2d').drawImage(R.domElement,0,0,960,540);U3.boyut();R.render(U3.sc,U3.cam);return c.toDataURL('image/jpeg',.84)},

  /* fotoğraf anı: çocuk kameraya döner; sağ-sol çevresinde döner, yukarı-aşağı yaklaşır */
  mod(){const y=U3.yav,sk=this.sakin(),don=this.aci()?Math.PI:0; // acı yerde çocuk kameraya gülmez, gördüğüne bakar
    return U3.bolum({foto:1,poz:sk?3:0,sk,a:U3.yaw,aH:U3.yaw,D:4.3,ipucu:' ',durum(){return{a:this.a,D:this.D,poz:this.poz}},
    init(){document.body.classList.add('fotoda');y.v=0;U3.kp=null},
    kapat(){document.body.classList.remove('fotoda');Album.giz.splice(0).forEach(k=>{k.kok.visible=true});U3.yaw=this.a;U3.yawH=null;y.a=this.a+Math.PI;U3.kp=null},
    kam(){const h=YUK(y.x,y.z),sx=Math.sin(this.a),sz=Math.cos(this.a);let D=this.D;const kap=q=>{const X=y.x+sx*q+sz*q*.2,Z=y.z+sz*q-sx*q*.2;return U3.duvar.some(d=>X>d[0]-.25&&X<d[1]+.25&&Z>d[2]-.25&&Z<d[3]+.25&&h+1.5<d[4])};
      for(let q=.6;q<=this.D;q+=.2)if(kap(q)){D=Math.max(1.9,q-.3);break}
      const k=D*.2,px=y.x+sx*D+sz*k,pz=y.z+sz*D-sx*k;return[px,Math.max(h+1.15+D*.09,YUK(px,pz)+.9),pz,y.x+sz*k-sx*3,h+1.5+D*.1,y.z-sx*k-sz*3]},
    yardim(){if(this.sk)return;this.poz=(this.poz+1)%3},
    tikla(p){if(p.x<360)this.aH+=.5;else if(p.x>1560)this.aH-=.5;else this.A()},
    tik(dt){Album.giz.splice(0).forEach(k=>{k.kok.visible=true});if(Input.x)this.aH-=Input.x*1.5*dt;if(Input.y)this.D=clamp(this.D+Input.y*3*dt,2.8,8);this.a+=(this.aH-this.a)*(1-Math.pow(.001,dt));y.a=this.a+don}})},

  /* kamerayla çocuğun arasında duran kişi kısa süre görünmez */
  onuAc(){const y=U3.yav,C=U3.cam.position,dx=C.x-y.x,dz=C.z-y.z,L=dx*dx+dz*dz||1;for(const id in U3.kisi){const k=U3.kisi[id];if(k===y||!k.kok)continue;const s=((k.x-y.x)*dx+(k.z-y.z)*dz)/L,on=s>.08&&s<1.25&&Math.hypot(y.x+dx*s-k.x,y.z+dz*s-k.z)<.5+.35*s;if(on&&k.kok.visible){k.kok.visible=false;this.giz.push(k)}}},
  giz:[],

  async cek(){const y=this.yer(),ad=ALBYER[y];
    while(true){let u=null;const m=this.mod(),M=U3.mod,t0=Game.t;M.A=()=>{if(u||Game.t-t0<.35)return;u=Album.bas();M.bit(true)};
      if(!await m||!u)return;const aci=this.aci();this.flas();
      const v=await new Promise(res=>{const p=UI.open({cls:'card albk',html:`<div class="cd"><h2>${aci?'🤍 Unutmayacağız':'Ne güzel oldu!'}</h2><div class="pol"><img alt="" src="${u}"><b>${ad}</b></div>${this.L[y]?'<p>Albümdeki eski fotoğrafın yerine geçer.</p>':''}<div class="row jc"><button class="btn f" data-v="1">${g('A')} Albüme koy</button><button class="btn f sec" data-v="2">Yeniden çek</button><button class="btn f sec" data-v="0">${g('B')} Vazgeç</button></div></div>`,onPress(k){p.close();res(+k)},onB(){p.close();res(0)}})});
      if(v===2)continue;if(!v)return;
      const yeni=!this.L[y],ok=await this.koy(y,{u,d:dayStr(),s:aci?1:0});S.fotoT=1;Save.write();Snd.good();if(!ok){toast('Bu tarayıcı fotoğrafı saklayamıyor. Oyun kapanınca silinir.',4200);return}
      const n=this.n();if(yeni&&n===ALBS.length){Snd.fanfare();toast('Albümün tamamlandı! Bütün yerleri gezdin.',5000)}else toast(`📷 Albümde <b>${n}</b> fotoğraf var. Menüden bakabilirsin.`,3600);return}},
  flas(){Snd.tone(1500,0,.04,.05,'square');Snd.tone(900,.07,.06,.05,'square');const e=document.createElement('div');e.className='flas';$('#stage').appendChild(e);setTimeout(()=>e.remove(),500)},

  /* albüm: sayfada altı yer */
  goster(s){$('#toast').classList.remove('show');if(s===undefined)s=Math.max(0,ALBS.indexOf(this.yer())/6|0);const son=Math.ceil(ALBS.length/6)-1,K=ALBS.slice(s*6,s*6+6),tar=d=>new Date(d+'T12:00').toLocaleDateString('tr-TR',{day:'numeric',month:'long',year:'numeric'});
    const p=UI.open({cls:'full alb',focus:this.odak&&`[data-v=${this.odak}]`,html:`<div class="mh"><b>${AD()} · Seyahat albümü</b><span class="info"></span></div><div class="say">${this.n()} / ${ALBS.length}</div><div class="iz">${K.map(k=>{const o=this.L[k];return`<button class="f ${o?'pol':'bos'}" data-v="${k}">${o?`<img alt="" src="${o.u}">`:HYER[k]?`<img class="sim" alt="" src="${ARAZI.simge(k)}">`:'<i>📷</i>'}<b>${ALBYER[k]}</b></button>`}).join('')}</div><div class="row jc">${s?'<button class="btn f sec" data-v="o">← Önceki</button>':''}${s<son?'<button class="btn f sec" data-v="s">Sonraki →</button>':''}<button class="btn f sec" data-v="x">${g('B')} Kapat</button></div>`,
      onFocus(f){const k=f.dataset.v,e=$('.info',f.closest('.ov'));if(ALBYER[k])e.innerHTML=Album.L[k]?`${tar(Album.L[k].d)}. Büyütmek için ${g('A')}`:`<b>${ALBYER[k]}</b> sayfası boş. Oraya gidince fotoğraf çek!`;else e.textContent=`Sayfa ${s+1} / ${son+1}`},
      onPress:v=>{if(v==='x')return p.close();if(v==='o'||v==='s'){p.close();this.odak=v==='s'?s+1<son?'s':'o':s>1?'o':'s';this.goster(s+(v==='s'?1:-1));this.odak=null;return}const o=this.L[v];if(!o){Snd.hint();return}
        const q=UI.open({cls:'card albk',html:`<div class="cd"><div class="pol"><img alt="" src="${o.u}"><b>${ALBYER[v]}</b></div><p>${o.s?'🤍 Unutmayacağız.':'Burada ne yaptın? Büyüğüne <b>anlat</b>!'}</p><div class="row jc"><button class="btn f" data-v="x">Kapat</button></div></div>`,onPress(){q.close()},onB(){q.close()}})},
      onB(){p.close()}})}
};
Album.oku();

/* ---------- Tuş, ipucu yazısı ve fareyle düğme ---------- */
{const a=Game.action;Game.action=function(k){if(k==='Y'&&Album.olur()){this.run(()=>Album.cek());return true}return a.call(this,k)};
 const b=document.createElement('button');b.id='fotob';b.setAttribute('aria-label','Fotoğraf çek');b.textContent='📷';b.onclick=()=>Game.action('Y');$('#menub').before(b);
 const h=hud;hud=function(){h();const e=$('#hints'),M=U3.mod;b.hidden=!Album.burada();if(M&&M.foto){e.innerHTML=`<span>${g('MOVE')} Çevresinde dön</span>${M.sk?'':`<span>${g('X')} Poz değiştir</span>`}<span>${g('A')} Çek</span><span>${g('B')} Vazgeç</span>`;return}
  if(M||!Album.burada())return;const s=`<span>${g('Y')} 📷 Fotoğraf</span>`,m=e.lastElementChild;if(m)m.insertAdjacentHTML('beforebegin',s)};
 /* ilk görevden sonra bir kez hatırlat */
 const d=Day.tick;let t=0;Day.tick=function(dt){d.call(this,dt);if(S.fotoT||!Album.olur()||!Object.keys(S.q).length||$('#toast').classList.contains('show')){t=0;return}t+=dt;if(t>5){S.fotoT=1;Save.write();toast(`${g('Y')} ile burada <b>hatıra fotoğrafı</b> çekebilirsin!`,6000)}}}

/* ---------- Fotoğraf anında pozlar; yerdeki izler görünmez ---------- */
{const c=U3.canlandir;U3.canlandir=function(dt,t){c.call(this,dt,t);const M=this.mod;if(!M||!M.foto)return;Album.onuAc();const [a,b]=this.yav.kol;a.rotation.x=b.rotation.x=0;
  if(M.poz===0){a.rotation.z=-.15;b.rotation.z=2.5+Math.sin(t*7)*.25}else if(M.poz===1){a.rotation.z=-2.6;b.rotation.z=2.6}else if(M.poz===2){a.rotation.z=-1.35;b.rotation.z=1.35}else{a.rotation.z=-.1;b.rotation.z=.1}};
 const i=U3.isaret;U3.isaret=function(dt,t){i.call(this,dt,t);const f=!!(this.mod&&this.mod.foto);this.iz.visible=!f;if(f)this.unlem.visible=this.hale.visible=this.tik.visible=false}}

/* ---------- Mola menüsünde albüm; baştan başlayınca albüm de boşalır ---------- */
{const m=Menu.pause;Menu.pause=function(){m.call(this);$('#toast').classList.remove('show');const p=UI.top(),e=p&&$('[data-v=def]',p.el);if(!e||!U3.hazir)return;const b=document.createElement('button');b.className='btn f sec';b.dataset.v='album';b.textContent='📷 Albümüm';e.after(b);const f=p.onPress;p.onPress=function(v,q){return v==='album'?Album.goster():f.call(this,v,q)}};
 const r=Save.reset;Save.reset=function(){r.call(this);Album.sil()}}

{const st=document.createElement('style');st.textContent=`#fotob{display:none;width:76px;height:76px;border-radius:38px;background:rgba(18,42,52,.92);font-size:38px;align-items:center;justify-content:center}body[data-dev=mouse] #fotob:not([hidden]){display:flex}#fotob:hover{background:var(--teal)}
body.fotoda #goal,body.fotoda #right{visibility:hidden}body.fotoda #hud::before{content:'';position:absolute;inset:34px 48px;border:7px solid rgba(255,255,255,.85);border-radius:36px;pointer-events:none}#hud{position:absolute;inset:0;pointer-events:none}#hud button{pointer-events:auto}
.flas{position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none;animation:flas .45s ease-out}@keyframes flas{0%{opacity:.75}100%{opacity:0}}
.pol{display:inline-block;background:#fff;padding:16px 16px 10px;border-radius:12px;box-shadow:0 8px 24px rgba(40,25,5,.28)}.pol img{display:block;width:100%;border-radius:4px}.pol b{display:block;text-align:center;font:bold 40px/1.35 "Trebuchet MS","Segoe UI",sans-serif;color:#3a2a1c}
.albk .cd{max-width:none;padding:28px 56px}.albk .pol{width:1080px}.albk h2{margin:0 0 14px}.albk p{margin:14px 0 0}.albk .row{margin-top:20px}.jc{justify-content:center}
.alb{background:#e9d3a4}.alb .mh{max-width:1400px}.alb .say{position:absolute;right:96px;top:64px;font-size:48px;font-weight:bold;color:#5a3d1c}.alb .iz{position:absolute;left:96px;right:96px;top:216px;display:grid;grid-template-columns:repeat(3,1fr);gap:22px 40px;justify-items:center}
.alb .iz .f{width:540px;height:350px;border:8px solid transparent;border-radius:16px;font:inherit;cursor:pointer}.alb .iz .pol{padding:12px 12px 0}.alb .iz .pol img{height:262px;object-fit:cover}.alb .iz b{font-size:36px;line-height:1.4}.alb .iz .bos{background:rgba(255,250,240,.45);border:6px dashed #b08d55;color:#6b4c22;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px}.alb .iz .bos img,.alb .iz .bos i{width:120px;height:120px;opacity:.55;font-style:normal;font-size:84px;line-height:120px;text-align:center}
.alb>.row{position:absolute;left:0;right:0;bottom:40px}.alb .btn{min-height:72px;padding:4px 38px}`;document.head.appendChild(st)}
