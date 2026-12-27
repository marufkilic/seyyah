'use strict';
/* En son yüklenir: gezilen şehirleri bellekten bırakır, takılmaya karşı korur, oyunu başlatır.
   Yeni şehir dosyaları bundan önce eklenir. */

/* ---------- Yükleniyor yazısı ve kendiliğinden yeniden açma ---------- */
{const d=document.createElement('div');d.id='yukle';d.hidden=true;d.style.cssText='position:absolute;left:50%;bottom:150px;transform:translateX(-50%);background:rgba(18,42,52,.94);color:#fff;border-radius:40px;padding:16px 44px;font-size:38px;pointer-events:none';d.textContent='Yükleniyor…';$('#stage').appendChild(d)}
/* kurulmamış yere girmeden önce yazıyı göster ve ekranın çizilmesini bekle */
U3.yukle=async function(id){if(!this.hazir||!this.yer[id]||this.yer[id].sc||this.simdi===id)return;this.yukL=1;$('#yukle').hidden=false;await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))};
U3.yenile=function(){if(this.yen)return;this.yen=1;const k='seyyahYenile',n=+sessionStorage.getItem(k)||0;const d=document.createElement('div');d.style.cssText='position:absolute;inset:0;z-index:50;background:#0f2832;color:#fff;font-size:44px;display:flex;align-items:center;justify-content:center;text-align:center';
  if(n>=2){sessionStorage.removeItem(k);this.sorun();return}d.innerHTML='Oyun biraz yoruldu.<br>Kaldığın yerden yeniden açılıyor…';$('#stage').appendChild(d);sessionStorage.setItem(k,n+1);setTimeout(()=>location.reload(),2500)};
/* Kendiliğinden düzelmeyen hata: çocuk takılı kalmasın, iki düğmeden biriyle devam etsin. Alttaki küçük yazı bana iletmek için. */
U3.sorun=function(e){if(document.getElementById('inmedi'))return;const git=()=>location.replace(location.pathname);
  ENGEL('Küçük bir sorun çıktı.<br>Biten görevlerin ve altınların duruyor.',[['Yeniden aç',git],['İstanbul’a dön',()=>{S.scene=S.port='istanbul';Save.write();git()}]]);
  const p=document.createElement('p'),y=e&&/([\w-]+\.js)[^:]*:(\d+)/.exec(e.stack||'');p.style.cssText='font-size:20px;opacity:.6;max-width:80%';p.textContent=[this.simdi,Q&&Q.id,e?String(e.message||e).slice(0,140):'bekleme',y?y[1]+':'+y[2]:''].filter(Boolean).join(' · ');document.getElementById('inmedi').appendChild(p)};

/* ---------- Eski şehirleri bırak: İstanbul, bulunulan yer ve bir önceki kalır ---------- */
/* gökyüzü ve geniş yer yüzeyleri en son boyanır: önlerindeki binaların kapattığı pikseller boşuna hesaplanmaz */
U3.sirala=function(sc){if(sc.sirali)return;sc.sirali=1;sc.traverse(m=>{if(!m.isMesh||m.isInstancedMesh||m.renderOrder||!m.geometry||[].concat(m.material).some(q=>q.transparent||!q.depthTest))return;const g=m.geometry;if(!g.boundingSphere)g.computeBoundingSphere();const r=g.boundingSphere.radius;m.renderOrder=r>300?2:r>45?1:0});this.gok.renderOrder=3};
{const AT=['sc','engel','duvar','agac','kisi','fr','ozelYer','cit'],L=[],kok=o=>{while(o.parent)o=o.parent;return o};
 /* Yavuz Selim'in ya da Pusula'nın üstünde duran eşya şehirle gitmez */
 const kalsin=v=>v.isMaterial||v.isTexture||(Array.isArray(v)?v.length>0&&v.every(q=>q&&q.isObject3D&&kok(q)===U3.sc):v.isObject3D&&kok(v)===U3.sc);
 U3.birak=function(id){const Y=this.yer[id];if(!Y||!Y.sc||id===this.simdi||id==='istanbul')return;const sc=Y.sc;
  sc.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.isInstancedMesh)o.dispose();for(const m of o.material?[].concat(o.material):[]){if(m===MAT||m===MATC||m===golgeMat)continue;for(const k in m)if(m[k]&&m[k].isTexture)m[k].dispose();m.dispose()}});
  golgeler.splice(0,golgeler.length,...golgeler.filter(m=>kok(m)!==sc));
  for(const k in Y.oz){const v=Y.oz[k];if(v&&(typeof v==='object'||typeof v==='function')&&this[k]===v&&!kalsin(v))delete this[k]}
  for(const k of AT)delete Y[k];for(const k of Object.keys(Y))if(Y.asil&&!Y.asil.includes(k))delete Y[k];delete Y.oz};
 const s=U3.sec;U3.sec=function(id){const d=this.simdi,Y=this.yer[id];if(!Y.sc&&!Y.asil){Y.asil=[];Y.asil=Object.keys(Y).concat('yuk','alan','sinir')}s.call(this,id);this.sirala(this.sc);this.yukL=0;if(d===id)return;this.kon=null;this.n=this.sure=this.kare=0;this.once3=null;
  for(const q of [d,id]){const i=L.indexOf(q);if(i>=0)L.splice(i,1);if(q!=='istanbul')L.unshift(q)}
  while(L.length>2)this.birak(L.pop())}}

/* ---------- Şehirden menüyle çıkınca müzik ve yarım bölüm kalmasın ---------- */
{const cikis=()=>{if(!U3.hazir)return;U3.mod=null;Ney.sus(1)};
 const e=Game.enter;Game.enter=function(id,at){if(!UCS.includes(id))cikis();return e.call(this,id,at)};
 const o=Title.open;Title.open=function(m){if(U3.hazir){cikis();U3.sec('istanbul');U3.kp=null}return o.call(this,m)}}

/* ---------- Baştan başla: 3D oyun İstanbul'dan, sıfırdan açılır ---------- */
{const r=Save.reset;Save.reset=function(){r.call(this);Object.assign(S,{scene:'istanbul',port:'istanbul',intro:1});this.write();if(U3.hazir)U3.gemiKur()};
 const o=Title.open;Title.open=function(m){const s=o.call(this,m),p=UI.top(),e=p&&$('[data-v=go]',p.el);if(!e||!U3.hazir)return s;const yol=!!(Object.keys(S.q).length||S.gold||S.let);e.textContent=yol?'Devam et':'Oyuna başla';if(!yol)return s;
  const b=document.createElement('button');b.className='btn f sec';b.dataset.v='yeni';b.textContent='Baştan başla';e.after(b);const f=p.onPress;
  p.onPress=function(v,x){if(v!=='yeni')return f.call(this,v,x);const q=UI.open({cls:'card menu',html:`<div class="cd"><h2>Baştan başlansın mı?</h2><p>Altınlar, görevler ve albümdeki fotoğraflar <b>silinir</b>. Geri alınamaz.</p><div class="ml"><button class="btn f" data-v="x">Vazgeç</button><button class="btn f sec warn" data-v="sil">Evet, baştan başla</button></div></div>`,onPress(k){q.close();if(k!=='sil')return;Save.reset();Title.open('Yeni bir yolculuk başlıyor!')},onB(){q.close()}})};return s}}

/* ---------- Sürüm yazısı ---------- */
const SURUM='2.0';
{const o=Title.open;Title.open=function(m){const s=o.call(this,m),p=UI.top();if(p&&U3.hazir){const e=document.createElement('div');e.textContent='Sürüm '+SURUM;e.style.cssText='position:absolute;right:48px;bottom:40px;font-size:28px;font-weight:bold;color:#fff;background:rgba(18,42,52,.6);border-radius:24px;padding:8px 24px;pointer-events:none';p.el.appendChild(e)}return s}}

/* ---------- Basılı tutulan çubuk yeni açılan pencerede seçim kaydırmasın ---------- */
{const o=UI.open;UI.open=function(p){if(Input._rep.d)Input._rep.t=Infinity;return o.call(this,p)}}

/* ---------- Uçuş bitince, şehir kurulurken yazı görünsün ---------- */
{const c=Game.draw;Game.draw=function(){c.call(this);const id=this.sc&&this.sc.id,u=(id==='ucus'||id==='yolculuk')&&S.port===Voy.to&&U3.hazir&&U3.yer[Voy.to]&&!U3.yer[Voy.to].sc,e=$('#yukle'),h=!(u||U3.yukL);if(e.hidden!==h)e.hidden=h}}

/* ---------- Sayfa gizlenince ses susar; kolla oynarken de ses açılır ---------- */
document.addEventListener('visibilitychange',()=>{const c=Snd.ctx;if(!c)return;if(document.hidden)c.suspend().catch(()=>{});else c.resume().catch(()=>{})});
{const f=Input.fire;Input.fire=function(a){if(document.getElementById('inmedi'))return;if(this.dev==='pad'&&!document.hidden&&(!Snd.ctx||Snd.ctx.state==='suspended'))Snd.unlock();return f.call(this,a)}}

/* ---------- Oyun iki sekmede açıksa arkadaki eski kaydı üstüne yazmasın ---------- */
{let eski=0;const w=Save.write;Save.write=function(){if(!eski)return w.call(this)};addEventListener('storage',e=>{if(e.key===KEY3&&document.hidden)eski=1});document.addEventListener('visibilitychange',()=>{if(eski&&!document.hidden)location.reload()})}

/* ---------- Görevin ortasında çıkan hata ya da bitmeyen bekleyiş ---------- */
{const r=Game.run;Game.run=function(fn){return r.call(this,async()=>{try{await fn()}catch(e){if(this.started)U3.sorun(e);throw e}})};
 let L=[],son=0,asili=0,o=0;const bak=e=>{if(!e||!e.stack||!/\/js\//.test(e.stack)||typeof DOMException!=='undefined'&&e instanceof DOMException)return;const t=Date.now();son=t;L=[...L.filter(q=>t-q<20000),t];if(L.length>2)U3.sorun(e)};
 addEventListener('error',e=>bak(e.error));addEventListener('unhandledrejection',e=>bak(e.reason));
 /* düğme de pencere de yokken oyun meşgul kalırsa: hatadan sonra 6 sn, yoksa 90 sn oyun süresi */
 U3.asiliBak=t=>{const dt=Math.min(.05,(t-o)/1000);o=t;if(!Game.busy||UI.top()||U3.mod||!Game.sc||!Game.sc.uc){asili=0;return}asili+=dt;if(asili>(U3.asiliMax||0))U3.asiliMax=asili;if(asili>(Date.now()-son<15000?6:90)){asili=0;U3.sorun()}}}

/* ---------- Tek bir hata oyunu dondurmasın ---------- */
{const l=Game.loop;let n=0;Game.loop=function(t){try{l(t);U3.asiliBak(t);n=0}catch(e){if(n++<3)console.error(e);if(n>120)U3.yenile();requestAnimationFrame(Game.loop)}}}

/* ================= BAŞLAT ================= */
if(U3.q.get('eski')!=='1')try{
  const yok=UCS.filter(id=>!SCN[id]||id!=='istanbul'&&!(U3.yer[id]&&U3.yer[id].kur));if(yok.length)throw new Error('eksik şehir: '+yok);
  U3.kur();U3.sirala(U3.sc);U3.hava(U3.yer.istanbul.hava);U3.gemiKur();if(U3.q.has('kalite'))U3.seviye(+U3.q.get('kalite'));else if(U3.hafif)U3.seviye(2);else if(/Tizen|Web0S|SmartTV|SMART-TV|BRAVIA|Android TV|HbbTV/i.test(navigator.userAgent))U3.seviye(1);
  let z=0;const cv=U3.r.domElement;cv.addEventListener('webglcontextlost',()=>{clearTimeout(z);z=setTimeout(()=>U3.yenile(),5000)});cv.addEventListener('webglcontextrestored',()=>clearTimeout(z));
  setTimeout(()=>sessionStorage.removeItem('seyyahYenile'),60000);
  /* internetsiz de açılsın: 3D dosyaları ilk ziyarette saklanır */
  if('serviceWorker' in navigator&&location.protocol.startsWith('http'))addEventListener('load',()=>navigator.serviceWorker.ready.then(()=>new Promise(r=>setTimeout(r,6000))).then(async()=>{if(!navigator.serviceWorker.controller)return;for(const u of [location.pathname,...[...document.scripts].map(s=>s.src).filter(Boolean)])if(!await caches.match(u,{ignoreSearch:!/\?v=/.test(u)}))await fetch(u)}).catch(()=>{}))
}catch(e){console.error(e);U3.hazir=false;ENGEL(U3.r?'Oyun açılırken bir sorun oldu.':'Bu tarayıcı 3D görüntüyü açamadı.',[['Yeniden dene',YENIDEN],['Oyunun düz hâlini aç',()=>{location.href='duz.html'}]])}
{const e=document.getElementById('acilis');if(e)e.remove()}
