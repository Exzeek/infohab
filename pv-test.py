"""тимчасова перевірка головної на телефоні: стара (BASE_A) і нова (BASE_B)"""
import sys, json, threading, concurrent.futures as cf
from playwright.sync_api import sync_playwright
A,B="http://localhost:8801","http://localhost:8802"
OUT="shots/"; bad=[]; log=[]
def ok(c,m): log.append(("OK  " if c else "BAD ")+m); (None if c else bad.append(m))
HIST='localStorage.setItem("ui-hist",JSON.stringify([{u:"/fririder/",t:"Фрірайдер NY: Ловець багів — 3D-гра для 4–9 класу"},{u:"/barvynka/",t:"Барвинка: розмальовки й малювання онлайн"},{u:"/prostir-3d/",t:"Простір 3D — моделювання для школи"},{u:"/rybalka/",t:"Рибалка 3D: тренажер друку"}]))'
def ctx(b,w,h,mob=True,mode="s",dark=False,hist=True,snow=False,calm=False):
    c=b.new_context(viewport={"width":w,"height":h},is_mobile=mob,has_touch=mob,device_scale_factor=2 if mob else 1,color_scheme="dark" if dark else "light",reduced_motion="reduce" if calm else "no-preference",service_workers="block",locale="uk-UA")
    c.add_init_script('if(!sessionStorage.i){sessionStorage.i=1;localStorage.setItem("hub-mode","%s");%s;%s}'%(mode,HIST if hist else "0","0" if snow else 'localStorage.setItem("snow-off","1")'))
    return c
def page(c,u):
    p=c.new_page(); p.errs=[]; p.on("pageerror",lambda e:p.errs.append(str(e)[:150])); p.goto(u,wait_until="load"); p.wait_for_timeout(1500); return p
ORD='()=>[...document.querySelector(".wrap").children].filter(e=>!/SCRIPT|STYLE/.test(e.tagName)).map(e=>e.id||e.className.split(" ")[0]||e.tagName)'
def phone(w,h):
  with sync_playwright() as pw:
    b=pw.chromium.launch(); n=f"{w}px"
    old=page(ctx(b,w,h),A+"/"); H0=old.evaluate("document.documentElement.scrollHeight"); 
    if w==390: old.screenshot(path=OUT+"bulo-390.png",full_page=True)
    p=page(ctx(b,w,h),B+"/"); H1=p.evaluate("document.documentElement.scrollHeight"); log.append(f"{n}: висота {H0} -> {H1}")
    p.screenshot(path=OUT+f"stalo-{w}.png",full_page=True)
    ok(p.evaluate("document.documentElement.scrollWidth<=innerWidth"),n+" немає прокрутки вбік")
    hs=p.evaluate('()=>[...document.querySelectorAll(".ovp")].map(e=>Math.round(e.getBoundingClientRect().height))'); ok(len(hs)==12 and max(hs)-min(hs)<=1,n+f" картки однієї висоти {hs}")
    cut=p.evaluate('()=>[...document.querySelectorAll(".ovp *,.nvx a,.sb,.dmore,.tp b,.kls b")].filter(e=>e.offsetParent&&e.scrollWidth>e.clientWidth+1&&getComputedStyle(e).display!="inline").map(e=>e.className+":"+e.textContent.slice(0,30))'); ok(not cut,n+f" текст не обрізаний {cut}")
    ok(p.evaluate('()=>document.querySelector("#q").getBoundingClientRect().width>innerWidth-40'),n+" пошук на всю ширину")
    ok(p.evaluate('()=>{const l=[...document.querySelectorAll("#span li")].map(e=>e.getBoundingClientRect().top);return l.length==4&&new Set(l).size==1}'),n+" «Продовжити» в один рядок")
    ok(p.locator(".kls a:visible").count()==0 and p.locator(".howsec:visible").count()==0 and p.locator(".xmb").count()==0,n+" немає повтору класів, «Як проходить урок» і окремого новорічного блока")
    p.locator("#nvX").click(); p.wait_for_timeout(300)
    ok(p.locator(".nvi:visible b").inner_text().startswith("🎄") and p.locator(".nvi:visible .nvx a").count()==4 and p.locator("#nvN").inner_text()=="2 / 7",n+" новорічна картка в каруселі")
    p.locator("#nov").screenshot(path=OUT+f"nov-{w}.png")
    for i in range(6): p.locator("#nvX").click()
    ok(p.locator("#nvN").inner_text()=="1 / 7","карусель обходить коло"); p.locator("#nvD button").nth(3).click(); ok(p.locator("#nvN").inner_text()=="4 / 7","крапки каруселі")
    p.fill("#q","таблиці"); p.wait_for_timeout(300); ok(p.locator("#list article.card").count()>3,n+" пошук знаходить"); p.fill("#q",""); p.wait_for_timeout(200); ok(p.locator(".ovp:visible").count()==12,n+" картки повертаються")
    hr=[e for e in p.evaluate('()=>[...document.querySelectorAll(".ovp")].map(e=>e.href)')]; st=[p.request.get(u).status for u in hr]; ok(all(s==200 for s in st),n+f" усі картки ведуть на живі сторінки {st}")
    p.locator(".ovp").nth(3).click(); p.wait_for_load_state(); ok(p.url.endswith("/5-klas/"),n+" 5 клас -> "+p.url); ok(not p.errs,n+f" помилок немає {p.errs}")
    t=page(ctx(b,w,h,mode="t"),B+"/"); t.screenshot(path=OUT+f"vchytel-{w}.png",full_page=True)
    ok(t.evaluate("document.documentElement.scrollWidth<=innerWidth"),n+" учитель: немає прокрутки вбік"); ok(t.locator(".howsec:visible").count()==1,n+" учитель бачить «Як проходить урок»")
    t.locator(".ovp").nth(3).click(); t.wait_for_timeout(600); ok(t.evaluate("location.hash")=="#k5" and t.locator("#list .khead").count()==1,n+" учитель: 5 клас відкриває матеріали"); t.screenshot(path=OUT+f"vchytel-k5-{w}.png"); ok(not t.errs,n+f" учитель: помилок немає {t.errs}")
    if w==390:
        d=page(ctx(b,w,h,dark=True,snow=True),B+"/"); d.screenshot(path=OUT+"temna-390.png",full_page=True)
        ok(d.evaluate('()=>getComputedStyle(document.getElementById("xmSnow")).zIndex')=="-1","сніг за картками")
        m=page(ctx(b,w,h),B+"/"); o1=m.evaluate(ORD); m.set_viewport_size({"width":844,"height":390}); m.wait_for_timeout(400); o2=m.evaluate(ORD); m.set_viewport_size({"width":390,"height":844}); m.wait_for_timeout(400); o3=m.evaluate(ORD)
        ok(o1==o3 and o1!=o2,f"поворот екрана повертає порядок"); log.append("порядок: "+" ".join(o1))
        ok(o2==[x for x in old.evaluate(ORD) if x!="xmb"],"поворот: порядок як на ПК")
        m.locator("#tdAll").click(); m.wait_for_timeout(900); ok(m.evaluate('()=>Math.abs(document.getElementById("tpan").getBoundingClientRect().top)<200'),"«Усі інструменти» показує інструменти")
        m.screenshot(path=OUT+"instrumenty-390.png")
    b.close()
def desk(w,h,mode):
  with sync_playwright() as pw:
    b=pw.chromium.launch(); n=f"ПК {w} {mode}"; R=[]
    for u,k in ((A,"bulo"),(B,"stalo")):
        p=page(ctx(b,w,h,mob=False,mode=mode,calm=True),u+"/"); p.add_style_tag(content="video,.hvid{visibility:hidden!important}"); p.wait_for_timeout(400)
        R.append((p.evaluate(ORD),p.evaluate("document.documentElement.scrollHeight"),p.evaluate('()=>[...document.querySelectorAll(".wrap *")].filter(e=>e.offsetParent&&!/SCRIPT|STYLE/.test(e.tagName)).map(e=>{const r=e.getBoundingClientRect();return e.tagName+[r.x,r.y,r.width,r.height].map(Math.round)+getComputedStyle(e).color+getComputedStyle(e).font})'),p.errs)); p.screenshot(path=OUT+f"pk-{w}-{mode}-{k}.png",full_page=True)
    ok(R[0][0]==R[1][0],n+" порядок блоків той самий"); ok(R[0][1]==R[1][1],n+f" висота {R[0][1]} {R[1][1]}"); df=[(x,y) for x,y in zip(R[0][2],R[1][2]) if x!=y]; ok(len(R[0][2])==len(R[1][2]) and not df,n+f" усі {len(R[1][2])} елементів на місці {df[:2]}"); ok(not R[1][3],n+f" помилок немає {R[1][3]}")
    b.close()
J=[(phone,(360,740)),(phone,(390,844)),(phone,(412,915)),(desk,(1366,768,"s")),(desk,(1366,768,"t")),(desk,(1024,768,"s")),(desk,(700,900,"s"))]
def run(j):
    try: j[0](*j[1])
    except Exception as e: bad.append(f"{j}: {e}"[:400])
with cf.ThreadPoolExecutor(4) as x: list(x.map(run,J))
print("\n".join(log)); print("НЕ ПРОЙШЛО:",*bad,sep="\n  ") if bad else print("УСЕ ПРОЙШЛО"); open(OUT+"zvit.txt","w").write("\n".join(log+["BAD "+x for x in bad])); sys.exit(bool(bad))
