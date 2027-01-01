#!/usr/bin/env python3
"""🎮 Ігри в місті: улов стає акваріумом, урожай ринком, мультик із рюкзака кінотеатром (misto/ihry.js).
Перевіряє всі п'ять міст: без ігор порожньо, з іграми три куточки, дотик показує підпис, нове число дає сповіщення один раз, у прогулянці підпис під ногами,
місто класу чужих даних не показує. Запуск: python3 tools/misto_ihry_test.py [http://localhost:8765] [клас…]   CHROME_PATH=/шлях; SHOTS=тека"""
import json, os, sys
from playwright.sync_api import sync_playwright
A = sys.argv[1:]; BASE = next((a for a in A if a.startswith("http")), "http://localhost:8765").rstrip("/"); KL = [a for a in A if a.isdigit()] or ["6", "5", "7", "8", "9"]; bad = []; SH = os.environ.get("SHOTS")
R = {"caught": {"plitka": {"n": 3, "best": .3}, "karas": {"n": 2, "best": .6}, "zolota": {"n": 1, "best": .15}}, "trophy": {"tsar": {"n": 1, "best": 15}}}
D = {"v": 1, "sf": {"Редиска": 1.4, "Горох": 2.1}}
FILM = """async()=>{await new Promise(r=>{if(window.SKR)return r();const s=document.createElement('script');s.src='/site/skrynia.js';s.onload=r;document.head.append(s)});const c=document.createElement('canvas');c.width=600;c.height=120;const x=c.getContext('2d');for(let i=0;i<5;i++){x.fillStyle='hsl('+i*70+' 80% 50%)';x.fillRect(i*120+20+i*8,30,50,60)}
 await SKR.put({kind:'frames',name:'Стрибок',n:5,img:c,from:'barvynka'})}"""
def ck(ok, m): print(("✓ " if ok else "❌ ") + m); ok or bad.append(m)
with sync_playwright() as p:
    o = {"executable_path": os.environ["CHROME_PATH"]} if os.environ.get("CHROME_PATH") else {}
    b = p.chromium.launch(args=["--no-sandbox", "--headless=shell", "--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"], **o)
    for k in KL:
        try:
            c = b.new_context(viewport={"width": 360, "height": 654}, has_touch=True, is_mobile=True, locale="uk-UA", service_workers="block"); c.route(lambda u: not u.startswith((BASE, "data:", "blob:")), lambda r: r.abort())
            c.add_init_script("""try{localStorage.setItem('mb-list','{"solo":1}');localStorage.setItem('misto-lite','1')}catch(e){}"""); g = c.new_page(); er = []; g.on("pageerror", lambda e: er.append(str(e)[:200]))
            u = BASE + "/misto/" + ("" if k == "6" else k + "/"); g.goto(u, wait_until="load"); g.wait_for_selector("#ig a", timeout=40000)
            ck(g.locator("#ig a").count() == 3 and g.locator("#ig a.d").count() == 0, f"{k} клас: без ігор три запрошення, у місті порожньо")
            g.evaluate("([r,d])=>{localStorage.setItem('ryb-save',r);localStorage.setItem('env-dani',d)}", [json.dumps(R), json.dumps(D, ensure_ascii=False)]); g.evaluate(FILM)
            g.goto(u, wait_until="load"); g.wait_for_function("document.querySelectorAll('#ig a.d').length===3", timeout=40000)
            t = g.inner_text("#ig"); ck("3 з 9 видів" in t and "3,5 кг" in t and "Стрибок" in t, f"{k} клас: числа ті самі, що в іграх")
            g.wait_for_function("/нова риба|врожай|прем'єра/.test(document.querySelector('#nw').textContent)", timeout=8000); g.wait_for_timeout(5000)
            g.evaluate("scrollTo(0,0)"); hit = g.evaluate("()=>{CITYV.look('aq');return 1}"); g.wait_for_timeout(4500); r = g.locator("#v canvas").bounding_box(); g.touchscreen.tap(r["x"] + r["width"] / 2, r["y"] + r["height"] * .52); g.wait_for_timeout(700)
            ck("акваріум" in g.inner_text("#nw").lower() and not g.locator("#nw").get_attribute("hidden"), f"{k} клас: дотик до акваріума показує підпис: {g.inner_text('#nw')[:60]}")
            if SH: g.wait_for_timeout(2500); g.screenshot(path=f"{SH}/ihry-{k}.png")
            g.goto(u, wait_until="load"); g.wait_for_function("document.querySelectorAll('#ig a.d').length===3", timeout=40000); g.wait_for_timeout(1500); ck("нова риба" not in g.inner_text("#nw"), f"{k} клас: удруге сповіщення немає")
            if k == "6":
                g.locator("#wa").tap(); g.wait_for_selector(".wk", timeout=20000); g.wait_for_timeout(800); g.evaluate("()=>{const W=CITYV.W;W.put(0,15.6,0,0)}"); g.wait_for_timeout(1500); ck("акваріум" in g.inner_text(".wc").lower(), "прогулянка: біля акваріума є підпис"); SH and g.screenshot(path=f"{SH}/ihry-walk.png")
                ck(g.evaluate("""()=>{const W=CITYV.W,q=.1,K=(x,z)=>Math.round(x/q)+','+Math.round(z/q),S=[[0,15.6]],V={};V[K(0,15.6)]=1;while(S.length){const[x,z]=S.pop();if(Math.abs(x)<1.2&&Math.abs(z-12.9)<.4)return false;for(const[a,b]of[[q,0],[-q,0],[0,q],[0,-q]]){const X=x+a,Z=z+b,k=K(X,Z);if(!V[k]&&Math.hypot(X,Z)<18&&!W.blocked(X,Z)){V[k]=1;S.push([X,Z])}}}return Object.keys(V).length>200}"""), "прогулянка: акваріум обходять, а не проходять крізь нього")
            ck(not er, f"{k} клас: без помилок {er[:2]}"); c.close()
        except Exception as e: ck(False, f"{k} клас: {str(e)[:250]}")
    b.close()
print("❌ " + str(len(bad)) if bad else "✅ ігри видно в місті"); sys.exit(1 if bad else 0)
