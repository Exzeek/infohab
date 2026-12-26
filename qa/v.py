import hashlib, os, re, sys, subprocess, json
from playwright.sync_api import sync_playwright
U="https://urokinfo.com.ua"; bad=[]; os.makedirs("shots",exist_ok=True)
PLAY="""async u=>{const v=document.createElement('video');v.muted=true;v.playsInline=true;v.src=u;document.body.append(v);try{await v.play()}catch(e){return [u,'не грає '+e.message]}await new Promise(r=>setTimeout(r,700));const o=[u,v.currentTime,v.videoWidth,v.duration];v.remove();return o}"""
with sync_playwright() as p:
    b=p.chromium.launch(channel="chrome")
    for name,vp in (("pc",dict(viewport={"width":1366,"height":768})),("tel",dict(viewport={"width":360,"height":654},has_touch=True,is_mobile=True))):
        c=b.new_context(**vp); g=c.new_page(); er=[]; g.on("pageerror",lambda e:er.append(str(e)[:120])); g.on("response",lambda r:bad.append(f"{r.status} {r.url}") if r.status>=400 and U in r.url else None)
        g.goto(U+"/"); g.wait_for_timeout(3000); g.screenshot(path=f"shots/{name}-hol.png")
        L=g.evaluate("[...new Set([...document.querySelectorAll('#demo video')].map(v=>v.dataset.src||v.getAttribute('src')).concat([...document.querySelectorAll('.nvi')].map(e=>e.dataset.v)))]"); print(name,"карток",g.locator("#demo .dmc").count(),"відео",len(L))
        ok=0
        for u in L:
            r=g.evaluate(PLAY,u)
            if len(r)<4 or not r[1]>.1 or r[2]!=960: bad.append(str(r))
            else: ok+=1
        print(name,"грають",ok,"з",len(L),"помилки JS",er); bad+=er
        g.locator("#showH").scroll_into_view_if_needed(); g.wait_for_timeout(1500); g.screenshot(path=f"shots/{name}-demo.png")
        if name=="pc":
            for u in L:
                d=c.request.get(U+u).body(); f=open("."+u,"rb").read()
                if hashlib.sha1(d).digest()!=hashlib.sha1(f).digest(): bad.append("інший файл "+u)
            g.goto(U+"/seredovyshcha/"); g.wait_for_timeout(1500); g.evaluate("scrollTo(0,document.body.scrollHeight)"); g.wait_for_timeout(1200); g.evaluate("document.querySelectorAll('.em-v img').forEach(i=>i.loading='eager')"); g.wait_for_timeout(2500)
            print("середовища: знімків",g.locator(".em-v img").count(),"порожніх",g.evaluate("[...document.querySelectorAll('.em-v img')].filter(i=>!i.naturalWidth).map(i=>i.src)"))
            g.evaluate("scrollTo(0,0)"); g.locator("button.em-v").first.click(); g.wait_for_timeout(1500); print("середовища: відео",g.evaluate("(()=>{const v=document.querySelector('.em-v video');return v&&[v.currentSrc,v.currentTime]})()")); g.screenshot(path="shots/pc-ser.png")
        else:
            for n in ("Глеб А","Су ка"):
                g.goto(U+"/"); g.wait_for_timeout(500); g.evaluate("localStorage.clear()"); g.goto(U+"/"); g.wait_for_timeout(1500); g.locator(".shk [data-k='6']").first.tap(); g.wait_for_timeout(900)
                if not g.locator(".shd[open]").count(): g.locator("#way .shz").tap(); g.wait_for_timeout(500)
                g.fill(".shm input",n); g.locator(".shm [data-add]").tap(); g.wait_for_timeout(700)
                r="відхилено" if g.locator(".shd[open]").count() else "прийнято"; print("шлях",n,r); (r=="прийнято")==(n=="Глеб А") or bad.append("шлях "+n)
            for n in ("Глеб А","Су ка"):
                g.evaluate("localStorage.clear()"); g.goto(U+"/misto/?k=6"); g.wait_for_timeout(5000); g.locator("#wh").tap(); g.wait_for_timeout(700); g.fill("#wnm",n); g.locator("dialog[open] button").filter(has_text=re.compile("Почати|Готово|Зберегти|Далі|Будувати|Це я|Увійти")).first.tap(); g.wait_for_timeout(700)
                r="прийнято" if n in g.locator("#wh").inner_text() else "відхилено"; print("місто",n,r); (r=="прийнято")==(n=="Глеб А") or bad.append("місто "+n)
            t=c.request.get(U+"/kosmos/game.js").text(); open("k.js","w").write(t)
            js='const g=require("fs").readFileSync("k.js","utf8");const i=g.indexOf("oS=/^(ні"),k=g.indexOf("oSr(i)?",i),e=g.indexOf(":i}",k)+3;const f=eval("(()=>{var "+g.slice(i,e)+";return rg})()");console.log(JSON.stringify(["Глеб А","су ка"].map(f)))'
            r=json.loads(subprocess.check_output(["node","-e",js])); print("космо",r); r==["Глеб А","Мій рівень"] or bad.append("космо")
        c.close()
    b.close()
print("ПОМИЛКИ",bad) if bad else print("УСЕ ДОБРЕ"); sys.exit(1 if bad else 0)
