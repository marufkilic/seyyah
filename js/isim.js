'use strict';
/* Oynayan çocuğun adı: ilk açılışta sorulur, S.ad'da yalnızca bu cihazda durur. Kayıt koduna girmez, hiçbir yere gönderilmez.
   Metinlerde ad hep AD() ile yazılır. Yalnız harf ve boşluk kabul edilir. */
const ADMAX=14,AD=()=>S.ad||'küçük seyyah',
 /* Elif'in, Ayşe'nin, Umut'un, Ömer'in */
 ADIN=(a=AD())=>{const u=(a.toLocaleLowerCase('tr').match(/[aeıioöuüâîû]/g)||['e']).pop();return a+'’'+(/[aeıioöuüâîû]$/i.test(a.toLocaleLowerCase('tr'))?'n':'')+({a:'ı','ı':'ı','â':'ı',e:'i',i:'i','î':'i',o:'u',u:'u','û':'u','ö':'ü','ü':'ü'})[u]+'n'};
Object.defineProperty(CAST.yavuz,'name',{get:AD,enumerable:true});

const Isim={
  TUS:'ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZ',
  duz:t=>[...String(t).normalize('NFC')].filter(c=>/[\p{L} ]/u.test(c)).join('').replace(/^ +/,'').replace(/ {2,}/g,' ').slice(0,ADMAX).toLocaleLowerCase('tr').replace(/(^| )(\S)/g,(m,a,b)=>a+b.toLocaleUpperCase('tr')),
  /* isim sorulmadan önceki kayıtlarda çocuk hep Yavuz Selim'di: adı hazır gelir, bir tuşla onaylanır */
  ilk(){if(S.ad)return S.ad;try{const j=JSON.parse(localStorage.getItem('seyyahYavuzSelim.deneme3d'));if(j&&j.ad)return this.duz(j.ad)}catch(e){}return S.ad===undefined&&(Object.keys(S.q).length||S.gold)?'Yavuz Selim':''},
  sor(bitti){let t=this.ilk();
    const p=UI.open({cls:'card menu',idle:true,html:`<div class="cd isim"><h2>Senin adın ne?</h2><div class="adk"></div><div class="adt">${[...this.TUS].map(c=>`<button class="f" data-v="+${c}">${c}</button>`).join('')}<button class="f" data-v="+ " aria-label="Boşluk">␣</button></div><div class="row"><button class="btn f" data-v="tamam">Tamam</button><button class="btn f sec" data-v="sil">${g('X')} Sil</button><button class="btn f sec" data-v="x">${g('B')} Geri</button></div></div>`,
      onPress(v){if(v==='x')return this.onB();if(v==='sil')return sil();if(v==='tamam')return tamam();ekle(v[1])},onAct(a){if(a==='X'){sil();return true}},onB(){p.close()},onClose(){removeEventListener('keydown',tus,true)}}),
    ciz=()=>{$('#toast').classList.remove('show');$('.adk',p.el).innerHTML=(t?t.replace(/ $/,'&nbsp;'):'')+'<i></i>'},odak=()=>UI.focus($('[data-v=tamam]',p.el)),
    ekle=c=>{if(t.length>=ADMAX)return toast('Bu kadar harf yeter. Kısa adını yazabilirsin.');t=this.duz(t+c);ciz()},sil=()=>{t=t.slice(0,-1);ciz()},
    tamam=()=>{const a=t.trim();if(!a){Snd.hint();toast('Önce adını yaz.');return}S.ad=a;Save.write();p.close();bitti&&bitti()},
    /* klavyeyle yazma: harfler yön tuşu sayılmasın */
    tus=e=>{if(UI.top()!==p||e.ctrlKey||e.metaKey||e.altKey)return;const harf=e.key.length===1&&/[\p{L} ]/u.test(e.key);if(!harf&&e.key!=='Backspace')return;e.preventDefault();e.stopImmediatePropagation();Input.setDev('key');if(harf){ekle(e.key);odak()}else sil()};
    addEventListener('keydown',tus,true);ciz();if(t)odak()}};

/* açılışta çocuğun adı büyük yazılır; uzun ad küçülür */
{const o=Title.open;Title.open=function(m){const s=o.call(this,m),p=UI.top(),h=p&&$('h1',p.el);if(h){h.style.whiteSpace='nowrap';const k=h.scrollWidth;if(k>760)h.style.fontSize=Math.floor(112*750/k)+'px'}return s}}
/* veli ekranından değiştirilir */
{const o=Parent.open;Parent.open=function(){const r=o.apply(this,arguments),p=UI.top();if(!p||!p.el.classList.contains('parent'))return r;const d=$('[data-v=harf]',p.el).parentNode,b=document.createElement('button');b.className='btn f sec';b.dataset.v='isim';const yaz=()=>b.textContent=S.ad?'Adı: '+S.ad:'Çocuğun adı';yaz();d.appendChild(b);
  const f=p.onPress;p.onPress=function(v,x){return v==='isim'?Isim.sor(()=>{yaz();if(!Game.started){p.close();Title.open()}}):f.call(this,v,x)};return r}}
{const st=document.createElement('style');st.textContent=`.cd.isim{width:1400px;max-width:none}.adk{font-size:76px;font-weight:bold;line-height:1.2;min-height:112px;text-align:center;background:#fff;border-radius:18px;padding:10px;margin:14px 0 20px;color:#172a33;white-space:nowrap}.adk i{display:inline-block;width:5px;height:66px;margin-left:6px;vertical-align:-8px;background:#f2a93b}.adt{display:grid;grid-template-columns:repeat(10,1fr);gap:12px}.adt .f{font:inherit;font-weight:bold;font-size:44px;line-height:1;height:86px;border:0;border-radius:16px;background:#efe0bd;color:#172a33;cursor:pointer}.adt .f.on{background:#f2a93b;outline:5px solid #172a33}.isim .row{display:flex;gap:20px;justify-content:center;margin-top:22px}`;document.head.appendChild(st)}
