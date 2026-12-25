'use strict';
/* Canlı görüntü (deneme: yalnız İstanbul). Ucuz yöntemler: tek küçük gürültü dokusu, gölgelendirici içinde kiremit, sıva, cam ve su.
   uAyr: ayrıntı 1 / 0. Yavaş aygıtta U3.seviye(2) ve üstünde kapanır; o zaman görüntü eski sade hâline yakındır. */
const uAyr={value:1},uGok={value:new T3.Color('#a8def2')},uUfuk={value:new T3.Color('#ffe9c8')};
/* üç kanalda üç ayrı büyüklükte, kenarları birleşen gürültü */
const uGr={value:(()=>{const N=256,D=new Uint8Array(N*N*4),R=seeded(31),kat=(n,k,g2)=>{const G=Array.from({length:n*n},()=>R());for(let y=0;y<N;y++)for(let x=0;x<N;x++){const u=x/N*n,v=y/N*n,i=u|0,j=v|0,a=u-i,b=v-j,s=a*a*(3-2*a),t=b*b*(3-2*b),q=(X,Y)=>G[(Y%n)*n+X%n],h=lerp(lerp(q(i,j),q(i+1,j),s),lerp(q(i,j+1),q(i+1,j+1),s),t);D[(y*N+x)*4+k]+=h*g2*255}};
 for(const[k,L]of[[0,[[6,.5],[13,.3],[29,.2]]],[1,[[9,.5],[21,.3],[43,.2]]],[2,[[32,.55],[64,.45]]]])for(const[n,g2]of L)kat(n,k,g2);for(let i=0;i<N*N;i++)D[i*4+3]=255;
 const t=new T3.DataTexture(D,N,N);t.wrapS=t.wrapT=T3.RepeatWrapping;t.magFilter=T3.LinearFilter;t.minFilter=T3.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=4;t.needsUpdate=true;return t})()};
const GLV='varying vec3 vDp;varying vec3 vDn;\n',GLF='uniform float uZaman,uAyr;uniform sampler2D uGr;uniform vec3 uGok,uUfuk;varying vec3 vDp;varying vec3 vDn;\n',KATIR=new T3.Color('#b9543a'),CAM=new T3.Color('#4c7486'),glv=c=>`vec3(${c.r.toFixed(4)},${c.g.toFixed(4)},${c.b.toFixed(4)})`;
/* Lambert malzemeye ayrıntı ekler: sıva/taş lekesi, kiremit sıraları, camda gökyüzü, yaprak dokusu, duvar dibi gölgesi. sallan: rüzgâr */
function detay(m,o={}){const s=o.sallan?1:0;m.onBeforeCompile=S=>{Object.assign(S.uniforms,{uZaman,uAyr,uGr,uGok,uUfuk});
  S.vertexShader='uniform float uZaman;\n'+GLV+S.vertexShader.replace('#include <begin_vertex>',`vec3 transformed=vec3(position);vDn=mat3(modelMatrix)*normal;
   ${s?'{vec2 wp=modelMatrix[3].xz;float k=max(0.,position.y-1.4);transformed.x+=k*(sin(uZaman*1.3+wp.x)*.035+sin(uZaman*3.1+position.y*2.+position.z*3.)*.012);transformed.z+=k*sin(uZaman*1.1+wp.y)*.022;}':''}
   vDp=(modelMatrix*vec4(transformed,1.)).xyz;`);
  S.fragmentShader=GLF+S.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   vec3 ekIsik=vec3(0.);
   if(uAyr>.5){vec3 dn=normalize(vDn),an=abs(dn);vec2 u=an.y>.72?vDp.xz:(an.x>an.z?vDp.zy:vDp.xy);vec3 g1=texture2D(uGr,u*.071).rgb,g2=texture2D(uGr,u*.31).rgb;
    float leke=(g1.r-.5)*.34+(g2.g-.5)*.26+(g2.b-.5)*.12;
    #ifdef USE_COLOR
     vec3 r0=vColor.rgb;
     if(distance(r0,${glv(KATIR)})<.03&&dn.y>.3){vec2 q=an.x>an.z?vDp.zx:vDp.xz;float ko=clamp(1.25-fwidth(q.x)*5.,0.,1.);float oluk=abs(sin(q.x*8.6)),sira=fract(q.y*2.1);float ton=texture2D(uGr,floor(vec2(q.x*2.737,q.y*2.1))*.137).b;
      diffuseColor.rgb*=mix(1.,(.62+.52*oluk)*(1.-.34*smoothstep(.72,1.,sira))*(.78+.5*ton),ko);diffuseColor.rgb*=1.12+leke;}
     else if(distance(r0,${glv(CAM)})<.03&&an.y<.5){vec3 b=reflect(normalize(vDp-cameraPosition),dn);float h=clamp(b.y*1.6+.12+(g2.r-.5)*.3,0.,1.);ekIsik=mix(uUfuk,uGok,h)*.34*(.5+.5*smoothstep(.35,.6,fract((u.x+u.y)*.55+b.x*.4)));}
     else if(r0.g>r0.r*1.3&&r0.g>r0.b*3.||r0.r>r0.g*1.6&&r0.b>r0.g*1.35&&r0.r>r0.b){float yp=texture2D(uGr,(vDp.xz+vDp.yy*vec2(.7,.9))*.55).b,yk=texture2D(uGr,(vDp.zy+vDp.xx*.6)*.9).b;diffuseColor.rgb*=.5+yp*.62+yk*.44;diffuseColor.rgb+=vec3(.05,.05,0.)*smoothstep(.55,.8,yp);}
     else diffuseColor.rgb*=1.+leke;
     if(an.y<.4)diffuseColor.rgb*=mix(.74,1.,smoothstep(0.,1.3,vDp.y-(vDp.z<-64.?3.:0.)+(g2.r-.5)*.5));
    #else
     diffuseColor.rgb*=1.+leke*.9;
    #endif
   }`).replace('#include <opaque_fragment>','outgoingLight+=ekIsik;\n#include <opaque_fragment>')};
 m.customProgramCacheKey=()=>'detay'+s;return m}
const MATD=detay(new T3.MeshLambertMaterial({vertexColors:true}));
/* ---------- Deniz: iki katlı dalga, kıyıda turkuaz, ufukta gök rengi, güneş pırıltısı, rıhtım köpüğü ---------- */
function denizMat(yakin){const m=new T3.MeshLambertMaterial({color:'#ffffff'});m.onBeforeCompile=S=>{Object.assign(S.uniforms,{uZaman,uAyr,uGr,uGok,uUfuk});
  S.vertexShader='uniform float uZaman;\n'+GLV+S.vertexShader.replace('#include <begin_vertex>',`vec3 transformed=vec3(position);${yakin?'{float k=smoothstep(36.,24.,abs(position.z));transformed.y+=k*(sin(position.x*.55+uZaman*1.3)*.12+sin(position.z*.8-uZaman*1.1)*.1+sin((position.x+position.z)*.33+uZaman*.7)*.12);}':''}vDn=vec3(0.,1.,0.);vDp=(modelMatrix*vec4(transformed,1.)).xyz;`);
  S.fragmentShader=GLF+S.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   vec2 p=vDp.xz;float t=uZaman;vec3 a1=texture2D(uGr,p*vec2(.034,.05)+vec2(t*.010,t*.006)).rgb,a2=texture2D(uGr,p*vec2(.09,.13)+vec2(-t*.014,t*.011)).rgb;
   vec2 d=a1.rg+a2.gr-1.;vec3 Vv=cameraPosition-vDp;float uz=length(Vv);Vv/=uz;vec3 N=normalize(vec3(d.x*.9,1.,d.y*.9));
   float fr=pow(1.-max(dot(N,Vv),0.),3.2),kiyi=smoothstep(16.,0.,p.y);
   vec3 su=mix(vec3(.005,.17,.36),vec3(.02,.44,.52),clamp(kiyi*.75+(a1.b+a2.r-.9)*.55,0.,1.));
   diffuseColor.rgb=mix(su,mix(uUfuk,uGok,.85)*.66,clamp(fr*.6,0.,.5));
   vec3 ekIsik=vec3(0.);
   if(uAyr>.5){vec3 H=normalize(Vv+normalize(vec3(.42,.30,.86)));float a3=texture2D(uGr,p*vec2(.31,.42)+vec2(t*.03,-t*.024)).b;vec3 N2=normalize(vec3(d.x*1.1+(a3-.5)*.5,1.,d.y*1.1+(a2.b-.5)*.5));
    float pr=pow(max(dot(N2,H),0.),150.);ekIsik=vec3(1.,.93,.74)*pr*1.5*smoothstep(260.,60.,uz);
    float tepe=smoothstep(.62,.74,a2.r*.55+a1.g*.45)*smoothstep(90.,20.,uz);diffuseColor.rgb+=vec3(.10,.16,.16)*tepe;
    ${yakin?'float kp=smoothstep(.75,.1,p.y-.5+(a2.g-.5)*2.4+sin(t*.9+p.x*.35)*.25)*.8*step(0.,p.y);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.93,.98,.97),kp*(.45+.55*a3));':''}}
   `).replace('#include <opaque_fragment>','outgoingLight+=ekIsik;\n#include <opaque_fragment>')};m.customProgramCacheKey=()=>'deniz'+(yakin?1:0);return m}
/* ---------- Taş döşeme: yuvarlatılmış kenar, aşınma, farklı tonlar ---------- */
const tasZemin=(ren,tx,ty,kd='84,58,30')=>detay(new T3.MeshLambertMaterial({map:doku(1024,1024,c=>{c.fillStyle=ren;c.fillRect(0,0,1024,1024);c.fillStyle=`rgba(${kd},.42)`;c.fillRect(0,0,1024,1024);const R=seeded(5),T=[];for(let j=0;j<8;j++)for(let i=0;i<4;i++)T.push([i,j,R(),R(),R()]);
  for(const[i,j,a,b,e]of T)for(const k of i===3&&j%2?[0,-1024]:[0]){const x=i*256+(j%2)*128+k,y=j*128;rr(c,x+5,y+5,246,118,16,ren);rr(c,x+5,y+5,246,118,16,a>.5?`rgba(255,248,226,${(a-.5)*.5})`:`rgba(150,104,62,${(.5-a)*.42})`);rr(c,x+5,y+5,246,118,16,e>.72?'rgba(206,150,110,.16)':'rgba(150,160,150,.05)');
    c.lineWidth=5;c.strokeStyle='rgba(255,252,236,.42)';c.beginPath();c.moveTo(x+10,y+108);c.lineTo(x+10,y+22);c.quadraticCurveTo(x+10,y+9,x+24,y+9);c.lineTo(x+236,y+9);c.stroke();c.strokeStyle=`rgba(${kd},.24)`;c.beginPath();c.moveTo(x+20,y+120);c.lineTo(x+234,y+120);c.quadraticCurveTo(x+248,y+120,x+248,y+106);c.lineTo(x+248,y+20);c.stroke();
    const Q=seeded(j*9+i+3);for(let n=0;n<16;n++)el(c,x+20+Q()*216,y+18+Q()*92,1.5+Q()*4,1+Q()*3,Q()>.5?'rgba(255,250,232,.3)':'rgba(110,78,46,.18)')}},[tx,ty])}));
/* ---------- Ağaç: çok kümeli tepe, dallar; küme renkleri alttan üste açılır ---------- */
function agacDolgun(y,s=1,tur=0){const R=seeded(41+tur*7+Math.round(s*50)),D=tur?['#b0487f','#cf6a9c','#e491b8','#f3b9d2']:['#457d38','#5f9b45','#7cb556','#9cca6c'];y.it(0,0,0,s*5,s);
  y.sil(.13,.26,1.9,'#6f4a2e',0,0,0,{k:9,g:.25});for(let i=0;i<4;i++){const a=i*1.57+.4;y.sil(.05,.1,1.15,'#6f4a2e',Math.cos(a)*.36,1.45,Math.sin(a)*.36,{k:6,r:[Math.sin(a)*.72,0,-Math.cos(a)*.72]})}
  const K=[[0,2.75,0,1.02]];for(let i=0;i<7;i++){const a=i*TAU/7+R()*.4;K.push([Math.cos(a)*(.82+R()*.2),2.28+R()*.34,Math.sin(a)*(.82+R()*.2),.58+R()*.16])}for(let i=0;i<5;i++){const a=i*TAU/5+.5+R()*.4;K.push([Math.cos(a)*.52,3.02+R()*.26,Math.sin(a)*.52,.44+R()*.14])}K.push([.05,3.5,0,.44]);
  for(const[x,h,z,r]of K){const g2=clamp((h-2.1)/1.5,0,.999);y.top(r,D[Math.min(3,(g2*3+R()*1.1)|0)],x,h,z,{k:10,k2:8,g:.34})}y.cik()}
/* selvi ve çam: İstanbul tepelerinin ağaçları */
const selvi=(y,x,h,z,s)=>{y.sil(.02,.62*s,4.6*s,'#3f6f45',x,h,z,{k:7,g:.3})},fistik=(y,x,h,z,s)=>{y.sil(.12*s,.18*s,2.4*s,'#6f4a2e',x,h,z,{k:5});y.top(1.7*s,'#4f8547',x,h+2.8*s,z,{k:8,k2:6,s:[1.25,.55,1.25],g:.3})};
/* ---------- Yere oturan yumuşak gölge: engellerin altına tek ağda toplanır ---------- */
function dipGolge(engel,yuk){const p=[],u=[],kare=(x0,x1,z0,z1)=>{const h=yuk((x0+x1)/2,(z0+z1)/2);if([[x0,z0],[x1,z0],[x0,z1],[x1,z1]].some(q=>Math.abs(yuk(q[0],q[1])-h)>.02))return;const y=h+.022;p.push(x0,y,z0,x0,y,z1,x1,y,z1,x0,y,z0,x1,y,z1,x1,y,z0);u.push(0,0,0,1,1,1,0,0,1,1,1,0)};
  for(const e of engel)if(e.k){const[a,b,c,d]=e.k,q=1.15;if(b-a<16)kare(a-q,b+q,c-q,d+q)}else if(e.r<3)kare(e.x-e.r*1.9,e.x+e.r*1.9,e.z-e.r*1.9,e.z+e.r*1.9);
  const g=new T3.BufferGeometry();g.setAttribute('position',new T3.Float32BufferAttribute(p,3));g.setAttribute('uv',new T3.Float32BufferAttribute(u,2));
  const m=new T3.Mesh(g,new T3.MeshBasicMaterial({map:doku(128,128,c=>{c.clearRect(0,0,128,128);for(let i=0;i<14;i++){rr(c,3+i*2.4,3+i*2.4,122-i*4.8,122-i*4.8,Math.max(6,40-i*2),'rgba(70,42,16,.045)')}}),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));m.renderOrder=1;return m}
/* ---------- Hareketli küçük şeyler: baca dumanı, uçuşan yaprak ---------- */
const Canli={
  duman(sc,B){const n=10,m=new T3.InstancedMesh(new T3.SphereGeometry(1,8,6),new T3.MeshLambertMaterial({color:'#ffffff',emissive:'#c9c2bb',emissiveIntensity:.4,transparent:true,opacity:.2,depthWrite:false}),B.length*n);m.frustumCulled=false;sc.add(m);return t=>{B.forEach((b,i)=>{for(let k=0;k<n;k++){const u=(t*.13+k/n+i*.37)%1,s=(b[3]||1)*(.14+u*.55)*Math.min(1,(1-u)*3.2);_m.compose(_v.set(b[0]+u*u*1.7+Math.sin(t*.8+k*2+i)*.14*u,b[1]+u*3.4,b[2]+Math.sin(k*3.1)*.2*u),_q.identity(),new T3.Vector3(s,s,s));m.setMatrixAt(i*n+k,_m)}});m.instanceMatrix.needsUpdate=true;return m}},
  yaprak(sc,N,renk){const s=new T3.Shape();s.moveTo(0,-.09);s.quadraticCurveTo(.07,0,0,.09);s.quadraticCurveTo(-.07,0,0,-.09);const m=new T3.InstancedMesh(new T3.ShapeGeometry(s,3),new T3.MeshLambertMaterial({color:'#fff',side:T3.DoubleSide}),N),R=seeded(9),L=Array.from({length:N},()=>[R()*26,R(),R()*26,.7+R()*.7,R()*6]);m.frustumCulled=false;L.forEach((q,i)=>m.setColorAt(i,_c.set(renk[i%renk.length])));sc.add(m);const mo=(a,b)=>((a%b)+b)%b;
    /* yapraklar oyuncunun çevresindeki 26 metrelik kutuda döner; az sayıda yaprak her yerde görünür */
    return(t,X,Z,yer)=>{L.forEach((q,i)=>{const x=X-13+mo(q[0]+t*.9*q[3]-X,26),z=Z-13+mo(q[2]+t*.3*q[3]+Math.sin(t*.9+q[4])*.5-Z,26),h=yer+.08+mo(q[1]*4.4-t*.42*q[3],4.4);_m.compose(_v.set(x,h,z),_q.setFromEuler(_e.set(t*1.7*q[3]+q[4],t*1.1+q[4],t*.8)),new T3.Vector3().setScalar(.85*clamp((_v.distanceTo(U3.cam.position)-2.5)/2,0,1)));m.setMatrixAt(i,_m)});m.instanceMatrix.needsUpdate=true;return m}}};
