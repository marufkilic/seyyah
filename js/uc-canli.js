'use strict';
/* Canlı görüntü (İstanbul, Mekke, Medine, Kudüs, El Halil, Nebi Musa, Gazze, Şam, Bağdat, Semerkant, Kurtuba, Elhamra, Kaşgar, Türkistan, Arakan, Tokyo, Arafat, Hira, Uhud, Kuba, Kıbleteyn). Ucuz yöntemler: tek küçük gürültü dokusu, gölgelendirici içinde kiremit, sıva, cam ve su.
   uAyr: ayrıntı 1 / 0. Yavaş aygıtta U3.seviye(2) ve üstünde kapanır; o zaman görüntü eski sade hâline yakındır. */
/* uIsik: parıltıların gücü; karanlık sahnede (Gazze filmi) kısılır */
const uIsik={value:1},uAyr={value:1},uGok={value:new T3.Color('#a8def2')},uUfuk={value:new T3.Color('#ffe9c8')};
/* üç kanalda üç ayrı büyüklükte, kenarları birleşen gürültü */
const uGr={value:(()=>{const N=256,D=new Uint8Array(N*N*4),R=seeded(31),kat=(n,k,g2)=>{const G=Array.from({length:n*n},()=>R());for(let y=0;y<N;y++)for(let x=0;x<N;x++){const u=x/N*n,v=y/N*n,i=u|0,j=v|0,a=u-i,b=v-j,s=a*a*(3-2*a),t=b*b*(3-2*b),q=(X,Y)=>G[(Y%n)*n+X%n],h=lerp(lerp(q(i,j),q(i+1,j),s),lerp(q(i,j+1),q(i+1,j+1),s),t);D[(y*N+x)*4+k]+=h*g2*255}};
 for(const[k,L]of[[0,[[6,.5],[13,.3],[29,.2]]],[1,[[9,.5],[21,.3],[43,.2]]],[2,[[32,.55],[64,.45]]]])for(const[n,g2]of L)kat(n,k,g2);for(let i=0;i<N*N;i++)D[i*4+3]=255;
 const t=new T3.DataTexture(D,N,N);t.wrapS=t.wrapT=T3.RepeatWrapping;t.magFilter=T3.LinearFilter;t.minFilter=T3.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=4;t.needsUpdate=true;return t})()};
const GLV='varying vec3 vDp;varying vec3 vDn;\n',GLF='uniform float uZaman,uAyr,uIsik;uniform sampler2D uGr;uniform vec3 uGok,uUfuk;varying vec3 vDp;varying vec3 vDn;\n',KATIR=new T3.Color('#b9543a'),CAM=new T3.Color('#4c7486'),glv=c=>`vec3(${c.r.toFixed(4)},${c.g.toFixed(4)},${c.b.toFixed(4)})`;
/* Lambert malzemeye ayrıntı ekler: sıva/taş lekesi, kiremit sıraları, camda gökyüzü, yaprak dokusu, duvar dibi gölgesi. sallan: rüzgâr; parlak: cilalı mermer; kaya: dağ katmanları (sayı, dokunun sıklığı) */
function detay(m,o={}){const s=o.sallan?1:0,pr=o.parlak||0,ky=o.kaya||0,tz=o.temiz?.42:1;m.onBeforeCompile=S=>{Object.assign(S.uniforms,{uZaman,uAyr,uIsik,uGr,uGok,uUfuk});
  S.vertexShader='uniform float uZaman;\n'+GLV+S.vertexShader.replace('#include <begin_vertex>',`vec3 transformed=vec3(position);vDn=mat3(modelMatrix)*normal;
   ${s?'{vec2 wp=modelMatrix[3].xz;float k=max(0.,position.y-1.4);transformed.x+=k*(sin(uZaman*1.3+wp.x)*.035+sin(uZaman*3.1+position.y*2.+position.z*3.)*.012);transformed.z+=k*sin(uZaman*1.1+wp.y)*.022;}':''}
   vDp=(modelMatrix*vec4(transformed,1.)).xyz;`);
  S.fragmentShader=GLF+S.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   vec3 ekIsik=vec3(0.);
   if(uAyr>.5){vec3 dn=normalize(vDn),an=abs(dn);vec2 u=an.y>.72?vDp.xz:(an.x>an.z?vDp.zy:vDp.xy);vec3 g1=texture2D(uGr,u*.071).rgb,g2=texture2D(uGr,u*.31).rgb;
    float leke=(g1.r-.5)*.34+(g2.g-.5)*.26+(g2.b-.5)*.12;${tz<1?'leke*=.42;':''}
    ${pr?`{vec3 b=normalize(vDp-cameraPosition);float fr=pow(1.-max(-b.y,0.),3.);vec3 rf=reflect(b,normalize(vec3((g2.r-.5)*.10,1.,(g2.g-.5)*.10)));float gn=pow(max(dot(rf,normalize(vec3(.42,.55,.5))),0.),40.);ekIsik=(mix(uUfuk,uGok,clamp(rf.y*2.2,0.,1.))*fr*.42*(.6+.8*g1.g)+vec3(1.,.93,.78)*gn*.16)*${pr.toFixed(2)};}`:''}
    ${ky?`{vec3 ilk=diffuseColor.rgb;vec3 k1=texture2D(uGr,vDp.xz*${(.011*ky).toFixed(4)}+vDp.y*${(.006*ky).toFixed(4)}).rgb,k2=texture2D(uGr,u*${(.043*ky).toFixed(4)}).rgb;float kt=texture2D(uGr,vec2(vDp.y*${(.05*ky).toFixed(4)}+k1.r*.7,.37+k1.g*.05)).g;
      float yar=smoothstep(0.,.085,abs(k2.g-.5))*.5+smoothstep(0.,.07,abs(k1.b-.5))*.5;diffuseColor.rgb*=(.50+.42*k1.r+.58*kt)*mix(.86,1.03,yar);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.10,.97,.86),k2.r);
      #ifdef USE_COLOR
      float kr=smoothstep(.45,.8,min(vColor.r,vColor.b));diffuseColor.rgb=mix(diffuseColor.rgb,ilk*(.86+.2*k2.g),kr);ekIsik+=vec3(.20,.24,.30)*kr;
      #endif
      }
    if(false){`:'{'}
    #ifdef USE_COLOR
     vec3 r0=vColor.rgb;
     if(distance(r0,${glv(KATIR)})<.03&&dn.y>.3){vec2 q=an.x>an.z?vDp.zx:vDp.xz;float ko=clamp(1.25-fwidth(q.x)*5.,0.,1.);float oluk=abs(sin(q.x*8.6)),sira=fract(q.y*2.1);float ton=texture2D(uGr,floor(vec2(q.x*2.737,q.y*2.1))*.137).b;
      diffuseColor.rgb*=mix(1.,(.62+.52*oluk)*(1.-.34*smoothstep(.72,1.,sira))*(.78+.5*ton),ko);diffuseColor.rgb*=1.12+leke;}
     else if(distance(r0,${glv(CAM)})<.03&&an.y<.5){vec3 b=reflect(normalize(vDp-cameraPosition),dn);float h=clamp(b.y*1.6+.12+(g2.r-.5)*.3,0.,1.);ekIsik=mix(uUfuk,uGok,h)*.34*(.5+.5*smoothstep(.35,.6,fract((u.x+u.y)*.55+b.x*.4)));}
     else if(r0.g>r0.r*12.&&r0.b>r0.r*12.){vec3 vd=normalize(vDp-cameraPosition),b=reflect(vd,normalize(dn+(g2-.5)*.08));float fr=pow(1.-max(dot(-vd,dn),0.),2.5);ekIsik=mix(uUfuk,uGok,clamp(b.y*1.5+.3,0.,1.))*(.05+.30*fr)+vec3(1.,.94,.8)*pow(max(dot(b,normalize(vec3(.42,.55,.5))),0.),36.)*.35;diffuseColor.rgb*=1.+leke*1.3;}
     else if(r0.g>r0.r*1.3&&r0.g>r0.b*3.||r0.r>r0.g*1.6&&r0.b>r0.g*1.35&&r0.r>r0.b){float yp=texture2D(uGr,(vDp.xz+vDp.yy*vec2(.7,.9))*.55).b,yk=texture2D(uGr,(vDp.zy+vDp.xx*.6)*.9).b;diffuseColor.rgb*=.5+yp*.62+yk*.44;diffuseColor.rgb+=vec3(.05,.05,0.)*smoothstep(.55,.8,yp);}
     else diffuseColor.rgb*=1.+leke;
     if(an.y<.4)diffuseColor.rgb*=mix(.74,1.,smoothstep(0.,1.3,vDp.y-(vDp.z<-64.?3.:0.)+(g2.r-.5)*.5));
    #else
     diffuseColor.rgb*=1.+leke*.9;
    #endif
    }
   }`).replace('#include <opaque_fragment>','outgoingLight+=ekIsik*uIsik;\n#include <opaque_fragment>')};
 m.customProgramCacheKey=()=>'detay'+[s,pr,ky,tz];return m}
const MATD=detay(new T3.MeshLambertMaterial({vertexColors:true})),MATT=detay(new T3.MeshLambertMaterial({vertexColors:true}),{temiz:1}),MATK=detay(new T3.MeshLambertMaterial({vertexColors:true}),{kaya:1}),MATK3=detay(new T3.MeshLambertMaterial({vertexColors:true}),{kaya:4});
/* ---------- Deniz: iki katlı dalga, kıyıda turkuaz, ufukta gök rengi, güneş pırıltısı, rıhtım köpüğü ---------- */
/* bati: kıyı çizgisinin x değeri; verilirse deniz batıdadır (Gazze). irmak: [kuzey kıyı z, güney kıyı z]; iki kıyıda sığ, yeşile çalan ırmak suyu (Dicle) */
/* irmak[2]='x': ırmak kuzey-güney akar, kıyılar x değeridir ve dalga yüksekliği yoktur (Naf) */
function denizMat(yakin,bati,irmak){const ik=irmak&&irmak[2]||'z';const kpk=yakin||bati!==undefined;const m=new T3.MeshLambertMaterial({color:'#ffffff'});m.onBeforeCompile=S=>{Object.assign(S.uniforms,{uZaman,uAyr,uIsik,uGr,uGok,uUfuk});
  S.vertexShader='uniform float uZaman;\n'+GLV+S.vertexShader.replace('#include <begin_vertex>',`vec3 transformed=vec3(position);${yakin?'{float k=smoothstep(36.,24.,abs(position.z));transformed.y+=k*(sin(position.x*.55+uZaman*1.3)*.12+sin(position.z*.8-uZaman*1.1)*.1+sin((position.x+position.z)*.33+uZaman*.7)*.12);}':''}${irmak&&ik==='z'?'transformed.y+=sin(position.x*.5-uZaman*1.1)*.07+sin(position.z*.7+uZaman*.6)*.05+sin((position.x+position.z)*.3-uZaman*.8)*.07;':''}vDn=vec3(0.,1.,0.);vDp=(modelMatrix*vec4(transformed,1.)).xyz;`);
  S.fragmentShader=GLF+S.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   vec2 p=${bati===undefined?'vDp.xz':`vec2(vDp.z,${(+bati).toFixed(2)}-vDp.x)`};float t=uZaman;vec3 a1=texture2D(uGr,p*vec2(.034,.05)+vec2(t*.010,t*.006)).rgb,a2=texture2D(uGr,p*vec2(.09,.13)+vec2(-t*.014,t*.011)).rgb;
   vec2 d=a1.rg+a2.gr-1.;vec3 Vv=cameraPosition-vDp;float uz=length(Vv);Vv/=uz;vec3 N=normalize(vec3(d.x*.9,1.,d.y*.9));
   float fr=pow(1.-max(dot(N,Vv),0.),3.2),kiyi=${irmak?`smoothstep(9.,0.,min(vDp.${ik}-(${irmak[0].toFixed(2)}),(${irmak[1].toFixed(2)})-vDp.${ik}))`:'smoothstep(16.,0.,p.y)'};
   vec3 su=mix(${irmak?'vec3(.02,.20,.21),vec3(.10,.42,.34)':'vec3(.005,.17,.36),vec3(.02,.44,.52)'},clamp(kiyi*.75+(a1.b+a2.r-.9)*.55,0.,1.));
   diffuseColor.rgb=mix(su,mix(uUfuk,uGok,.85)*.66,clamp(fr*.6,0.,.5));
   vec3 ekIsik=vec3(0.);
   if(uAyr>.5){vec3 H=normalize(Vv+normalize(vec3(.42,.30,.86)));float a3=texture2D(uGr,p*vec2(.31,.42)+vec2(t*.03,-t*.024)).b;vec3 N2=normalize(vec3(d.x*1.1+(a3-.5)*.5,1.,d.y*1.1+(a2.b-.5)*.5));
    float pr=pow(max(dot(N2,H),0.),150.);ekIsik=vec3(1.,.93,.74)*pr*1.5*smoothstep(260.,60.,uz);
    float tepe=smoothstep(.62,.74,a2.r*.55+a1.g*.45)*smoothstep(90.,20.,uz);diffuseColor.rgb+=vec3(.10,.16,.16)*tepe;
    ${kpk?'float kp=smoothstep(.75,.1,p.y-.5+(a2.g-.5)*2.4+sin(t*.9+p.x*.35)*.25)*.8*step(0.,p.y);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.93,.98,.97),kp*(.45+.55*a3));':''}}
   `).replace('#include <opaque_fragment>','outgoingLight+=ekIsik*uIsik;\n#include <opaque_fragment>')};m.customProgramCacheKey=()=>'deniz'+(yakin?1:0)+(bati??'')+(irmak||'');return m}
/* ---------- Taş döşeme: yuvarlatılmış kenar, aşınma, farklı tonlar ---------- */
const tasZemin=(ren,tx,ty,kd='84,58,30')=>detay(new T3.MeshLambertMaterial({map:doku(1024,1024,c=>{c.fillStyle=ren;c.fillRect(0,0,1024,1024);c.fillStyle=`rgba(${kd},.42)`;c.fillRect(0,0,1024,1024);const R=seeded(5),T=[];for(let j=0;j<8;j++)for(let i=0;i<4;i++)T.push([i,j,R(),R(),R()]);
  for(const[i,j,a,b,e]of T)for(const k of i===3&&j%2?[0,-1024]:[0]){const x=i*256+(j%2)*128+k,y=j*128;rr(c,x+5,y+5,246,118,16,ren);rr(c,x+5,y+5,246,118,16,a>.5?`rgba(255,248,226,${(a-.5)*.5})`:`rgba(150,104,62,${(.5-a)*.42})`);rr(c,x+5,y+5,246,118,16,e>.72?'rgba(206,150,110,.16)':'rgba(150,160,150,.05)');
    c.lineWidth=5;c.strokeStyle='rgba(255,252,236,.42)';c.beginPath();c.moveTo(x+10,y+108);c.lineTo(x+10,y+22);c.quadraticCurveTo(x+10,y+9,x+24,y+9);c.lineTo(x+236,y+9);c.stroke();c.strokeStyle=`rgba(${kd},.24)`;c.beginPath();c.moveTo(x+20,y+120);c.lineTo(x+234,y+120);c.quadraticCurveTo(x+248,y+120,x+248,y+106);c.lineTo(x+248,y+20);c.stroke();
    const Q=seeded(j*9+i+3);for(let n=0;n<16;n++)el(c,x+20+Q()*216,y+18+Q()*92,1.5+Q()*4,1+Q()*3,Q()>.5?'rgba(255,250,232,.3)':'rgba(110,78,46,.18)')}},[tx,ty])}));
/* ---------- Ağaç: çok kümeli tepe, dallar; küme renkleri alttan üste açılır ---------- */
function agacDolgun(y,s=1,tur=0){const R=seeded(41+tur*7+Math.round(s*50)),D=[['#457d38','#5f9b45','#7cb556','#9cca6c'],['#b0487f','#cf6a9c','#e491b8','#f3b9d2'],['#e79ab8','#f2b3c9','#f9cddb','#ffe6ee']][tur]; // 0 yeşil, 1 erguvan, 2 kiraz çiçeği
  y.it(0,0,0,s*5,s);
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
/* ---------- Dağ sırası: tek ağda, sırtları ve vadileri olan kayalık halka. h(açı): o yöndeki yükseklik ---------- */
const kayaNz=(()=>{const N=64,G=(()=>{const R=seeded(77);return Array.from({length:N*N},()=>R())})();return(x,z)=>{const i=Math.floor(x),j=Math.floor(z),a=x-i,b=z-j,s=a*a*(3-2*a),t=b*b*(3-2*b),q=(X,Y)=>G[((Y%N+N)%N)*N+(X%N+N)%N];return lerp(lerp(q(i,j),q(i+1,j),s),lerp(q(i,j+1),q(i+1,j+1),s),t)}})();
/* kar: bu yükseklikten yukarısı karlı */
const KAR=new T3.Color('#f7faff');
function dagHalka(o){const NA=o.n||140,NR=11,P=[],C=[],I=[],D0=typeof o.renk==='function'?null:o.renk.map(q=>new T3.Color(q)),sx=o.sx||1,K=(o.to||0)*13.7,cx=o.x||0,cz=o.z||0,c=new T3.Color(),
   kot=(x,z,a,t)=>{const n1=kayaNz(x*.021+K,z*.021),n2=kayaNz(x*.05+K,z*.05+9),n3=kayaNz(x*.12,z*.12+K),sirt=1-Math.abs(2*n2-1),pr=t<.72?Math.pow(Math.sin(Math.max(0,t)/.72*Math.PI/2),1.5):1;return[o.h(a)*pr*(o.yumusak?.5+.62*n1+.1*n2:.34+.62*n1+.34*sirt*n1+.12*n3)-1.2,n2,n3]};
  for(let j=0;j<=NR;j++)for(let i=0;i<=NA;i++){const a=(i%NA)/NA*TAU,t=j/NR,x=cx+Math.cos(a)*lerp(o.r0,o.r1,t)*sx,z=cz+Math.sin(a)*lerp(o.r0,o.r1,t),[h,n2,n3]=kot(x,z,a,t);
    P.push(x,h+(j?0:-1),z);const u=clamp(.1+t*.55+(n2-.5)*.9,0,1),D=D0||o.renk(x);c.copy(D[0]).lerp(D[1],u);if(D[2])c.lerp(D[2],clamp((n3-.45)*1.6,0,.7));if(o.kar)c.lerp(KAR,clamp((h-o.kar)/7+(n3-.5)*.9,0,1));C.push(c.r,c.g,c.b)}
  for(let j=0;j<NR;j++)for(let i=0;i<NA;i++){const a=j*(NA+1)+i,b=a+1,d=a+NA+1;I.push(a,b,d,b,d+1,d)}
  const g=new T3.BufferGeometry();g.setAttribute('position',new T3.Float32BufferAttribute(P,3));g.setAttribute('color',new T3.Float32BufferAttribute(C,3));g.setIndex(I);g.computeVertexNormals();const m=new T3.Mesh(g,o.yumusak?MATT:MATK);
  m.kot=(x,z)=>{const r=Math.hypot(x-cx,z-cz),t=(r-o.r0)/(o.r1-o.r0);return t<=0?0:Math.max(0,kot(x,z,Math.atan2(z-cz,x-cx),Math.min(1,t))[0])};return m} // yamaca ev ve ağaç koymak için
/* ---------- Hurma ağacı: kavisli, dilimli yapraklar ---------- */
const hurmaDali=(()=>{const D={};return k=>{if(D[k])return D[k];const P=[],N=[],n=12,L=2.35,dus=[.6,.86,1.16][k],kal=[.95,.55,.2][k],om=t=>[0,kal*t*1.5-dus*t*t*1.55,L*t*(1-.13*t*k)],gen=t=>.62*Math.pow(Math.sin(Math.PI*Math.min(1,.16+t*.84)),.7)+.05;
  for(let i=0;i<n;i++){const t0=i/n,t1=(i+1)/n,A=om(t0),B=om(t1),w=gen((t0+t1)/2)*.92,e=om(Math.min(1.1,t1+.1));for(const y of [-1,1]){const U=[y*w,e[1]-w*.34,e[2]],T=y>0?[A,U,B]:[A,B,U];for(const F of [T,[T[0],T[2],T[1]]])for(const p of F){P.push(...p);N.push(p[0]*.55,.84,.12)}}}
  const g=new T3.BufferGeometry();g.setAttribute('position',new T3.Float32BufferAttribute(P,3));g.setAttribute('normal',new T3.Float32BufferAttribute(N,3));return D[k]=g}})();
/* ---------- Mekke'nin saat kulesi: Kâbe'nin güneyinde, uzaktan görünür ---------- */
function saatKulesi(y,x,z,s=1){const A='#d8c49c',B='#c3ab7e',W2=CAM;y.it(x,0,z,0,s);
  for(const[a,b,w,h]of[[-22,4,12,30],[22,4,12,30],[-12,-7,10,24],[12,-7,10,24],[-11,9,11,38],[11,9,11,38]]){y.kutu(w,h,w,A,a,0,b);y.kutu(w+.8,.9,w+.8,B,a,h,b);y.kutu(w*.6,2.6,w*.6,A,a,h,b);for(let k=1;k*3.2<h-1.5;k++)y.kutu(w-1.6,1.3,w+.12,W2,a,k*3.2-1,b).kutu(w+.12,1.3,w-1.6,W2,a,k*3.2-1,b)}
  y.kutu(13,49,13,A,0,0,2);for(let k=1;k<14;k++)y.kutu(9.6,1.5,13.14,W2,0,k*3.4,2).kutu(13.14,1.5,9.6,W2,0,k*3.4,2);y.kutu(15.4,1.2,15.4,B,0,49,2);
  y.kutu(13.6,13.6,13.6,'#e6d7b2',0,50,2);for(let i=0;i<4;i++){y.it(0,56.8,2,i*Math.PI/2);y.sil(5.9,5.9,.3,'#c9992f',0,-.15,6.85,{r:[Math.PI/2,0,0],k:32});y.sil(5.35,5.35,.4,'#f6f3e6',0,-.2,6.9,{r:[Math.PI/2,0,0],k:32});for(let k=0;k<12;k++)y.kutu(.3,.95,.16,'#2f7f63',Math.sin(k*TAU/12)*4.5,Math.cos(k*TAU/12)*4.5-.48,7.1,{r:[0,0,0]});y.kutu(.42,3.1,.16,'#1f5a45',-.62,-.2,7.14,{r:[0,0,.42]});y.kutu(.32,4,.16,'#1f5a45',1.05,-.2,7.14,{r:[0,0,-.52]});y.cik()}
  y.kutu(14.8,1.1,14.8,B,0,63.6,2);y.sil(3.4,5.6,6,'#e6d7b2',0,64.7,2,{k:8});y.sil(.7,3,13,'#d6b355',0,70.7,2,{k:10});y.sil(.2,.6,3,P.saf,0,83.7,2,{k:8});y.hal(1.7,.34,P.saf,0,88.4,2,{a:Math.PI*1.55,r:[0,0,Math.PI*.725]});y.cik()}
/* ---------- Taş toprak: yere serpilen çakıl ve çalı ---------- */
/* iri: en büyük taşın boyu. Yürünen yerde küçük tutulur ki görev taşlarıyla karışmasın */
function serp(y,n,to,yer,renk,iri=.1){const R=seeded(to);for(let i=0;i<n;i++){const q=yer(R);if(!q)continue;const s=iri*(.4+R()*.6);y.ekle(new T3.IcosahedronGeometry(s,0),renk[(R()*renk.length)|0],q[0],s*.25,q[1],{s:[1,.6+R()*.3,1.2],r:[0,R()*6,0],g:.25})}}
/* ---------- Ot ve kır çiçeği (gelincik, papatya) ---------- */
function otlar(y,n,to,yer,cicek=['#d8392f','#f6f2e4','#f0c23a']){const R=seeded(to);for(let i=0;i<n;i++){const q=yer(R);if(!q)continue;const[x,z]=q;for(let k=0;k<4;k++)y.ekle(new T3.ConeGeometry(.045,.2+R()*.24,3),['#7f9f42','#6b8d38','#93ad52'][(i+k)%3],x+(R()-.5)*.3,.12,z+(R()-.5)*.3,{r:[(R()-.5)*.8,0,(R()-.5)*.8]});if(cicek&&i%3===0){const h=.26+R()*.14;y.sil(.012,.014,h,'#6b8d38',x,0,z,{k:3});y.top(.065,cicek[(R()*cicek.length)|0],x,h,z,{k:6,k2:4,s:[1,.7,1]})}}}
/* ---------- Yamaca dizilen taş evler: kemerli pencere, kubbe, su deposu, aralarda selvi ---------- */
function yamacEv(u,x,z,h0,w,h,renk,i,ry){const D='#5f4a34';u.it(x,h0-.6,z,ry);u.kutu(w,h+.6+w*.45,w,renk,0,-w*.45,0,{g:.16});u.kutu(w+.25,.22,w+.25,'#d9caa4',0,h+.5,0);if(i%3===0)u.top(w*.34,i%2?'#e4dac0':'#c9d0cc',0,h+.6,0,{k:12,k2:5,t1:Math.PI/2});else{u.kutu(w*.4,1.5,w*.45,renk,w*.2,h+.6,w*.1);u.sil(.42,.42,.8,i%2?'#eef0ee':'#3f4a50',-w*.28,h+.7,-w*.2,{k:8})}
  for(let k=-1;k<2;k++){const X=k*w*.29;u.kutu(.85,1.25,w+.1,CAM,X,h*.55+.3,0);u.kutu(w+.1,1.25,.85,CAM,0,h*.55+.3,X);if(k)u.kutu(.8,1,w+.08,CAM,X,1.3,0)}u.kutu(1.1,2,w+.12,D,0,.5,0);u.cik()}
/* ---------- Duvara tırmanan çiçek: ry duvarın baktığı yön ---------- */
function sarmasik(y,x,z,ry,h,renk,to=1){const R=seeded(to);y.it(x,0,z,ry);y.sil(.035,.06,h*.8,'#6b4a2c',0,0,.06,{k:5});for(let i=0;i<120;i++){const k=R(),b=.5+k*k*2.1;y.top(i%2?.12+R()*.12:.07+R()*.07,i%2?['#5f8f3a','#4f7f34','#74a548'][i%3]:renk[(R()*renk.length)|0],(R()-.5)*b,k*h,.06+R()*.22,{k:5,k2:3,s:[1.2,.9,.8]})}y.cik()}
/* ---------- Portakal ağacı: ayrı ağ, rüzgârda sallanır, kameranın önünde saydamlaşır ---------- */
function portakalA(sc,L,x,z,s,yy=0){const q=new Yigin();agacDolgun(q,s);for(let i=0;i<16;i++)q.top(.11,i%3?'#f2902a':'#f7a83e',Math.cos(i*2.4)*1.36*s,(2.05+(i%4)*.27)*s,Math.sin(i*2.4)*1.36*s,{k:6,k2:4});const m=q.ag(3,detay(new T3.MeshLambertMaterial({vertexColors:true}),{sallan:1}));m.position.set(x,yy,z);sc.add(m);L.push({m,x,z,s});return m}
/* ---------- Endülüs evi: beyaz duvar, kiremit çatı ---------- */
function akEv(u,x,z,h0,w,h,renk,i,ry){u.it(x,h0-.4,z,ry);u.kutu(w,h+.4+w*.45,w,renk,0,-w*.45,0,{g:.1});u.ekle(new T3.ConeGeometry(w*.8,1.5,4),'#b9543a',0,h+1.15,0,{r:[0,Math.PI/4,0]});for(let k=-1;k<2;k++){const X=k*w*.29;u.kutu(.75,1.1,w+.08,CAM,X,h*.55+.3,0).kutu(w+.08,1.1,.75,CAM,0,h*.55+.3,X)}u.kutu(1,1.9,w+.1,['#7a4a2a','#3f6f9a','#3f7f5a'][i%3],0,.4,0);u.cik()}
/* ---------- Güvercinler: yerde gezinir, yaklaşınca havalanıp başka yere konar; bir kısmı tepede döner ---------- */
function guvercinler(sc,yerde,alan,ucan,U){const gov=y=>{y.top(.13,'#8f9cad',0,.02,0,{k:9,k2:7,s:[.85,.82,1.5]});y.top(.075,'#5f7f86',0,.13,.17,{k:8,k2:6});y.ekle(new T3.ConeGeometry(.022,.07,5),'#d9a441',0,.12,.26,{r:[Math.PI/2,0,0]});y.kutu(.12,.02,.2,'#6d7889',0,.01,-.25)};
  const a=new Yigin(),b=new Yigin();gov(a);gov(b);for(const k of [-1,1]){a.top(.12,'#b4becb',k*.075,.05,-.05,{k:8,k2:6,s:[.35,.6,1.45]});a.sil(.01,.01,.1,'#c9705a',k*.05,-.14,.02,{k:4});b.kutu(.26,.018,.21,'#b4becb',k*.21,.06,0);b.kutu(.13,.016,.15,'#566274',k*.38,.06,-.02)}
  const n=yerde+ucan,mY=new T3.InstancedMesh(a.geo(),MAT,n),mt=new T3.MeshLambertMaterial({vertexColors:true}),gb=b.geo(),fz=new Float32Array(n).map((_,i)=>i*1.7);gb.setAttribute('aFaz',new T3.InstancedBufferAttribute(fz,1));
  mt.onBeforeCompile=S=>{S.uniforms.uZaman=uZaman;S.vertexShader='uniform float uZaman;attribute float aFaz;\n'+S.vertexShader.replace('#include <begin_vertex>','vec3 transformed=vec3(position);transformed.y+=max(0.,abs(position.x)-.09)*sin(uZaman*13.+aFaz)*1.05;')};mt.customProgramCacheKey=()=>'guvercin';
  const mU=new T3.InstancedMesh(gb,mt,n);for(const m of [mY,mU]){m.frustumCulled=false;m.castShadow=m===mY;sc.add(m)}
  const R=seeded(15),yer=()=>[lerp(alan[0],alan[1],R()),lerp(alan[2],alan[3],R())],L=Array.from({length:yerde},()=>{const p=yer();return{x:p[0],z:p[1],a:R()*6,u:0,f:R()*6}}),sf=new T3.Vector3(),uy=new T3.Vector3(),bir=new T3.Vector3(1,1,1),G=Array.from({length:ucan},()=>[R()*.9,(R()-.5)*7,(R()-.5)*3,R()*6]);
  return(dt,t,X,Z,gor=true)=>{const ac=gor&&uAyr.value>.5;mY.visible=mU.visible=ac;if(!ac)return;L.forEach((q,i)=>{if(!q.u&&Math.hypot(q.x-X,q.z-Z)<2.7){let p=yer();for(let k=0;k<6&&Math.hypot(p[0]-X,p[1]-Z)<6;k++)p=yer();q.u=.001;q.x0=q.x;q.z0=q.z;q.x1=p[0];q.z1=p[1];q.a=Math.atan2(p[0]-q.x,p[1]-q.z);q.s=1.4+Math.hypot(p[0]-q.x,p[1]-q.z)*.09}
      let h=0;if(q.u){q.u=Math.min(1,q.u+dt/q.s);const k=q.u*q.u*(3-2*q.u);q.x=lerp(q.x0,q.x1,k);q.z=lerp(q.z0,q.z1,k);h=Math.sin(Math.PI*q.u)*3.6;if(q.u>=1)q.u=0}
      const uc=q.u>0,ye=!uc&&Math.sin(t*2.6+q.f*3)>.35;_q.setFromEuler(_e.set(ye?.55:0,uc?q.a:q.a+Math.sin(t*.35+q.f)*1.3,0,'YXZ'));_v.set(q.x,h+.17,q.z);_m.compose(_v,_q,uc?sf:bir);mY.setMatrixAt(i,_m);uy.setScalar(uc?clamp((_v.distanceTo(U3.cam.position)-3.5)/2,0,1):0);_m.compose(_v,_q,uy);mU.setMatrixAt(i,_m)});
    G.forEach((q,i)=>{const a=t*.32+q[0],r=U[2]+q[1];_v.set(U[0]+Math.cos(a)*r,U[3]+q[2]+Math.sin(t*.7+q[3])*1.2,U[1]+Math.sin(a)*r);_q.setFromEuler(_e.set(0,-a,-.22,'YXZ'));_m.compose(_v,_q,sf);mY.setMatrixAt(yerde+i,_m);_m.compose(_v,_q,bir.set(1.7,1.7,1.7));bir.set(1,1,1);mU.setMatrixAt(yerde+i,_m)});mY.instanceMatrix.needsUpdate=mU.instanceMatrix.needsUpdate=true}}
/* ---------- Hareketli küçük şeyler: baca dumanı, uçuşan yaprak ---------- */
const Canli={
  duman(sc,B){const n=10,m=new T3.InstancedMesh(new T3.SphereGeometry(1,8,6),new T3.MeshLambertMaterial({color:'#ffffff',emissive:'#c9c2bb',emissiveIntensity:.4,transparent:true,opacity:.2,depthWrite:false}),B.length*n);m.frustumCulled=false;sc.add(m);return t=>{B.forEach((b,i)=>{for(let k=0;k<n;k++){const u=(t*.13+k/n+i*.37)%1,s=(b[3]||1)*(.14+u*.55)*Math.min(1,(1-u)*3.2);_m.compose(_v.set(b[0]+u*u*1.7+Math.sin(t*.8+k*2+i)*.14*u,b[1]+u*3.4,b[2]+Math.sin(k*3.1)*.2*u),_q.identity(),new T3.Vector3(s,s,s));m.setMatrixAt(i*n+k,_m)}});m.instanceMatrix.needsUpdate=true;return m}},
  yaprak(sc,N,renk){const s=new T3.Shape();s.moveTo(0,-.09);s.quadraticCurveTo(.07,0,0,.09);s.quadraticCurveTo(-.07,0,0,-.09);const m=new T3.InstancedMesh(new T3.ShapeGeometry(s,3),new T3.MeshLambertMaterial({color:'#fff',side:T3.DoubleSide}),N),R=seeded(9),L=Array.from({length:N},()=>[R()*26,R(),R()*26,.7+R()*.7,R()*6]);m.frustumCulled=false;L.forEach((q,i)=>m.setColorAt(i,_c.set(renk[i%renk.length])));sc.add(m);const mo=(a,b)=>((a%b)+b)%b;
    /* yapraklar oyuncunun çevresindeki 26 metrelik kutuda döner; az sayıda yaprak her yerde görünür */
    return(t,X,Z,yer)=>{L.forEach((q,i)=>{const x=X-13+mo(q[0]+t*.9*q[3]-X,26),z=Z-13+mo(q[2]+t*.3*q[3]+Math.sin(t*.9+q[4])*.5-Z,26),h=yer+.08+mo(q[1]*4.4-t*.42*q[3],4.4);_m.compose(_v.set(x,h,z),_q.setFromEuler(_e.set(t*1.7*q[3]+q[4],t*1.1+q[4],t*.8)),new T3.Vector3().setScalar(.85*clamp((_v.distanceTo(U3.cam.position)-2.5)/2,0,1)));m.setMatrixAt(i,_m)});m.instanceMatrix.needsUpdate=true;return m}}};
