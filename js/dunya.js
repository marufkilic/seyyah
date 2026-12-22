'use strict';
/* Oyun döngüsü, yürüme, kamera ve gezilen yerler */
const Game={
  started:false,busy:false,sc:null,t:0,cam:0,pl:{x:0,y:0,dir:1,walk:0,moving:false},ct:{x:0,y:0,dir:1,walk:0},near:null,path:null,goal:null,fade:0,
  sceneBack(){return this.started&&!UI.top()&&this.sc&&this.sc.back?this.sc.back:null},
  async run(fn){if(this.busy)return;this.busy=true;this.path=null;hud();try{await fn()}catch(e){console.error(e)}finally{this.busy=false;hud()}},
  action(a){
    if(!this.started&&!UI.top())return;
    if(UI.top())return UI.action(a);
    if(this.busy)return;
    if(a==='START')return Menu.pause();
    if(this.sc.action&&this.sc.action(a))return;
    if(a==='A'&&this.near)this.use(this.near);
    if(a==='B'&&this.sc.back)this.sc.back()
  },
  use(e){Snd.ok();if(e.x!==this.pl.x&&!e.sc)this.pl.dir=e.x>this.pl.x?1:-1;this.run(()=>e.act(e))},
  click(p){if(this.busy||!this.started||!this.sc.ents)return;const x=p.x+this.cam,y=p.y;let hit=null;
    for(const e of this.sc.ents){if(!e.act||(e.on&&!e.on()))continue;const w=(e.hw||60),h=(e.h||210);if(Math.abs(x-e.x)<w&&y<e.y+20&&y>e.y-h-20&&(!hit||e.y>hit.y))hit=e}
    if(hit){if(this.dist(hit)<(hit.r||120)){this.near=hit;return this.use(hit)}this.walkTo(hit.x+(hit.ox||0),hit.y+(hit.oy===undefined?46:hit.oy),hit)}
    else this.walkTo(x,y,null)},
  dist(e){return Math.hypot(this.pl.x-(e.x+(e.ox||0)),(this.pl.y-(e.y+(e.oy===undefined?46:e.oy)))*1.35)},
  free(x,y){const b=this.sc.b;if(x<b[0]||x>b[2]||y<b[1]||y>b[3])return false;for(const e of this.sc.ents){if(!e.s||(e.on&&!e.on()))continue;if(Math.abs(x-e.x)<e.s[0]+24&&Math.abs(y-(e.y+(e.s[2]||0)))<e.s[1]+10)return false}return true},
  walkTo(x,y,ent){const b=this.sc.b,G=30;x=clamp(x,b[0],b[2]);y=clamp(y,b[1],b[3]);const nx=Math.ceil((b[2]-b[0])/G)+1,ny=Math.ceil((b[3]-b[1])/G)+1,id=(i,j)=>j*nx+i,X=i=>Math.min(b[0]+i*G,b[2]),Y=j=>Math.min(b[1]+j*G,b[3]);
    const fr=[];for(let j=0;j<ny;j++)for(let i=0;i<nx;i++)fr.push(this.free(X(i),Y(j)));
    const nearest=(x,y)=>{let k=-1,d=1e9;for(let j=0;j<ny;j++)for(let i=0;i<nx;i++)if(fr[id(i,j)]){const q=Math.hypot(X(i)-x,Y(j)-y);if(q<d){d=q;k=id(i,j)}}return k};
    const s=nearest(this.pl.x,this.pl.y),e=nearest(x,y);if(s<0||e<0)return;const prev=new Int32Array(nx*ny).fill(-1),qd=new Float64Array(nx*ny).fill(1e9);qd[s]=0;const open=[s];
    while(open.length){let bi=0;for(let i=1;i<open.length;i++)if(qd[open[i]]<qd[open[bi]])bi=i;const c=open.splice(bi,1)[0];if(c===e)break;const ci=c%nx,cj=(c/nx)|0;
      for(let dj=-1;dj<2;dj++)for(let di=-1;di<2;di++){if(!di&&!dj)continue;const i=ci+di,j=cj+dj;if(i<0||j<0||i>=nx||j>=ny||!fr[id(i,j)])continue;if(di&&dj&&(!fr[id(ci+di,cj)]||!fr[id(ci,cj+dj)]))continue;const n=id(i,j),d=qd[c]+Math.hypot(di,dj);if(d<qd[n]-1e-6){if(qd[n]===1e9)open.push(n);qd[n]=d;prev[n]=c}}}
    const pts=[];for(let c=e;c!==-1&&c!==s;c=prev[c])pts.unshift([X(c%nx),Y((c/nx)|0)]);if(!ent&&this.free(x,y))pts.push([x,y]);this.path=pts;this.goal=ent;if(!ent)this.mark={x,y,t:this.t}},
  enter(id,at){UI.st.slice().forEach(p=>p.close());if(id==='gemi'&&PORTS[S.port].hava)S.port=S.dock||'istanbul';const sc=SCN[id]();Vesv.gez(sc,id);this.sc=sc;sc.id=id;this.path=null;this.near=null;this.layers=null;const p=(at&&sc.at&&sc.at[at])||sc.start||[300,850];this.pl.x=p[0];this.pl.y=p[1];this.pl.dir=1;this.ct.x=p[0]-70;this.ct.y=p[1]+6;this.cam=clamp(p[0]-W/2,0,Math.max(0,(sc.w||W)-W));this.fade=1;
    if(sc.save!==false){S.scene=id;if(sc.city)S.port=sc.city===1?id:sc.city;if(!PORTS[S.port].hava)S.dock=S.port;Save.write()}hud();if(sc.onEnter)sc.onEnter()},
  redraw(){this.layers=null},
  build(){const sc=this.sc,r=Stage.r;this.layers=['far','nearL'].map(n=>{if(!sc[n])return null;const c=document.createElement('canvas');c.width=Math.round(sc.w*r);c.height=Math.round(H*r);const x=c.getContext('2d');x.scale(r,r);sc[n](x);return c})},
  update(dt){
    this.t+=dt;if(this.fade>0)this.fade=Math.max(0,this.fade-dt*2.2);
    if(!this.started||!this.sc)return;
    if(!document.hidden&&!(UI.top()&&UI.top().idle))Day.tick(dt);
    if(this.sc.update){this.sc.update(dt);return}
    const p=this.pl;let vx=0,vy=0;const can=!UI.top()&&!this.busy;
    if(can){
      if(Input.x||Input.y){vx=Input.x;vy=Input.y;this.path=null;this.goal=null}
      else if(this.path&&this.path.length){const q=this.path[0],dx=q[0]-p.x,dy=q[1]-p.y,d=Math.hypot(dx,dy);if(d<14)this.path.shift();else{vx=dx/d;vy=dy/d}}
      else if(this.path){this.path=null;const g=this.goal;this.goal=null;if(g&&this.dist(g)<(g.r||120)+40)return this.use(g)}
    }
    const sp=470*dt,ox=p.x,oy=p.y;
    if(vx||vy){const x2=p.x+vx*sp,y2=p.y+vy*sp*.8;if(this.free(x2,p.y))p.x=x2;if(this.free(p.x,y2))p.y=y2;
      // köşeye takılınca kenardan kaydır
      if(p.x===ox&&p.y===oy)for(let k=8;k<=64;k+=8){let ok=0;for(const q of (Math.abs(vx)>=Math.abs(vy)?[[0,1],[0,-1]]:[[1,0],[-1,0]])){const dx=Math.sign(vx)*10,dy=Math.sign(vy)*10,hor=!q[0];if(this.free(ox+q[0]*k+(hor?dx:0),oy+q[1]*k+(hor?0:dy))&&this.free(ox+q[0]*sp*.8,oy+q[1]*sp*.8)){p.x=ox+q[0]*sp*.8;p.y=oy+q[1]*sp*.8;ok=1;break}}if(ok)break}
      if(!this.free(ox,oy)){let k=1;while(!this.free(p.x,p.y)&&k<40){for(const d of [[1,0],[-1,0],[0,1],[0,-1]])if(this.free(ox+d[0]*k*10,oy+d[1]*k*10)){p.x=ox+d[0]*k*10;p.y=oy+d[1]*k*10;break}k++}}
      if(Math.abs(vx)>.2)p.dir=vx>0?1:-1;else if(Math.abs(vy)>.3)p.dir=0}
    p.moving=Math.hypot(p.x-ox,p.y-oy)>.4;const w0=Math.sin(p.walk);if(p.moving){p.walk+=dt*11;if(w0*Math.sin(p.walk)<0)Snd.step()}
    const c=this.ct,cx=p.x-(p.dir||1)*92,cy=clamp(p.y+8,0,H),dx=cx-c.x,dy=cy-c.y,d=Math.hypot(dx,dy);c.moving=d>34;if(c.moving){const v=Math.min(d,(d>240?760:430)*dt);c.x+=dx/d*v;c.y+=dy/d*v;c.walk+=dt*13;if(Math.abs(dx)>6)c.dir=dx>0?1:-1}
    this.cam=lerp(this.cam,clamp(p.x-W/2+(p.dir||0)*120,0,Math.max(0,this.sc.w-W)),1-Math.pow(.02,dt));
    let nb=null,nd=1e9;if(can)for(const e of this.sc.ents){if(!e.act||(e.on&&!e.on()))continue;const q=this.dist(e);if(q<(e.r||120)&&q<nd){nd=q;nb=e}}
    if(nb!==this.near){this.near=nb}
  },
  draw(){
    const c=this.cx,r=Stage.r,t=this.t;c.setTransform(r,0,0,r,0,0);const sc=this.sc;if(!sc){Title.draw(c,t);return}
    if(sc.draw){sc.draw(c,t)}else{
      if(!this.layers)this.build();const cam=Math.round(this.cam*r)/r;
      const blit=l=>{if(!l)return;c.setTransform(1,0,0,1,0,0);c.drawImage(l,Math.round(cam*r),0,c_w,c_h,0,0,c_w,c_h);c.setTransform(r,0,0,r,0,0)};const c_w=c.canvas.width,c_h=c.canvas.height;
      blit(this.layers[0]);c.save();c.translate(-cam,0);sc.mid&&sc.mid(c,t,cam);c.restore();blit(this.layers[1]);
      c.save();c.translate(-cam,0);
      if(this.path&&this.mark){const a=(t*1.6)%1;c.globalAlpha=1-a;el(c,this.mark.x,this.mark.y,20+a*34,8+a*13);c.strokeStyle='#fff';c.lineWidth=5;c.stroke();c.globalAlpha=1}
      const L=sc.ents.filter(e=>(!e.on||e.on())&&e.x>cam-500&&e.x<cam+W+500).map(e=>({y:e.y+(e.z||0),f:()=>e.draw&&e.draw(c,t,e)}));
      const p=this.pl;L.push({y:p.y,f:()=>person(c,p.x,p.y,1.15,'yavuz',{t,dir:p.dir,moving:p.moving,walk:p.walk,carry:!!(Q&&Q.hold),hold:Q&&Q.hold})});
      L.push({y:this.ct.y,f:()=>cat(c,this.ct.x,this.ct.y,1.05,{t,dir:this.ct.dir,moving:this.ct.moving,walk:this.ct.walk})});
      L.sort((a,b)=>a.y-b.y).forEach(o=>o.f());
      if(!UI.top())for(const e of sc.ents)if(e.mark&&(!e.on||e.on())){const m=e.mark();if(m&&this.near!==e)bubble(c,e.x,e.y-(e.h||240)-34+Math.sin(t*3+e.x)*6,m)}
      sc.over&&sc.over(c,t,cam);
      if(this.near&&!UI.top()&&!this.busy)prompt(c,this.near,cam);
      c.restore()}
    if(this.fade>0){c.fillStyle=`rgba(15,40,50,${this.fade})`;c.fillRect(0,0,W,H)}
  },
  loop(now){const dt=Math.min(.05,(now-(Game.last||now))/1000);Game.last=now;Input.poll(now);const T=UI.top();if(T&&T.tick)T.tick(dt,now/1000);Game.update(dt);Game.draw();requestAnimationFrame(Game.loop)}
};
function bubble(c,x,y,m){const f=m==='!'?P.saf:m==='?'?'#7fd0c6':'#fff';el(c,x,y,29,29,'rgba(20,35,45,.25)');el(c,x,y-3,27,27,f);c.fillStyle=P.ink;c.font='bold 38px '+FONT;c.textAlign='center';c.textBaseline='middle';c.fillText(m,x,y-1)}
const FONT='"Trebuchet MS","Segoe UI",sans-serif';
function prompt(c,e,cam){const L=typeof e.label==='function'?e.label():e.label,k=Input.labels().A;c.font='bold 34px '+FONT;const w1=Math.max(52,c.measureText(k).width+28),w=c.measureText(L).width+w1+58,x=clamp(e.x,cam+100+w/2,cam+W-100-w/2),y=Math.max(150,e.y-(e.h||240)-52);
  rr(c,x-w/2,y-36,w,72,36,'rgba(18,42,52,.94)');po(c,[x-14,y+35,x+14,y+35,x,y+52],'rgba(18,42,52,.94)');rr(c,x-w/2+12,y-26,w1,52,26,P.saf);c.textBaseline='middle';c.textAlign='center';c.fillStyle=P.ink;c.fillText(k,x-w/2+12+w1/2,y+2);c.textAlign='left';c.fillStyle='#fff';c.fillText(L,x-w/2+w1+30,y+2)}

function hud(){const h=$('#hud');if(!Game.started||Game.sc&&Game.sc.nohud){h.hidden=true;return}h.hidden=false;$('#gold b').textContent=S.gold;Saat.goster();const q=$('#goal');q.hidden=!Q;if(Q)q.innerHTML=`<b>${QUESTS[Q.id].t}</b><span>${Q.obj}</span>`;
  $('#hints').innerHTML=(Game.sc&&Game.sc.hints)||`<span>${g('MOVE')} Yürü</span><span>${g('A')} Konuş / al</span>${Game.sc&&Game.sc.back?`<span>${g('B')} Çık</span>`:''}<span>${g('START')} Menü</span>`}

/* ortak küçük parçalar */
const npc=(who,x,y,o={})=>({x,y,h:CAST[who].kid?215:240,hw:60,s:[26,8],who,label:o.label||'Konuş',draw(c,t,e){const d=Math.abs(Game.pl.x-x)<420?(Game.pl.x>x?1:-1)*.7:(o.dir||0);person(c,e.x,e.y,1.15,who,{t,dir:d,hold:e.hold,carry:!!e.hold})},...o});
const sign=(x,y,txt)=>({x,y,draw(c){box(c,x-6,y-150,12,150,P.woodD);c.font='bold 30px '+FONT;const w=c.measureText(txt).width+48;rr(c,x-w/2,y-190,w,62,8,P.wood);rr(c,x-w/2+5,y-185,w-10,52,6,P.woodL);c.fillStyle='#3a2414';c.textAlign='center';c.textBaseline='middle';c.fillText(txt,x,y-158)}});
const flagPole=(id,x,y)=>({x,y,h:150,hw:80,oy:70,r:110,s:[14,8],flag:id,label:'Bayrağa bak',draw(c,t){el(c,x,y+2,34,10,'rgba(20,35,45,.2)');rr(c,x-22,y-20,44,22,6,'#8b7c66');box(c,x-5,y-400,10,384,'#e9e3d6');el(c,x,y-404,9,9,P.saf);flag(c,id,x+6,y-392,92,t+x)},act(){return Flags.look(id)}});
const mapTable=(x,y)=>({x,y,h:120,hw:120,s:[92,18],draw(c){el(c,x,y+4,110,14,'rgba(20,35,45,.2)');for(const k of [-84,76])box(c,x+k,y-66,12,68,P.woodD);po(c,[x-104,y-58,x+104,y-58,x+88,y-108,x-88,y-108],P.woodL);po(c,[x-86,y-66,x+86,y-66,x+74,y-102,x-74,y-102],'#a9d6d6');po(c,[x-60,y-70,x-10,y-74,x-20,y-98,x-56,y-94],'#efdcae');po(c,[x+2,y-72,x+66,y-70,x+56,y-96,x+12,y-94],'#efdcae');el(c,x+4,y-84,6,4,P.brick);box(c,x-104,y-60,208,10,P.woodD)}});
const modelTable=(x,y,M,qid)=>({x,y,h:140,hw:120,s:[92,18],draw(c){el(c,x,y+4,110,14,'rgba(20,35,45,.2)');for(const k of [-84,76])box(c,x+k,y-66,12,68,P.woodD);po(c,[x-104,y-58,x+104,y-58,x+88,y-96,x-88,y-96],'#c9b491');box(c,x-104,y-60,208,10,P.woodD);if(S.q[qid])drawAll(c,M,x,y-72,M===GALATA?.3:.17)}});
const tile=(c,y0,y1,w,col,line,step=120)=>{box(c,0,y0,w,y1-y0,col);c.strokeStyle=line;c.lineWidth=2;let y=y0,k=0;while(y<y1){const h=22+(y-y0)*.13;c.beginPath();c.moveTo(0,y);c.lineTo(w,y);for(let x=(k%2)*step/2;x<w;x+=step){c.moveTo(x,y);c.lineTo(x,Math.min(y1,y+h))}c.stroke();y+=h;k++}};
const rail=(c,x0,x1,y,col='#2b3a42')=>{box(c,x0,y-74,x1-x0,9,col);box(c,x0,y-40,x1-x0,6,col);for(let x=x0;x<=x1;x+=90){box(c,x-5,y-82,10,84,col);el(c,x,y-86,8,8,col)}};
const pieceEnt=(M,i,x,y,qid)=>({x,y,h:80,hw:50,oy:0,r:110,label:'Parçayı al',on:()=>Q&&Q.id===qid&&!Q.data.got.includes(i),draw(c,t){el(c,x,y+4,40,9,'rgba(20,35,45,.2)');c.save();c.translate(x,y-34+Math.sin(t*3+x)*5);el(c,0,0,54+Math.sin(t*3)*5,50,'rgba(255,220,120,.35)');Item.piece(c,1);c.restore()},act(){return Puzzle.take(M,i)}});

const SCN={
/* ================= GEMİ ================= */
gemi(){const w=2560,port=S.port,ist=port==='istanbul',mek=port==='mekke';const sc={w,b:[110,690,w-110,985],start:[620,850],at:{iskele:[300,860],kamara:[790,800],dumen:[2210,860]},ents:[],
  far(c){if(mek)return ciddeFar(c,w);box(c,0,0,w,560,ist?gr(c,0,560,'#f6b56a','#fbd9a0','#fdeccb'):gr(c,0,560,'#9cc3d6','#cfe1e6','#f6e6d8'));el(c,1800,200,70,70,'rgba(255,250,225,.9)');for(const q of [[300,150,1.6],[1050,110,1.2],[1500,230,1.5],[2250,120,1.7]])cloud(c,q[0],q[1],q[2],'rgba(255,255,255,.55)');
    c.globalAlpha=.55;if(ist){po(c,[900,480,1200,430,1700,440,2100,420,2560,460,2560,520,900,520],'#a98f86');ayasofya(c,1330,440,.62,'#b98a78','#a87a6c','#8f6660');cami(c,1960,428,.62,'#b98a78','#a87a6c','#8f6660');drawAll(c,GALATA,360,500,.36)}else{po(c,[700,480,2560,470,2560,520,700,520],'#8ca3a8');parliament(c,1500,490,330,56);bigben(c,1870,494,.42);c.strokeStyle='#8ca3a8';eye(c,2140,380,86,0);drawAll(c,TOWERB,520,496,.5)}c.globalAlpha=1},
  mid(c,t,cam){water(c,cam,486,W,190,t);for(let i=0;i<5;i++)gull(c,((i*530+t*40)%(w+300))-100,190+i*36+Math.sin(t+i)*16,.8,t+i)},
  nearL(c){// küpeşte ve güverte
    box(c,0,676,w,H-676,'#b9804c');for(let i=0,y=676;y<H;i++){const h=20+i*5;box(c,0,y,w,h,i%2?'#bd8450':'#b27946');c.fillStyle='rgba(90,50,25,.35)';c.fillRect(0,y,w,2);for(let x=(i*317)%420;x<w;x+=420){c.fillRect(x,y,3,h);el(c,x-12,y+h/2,2.6,2.6,'rgba(70,40,20,.5)');el(c,x+14,y+h/2,2.6,2.6,'rgba(70,40,20,.5)')}y+=h}
    box(c,0,560,w,16,P.woodL);box(c,0,576,w,5,P.woodD);box(c,0,640,w,40,'#8d5a35');box(c,0,640,w,6,P.woodL);for(let x=20;x<w;x+=64){rr(c,x-9,576,18,66,7,'#a56b3e');rr(c,x-13,596,26,20,8,'#b97c4b')}
    if(S.up.boya)box(c,0,560,w,16,'#1b8f93');
    // iskele açıklığı
    box(c,215,556,170,124,ist?'#69b3b8':'#69b3b8');po(c,[225,690,375,690,350,556,250,556],P.woodL);for(let i=0;i<6;i++)ln(c,[232+i*4,676-i*22,368-i*4,676-i*22],P.woodD,4);for(const x of [212,388]){rr(c,x-12,520,24,166,6,P.woodD);el(c,x,516,17,17,P.saf)}
    // mektep kamarası
    box(c,600,300,620,382,'#9c6539');for(let y=300;y<680;y+=38)box(c,600,y,620,3,'rgba(70,40,20,.4)');box(c,580,280,660,30,P.woodD);box(c,580,272,660,12,P.woodL);
    rr(c,712,404,156,278,[78,78,0,0],P.woodL);rr(c,726,420,128,262,[64,64,0,0],'#2f6f6b');c.strokeStyle='#e6c98b';c.lineWidth=4;c.beginPath();c.roundRect(740,436,100,232,[50,50,4,4]);c.stroke();star(c,790,520,26,8,.72,0,'#e6c98b');el(c,834,560,7,7,P.saf);
    for(const x of [960,1090]){rr(c,x-46,396,92,132,[46,46,6,6],P.woodL);rr(c,x-36,406,72,112,[36,36,4,4],'#ffe3a0');box(c,x-2,406,4,112,P.woodL);box(c,x-36,460,72,4,P.woodL)}
    rr(c,672,318,236,58,10,'#f3e0b8');c.fillStyle='#3a2414';c.font='bold 38px '+FONT;c.textAlign='center';c.textBaseline='middle';c.fillText('Mektep',790,349);
    // dümen yükseltisi
    po(c,[1960,740,2480,740,2560,860,2560,676,1960,676],'#a56b3e');box(c,1960,732,600,10,P.woodL)},
  over(c,t){if(S.up.flama){const cs=['#e2574c','#f2a93b','#3f9c8f','#5b7fc4'];for(let k=0;k<3;k++){const x0=[20,1240,1400][k],x1=[1240,1400,2560][k];if(k===1)continue;c.beginPath();c.moveTo(x0,150);c.quadraticCurveTo((x0+x1)/2,300,x1,150);c.strokeStyle='#6b5a48';c.lineWidth=4;c.stroke();for(let i=1;i<18;i++){const a=i/18,X=lerp(x0,x1,a),Y=150+300*a*(1-a);po(c,[X-16,Y,X+16,Y,X+Math.sin(t*3+i)*4,Y+38],cs[i%4])}}}}
  };
  const E=sc.ents;
  E.push({x:300,y:700,h:190,hw:100,oy:40,label:()=>(ist?"İstanbul'a in":mek?"Mekke'ye git":"Londra'ya in"),act(){Game.enter(port,'gemi')}},
   {x:470,y:700,...sign(470,700,ist?'İstanbul':mek?'Cidde Limanı':'Londra')},
   {x:790,y:690,h:384,hw:90,oy:40,label:'Mektebe gir',mark:()=>S.let<5||Srs.due('h:').length?(S.let<5?'!':'?'):null,act(){Game.enter('mektep')}},
   // direk
   {x:1310,y:760,s:[40,14],draw(c,t){el(c,1310,764,70,14,'rgba(40,20,10,.3)');box(c,1282,-20,56,780,P.woodD);box(c,1290,-20,16,780,P.wood);for(const y of [420,440,700])rr(c,1274,y,72,14,6,'#e6d2a6');const b=Math.sin(t*1.2)*8;c.beginPath();c.moveTo(930,-10);c.lineTo(1690,-10);c.quadraticCurveTo(1712+b,90,1680,190);c.quadraticCurveTo(1310,250+b,940,190);c.quadraticCurveTo(908+b,90,930,-10);c.fillStyle=S.up.yelken?'#f6b73c':'#fbf4e4';c.fill();c.save();c.clip();for(let i=0;i<5;i+=2)box(c,1000+i*132+b*.4,-20,86,300,S.up.yelken?'#e39a22':'#efe4cb');c.restore()}},
   {x:1530,y:716,h:150,hw:80,oy:54,label:()=>Srs.due('').length?'Şişe postasını aç':'Denize bak',mark:()=>Srs.due('').length?'?':null,act(){return Review.bottles()},draw(c,t){box(c,1470,560,10,156,P.woodD);ln(c,[1475,566,1590,520],P.woodD,8);ln(c,[1590,520,1590,620],'#e6d2a6',4);c.save();c.translate(1590,650+Math.sin(t*2)*6);el(c,0,0,44,20);c.strokeStyle='#e6d2a6';c.lineWidth=5;c.stroke();if(Srs.due('').length)Item.bottle(c,1);c.restore();rr(c,1450,690,58,34,8,P.wood);}},
   {...npc('defne',1830,800,{label:'Defne ile konuş',mark:()=>UPS.some(u=>!S.up[u.id]&&S.gold>=u.p)?'!':null}),act(){return Shop.open()}},
   {x:1700,y:770,s:[80,16],draw(c){el(c,1700,774,96,14,'rgba(40,20,10,.3)');for(const k of [-76,66])box(c,1700+k,700,12,72,P.woodD);box(c,1612,690,176,16,P.woodL);rr(c,1630,664,44,26,4,'#9aa7ad');box(c,1690,676,70,8,P.wood);po(c,[1700,690,1750,690,1744,668,1706,668],P.brick)}},
   {x:2210,y:800,h:260,hw:110,oy:56,s:[60,14],label:'Dünya haritasını aç',mark:()=>null,act(){return WorldMap.open()},draw(c,t){el(c,2210,804,80,14,'rgba(40,20,10,.3)');rr(c,2180,640,60,164,8,P.woodD);c.save();c.translate(2210,640);c.rotate(Math.sin(t*.5)*.25);c.strokeStyle=P.wood;c.lineWidth=17;el(c,0,0,84,84);c.stroke();c.strokeStyle=P.saf;c.lineWidth=4;el(c,0,0,84,84);c.stroke();for(let i=0;i<8;i++){c.save();c.rotate(i*TAU/8);rr(c,-6,-118,12,104,6,P.woodL);c.restore()}el(c,0,0,22,22,P.woodD);el(c,0,0,10,10,P.saf);c.restore()}});
  if(Hat.var())E.push(Hat.raf(2010,770));
  if(S.up.fener)E.push({x:2440,y:760,s:[18,8],draw(c,t){lamp(c,2440,760,210,true)}});
  if(S.up.minder)E.push({x:1060,y:760,s:[60,12],draw(c){el(c,1060,764,84,18,'rgba(40,20,10,.25)');el(c,1060,748,78,24,'#b8474f');el(c,1060,738,58,15,'#e6909a')}});
  if(S.up.pruva)E.push({x:2320,y:745,draw(c,t){c.save();c.translate(2320,665);c.scale(2.2,2.2);el(c,0,14,20,8,P.woodD);el(c,0,0,17,12,'#fff',-.2);po(c,[13,-6,29,-5,14,2],P.saf);el(c,8,-5,2.4,2.4,P.ink);po(c,[-6,-4,-34,-22,-16,6],'#dfe7ea');c.restore();rr(c,2290,695,60,52,6,P.wood)}});
  sc.onEnter=()=>{if(!S.intro)Game.run(introTalk)};
  return sc},

/* ================= MEKTEP ================= */
mektep(){const w=1920,sc={w,b:[150,770,1770,985],start:[270,880],back:()=>Game.enter('gemi','kamara'),ents:[],
  nearL(c){box(c,0,0,w,760,gr(c,0,760,'#efe0bd','#e2cb9c'));c.globalAlpha=.16;for(let y=60;y<560;y+=90)for(let x=40+(y/90%2)*45;x<w;x+=90)star(c,x,y,20,8,.72,0,'#a98650');c.globalAlpha=1;
    box(c,0,560,w,200,'#2f6f6b');for(let x=0;x<w;x+=80){po(c,[x+40,584,x+68,650,x+40,716,x+12,650],'#3f8a84');po(c,[x+40,612,x+54,650,x+40,688,x+26,650],'#e6c98b')}box(c,0,552,w,12,'#8a5a33');box(c,0,744,w,18,'#8a5a33');box(c,0,0,w,70,'#8a5a33');box(c,0,66,w,8,'#c98d58');
    box(c,0,760,w,320,'#a56b3e');for(let i=0,y=760;y<H;i++){const h=24+i*8;box(c,0,y,w,3,'rgba(70,40,20,.4)');for(let x=(i*271)%360;x<w;x+=360)box(c,x,y,3,h,'rgba(70,40,20,.35)');y+=h}
    po(c,[380,800,1560,800,1660,1010,280,1010],'#8c2f39');po(c,[420,815,1520,815,1600,995,340,995],'#a84049');c.strokeStyle='#e6c98b';c.lineWidth=5;c.beginPath();c.moveTo(446,828);c.lineTo(1494,828);c.lineTo(1564,982);c.lineTo(376,982);c.closePath();c.stroke();for(let i=0;i<7;i++)star(c,520+i*147,905,26,8,.7,0,'#e6c98b');
    // kapı
    rr(c,86,420,150,344,[75,75,0,0],'#8a5a33');rr(c,102,438,118,326,[59,59,0,0],'#bfe0dc');box(c,102,640,118,124,'#5fb7bd')},
  hints:`<span>${g('MOVE')} Yürü</span><span>${g('A')} Harfi aç</span><span>${g('B')} Güverteye çık</span><span>${g('START')} Menü</span>`};
  sc.ents.push({x:160,y:775,h:330,hw:80,oy:46,label:'Güverteye çık',act(){Game.enter('gemi','kamara')}});
  LET.forEach((L,i)=>{const x=430+i*265;sc.ents.push({x,y:775,h:640,hw:110,oy:46,r:130,label:()=>i<S.let?L.n+' harfini aç':i===S.let?L.n+' harfini öğren':'Sırası gelecek',mark:()=>null,act(){return i<=S.let?Lesson.open(i):say('pusula',`Bu harfin sırası gelecek. Şimdi <b>${LET[S.let].n}</b> harfindeyiz.`)},
    draw(c,t){const done=i<S.let,now=i===S.let;rr(c,x-108,196,216,336,[108,108,10,10],'#8a5a33');rr(c,x-94,210,188,308,[94,94,6,6],done?'#fffaf0':now?'#fff3d2':'#d9c79f');c.fillStyle=done?'#1d4d4a':now?'#1d4d4a':'rgba(120,95,60,.35)';c.font='170px Amiri';c.textAlign='center';c.textBaseline='alphabetic';c.fillText(L.c,x,L.id==='cim'?355:400);c.font='bold 36px '+FONT;c.fillStyle=done||now?'#3a2414':'rgba(80,60,35,.6)';c.fillText(L.n,x,494);
      ln(c,[x,74,x,122],'#6d5226',4);const f=.8+Math.sin(t*2+i)*.08;if(done){el(c,x,150,76*f,64*f,'rgba(255,214,120,.28)');el(c,x,150,46*f,40*f,'rgba(255,214,120,.4)')}po(c,[x-24,132,x+24,132,x+14,170,x-14,170],done?'#ffd873':'#c9bd9d');rr(c,x-27,122,54,12,4,'#b98a35');rr(c,x-17,168,34,9,4,'#b98a35');if(now&&Math.sin(t*2)>-.2){c.strokeStyle=P.saf;c.lineWidth=7;c.beginPath();c.roundRect(x-108,196,216,336,[108,108,10,10]);c.stroke()}}})});
  sc.ents.push({x:960,y:900,h:130,hw:110,s:[84,14],oy:50,label:()=>Srs.due('h:').length?'Harfleri hatırla':'Rahleye bak',mark:()=>Srs.due('h:').length?'?':null,act(){return Review.letters()},draw(c){el(c,960,904,100,14,'rgba(30,10,10,.3)');po(c,[880,900,904,900,1010,800,990,790],P.woodD);po(c,[1040,900,1016,900,910,800,930,790],P.wood);po(c,[874,800,958,826,958,800,884,772],'#fffaf0');po(c,[1046,800,962,826,962,800,1036,772],'#f5ecd8');for(let i=0;i<3;i++){ln(c,[892,787+i*7,948,804+i*7],'#c9b88f',2.5);ln(c,[1028,787+i*7,972,804+i*7],'#c9b88f',2.5)}}});
  return sc},

/* ================= İSTANBUL ================= */
istanbul(){const w=3640,sc={w,city:1,b:[110,690,w-110,985],start:[420,850],at:{gemi:[420,850]},ents:[],
  far(c){box(c,0,0,w,640,gr(c,0,600,'#f3a35c','#f9c98a','#fdebc8'));el(c,900,300,90,90,'rgba(255,248,215,.95)');el(c,900,300,150,150,'rgba(255,240,190,.3)');for(const q of [[300,140,1.6],[1240,120,1.4],[1900,170,1.8],[2700,110,1.5],[3300,180,1.6]])cloud(c,q[0],q[1],q[2],'rgba(255,255,255,.6)');
    po(c,[0,470,260,440,620,424,1000,416,1400,430,1760,450,1760,540,0,540],'#c39a83');const R=seeded(3);for(let i=0;i<70;i++){const x=i*25,h=20+R()*46;box(c,x,494-h+Math.sin(i*.3)*14,26,h+40,['#d8a98c','#cc9a80','#e0b79a'][i%3])}
    ayasofya(c,1130,440,.86,'#d79a7f','#c78a72','#a66f61');cami(c,560,446,.8,'#cf957c','#bf8671','#a06c5f')},
  mid(c,t,cam){water(c,cam,500,Math.min(W,1800-cam)>0?Math.min(W,1800-cam):1,180,t,['#e9b98b','#2e8791'],cam);
    // vapur
    const vx=((t*26)%2300)-260;c.save();c.translate(vx,556+Math.sin(t*1.4)*2);po(c,[-120,0,120,0,104,26,-108,26],'#23333c');box(c,-108,-26,212,26,'#fff');box(c,-84,-50,160,24,'#fbf4e4');box(c,-108,-8,212,5,P.brick);for(let i=0;i<9;i++)box(c,-98+i*22,-21,13,10,'#4b6b7c');box(c,-8,-84,20,36,P.saf);box(c,-8,-84,20,8,P.ink);c.restore();
    for(let i=0;i<6;i++)gull(c,((i*410+t*46)%2300)-100,210+i*28+Math.sin(t*1.2+i)*20,.85,t+i*.7);
    ship(c,330,668,1.42,t,{up:S.up,flag:'tr'})},
  nearL(c){tile(c,650,H,w,'#d9c7a4','rgba(120,95,65,.28)');box(c,0,646,1790,14,'#b9a585');rail(c,520,1760,652);
    drawAll(c,GALATA,2700,470,.66);
    house(c,1790,660,250,330,'#e8b27a',{roof:'tile',arch:1,boxes:1});house(c,2040,660,220,400,'#7fa8a5',{roof:'tile'});house(c,2260,660,250,310,'#d98a6a',{roof:'tile',arch:1});house(c,2510,660,160,270,'#ecd3a0',{roof:'tile',boxes:1});house(c,2730,660,230,300,'#c9b3cf',{roof:'tile',arch:1});
    house(c,2960,660,460,340,'#f0dcb0',{roof:'tile',shop:P.brick});house(c,3420,660,240,390,'#8fb0c4',{roof:'tile',boxes:1});box(c,2670,440,60,220,'#c79a72');
    rr(c,3070,528,240,48,8,P.brick);c.fillStyle='#fff';c.font='bold 32px '+FONT;c.textAlign='center';c.textBaseline='middle';c.fillText('Simit Fırını',3190,553);
    box(c,1790,656,w,8,'#b9a585');for(const x of [1790,2400,3460])lamp(c,x,690,230,true)}};
  const E=sc.ents,qs=CITYQ.istanbul;
  E.push({x:330,y:672,h:170,hw:170,oy:56,r:150,label:'Gemiye bin',act(){Game.enter('gemi','iskele')},draw(c){po(c,[290,706,390,706,372,640,308,640],P.woodL);for(let i=0;i<4;i++)ln(c,[294+i*4,698-i*16,386-i*4,698-i*16],P.woodD,4)}},
   sign(560,712,'Liman'),flagPole('az',760,700),flagPole('tr',980,700),flagPole('ma',1200,700),flagPole('jp',1420,700),
   npc('deniz',620,830,{mark:()=>mark(qs[0],'deniz'),act:()=>Flags.talk('istanbul')}),
   mapTable(1240,905),npc('zeynep',1090,880,{mark:()=>mark(qs[1]),act:()=>MapQ.talk('istanbul')}),
   npc('emily',1650,810,{mark:()=>mark(qs[4]),act:()=>Market.talk()}),
   ...STALL.map((s,i)=>({x:1880+i*215,y:740,h:210,hw:96,s:[88,14],oy:56,label:()=>s.lab,act:()=>Market.stall(s),draw(c,t){stall(c,1880+i*215,740,s)}})),
   modelTable(2330,945,GALATA,qs[2]),npc('selin',2180,920,{mark:()=>mark(qs[2]),act:()=>Puzzle.talk('istanbul')}),
   ...[[180,940],[1480,950],[1980,900],[2660,900],[3500,900]].map((p,i)=>pieceEnt('istanbul',i,p[0],p[1],qs[2])),
   npc('hasan',2790,860,{mark:()=>mark(qs[3]),act:()=>Simit.talk()}),
   ...['hamur','pekmez','susam','fırın'].map((k,i)=>({x:2950+i*170,y:740,h:150,hw:80,s:[66,14],oy:54,r:95,label:['Hamura bak','Pekmezli suya bak','Susama bak','Fırına bak'][i],act:()=>Simit.at(i),draw(c,t){station(c,2950+i*170,740,i,t)}})),
   {x:3560,y:760,s:[20,10],draw(c,t){tree(c,3560,760,1.1,'#7c9a55',t)}});
  return sc},

/* ================= LONDRA ================= */
londra(){const w=3760,sc={w,city:1,b:[110,690,w-110,985],start:[420,850],at:{gemi:[420,850]},ents:[],
  far(c){box(c,0,0,w,640,gr(c,0,600,'#8fb9d1','#c4dbe3','#f7e4d4'));for(const q of [[260,130,2],[900,170,1.7],[1500,110,2.1],[2300,150,1.9],[3100,120,2.1]])cloud(c,q[0],q[1],q[2],'rgba(255,255,255,.75)');
    const R=seeded(9);for(let i=0;i<110;i++){const x=i*26,h=26+R()*60;box(c,x,506-h,27,h+20,['#b9c4c6','#a9b8bd','#c6cecd'][i%3])}
    parliament(c,1690,512,420,92);bigben(c,2170,516,.62);eye(c,2480,360,140,0)},
  mid(c,t,cam){water(c,cam,504,Math.min(W,2700-cam)>0?Math.min(W,2700-cam):1,176,t,['#b9cfd2','#4b8794']);drawAll(c,TOWERB,1180,604,.86);for(let i=0;i<4;i++)gull(c,((i*610+t*42)%2700)-100,200+i*34+Math.sin(t+i)*18,.8,t+i);ship(c,330,668,1.42,t,{up:S.up,flag:'tr'})},
  nearL(c){tile(c,650,H,w,'#c9ccc8','rgba(80,95,100,.25)',150);box(c,0,646,2700,14,'#9ba7a8');rail(c,520,2690,652,'#24475a');
    // çimenlik
    c.beginPath();c.moveTo(1860,690);c.lineTo(2840,690);c.quadraticCurveTo(2900,790,2830,815);c.lineTo(1880,815);c.quadraticCurveTo(1810,780,1860,690);c.fillStyle='#8fb573';c.fill();const R=seeded(5);for(let i=0;i<60;i++){const x=1880+R()*930,y=705+R()*95;ln(c,[x,y,x+4,y-9],'#75a05b',3)}
    house(c,2700,660,190,400,'#a65b49',{roof:'gable',chim:1});house(c,2890,660,190,370,'#c9ccd0',{roof:'gable'});house(c,3080,660,460,350,'#3f6c8a',{shop:'#2d6aa0',chim:1});house(c,3540,660,220,400,'#b8745a',{roof:'gable',chim:1});
    rr(c,3110,432,400,54,8,'#22313b');c.fillStyle='#ffe6a8';c.font='bold 34px '+FONT;c.textAlign='center';c.textBaseline='middle';c.fillText('FISH & CHIPS',3310,460);
    box(c,2700,656,w,8,'#9ba7a8');for(const x of [1760,3060])lamp(c,x,700,250,true)}};
  const E=sc.ents,qs=CITYQ.londra;
  const bench=x=>({x,y:745,s:[88,10],draw(c){el(c,x,748,96,10,'rgba(20,35,45,.18)');for(const k of [-78,68])box(c,x+k,690,10,58,'#2b3a42');for(const y of [640,660])rr(c,x-90,y,180,13,4,P.wood);rr(c,x-94,688,188,14,4,P.woodL);for(const k of [-78,68])box(c,x+k,640,8,50,'#2b3a42')}});
  E.push({x:330,y:672,h:170,hw:170,oy:56,r:150,label:'Gemiye bin',act(){Game.enter('gemi','iskele')},draw(c){po(c,[290,706,390,706,372,640,308,640],P.woodL);for(let i=0;i<4;i++)ln(c,[294+i*4,698-i*16,386-i*4,698-i*16],P.woodD,4)}},
   sign(560,712,'Harbour'),flagPole('no',760,700),flagPole('fr',980,700),flagPole('gb',1200,700),flagPole('is',1440,700),
   npc('grace',620,830,{mark:()=>mark(qs[0]),act:()=>Flags.talk('londra')}),
   mapTable(1240,905),npc('amelia',1090,880,{mark:()=>mark(qs[1]),act:()=>MapQ.talk('londra')}),
   modelTable(1620,935,TOWERB,qs[2]),npc('arthur',1470,910,{mark:()=>mark(qs[2]),act:()=>Puzzle.talk('londra')}),
   ...[[190,940],[860,940],[1960,890],[2620,930],[3620,900]].map((p,i)=>pieceEnt('londra',i,p[0],p[1],qs[2])),
   {x:1850,y:735,s:[44,12],h:270,hw:60,oy:60,label:'Kulübeye bak',act:()=>say('pusula',{en:'This is a red phone box.',tr:"Bu, kırmızı bir telefon kulübesi. Londra'nın simgelerinden biridir."}),draw(c){el(c,1850,739,58,10,'rgba(20,35,45,.2)');rr(c,1802,500,96,238,[10,10,3,3],'#c5242b');box(c,1810,560,80,150,'#dfeef2');for(let i=1;i<6;i++)box(c,1810,560+i*25,80,4,'#c5242b');box(c,1828,560,4,150,'#c5242b');box(c,1868,560,4,150,'#c5242b');rr(c,1810,526,80,22,3,'#fff');c.fillStyle='#22313b';c.font='bold 17px '+FONT;c.textAlign='center';c.textBaseline='middle';c.fillText('TELEPHONE',1850,538,74)}},
   {x:2000,y:730,s:[24,10],draw(c,t){tree(c,2000,730,1.25,'#6f9a5c',t)}},bench(2200),{x:2400,y:750,s:[74,12],draw(c){el(c,2400,754,84,11,'rgba(20,35,45,.18)');for(const k of [-60,50])box(c,2400+k,680,10,74,P.woodD);rr(c,2322,668,156,16,5,P.woodL)}},bench(2600),
   {x:2770,y:765,s:[56,12],draw(c){el(c,2770,768,68,10,'rgba(20,35,45,.18)');box(c,2714,690,112,14,'#5b3a22')}},{x:2770,y:766,draw(c){box(c,2712,704,116,62,P.wood);for(const y of [704,725,746])box(c,2712,y,116,3,P.woodD);box(c,2712,704,10,62,P.woodL);box(c,2818,704,10,62,P.woodL)}},
   ...Object.keys(SPOT).map(k=>({x:SPOT[k].x,y:SPOT[k].y,h:SPOT[k].h||120,hw:76,oy:SPOT[k].oy||52,r:100,z:SPOT[k].z||0,label:'Buna bak',on:()=>!!(Q&&Q.id===qs[4]&&Q.data.at[k]),act:()=>Lost.look(k),draw(c){const o=Q.data.at[k],s=SPOT[k];c.save();c.translate(s.x+(s.dx||0),s.y-s.up);Item[o.k](c,s.sc||.8,o.c);c.restore()}})),
   npc('oliver',2310,890,{mark:()=>mark(qs[4]),act:()=>Lost.talk()}),
   {x:3310,y:705,h:220,hw:80,oy:50,r:120,label:'Tezgâha git',on:()=>true,act:()=>Queue.front(),draw(c,t){person(c,3310,700,1.0,'sam',{t,noShadow:1});box(c,3140,636,340,14,'#e9eef0');box(c,3140,650,340,62,'#2d6aa0');for(let i=0;i<8;i++)box(c,3140+i*44,650,22,62,'#fff')}},
   {x:2860,y:790,...npc('k2',2860,790,{label:'Selam ver',on:()=>!Queue.on(),act:()=>say('k2',{en:'Hello! Welcome to London!',tr:"Merhaba! Londra'ya hoş geldin!"})})},
   ...Queue.people(),
   {x:3700,y:712,draw(c){box(c,3696,540,8,172,'#2b3a42');rr(c,3660,500,80,80,40,'#c5242b');rr(c,3670,528,60,24,2,'#fff');c.fillStyle='#22313b';c.font='bold 20px '+FONT;c.textAlign='center';c.textBaseline='middle';c.fillText('BUS',3700,541)}},
   npc('emily',3020,885,{mark:()=>mark(qs[3]),act:()=>Queue.talk()}));
  return sc}
};
function stall(c,x,y,s){el(c,x,y+4,104,13,'rgba(20,35,45,.2)');for(const k of [-90,82])box(c,x+k,y-210,9,212,P.woodD);po(c,[x-94,y-64,x+94,y-64,x+94,y-4,x-94,y-4],P.wood);box(c,x-94,y-40,188,4,P.woodD);po(c,[x-98,y-60,x+98,y-60,x+84,y-100,x-84,y-100],'#7a4a29');
  for(let j=0;j<2;j++)for(let i=0;i<5;i++){c.save();c.translate(x-66+i*33+(j?0:4),y-90+j*18);Item[s.k](c,.52,s.c);c.restore()}
  const n=8;for(let i=0;i<n;i++)rr(c,x-104+i*26,y-222,26.5,46,[0,0,13,13],i%2?'#fff':s.aw);box(c,x-104,y-228,208,10,s.aw)}
function station(c,x,y,i,t){el(c,x,y+4,78,11,'rgba(20,35,45,.2)');if(i<3){for(const k of [-62,52])box(c,x+k,y-60,10,62,P.woodD);rr(c,x-72,y-74,144,18,5,P.woodL)}
  if(i===0){el(c,x-26,y-86,30,16,'#f3e2bf');el(c,x+22,y-84,22,12,'#f3e2bf');rr(c,x-4,y-108,56,11,6,P.wood)}
  if(i===1){po(c,[x-46,y-104,x+46,y-104,x+34,y-74,x-34,y-74],'#8fa3ad');el(c,x,y-104,46,12,'#6b3318');el(c,x-10,y-106,16,4,'rgba(255,255,255,.25)')}
  if(i===2){rr(c,x-54,y-92,108,20,6,'#b98a5a');el(c,x,y-92,50,11,'#fbe9bd');const R=seeded(4);for(let k=0;k<24;k++)el(c,x-42+R()*84,y-98+R()*11,2.4,1.6,'#d8bb7c')}
  if(i===3){rr(c,x-74,y-150,148,152,[74,74,4,4],'#b5674a');for(let k=0;k<4;k++)box(c,x-74,y-30-k*30,148,3,'rgba(80,30,20,.35)');rr(c,x-42,y-92,84,70,[42,42,2,2],'#3a1d14');const f=Math.sin(t*9)*5;po(c,[x-26,y-24,x+26,y-24,x+10,y-54-f,x+2,y-36,x-8,y-64+f],P.saf);po(c,[x-14,y-24,x+16,y-24,x+3,y-44+f],'#fff1b8');box(c,x+20,y-196,26,60,'#9c543b')}}
