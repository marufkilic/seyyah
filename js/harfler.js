'use strict';
/* Mektep: ilk beş Kur'an harfi. Süre, can, yarış yok. Harf sesi asla sentezlenmez. */
const T_='\u0640'; // uzatma çizgisi: bağlanan biçimleri gösterir
const LET=[
 {id:'elif',n:'Elif',c:'ا',body:'ا',num:0,desc:"Elif'in noktası yoktur. Dümdüz, ayakta durur.",f:{bas:'ا',orta:T_+'ا',son:T_+'ا'}},
 {id:'be',n:'Be',c:'ب',body:'ٮ',num:1,pos:'alt',desc:"Be'nin altında bir nokta vardır.",f:{bas:'ب'+T_,orta:T_+'ب'+T_,son:T_+'ب'}},
 {id:'te',n:'Te',c:'ت',body:'ٮ',num:2,pos:'ust',desc:"Te'nin üstünde iki nokta vardır.",f:{bas:'ت'+T_,orta:T_+'ت'+T_,son:T_+'ت'}},
 {id:'se',n:'Se',c:'ث',body:'ٮ',num:3,pos:'ust',desc:"Se'nin üstünde üç nokta vardır.",f:{bas:'ث'+T_,orta:T_+'ث'+T_,son:T_+'ث'}},
 {id:'cim',n:'Cim',c:'ج',body:'ح',num:1,pos:'alt',desc:"Cim'in karnında bir nokta vardır.",f:{bas:'ج'+T_,orta:T_+'ج'+T_,son:T_+'ج'}}
];
/* Aile kaydıyla duyulan dualar */
const DUA=[{id:'besmele',n:'Eûzü-Besmele'},{id:'tekbir',n:'Bismillâhi Allâhü ekber'}];
const IYE=['Elif’in','Be’nin','Te’nin','Se’nin','Cim’in'];
/* Aile kayıtları: yalnızca bu bilgisayarda, IndexedDB içinde */
const Rec={has:{},db:null,
  open(){return this.db?Promise.resolve(this.db):new Promise((r,j)=>{const q=indexedDB.open('seyyah-ses',1);q.onupgradeneeded=()=>q.result.createObjectStore('rec');q.onsuccess=()=>r(this.db=q.result);q.onerror=()=>j(q.error)})},
  async tx(m,f){const d=await this.open();return new Promise((r,j)=>{const t=d.transaction('rec',m),q=f(t.objectStore('rec'));t.oncomplete=()=>r(q.result);t.onerror=()=>j(t.error)})},
  async scan(){try{const k=await this.tx('readonly',s=>s.getAllKeys());this.has={};k.forEach(x=>this.has[x]=1)}catch(e){this.has={}}},
  async put(id,b){await this.tx('readwrite',s=>s.put(b,id));this.has[id]=1},
  async del(id){await this.tx('readwrite',s=>s.delete(id));delete this.has[id]},
  async play(id){try{const b=await this.tx('readonly',s=>s.get(id));if(!b)return;this.stop();this.a=new Audio(URL.createObjectURL(b));await this.a.play()}catch(e){toast('Kayıt çalınamadı.')}},
  stop(){if(this.a){this.a.pause();this.a=null}}};
const dots=(L,n,pos)=>{ // noktalar: yazı tipindeki gibi eşkenar dörtgen
  const cim=L.id==='cim',y=pos==='ust'?(cim?56:92):(cim?200:232),x=cim?158:150,S=11,D=(a,b)=>`<rect x="${a-S}" y="${b-S}" width="${S*2}" height="${S*2}" rx="4" transform="rotate(45 ${a} ${b})"/>`;
  return n===1?D(x,y):n===2?D(x-17,y)+D(x+17,y):n===3?D(x-17,y+(pos==='ust'?6:-4))+D(x+17,y+(pos==='ust'?6:-4))+D(x,y+(pos==='ust'?-18:20)):''};
const Lesson={
  card(o){return new Promise(res=>{const p=UI.open({cls:'full lesson',focus:o.focus,html:`<div class="ls"><div class="lh"><b>${o.h}</b><span class="st">${[0,1,2,3,4].map(i=>`<i class="${i<o.step?'d':i===o.step?'n':''}"></i>`).join('')}</span></div>${o.html}<div class="mb"><span>${g('MOVE')} Seç</span><span>${g('A')} Tamam</span><span>${g('B')} Çık</span></div></div>`,
    onPress(v,f){if(v==='ses')return Rec.play(o.L.id);const r=o.on?o.on(v,f,p):v;if(r!==undefined){Rec.stop();p.close();res(r)}},onB(){Rec.stop();p.close();res(null)}});o.init&&o.init(p)})},
  ses(L){return Rec.has[L.id]?`<button class="btn f sec" data-v="ses">🔊 Ailenin sesiyle dinle</button>`:`<p class="tip">Bu harfin sesini annen, baban ya da öğretmeninle birlikte söyle.</p>`},
  async open(i){const L=LET[i],isNew=i===S.let;Snd.hush();
    // 1 tanışma
    if(await this.card({L,step:0,h:L.n+' ile tanış',html:`<div class="big ar">${L.c}</div><h2>${L.n}</h2><p>${L.desc}</p>${this.ses(L)}<button class="btn f" data-v="1">Devam</button>`,focus:'[data-v="1"]'})===null)return;
    // 2 noktalar
    const st={n:null,p:null};
    if(await this.card({L,step:1,h:L.num?`${IYE[i]} noktaları`:'Elif’in noktası var mı?',html:`<div class="dotw"><svg viewBox="0 0 300 300"><text x="150" y="190" class="ar" text-anchor="middle" font-size="190">${L.body}</text><g></g></svg></div><div class="dc"><p class="hint">Bu harfin kaç noktası var?</p><div class="row n">${[0,1,2,3].map(k=>`<button class="btn f sec nb" data-v="n${k}">${k===0?'Noktasız':k+' nokta'}</button>`).join('')}</div><div class="row pp"><button class="btn f sec" data-v="ust">Üstte</button><button class="btn f sec" data-v="alt">${L.id==='cim'?'Karnında':'Altta'}</button></div><button class="btn f ok" data-v="ok">Böyle olsun</button></div>`,
      on(v,f,p){const dr=()=>{$('svg g',p.el).innerHTML=st.n?dots(L,st.n,st.p||'ust'):'';$$('.nb',p.el).forEach(b=>b.classList.toggle('sel',b.dataset.v==='n'+st.n));$$('.pp .btn',p.el).forEach(b=>b.classList.toggle('sel',!!st.n&&b.dataset.v===st.p))};
        if(v[0]==='n'){st.n=+v[1];if(st.n&&!st.p)st.p='ust';dr();return}if(v==='ust'||v==='alt'){st.p=v;if(!st.n)st.n=1;dr();return}
        const h=$('.hint',p.el);if(st.n===null){h.innerHTML='Önce nokta sayısını seç.';return}
        if(st.n===L.num&&(!L.num||st.p===L.pos)){Snd.good();return 1}
        Snd.hint();const same=LET.find(q=>q.body===L.body&&q.num===st.n&&q.pos===st.p);h.innerHTML=(same?`Bu <b>${same.n}</b> oldu. `:'')+L.desc}})===null)return;
    // 3 biçimler
    const F=L.f,el0=L.id==='elif';
    if(await this.card({L,step:2,h:`${IYE[i]} biçimleri`,html:`<p>${el0?'Elif kendinden sonraki harfe bağlanmaz. Yalnızca önündeki harfin elini tutar.':'Kelime içinde harfler birbirine bağlanır. Harfin biçimi biraz değişir, noktası değişmez.'}</p><div class="forms"><div><span class="ar">${F.bas}</span><b>Başta</b></div><div><span class="ar">${F.orta}</span><b>Ortada</b></div><div><span class="ar">${F.son}</span><b>Sonda</b></div></div><p class="tip">Kur'an yazısı sağdan sola okunur.</p><button class="btn f" data-v="1">Devam</button>`})===null)return;
    // 4 biçimi bul
    const ask=el0?[['bas','kelimenin başındaki']].concat([['son','kelimenin sonundaki']]):shuffle([['bas','kelimenin başındaki'],['orta','kelimenin ortasındaki'],['son','kelimenin sonundaki']]).slice(0,2);
    for(const [k,t] of ask){const op=shuffle(el0?['bas','son']:['bas','orta','son']);
      const why={bas:el0?'Başta tek başına durur.':'Başta, yalnızca soluna doğru bağlanır.',orta:'Ortada iki yanından da bağlanır.',son:'Sonda, yalnızca sağından bağlanır.'};
      if(await this.pickCard(L,3,`${IYE[i]} ${t} biçimi hangisi?`,op.map(o=>({h:F[o],ok:o===k,m:why[k]})))===null)return}
    // 5 bul
    for(let r=0;r<3;r++)if(await this.find(i,4,r===2)===null)return;
    Srs.add('h:'+L.id);if(isNew){S.let++;Save.rollDay();S.day.n++;Save.write();Snd.lamp();await this.card({L,step:5,h:'Kandil yandı',html:`<div class="big ar lit">${L.c}</div><h2>${L.n} harfini öğrendin</h2><p>${S.let<5?`Sırada <b>${LET[S.let].n}</b> var. İstersen bugün burada dur; harfler acele etmez.`:'İlk beş harfin hepsi tamam. Maşallah!'}</p><button class="btn f" data-v="1">Mektebe dön</button>`});await Day.maybe()}
    else{Save.write();toast('Tekrar ettin, ne güzel.')}},
  pickCard(L,step,q,ops){return this.card({L,step,h:'Bul',html:`<h2>${q}</h2><div class="forms pick">${ops.map((o,i)=>`<button class="f ar" data-v="${i}">${o.h}</button>`).join('')}</div><p class="hint">&nbsp;</p>`,on(v,f,p){const o=ops[+v];if(o.ok){Snd.good();return 1}Snd.hint();f.classList.add('soft');$('.hint',p.el).innerHTML=(typeof o.w==='string'?o.w+' ':'')+(o.m||ops.find(z=>z.ok).m);UI.focus(f)}})},
  find(i,step,form){const L=LET[i],pool=shuffle(LET.filter(q=>q!==L)),near=pool.filter(q=>q.body===L.body),o=[L,...(near.concat(pool.filter(q=>!near.includes(q)))).slice(0,2)];
    return this.pickCard(L,step,form?`Kelime başındaki <b>${L.n}</b> hangisi?`:`<b>${L.n}</b> hangisi?`,shuffle(o).map(q=>({h:form?q.f.bas:q.c,ok:q===L,w:`Bu <b>${q.n}</b>.`,m:L.desc})))}
};
