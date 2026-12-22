import sys,json
from playwright.sync_api import sync_playwright
B="http://localhost:8765"
P={"bah":"/bah-dnia/","r1":"/10-11-klas/rozdil-1/","r4":"/10-11-klas/rozdil-4/","plan":"/7-klas/rozdil-4/tema-5/","urok":"/a/2zDGx14F9Sv75rCNmNPgm1/","urok7":"/8-klas/rozdil-3/tema-4/"}
SEL={"bah":".about","r1":".ab","r4":".ab","plan":"h2:has-text('Ця тема в інших класах')","urok":".uis","urok7":"h2:has-text('Ця тема в інших класах')"}
bad=0
with sync_playwright() as p:
    b=p.chromium.launch()
    for nm,w,h,cs in (("pk",1280,900,"light"),("tel",390,844,"light"),("teld",390,844,"dark")):
        c=b.new_context(viewport={"width":w,"height":h},color_scheme=cs,service_workers="block",locale="uk-UA",timezone_id="Europe/Kyiv")
        for k,u in P.items():
            g=c.new_page();er=[]
            g.on("pageerror",lambda e:er.append(str(e)))
            r=g.goto(B+u,wait_until="load");g.wait_for_timeout(900)
            ov=g.evaluate("document.documentElement.scrollWidth-innerWidth")
            L=g.evaluate("[...document.querySelectorAll('a[href^=\"/tema/\"],.ab a,.about a')].map(a=>a.getAttribute('href').split('#')[0])")
            br=[x for x in set(L) if x.startswith("/") and g.request.get(B+x).status!=200]
            print("CHECK",nm,k,r.status,"overflow",ov,"err",er,"broken",br,"tema",[x for x in L if x.startswith("/tema/")]);bad+=bool(er or br or ov>1)
            e=g.locator(SEL[k]).first;e.scroll_into_view_if_needed()
            if k in("plan","urok7"):
                y=e.bounding_box()["y"]+g.evaluate("scrollY");g.evaluate("y=>scrollTo(0,y-200)",y);g.wait_for_timeout(200);g.screenshot(path=f"/tmp/shots/{nm}-{k}.jpg",type="jpeg",quality=60)
            else: e.screenshot(path=f"/tmp/shots/{nm}-{k}.jpg",type="jpeg",quality=60)
            g.close()
        c.close()
    c=b.new_context(viewport={"width":390,"height":844});g=c.new_page();g.goto(B+"/bah-dnia/");g.wait_for_timeout(700)
    # задача, як і раніше, розв'язується: рядок з помилкою → правильний запис
    i=g.evaluate("B.b");g.click(f"#code button[data-i='{i}']");g.fill("#fx",g.evaluate("B.f[0]"));g.click("#go");g.wait_for_selector(".res");print("CHECK gra",g.inner_text(".res h2"));g.screenshot(path="/tmp/shots/tel-res.jpg",type="jpeg",quality=60)
    b.close()
sys.exit(1 if bad else 0)
