"""Живий сайт після викладення «Ігор» (лише пробна гілка): картинки й ролики байт у байт, версія кешу, головна і вкладка «Ігри» з кешем."""
import glob,hashlib,os,re,sys,time,urllib.request
B="https://urokinfo.com.ua";bad=[];S=str(int(time.time()))
def get(u):
    for i in range(4):
        try:
            with urllib.request.urlopen(urllib.request.Request(B+u,headers={"User-Agent":"urokinfo-proba","Cache-Control":"no-cache"}),timeout=40) as r:return r.read()
        except Exception as e:err=e;time.sleep(4)
    return b""
want=re.search(r'const V="([^"]+)"',open("sw.js").read()).group(1)
for i in range(60):
    if want in get("/sw.js?z=%d"%time.time()).decode():break
    time.sleep(12)
else:bad.append("кеш не оновився");
print("версія кешу",want,"✅" if not bad else "❌");time.sleep(45)
fs=sorted(glob.glob("media/ihry/*"))+["vse/index.html","index.html","site/snihovyk.js","site/season.js","site/nav.js","site/stats.json","site/catalog.json"]
for f in fs:
    a=open(f,"rb").read();b=get("/"+f+"?z="+S)
    if hashlib.md5(a).digest()!=hashlib.md5(b).digest():bad.append(f"{f}: {len(b)} замість {len(a)}")
print("файлів звірено:",len(fs),"розбіжностей:",len(bad))
from playwright.sync_api import sync_playwright
os.makedirs("/tmp/shots",exist_ok=True)
with sync_playwright() as p:
    b=p.chromium.launch()
    for n,w,h in(("tel",390,844),("pk",1366,768)):
        c=b.new_context(viewport={"width":w,"height":h},locale="uk-UA",timezone_id="Europe/Kyiv",has_touch=n=="tel",is_mobile=n=="tel",service_workers="allow");g=c.new_page();er=[]
        g.on("pageerror",lambda e:er.append(str(e)[:160]));g.on("response",lambda r:r.status>=400 and "urokinfo.com.ua" in r.url and er.append(f"{r.status} {r.url}"))
        for r in(1,2):  # 2-й раз сторінку віддає кеш
            g.goto(B+"/");g.wait_for_timeout(4500);t=g.inner_text("#hstat");("34" in t) or bad.append(f"{n} головна: {t}")
            if r==2:g.screenshot(path=f"/tmp/shots/zhyvyi-{n}-holovna.jpg",type="jpeg",quality=75)
            g.goto(B+"/vse/?t=game");g.wait_for_timeout(2500);k=g.locator(".gc:visible").count();k==34 or bad.append(f"{n} карток {k}")
            if r==2:g.screenshot(path=f"/tmp/shots/zhyvyi-{n}-ihry.jpg",type="jpeg",quality=75)
        v=g.locator(".gc .gv").first
        v.click();g.wait_for_timeout(3000);pl=g.evaluate("()=>[...document.querySelectorAll('video')].filter(v=>v.currentTime>0.3).length");print(n,"відео грає:",pl);pl or bad.append(n+" відео на картці не грає")
        print(n,"помилок на сторінках:",len(er),er[:4]);bad+=er[:4];c.close()
    b.close()
print("✅" if not bad else "❌",bad);sys.exit(1 if bad else 0)
