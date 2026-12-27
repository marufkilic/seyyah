'use strict';
/* Kaydın yedeği: ilerleme 34 harflik bir koda sığar (mektuplardan önceki 28 harfli kodlar da okunur); veli ekranından alınır, başka cihazda yazılır.
   LİSTELERİN SIRASI DEĞİŞMEZ. Yeni görev YGOREV'in SONUNA eklenir; eski kodlar böylece çalışmaya devam eder.
   Kodda ad ya da kişisel bilgi yoktur. Kelime tekrarları koda girmez, biten görevlerden yeniden kurulur. */
const YGOREV='ist-bayrak,ist-harita,ist-kule,ist-simit,ist-ingilizce,lon-bayrak,lon-harita,lon-kopru,lon-sira,lon-ingilizce,mek-tavaf,mek-say,mek-namaz,mek-sadaka,mek-zemzem,mek-bes,mek-besmele,mek-tas,mek-gayret,mek-mualla,med-ravza,med-deve,med-emin,ist-yasli,ist-cop,sem-yildiz,sem-kagit,tok-saat,tok-selam,bag-kitap,bag-kufa,kud-cini,kud-zeytin,kud-kible,hal-sofra,gaz-ucurtma,gaz-yardim,sam-dondurma,sam-cami,sam-sifa,sam-tren,end-kemer,end-ucus,end-su,end-yazi,kas-ipek,kas-sozluk,kas-fener,ara-cati,ara-pirinc,ara-kamp,tur-otag,tur-kasik,tur-kazan,ay-roket,ay-zipla,ay-evre,tan-dost,tan-kuzu,tan-foto,arf-cadir,arf-dua,hir-oku,uhu-soz,uhu-selam,kub-ayak,kub-namaz,kib-yon'.split(','),
 YKIYAFET='medine,semerkant,tokyo,bagdat,kudus,sam,endulus,kasgar,arakan,turkistan,tanri'.split(','),YGEMI='yelken,fener,flama,boya,minder,pruva'.split(','),
 YHARF='0123456789ABCDEFGHJKMNPQRSTVWXYZ'; // I, L, O, U yok: 1 ve 0 ile karışmasın

const Yedek={
  /* harf başına 5 bit: sürüm, ilerleme, 4 harf sağlama */
  sag(s){let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619)>>>0;h=(h^h>>>15)>>>0;return[0,5,10,15].map(k=>YHARF[h>>>k&31]).join('')},
  yaz(s){let b='';const e=(v,n)=>{b+=clamp(Math.floor(+v||0),0,2**n-1).toString(2).padStart(n,'0')},var1=(o,L)=>L.forEach(k=>e(o&&o[k]?1:0,1));
    e(s.gold,15);e(s.let,3);e(s.sad,3);e(s.kolay===undefined?0:s.kolay?2:1,2);var1(s.up,YGEMI);e(s.saat?1:0,1);e(s.bes?1:0,1);e(YKIYAFET.indexOf(s.giy)+1,4);var1(s.kiy,YKIYAFET);MEKYER.forEach(y=>e(s.mek&&s.mek[y]?s.mek[y].c+1:0,2));e(s.sofra?1:0,1);var1(s.q,YGOREV);
    let r='2';for(let i=0;i<b.length;i+=5)r+=YHARF[parseInt(b.slice(i,i+5).padEnd(5,'0'),2)];return r+this.sag(r)},
  temiz:t=>[...String(t).toUpperCase().replace(/[İIıL]/g,'1').replace(/O/g,'0')].filter(c=>YHARF.includes(c)).join(''),
  oku(t){const k=this.temiz(t),r=k.slice(0,-4);if(k.length<15||!/[12]/.test(r[0])||this.sag(r)!==k.slice(-4))return null;
    const b=[...r.slice(1)].map(c=>YHARF.indexOf(c).toString(2).padStart(5,'0')).join('');let i=0;const al=n=>parseInt(b.slice(i,i+=n)||'0',2)||0,var1=L=>{const o={};for(const k of L)if(al(1))o[k]=1;return o};
    const s={...fresh(),intro:1,scene:'istanbul',port:'istanbul',gold:al(15),let:Math.min(al(3),LET.length),sad:al(3)},z=al(2);if(z)s.kolay=z-1;s.up=var1(YGEMI);if(al(1))s.saat=1;if(al(1))s.bes=1;const g=al(4);s.kiy=var1(YKIYAFET);if(g&&s.kiy[YKIYAFET[g-1]])s.giy=YKIYAFET[g-1];if(r[0]==='2'){let n=0;for(const y of MEKYER){const c=al(2);if(c){s.mek=s.mek||{};s.mek[y]={c:c-1,n:++n}}}if(al(1))s.sofra=1}s.q=var1(YGOREV);
    if(Object.keys(s.q).length)s.pus3=1;for(const k in s.q){const y=QUESTS[k]&&isYeri(k);if(y)s['v_'+y]=1}return s},
  parca:k=>(k.match(/.{1,4}/g)||[]).join('-'),
  yukle(s){const set=S.set,o=S;S={...s,set,ad:o.ad||''};for(const k in S.q)if(QUESTS[k])(QUESTS[k].learn||[]).forEach(w=>Srs.add(w));Save.write();if(!Save.ok){S=o;toast('Bu tarayıcı kayıt tutamıyor. Gizli pencere olabilir.');return false}location.replace(location.pathname);return true},

  goster(){const k=this.yaz(S),p=UI.open({cls:'card menu',idle:true,html:`<div class="cd yd"><h2>Kaydın kodu</h2><p>Telefonla <b>fotoğrafını çekin</b> ya da yazın. Kayıt silinirse veya başka cihazda bu kodla devam edilir.</p><div class="kod">${this.parca(k)}</div><p>${Object.keys(S.q).length} görev, ${S.gold} altın. Yeni görevlerden sonra kod değişir, <b>yenisini alın</b>. Albüm fotoğrafları koda girmez.</p><div class="row"><button class="btn f" data-v="x">Tamam</button>${navigator.clipboard?'<button class="btn f sec" data-v="k">Kopyala</button>':''}</div></div>`,
    async onPress(v){if(v==='k'){try{await navigator.clipboard.writeText(Yedek.parca(k));toast('Kod kopyalandı.')}catch(e){toast('Kopyalanamadı. Fotoğrafını çekin.')}return}p.close()},onB(){p.close()}})},

  gir(){let t='';const N2=this.yaz(fresh()).length;let N=N2;const p=UI.open({cls:'card menu',idle:true,html:`<div class="cd yd"><h2>Kodu yazın</h2><div class="kod"></div><div class="tus">${[...YHARF].map(c=>`<button class="f" data-v="${c}">${c}</button>`).join('')}</div><div class="row"><button class="btn f" data-v="tamam">Tamam</button><button class="btn f sec" data-v="sil">${g('X')} Sil</button><button class="btn f sec" data-v="x">${g('B')} Vazgeç</button></div></div>`,
      onPress(v){if(v==='x')return this.onB();if(v==='sil')return sil();if(v==='tamam')return tamam();ekle(v)},onAct(a){if(a==='X'){sil();return true}},onB(){p.close()},onClose(){removeEventListener('keydown',tus,true);removeEventListener('paste',yap,true)}}),
    ciz=()=>{N=t[0]==='1'?28:N2;$('.kod',p.el).innerHTML=this.parca(t.padEnd(N,'·')).replace(/·/g,'<i>·</i>')},odak=()=>UI.focus($('[data-v=tamam]',p.el)),
    ekle=c=>{if(t.length>=N)return;t+=c;ciz();if(t.length===N)odak()},sil=()=>{t=t.slice(0,-1);ciz()},
    tamam=()=>{if(t.length<N){toast(`${N-t.length} harf eksik.`);return}const s=this.oku(t);if(!s){toast('Kodda bir yanlış var. Harfleri tek tek karşılaştırın.',4200);return}
      const say=q=>`${Object.keys(q.q).length} görev, ${q.gold} altın`,q=UI.open({cls:'card menu',idle:true,html:`<div class="cd"><h2>Bu kayıt yüklensin mi?</h2><p>Koddaki kayıt: <b>${say(s)}</b><br>Bu cihazdaki kayıt: ${say(S)}</p><p>Bu cihazdaki kayıt <b>silinir</b>, yerine koddaki gelir.</p><div class="ml"><button class="btn f" data-v="e">Evet, yükle</button><button class="btn f sec" data-v="x">Vazgeç</button></div></div>`,onPress(v){if(v==='e'&&Yedek.yukle(s))return;q.close()},onB(){q.close()}})},
    /* klavyeyle yazma: harfler yön tuşu sayılmasın */
    tus=e=>{if(UI.top()!==p||e.ctrlKey||e.metaKey||e.altKey)return;const c=e.key==='Backspace'?'':e.key.length===1&&e.key!==' '?this.temiz(e.key):null;if(c===null)return;e.preventDefault();e.stopImmediatePropagation();Input.setDev('key');if(c){ekle(c);odak()}else if(e.key==='Backspace')sil()},
    yap=e=>{if(UI.top()!==p)return;e.preventDefault();t=this.temiz(e.clipboardData.getData('text')).slice(0,N2);ciz();t=t.slice(0,N);odak()};
    addEventListener('keydown',tus,true);addEventListener('paste',yap,true);ciz()}};

/* veli ekranına iki düğme */
{const o=Parent.open;Parent.open=function(){const r=o.apply(this,arguments),p=UI.top();if(!U3.hazir||!p||!p.el.classList.contains('parent'))return r;const s=$('.stat',p.el),d=document.createElement('div');d.className='row';d.innerHTML='<button class="btn f sec" data-v="yedek">Kaydın kodunu al</button><button class="btn f sec" data-v="kod">Kod ile yükle</button>';s.after(d);
  const L=$$('li',p.el).pop();if(L)L.innerHTML='İlerleme bu tarayıcıda saklanır, silinebilir. <b>Arada bir kaydın kodunu alın.</b>';
  const f=p.onPress;p.onPress=function(v,x){return v==='yedek'?Yedek.goster():v==='kod'?Yedek.gir():f.call(this,v,x)};return r}}
{const st=document.createElement('style');st.textContent=`.ov.parent{overflow-y:auto}.parent .pg{padding:14px 96px 6px}.parent .pg p,.parent .pg li{font-size:26px;line-height:1.28}.parent .pg ul{margin:6px 0}.parent .pg .row{margin-top:10px}.parent .pg .row .btn{min-height:58px;padding:2px 28px}.cd.yd{width:1500px;max-width:none}.yd p{white-space:normal}.yd .kod{font:bold 50px/1.3 ui-monospace,Menlo,Consolas,monospace;letter-spacing:0;white-space:nowrap;text-align:center;background:#fff;border-radius:18px;padding:18px 10px;margin:18px 0;color:#172a33}.yd .kod i{font-style:normal;opacity:.35}.yd .row{display:flex;gap:20px;justify-content:center;margin-top:18px}.tus{display:grid;grid-template-columns:repeat(8,1fr);gap:12px}.tus .f{font:bold 40px/1 ui-monospace,Menlo,Consolas,monospace;height:76px;border:0;border-radius:16px;background:#efe0bd;color:#172a33;cursor:pointer}.tus .f.on{background:#f2a93b;outline:5px solid #172a33}`;document.head.appendChild(st)}
