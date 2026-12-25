import subprocess,urllib.request,time,sys
from concurrent.futures import ThreadPoolExecutor
A='https://marufkilic.github.io/seyyah/'
F=[f for f in subprocess.check_output(['git','ls-files','js','deneme3d.html','duz.html','index.html','sw.js','stil.css'],text=True).split()]
def al(f):
    try: return urllib.request.urlopen(A+f+'?t='+str(time.time()),timeout=20).read()
    except Exception as e: return b''
def yerel(f): return subprocess.check_output(['git','show','HEAD:'+f])
t=time.time()
while time.time()-t<100:
    if al('js/uc-baslat.js')==yerel('js/uc-baslat.js') and al('index.html')==yerel('index.html'): break
    time.sleep(5)
with ThreadPoolExecutor(6) as x: R=list(x.map(lambda f:(f,al(f)==yerel(f)),F))
print(round(time.time()-t),'sn, dosya',len(R),'farkli:',[f for f,o in R if not o])
