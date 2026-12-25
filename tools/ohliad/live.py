"""Живий сайт: файли такі самі, як у сховищі, кеш нової версії без порожніх файлів."""
import subprocess, urllib.request, urllib.parse, re, time
from concurrent.futures import ThreadPoolExecutor
from playwright.sync_api import sync_playwright
B="https://urokinfo.com.ua"; S="b72694a35"
sh=lambda *a: subprocess.run(a,capture_output=True).stdout
V=re.search(rb"urokinfo-[0-9a-f]+",sh("git","show",S+":sw.js")).group()
def get(p):
    for i in range(3):
        try: return urllib.request.urlopen(urllib.request.Request(B+urllib.parse.quote(p,safe="/?=."),headers={"User-Agent":"Mozilla/5.0 check"}),timeout=40).read()
        except Exception as e: err=e; time.sleep(3)
    return str(err).encode()
for i in range(40):
    if V in get("/sw.js?x="+str(time.time())): break
    time.sleep(20)
fs=[f for f in sh("git","-c","core.quotepath=off","diff","--name-only","--diff-filter=d","9617e1da",S).decode().split("\n") if f and not f.startswith((".github","tools"))]
def one(f):
    d=get("/"+f+"?x="+str(time.time())); return f,len(d),d==sh("git","show",S+":"+f)
with ThreadPoolExecutor(8) as x: R=list(x.map(one,fs))
for r in R:
    if not r[2] or not r[1]: print("ІНШИЙ",r)
print("версія кешу",V.decode(),"файлів",len(R),"відмінних",sum(not r[2] for r in R),"порожніх",sum(not r[1] for r in R))
with sync_playwright() as p:
    b=p.chromium.launch(); c=b.new_context(); g=c.new_page(); g.goto(B+"/"); g.evaluate("navigator.serviceWorker.ready.then(()=>1)"); g.wait_for_timeout(15000)
    for u in ("/skrynia/","/infodvobii/","/misto/5/","/misto/"): g.goto(B+u,wait_until="load"); g.wait_for_timeout(1500)
    print(g.evaluate("""async()=>{const o={};for(const k of await caches.keys()){const c=await caches.open(k);let n=0,z=[];for(const r of await c.keys()){const x=await c.match(r);n++;if(x.type!=='opaque'&&!(await x.clone().arrayBuffer()).byteLength)z.push(r.url)}o[k]={n,z}}return o}""")); b.close()
