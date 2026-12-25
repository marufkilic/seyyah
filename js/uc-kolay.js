'use strict';
/* 6-10 yaş için kolaylık: büyüyen yardım, gidilecek yer ilk sırada, sade menü, soru düzeyi.
   S.kolay: 1 = kolay sorular (6-7 yaş), 0 = biraz zor (8-10 yaş) */

/* ---------- Yanlış seçenek, soru yeniden gelince silikleşir; geriye doğrusu kalır ---------- */
{const c0=choose,ad=x=>typeof x==='object'?x.en:String(x);let son=null;
 for(const [k,f] of [['hint',()=>{if(son)son.yan=1}],['good',()=>{son=null}],['fanfare',()=>{son=null}]]){const o=Snd[k];Snd[k]=function(...a){f();return o.apply(this,a)}}
 choose=async function(who,m,opts,o){const key=opts.map(ad).sort().join('|'),y=son&&son.yan&&son.key===key&&son.Q===Q&&son.y.length<opts.length&&!(o&&o.back)?son.y:[];son=null;const p=c0(who,m,opts,o),t=UI.top();
  if(y.length){$$('.opt',t.el).forEach((e,i)=>{if(y.includes(ad(opts[i]))){e.classList.remove('f');e.classList.add('soluk')}});UI.focus($('.opt.f',t.el))}
  const r=await p;if(r>=0)son={key,Q,y:[...y,ad(opts[r])],yan:0};return r}}

/* ---------- Yolculuk listesi: önerilen yer başta, bitenler işaretli ---------- */
const YERAD={istanbul:'İstanbul',mekke:'Mekke',mina:'Mina',mualla:'Cennetü’l-Muallâ',arafat:'Arafat',hira:'Hira',medine:'Medine',uhud:'Uhud',kuba:'Kuba',kibleteyn:'Kıbleteyn',semerkant:'Semerkant',tokyo:'Tokyo',bagdat:'Bağdat',kudus:'Kudüs',elhalil:'El Halil',gazze:'Gazze',sam:'Şam',endulus:'Endülüs',elhamra:'Elhamra',kasgar:'Kaşgar',arakan:'Arakan',turkistan:'Türkistan',baykonur:'Baykonur',tanri:'Tanrı Dağları'};
const isYeri=id=>MSIRA.includes(id)?mYer(id):MEDSIRA.includes(id)?MEDYER[id]||'medine':SIRA.includes(id)?'istanbul':Object.keys(CITYQ).find(k=>U3.yer[k]&&CITYQ[k].includes(id));
const yerBitti=y=>{const L=Object.keys(QUESTS).filter(k=>{const i=isYeri(k);return i===y||y==='baykonur'&&i==='ay'});return L.length>0&&L.every(k=>S.q[k])};
const oneri=()=>{const id=siradaki();if(Q){const y=isYeri(Q.id);return y&&y!==U3.simdi?YERAD[y]||null:null}if(id&&U3.kisi[VEREN[id]])return null;const Y=U3.yer[U3.simdi],s=String(typeof Y.yolda==='function'?Y.yolda(id):Y.yolda||''),m=/^(.+)’\S+ (?:gitmek|dönmek|uçmak)/.exec(s);return m?m[1]:null};
const yolYer=l=>Object.keys(YERAD).find(k=>l.includes(YERAD[k])||k==='endulus'&&l.includes('Kurtuba'));
const yolBit=q=>q[1].L?q[1].L.every(yolBit):yerBitti(yolYer(q[0]));
function yolSec(L){const r=oneri(),uy=q=>!!r&&(q[0].includes(r)||!!q[1].L&&q[1].L.some(uy)),i=L.findIndex(uy);return(i<0?L:[L[i],...L.filter((_,k)=>k!==i)]).map((q,k)=>[`${q[0]}${i>=0&&!k?' <i class="git">!</i>':yolBit(q)?' <i class="bitti">✓</i>':''}`,q[1]])}

/* ---------- Pusula küçük oyunların içinde de yardım eder ---------- */
{const h0=hud;hud=function(){h0();if(U3.mod&&U3.mod.ipucu&&!U3.mod.dondu)$('#hints').insertAdjacentHTML('beforeend',`<span>${g('X')} Yardım</span>`)};
 const a0=Game.action;let z=0;Game.action=function(k){if(k==='X'&&U3.mod&&!U3.mod.dondu&&!UI.top()&&this.sc&&this.sc.uc){Snd.tone(520,0,.16,.06,'triangle',860);U3.pus.sev=1.4;const m=U3.mod,e=$('#goal'),s=m.yardim&&m.yardim();e.classList.remove('bak');void e.offsetWidth;e.classList.add('bak');clearTimeout(z);z=setTimeout(()=>e.classList.remove('bak'),2600);if(s)toast(s,3600);return true}return a0.call(this,k)}}

/* ---------- Mola menüsü: az düğme, gerisi "Diğer" altında ---------- */
const DUZEY=()=>`Sorular: <b>${S.kolay?'kolay':'biraz zor'}</b>`;
function digerMenu(){const p=UI.open({cls:'card menu',idle:true,html:`<div class="cd"><h2>Diğer</h2><div class="ml"><button class="btn f" data-v="duz">${DUZEY()}</button><button class="btn f sec" data-v="how">Nasıl oynanır?</button><button class="btn f sec" data-v="full">Tam ekran aç / kapat</button><button class="btn f sec" data-v="veli">Veli ekranı</button><button class="btn f sec" data-v="iki">2D oyunu aç</button><button class="btn f sec" data-v="x">${g('B')} Geri</button></div></div>`,
  onPress(v,e){if(v==='duz'){S.kolay=S.kolay?0:1;Save.write();e.innerHTML=DUZEY();return}if(v==='how')return Menu.how();if(v==='full')return fullscreen();if(v==='veli')return Parent.open();if(v==='iki'){Save.write();location.href='duz.html';return}p.close()},onB(){p.close()}})}
{const m=Menu.pause;Menu.pause=function(){m.call(this);const p=UI.top();if(!p||!Game.sc||!Game.sc.uc)return;for(const k of ['how','full','veli']){const e=$(`[data-v=${k}]`,p.el);if(e)e.remove()}const s=$('[data-v=quit]',p.el),b=document.createElement('button');b.className='btn f sec';b.dataset.v='dig';b.textContent='Diğer';s.before(b);p.el.classList.remove('cok');const f=p.onPress;p.onPress=function(v,q){return v==='dig'?digerMenu():f.call(this,v,q)}}}

/* ---------- Ana ekran: 3D oyundan çıkaran düğme yok; yeni oyunda soru düzeyi seçilir ---------- */
{const o=Title.open;Title.open=function(m){const s=o.call(this,m),p=UI.top(),e=p&&$('[data-v=uc]',p.el);if(!U3.hazir||!e)return s;e.remove();const f=p.onPress;
 p.onPress=function(v,x){if(v!=='go'||S.kolay!==undefined||Object.keys(S.q).length)return f.call(this,v,x);Snd.unlock();const q=UI.open({cls:'card menu',html:`<div class="cd"><h2>Sorular nasıl olsun?</h2><p>Sonra menüden değiştirebilirsin.</p><div class="ml"><button class="btn f" data-v="1">🌱 Kolay <small>6-7 yaş</small></button><button class="btn f sec" data-v="0">🌳 Biraz zor <small>8-10 yaş</small></button></div></div>`,onPress(k){S.kolay=+k;Save.write();q.close();f.call(p,v,x)},onB(){q.close()}})};return s}}

{const st=document.createElement('style');st.textContent=`.btn.opt.soluk{opacity:.32;text-decoration:line-through;pointer-events:none}.opt i.git,.opt i.bitti{font-style:normal;font-weight:bold;display:inline-block;margin-left:14px}.opt i.git{background:#f2a93b;color:#172a33;border-radius:50%;width:46px;height:46px;line-height:46px;text-align:center}.opt i.bitti{color:#2f7d4a}
body.uc #hints{font-size:32px;gap:30px}body.uc #goal>b{font-size:32px}#goal.bak{animation:bak .65s ease-in-out 4}@keyframes bak{50%{transform:scale(1.07);box-shadow:0 0 0 10px #ffcf4a}}#goal{transform-origin:0 0}.menu .btn small{font-size:.75em;opacity:.8}`;document.head.appendChild(st)}
