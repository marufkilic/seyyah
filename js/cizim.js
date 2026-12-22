'use strict';
/* Bütün resimler burada kodla çizilir; dışarıdan görsel kullanılmaz. */
const P={ink:'#22313b',cream:'#fbf1dc',saf:'#f2a93b',brick:'#c4533a',teal:'#12616e',sea:'#1f7f8c',seaD:'#0f4a58',sage:'#7f9f6d',wood:'#a56b3e',woodD:'#7a4a29',woodL:'#c98d58',stone:'#d8c7a8',stoneD:'#b9a585'};
function rr(c,x,y,w,h,r,f){c.beginPath();c.roundRect(x,y,w,h,r);if(f){c.fillStyle=f;c.fill()}}
function box(c,x,y,w,h,f){c.fillStyle=f;c.fillRect(x,y,w,h)}
function el(c,x,y,rx,ry,f,rot=0){c.beginPath();c.ellipse(x,y,Math.abs(rx),Math.abs(ry),rot,0,TAU);if(f){c.fillStyle=f;c.fill()}}
function po(c,pts,f){c.beginPath();for(let i=0;i<pts.length;i+=2)i?c.lineTo(pts[i],pts[i+1]):c.moveTo(pts[0],pts[1]);c.closePath();if(f){c.fillStyle=f;c.fill()}}
function ln(c,pts,col,w){c.beginPath();for(let i=0;i<pts.length;i+=2)i?c.lineTo(pts[i],pts[i+1]):c.moveTo(pts[0],pts[1]);c.strokeStyle=col;c.lineWidth=w;c.stroke()}
function gr(c,y0,y1,...s){const q=c.createLinearGradient(0,y0,0,y1);s.forEach((k,i)=>q.addColorStop(i/(s.length-1),k));return q}
function star(c,x,y,r,n,inner,rot,f){c.beginPath();for(let i=0;i<n*2;i++){const a=rot+i*Math.PI/n,q=i%2?r*inner:r;c.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}c.closePath();c.fillStyle=f;c.fill()}
function seeded(s){return()=>(s=(s*16807)%2147483647)/2147483647}

/* ---------- Bayraklar (x,y sol üst; h yükseklik) dönen: genişlik ---------- */
const FLAG={
  tr:{n:'Türkiye',r:1.5,d(c,h){box(c,0,0,1.5*h,h,'#e30a17');el(c,.5*h,.5*h,.25*h,.25*h,'#fff');el(c,.5625*h,.5*h,.2*h,.2*h,'#e30a17');star(c,(.3625+1/3+.125)*h,.5*h,.125*h,5,.382,Math.PI,'#fff')}},
  gb:{n:'Birleşik Krallık',r:2,d(c,h){const w=2*h,u=h/30;c.save();c.beginPath();c.rect(0,0,w,h);c.clip();box(c,0,0,w,h,'#012169');ln(c,[0,0,w,h],'#fff',6*u);ln(c,[w,0,0,h],'#fff',6*u);
    c.save();c.beginPath();c.moveTo(30*u,15*u);c.lineTo(60*u,15*u);c.lineTo(60*u,30*u);c.closePath();c.moveTo(30*u,15*u);c.lineTo(30*u,30*u);c.lineTo(0,30*u);c.closePath();c.moveTo(30*u,15*u);c.lineTo(0,15*u);c.lineTo(0,0);c.closePath();c.moveTo(30*u,15*u);c.lineTo(30*u,0);c.lineTo(60*u,0);c.closePath();c.clip();
    ln(c,[0,0,w,h],'#c8102e',4*u);ln(c,[w,0,0,h],'#c8102e',4*u);c.restore();
    box(c,25*u,0,10*u,h,'#fff');box(c,0,10*u,w,10*u,'#fff');box(c,27*u,0,6*u,h,'#c8102e');box(c,0,12*u,w,6*u,'#c8102e');c.restore()}},
  az:{n:'Azerbaycan',r:2,d(c,h){box(c,0,0,2*h,h/3+1,'#0092bc');box(c,0,h/3,2*h,h/3+1,'#e4002b');box(c,0,2*h/3,2*h,h/3,'#00ae65');el(c,.978*h,.5*h,.15*h,.15*h,'#fff');el(c,1.008*h,.5*h,.125*h,.125*h,'#e4002b');star(c,1.075*h,.5*h,.083*h,8,.6,0,'#fff')}},
  jp:{n:'Japonya',r:1.5,d(c,h){box(c,0,0,1.5*h,h,'#fff');el(c,.75*h,.5*h,.3*h,.3*h,'#bc002d')}},
  ma:{n:'Fas',r:1.5,d(c,h){box(c,0,0,1.5*h,h,'#c1272d');c.save();c.translate(.75*h,.5*h);c.beginPath();for(let i=0;i<5;i++){const a=-Math.PI/2+i*2*TAU/5;c.lineTo(Math.cos(a)*.25*h,Math.sin(a)*.25*h)}c.closePath();c.strokeStyle='#006233';c.lineWidth=.045*h;c.lineJoin='miter';c.stroke();c.restore()}},
  no:{n:'Norveç',r:22/16,d(c,h){const u=h/16;box(c,0,0,22*u,h,'#ba0c2f');box(c,6*u,0,4*u,h,'#fff');box(c,0,6*u,22*u,4*u,'#fff');box(c,7*u,0,2*u,h,'#00205b');box(c,0,7*u,22*u,2*u,'#00205b')}},
  is:{n:'İzlanda',r:25/18,d(c,h){const u=h/18;box(c,0,0,25*u,h,'#02529c');box(c,7*u,0,4*u,h,'#fff');box(c,0,7*u,25*u,4*u,'#fff');box(c,8*u,0,2*u,h,'#dc1e35');box(c,0,8*u,25*u,2*u,'#dc1e35')}},
  fr:{n:'Fransa',r:1.5,d(c,h){box(c,0,0,h/2+1,h,'#002654');box(c,h/2,0,h/2+1,h,'#fff');box(c,h,0,h/2,h,'#ce1126')}}
};
function flag(c,id,x,y,h,wave){const F=FLAG[id],w=F.r*h;c.save();c.translate(x,y);if(wave===undefined){F.d(c,h);c.strokeStyle='rgba(34,49,59,.35)';c.lineWidth=2;c.strokeRect(0,0,w,h)}
  else{ // dalgalanan bayrak: dikey dilimler
    const id2=id+'@'+h;let b=flag.cache[id2];if(!b){b=document.createElement('canvas');b.width=Math.ceil(w*2);b.height=h*2;const q=b.getContext('2d');q.scale(2,2);F.d(q,h);flag.cache[id2]=b}
    const n=24;for(let i=0;i<n;i++){const X=w*i/n,a=i/n,o=Math.sin(wave*3-a*5)*h*.05*a*1.6;c.drawImage(b,b.width*i/n,0,b.width/n,b.height,X,o,w/n+.8,h);c.fillStyle=`rgba(20,30,40,${.09*Math.max(0,Math.cos(wave*3-a*5))*a})`;c.fillRect(X,o,w/n+.8,h)}}
  c.restore();return w}
flag.cache={};

/* ---------- Kişiler ---------- */
const CAST={
  yavuz:{name:'Yavuz Selim',kid:1,skin:'#f0bf94',hair:'#4a2f1f',hs:'boy',top:'#2f8f8a',vest:'#8a5a33',pants:'#3a4d63',scarf:P.saf,bag:1},
  pusula:{name:'Pusula',cat:1},
  defne:{name:'Defne',skin:'#e5a97a',hair:'#2d2320',hs:'bun',top:'#e8d9b8',vest:'#3f6c8a',pants:'#3f6c8a',apron:'#3f6c8a'},
  deniz:{name:'Deniz',skin:'#d99a6c',hair:'#1f1a18',hs:'cap',cap:'#23486b',top:'#fff',vest:'#23486b',pants:'#e9e0cc'},
  zeynep:{name:'Zeynep',skin:'#f2c6a0',hair:'#8b3f58',hs:'scarf',top:'#8b3f58',pants:'#5b3b57',skirt:1},
  emily:{name:'Emily',skin:'#fbd3b5',hair:'#d98a3d',hs:'long',top:'#f5d04e',pants:'#4b6ea8',bag:1},
  hasan:{name:'Hasan',skin:'#dba275',hair:'#5b5148',hs:'chef',top:'#fff',pants:'#5a5f68',apron:'#e9edf0',mous:1},
  selin:{name:'Selin',skin:'#eab58b',hair:'#33241c',hs:'long',top:'#c4533a',pants:'#384a5a',apron:'#f3c77b'},
  grace:{name:'Grace',skin:'#8a5636',hair:'#1c1412',hs:'afro',top:'#27477a',pants:'#1c2d49',scarf:'#e9e0cc'},
  oliver:{name:'Oliver',kid:1,skin:'#fbd6bd',hair:'#c9782e',hs:'boy',top:'#b03a48',vest:'#b03a48',pants:'#4c5563',scarf:'#e9e0cc'},
  sam:{name:'Sam',skin:'#e8b48e',hair:'#6b4a2f',hs:'cap',cap:'#fff',top:'#fff',pants:'#3a4652',apron:'#2d6aa0'},
  amelia:{name:'Amelia',skin:'#f4c9a8',hair:'#b9b4ae',hs:'bun',top:'#6b5b95',pants:'#453a66',skirt:1,glasses:1},
  arthur:{name:'Arthur',skin:'#f0c3a0',hair:'#8d8a86',hs:'cap',cap:'#58635a',top:'#7b8b6f',pants:'#4d4a42',mous:1},
  k1:{name:'Yolcu',skin:'#c98d62',hair:'#241a16',hs:'short',top:'#3d8b7d',pants:'#38444f'},
  k2:{name:'Yolcu',skin:'#f6cfb0',hair:'#e0b45a',hs:'long',top:'#d9728a',pants:'#41506a'},
  k3:{name:'Yolcu',skin:'#7b4a2d',hair:'#17110f',hs:'short',top:'#e0a33a',pants:'#33414d'}
};
function person(c,x,y,s,who,o={}){const p=typeof who==='string'?CAST[who]:who;const t=o.t||0;
  if(p.cat)return cat(c,x,y,s,o);
  c.save();c.translate(x,y);if(p.kid)s*=.86;c.scale(s,s);
  if(!o.noShadow)el(c,0,2,44,11,'rgba(20,35,45,.22)');
  const mv=o.moving?1:0,ph=(o.walk||0),sw=Math.sin(ph)*mv,bob=mv?Math.abs(Math.cos(ph))*-5:Math.sin(t*2+(x||0))*1.2,d=o.dir||0;
  c.lineCap='round';c.lineJoin='round';
  // bacaklar
  for(const k of [-1,1]){const lx=k*13+(d?sw*k*16*Math.abs(d):0),ly=d?0:-Math.max(0,sw*k)*10;ln(c,[k*12,-62,lx,-14+ly],p.pants,20);rr(c,lx-13+(d*4),-14+ly,27,14,7,'#3b2a22')}
  c.translate(0,bob);
  if(p.hs==='long')rr(c,-39,-196,78,86,30,p.hair);
  // çanta askısı arkası
  if(p.bag)rr(c,-38-d*2,-104,20,40,7,'#6d4526');
  // arka kol
  const arm=(k)=>{const hx=k*(o.carry?20:33)+(d?-sw*k*18:0),hy=o.carry?-84:-72;ln(c,[k*27,-116,hx+k*3,-96,hx,hy],p.top,17);el(c,hx,hy+3,9.5,9.5,p.skin)};
  arm(d>0?-1:1);
  // gövde
  c.beginPath();c.moveTo(-27,-128);c.quadraticCurveTo(0,-140,27,-128);c.lineTo(p.skirt?42:31,p.skirt?-30:-56);c.quadraticCurveTo(0,p.skirt?-22:-48,p.skirt?-42:-31,p.skirt?-30:-56);c.closePath();c.fillStyle=p.top;c.fill();
  if(p.vest&&!p.apron){po(c,[-28,-128,-9,-132,-12,-54,-32,-56],p.vest);po(c,[28,-128,9,-132,12,-54,32,-56],p.vest)}
  if(p.apron)rr(c,-24,-112,48,66,8,p.apron);
  if(p.bag)ln(c,[-24,-126,26,-72],'#6d4526',6);
  c.fillStyle='rgba(20,30,40,.10)';po(c,[14,-131,28,-127,33,-55,18,-52]);c.fill();
  arm(d>0?1:-1);
  if(p.scarf){rr(c,-25,-138,50,15,8,p.scarf);po(c,[-16*(d||1),-128,-30*(d||1)-sw*4,-94,-10*(d||1)-sw*4,-98],p.scarf)}
  // baş
  c.translate(0,-168);const f=d*7;
  if(p.hs==='afro')el(c,0,-6,48,46,p.hair);
  if(p.hs==='bun')el(c,-d*8,-38,17,15,p.hair);
  if(p.hs==='scarf'){el(c,0,2,42,43,p.hair);po(c,[-34,16,34,16,28,46,-28,46],p.hair)}
  el(c,0,2,33,34,p.skin);
  if(p.hs!=='scarf'){el(c,-32+f*.6,6,6,8,p.skin);el(c,32+f*.6,6,6,8,p.skin)}
  c.fillStyle=p.hair;
  if(p.hs==='boy'){c.beginPath();c.moveTo(-35,2);c.bezierCurveTo(-42,-44,42,-48,35,2);c.quadraticCurveTo(30,-12,18+f,-14);c.quadraticCurveTo(4+f,-6,-10+f,-16);c.quadraticCurveTo(-28,-14,-35,2);c.fill();po(c,[-2,-34,14,-43,16,-30],p.hair)}
  if(p.hs==='short'||p.hs==='bun'||p.hs==='long'||p.hs==='afro'){c.beginPath();c.moveTo(-35,2);c.bezierCurveTo(-40,-42,40,-42,35,2);c.quadraticCurveTo(24,-18,f,-18);c.quadraticCurveTo(-24,-18,-35,2);c.fill()}
  if(p.hs==='scarf'){c.beginPath();c.moveTo(-34,4);c.bezierCurveTo(-34,-44,34,-44,34,4);c.quadraticCurveTo(22,-20,0,-20);c.quadraticCurveTo(-22,-20,-34,4);c.fill()}
  if(p.hs==='cap'){c.beginPath();c.moveTo(-35,2);c.quadraticCurveTo(-36,-12,-33,-14);c.lineTo(33,-14);c.quadraticCurveTo(36,-12,35,2);c.lineTo(28,-8);c.lineTo(-28,-8);c.fill();c.beginPath();c.moveTo(-37,-10);c.bezierCurveTo(-38,-46,38,-46,37,-10);c.closePath();c.fillStyle=p.cap;c.fill();rr(c,-34+d*14,-14,68,9,5,'rgba(20,30,40,.25)')}
  if(p.hs==='chef'){rr(c,-32,-34,64,22,5,'#fff');el(c,-18,-40,18,15,'#fff');el(c,18,-40,18,15,'#fff');el(c,0,-46,20,16,'#fff');box(c,-32,-18,64,4,'#d8dde2')}
  // yüz
  const bl=((t*.35+(p.name.length*.37))%1)>.965;
  c.fillStyle='#2a1c17';if(bl){box(c,-16+f,4,9,3,'#2a1c17');box(c,8+f,4,9,3,'#2a1c17')}else{el(c,-11+f,4,4.6,6,'#2a1c17');el(c,12+f,4,4.6,6,'#2a1c17');el(c,-9.5+f,2,1.7,1.9,'#fff');el(c,13.5+f,2,1.7,1.9,'#fff')}
  el(c,-20+f,14,6,4,'rgba(230,90,70,.28)');el(c,21+f,14,6,4,'rgba(230,90,70,.28)');
  if(p.glasses){c.strokeStyle='#4b4038';c.lineWidth=2.5;el(c,-11+f,5,10,10);c.stroke();el(c,12+f,5,10,10);c.stroke();ln(c,[-1+f,4,2+f,4],'#4b4038',2.5)}
  if(p.mous)rr(c,-13+f,12,27,8,4,p.hair);
  c.beginPath();c.arc(f*1.1,p.mous?17:14,8,.25,Math.PI-.25);c.strokeStyle='#8a3b2c';c.lineWidth=3;c.stroke();
  c.restore();
  if(o.hold){c.save();c.translate(x+(o.dir||0)*14*s,y-92*s+bob);o.hold(c,s);c.restore()}
}
function cat(c,x,y,s,o={}){const t=o.t||0,d=o.dir<0?-1:1,mv=o.moving?1:0,ph=o.walk||0;
  c.save();c.translate(x,y);c.scale(s*d,s);if(!o.noShadow)el(c,0,2,42,9,'rgba(20,35,45,.2)');c.lineCap='round';
  const o1='#e98f3e',o2='#c46f27';
  c.beginPath();c.moveTo(-30,-34);c.bezierCurveTo(-62,-34,-52+Math.sin(t*2)*8,-86,-44+Math.sin(t*2)*12,-88);c.strokeStyle=o2;c.lineWidth=11;c.stroke();
  for(const [i,lx] of [-24,-12,14,25].entries())ln(c,[lx,-22,lx+Math.sin(ph+i*1.7)*9*mv,-4],i%2?o1:o2,10);
  el(c,0,-34,37,21,o1);el(c,4,-26,24,11,'#fbe3c3');for(const k of [-20,-8,4])ln(c,[k,-54,k-3,-42],o2,5);
  c.translate(30,-60);po(c,[-22,-10,-20,-36,-4,-22],o1);po(c,[22,-10,20,-36,4,-22],o1);po(c,[-18,-16,-17,-28,-8,-20],'#f7c0a0');po(c,[18,-16,17,-28,8,-20],'#f7c0a0');
  el(c,0,-4,27,23,o1);el(c,2,6,14,10,'#fbe3c3');ln(c,[0,-26,0,-16],o2,4);ln(c,[-8,-24,-7,-17],o2,4);ln(c,[8,-24,7,-17],o2,4);
  const bl=((t*.3)%1)>.96;el(c,-9,-5,4.4,bl?1:5.6,'#23351f');el(c,11,-5,4.4,bl?1:5.6,'#23351f');if(!bl){el(c,-7.6,-7,1.6,1.8,'#fff');el(c,12.4,-7,1.6,1.8,'#fff')}
  po(c,[-2,2,5,2,1.5,6],'#a84a3a');c.strokeStyle='rgba(60,40,30,.5)';c.lineWidth=1.6;for(const k of [-1,1]){c.beginPath();c.moveTo(k*12+1,5);c.lineTo(k*32,2);c.moveTo(k*12+1,8);c.lineTo(k*31,11);c.stroke()}
  rr(c,-20,15,40,9,4,P.teal);el(c,2,25,6,6,P.saf);c.restore()}

const Art={
  portrait(c,who){const p=CAST[who];c.save();el(c,220,220,215,215,p.cat?'#bfe0dc':'#f3d9a4');c.beginPath();c.arc(220,220,215,0,TAU);c.clip();
    if(p.cat)cat(c,185,430,4.1,{noShadow:1,t:.1});else person(c,220,p.kid?738:790,p.kid?3.7:3.3,who,{noShadow:1,t:.1});c.restore();c.beginPath();c.arc(220,220,212,0,TAU);c.strokeStyle='#fff';c.lineWidth=12;c.stroke()}
};

/* ---------- Gemi (yandan, sağa bakar) ; up = alınan süsler ---------- */
function ship(c,x,y,s,t,o={}){const u=o.up||{},hull=u.boya?'#1b8f93':P.brick,sail=u.yelken?'#f6b73c':'#fbf4e4',sail2=u.yelken?'#e39a22':'#eadfc6';
  c.save();c.translate(x,y+Math.sin(t*1.7)*3*s);c.rotate(Math.sin(t*1.3)*.018);c.scale(s*(o.flip?-1:1),s);c.lineJoin='round';
  // direkler
  box(c,-6,-330,13,280,P.woodD);box(c,96,-240,10,190,P.woodD);
  // yelkenler
  const b=10+Math.sin(t*1.9)*5;
  const sq=(X,Y,w,h)=>{c.beginPath();c.moveTo(X-w/2,Y);c.lineTo(X+w/2,Y);c.quadraticCurveTo(X+w/2+b*1.6,Y+h/2,X+w/2-4,Y+h);c.quadraticCurveTo(X,Y+h+b,X-w/2+4,Y+h);c.quadraticCurveTo(X-w/2+b*1.6,Y+h/2,X-w/2,Y);c.fillStyle=sail;c.fill();c.save();c.clip();for(let i=-2;i<3;i+=2){box(c,X+i*w/6-w/14+b*.6,Y,w/9,h+20,sail2)}c.restore();rr(c,X-w/2-8,Y-6,w+16,9,4,P.wood)};
  sq(0,-318,126,78);sq(0,-228,168,122);sq(100,-226,92,96);
  po(c,[190,-66,112,-232,112,-84],sail2);
  // gövde
  c.beginPath();c.moveTo(-168,-108);c.lineTo(-98,-104);c.lineTo(-92,-66);c.lineTo(118,-66);c.quadraticCurveTo(158,-72,192,-92);c.quadraticCurveTo(170,-10,112,4);c.lineTo(-112,4);c.quadraticCurveTo(-152,-10,-168,-108);c.fillStyle=hull;c.fill();
  c.save();c.clip();box(c,-200,-28,420,40,'rgba(20,30,40,.22)');box(c,-200,-58,420,7,P.saf);c.restore();
  ln(c,[-168,-110,-98,-106],P.woodL,9);ln(c,[-92,-68,118,-68,192,-94],P.woodL,9);ln(c,[190,-92,232,-120],P.woodD,8);
  for(const k of [-56,-10,36,82])el(c,k,-40,8,8,'#fbe7b4');
  rr(c,-150,-92,34,24,4,'#fbe7b4');
  if(u.fener){rr(c,-184,-150,18,26,5,'#ffd873');el(c,-175,-137,26+Math.sin(t*5)*3,26,'rgba(255,210,100,.28)');ln(c,[-172,-124,-166,-110],P.woodD,5)}
  if(u.flama){ln(c,[232,-120,100,-240,0,-332,-168,-110],'#6b5a48',2.5);const L=[[232,-120,100,-240],[100,-240,0,-332],[0,-332,-168,-110]],cs=['#e2574c','#f2a93b','#3f9c8f','#5b7fc4'];let n=0;for(const q of L)for(let i=1;i<6;i++){const a=i/6,X=lerp(q[0],q[2],a),Y=lerp(q[1],q[3],a);po(c,[X-8,Y,X+8,Y,X+Math.sin(t*4+n)*3,Y+17],cs[n++%4])}}
  if(u.pruva){c.save();c.translate(236,-122);el(c,0,0,17,11,'#fff',-.4);po(c,[12,-8,28,-7,13,0],P.saf);el(c,8,-6,2.4,2.4,P.ink);po(c,[-6,-4,-34,-26,-16,6],'#dfe7ea');c.restore()}
  if(o.flag){c.save();c.translate(0,-332);if(o.flip)c.scale(-1,1);flag(c,o.flag,o.flip?0:-54,-40,36,t);c.restore();box(c,-3,-376,6,50,P.woodD)}
  c.restore()}

/* ---------- Su, bulut, martı ---------- */
function water(c,x,y,w,h,t,cols=['#5fb7bd','#1f7f8c'],cx=0){box(c,x,y,w,h,gr(c,y,y+h,...cols));c.fillStyle='rgba(255,255,255,.26)';const R=seeded(7);for(let i=0;i<w*h/7200;i++){const px=R()*w,py=R()*h,k=.4+py/h;const a=Math.sin(t*1.4+i)*.5+.5;if(a<.15)continue;c.globalAlpha=a*.6;rr(c,x+(px+t*12*k)%w,y+py,46*k,3.5*k,2,'#fff')}c.globalAlpha=1}
function cloud(c,x,y,s,col){for(const q of [[0,0,60,26],[-46,8,44,20],[50,8,50,22],[12,-18,40,26]])el(c,x+q[0]*s,y+q[1]*s,q[2]*s,q[3]*s,col)}
function gull(c,x,y,s,t){const f=Math.sin(t*6+x*.01)*12;c.beginPath();c.moveTo(x-30*s,y-f*s);c.quadraticCurveTo(x-12*s,y-10*s,x,y);c.quadraticCurveTo(x+12*s,y-10*s,x+30*s,y-f*s);c.strokeStyle='#fff';c.lineWidth=5*s;c.lineCap='round';c.stroke()}

/* ---------- Galata Kulesi: yerel ölçü, taban ortası (0,0), yükseklik ~640 ---------- */
const GALATA={w:260,h:660,parts:[
  {id:'taban',n:'Taş taban',k:'taban',s:[[0,-45]],b:[240,90]},{id:'govde',n:'Yuvarlak gövde',k:'govde',s:[[0,-210]],b:[208,240]},{id:'galeri',n:'Pencereli kat ve balkon',k:'galeri',s:[[0,-387]],b:[236,114]},{id:'kulah',n:'Külah çatı',k:'kulah',s:[[0,-519]],b:[226,150]},{id:'alem',n:'Tepedeki alem',k:'alem',s:[[0,-624]],b:[60,64]}],
  draw(c,id){const st='#d9b98c',sd='#b98f63',sl='#ecd3ab';const bricks=(x,y,w,h)=>{c.strokeStyle='rgba(120,80,50,.28)';c.lineWidth=2;c.beginPath();for(let j=y+22,k=0;j<y+h-3;j+=22,k++){c.moveTo(x,j);c.lineTo(x+w,j);for(let i=x+(k%2?20:42);i<x+w;i+=44){c.moveTo(i,j-22);c.lineTo(i,j)}}c.stroke()};
    if(id==='taban'){box(c,-120,-90,240,90,sd);box(c,-120,-90,88,90,st);bricks(-120,-90,240,90);box(c,-126,-94,252,12,sl);rr(c,-24,-58,48,58,[24,24,0,0],'#5a3a28')}
    if(id==='govde'){box(c,-104,-330,208,240,st);const q=c.createLinearGradient(-104,0,104,0);q.addColorStop(0,'rgba(255,240,210,.45)');q.addColorStop(.45,'rgba(255,240,210,0)');q.addColorStop(1,'rgba(110,70,40,.45)');c.fillStyle=q;c.fillRect(-104,-330,208,240);bricks(-104,-330,208,240);for(const y of [-290,-215,-145])for(const x of [-52,0,52])rr(c,x-8,y,16,34,[8,8,0,0],'#5a3a28')}
    if(id==='galeri'){box(c,-104,-444,208,114,st);bricks(-104,-444,208,114);box(c,-118,-342,236,12,sl);for(let i=-3;i<4;i++)rr(c,i*28-9,-388,18,42,[9,9,0,0],'#4d3426');box(c,-118,-402,236,9,sd);for(let x=-114;x<=112;x+=14)box(c,x,-420,4,20,'#6b4a33');box(c,-118,-423,236,5,'#6b4a33');for(let i=-3;i<4;i++)rr(c,i*28-7,-440,14,18,[7,7,0,0],'#4d3426');c.fillStyle='rgba(90,55,30,.18)';c.fillRect(30,-444,74,114)}
    if(id==='kulah'){po(c,[-113,-444,113,-444,0,-594],'#5d6f7d');po(c,[10,-444,113,-444,0,-594],'#465865');for(const k of [-70,-28,20,64])ln(c,[k,-444,0,-594],'rgba(255,255,255,.18)',3);box(c,-113,-450,226,8,'#3c4c58')}
    if(id==='alem'){box(c,-3,-626,6,34,P.saf);el(c,0,-606,9,9,P.saf);el(c,0,-618,6,6,P.saf);c.strokeStyle=P.saf;c.lineWidth=5;c.beginPath();c.arc(0,-640,13,-Math.PI/2+.6,-Math.PI/2-.6+TAU);c.stroke()}
  }};
/* ---------- Tower Bridge: genişlik ~1120 ---------- */
const TOWERB={w:1140,h:470,parts:[
  {id:'kuleL',n:'Kule',k:'kule',s:[[-190,-190],[190,-190]],b:[150,400]},{id:'kuleR',n:'Kule',k:'kule',s:[[-190,-190],[190,-190]],b:[150,400]},{id:'ust',n:'Üst yürüyüş yolu',k:'ust',s:[[0,-262]],b:[270,46]},{id:'yol',n:'Açılan yol',k:'yol',s:[[0,-100]],b:[270,40]},{id:'aski',n:'Askılı yan yollar',k:'aski',s:[[0,-150]],b:[1120,150]}],
  draw(c,id,home=true){
    if(id==='kuleL'||id==='kuleR'){const X=id==='kuleL'?-190:190;c.save();c.translate(X,0);po(c,[-75,10,75,10,64,-70,-64,-70],'#b7ab98');box(c,-68,-78,136,12,'#d6ccb9');box(c,-52,-330,104,254,'#d9cdb6');box(c,10,-330,42,254,'rgba(90,75,60,.18)');for(const k of [-56,44]){box(c,k,-344,12,270,'#c5b79c');po(c,[k-3,-344,k+15,-344,k+6,-388],'#5f7f93')}
      rr(c,-26,-150,52,72,[26,26,0,0],'#6f8797');for(const y of [-212,-262,-312])for(const x of [-28,0,28])rr(c,x-7,y,14,30,[7,7,0,0],'#6d6253');box(c,-54,-170,108,6,'#b8aa8e');box(c,-54,-224,108,6,'#b8aa8e');box(c,-54,-274,108,6,'#b8aa8e');po(c,[-46,-330,46,-330,8,-396,-8,-396],'#5f7f93');po(c,[6,-330,46,-330,8,-396],'#4c6a7d');box(c,-2,-416,4,22,P.saf);c.restore()}
    if(id==='ust'){for(const y of [-284,-246]){box(c,-138,y,276,8,'#3f8bb5')}for(let i=-6;i<6;i++){ln(c,[i*23,-280,i*23+23,-244],'#8cc3dd',5);ln(c,[i*23+23,-280,i*23,-244],'#8cc3dd',5)}}
    if(id==='yol'){c.beginPath();c.moveTo(-136,-114);c.lineTo(136,-114);c.lineTo(136,-78);c.quadraticCurveTo(0,-116,-136,-78);c.closePath();c.fillStyle='#3f8bb5';c.fill();box(c,-136,-120,272,8,'#e9eef0');box(c,-2,-118,4,20,'#1f4d68')}
    if(id==='aski'){for(const m of [-1,1]){c.save();c.scale(m,1);box(c,240,-114,320,22,'#3f8bb5');box(c,240,-120,320,7,'#e9eef0');c.beginPath();c.moveTo(242,-222);c.quadraticCurveTo(400,-90,556,-190);c.strokeStyle='#2f7198';c.lineWidth=11;c.stroke();for(let i=1;i<10;i++){const a=i/10,X=242*(1-a)*(1-a)+2*400*a*(1-a)+556*a*a,Y=-222*(1-a)*(1-a)-2*90*a*(1-a)-190*a*a;if(Y<-122)ln(c,[X,Y,X,-116],'#8cc3dd',4)}box(c,536,-214,30,130,'#d9cdb6');po(c,[532,-214,570,-214,551,-244],'#5f7f93');box(c,530,-92,42,100,'#b7ab98');c.restore()}}
  }};
const drawAll=(c,M,x,y,s)=>{c.save();c.translate(x,y);c.scale(s,s);for(const p of (M===TOWERB?[M.parts[4],M.parts[2],M.parts[3],M.parts[0],M.parts[1]]:M.parts))M.draw(c,p.id);c.restore()};

/* ---------- Uzak siluetler ---------- */
function ayasofya(c,x,y,s,a,b,d){c.save();c.translate(x,y);c.scale(s,s);const mn=(X,h)=>{box(c,X-7,-h,14,h,b);box(c,X-10,-h*.62,20,6,d);po(c,[X-9,-h,X+9,-h,X,-h-46],d)};mn(-190,250);mn(190,250);
  box(c,-170,-88,340,88,a);box(c,-120,-128,240,60,a);for(const k of [-112,112])el(c,k,-86,62,54,b);el(c,0,-126,96,86,b);box(c,-100,-138,200,18,a);for(let i=-4;i<5;i++)rr(c,i*21-4,-136,8,14,3,d);po(c,[-140,0,-110,0,-110,-110,-140,-92],d);po(c,[140,0,110,0,110,-110,140,-92],d);for(let i=-6;i<7;i++)rr(c,i*24-6,-60,12,26,[6,6,0,0],d);box(c,-2,-236,4,28,P.saf);
  mn(-236,226);mn(236,226);c.restore()}
function cami(c,x,y,s,a,b,d){c.save();c.translate(x,y);c.scale(s,s);for(const X of [-150,150,-92,92]){const h=Math.abs(X)>100?230:200;box(c,X-5,-h,10,h,b);box(c,X-8,-h*.7,16,5,d);po(c,[X-7,-h,X+7,-h,X,-h-40],d)}box(c,-130,-70,260,70,a);for(const k of [-84,84])el(c,k,-70,40,34,b);el(c,0,-92,72,66,b);box(c,-74,-100,148,14,a);c.restore()}
function bigben(c,x,y,s){c.save();c.translate(x,y);c.scale(s,s);const a='#d2b27e',b='#b08e5d',r='#54707c';
  box(c,-34,-420,68,420,a);box(c,8,-420,26,420,'rgba(90,60,30,.18)');for(const k of [-22,-8,6,20])box(c,k,-410,4,400,b);for(let y2=-370;y2<0;y2+=60)box(c,-34,y2,68,5,b);
  box(c,-42,-512,84,94,a);box(c,-46,-516,92,8,b);box(c,-46,-424,92,8,b);el(c,0,-466,34,34,'#22313b');el(c,0,-466,30,30,'#fff8e4');for(let i=0;i<12;i++){const q=i*TAU/12;ln(c,[Math.cos(q)*23,-466+Math.sin(q)*23,Math.cos(q)*28,-466+Math.sin(q)*28],P.ink,3)}ln(c,[0,-466,-13,-479],P.ink,4);ln(c,[0,-466,8,-489],P.ink,3);
  box(c,-34,-556,68,42,b);for(const k of [-26,-13,0,13])rr(c,k,-550,9,34,[4,4,0,0],'#4b3b28');po(c,[-44,-556,44,-556,16,-606,-16,-606],r);box(c,-14,-626,28,22,b);po(c,[-18,-626,18,-626,0,-700],r);box(c,-2,-722,4,26,P.saf);c.restore()}
function parliament(c,x,y,w,h){const a='#cdb183',b='#ab8d60';box(c,x,y-h,w,h,a);for(let i=0;i<w;i+=34){box(c,x+i,y-h-10,8,h+10,b);po(c,[x+i-2,y-h-10,x+i+10,y-h-10,x+i+4,y-h-36],'#6b7f84');for(let j=0;j<2;j++)rr(c,x+i+13,y-h+18+j*h*.46,15,h*.3,[8,8,0,0],'#6d5a3e')}box(c,x,y-h-6,w,7,b)}
function eye(c,x,y,r,t){c.strokeStyle='#8fa7b5';c.lineWidth=4;for(let i=0;i<16;i++){const a=i*TAU/16+t*.03;c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r);c.lineWidth=1.6;c.stroke()}c.lineWidth=7;el(c,x,y,r,r);c.stroke();for(let i=0;i<24;i++){const a=i*TAU/24+t*.03;el(c,x+Math.cos(a)*(r+8),y+Math.sin(a)*(r+8),9,7,'#e8f0f4')}ln(c,[x,y,x-r*.4,y+r+34],'#7d95a3',9);ln(c,[x,y,x+r*.4,y+r+34],'#7d95a3',9);el(c,x,y,10,10,'#7d95a3')}
/* ev cepheleri */
function house(c,x,y,w,h,col,o={}){box(c,x,y-h,w,h,col);c.fillStyle='rgba(20,30,40,.08)';c.fillRect(x+w*.75,y-h,w*.25,h);const n=Math.max(2,Math.round(w/78)),fl=Math.max(1,Math.floor((h-130)/108));
  for(let j=0;j<fl;j++)for(let i=0;i<n;i++){const wx=x+w*(i+.5)/n-21,wy=y-h+30+j*108;rr(c,wx-5,wy-5,52,74,o.arch?[26,26,3,3]:4,o.trim||'#fff4dc');rr(c,wx,wy,42,64,o.arch?[21,21,2,2]:2,(i*3+j*5+n)%4===0?'#ffdf8f':'#4b6b7c');box(c,wx+19,wy,4,64,o.trim||'#fff4dc');box(c,wx,wy+29,42,4,o.trim||'#fff4dc');if(o.boxes&&(i+j)%2===0){box(c,wx-5,wy+66,52,12,P.woodD);for(let k=0;k<5;k++)el(c,wx+2+k*10,wy+64,7,7,k%2?'#e2574c':'#7f9f6d')}}
  if(o.roof==='tile'){po(c,[x-14,y-h,x+w+14,y-h,x+w-18,y-h-44,x+18,y-h-44],'#b5533a');for(let i=x;i<x+w;i+=22)ln(c,[i+4,y-h-4,i+10,y-h-40],'rgba(90,30,20,.25)',3)}
  else if(o.roof==='gable'){po(c,[x-8,y-h,x+w+8,y-h,x+w/2,y-h-86],'#5b5f6b');rr(c,x+w/2-17,y-h-52,34,40,[17,17,0,0],'#ffdf8f')}
  else{box(c,x-8,y-h-14,w+16,16,o.trim||'#fff4dc')}
  if(o.chim){box(c,x+w*.7,y-h-74,30,64,'#8d5746');box(c,x+w*.7-4,y-h-80,38,10,'#6d4336')}
  if(o.shop){box(c,x+10,y-104,w-20,104,'#37505c');rr(c,x+24,y-88,w-48,60,6,'#ffe6a8');const m=Math.round((w-8)/40);for(let i=0;i<m;i++)rr(c,x+4+i*(w-8)/m,y-138,(w-8)/m+.5,40,[0,0,14,14],i%2?'#fff':o.shop)}
}
function tree(c,x,y,s,col='#6f9a5c',t=0){c.save();c.translate(x,y);c.scale(s,s);el(c,0,2,60,12,'rgba(20,35,45,.2)');po(c,[-14,0,14,0,8,-130,-8,-130],P.woodD);const w=Math.sin(t*.9+x)*3;el(c,-44+w,-150,54,48,col);el(c,44+w,-156,56,50,col);el(c,w,-200,66,58,col);el(c,-18+w,-214,36,28,'rgba(255,255,220,.18)');el(c,20+w,-140,52,32,'rgba(20,50,40,.14)');c.restore()}
function lamp(c,x,y,h,glow){box(c,x-5,y-h,10,h,'#2b3a42');rr(c,x-14,y-14,28,14,4,'#2b3a42');if(glow)el(c,x,y-h-16,46,46,'rgba(255,220,130,.25)');po(c,[x-15,y-h-34,x+15,y-h-34,x+10,y-h,x-10,y-h],'#ffe9ad');po(c,[x-19,y-h-34,x+19,y-h-34,x,y-h-52],'#2b3a42')}

/* ---------- Eşyalar ---------- */
const COL={red:'#d8392f',green:'#6bab3c',yellow:'#f7cf3a',orange:'#f28a22',blue:'#2f6fd0',purple:'#7d53b5'};
const Item={
  apple(c,s,col='red'){c.save();c.scale(s,s);c.beginPath();c.moveTo(0,-14);c.bezierCurveTo(-30,-32,-40,14,-14,30);c.quadraticCurveTo(0,34,14,30);c.bezierCurveTo(40,14,30,-32,0,-14);c.fillStyle=COL[col];c.fill();el(c,-14,-2,5,9,'rgba(255,255,255,.45)',.4);ln(c,[0,-13,4,-28],P.woodD,5);el(c,14,-26,11,5,'#4d8a35',-.4);c.restore()},
  lemon(c,s){c.save();c.scale(s,s);c.rotate(-.35);el(c,0,4,31,22,COL.yellow);el(c,32,4,8,7,COL.yellow);el(c,-31,4,6,5,'#e0b526');el(c,-8,-4,12,5,'rgba(255,255,255,.5)');c.restore()},
  orange(c,s){c.save();c.scale(s,s);el(c,0,3,28,28,COL.orange);el(c,-9,-7,7,5,'rgba(255,255,255,.45)',-.5);el(c,2,-22,5,3,'#4d8a35');el(c,14,-26,11,5,'#4d8a35',-.4);for(const q of [[8,8],[-6,14],[14,-4]])el(c,q[0],q[1],1.6,1.6,'#d4700f');c.restore()},
  hat(c,s,col){c.save();c.scale(s,s);el(c,0,18,40,11,COL[col]);c.beginPath();c.moveTo(-25,18);c.bezierCurveTo(-26,-26,26,-26,25,18);c.fillStyle=COL[col];c.fill();box(c,-25,6,50,9,'rgba(255,255,255,.75)');c.restore()},
  umbrella(c,s,col){c.save();c.scale(s,s);c.beginPath();c.arc(0,4,42,Math.PI,0);for(let i=0;i<3;i++)c.quadraticCurveTo(28-i*28,-8,14-i*28,4);c.closePath();c.fillStyle=COL[col];c.fill();ln(c,[0,-38,0,-46],P.ink,4);c.beginPath();c.moveTo(0,-2);c.lineTo(0,34);c.arc(-7,34,7,0,Math.PI*.95);c.strokeStyle='#5b3a24';c.lineWidth=5;c.stroke();c.restore()},
  ball(c,s,col){c.save();c.scale(s,s);el(c,0,2,29,29,COL[col]);c.save();el(c,0,2,29,29);c.clip();c.strokeStyle='#fff';c.lineWidth=7;c.beginPath();c.arc(-26,2,30,0,TAU);c.stroke();c.beginPath();c.arc(30,2,30,0,TAU);c.stroke();c.restore();el(c,-8,-10,7,5,'rgba(255,255,255,.5)');c.restore()},
  bag(c,s,col){c.save();c.scale(s,s);c.beginPath();c.arc(0,-14,14,Math.PI,0);c.strokeStyle=P.ink;c.lineWidth=5;c.stroke();rr(c,-28,-16,56,48,12,COL[col]);rr(c,-20,8,40,18,6,'rgba(20,30,40,.18)');rr(c,-28,-10,56,14,7,'rgba(255,255,255,.28)');c.restore()},
  simit(c,s,st=4){c.save();c.scale(s,s);const col=['#f3e2bf','#f3e2bf','#c98a4a','#c98a4a','#b5672a'][st];if(st===0){el(c,0,4,26,18,col);el(c,-6,-2,12,6,'rgba(255,255,255,.5)')}else{c.strokeStyle=col;c.lineWidth=15;el(c,0,2,24,20);c.stroke();c.strokeStyle='rgba(255,255,255,.2)';c.lineWidth=4;c.beginPath();c.ellipse(-1,-1,25,21,0,3.4,5.2);c.stroke();if(st>=3)for(let i=0;i<26;i++){const a=i*2.4,q=20+(i%3)*4;el(c,Math.cos(a)*q,2+Math.sin(a)*q*.84,2.6,1.7,'#fbe9bd',a)}}c.restore()},
  fish(c,s){c.save();c.scale(s,s);po(c,[-34,-10,34,-10,24,30,-24,30],'#e9e2cf');for(let i=0;i<6;i++){c.save();c.translate(-22+i*9,-12);c.rotate(-.3+i*.12);box(c,-3,-16,7,24,'#f6c445');c.restore()}el(c,4,-14,28,11,'#d08a34',-.12);el(c,0,-17,14,4,'rgba(255,255,255,.25)');for(let i=0;i<3;i++)box(c,-26+i*18,2,8,26,'rgba(47,111,208,.35)');c.restore()},
  coin(c,s){c.save();c.scale(s,s);el(c,0,0,26,26,'#c98314');el(c,-2,-2,24,24,'#ffc73d');star(c,-2,-2,13,5,.45,-Math.PI/2,'#e09a1c');c.restore()},
  bottle(c,s){c.save();c.scale(s,s);c.rotate(.5);rr(c,-14,-24,28,56,12,'rgba(150,215,200,.9)');rr(c,-7,-42,14,22,3,'rgba(150,215,200,.9)');rr(c,-7,-50,14,11,3,P.wood);rr(c,-8,-10,16,34,3,'#fbf1dc');c.restore()},
  piece(c,s){c.save();c.scale(s,s);rr(c,-32,-26,64,54,6,P.wood);ln(c,[-32,-26,32,28],P.woodD,5);ln(c,[32,-26,-32,28],P.woodD,5);c.strokeStyle=P.woodL;c.lineWidth=7;c.strokeRect(-29,-23,58,48);el(c,0,0,17,17,P.saf);c.restore()}
};
/* DOM içine küçük çizim koymak için */
function pic(w,h,fn,cls=''){const c=document.createElement('canvas');c.width=w*2;c.height=h*2;c.style.width=w+'px';c.style.height=h+'px';c.className='pic '+cls;const x=c.getContext('2d');x.scale(2,2);fn(x);return c}
const itemPic=(k,col,w=150)=>pic(w,w,c=>{c.translate(w/2,w/2);Item[k](c,w/95,col)});
const flagPic=(id,h=130)=>pic(FLAG[id].r*h+4,h+4,c=>flag(c,id,2,2,h));

/* ---------- Haritalar ---------- */
const Geo={
  mk(lon0,latT,k,cos){return{lon0,latT,k,cos,x:l=>(l-lon0)*k*cos,y:a=>(latT-a)*k,lon:x=>x/(k*cos)+lon0,lat:y=>latT-y/k}},
  path(pr,arr){const p=new Path2D();for(const f of arr){for(let i=0;i<f.length;i+=2){const x=pr.x(f[i]),y=pr.y(f[i+1]);i?p.lineTo(x,y):p.moveTo(x,y)}p.closePath()}return p},
  draw(c,pr,x,y,w,h,o={}){c.save();c.beginPath();c.rect(x,y,w,h);c.clip();c.fillStyle=o.sea||gr(c,y,y+h,'#a9d6d6','#7fbfc4');c.fillRect(x,y,w,h);c.translate(x-(o.cx||0),y-(o.cy||0));
    pr.land=pr.land||this.path(pr,GEO.land);c.lineJoin='round';c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=18;c.stroke(pr.land);c.strokeStyle='rgba(255,255,255,.4)';c.lineWidth=9;c.stroke(pr.land);
    c.fillStyle=o.land||'#efdcae';c.strokeStyle=o.land||'#efdcae';c.lineWidth=1.5;c.fill(pr.land);c.stroke(pr.land);
    for(const k of o.hi||[]){pr[k]=pr[k]||this.path(pr,GEO[k]);c.fillStyle=o.hiCol||'#f0b75e';c.fill(pr[k])}
    c.restore()}
};
