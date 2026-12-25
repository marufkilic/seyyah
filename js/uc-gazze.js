'use strict';
/* Gazze: önce eski güzel günler, sonra kısa film, sonra yardım. Aynı yerin iki hâli vardır: U3.gd 0 eski, 1 sonrası.
   Yunus ve Adem hayalîdir, anlatılan gerçektir. Kan ve ölü beden gösterilmez, ışık yanıp sönmez. Deniz batıdadır (-x). */
const GAZSIRA=['gaz-ucurtma','gaz-yardim'],DURAKG=[16.4,6.6],KOLI=[-7.4,-3.4];
Object.assign(VEREN,{'gaz-ucurtma':'yunus','gaz-yardim':'yunus'});
CITYQ.gazze=GAZSIRA;CITYN.gazze='GAZZE';
VAR.gazze='Gazze’nin yolu bugün <b>kapalı</b>. Biz onu Yunus’un <b>hatıralarında</b> gezeceğiz.';
Object.assign(QUESTS,{
 'gaz-ucurtma':{t:'Gazze’nin uçurtmaları',i:'🪁',iy:()=>'🤍 Adem’i unutmayacağız',learn:['b:ucurtma'],fact:'2011’de Gazzeli çocuklar, aynı anda 12.350 uçurtma uçurup dünya rekoru kırdı.'},
 'gaz-yardim':{t:'Adem’in uçurtması',i:'🤲',learn:['b:gazze'],fact:'Bir haksızlığı görünce susmayız. Yardım eder, dua eder, herkese anlatırız.'}});
Object.assign(FACTS,{
 'b:ucurtma':{q:'Gazzeli çocuklar 2011’de neyle dünya rekoru kırdı?',a:'Uçurtmayla',w:['Yüzmeyle','Koşuyla'],h:'Aynı anda 12.350 uçurtma uçurdular.'},
 'b:gazze':{q:'Gazze hangi denizin kıyısındadır?',a:'Akdeniz',w:['Karadeniz','Kızıldeniz'],h:'Gazze, Akdeniz kıyısındadır.'}});
Object.assign(CAST,{
 yunus:{name:'Yunus',kid:1,skin:'#d3a075',hair:'#241812',hs:'short',top:'#3f8fd0',pants:'#4c4a44'},
 yunusU:{name:'Yunus',kid:1,skin:'#d3a075',hair:'#241812',hs:'short',top:'#3f8fd0',pants:'#4c4a44',uz:1},
 adem:{name:'Adem',kid:1,skin:'#dcab7e',hair:'#3a2418',hs:'boy',top:'#d23b3b',pants:'#5b5246'},
 g0:{name:'Ümmü Ahmed',skin:'#d9aa80',hair:'#8fb0c4',hs:'scarf',top:'#3d5a72',pants:'#3d5a72',skirt:1},
 g1:{name:'Balıkçı Cemal',skin:'#b98256',hair:'#8d8a84',hs:'short',top:'#e0d8c4',pants:'#3a4d63',mous:1},
 g2:{name:'Selma',kid:1,skin:'#e3b488',hair:'#3a2418',hs:'long',top:'#e0a33a',pants:'#7a5a2a',skirt:1},
 g3:{name:'Hemşire Rim',skin:'#d3a075',hair:'#f4f4f0',hs:'scarf',top:'#6fb7b0',pants:'#6fb7b0',skirt:1}});
/* [kim, x, z, eski sözü, yardım alınca, sonra] */
const GKISI=[['g0',2.4,-5.4,'Taze <b>ekmek</b> pişirdim. Buyur, al!','Çocuklar çok <b>acıkmıştı</b>. Allah senden razı olsun.','Fırınım yıkıldı. Ama yine <b>ekmek</b> pişireceğim.'],['g1',-13.4,-5,'Bu sabah denizden çok <b>balık</b> çıktı!','Günlerdir temiz <b>su</b> içmemiştik. Allah razı olsun evladım.','Teknem yandı. Ama <b>deniz</b> hâlâ burada.'],['g2',5.4,7,'Bugün okulda <b>şiir</b> okudum!','Teşekkür ederim! Bunu <b>kardeşimle</b> paylaşacağım.','Okulum yıkıldı. Ama <b>kitabımı</b> sakladım, her gün okuyorum.'],['g3',12.8,6.6,'Hastanemizde bugün üç <b>bebek</b> doğdu!','İlaç ve su! Bunlar <b>yaralılara</b> çok iyi gelecek.','Hastanemiz yıkıldı. Biz yine <b>yaralılara</b> bakıyoruz.']];

/* yumuşak gürültü sesi: deniz, uçak uğultusu, uzak gümbürtü */
const ugultu=(f0,f1,sn,v)=>{if(!S.set.sfx||!Snd.ready)return;const c=Snd.ctx;if(!ugultu.b){const n=c.sampleRate*3|0;ugultu.b=c.createBuffer(1,n,c.sampleRate);const D=ugultu.b.getChannelData(0);for(let i=0;i<n;i++)D[i]=Math.random()*2-1}const o=c.createBufferSource(),f=c.createBiquadFilter(),k=c.createGain(),t=c.currentTime;o.buffer=ugultu.b;o.loop=true;f.type='lowpass';f.frequency.setValueAtTime(f0,t);f.frequency.linearRampToValueAtTime(f1,t+sn);k.gain.setValueAtTime(0,t);k.gain.linearRampToValueAtTime(v,t+sn*.45);k.gain.linearRampToValueAtTime(0,t+sn);o.connect(f);f.connect(k);k.connect(c.destination);o.start();o.stop(t+sn+.05)};
/* Ney: kayıt değildir, burada üretilir. Ezgi bize aittir, Saba'ya yakın perdelerle yürür; [sent, saniye], null: es */
const Ney={SOZ:[[[0,2.4],[150,.5],[300,1.7],[150,.6],[0,3],[null,1.3]],[[300,.45],[400,2],[300,.5],[150,.6],[300,2.6],[null,1.1]],[[400,.5],[700,2.6],[800,.45],[700,.8],[400,.5],[300,2.8],[null,1.3]],[[700,.6],[800,.6],[1000,2.8],[800,.5],[700,1.5],[400,.6],[300,.6],[150,.6],[0,3.4],[null,1.7]],[[-200,.9],[0,1.7],[150,.6],[0,3.6],[null,1.9]]],
  /* bir cümleyi t anında çalar, süresini döndürür */
  cumle(c,cik,L,t){const top=L.reduce((a,q)=>a+q[1],0),f=q=>311*Math.pow(2,q/1200),G=c.createGain(),son=t+top-(L[L.length-1][0]===null?L[L.length-1][1]:0),osc=[];G.gain.setValueAtTime(0,t);G.connect(cik);
    for(const [k,v] of [[1,.62],[2,.26],[3,.12],[4,.035]]){const o=c.createOscillator(),q=c.createGain();q.gain.value=v;o.type='sine';o.connect(q);q.connect(G);osc.push([o,k])}
    const lf=c.createOscillator(),ld=c.createGain();lf.frequency.value=4.7;ld.gain.setValueAtTime(0,t);lf.connect(ld);for(const [o] of osc)ld.connect(o.detune);
    if(!Ney.b||Ney.bc!==c){const n=c.sampleRate*2|0;Ney.b=c.createBuffer(1,n,c.sampleRate);Ney.bc=c;const D=Ney.b.getChannelData(0);for(let i=0;i<n;i++)D[i]=Math.random()*2-1}const nf=c.createBufferSource(),bp=c.createBiquadFilter(),ng=c.createGain();nf.buffer=Ney.b;nf.loop=true;bp.type='bandpass';bp.Q.value=2.2;ng.gain.value=.16;nf.connect(bp);bp.connect(ng);ng.connect(G);
    let u=t;L.forEach(([q,sn],i)=>{if(q===null){u+=sn;return}const F=f(q),ilk=!i;for(const [o,k] of osc){if(ilk){o.frequency.setValueAtTime(F*k*.955,u);o.frequency.setTargetAtTime(F*k,u+.03,.09)}else o.frequency.setTargetAtTime(F*k,u,.045)}bp.frequency.setTargetAtTime(F*2,u,.05);
      const uzun=sn>1.2,v=uzun?1:.82;G.gain.setTargetAtTime(v*(ilk?.9:.72),u,ilk?.16:.04);G.gain.setTargetAtTime(v,u+.12,.22);if(uzun){ld.gain.setTargetAtTime(3,u,.1);ld.gain.setTargetAtTime(17,u+.7,.45);G.gain.setTargetAtTime(.55,u+sn*.72,.5)}else ld.gain.setTargetAtTime(4,u,.08);u+=sn});
    G.gain.setTargetAtTime(0,son-.25,.22);for(const o of [...osc.map(q=>q[0]),lf,nf]){o.start(t);o.stop(son+1.6)}return top},
  kur(c,cik){const g0=c.createGain(),lp=c.createBiquadFilter(),cv=c.createConvolver(),w2=c.createGain(),n=c.sampleRate*3.2|0,B=c.createBuffer(2,n,c.sampleRate);for(let k=0;k<2;k++){const D=B.getChannelData(k);for(let i=0;i<n;i++)D[i]=(Math.random()*2-1)*Math.pow(1-i/n,3.2)}cv.buffer=B;lp.type='lowpass';lp.frequency.value=2400;w2.gain.value=.55;lp.connect(g0);lp.connect(cv);cv.connect(w2);w2.connect(g0);g0.connect(cik);
    /* dem: alttan uzun ses */const dg=c.createGain(),df=c.createBiquadFilter();df.type='lowpass';df.frequency.value=420;dg.gain.value=.11;df.connect(dg);dg.connect(g0);const dem=[[77.75,0],[155.5,-4],[155.5,5],[233.1,3]].map(([f,x])=>{const o=c.createOscillator();o.type='triangle';o.frequency.value=f;o.detune.value=x;o.connect(df);return o});return{g0,lp,dem}},
  cal(v=.2){if(!S.set.sfx||!Snd.ready)return;if(this.on)return this.ses(v);const c=Snd.ctx,K=this.kur(c,c.destination);this.on=K;this.i=0;K.g0.gain.value=0;K.dem.forEach(o=>o.start());this.ses(v);this.t=c.currentTime+1.2;const it=()=>{if(this.on!==K)return;while(this.t<c.currentTime+1.5){this.t+=this.cumle(c,K.lp,this.SOZ[this.i],Math.max(this.t,c.currentTime+.05));this.i=this.i>3?1:this.i+1}};it();K.z=setInterval(it,400)},
  ses(v){if(this.on)this.on.g0.gain.setTargetAtTime(v,Snd.ctx.currentTime,.9)},
  sus(sn=3){const K=this.on;if(!K)return;this.on=0;clearInterval(K.z);const t=Snd.ctx.currentTime;K.g0.gain.cancelScheduledValues(t);K.g0.gain.setTargetAtTime(0,t,sn/3.5);setTimeout(()=>{K.dem.forEach(o=>o.stop());K.g0.disconnect()},sn*1000+900)}};
/* film perdesi: siyah bantlar, alt yazı, toz */
{const st=document.createElement('style');st.textContent='#film{position:absolute;inset:0;pointer-events:none;opacity:0;transition:opacity .5s;z-index:5}#film.ac{opacity:1}#film i{position:absolute;left:0;right:0;height:104px;background:#0b0f12}#film i:first-child{top:0}#film i:nth-child(2){bottom:0;height:200px}#film .toz{position:absolute;inset:104px 0 200px;background:#b9a78d;opacity:0}#film p{position:absolute;left:120px;right:120px;bottom:52px;height:100px;display:flex;align-items:center;justify-content:center;margin:0;color:#fff;font-size:46px;line-height:1.25;text-align:center}#film small{position:absolute;right:40px;top:30px;color:#c9d0d4;font-size:28px}';document.head.appendChild(st);const f=document.createElement('div');f.id='film';f.innerHTML='<i></i><i></i><div class="toz"></div><p></p><small></small>';$('#stage').insertBefore(f,$('#hud').nextSibling)}
const filmAc=a=>{$('#film').classList.toggle('ac',a);$('#hud').style.opacity=a?0:'';if(!a)$('#film .toz').style.opacity=0};

/* uçurtma: yüzü doğuya (+x), denizden kıyıya bakar */
function ucurtma3(a,b,s=1){const y=new Yigin(),u=(p,q,r,renk)=>{const g3=new T3.BufferGeometry();g3.setAttribute('position',new T3.Float32BufferAttribute([...p,...q,...r],3));g3.computeVertexNormals();y.ekle(g3,renk)},T=[0,1.1,0],L=[-.8,.25,0],R=[.8,.25,0],B=[0,-1.2,0],O=[0,.25,.12];u(T,L,O,a);u(R,T,O,b);u(L,B,O,b);u(B,R,O,a);y.kutu(.05,2.3,.04,'#7a5230',0,-1.2,-.02);y.kutu(1.6,.05,.04,'#7a5230',0,.23,-.02);for(let i=0;i<6;i++){const Y=-1.4-i*.34,X=Math.sin(i*1.1)*.16;y.kutu(.03,.36,.03,'#e9e2d2',X*.8,Y-.1,0);y.kutu(.32,.11,.03,i%2?a:b,X,Y,0,{r:[0,0,.4*(i%2?1:-1)]})}const m=y.ag(1,MATC),k=new T3.Group();m.rotation.y=Math.PI/2;m.scale.setScalar(s);k.add(m);return k}
/* yıkılmış yapı */
function yikik(y,x,z,w,d,h,R,renk){const GR=['#a89f92','#b8ae9e','#8f877b','#c4b9a6'];y.it(x,0,z);y.kutu(.35,h*.62,d*.8,renk,-w/2+.2,0,0);y.kutu(w*.42,h*.4,.35,renk,-w*.27,0,-d/2+.2);y.kutu(w*.2,h*.78,.35,renk,w*.38,0,-d/2+.2);y.kutu(w*.7,.3,d*.75,GR[0],.3,h*.34,-.2,{r:[.1,0,-.42]});y.kutu(w*.55,.28,d*.6,GR[1],-.5,.7,.3,{r:[-.22,.2,.3]});for(let i=0;i<34;i++){const a=R()*TAU,r=Math.sqrt(R());y.kutu(.35+R()*.9,.25+R()*.6,.35+R()*.8,i%5?GR[i%4]:renk,Math.cos(a)*r*w*.55,Math.max(0,(1-r)*h*.22)*R(),Math.sin(a)*r*d*.55,{r:[R()-.5,R()*3,R()-.5]})}for(let i=0;i<7;i++)y.sil(.025,.025,1+R(),'#5c4a3c',(R()-.5)*w*.8,h*.28*R()+.3,(R()-.5)*d*.6,{k:4,r:[R()-.5,0,R()-.5]});y.cik()}
function cadir(y,x,z,ry){y.it(x,0,z,ry);const s=new T3.Shape();s.moveTo(-1.7,0);s.lineTo(1.7,0);s.lineTo(0,2.3);s.closePath();y.ekle(new T3.ExtrudeGeometry(s,{depth:3,bevelEnabled:false}),'#e9e6dc',0,0,-3);y.kutu(.9,1.5,.04,'#6f6a5e',0,0,.02);for(const k of [-1,1])y.kutu(.05,.05,3.4,'#7a5230',k*1.7,.02,-1.5);y.kutu(3,.03,1.2,'#7f98a8',0,.01,.7);y.cik()}

/* evler: [x, z, en, boy, derinlik, renk, yüz (1 güneye, -1 kuzeye), ad] */
const GEVLER=[[-4,-11.6,6,6.4,6,'#efe0bf',1],[2.6,-12,6,8.6,6,'#e2a987',1],[9.2,-11.7,6,6.8,6,'#a9c9c6',1],[16,-12,6,9.4,6,'#f0d59a',1],[5.4,13.4,9,6,6.4,'#f3e6c8',-1,'OKUL'],[15.4,13.6,8,8,6.8,'#f6f4ee',-1,'HASTANE'],[-4,13.8,6.4,5.4,6,'#d9b7c0',-1]];
U3.yer.gazze={sinir:[-28,-10,49,21],alan:[[-24.6,18.4,-7.4,8.8]],sira:()=>GAZSIRA.every(k=>S.q[k])?null:enAz(GAZSIRA),yolda:'Kudüs’e dönmek için otobüse bin',sis:'#f3dfbf',hava:{gok:['#fde7c0','#a2dbec','#3c9bdc'],yarim:['#e4f4ff','#dcb98a',1.55],gunes:['#ffeec6',2.5],bulut:1,bulutR:'#b3b2b8'},
kur(sc){const y=new Yigin(),e=new Yigin(),v=new Yigin(),u=new Yigin(),u2=new Yigin(),R=seeded(29);
  const kum=doku(512,512,c=>{const Q2=seeded(3);c.fillStyle='#ecd3a0';c.fillRect(0,0,512,512);for(let i=0;i<900;i++){c.fillStyle=`rgba(${Q2()>.5?'255,244,214':'170,130,80'},.2)`;c.beginPath();c.arc(Q2()*512,Q2()*512,1+Q2()*3,0,TAU);c.fill()}},[6,14]);
  this.zemin(-10,240,-240,240,detay(new T3.MeshLambertMaterial({color:'#cdb78a'})),-.08);this.zemin(-29,-10,-120,120,detay(new T3.MeshLambertMaterial({map:kum}),{temiz:1}),-.02);
  this.zemin(-11.4,22,-9,10.4,detay(new T3.MeshLambertMaterial({map:doku(256,256,c=>{c.fillStyle='#bfae90';c.fillRect(0,0,256,256);for(let j=0;j<4;j++)for(let i=0;i<4;i++){c.fillStyle=(i+j)%2?'#ead9b8':'#dfcca6';c.fillRect(i*64+1.5,j*64+1.5,61,61)}},[8,5])}),{temiz:1,parlak:.25}));
  // deniz
  this.deniz=denizMat(false,-28.4);this.zemin(-330,-28.4,-300,300,this.deniz,-.05);
  this.kopuk=[0,1].map(i=>{const m=new T3.Mesh(new T3.PlaneGeometry(1.1,240),new T3.MeshBasicMaterial({color:'#fff',transparent:true,opacity:.6,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.set(-28.4,.01+i*.004,0);sc.add(m);return m});
  // ortak: kıyı duvarı, durak, saklanılan köşe
  for(const [a,b] of [[-40,-7.8],[-4,-1],[4.4,6],[9.2,40]])y.kutu(.5,.7,b-a,'#e6dcc6',-11.4,0,(a+b)/2);for(const [a,b] of [[-9,-7.8],[-4,-1],[4.4,6],[9.2,10]])this.engel.push({k:[-11.8,-11,a,b]});
  y.kutu(.5,2.5,3,'#d9c49c',-8.4,0,7.2,{g:.15});y.kutu(2,2.5,.5,'#d9c49c',-7.2,0,5.9,{g:.15});this.engel.push({k:[-8.8,-8,5.6,8.8]},{k:[-8.4,-6.1,5.5,6.3]});
  {const n=sc.children.length;otobus3(sc,16.6,9.2,Math.PI,'KUDÜS');this.oto=sc.children.slice(n)}this.kutuE(12.6,20.6,8,10.6);
  // ESKİ: renkli evler, cami, okul, hastane, tezgâhlar, tekneler
  for(const [x,z,w,h,d,renk,yon,ad] of GEVLER){const f=yon*d/2;e.kutu(w,h,d,renk,x,0,z,{g:.12});e.kutu(w+.3,.3,d+.3,'#f6efdf',x,h,z);const kat=Math.floor((h-1)/2.3);for(let k=0;k<kat;k++)for(let i=0;i<3;i++){const X=x+(i-1)*w*.3,Y=1+k*2.3;if(k===0&&i===1){e.kutu(1.2,2.1,.12,'#3f7f86',X,0,z+f);continue}e.kutu(1.05,1.25,.12,CAM,X,Y,z+f);e.kutu(1.25,.12,.3,'#f6efdf',X,Y-.12,z+f);if(k&&!ad&&(i+k)%2){e.kutu(1.6,.12,.8,'#f6efdf',X,Y-.35,z+f+yon*.35);e.kutu(1.6,.5,.06,'#4c8a7e',X,Y-.25,z+f+yon*.72);e.top(.18,'#d9486a',X,Y+.35,z+f+yon*.65,{k:7,k2:5})}}
    if(ad){const l=yaziLevha(ad,3.6,.9,ad==='OKUL'?'#2f6f9f':'#b83a3a','#fff',116);l.rotation.y=yon>0?0:Math.PI;l.position.set(x,ad==='OKUL'?5:3.6,z+f+yon*.12);this.gE=this.gE||[];this.gE.push(l)}this.engel.push({k:[x-w/2-.2,x+w/2+.2,z-d/2,z+d/2+.1]});this.duvar.push([x-w/2-.3,x+w/2+.3,z-d/2-.3,z+d/2+.3,h])}
  e.kutu(5,5,6,'#f1e6cc',22.4,0,-3);e.kutu(5.3,.35,6.3,'#e2d2ac',22.4,5,-3);e.it(19.9,0,-3,-Math.PI/2);e.ekle(kemerIci(1.7,2,3),'#e2d2ac',0,0,.04);e.ekle(kemerIci(1.3,1.8,2.7),'#3f7f6a',0,0,.07);for(const k of[-1.9,1.9]){e.ekle(kemerIci(1.1,1.3,2.1),'#e2d2ac',k,1.3,.04);e.ekle(kemerIci(.8,1.15,1.8),CAM,k,1.42,.07)}e.cik();e.sil(.04,.05,.8,P.saf,22.4,7.2,-3,{k:6});e.hal(.24,.05,P.saf,22.4,8.2,-3,{a:4.9,r:[0,Math.PI/2,-.88]});e.top(2.3,'#4f9a83',22.4,5,-3,{k:20,k2:9,t1:Math.PI/2});e.sil(.75,.95,11,'#f1e6cc',20.6,0,-7.6,{k:12});e.sil(1.2,1,.5,'#e2d2ac',20.6,9,-7.6,{k:12});e.ekle(new T3.ConeGeometry(.85,2.4,12),'#4f9a83',20.6,12.1,-7.6);this.duvar.push([19.6,26,-9,.4,6]);
  for(let i=0;i<9;i++)e.kutu(.28,.5+(i%3)*.08,.05,['#fff','#e06a5a','#5a9fd0','#f0c24a'][i%4],-1.4+i*.34,4.7,-8.4);e.kutu(3.4,.03,.03,'#6b5a44',-.1,5.3,-8.4);
  const tez=(x,z,renk,f)=>{e.it(x,0,z);e.kutu(2.4,.85,1,'#8a6238',0,0,0,{g:.2});for(const k of [-1.1,1.1])e.kutu(.08,2.5,.08,'#5f3f24',k,0,-.4);e.kutu(2.8,.08,1.7,renk,0,2.5,0,{r:[.2,0,0]});f();e.cik();this.engel.push({k:[x-1.3,x+1.3,z-.6,z+.6]})};
  tez(2.4,-7,'#c4433a',()=>{for(let i=0;i<8;i++)e.sil(.24,.26,.09,'#d9a45a',-.8+(i%4)*.54,.86+(i>>2)*.09,.1+(i>>2)*.05,{k:12})});tez(-3.6,-7,'#e0a33a',()=>{for(let i=0;i<14;i++)e.top(.15,'#f0912e',-.9+(i%7)*.3,.98,-.12+(i>6?.34:0),{k:8,k2:6})});
  const tekne=(Y,x,z,ry,a)=>{Y.it(x,0,z,ry);Y.kutu(3,.62,1.6,a,-.3,.02,0);Y.kutu(3.04,.12,1.7,'#f4efe2',-.3,.6,0);Y.ekle(new T3.CylinderGeometry(.92,.7,.62,3),a,1.62,.33,0,{r:[0,Math.PI/2,0],s:[1,1,1.2]});Y.ekle(new T3.CylinderGeometry(.97,.94,.12,3),'#f4efe2',1.64,.66,0,{r:[0,Math.PI/2,0],s:[1,1,1.2]});Y.kutu(1,.7,1,'#f4efe2',-1,.6,0);Y.sil(.05,.05,2.2,'#6b4a2c',.8,.6,0,{k:6});Y.cik()};tekne(e,-22,-6.2,.5,'#2f7fae');tekne(e,-23,7.6,-.4,'#c4433a');this.engel.push({x:-22,z:-6.2,r:2.2},{x:-23,z:7.6,r:2.2});for(const [x,z,r] of [[-44,-14,1.2],[-56,12,1.9],[-70,-30,1.4]])tekne(e,x,z,r,'#e0a33a');
  for(const [x,z,s] of [[-15.8,11.4,1],[-14.4,-8.4,1.1],[-15,-20,1],[-14,22,1.1]])palmiye3(e,x,z,s);this.engel.push({x:-15.8,z:11.4,r:.5});for(const [x,z] of [[-1,3.6],[9.6,3]]){bank(e,x,z);this.engel.push({k:[x-1,x+1,z-.4,z+.4]})}
  for(const [x,z] of [[6,-6.8],[13,-6.8]])saksi(e,x,z);
  // begonviller, damlarda su depoları, kumsalda şemsiyeler ve deniz kabukları: yalnız eski güzel günlerde
  {const R3=seeded(8),beg=(x,z,h)=>{for(let i=0;i<54;i++){const k=R3(),b=.35+k*k*1.5;e.top(.1+R3()*.12,['#c43d86','#d9559b','#e27ab2','#b8327a','#5f8f3a','#74a548'][(R3()*6)|0],x+(R3()-.5)*b,k*h,z+(R3()-.5)*.28,{k:6,k2:4,s:[1.2,.9,.8]})}e.sil(.04,.07,h*.8,'#6b4a2c',x,0,z-.1,{k:5})};beg(-6.7,-8.5,3.2);beg(5.4,-8.8,3.8);beg(12.4,-8.6,3);beg(-1.1,10.7,2.8);
   for(const[x,z,w,h,d]of GEVLER){e.sil(.5,.5,.9,'#eef0ee',x-w*.28,h+.3,z,{k:9});e.kutu(w*.3,1.3,d*.35,'#f3ead4',x+w*.2,h+.3,z)}
   for(const[x,z,r]of[[-19,-12,'#e0574a'],[-21,13.6,'#2f8fbf'],[-18.4,19,'#e9b430'],[-20.6,-18,'#3f9f6a']]){e.sil(.05,.06,2.5,'#f4efe2',x,0,z,{k:6});for(let i=0;i<8;i++)e.ekle(new T3.ConeGeometry(1.7,.7,2,1,true,i*Math.PI/4,Math.PI/4),i%2?r:'#fff6e4',x,2.5,z);e.kutu(1.7,.05,.8,r,x+.9,.02,z+.5,{r:[0,.3,0]})}
   for(let i=0;i<46;i++)e.top(.07+R3()*.05,['#f6eadc','#e9c9b4','#fff'][i%3],-27.4+R3()*13,.02,-16+R3()*34,{k:6,k2:4,s:[1,.5,1.2]})}
  const gol=dipGolge(this.engel,()=>0);
  // SONRASI: yıkıntı, çadırlar, yardım kolileri
  for(const [x,z,w,h,d,renk] of GEVLER)yikik(v,x,z,w,d,h,R,renk);yikik(v,22.4,-4,5,6,5,R,'#d8cdb4');v.sil(.95,.95,4,'#d8cdb4',20.6,0,-7.6,{k:12});v.sil(.7,.85,6,'#cdc2a8',18.6,.8,-9.4,{k:12,r:[0,0,1.45]});
  for(let i=0;i<60;i++){const x=-9+R()*28,z=-8.6+R()*18.6;if(z>-6.8&&z<8)continue;v.kutu(.3+R()*.5,.2+R()*.3,.3+R()*.5,['#a89f92','#b8ae9e','#8f877b'][i%3],x,0,z,{r:[R(),R()*3,R()]})}
  cadir(v,2.4,-6.4,0);cadir(v,5.4,8.4,Math.PI);cadir(v,-13.4,-6.2,0);tekne(v,-22,-6.2,.5,'#4a4038');tekne(v,-23,7.6,-.4,'#4a4038');
  v.kutu(3.2,.4,1.6,'#7a5230',KOLI[0],0,KOLI[1]-1.6);for(let i=0;i<9;i++)v.kutu(.8,.6,.7,i%3?'#d8b07a':'#7fb8d8',KOLI[0]-1.1+(i%3)*1.05,.4+(i/3|0)*.6,KOLI[1]-1.6);this.engel.push({k:[KOLI[0]-1.7,KOLI[0]+1.7,KOLI[1]-2.5,KOLI[1]-.8]});
  // okulun önünde sıra ve kitap
  v.kutu(1.3,.08,.6,'#a8763f',2.6,.7,8.6,{r:[0,.3,.08]});for(const k of [-.5,.5])v.kutu(.07,.7,.5,'#4c5a60',2.6+k,0,8.6,{r:[0,.3,0]});v.kutu(.4,.06,.3,'#3f7fc0',2.5,.8,8.55,{r:[0,.5,.08]});
  // arka mahalleler
  for(let i=0;i<80;i++){const a=(R()-.5)*Math.PI*1.15,r=36+R()*60,x=Math.cos(a)*r-4,z=Math.sin(a)*r;if(x<28&&Math.abs(z)<20||x<-8)continue;const w=5+R()*4,h=5+R()*8,rk=['#e6d6b4','#dcb79a','#b9cdc6','#ead2a0','#d8cdb8'][i%5];u.kutu(w,h,w,rk,x,0,z,{g:.15});u.kutu(w+.25,.25,w+.25,'#f0e6ce',x,h,z);u.sil(.5,.5,.9,i%2?'#eef0ee':'#3f4a50',x-w*.25,h+.2,z+w*.2,{k:8});for(let k=0;k<3;k++)if(1.4+k*2<h-1)for(let q=-1;q<2;q++){u.kutu(.9,1.05,w+.1,CAM,x+q*w*.29,1.4+k*2,z);u.kutu(w+.1,1.05,.9,CAM,x,1.4+k*2,z+q*w*.29)};if(i%3)yikik(u2,x,z,w,w,h,R,'#b8ac98');else u2.kutu(w,h*.6,w,'#a99e8c',x,0,z)}
  this.gE=this.gE||[];sc.add(y.ag(3,MATT));this.gE.push(e.ag(3,MATT),u.ag(0,MATT),gol);this.gV=[v.ag(3,MATD),u2.ag(0,MATD)];this.guvK=guvercinler(sc,9,[-23,-15,-4.4,6.4],10,[-22,0,15,13]);[...this.gE,...this.gV].forEach(m=>sc.add(m));
  // uçurtmalar
  const RN=[['#d23b3b','#fff4e0'],['#3f8fd0','#ffe08a'],['#2f8f5a','#fff'],['#f0a23a','#b83a7a'],['#7a4fb0','#ffe08a'],['#1f1f1f','#d23b3b'],['#e06a9a','#fff'],['#2aa3b3','#f0c24a'],['#f0c24a','#d23b3b'],['#3f9f6a','#ffe9c0'],['#5a7fd0','#fff'],['#d9743a','#fff4e0']];
  this.ucB=RN.map((q,i)=>{const k=ucurtma3(q[0],q[1],1.25);k.b=[-30-(i%4)*5,8.5+(i*3.7)%8,-22+i*4.1];k.d=0;sc.add(k);return k});
  this.ucA=ucurtma3('#d23b3b','#fff4e0',.95);sc.add(this.ucA);this.ip=new T3.Line(new T3.BufferGeometry().setFromPoints(Array.from({length:12},()=>new T3.Vector3())),new T3.LineBasicMaterial({color:'#fff8e6'}));this.ip.frustumCulled=false;sc.add(this.ip);
  this.halk=new T3.Mesh(new T3.TorusGeometry(1.25,.13,10,36),new T3.MeshBasicMaterial({color:'#ffe08a'}));this.halk.rotation.y=Math.PI/2;sc.add(this.halk);
  this.ucY=ucurtma3('#d23b3b','#fff4e0',.62);this.ucY.rotation.set(0,0,1.25);this.ucY.position.set(-5.2,.28,1.2);sc.add(this.ucY);
  // uçaklar: uzakta, işaretsiz siluet
  this.jet=[0,1,2].map(i=>{const q=new Yigin();q.kap(.35,3.2,'#4a5258',0,0,0,{r:[Math.PI/2,0,0]});q.ekle(new T3.ConeGeometry(2.3,3.4,3),'#4a5258',0,0,.5,{r:[-Math.PI/2,0,0],s:[1,1,.04]});q.kutu(1.6,.08,.5,'#4a5258',0,0,1.9);q.kutu(.08,.9,.7,'#4a5258',0,0,1.7);const m=q.ag(0);m.visible=false;sc.add(m);return m});
  // ölen çocuklar için ışıklar
  {const n=420,P=new Float32Array(n*3);this.isF=[];for(let i=0;i<n;i++){this.isF.push([-9+R()*34,R(),-15+R()*32,.5+R()*.7]);P.set([0,-9,0],i*3)}const g3=new T3.BufferGeometry();g3.setAttribute('position',new T3.BufferAttribute(P,3));this.isP=new T3.Points(g3,new T3.PointsMaterial({map:isikDoku(),color:'#ffdf9a',size:.95,transparent:true,opacity:0,depthWrite:false,blending:T3.AdditiveBlending}));this.isP.frustumCulled=false;this.isP.visible=false;sc.add(this.isP)}
  this.koy('yunus',-14.6,1.6,Math.PI/2);this.koy('adem',-17.4,-1.6,1.2);GKISI.forEach(([id,x,z])=>this.koy(id,x,z,id==='g1'?.6:z<0?0:Math.PI));
  {const k=this.kisi.yunus;k.uzg=kisiYap('yunusU').bas;k.uzg.scale.copy(k.bas.scale);k.gov.add(k.uzg);k.yas=[-1,1].flatMap(s=>[0,.5].map(f=>{const m=new T3.Mesh(new T3.SphereGeometry(.03,7,6),new T3.MeshBasicMaterial({color:'#9fdcf5'}));m.s=s;m.f=f;k.gov.add(m);return m}))}
  this.koliB=[0,1].map(i=>{const q=new Yigin();q.kutu(.5,.38,.4,'#d8b07a',0,0,0);q.kutu(.52,.08,.42,'#7fb8d8',0,.15,0);const m=q.ag(1);return m});if(!this.elKoli){this.elKoli=this.koliB[0];this.elKoli.position.set(0,.72,.46);this.elKoli.visible=false;this.yav.gov.add(this.elKoli)}},
teselli(M,t){const y=this.yav,k=this.kisi.yunus,s=M.s*M.s*(3-2*M.s),nef=Math.sin(t*1.9)*.02,yas=Math.sin(t*5.2)*.018;
  if(M.tes===1){y.x=lerp(-8.2,-7.12,s);y.z=lerp(1.6,1.34,s);y.a=Math.PI/2;k.x=-6.68;k.z=lerp(1.6,1.86,s);k.a=k.a0=-Math.PI/2;for(const q of [y,k])q.kol.forEach((h,i)=>{h.rotation.x=lerp(0,-1.45+nef,s);h.rotation.z=(i?-1:1)*lerp(0,.42,s)});y.gov.rotation.x=s*.1;k.gov.rotation.x=s*.13+yas*s;y.bas.rotation.x=s*.2;k.bas.rotation.x=s*.32;k.uzg.rotation.x=s*.32}
  else{y.x=k.x=-6.9;y.z=2.12;k.z=1.2;y.a=k.a=k.a0=-Math.PI/2;for(const q of [y,k]){q.kok.position.y=-.36;q.bacak.forEach(b=>b.rotation.x=-1.5);q.kol.forEach((h,i)=>{h.rotation.x=-.7;h.rotation.z=(i?-1:1)*.12})}y.kol[1].rotation.set(-.35,0,-.95);k.gov.rotation.x=.16+yas;k.uzg.rotation.x=k.bas.rotation.x=.3;y.bas.rotation.y=.35}},
oynat(dt,t){const d=this.gd,M=this.mod,F=M&&M.film,K=this.kisi,y=this.yav,D=Q&&Q.id==='gaz-yardim'?Q.data:null,bit=!!S.q['gaz-yardim']&&!D;this.gE.forEach(m=>m.visible=!d);this.gV.forEach(m=>m.visible=!!d);this.oto.forEach(m=>m.visible=!F);
  uIsik.value=d||F&&M.isik[2]<2?clamp((this.gunes.intensity-.6)/3,0,.35):1;this.guvK(dt,t,y.x,y.z,!d&&!F);this.kopuk.forEach((m,i)=>{const f=Math.sin(t*.7+i*2.2);m.position.x=-28.3+f*.8;m.material.opacity=.32+f*.22});if(!F&&t>(this.dalT||0)){this.dalT=t+3.6;ugultu(260,620,4.4,d?.018:.035)}
  // ışık ve gök
  const I=F?M.isik:d?['#d6c7b4',1.3,1.55]:['#ffffff',1.55,2.5],a=1-Math.pow(F?.2:.05,dt);this.gok.material.color.lerp(_c.set(I[0]),a);this.yarim.intensity=lerp(this.yarim.intensity,I[1],a);this.gunes.intensity=lerp(this.gunes.intensity,I[2],a);this.sc.fog.color.lerp(_c.set(F&&M.sis||(d?'#cbbca6':'#f3dfbf')),a);
  // uçurtmalar: eskide gökyüzü dolu; filmde düşer; yardım bitince yeniden bir ikisi uçar
  this.ucB.forEach((k,i)=>{const dus=F&&M.dus||0;k.visible=!d||bit&&i%3===1;k.d=dus;const f=Math.min(1,dus*(.7+(i%4)*.13));k.position.set(k.b[0]+Math.sin(t*.5+i)*1.6,lerp(k.b[1]+Math.sin(t*.9+i*1.7)*.8,.3,f*f),k.b[2]+Math.cos(t*.4+i*2)*1.4);k.rotation.set(Math.sin(t*1.1+i)*.22+f*2.4,Math.sin(t*.6+i)*.25,0)});
  // elde uçan uçurtma ve ipi
  const uc=M&&M.uc;this.ucA.visible=!!uc||!d&&!(F&&M.dus);this.ip.visible=this.ucA.visible;this.halk.visible=!!(uc&&uc.h);{const sah=uc?y:K.adem,X=uc?uc.x:-31,Y=uc?uc.y:8+Math.sin(t*.8)*.7,Z=uc?uc.z:-3.4+Math.sin(t*.45)*1.6;this.ucA.position.set(X,Y,Z);this.ucA.rotation.set(uc?uc.e:Math.sin(t)*.2,0,Math.sin(t*1.7)*.08);const ea=Math.sin(sah.a)*.35,eb=Math.cos(sah.a)*.35,P=this.ip.geometry.attributes.position;for(let i=0;i<12;i++){const q=i/11;P.setXYZ(i,lerp(sah.x+ea,X,q),lerp(1.05,Y+.2,q)-Math.sin(q*Math.PI)*1.1,lerp(sah.z+eb,Z,q))}P.needsUpdate=true;if(this.ip.visible)sah.kol.forEach(q=>{q.rotation.x=-1.5;q.rotation.z=0})}
  if(uc&&uc.h){this.halk.position.set(-31,uc.h[1],uc.h[0]);this.halk.scale.setScalar(1+Math.sin(t*4)*.07)}
  // kişiler
  const yok=F&&M.gizle;for(const id in K)if(id!=='yavuz'&&id!=='pusula')K[id].kok.visible=!yok&&(id!=='adem'||!d);K.yunus.bas.visible=!d||bit;K.yunus.uzg.visible=!K.yunus.bas.visible;K.yunus.uzg.rotation.copy(K.yunus.bas.rotation);K.yunus.yas.forEach(m=>{const f=(t*.5+m.f+(m.s>0?.2:0))%1;m.visible=K.yunus.uzg.visible&&!Q&&f<.8;m.position.set(m.s*.18,1.43-f*.45,.42)});if(d){if(!F){const o=M&&M.onar;K.yunus.x=o?-8.8:-6.6;K.yunus.z=o?-.5:1.6;K.yunus.a0=o?.9:-Math.PI/2;if(o)K.yunus.a=.9;if(M&&M.tes)U3.yer.gazze.teselli.call(this,M,t)}}else{K.yunus.x=-14.6;K.yunus.z=1.6;K.yunus.a0=Math.PI/2;K.adem.a0=F?-1.3:1.2;if(F)K.adem.a=-1.3}
  this.ucY.visible=!!d&&!bit&&!(M&&(M.uc||M.onar))&&!(D&&D.o);this.elKoli.visible=!!(D&&D.el);if(D&&D.el)y.kol.forEach((k,i)=>{k.rotation.x=-1.1;k.rotation.z=i?-.1:.1});
  const S2=F&&M.isF||0;this.isP.visible=S2>0;if(S2>0){this.isP.material.opacity=Math.min(1,S2);const P=this.isP.geometry.attributes.position;this.isF.forEach((q,i)=>{const h=M.isT*q[3]-q[1]*5;P.setXYZ(i,q[0]+Math.sin(t*.5+i)*.4,h<0?-9:.4+h*1.15,q[2]+Math.cos(t*.4+i)*.4)});P.needsUpdate=true}},
hedef(){const K=this.kisi,y=this.yav;if(Q&&!GAZSIRA.includes(Q.id))return{x:DURAKG[0],z:DURAKG[1],hale:1};const D=Q&&Q.id==='gaz-yardim'?Q.data:null;if(D&&D.v.some(q=>!q)){if(!D.el)return{x:KOLI[0],z:KOLI[1]+.3,hale:1};const i=GKISI.map((q,j)=>[Math.hypot(q[1]-y.x,q[2]-y.z),j]).filter(q=>!D.v[q[1]]).sort((a,b)=>a[0]-b[0])[0][1],k=K[GKISI[i][0]];return{x:k.x,z:k.z,k,un:1}}if(!Q&&GAZSIRA.every(k=>S.q[k]))return{x:DURAKG[0],z:DURAKG[1],hale:1};const k=K.yunus;return{x:k.x,z:k.z,k,un:1}}};

/* ---- uçurtma uçur: beş rüzgâr halkasından geç; süre ve hata yok ---- */
const ucurtmaUcur=()=>{const y=U3.yav,H=[[-3,9],[3.6,11.5],[-5,13],[4.6,8],[0,12.4]];let n=0;const uc={x:-31,y:6,z:0,e:0,h:H[0]},eski=[y.x,y.z,y.a];let hd=null;
  return U3.bolum({uc,kam:()=>[-9.2,2.6,3,-31,7.6,0],ipucu:`<span>${g('MOVE')} Uçurtmayı yönet</span>`,durum:()=>({n,uc}),init(){y.x=-16.4;y.z=1.4;y.a=-Math.PI/2;U3.kp=null;Game.fade=.7;this.yaz()},kapat(){[y.x,y.z,y.a]=eski;U3.kp=null;U3.yaw=Math.PI/2},yaz(){bas3(`${kac(n,5)}<br>Uçurtmayı <b>halkadan</b> geçir`)},
    A(){},tikla(p){const r=U3.isin(p),o=r.origin,d=r.direction,k=(-31-o.x)/d.x;if(k>0)hd=[o.z+d.z*k,o.y+d.y*k]},
    tik(dt){let a=-Input.x,b=-Input.y;if(a||b)hd=null;else if(hd){a=clamp((hd[0]-uc.z)/1.2,-1,1);b=clamp((hd[1]-uc.y)/1.2,-1,1)}uc.vz=lerp(uc.vz||0,a*7,1-Math.pow(.03,dt));uc.vy=lerp(uc.vy||0,b*6,1-Math.pow(.03,dt));uc.z=clamp(uc.z+uc.vz*dt,-9,9);uc.y=clamp(uc.y+uc.vy*dt,3.6,15);uc.e=lerp(uc.e,-uc.vz*.09,1-Math.pow(.05,dt));y.a=-Math.PI/2;
      if(uc.h&&Math.hypot(uc.z-uc.h[0],uc.y-uc.h[1])<1.35){n++;Snd.tone(520+n*70,0,.25,.07,'sine',760+n*70);uc.h=H[n]||null;hd=null;this.yaz();if(n>4){Snd.good();setTimeout(()=>{if(U3.mod===this)this.bit(true)},900)}}}})};

/* ---- kısa film ---- */
const GazFilm={oyna(){const y=U3.yav,P=U3.pus;let s=-1,u=0;const J=U3.jet,toz=$('#film .toz'),yazi=$('#film p');
  const NOR=['#ffffff',1.55,2.5],KAR=['#6f7480',.85,.7],SON=['#b7a896',1.05,1],GEC=['#2b3350',.5,.25],SAF=['#e6cdb0',1.35,1.7];
  // [süre, kamera(0..1), yazı, ışık, sahne]
  const L=[
   [6.5,q=>[-6+q*2,3.4,7-q*2,-30,6.2,-3],'Burası <b>Gazze’ydi</b>. Çocuklar burada uçurtma uçururdu.',NOR,()=>{U3.gd=0}],
   [6,q=>[-20.6+q*.5,1.25,.9-q*.5,-17.3,1.25,-1.7],'Adem’in uçurtması hep en <b>yükseğe</b> çıkardı.',NOR,()=>{}],
   [6,q=>[-9,2.2,4,-34,9-q*3,-4],'Bir gün gökyüzü <b>karardı</b>.',KAR,m=>{m.dus=.001;ugultu(90,240,7,.13);Ney.cal(.13)}],
   [5.5,q=>[-13.2+q*.4,2.1,8.6,-3.4,2.2,-.6],'Hemen bir köşeye <b>saklandık</b>.',KAR,m=>{m.dus=1;this.sakla();ugultu(120,60,5.5,.22)}],
   [6.5,q=>[-12.8,2.1,8.6,-3.4,2.2,-.6],'<b>İsrail ordusu</b> evleri, okulları, hastaneleri bombaladı.',KAR,m=>{m.toz=1;ugultu(110,40,6,.3)}],
   [6.5,q=>[-7+q*3,4.6+q*2.4,3.4,12,1.4,-5],'Gazze’yi <b>yerle bir</b> etti.',SON,m=>{U3.gd=1;m.toz=0;m.gizle=1;m.dus=0;ugultu(200,260,6.5,.03);Ney.cal(.24)}],
   [6.5,q=>[-1-q*1.2,1.35,4-q*.5,-5.4,.35,1.1],'Binlerce <b>çocuk</b> öldü.',SON,()=>{}],
   [7.5,q=>[.4+q*.8,1.9,5.6,2.8,.7,9],'Her birinin bir <b>adı</b>, bir <b>oyuncağı</b>, bir <b>hayali</b> vardı.',SON,()=>{}],
   [9,q=>[-10-q*4,3.4+q*5.4,1,10,4.4+q*2.4,-1],'Bu çok büyük bir <b>zulüm</b>. Bunun hiçbir haklı sebebi yok.',GEC,m=>{m.isF=.01;m.isT=0}],
   [7.5,q=>[-15-q*2,8.8+q*1.4,1,10,7+q,-1],'Onları <b>unutma</b>. Herkese <b>anlat</b>.',GEC,()=>{}]];
  const esk=[y.x,y.z,y.a];return U3.bolum({film:1,isik:NOR,dus:0,ipucu:'',durum:()=>({s,u}),sis:null,
    kam:()=>{const q=L[clamp(s,0,L.length-1)];return q[1](clamp(u/q[0],0,1))},
    init(){filmAc(true);$('#film small').innerHTML=`${g('A')} İleri &nbsp; ${g('B')} Kapat`;y.x=-15.6;y.z=2.6;y.a=-Math.PI/2;this.gec()},
    gec(){s++;u=0;if(s>=L.length){this.bit(true);return}const q=L[s];yazi.innerHTML=`<span>${q[2]}</span>`;this.isik=q[3];this.sis=q[3]===NOR?'#f3dfbf':q[3]===GEC?'#1c2238':'#9a8f80';q[4](this);if(s!==4)U3.kp=null},
    kapat(){filmAc(false);J.forEach(j=>j.visible=false);y.kok.scale.y=y.kok.scale.x;[y.x,y.z,y.a]=esk;U3.kp=null;Game.fade=1;U3.sc.fog.color.set('#cbbca6')},
    A(){if(u>.7)this.gec()},
    tik(dt){u+=dt;if(this.dus&&s===2)this.dus=clamp((u-2)/4,.001,1);if(this.isF){this.isF=Math.min(1,this.isF+dt*.5);this.isT+=dt}
      const uz=s===2||s===3;J.forEach((j,i)=>{j.visible=uz;if(uz){const p=(u+(s===3?6:0))*7-30+i*-5;j.position.set(-46+p*1.25,25+i*1.6,-26+i*7+p*.35);j.rotation.y=-Math.PI/2-.27+Math.PI}});
      this.tz=lerp(this.tz||0,this.toz?1:0,1-Math.pow(this.toz?.35:.3,dt));toz.style.opacity=s===4?clamp(u/2.6,0,1):s===5?clamp(1-u/3,0,1):0;if(s>2&&s<5){P.x=y.x+.35;P.z=y.z+.95;y.kok.scale.y=y.kok.scale.x*.84}else y.kok.scale.y=y.kok.scale.x;
      if(u>=L[s][0])this.gec()}})},
  sakla(){const y=U3.yav;y.x=-9.7;y.z=5.6;y.a=2.1;U3.pus.x=-9.3;U3.pus.z=6.4}};

/* ---- Adem'in uçurtmasını onar: üç yama ---- */
const onar3=()=>{const G=new T3.Group(),k=ucurtma3('#d23b3b','#fff4e0',.95),Y=[[-.3,.55],[.3,.2],[-.1,-.4]].map(([a,b],i)=>{const q=new Yigin();q.kutu(.34,.34,.03,['#3f8fd0','#2f8f5a','#f0c24a'][i],0,-.17,0);q.kutu(.24,.03,.04,'#fff',0,-.015,.005);const m=q.ag(0),e=new T3.Mesh(new T3.CircleGeometry(.15,9),new T3.MeshBasicMaterial({color:'#4c3a30'}));for(const o of [m,e]){o.position.set(.16,b,-a);o.rotation.y=Math.PI/2;G.add(o)}m.position.x=.19;m.visible=false;m.del=e;return m});let n=0;G.add(k);G.position.set(-8.9,1.55,1.4);
  return U3.bolum({onar:1,kam:()=>[-5.6,1.95,1.6,-8.9,1.3,1.4],ipucu:`<span>${g('A')} Yama yapıştır</span>`,durum:()=>({n}),init(){this.e=[U3.yav.x,U3.yav.z,U3.yav.a];U3.yav.x=-8.6;U3.yav.z=3.1;U3.yav.a=2.5;U3.pus.x=-9.4;U3.pus.z=3.6;U3.sc.add(G);U3.kp=null;this.yaz()},kapat(){U3.sc.remove(G);[U3.yav.x,U3.yav.z,U3.yav.a]=this.e;U3.kp=null},yaz(){bas3(`${kac(n,3)}<br>Yırtıkları kapat: ${g('A')}`)},tikla(){this.A()},A(){if(n>2)return;Y[n].visible=true;Y[n].del.visible=false;n++;Snd.pick();this.yaz();if(n>2){Snd.good();setTimeout(()=>{if(U3.mod===this)this.bit(true)},1100)}},tik(dt){G.rotation.x=Math.sin(Game.t*1.4)*.05}})};

/* teselli: gerçekten sarılır ya da yanına oturur; kamera yavaşça çevrelerinde döner */
const teselli3=c=>{const y=U3.yav,k=U3.kisi.yunus;let u=0;U3.bolum({tes:c?2:1,s:0,kam(){const a=(c?-2.5:.25)+u*.05,r=c?4.3:3.5;return[-6.9+Math.sin(a)*r,c?1.7:1.75,1.6+Math.cos(a)*r,-6.9,c?.75:1,1.6]},ipucu:' ',init(){Game.fade=c?1:0;U3.kp=null;U3.pus.x=c?-6.4:-8.1;U3.pus.z=c?.2:2.5;U3.pus.a=c?-1.6:1.9},kapat(){y.x=-8.2;y.z=1.7;y.a=Math.PI/2;for(const q of [y,k]){q.kok.position.y=0;q.gov.rotation.set(0,0,0);q.bas.rotation.set(0,0,0);q.kok.rotation.x=0}U3.kp=null;Game.fade=.6},A(){},tik(dt){u+=dt;this.s=clamp(u/1.3,0,1)}})};
const Gaz3={async film(){U3.gd=0;const ok=await GazFilm.oyna();U3.gd=ok||S.q['gaz-ucurtma']?1:0;if(!ok||S.q['gaz-ucurtma'])Ney.sus();return ok},
  async talk(){const id='gaz-ucurtma';if(!U3.gd)return this.eski();if(Q&&Q.id==='gaz-yardim')return this.yardim();
    if(!S.q['gaz-yardim'])return this.sonra();
    const c=await choose('yunus','Yine geldin! Ne yapalım?',['Uçurtma uçuralım','Yardım dağıtalım','Filmi yeniden izleyelim'],{back:true});if(c===0)await ucurtmaUcur();else if(c===1){if(await begin('gaz-yardim','yunus','',{v:[0,0,0,0],el:0,o:1}))this.yaz()}else if(c===2)await this.film()},
  async eski(){const id='gaz-ucurtma';if(!Q||Q.id!==id){await talk('yunus','Selâmün aleyküm! Ben <b>Yunus</b>. Şu da en iyi arkadaşım <b>Adem</b>.','Her akşam burada uçurtma uçururuz. Sen de ister misin?');if(!await begin(id,'yunus','Yunus ile <b>uçurtma</b> uçur',{u:0}))return}
    if(!Q.data.u){if(!await ucurtmaUcur()){await sonra('yunus');return}Q.data.u=1;await say('yunus','Harika! 2011’de burada <b>12.350 uçurtmayı</b> aynı anda uçurduk. <b>Dünya rekoru</b> kırdık!');await say('adem','Ben büyüyünce <b>doktor</b> olacağım. Ama uçurtmayı hiç bırakmayacağım!')}
    objective('<b>Yunus</b> ile konuş');const c=await choose('pusula','Şimdi Gazze’nin <b>üzücü</b> hikâyesini izleyeceğiz. İstersen yanına bir büyüğünü çağır.',['Hazırım','Sonra izleyelim']);if(c)return;
    if(!await this.film())return;S.q[id]=1;QUESTS[id].learn.forEach(k=>Srs.add(k));Save.rollDay();S.day.n++;Q=null;Save.write();hud();U3.yav.x=-8.2;U3.yav.z=1.9;U3.yav.a=Math.PI/2;U3.yaw=-Math.PI/2;U3.pus.x=-9.2;U3.pus.z=2.6;U3.kon=U3.kisi.yunus;U3.kisi.yunus.x=-6.6;U3.kisi.yunus.z=1.6;await new Promise(r=>setTimeout(r,1500));await this.sonra()},
  async sonra(){Ney.cal(.17);await talk('yunusU','Evimiz artık <b>yok</b>.','Bu, Adem’in uçurtması. Adem… artık <b>yok</b>.');const c=await choose('pusula','Yunus <b>ağlıyor</b>. Ne yapalım?',['Ona sarıl','Yanında sessizce otur']);teselli3(c);await new Promise(r=>setTimeout(r,c?4200:3600));await say('yunusU',c?'Yanımda olduğun için sağ ol. Annem, Adem’in <b>cennette</b> olduğunu söylüyor.':'Sağ ol kardeşim. Annem, Adem’in <b>cennette</b> olduğunu söylüyor.');if(U3.mod&&U3.mod.tes)U3.mod.bit(true);
    await say('yunusU','İnsanlar <b>aç ve susuz</b>. Yardım kolilerini dağıtır mısın?');Ney.sus(4);if(await begin('gaz-yardim','yunus','',{v:[0,0,0,0],el:0,o:0}))this.yaz()},
  yaz(){const D=Q.data,n=D.v.filter(q=>q).length;objective(n>3?'<b>Yunus</b>’un yanına dön':`${kac(n,4)}<br>${D.el?'Koliyi bir <b>aileye</b> götür':'Bir <b>yardım kolisi</b> al'}`)},
  async kisi(i){const [id,,,a,b,c]=GKISI[i],D=Q&&Q.id==='gaz-yardim'?Q.data:null;if(!U3.gd)return say(id,a);if(D&&D.el&&!D.v[i]){D.v[i]=1;D.el=0;Snd.good();await say(id,b);await say(id,c);this.yaz();return}return say(id,c)},
  async yardim(){const D=Q.data;if(D.v.some(q=>!q))return say('yunusU',D.el?'Koliyi bir <b>aileye</b> götürelim.':'Şu <b>kolilerden</b> birini al.');
    if(!D.o){await say('yunusU','Herkese yetişmişsin! Şimdi Adem’in uçurtmasını <b>onaralım</b> mı?');if(!await onar3()){await sonra('yunusU');return}D.o=1;await say('yunusU','Uçurtma sağlam oldu! Onu <b>Adem için</b> uçuralım.');}
    if(!await ucurtmaUcur()){await sonra('yunusU');return}await talk('yunus','Bak, ne güzel uçuyor… Adem görse çok <b>sevinirdi</b>.','Bizi <b>unutma</b>. Herkese anlat, olur mu?');await say('yavuz','<b>Söz!</b> Adem’i de sizi de herkese anlatacağım.');await finish('gaz-yardim')}};

SCN.gazze=()=>{U3.sec('gazze');U3.gd=S.q['gaz-ucurtma']?1:0;const yd=()=>Q&&Q.id==='gaz-yardim'?Q.data:null,E=[U3.kisiEnt('yunus',()=>Gaz3.talk()),U3.kisiEnt('adem',()=>say('adem','Benim uçurtmam <b>kırmızı</b>. Rüzgâr ne güzel, değil mi?'),{on:()=>!U3.gd})];
  GKISI.forEach(([id],i)=>E.push(U3.kisiEnt(id,()=>Gaz3.kisi(i),{aile:i,label:()=>{const D=yd();return D&&D.el&&!D.v[i]?'Koliyi ver':CAST[id].name+' ile konuş'}})));
  E.push({x:KOLI[0],z:KOLI[1]+.2,r:1.7,label:'Koli al',koli:1,on:()=>{const D=yd();return!!D&&!D.el&&D.v.some(q=>!q)},act:()=>{Q.data.el=1;Snd.pick();Gaz3.yaz()}},
   {x:-24,z:1,r:2,label:'Denize bak',act:()=>say('pusula',U3.gd?'Deniz hâlâ aynı <b>deniz</b>. Dalgalar kıyıya vuruyor.':'Burası <b>Akdeniz</b>! Gazzeli çocuklar burada yüzmeyi çok sever.')},
   {x:DURAKG[0],z:DURAKG[1],r:2.1,label:'Otobüse bin',oto:1,act:otobusSor(['Kudüs’e dön',()=>otobusle('kudus')])});
  return U3.sahne({city:'kudus',yon:Math.PI/2,start:[-8,1.6],at:{gemi:[-8,1.6]},ents:E})};
{const s=U3.sec;U3.sec=function(id){s.call(this,id);if(this.elKoli)this.elKoli.visible=false;if(id!=='gazze'){Ney.sus(1);this.gok.material.color.set('#ffffff');this.yav.kok.scale.y=this.yav.kok.scale.x}}}
