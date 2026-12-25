// Sayfa içi oynatıcı: sanal oyun koluyla bütün görevleri oynar, taşan yazıları ve kolla ulaşılamayan düğmeleri yazar
window.Bot={log:[],foto:[],gor:{},sec:{},viz:{},imza:'',imT:0,tak:0,bas:0,hazir:0,q0:0,
 yaz(m){this.log.push(m)},
 eks(x,y){__p.axes[0]=Math.max(-1,Math.min(1,x||0));__p.axes[1]=Math.max(-1,Math.min(1,y||0))},
 tus(i,v){__p.buttons[i]={pressed:!!v,value:v?1:0}},
 A(){if(!this.bas)this.bas=2},
 tut(){this.tutA=1},
 basla(yer,L,sure){this.yer=yer;this.L=L;this.sure=sure||110;this.bitti=0;this.q0=Date.now();this.qS={...S.q};if(!this.iv)this.iv=setInterval(()=>{try{this.adim()}catch(e){this.gor['x'+e.message]||this.yaz('BOT-HATA '+e.stack.slice(0,300));this.gor['x'+e.message]=1}},50)},
 // taşma + kolla gezilebilirlik
 bak(){const u=UI.top(),kok=[u&&u.el,$('#goal'),$('#toast'),$('#hint')].filter(Boolean),k=Stage.k,sr=$('#stage').getBoundingClientRect();
  for(const r of kok){if(r.hidden||r===$('#toast')&&!r.classList.contains('show'))continue;const an=r.innerText.trim();if(!an)continue;const key=(r.id||r.className)+'|'+an.slice(0,90);if(this.gor[key]&&this.gor[key]>1)continue;this.gor[key]=(this.gor[key]||0)+1;if(this.gor[key]<2)continue;
   for(const e of [r,...r.querySelectorAll('*')]){if(e.tagName==='CANVAS'||!e.offsetParent&&e!==r)continue;const b=e.getBoundingClientRect(),x0=(b.left-sr.left)/k,y0=(b.top-sr.top)/k,x1=(b.right-sr.left)/k,y1=(b.bottom-sr.top)/k;if(!b.width)continue;
    if(x0<-3||y0<-3||x1>1923||y1>1083){this.yaz(`TASMA-EKRAN ${this.yer} <${e.tagName}.${e.className}> ${[x0,y0,x1,y1].map(Math.round)} "${e.innerText.slice(0,80)}"`);this.foto.push('tasma');break}
    if((e.scrollWidth>e.clientWidth+3||e.scrollHeight>e.clientHeight+6)&&e.clientWidth&&getComputedStyle(e).display!=='inline'&&(e.scrollWidth>e.clientWidth+3||getComputedStyle(e).overflowY!=='visible')){this.yaz(`TASMA-KUTU ${this.yer} <${e.tagName}.${e.className}> ${e.scrollWidth}/${e.clientWidth} ${e.scrollHeight}/${e.clientHeight} "${e.innerText.slice(0,80)}"`);this.foto.push('kutu');break}}
   if(u&&r===u.el){const its=UI.items();if(its.length>1){const f0=u.f,ul=new Set([f0]),q=[f0],mv=Snd.move;Snd.move=()=>{};while(q.length){const f=q.pop();for(const d of ['up','down','left','right']){u.f=f;UI.nav(d);if(u.f&&!ul.has(u.f)){ul.add(u.f);q.push(u.f)}}}Snd.move=mv;UI.focus(f0);const yok=its.filter(e=>!ul.has(e));if(yok.length)this.yaz(`KOL-ULASAMAZ ${this.yer} ${yok.map(e=>e.innerText.trim().slice(0,30))}`)}}}},
 adim(){if(this.bitti||!Game.sc)return;this.tutA=0;const t=Date.now();if(this.bas>0){this.bas--;this.tus(0,this.bas>0);if(this.bas>0)return;return}
  for(const id in S.q)if(S.q[id]!==(this.qS[id]||0)){this.qS[id]=S.q[id];this.yaz(`TAMAM ${id} ${((t-this.q0)/1000).toFixed(0)} sn${this.isin?' (isinlama '+this.isin+')':''}`);this.isin=0;this.q0=t;this.foto.push('odul_'+id)}
  {const q=$('#goal'),z=$('#toast');if(!q.hidden&&z.classList.contains('show')){const A=q.getBoundingClientRect(),B=z.getBoundingClientRect(),x=Math.min(A.right,B.right)-Math.max(A.left,B.left),yy=Math.min(A.bottom,B.bottom)-Math.max(A.top,B.top),k='u'+z.innerText;if(x>0&&yy>0&&!this.gor[k]){this.gor[k]=1;this.yaz(`USTUSTE ${x|0}x${yy|0} kart:"${q.innerText.slice(0,70)}" yazi:"${z.innerText.slice(0,60)}"`);this.foto.push('ust_'+(Q?Q.id:''))}}}
  this.bk=(this.bk||0)+1;if(this.bk%6===0)this.bak();
  const u=UI.top(),M=U3.mod;
  if(this.L.every(k=>S.q[k])&&!u&&!M&&!Game.busy){this.eks(0,0);this.bitti=1;return}
  if(t-this.q0>this.sure*1000){const id=Q?Q.id:this.L.find(k=>!S.q[k]);this.yaz(`BITMEDI ${id} ${this.durum()}`);this.foto.push('bitmedi_'+id);this.q0=t;UI.st.slice().forEach(p=>p.close());if(M)U3.mod=null;Q=null;Game.busy=false;if(id){this.qS[id]=S.q[id]=1}Game.enter(this.yer,'gemi');return}
  const im=(u?u.el.innerText:'')+U3.simdi+(Q?Q.id+JSON.stringify(Q.data):'')+(M&&M.durum?JSON.stringify(M.durum()).replace(/(\.\d)\d+/g,'$1'):'')+Math.round(U3.yav.x)+','+Math.round(U3.yav.z)+$('#goal').innerText;if(im!==this.imza){this.imza=im;this.imT=t}
  if(t-this.imT>14000){this.yaz('TAKILDI '+this.durum());this.foto.push('takildi');this.imT=t;this.sec={};this.viz={};if(!u&&!M){const h=this.hed;if(h){U3.yav.x=h.x;U3.yav.z=h.z+1.3;this.isin=(this.isin||0)+1}}}
  if(u){this.eks(0,0);this.tus(0,0);this.pen(u,t);return}
  if(M){this.modul(M,t);if(!this.bas)this.tus(0,this.tutA);return}
  if(Game.busy){this.eks(0,0);this.tus(0,0);return}
  this.dunya(t)},
 durum(){return JSON.stringify({yer:U3.simdi,Q:Q&&Q.id,d:Q&&Q.data,hedef:$('#goal').innerText,ui:UI.top()?UI.top().el.innerText.slice(0,120):0,mod:U3.mod&&U3.mod.durum?U3.mod.durum():!!U3.mod,p:[+U3.yav.x.toFixed(1),+U3.yav.z.toFixed(1)],h:this.hed&&[this.hed.x,this.hed.z],near:Game.near&&(typeof Game.near.label==='function'?Game.near.label():Game.near.label),busy:Game.busy}).slice(0,600)},
 pen(u,t){if(t-(this.penT||0)<170)return;this.penT=t;const el=u.el,cl=el.className;
  if(cl.includes('map')){const T=TARGET[Q.data.T],pr=Geo.mk(-27,62,31.7,.71);if(!this.hr){this.hr=1;this.A();return}this.tikla(el,pr.x(T.p[0]),pr.y(T.p[1]));return}this.hr=0;
  if(cl.includes('puz')){const m=GALATA,s=1.24,b=el.querySelector('.pcb.f:not(.taken)'),tk=el.querySelector('.pcb.taken.f');if(tk){const q=m.parts.find(q=>q.id===tk.dataset.v);const sl=q.s[(this.pz=(this.pz||0)+1)%q.s.length];this.tikla(el,1240+sl[0]*s,940+sl[1]*s)}else if(b){UI.focus(b);this.A()}return}
  const oc=[...el.querySelectorAll('.oc')];if(oc.length){const go=el.querySelector('[data-v=go]');if(go){UI.focus(go);return this.A()}const k=oc.filter(b=>!b.classList.contains('ok'));const n='s'+oc.length+k.length;this.sec[n]=(this.sec[n]??-1)+1;UI.focus(k[this.sec[n]%k.length]);return this.A()}
  const op=[...el.querySelectorAll('.opt.f')];if(op.length){const m=el.querySelector('p').innerText+'|'+op.map(o=>o.innerText).sort();let k;
   if(op[0].innerText.includes('Bir tane daha al')){const s=this.son,o=Q.data.L.find(q=>q.s.id===s),h=Q.data.b[s]||0,w=o?o.n:0;k=h<w?0:h>w?1:2}
   else if(m.includes('çok güzel gezdin'))k=0;
   else if(el.querySelector('.soluk'))k=0;else{this.sec[m]=(this.sec[m]??-1)+1;k=this.sec[m]%op.length}
   UI.focus(op[k]);return this.A()}
  const hz=el.querySelector('[data-v="!"]');if(hz)UI.focus(hz);else if(!u.f)UI.focus();this.A()},
 tikla(el,x,y){const r=$('#stage').getBoundingClientRect(),c=el.querySelector('canvas')||el;c.dispatchEvent(new MouseEvent('click',{bubbles:true,clientX:r.left+x*Stage.k,clientY:r.top+y*Stage.k}))},
 git(x,z){this.hed={x,z};const y=U3.yav,P=U3.yol(y.x,y.z,x,z),n=P.find(p=>Math.hypot(p[0]-y.x,p[1]-y.z)>.8)||[x,z],a=n[0]-y.x,b=n[1]-y.z,L=Math.hypot(a,b)||1,fx=-Math.sin(U3.yaw),fz=-Math.cos(U3.yaw);this.eks((a*-fz+b*fx)/L,-(a*fx+b*fz)/L);return Math.hypot(x-y.x,z-y.z)},
 dunya(t){this.tus(0,0);const y=U3.yav,E=Game.sc.ents||[],on=e=>!e.on||e.on();
  if(Q&&Q.id.startsWith('mek-')&&typeof mYer==='function'&&mYer(Q.id)!==U3.simdi||!Q&&this.yer==='mekke'&&this.L.some(k=>!S.q[k])&&!this.L.some(k=>!S.q[k]&&mYer(k)===U3.simdi)){const id=Q?Q.id:this.L.find(k=>!S.q[k]);this.eks(0,0);Game.enter(mYer(id),'gemi');return}
  let h=null;try{h=U3.yer[U3.simdi].hedef.call(U3)}catch(e){this.yaz('HEDEF-HATA '+e.message)}
  if(Q&&Q.id==='ist-ingilizce'&&Q.data.L){const o=Q.data.L.find(q=>(Q.data.b[q.s.id]||0)!==q.n);if(o){const e=E.find(q=>q.stall===o.s.id);this.son=o.s.id;h={x:e.x,z:e.z}}else h={x:U3.kisi.emily.x,z:U3.kisi.emily.z}}
  const dk=Q?Q.id+JSON.stringify(Q.data)+Q.obj:'-';if(dk!==this.dk){this.dk=dk;this.viz={}}
  const otoH=h&&E.some(e=>(e.oto||e.ucak)&&Math.hypot(e.x-h.x,e.z-h.z)<2);if(otoH&&this.L.some(k=>!S.q[k])&&!Q)h=null;
  if(h&&this.viz['h'+h.x.toFixed(1)+h.z.toFixed(1)]>3)h=null;
  if(!h){const L=E.filter(e=>on(e)&&!e.oto&&!e.ucak&&e.act&&!this.viz[E.indexOf(e)]).sort((a,b)=>Math.hypot(a.x-y.x,a.z-y.z)-Math.hypot(b.x-y.x,b.z-y.z));if(!L.length){this.viz={};return}h=L[0];h.ara=1}
  const d=this.git(h.x,h.z),n=Game.near;
  if(n&&!n.oto&&!n.ucak&&Math.hypot(n.x-h.x,n.z-h.z)<1.6&&(d<(n.r||2)+.3)){this.eks(0,0);this.viz[E.indexOf(n)]=1;const k='h'+h.x.toFixed(1)+h.z.toFixed(1);this.viz[k]=(this.viz[k]||0)+1;this.bekle=t;this.A();return}
  if(d<.5)this.viz[E.indexOf(h)]=1},
 suCoz(r){return COZYOL.map(i=>[i,(((COZUM[i]-r[i])%(ELKAN[i][0]?4:2))+4)%(ELKAN[i][0]?4:2)]).filter(q=>q[1])},
 modul(M,t){const d=M.durum?M.durum():{},y=U3.yav,s=U3.simdi;this.mt=this.mM===M?this.mt:t;if(this.mM!==M){this.mM=M;this.fc=0;this.cz=null}const ge=t-this.mt;if(!this.fc&&ge>2600){this.fc=1;this.foto.push('oyun_'+(Q?Q.id:s))}
  const seyrek=n=>{if(t-(this.st||0)<n)return false;this.st=t;return true},E=this.eks.bind(this);
  if(M.film||M.tes){E(0,0);if(M.film&&seyrek(2600))this.A();return}
  if(M.tavaf){E(0,0);if(ge<900)return;this.tut();return}
  if(M.ileri&&!M.D||M.alan&&M.alan[0]===37.7){E(0,0);this.tut();return}
  if(M.kal){E(0,0);this.tut();return}
  if(M.alan&&M.alan[0]===-19){E(0,0);if(seyrek(380))this.A();return}
  if('az'in d&&'ay'in d){E(0,0);if(d.at||d.n>6)return;const x=-d.az,z=2.6-d.ay;if(Math.abs(x)<.8&&Math.abs(z)<1.2){if(seyrek(500))this.A()}else E(Math.abs(x)>=.8?Math.sign(x):0,Math.abs(z)>=1.2?-Math.sign(z):0);return}
  if('ha'in d){if(d.ha==null||d.bek>0){E(0,0);return}const x=Math.atan2(Math.sin(d.ha-d.a),Math.cos(d.ha-d.a)),z=d.hh-d.h;if(Math.hypot(x*Math.cos(d.h),z)<.06){E(0,0);if(seyrek(260))this.A()}else E(Math.abs(x)>.02?Math.max(-1,Math.min(1,x*9||0))+Math.sign(x)*.3:0,Math.abs(z)>.02?-(z*9+Math.sign(z)*.3):0);return}
  if(M.kagit){if(d.son){E(0,0);return}const q=ATL[d.i];if(this.git(q[1],q[2])<1.8){E(0,0);if(seyrek(320))this.A()}return}
  if(M.dk){if(d.son){E(0,0);return}const f=((d.d-d.dk)%720+720)%720;if(!f){E(0,0);if(seyrek(300))this.A()}else{E(f<360?1:-1,0)}return}
  if(M.kayik){if(d.h&&!d.son)this.git(...d.h);else E(0,0);return}
  if(M.pano||M.onar||M.don){E(0,0);if(!M.pano&&seyrek(320))this.A();return}
  if(M.uc&&s==='gazze'){const h=M.uc.h;if(!h)return E(0,0);const a=h[0]-M.uc.z,b=h[1]-M.uc.y;E(-a*.9,-b*.9);return}
  if(M.soz){if(d.n>4)return E(0,0);const q=SOZ3[d.h];if(this.git(q[2],q[3])<1.2){E(0,0);if(seyrek(420))this.A()}return}
  if(M.kemer){if(d.s!==d.d)E(d.d?1:-1,0);else{E(0,0);if(seyrek(560))this.A()}return}
  if(M.uc){const h=d.h;if(!h||d.in)return E(0,0);E((h[0]-d.ox)*.6,-(h[1]-d.oy)*.6);return}
  if(M.su3){if(d.son)return E(0,0);if(!this.cz){this.cz=this.suCoz(d.r)||[];if(!this.cz.length)this.yaz('SU COZULEMEDI')}const c=this.cz[0];if(!c)return E(0,0);if(d.c===c[0]){E(0,0);if(seyrek(320)){this.A();if(--c[1]<1)this.cz.shift()}}else{const a=c[0]%4-d.c%4,b=(c[0]>>2)-(d.c>>2);E(Math.sign(a),a?0:Math.sign(b))}return}
  if(M.ipek){if(d.dal||d.bit)return E(0,0);const k=d.b.findIndex((q,i)=>!!q!==!!d.ol[i]),w=k<0?6:k;if(d.c===w){E(0,0);if(seyrek(340))this.A()}else if(w===6){if(t%600<120)E(0,1);else E(0,0)}else if(d.c===6){if(t%600<120)E(0,-1);else E(0,0)}else if(t%500<100)E(w>d.c?1:-1,0);else E(0,0);return}
  if(M.cati){if(d.yag)return E(0,0);const k=[...d.v].findIndex(q=>q==='0'),c=k%4,r=k>>2;if(d.c===c&&d.r===r){E(0,0);if(seyrek(320))this.A()}else if(t%500<100)E(Math.sign(c-d.c),c!==d.c?0:-Math.sign(r-d.r));else E(0,0);return}
  if(M.pir){if(d.ek)return E(0,0);if(d.c===d.dog){E(0,0);if(seyrek(500))this.A()}else if(t%500<100)E(Math.sign(d.dog-d.c),0);else E(0,0);return}
  if(M.ota){if(d.bit)return E(0,0);const v=M.ota.v,w=OTP.findIndex(q=>!v[q[0]]&&q[3].every(k=>v[k]));if(d.c===w){E(0,0);if(seyrek(340))this.A()}else if(t%500<100)E(Math.sign(w-d.c),0);else E(0,0);return}
  if(M.kas){E(0,0);if(!d.bit&&KASIK[d.r][d.c]==='0'){if(seyrek(260))this.A()}else if(!d.bit&&t%500<100)E(1,0);return}
  if(M.sof){if(d.ek)return E(0,0);if(d.n===d.dog){E(0,0);if(seyrek(500))this.A()}else if(t%500<100)E(Math.sign(d.dog-d.n),0);else E(0,0);return}
  if(M.tren){if(d.dev===0&&d.x>94&&d.x<112){E(0,0);if(seyrek(700))this.A()}else E(1,0);return}
  if(M.yuru){let h=M.hedef&&M.hedef();if(!h&&d.L&&d.L[0])h=d.L[0];if(!h&&U3.son)h=U3.son;if(!h){E(0,0);if(seyrek(700))this.A();return}if(this.git(h.x,h.z)<1.15){if(!d.L)E(0,0);if(!d.L&&seyrek(400))this.A()}return}
  E(0,0);if(seyrek(900))this.A()}};
