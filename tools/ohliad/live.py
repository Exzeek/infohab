"""Живий сайт: файли не порожні й такі самі, як у сховищі; service worker віддає нову версію й непорожній кеш."""
import subprocess, urllib.request, re, time
from playwright.sync_api import sync_playwright
B="https://urokinfo.com.ua"; S="9617e1da"; V=re.search(r"urokinfo-[0-9a-f]+",subprocess.run(["git","show",S+":sw.js"],capture_output=True,text=True).stdout).group()
def get(p): return urllib.request.urlopen(urllib.request.Request(B+p,headers={"User-Agent":"Mozilla/5.0 check"}),timeout=30).read()
for i in range(20):
    if V.encode() in get("/sw.js?x="+str(time.time())): break
    time.sleep(20)
fs=subprocess.run(["git","diff","--name-only","7f990d1d",S],capture_output=True,text=True).stdout.split(); bad=0
for f in fs:
    if f.startswith((".github","tools")): continue
    d=get("/"+f+"?x="+str(time.time())); r=subprocess.run(["git","show",S+":"+f],capture_output=True).stdout; ok=d==r and len(d)>0; bad+=not ok; print("ok" if ok else "ІНШИЙ",f,len(d),len(r))
print("версія кешу",V,"відмінних",bad)
with sync_playwright() as p:
    b=p.chromium.launch(); c=b.new_context(); g=c.new_page(); g.goto(B+"/"); g.evaluate("navigator.serviceWorker.ready.then(()=>1)"); g.wait_for_timeout(15000)
    for u in ("/misto/","/misto/5/","/misto/7/","/misto/8/","/misto/9/","/skrynia/"): g.goto(B+u,wait_until="load"); g.wait_for_timeout(1500)
    print(g.evaluate("""async()=>{const o={};for(const k of await caches.keys()){const c=await caches.open(k);let n=0,z=[];for(const r of await c.keys()){const x=await c.match(r);n++;if(x.type!=='opaque'&&!(await x.clone().arrayBuffer()).byteLength)z.push(r.url)}o[k]={n,z}}return o}""")); b.close()
