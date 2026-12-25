// isim: ilk acilista sorulur, klavye/kol/fareyle yazilir, metinlerde gecer, koda girmez, eski kayitta hazir gelir
import {ac,w} from './lib.mjs';setTimeout(()=>{console.log('ZAMAN');process.exit(1)},75000);
const P=+process.argv[2],o=await ac(P,{sehir:'istanbul',ad:''}),{ev,s,foto,tus,fare}=o;let kotu=0;const de=(a,x,n='')=>{console.log(x?'TAMAM':'HATA',a,n);if(!x)kotu=1};
const A=()=>ev("Game.action('A');0"),yazili=()=>ev("($('.adk',UI.top().el)||{}).textContent"),harf=c=>s('Input.dispatchKeyEvent',{type:'keyDown',key:c,code:/[a-z]/i.test(c)&&c.length===1?'Key'+c.toUpperCase():c===' '?'Space':c});
de('ekler',await ev("['Elif','Ayşe','Umut','Ömer','Ali','Zeynep','Gül','Yavuz Selim','Nur','Ayla','Işıl','Musa','Ege'].map(a=>ADIN(a)).join()")==="Elif’in,Ayşe’nin,Umut’un,Ömer’in,Ali’nin,Zeynep’in,Gül’ün,Yavuz Selim’in,Nur’un,Ayla’nın,Işıl’ın,Musa’nın,Ege’nin",await ev("['Umut','Işıl'].map(a=>ADIN(a)).join()"));
de('acilista ad yok',await ev("$('h1',UI.top().el).textContent")==='Seyyah');await A();await w(300);de('sordu, bos',await yazili()===''&&!await ev('Game.started'));await foto('isim_bos');
await ev("UI.focus($('[data-v=tamam]',UI.top().el))");await A();await w(100);de('bossa gecmez',await ev("!Game.started&&!!$('.isim')"));
for(const c of 'wasd elif<1')await harf(c);de('klavye, yalniz harf',await yazili()==='Wasd Elif',await yazili());for(let i=0;i<9;i++)await harf('Backspace');await harf(' ');
for(const c of 'ıişık')await harf(c);de('Turkce harf',await yazili()==='Iişık',await yazili());for(let i=0;i<5;i++)await harf('Backspace');
for(const c of 'ELİF'){await ev(`UI.focus($('[data-v="+${c}"]',UI.top().el))`);await A()}de('kolla',await yazili()==='Elif',await yazili());await ev("Game.action('X');0");de('kolla sil',await yazili()==='Eli');
const r=JSON.parse(await ev(`JSON.stringify((b=>[b.x+b.width/2,b.y+b.height/2])($('[data-v="+F"]',UI.top().el).getBoundingClientRect()))`));await fare(...r);await w(100);de('fareyle',await yazili()==='Elif',await yazili());await foto('isim_dolu');
de('hepsine yon tusuyla gidilir',await ev("(()=>{const p=UI.top(),its=UI.items(),G=new Set([its[0]]),K=[its[0]];while(K.length){const e=K.pop();for(const d of['up','down','left','right']){UI.focus(e);UI.nav(d);if(!G.has(p.f)){G.add(p.f);K.push(p.f)}}}return G.size===its.length})()"));
await ev("UI.focus($('[data-v=tamam]',UI.top().el))");await A();await w(1500);de('oyun basladi, kaydedildi',await ev("Game.started&&JSON.parse(localStorage.getItem(KEY3)).ad==='Elif'"));
de('kodda ad yok',await ev("(()=>{const a=Yedek.yaz(S),e=S.ad;S.ad='Baska';const b=Yedek.yaz(S);S.ad=e;return a===b})()"));
await ev("introTalk();0");await w(500);de('konusmada',(await ev("UI.top().el.textContent")).includes('Merhaba Elif!'));await ev("UI.st.slice().forEach(p=>p.close());Game.busy=false;Menu.book();0");await w(300);console.log(await ev("$('h2',UI.top().el).textContent"));de('defterde',await ev("/Elif’in seyahat defteri/.test(UI.top().el.textContent)"));
de('mektupta',await ev("S.mek={gazze:{c:0,n:1}};const mt=Mektup.metin('gazze');delete S.mek;/Seni çok seven Elif/.test(mt)"));
await ev("UI.st.slice().forEach(p=>p.close());Game.busy=false;Title.open();0");await w(300);de('acilista ad',await ev("$('h1',UI.top().el).textContent")==='SeyyahElif');await foto('isim_acilis');
for(const a of ['Abdurrahman Can','Muhammed Mumin'])de('uzun ad sigar',await ev(`S.ad=Isim.duz('${a}');Title.open();$('h1',UI.top().el).scrollWidth<=762`),await ev('S.ad'));await foto('isim_uzun');
await ev("S.gold=5;Parent.open();0");await w(300);de('veli ekrani sigar',await ev("(()=>{const r=$('[data-v=isim]',UI.top().el).getBoundingClientRect(),q=$('[data-v=harf]',UI.top().el).getBoundingClientRect();return Math.abs(r.top-q.top)<4&&$('.pg',UI.top().el).scrollHeight<=1082})()"));await foto('isim_veli');
await ev("UI.top().onPress('isim');0");await w(200);de('degistirirken eski ad',await yazili()==='Muhammed Mumin');await foto('isim_uzun2');
// isimsiz eski kayit: hazir gelir; kod yuklenen yeni cihaz: hazir gelmez; bastan basla: yeniden sorar
await ev("delete S.ad;S.q['ist-kule']=1;Save.write();location.reload();0").catch(()=>0);await w(4000);await A();await w(300);de('eski kayitta Yavuz Selim hazir',await yazili()==='Yavuz Selim'&&await ev("UI.top().f.dataset.v")==='tamam');await A();await w(1200);de('tek tusla devam',await ev("Game.started&&S.ad==='Yavuz Selim'&&S.gold===5"));
await ev("Yedek.yukle(Yedek.oku(Yedek.yaz(S)));0").catch(()=>0);await w(4000);de('kod yuklenince ad kalir',await ev("S.ad==='Yavuz Selim'"));
await ev("S=fresh();localStorage.clear();const k=Yedek.oku(Yedek.yaz({...fresh(),gold:9}));Yedek.yukle(k);0").catch(()=>0);await w(4000);await A();await w(300);if(await ev("!$('.isim')")){await A();await w(400)}de('yeni cihazda kod: bos sorar',await yazili()==='');
await ev("S.ad='Elif';Save.reset();0");de('bastan baslayinca sorar',await ev("!S.ad"));if(o.err.length)kotu=1;await o.bitir(kotu);
