'use strict';
/* Çekirdek: kayıt, ses, girdi (kol + klavye + fare), menü katmanı */
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const W=1920,H=1080,TAU=Math.PI*2;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), lerp=(a,b,t)=>a+(b-a)*t;
const rnd=n=>Math.floor(Math.random()*n), pick=a=>a[rnd(a.length)];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* ---------- Kayıt ---------- */
const KEY='seyyahYavuzSelim.v1';
const dayStr=(off=0)=>{const d=new Date();d.setDate(d.getDate()+off);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const fresh=()=>({v:1,gold:0,up:{},q:{},let:0,srs:{},port:'istanbul',scene:'gemi',intro:0,set:{sfx:true,speech:true},day:{d:dayStr(),n:0,sec:0,nextN:3,nextSec:1200},days:0});
let S=fresh();
const Save={
  ok:true,
  exists(){try{return !!localStorage.getItem(KEY)}catch(e){return false}},
  load(){try{const j=JSON.parse(localStorage.getItem(KEY));if(j&&j.v===1){const f=fresh();S={...f,...j,set:{...f.set,...j.set},day:{...f.day,...j.day}};this.rollDay();return true}}catch(e){}return false},
  write(){try{localStorage.setItem(KEY,JSON.stringify(S));this.ok=true}catch(e){this.ok=false}},
  rollDay(){if(S.day.d!==dayStr()){S.day={d:dayStr(),n:0,sec:0,nextN:3,nextSec:1200}}},
  reset(){const set=S.set;S=fresh();S.set=set;this.write()}
};

/* ---------- Aralıklı tekrar: kutu 0..5, yanlışta yarın yeniden ---------- */
const GAP=[1,2,4,8,16,30];
const Srs={
  add(id){if(!S.srs[id]){S.srs[id]={b:0,due:dayStr(1)}}},
  due(prefix){const t=dayStr();return Object.keys(S.srs).filter(k=>S.srs[k].due<=t&&(prefix==='h:')===k.startsWith('h:'))},
  answer(id,ok){const e=S.srs[id];if(!e)return;if(ok){e.due=dayStr(GAP[Math.min(e.b+1,5)]);e.b=Math.min(e.b+1,5)}else{e.b=0;e.due=dayStr(1)}Save.write()}
};

/* ---------- Ses efektleri (küçük sentez) ve İngilizce okuma ---------- */
const Snd={
  ctx:null,
  unlock(){try{if(!this.ctx)this.ctx=new (window.AudioContext||window.webkitAudioContext)();if(this.ctx.state==='suspended')this.ctx.resume()}catch(e){}},
  get ready(){return !!this.ctx&&this.ctx.state==='running'},
  tone(f,t0,d,v=.08,type='sine',f2){if(!S.set.sfx||!this.ready)return;const c=this.ctx,o=c.createOscillator(),g=c.createGain(),t=c.currentTime+t0;o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(c.destination);o.start(t);o.stop(t+d+.02)},
  move(){this.tone(520,0,.06,.03,'triangle')},
  ok(){this.tone(660,0,.09,.05,'triangle')},
  back(){this.tone(360,0,.09,.04,'triangle')},
  pick(){this.tone(600,0,.1,.06,'triangle',900)},
  good(){[523,659,784].forEach((f,i)=>this.tone(f,i*.1,.28,.07,'triangle'))},
  hint(){this.tone(392,0,.2,.05);this.tone(349,.14,.26,.05)},
  coin(){this.tone(988,0,.09,.05,'square');this.tone(1319,.08,.24,.04,'square')},
  fanfare(){[523,659,784,1047].forEach((f,i)=>this.tone(f,i*.13,.4,.08,'triangle'));[262,330].forEach((f,i)=>this.tone(f,i*.26,.6,.05))},
  step(){this.tone(130+rnd(30),0,.05,.022,'triangle')},
  lamp(){[440,554,659].forEach((f,i)=>this.tone(f,i*.22,.9,.04))},
  voice:null,
  pickVoice(){try{const v=speechSynthesis.getVoices().filter(v=>/^en[-_]/i.test(v.lang));const pref=[/Google UK English Female/i,/Natural/i,/Samantha/i,/Google US/i,/Daniel|Kate|Serena|Karen/i,/Zira|Hazel/i];for(const p of pref){const f=v.find(x=>p.test(x.name));if(f)return this.voice=f}this.voice=v.find(x=>/GB/i.test(x.lang))||v[0]||null}catch(e){this.voice=null}},
  hasVoice(){return 'speechSynthesis' in window&&!!this.voice},
  say(txt){if(!S.set.speech||!('speechSynthesis' in window))return;if(!this.voice)this.pickVoice();if(!this.voice)return;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(txt);u.voice=this.voice;u.lang=this.voice.lang;u.rate=.82;speechSynthesis.speak(u)}catch(e){}},
  hush(){try{speechSynthesis.cancel()}catch(e){}}
};
if('speechSynthesis' in window){Snd.pickVoice();try{speechSynthesis.addEventListener('voiceschanged',()=>Snd.pickVoice())}catch(e){}}

/* ---------- Girdi ---------- */
const Input={
  dev:'key',kind:'xbox',pad:null,x:0,y:0,aHeld:false,keys:new Set(),mouse:{x:0,y:0,down:false},_prev:{},_rep:{},
  setDev(d,k){if(this.dev!==d||(k&&k!==this.kind)){this.dev=d;if(k)this.kind=k;refreshGlyphs();document.body.classList.toggle('nomouse',d!=='mouse')}},
  labels(){if(this.dev==='pad'){if(this.kind==='ps')return{A:'✕',B:'○',X:'□',Y:'△',START:'OPTIONS',MOVE:'Sol çubuk'};if(this.kind==='nin')return{A:'A',B:'B',X:'Y',Y:'X',START:'+',MOVE:'Sol çubuk'};return{A:'A',B:'B',X:'X',Y:'Y',START:'START',MOVE:'Sol çubuk'}}
    if(this.dev==='mouse')return{A:'Tıkla',B:'Sağ tık',X:'T',Y:'R',START:'Esc',MOVE:'Yere tıkla'};
    return{A:'Enter',B:'Esc',X:'T',Y:'R',START:'P',MOVE:'Ok tuşları'}},
  fire(a){Game.action(a)},
  poll(now){
    let pads=[];try{pads=[...navigator.getGamepads()].filter(p=>p&&p.connected)}catch(e){}
    if(this.pad!==null&&!pads.some(p=>p.index===this.pad))this.pad=null;
    let px=0,py=0,pA=false;const cur={};
    for(const p of pads){
      const b=i=>!!(p.buttons[i]&&(p.buttons[i].pressed||p.buttons[i].value>.5));
      const kind=/xbox|045e/i.test(p.id)?'xbox':/054c|dualsense|dualshock|playstation|wireless controller/i.test(p.id)?'ps':/057e|nintendo|joy-?con|pro controller/i.test(p.id)?'nin':'xbox';
      let ax=p.axes[0]||0,ay=p.axes[1]||0;const m=Math.hypot(ax,ay);if(m<.32)ax=ay=0;
      let dx=(b(15)?1:0)-(b(14)?1:0),dy=(b(13)?1:0)-(b(12)?1:0);
      if(p.mapping!=='standard'){dx=dy=0;const h=p.axes[9];if(h!==undefined&&h<=1.01){const i=Math.round((h+1)/2*7);const d=[[0,-1],[1,-1],[1,0],[1,1],[0,1],[-1,1],[-1,0],[-1,-1]][i];if(d&&Math.abs((h+1)/2*7-i)<.12&&h!==0){dx=d[0];dy=d[1]}}}
      if(dx||dy){ax=dx;ay=dy}
      if(ax||ay){px=ax;py=ay}
      const nin=kind==='nin';
      const st={A:b(nin?1:0),B:b(nin?0:1),X:b(nin?3:2),Y:b(nin?2:3),START:b(9)||b(8)};
      if(st.A)pA=true;
      for(const k in st)if(st[k])cur[k]=true;
      if(ax||ay||Object.values(st).some(Boolean)){this.pad=p.index;this.setDev('pad',kind)}
    }
    for(const k of ['A','B','X','Y','START'])if(cur[k]&&!this._prev[k])this.fire(k);
    this._prev=cur;
    const K=this.keys,kx=(K.has('right')?1:0)-(K.has('left')?1:0),ky=(K.has('down')?1:0)-(K.has('up')?1:0);
    this.x=px||kx;this.y=py||ky;const m=Math.hypot(this.x,this.y);if(m>1){this.x/=m;this.y/=m}
    this.aHeld=pA||K.has('A');
    // menü için yön darbeleri (kol)
    const dir=Math.abs(px)>Math.abs(py)?(px>.5?'right':px<-.5?'left':null):(py>.5?'down':py<-.5?'up':null);
    const R=this._rep;if(dir!==R.d){R.d=dir;R.t=now+420;if(dir)this.fire(dir)}else if(dir&&now>R.t){R.t=now+150;this.fire(dir)}
  }
};
const KEYMAP={ArrowUp:'up',KeyW:'up',ArrowDown:'down',KeyS:'down',ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right',Enter:'A',NumpadEnter:'A',Space:'A',KeyE:'A',Escape:'B',Backspace:'B',KeyT:'X',KeyR:'Y',KeyP:'START'};
addEventListener('keydown',e=>{
  if(e.ctrlKey||e.metaKey||e.altKey)return;const a=KEYMAP[e.code];if(!a)return;e.preventDefault();Snd.unlock();Input.setDev('key');
  const dir=a==='up'||a==='down'||a==='left'||a==='right';Input.keys.add(a);
  if(e.repeat&&!(dir&&UI.top()))return;Input.fire(a==='B'&&e.code==='Escape'&&!UI.top()&&!Game.sceneBack()?'START':a)});
addEventListener('keyup',e=>{const a=KEYMAP[e.code];if(a)Input.keys.delete(a)});
addEventListener('blur',()=>{Input.keys.clear();Input.mouse.down=false});
addEventListener('gamepadconnected',e=>{toast('🎮 Oyun kolu bağlandı');Input.pad=e.gamepad.index});
addEventListener('gamepaddisconnected',()=>{toast('Oyun kolu ayrıldı. Klavye veya fareyle devam edebilirsin.');Input.pad=null;if(Input.dev==='pad')Input.setDev('key');if(Game.started&&!UI.top()&&!Game.busy)Input.fire('START')});

/* ---------- Sahne ölçekleme ---------- */
const Stage={k:1,fit(){const s=Math.min(innerWidth/W,innerHeight/H);this.k=s;const st=$('#stage');st.style.transform=`translate(${(innerWidth-W*s)/2}px,${(innerHeight-H*s)/2}px) scale(${s})`;const c=$('#cv');const r=clamp(s*(devicePixelRatio||1),.5,4/3);if(Math.abs((c.width/W)-r)>.01){c.width=Math.round(W*r);c.height=Math.round(H*r);this.r=c.width/W;Game.redraw&&Game.redraw()}},r:1,
  pt(e){const b=$('#stage').getBoundingClientRect();return{x:(e.clientX-b.left)/this.k,y:(e.clientY-b.top)/this.k}}};
addEventListener('resize',()=>Stage.fit());
addEventListener('mousemove',e=>{const p=Stage.pt(e);if(Math.hypot(p.x-Input.mouse.x,p.y-Input.mouse.y)>6)Input.setDev('mouse');Input.mouse.x=p.x;Input.mouse.y=p.y});
addEventListener('mousedown',e=>{Snd.unlock();Input.setDev('mouse');const p=Stage.pt(e);Input.mouse.x=p.x;Input.mouse.y=p.y;if(e.button===0){Input.mouse.down=true;if(!UI.top()&&e.target.id==='cv')Game.click(p)}});
addEventListener('mouseup',()=>Input.mouse.down=false);
addEventListener('contextmenu',e=>{e.preventDefault();if(UI.top()||Game.sceneBack())Input.fire('B')});

/* ---------- Düğme işaretleri ---------- */
const g=a=>`<span class="g g-${a}" data-g="${a}">${Input.labels()[a]}</span>`;
function refreshGlyphs(){const L=Input.labels();$$('[data-g]').forEach(e=>e.textContent=L[e.dataset.g]);document.body.dataset.dev=Input.dev;document.body.dataset.kind=Input.kind}

/* ---------- Menü katmanı ---------- */
const UI={
  st:[],
  top(){return this.st[this.st.length-1]},
  open(o){ // {html, cls, onB, onAct, focus, tick}
    const el=document.createElement('div');el.className='ov '+(o.cls||'');el.innerHTML=o.html;$('#ui').appendChild(el);
    const p={...o,el,close:()=>{const i=this.st.indexOf(p);if(i>=0)this.st.splice(i,1);el.remove();const t=this.top();if(!t)document.body.classList.remove('ui');if(t)this.focus(t.f&&t.f.isConnected?t.f:null);o.onClose&&o.onClose()}};
    this.st.push(p);document.body.classList.add('ui');
    el.addEventListener('mousemove',e=>{const f=e.target.closest('.f');if(f&&f!==p.f&&this.top()===p)this.focus(f)});
    el.addEventListener('click',e=>{const f=e.target.closest('.f');if(this.top()!==p)return;if(f&&!f.classList.contains('off')){this.focus(f);this.press(f)}});
    this.focus(o.focus?$(o.focus,el):null);return p},
  items(){const t=this.top();return t?$$('.f',t.el).filter(e=>e.offsetParent!==null):[]},
  focus(e){const t=this.top();if(!t)return;if(!e)e=$('.f',t.el);$$('.on',t.el).forEach(x=>x.classList.remove('on'));t.f=e;if(e){e.classList.add('on');e.scrollIntoView&&t.scroll&&e.scrollIntoView({block:'nearest'});t.onFocus&&t.onFocus(e)}},
  press(f){Snd.ok();const t=this.top();t.onPress&&t.onPress(f.dataset.v,f)},
  action(a){const t=this.top();if(!t)return false;if(t.onAct&&t.onAct(a)===true)return true;
    if(a==='A'){if(t.f)this.press(t.f)}
    else if(a==='B'){if(t.onB){Snd.back();t.onB()}}
    else if(a==='START'){if(t.start)t.start()}
    else if(['up','down','left','right'].includes(a))this.nav(a);return true},
  nav(d){const t=this.top(),its=this.items();if(!its.length)return;if(!t.f){this.focus(its[0]);return}
    const r=t.f.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;let best=null,bs=1e9;
    for(const e of its){if(e===t.f)continue;const q=e.getBoundingClientRect(),dx=q.left+q.width/2-cx,dy=q.top+q.height/2-cy;
      const hor=d==='left'||d==='right',main=(d==='left'?-dx:d==='right'?dx:d==='up'?-dy:dy);
      // eksenlerde örtüşme varsa yan sapma cezasız
      const ov=hor?Math.min(r.bottom,q.bottom)-Math.max(r.top,q.top):Math.min(r.right,q.right)-Math.max(r.left,q.left);
      const side=ov>0?Math.abs(hor?dy:dx)*.3:Math.abs(hor?dy:dx)*2.5;
      if(main<=4||(hor&&ov<=0&&!t.free))continue;const s=main+side;if(s<bs){bs=s;best=e}}
    if(best){Snd.move();this.focus(best)}}
};
let toastT;function toast(m,ms=3800){const e=$('#toast');e.innerHTML=m;e.classList.add('show');clearTimeout(toastT);toastT=setTimeout(()=>e.classList.remove('show'),ms)}

/* ---------- Konuşma ve seçim ---------- */
function portrait(who){const c=document.createElement('canvas');c.width=c.height=440;c.className='por';const x=c.getContext('2d');Art.portrait(x,who);return c}
/* say(kim, metin) ; metin düz Türkçe ya da {en,tr} */
function say(who,m,opt={}){return new Promise(res=>{
  const en=typeof m==='object',C=CAST[who];Snd.hush();
  const p=UI.open({cls:'dlg',html:`<div class="box"><div class="pw"></div><div class="tx"><b class="nm">${esc(C.name)}</b><p class="${en?'en':''}">${en?esc(m.en):m}</p>${en?'<p class="tr" hidden></p>':''}<div class="row">
   <button class="btn f" data-v="go">${g('A')} ${opt.go||'Devam'}</button>${en?`<button class="btn f sec" data-v="tr">${g('X')} Türkçesi</button><button class="btn f sec" data-v="sp">${g('Y')} Tekrar dinle</button>`:''}</div></div></div>`,
   onPress(v){if(v==='go'){Snd.hush();p.close();res()}else if(v==='tr'){const t=$('.tr',p.el);t.textContent=m.tr;t.hidden=!t.hidden;S.trUsed=(S.trUsed||0)+1}else Snd.say(m.en)},
   onAct(a){if(!en)return;if(a==='X'){this.onPress('tr');return true}if(a==='Y'){this.onPress('sp');return true}},
   onB(){}});
  $('.pw',p.el).appendChild(portrait(who));if(en){if(!Snd.hasVoice()||!S.set.speech)$('[data-v=sp]',p.el).remove();Snd.say(m.en)}})}
async function talk(who,...ls){for(const l of ls)await say(who,l)}
/* seçenekler: ['metin', ...] ya da {en,tr} ; dönen: sıra no, geri: -1 */
function choose(who,m,opts,{back=false}={}){return new Promise(res=>{
  const en=typeof m==='object',C=CAST[who],anyEn=en||opts.some(o=>typeof o==='object');
  const p=UI.open({cls:'dlg',html:`<div class="box"><div class="pw"></div><div class="tx"><b class="nm">${esc(C.name)}</b><p class="${en?'en':''}">${en?esc(m.en):m}</p><p class="tr" hidden>${en?esc(m.tr):''}</p>
   <div class="col">${opts.map((o,i)=>`<button class="btn f opt" data-v="${i}">${typeof o==='object'?`<span class="en">${esc(o.en)}</span><small hidden>${esc(o.tr)}</small>`:o}</button>`).join('')}</div><div class="mini">${g('A')} Seç ${anyEn?`&nbsp; <button class="lk" data-tr>${g('X')} Türkçesi</button>`:''}</div></div></div>`,
   onPress(v){Snd.hush();p.close();res(+v)},onAct(a){if(a==='X'&&anyEn){$$('small,.tr',p.el).forEach(e=>e.hidden=!e.hidden);return true}},onB(){if(back){p.close();res(-1)}}});
  const b=$('[data-tr]',p.el);if(b)b.onclick=()=>p.onAct('X');
  $('.pw',p.el).appendChild(portrait(who));if(en)Snd.say(m.en)})}
