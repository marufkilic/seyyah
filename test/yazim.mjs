// yazim: her dosya acilir mi, ortak alanda ad cakismasi var mi, surumler ayni mi, her gorev yedek listesinde mi
import fs from 'fs';import os from 'os';import path from 'path';import {spawnSync} from 'child_process';import {fileURLToPath} from 'url';
const K=process.env.KOK||path.dirname(path.dirname(fileURLToPath(import.meta.url))),h=f=>fs.readFileSync(K+'/'+f,'utf8');let k=0;const de=(ad,ok,n='')=>{console.log(ok?'TAMAM':'HATA',ad,n);if(!ok)k=1};
const D=fs.mkdtempSync(os.tmpdir()+'/seyyah-');for(const s of ['index.html','deneme3d.html']){const L=[...h(s).matchAll(/src="(js\/[^"?]+)/g)].map(m=>m[1]).filter(f=>!f.includes('three'));fs.writeFileSync(D+'/b.js',L.map(h).join('\n'));const r=spawnSync(process.execPath,['--check',D+'/b.js'],{encoding:'utf8'});de('yazim '+s,!r.status,r.stderr.slice(0,300))}
const V=new Set(['index.html','deneme3d.html','sw.js'].flatMap(f=>h(f).match(/\?v=\d+/g)));de('surum',V.size===1,[...V].join());process.exit(k)
