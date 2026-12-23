'use strict';
/* Mektep: ilk beş Kur'an harfi. Süre, can, yarış yok. Harf sesi asla sentezlenmez. */
const T_='\u0640'; // uzatma çizgisi: bağlanan biçimleri gösterir
const LET=[
 {id:'elif',n:'Elif',c:'ا',body:'ا',num:0,f:{bas:'ا',orta:T_+'ا',son:T_+'ا'}},
 {id:'be',n:'Be',c:'ب',body:'ٮ',num:1,pos:'alt',f:{bas:'ب'+T_,orta:T_+'ب'+T_,son:T_+'ب'}},
 {id:'te',n:'Te',c:'ت',body:'ٮ',num:2,pos:'ust',f:{bas:'ت'+T_,orta:T_+'ت'+T_,son:T_+'ت'}},
 {id:'se',n:'Se',c:'ث',body:'ٮ',num:3,pos:'ust',f:{bas:'ث'+T_,orta:T_+'ث'+T_,son:T_+'ث'}},
 {id:'cim',n:'Cim',c:'ج',body:'ح',num:1,pos:'alt',f:{bas:'ج'+T_,orta:T_+'ج'+T_,son:T_+'ج'}}
];
/* Aile kaydıyla duyulan dualar */
const DUA=[{id:'besmele',n:'Eûzü-Besmele'},{id:'tekbir',n:'Bismillâhi Allâhü ekber'}];
/* Hazır harf sesleri: insan kaydı, değiştirilmeden. Okuyan Ruaa Ghareeb, Wikimedia Commons, CC BY-SA 4.0 (ses/KAYNAK.txt).
   Aile kaydı varsa her zaman o çalınır. */
const SES={elif:1,be:1,te:1,se:1,cim:1};
/* Aile kayıtları: yalnızca bu bilgisayarda, IndexedDB içinde */
const Rec={has:{},db:null,
  open(){return this.db?Promise.resolve(this.db):new Promise((r,j)=>{const q=indexedDB.open('seyyah-ses',1);q.onupgradeneeded=()=>q.result.createObjectStore('rec');q.onsuccess=()=>r(this.db=q.result);q.onerror=()=>j(q.error)})},
  async tx(m,f){const d=await this.open();return new Promise((r,j)=>{const t=d.transaction('rec',m),q=f(t.objectStore('rec'));t.oncomplete=()=>r(q.result);t.onerror=()=>j(t.error)})},
  async scan(){try{const k=await this.tx('readonly',s=>s.getAllKeys());this.has={};k.forEach(x=>this.has[x]=1)}catch(e){this.has={}}},
  async put(id,b){await this.tx('readwrite',s=>s.put(b,id));this.has[id]=1},
  async del(id){await this.tx('readwrite',s=>s.delete(id));delete this.has[id]},
  var(id){return!!(this.has[id]||SES[id]&&S.set.harf!==false)},
  async play(id,hazir){const n=this.n=(this.n||0)+1;try{let b,v=1;if(this.has[id]&&!hazir)b=await this.tx('readonly',s=>s.get(id));
      else if(SES[id]){v=.55;b='ses/'+id+'.wav';if(location.protocol!=='file:'){const r=await fetch(b);if(!r.ok)throw 0;b=await r.blob()}}
      if(!b||n!==this.n)return;if(this.a)this.a.pause();const a=this.a=new Audio(typeof b==='string'?b:URL.createObjectURL(b));a.volume=v;a.onended=()=>{if(a.src.startsWith('blob:'))URL.revokeObjectURL(a.src)};await a.play()}catch(e){if(n===this.n&&(!e||e.name!=='AbortError'))toast(e&&e.name==='NotAllowedError'?'Ses için bir kez klavyeye ya da fareye bas.':'Ses çalınamadı.')}},
  stop(){this.n=(this.n||0)+1;if(this.a){this.a.pause();this.a=null}}};
/* Kalemin yolu: 620 px Amiri gövdesine göre, yazı çapasından uzaklıklar. Yazılış yönü gerçek yazıdaki gibidir. */
const YOL={elif:{y:790,p:[[-5,-430],[-12,-360],[3,-200],[12,-90],[9,0]]},
 be:{y:620,p:[[215,-230],[232,-120],[205,-75],[100,-35],[-50,-27],[-160,-45],[-225,-90],[-230,-135],[-198,-195]]},
 cim:{y:540,p:[[-140,-95],[-80,-135],[50,-120],[180,-130],[60,-105],[-30,-70],[-100,-10],[-150,80],[-150,170],[-115,250],[-30,293],[100,293],[255,262]]}};
YOL.te=YOL.se=YOL.be;
const nokYer=(L,k,n,pos)=>{const c=L.id==='cim',x=c?26:0,y=pos==='ust'?(c?-400:-320):(c?33:137),u=pos==='ust'?1:-1;return n===1?[x,y]:n===2?[x+(k?55:-55),y]:k<2?[x+(k?55:-55),y+u*18]:[x,y-u*60]};
const elmas=(c,x,y,r,col)=>po(c,[x,y-r,x+r,y,x,y+r,x-r,y],col);
/* Gece rengi tahta: harfler ışıkla yazılır */
const tahta=(()=>{let v;return c=>{if(!v){v=document.createElement('canvas');v.width=1920;v.height=1080;const q=v.getContext('2d');box(q,0,0,1920,1080,gr(q,0,1080,'#12344a','#1c5560','#2a6b66'));q.globalAlpha=.1;for(let y=60;y<1080;y+=120)for(let x=60+(y/120%2|0)*60;x<1920;x+=120)star(q,x,y,26,8,.72,0,'#bfe6da');q.globalAlpha=1;box(q,0,960,1920,120,'#8a5a33');box(q,0,960,1920,10,'#c98d58')}c.drawImage(v,0,0)}})();
function kandil(c,x,y,on,t){ln(c,[x,0,x,y-60],'#b98a35',5);if(on){const f=1+Math.sin(t*5)*.05;el(c,x,y,190*f,170*f,'rgba(255,214,120,.16)');el(c,x,y,110*f,100*f,'rgba(255,214,120,.3)')}po(c,[x-46,y-44,x+46,y-44,x+26,y+36,x-26,y+36],on?'#ffd873':'#6f8d8f');rr(c,x-52,y-62,104,22,8,'#b98a35');rr(c,x-32,y+32,64,16,7,'#b98a35')}
const harfYaz=(c,h,x,y,px,col)=>{c.font=px+'px Amiri';c.textAlign='center';c.textBaseline='alphabetic';c.fillStyle=col;c.fillText(h,x,y)};
const NOTA=[262,294,330,392,440,523,587,659,784,880];
const Lesson={
  card(o){return new Promise(res=>{const p=UI.open({cls:'full lesson',focus:o.focus,html:`<div class="ls"><div class="lh"><b>${o.h}</b></div>${o.html}<div class="mb"><span>${g('MOVE')} Seç</span><span>${g('A')} Tamam</span><span>${g('B')} Çık</span></div></div>`,
    onPress(v,f){const r=o.on?o.on(v,f,p):v;if(r!==undefined){p.close();res(r)}},onB(){p.close();res(null)}})})},
  async open(i){const L=LET[i],isNew=i===S.let;Snd.hush();
    while(!isNew){const c=await choose('pusula',`<b>${L.n}</b> ile ne yapalım?`,['Işıkla yeniden yaz','Pusula’yı bul!',...(Rec.var(L.id)?['Harfi dinle']:[])],{back:true});if(c<0)return;if(c===2){await this.dinle(i);continue}if(c===1){if(await this.find(i))Srs.add('h:'+L.id);return}break}
    if(!await this.yaz(i))return;
    if(await this.find(i)===null)return;
    Srs.add('h:'+L.id);
    if(isNew){S.let++;Save.rollDay();S.day.n++;Save.write();Snd.lamp();toast(S.let<5?`✨ <b>${L.n}</b> kandili yandı! Sırada <b>${LET[S.let].n}</b> var.`:'✨ Beş kandilin hepsi yandı. Maşallah!',4200);await Day.maybe()}
    else Save.write()},
  /* Harfi büyükçe gösterir ve okur */
  dinle(i){const L=LET[i],X=960;let tm=0;const cal=()=>{tm=0;Rec.play(L.id)},o={cik:'Geri',bar:`<span>${g('A')} Tekrar dinle</span>`,init(){o.bas(L.n,'Dinle, sen de söyle.');cal()},A:cal,Y:cal,
      tick(c,dt,t){tm+=dt;tahta(c);const z=1+Math.max(0,.1-tm*.12)+Math.sin(t*3)*.008;el(c,X,540,430,330,'rgba(255,220,130,.14)');c.save();c.translate(X,540);c.scale(z,z);c.shadowColor='#ffc85a';c.shadowBlur=50;harfYaz(c,L.c,0,YOL[L.id].y-540,620,'#ffe08a');c.restore();cat(c,300,968-(tm<1.4?Math.abs(Math.sin(t*6))*40:0),1.9,{t,dir:1})}};
    return sahne(o)},
  /* 1) ışıkla yaz  2) noktayı uçur  3) harf parlar */
  yaz(i){const L=LET[i],Y=YOL[L.id],X=960,P0=Y.p,N=[];for(let k=0;k<P0.length-1;k++){const a=P0[k-1]||P0[k],b=P0[k],d=P0[k+1],e=P0[k+2]||d;for(let j=0;j<12;j++){const t=j/12,h=q=>.5*(2*b[q]+(d[q]-a[q])*t+(2*a[q]-5*b[q]+4*d[q]-e[q])*t*t+(3*b[q]-a[q]-3*d[q]+e[q])*t*t*t);N.push([X+h(0),Y.y+h(1)])}}N.push([X+P0.at(-1)[0],Y.y+P0.at(-1)[1]]);
    const U=[0];for(let k=1;k<N.length;k++)U.push(U[k-1]+Math.hypot(N[k][0]-N[k-1][0],N[k][1]-N[k-1][1]));const tot=U.at(-1),yer=s=>{s=clamp(s,0,tot);let k=1;while(k<U.length-1&&U[k]<s)k++;const a=(s-U[k-1])/(U[k]-U[k-1]||1);return[lerp(N[k-1][0],N[k][0],a),lerp(N[k-1][1],N[k][1],a)]};
    const nS=Math.round(tot/85),St=Array.from({length:nS},(_,k)=>tot*(k+.6)/nS);let s=0,v=0,al=0,ph='yaz',tm=0,D=[],bos=true,sal=0,zip=0,yanlis=null,kurulu=false;const tz=[];
    const lay=document.createElement('canvas');lay.width=1920;lay.height=1080;const lc=lay.getContext('2d');
    const pat=(x,y,n,col)=>{for(let k=0;k<n;k++){const a=Math.random()*TAU,q=60+Math.random()*220;tz.push({x,y,vx:Math.cos(a)*q,vy:Math.sin(a)*q-60,t:0,c:col})}};
    const at=pos=>{if(ph!=='nok'||D.some(d=>d.t<1))return;const k=D.length;D.push({t:0,k,pos,a:[X,878],b:nokYer(L,k,L.num,pos)});Snd.tone(300,0,.22,.05,'triangle',pos==='ust'?760:480)};
    const o={ust:1,bar:`<span>${g('MOVE')} Kalemi götür</span><span>${g('A')} Basılı tut: ilerle</span>`,init(){$('#toast').classList.remove('show');o.bas(`${L.n} yazalım`,'Işığı takip et!')},
      A(){if(ph==='nok'&&Input.dev==='mouse'){if(kurulu)at(Input.mouse.y<Y.y-60+(L.id==='cim'?-60:0)?'ust':'alt')}else if(ph==='nok'){Snd.hint();o.bas('Nokta nereye?',`Yön seç: yukarı ↑ ya da aşağı ↓`)}else if(ph==='par'&&tm>.8)bitir()},Y(){if(ph==='par'&&tm>.65&&Rec.var(L.id)){tm=.9;Rec.play(L.id)}},
      tick(c,dt,t){tm+=dt;sal=Math.max(0,sal-dt);zip=Math.max(0,zip-dt);const q=yer(s),q2=yer(s+34);let tx=q2[0]-q[0],ty=q2[1]-q[1];const m=Math.hypot(tx,ty)||1;tx/=m;ty/=m;
        if(ph==='yaz'){const [ix,iy]=yon(q[0],q[1]),d=ix*tx+iy*ty;let w=Input.aHeld?1:Math.hypot(ix,iy)>.25&&d>-.2?Math.max(.55,d):0;v=lerp(v,w*430,1-Math.pow(.01,dt));s=Math.min(tot,s+v*dt);
          while(al<nS&&s>=St[al]){const z=yer(St[al]);Snd.tone(NOTA[al%10]*(al>9?2:1),0,.3,.055,'triangle');pat(z[0],z[1],5,'#ffe6a8');al++}
          if(s>=tot-1){tm=0;if(L.num){ph='nok';bos=false;$('.mb',UI.top().el).innerHTML=`<span>${g('MOVE')} Yukarı ya da aşağı uçur</span><span>${g('B')} Sonra</span>`;o.bas('Nokta nereye?','Sağdaki harfe bak: yukarı ↑ mı, aşağı ↓ mı?')}else parla()}}
        if(ph==='nok'){if(!Input.mouse.down)kurulu=true;const iy=Input.y;if(Math.abs(iy)<.3)bos=true;else if(bos&&Math.abs(iy)>.55&&tm>.3){bos=false;at(iy<0?'ust':'alt')}
          const d=D.at(-1);if(d&&d.t<1){d.t=Math.min(1,d.t+dt/.42);if(d.t>=1){if(d.pos!==L.pos){D.pop();yanlis={...d,t:0};sal=.4;Snd.hint();o.bas('Hop, geri geldi!',`${L.n} ${L.num>1?'noktalarını':'noktasını'} <b>${L.pos==='ust'?'yukarı ↑':L.id==='cim'?'karnına, aşağı ↓':'aşağı ↓'}</b> ister.`)}
            else{Snd.good();pat(X+d.b[0],Y.y+d.b[1],14,'#ffd873');if(D.length===L.num){ph='bek';setTimeout(parla,350)}else o.bas(`${D.length} nokta oldu`,'Bir tane daha uçur!')}}}}
        if(yanlis){yanlis.t+=dt/.5;if(yanlis.t>=1)yanlis=null}
        if(ph==='par'&&tm>(Rec.var(L.id)?4.6:3.4))bitir();
        // çizim
        tahta(c);kandil(c,1640,215,ph==='par',t);const par=ph==='par';
        if(par){c.save();c.translate(X,540);c.rotate(t*.12);for(let k=0;k<12;k++){c.rotate(TAU/12);po(c,[0,0,1500,-115,1500,115],'rgba(255,220,130,.07)')}c.restore();el(c,X,540,430,330,'rgba(255,220,130,.14)')}
        rr(c,1500,330,280,400,[140,140,14,14],'#8a5a33');rr(c,1516,346,248,368,[124,124,10,10],'#fff3d2');harfYaz(c,L.c,1640,L.id==='cim'?520:L.id==='elif'?620:590,215,'#1d4d4a');c.font='bold 46px '+FONT;c.fillStyle='#3a2414';c.fillText(L.n,1640,694);
        if(par){const z=1+Math.max(0,.12-tm*.2)+Math.sin(t*3)*.008;c.save();c.translate(X,540);c.scale(z,z);c.shadowColor='#ffc85a';c.shadowBlur=50;harfYaz(c,L.c,0,Y.y-540,620,'#ffe08a');c.restore()}
        else{harfYaz(c,L.body,X,Y.y,620,'rgba(210,240,235,.2)');
          lc.clearRect(0,0,1920,1080);lc.lineCap=lc.lineJoin='round';lc.strokeStyle='#fff';lc.lineWidth=124;lc.beginPath();lc.moveTo(...N[0]);for(let k=1;k<N.length&&U[k]<=s;k++)lc.lineTo(...N[k]);lc.lineTo(...q);if(s>2||ph!=='yaz')lc.stroke();lc.globalCompositeOperation='source-in';if(ph==='yaz')harfYaz(lc,L.body,X,Y.y,620,'#ffe08a');else{lc.globalCompositeOperation='source-over';lc.clearRect(0,0,1920,1080);harfYaz(lc,L.body,X,Y.y,620,'#ffe08a')}lc.globalCompositeOperation='source-over';c.drawImage(lay,0,0);
          if(ph==='yaz'){for(let k=al;k<nS;k++){const z=yer(St[k]);star(c,z[0],z[1],15+Math.sin(t*5+k)*3,5,.45,t+k,'#fff')}
            const n=yer(s+75);if(tot-s>60){const a=Math.atan2(ty,tx);c.save();c.translate(n[0]+tx*20,n[1]+ty*20);c.rotate(a);po(c,[26+Math.sin(t*6)*7,0,-10,-22,-10,22],'#ff9d4d');c.restore()}
            el(c,q[0],q[1],44+Math.sin(t*7)*5,44+Math.sin(t*7)*5,'rgba(255,236,170,.45)');el(c,q[0],q[1],18,18,'#fff');c.save();c.translate(q[0],q[1]);c.rotate(.55);po(c,[0,0,-13,-44,13,-44],'#3a2414');rr(c,-13,-230,26,190,8,'#c98d58');rr(c,-13,-230,9,190,5,'#e2b27c');c.restore()}
          if(ph==='nok'||ph==='bek'){if(ph==='nok')for(const pos of ['ust','alt']){const z=nokYer(L,0,1,pos),r=66+Math.sin(t*4)*6;c.setLineDash([16,14]);c.strokeStyle='rgba(255,255,255,.55)';c.lineWidth=6;el(c,X+z[0],Y.y+z[1],L.num>1?r+42:r,r,'rgba(255,255,255,.05)');c.stroke();c.setLineDash([]);const yx=X+z[0]+(L.num>1?165:130),yy=Y.y+z[1],u=pos==='ust'?-1:1;po(c,[yx-24,yy-u*12,yx+24,yy-u*12,yx,yy+u*26],'#ff9d4d')}
            for(const d of D){const e=1-Math.pow(1-d.t,3),x=lerp(d.a[0],X+d.b[0],e)+Math.sin(d.t*Math.PI)*90,y=lerp(d.a[1],Y.y+d.b[1],e);if(d.t<1)el(c,x,y,56,56,'rgba(255,220,130,.35)');elmas(c,x,y,49,'#ffe08a')}
            if(yanlis){const e=yanlis.t;elmas(c,lerp(X+yanlis.b[0],X,e),lerp(Y.y+yanlis.b[1],878,e)-Math.sin(e*Math.PI)*60,49,'#ffb36b')}
            if(ph==='nok'&&(!D.length||D.at(-1).t>=1)&&!yanlis)for(let k=0,m=L.num-D.length;k<m;k++){const x=X+(k-(m-1)/2)*120;el(c,x,878,54,54,'rgba(255,220,130,.25)');elmas(c,x,878+Math.sin(t*4+k)*6,44,'#ffe08a')}}}
        cat(c,300,968-(par?Math.abs(Math.sin(t*6))*70:0),1.9,{t,dir:1});
        for(const z of tz){z.t+=dt;z.x+=z.vx*dt;z.y+=z.vy*dt;z.vy+=300*dt;star(c,z.x,z.y,Math.max(0,13*(1-z.t)),5,.45,z.t*4,z.c)}for(let k=tz.length;k--;)if(tz[k].t>1)tz.splice(k,1)}};
    const parla=()=>{ph='par';tm=0;$('.mb',UI.top().el).innerHTML=`<span>${g('A')} Devam</span><span>${g('B')} Sonra</span>`;pat(X,540,40,'#ffd873');Snd.lamp();if(Rec.var(L.id)){setTimeout(()=>{if(ph==='par'&&!o.son)Rec.play(L.id)},650);o.bas(`İşte ${L.n}!`,`Dinle, sen de söyle. <span class="yd">${g('Y')} Tekrar dinle</span>`)}else o.bas(`İşte ${L.n}!`,L.num?`${L.num} nokta, ${L.pos==='ust'?'üstte':L.id==='cim'?'karnında':'altta'}.`:'Dümdüz, noktası yok.')},bitir=()=>{if(ph==='bit')return;ph='bit';Rec.stop();o.bit()};
    return sahne(o)},
  /* Pusula üç kapıdan birinin arkasında: doğru harfin kapısını aç. Sonuç: true, vazgeçince null */
  find(i,bas){const L=LET[i],pool=shuffle(LET.filter(q=>q!==L)),near=pool.filter(q=>q.body===L.body),K=shuffle([L,...near.concat(pool.filter(q=>!near.includes(q))).slice(0,2)]).map(q=>({q,a:0,ac:0}));let f=1,bos=true,son=0;const XX=[430,960,1490],G=370;
    const o={bar:`<span>${g('MOVE')} Kapı seç</span><span>${g('A')} Aç</span>`,init(){$('#toast').classList.remove('show');o.bas('Pusula saklandı!',`<b>${L.n}</b> kapısının arkasında. Hangisi?`)},
      A(){if(son)return;if(Input.dev==='mouse'){const k=XX.findIndex(x=>Math.abs(Input.mouse.x-x)<G/2+10);if(k<0||Input.mouse.y<230||Input.mouse.y>970)return;f=k}const d=K[f];if(d.ac)return;d.ac=1;if(d.q===L){son=.01;Snd.good();o.bas('Buldun!',`Bu <b>${L.n}</b>. Miyav!`);if(Rec.var(L.id))setTimeout(()=>Rec.play(L.id),350)}else{Snd.hint();o.bas(`Bu ${d.q.n}`,`Burada yokum! <b>${L.n}</b> kapısına bak.`)}},
      tick(c,dt,t){if(son){son+=dt;if(son>2.1){son=-1e9;o.bit();return}}else if(Input.dev==='mouse'){const k=XX.findIndex(x=>Math.abs(Input.mouse.x-x)<G/2);if(k>=0)f=k}else{const x=Input.x;if(Math.abs(x)<.3)bos=true;else if(bos&&Math.abs(x)>.55){bos=false;f=clamp(f+Math.sign(x),0,2);Snd.move()}}
        tahta(c);K.forEach((d,k)=>{d.a=lerp(d.a,d.ac,1-Math.pow(.01,dt));const x=XX[k],ok=d.q===L,on=k===f&&!son;if(on)rr(c,x-G/2-34,236,G+68,740,[218,218,20,20],'#ffb545');rr(c,x-G/2-20,250,G+40,720,[204,204,12,12],'#8a5a33');rr(c,x-G/2,270,G,700,[185,185,0,0],ok&&d.ac?'#ffe7a8':'#0d2733');
          c.save();c.beginPath();c.roundRect(x-G/2,270,G,700,[185,185,0,0]);c.clip();if(ok&&d.a>.05)cat(c,x-20,950-Math.abs(Math.sin(t*6))*60*d.a,2,{t,dir:1});else if(d.ac){c.font='bold 64px '+FONT;c.textAlign='center';c.textBaseline='middle';c.fillStyle='#9fc7c4';c.fillText(d.q.n,x,860)}
          c.translate(0,-d.a*(ok?470:300));rr(c,x-G/2,270,G,700,[185,185,0,0],'#fff3d2');for(const m of [-1,0,1])box(c,x+m*92-2,270,4,700,'rgba(138,90,51,.13)');harfYaz(c,bas?d.q.f.bas:d.q.c,x,d.q.id==='cim'?610:d.q.id==='elif'?740:700,300,'#1d4d4a');box(c,x-G/2,952,G,18,'#c98d58');c.restore()})}};
    return sahne(o).then(r=>r||null)},
  /* İsteğe bağlı: kelime içindeki biçimler */
  async bicim(i){$('#toast').classList.remove('show');const L=LET[i],F=L.f,el0=L.id==='elif',T={bas:'başta',orta:'ortada',son:'sonda'};
    if(await this.card({h:`${L.n} kelimede`,html:`<div class="forms"><div><span class="ar">${F.bas}</span><b>Başta</b></div><div><span class="ar">${F.orta}</span><b>Ortada</b></div><div><span class="ar">${F.son}</span><b>Sonda</b></div></div><p>${el0?'Elif yalnızca sağındaki harfin elini tutar.':'Harfler kelimede el ele tutuşur. Noktası hiç değişmez.'}</p><button class="btn f" data-v="1">Anladım</button>`,focus:'[data-v="1"]'})===null)return;
    const k=(el0?['bas','son']:['bas','orta','son'])[rnd(el0?2:3)],why={bas:el0?'Başta tek başına durur.':'Başta soluna el uzatır.',orta:'Ortada iki eli de tutar.',son:'Sonda sağındakinin elini tutar.'};
    if(await this.pickCard(L,`Hangisi <b>${T[k]}</b> durur?`,shuffle(el0?['bas','son']:['bas','orta','son']).map(o=>({h:F[o],ok:o===k,m:why[k]})))===null)return;
    (S.frm=S.frm||{})[L.id]=1;Save.write();toast('Harika! Artık kelimede de tanırsın.')},
  pickCard(L,q,ops){return this.card({h:L.n,html:`<h2>${q}</h2><div class="forms pick">${ops.map((o,i)=>`<button class="f ar" data-v="${i}">${o.h}</button>`).join('')}</div><p class="hint">&nbsp;</p>`,on(v,f,p){const o=ops[+v];if(o.ok){Snd.good();return 1}Snd.hint();f.classList.add('soft');$('.hint',p.el).innerHTML=o.m;UI.focus(f)}})}
};
