// yerel test kitaplığı: küçük sunucu + başsız Chrome
import {spawn} from 'child_process';import fs from 'fs';import http from 'http';import path from 'path';
import {fileURLToPath} from 'url';import os from 'os';
export const T0=path.dirname(fileURLToPath(import.meta.url)),KOK=process.env.KOK||path.dirname(T0),S=T0+'/cikti',w=ms=>new Promise(r=>setTimeout(r,ms));
export async function ac(port,{sehir='baykonur',q={},ek='',mobil,srv,once,url,ad='Yavuz Selim'}={}){
 const T={js:'text/javascript',css:'text/css',html:'text/html',mp3:'audio/mpeg',png:'image/png',json:'application/json'};
 const sv=http.createServer((a,b)=>{if(srv&&srv(a,b))return;const p=path.join(KOK,decodeURIComponent(a.url.split('?')[0]).replace(/\/$/,'/index.html'));fs.readFile(p,(e,d)=>{if(e){b.writeHead(404);b.end();return}b.writeHead(200,{'content-type':T[p.split('.').pop()]||'application/octet-stream'});b.end(d)})}).listen(port+20,'127.0.0.1');
 fs.mkdirSync(S+'/hp',{recursive:true});const PR=fs.mkdtempSync(os.tmpdir()+'/seyyah-');
 const ch=spawn(process.env.CHROME||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',['--headless=new',...(process.env.ARG?process.env.ARG.split(' '):[]),'--use-angle=metal','--enable-gpu','--ignore-gpu-blocklist','--user-data-dir='+PR,'--no-first-run','--mute-audio','--enable-precise-memory-info','--remote-debugging-port='+port,'about:blank'],{stdio:'ignore'});process.on('exit',()=>ch.kill());
 let L;for(let i=0;i<60;i++){try{L=await(await fetch(`http://127.0.0.1:${port}/json`)).json();if(L.some(x=>x.type==='page'))break}catch(e){}await w(250)}
 const ws=new WebSocket(L.find(x=>x.type==='page').webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);let n=0;const c={},err=[];
 ws.onmessage=m=>{const d=JSON.parse(m.data);if(d.id)c[d.id](d);else if(d.method==='Runtime.exceptionThrown')err.push(d.params.exceptionDetails.exception?.description);else if(d.method==='Runtime.consoleAPICalled'&&d.params.type==='error')err.push(d.params.args.map(a=>a.description||a.value).join(' '))};
 const s=(method,params={})=>new Promise(r=>{c[++n]=r;ws.send(JSON.stringify({id:n,method,params}))});
 const ev=async e=>{const r=(await s('Runtime.evaluate',{expression:e,awaitPromise:true,returnByValue:true})).result;if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description);return r.result.value};
 await s('Page.enable');await s('Runtime.enable');await s('Emulation.setDeviceMetricsOverride',{width:1920,height:1080,deviceScaleFactor:1,mobile:false});
 const save={v:1,...(ad?{ad}:{}),pus3:1,kolay:+(process.env.KOLAY||0),q};for(const k of ['istanbul','mekke','medine','semerkant','tokyo','bagdat','kudus','sam','endulus','kasgar','arakan','turkistan','baykonur','ay'])save['v_'+k]=1;
 await s('Page.addScriptToEvaluateOnNewDocument',{source:`if(!sessionStorage.t){sessionStorage.t=1;localStorage.setItem('seyyahYavuzSelim.deneme3d',${JSON.stringify(JSON.stringify(save))})};${ek}`});
 if(once)await once({s,ev});if(url==='yok')return{s,ev,err,bas:null,ch}; await s('Page.navigate',{url:`http://127.0.0.1:${port+20}/?sehir=${sehir}`});
 for(let i=0;i<80&&!(await ev("typeof U3!=='undefined'&&U3.hazir&&!!UI.top()").catch(()=>0));i++)await w(200);
 const foto=async ad=>fs.writeFileSync(S+'/'+ad+'.jpg',Buffer.from((await s('Page.captureScreenshot',{format:'jpeg',quality:72})).result.data,'base64'));
 const KOD={ArrowUp:38,ArrowDown:40,ArrowLeft:37,ArrowRight:39,Enter:13,Escape:27,KeyT:84};
 const bas=(k,t='keyDown')=>s('Input.dispatchKeyEvent',{type:t,code:k,key:k,windowsVirtualKeyCode:KOD[k]});const tus=async(k,ms=60)=>{await bas(k);await w(ms);await bas(k,'keyUp')};
 const fare=async(x,y)=>{await s('Input.dispatchMouseEvent',{type:'mouseMoved',x,y});await s('Input.dispatchMouseEvent',{type:'mousePressed',x,y,button:'left',clickCount:1});await w(40);await s('Input.dispatchMouseEvent',{type:'mouseReleased',x,y,button:'left',clickCount:1})};
 if(process.env.BAK){await ev(fs.readFileSync(T0+'/bot.js','utf8')+";Bot.yer='';setInterval(()=>{try{Bot.yer=U3.simdi;Bot.bak()}catch(e){}},300);0")}
 return{s,ev,foto,bas,tus,fare,err,async bitir(k=0){if(process.env.BAK)console.log('DENETIM',JSON.stringify(await ev('Bot.log')),'bakilan',await ev('Object.keys(Bot.gor).length'));console.log('HATA',err.length?err.map(x=>String(x).slice(0,400)):'yok');process.exit(k)}}}
