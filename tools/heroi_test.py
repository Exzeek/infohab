#!/usr/bin/env python3
"""Урок «Герой за одне заняття» (/heroi/) від початку до оцінки, як в учня. python3 tools/heroi_test.py http://localhost:8765 [tel|tab|pc]
5 клас: Глек → герой від руки в Барвинці тонкою лінією → домальовані руки → роль → мультик, запис → квиток → оцінка → рядок учителю → після перезавантаження.
7 клас: готовий контур і дві сцени; Ательє; рюкзак; сторінка вчителя; 320 px у темній темі. CHROMIUM — свій браузер, OUT — тека знімків."""
import json, math, os, sys
from playwright.sync_api import sync_playwright
BASE = (sys.argv[1] if len(sys.argv) > 1 else "http://localhost:8765").rstrip("/"); Z = sys.argv[2] if len(sys.argv) > 2 else "tel"
OUT = os.environ.get("OUT"); VP = {"tel": (360, 654), "tab": (820, 1180), "pc": (1366, 768)}; bad = []
def ok(c, t): print("✅" if c else "❌", t, flush=True); c or bad.append(t)
SEED = """async()=>{const i=new Image();i.src='/heroi/kontury/zvir.svg';await i.decode();const c=document.createElement('canvas');c.width=900;c.height=1120;c.getContext('2d').drawImage(i,0,0);await SKR.put({kind:'hero',name:'Мурчик',from:'barvynka',img:c.toDataURL(),clean:true})}"""
class T:
    def __init__(s, b, z, **k):
        w, h = VP[z]; s.z = z; s.c = b.new_context(**{**dict(viewport={"width": w, "height": h}, has_touch=z != "pc", is_mobile=z != "pc", service_workers="block"), **k}); s.p = s.c.new_page()
        s.c.route("**/*", lambda r: r.continue_() if r.request.url.startswith((BASE, "data:", "blob:")) else r.abort())
        s.p.on("pageerror", lambda e: ok(False, "помилка на сторінці: " + str(e)[:200])); s.p.on("dialog", lambda d: d.accept())
    def tap(s, q, f=None):
        l = (f or s.p).locator(q).locator("visible=true").first; l.wait_for(timeout=15000); (l.click if s.z == "pc" else l.tap)()
    def ev(s, *a): return s.p.evaluate(*a)
    def w(s, ms): s.p.wait_for_timeout(ms)
    def shot(s, n):
        if OUT: os.makedirs(OUT, exist_ok=True); s.p.screenshot(path=f"{OUT}/{s.z}-{n}.png")
    def fr(s, u):
        for _ in range(60):
            f = [x for x in s.p.frames if u in x.url]
            if f: return f[0]
            s.w(250)
        raise SystemExit("❌ не відкрилось вікно " + u)
    def go(s, k): s.p.goto(f"{BASE}/heroi/?k={k}"); s.p.wait_for_function("window.__H&&window.SKR&&document.querySelector('#step h2')", timeout=30000); s.w(500)
    def tip(s):
        if s.p.locator("#ov .tip .btn").count(): s.tap("#ov .tip .btn"); s.w(200)
    def parts(s): return s.ev("Object.values(__H.S.h?__H.S.h.p:{}).filter(Boolean).length")
    def to2(s): s.ev("()=>{const S=__H.S;S.g.ok=1;S.g.pr='b';__H.open(2)}"); s.w(300)
def barv(t):
    """аркуш Барвинки у вікні уроку: повертає функцію малювання лінії в координатах 100×125"""
    f = t.fr("/barvynka/"); f.wait_for_function("window.Barvynka&&Barvynka.sendArt", timeout=30000); t.w(1500); t.tip(); o = t.p.locator("#ov iframe").bounding_box()
    r = f.evaluate("()=>{const r=[...document.querySelectorAll('canvas')].map(c=>c.getBoundingClientRect()).filter(r=>r.width>100).sort((a,b)=>b.width*b.height-a.width*a.height)[0];return[r.x,r.y,r.width,r.height]}"); s = min(r[2] / 100, r[3] / 125); X, Y = r[0] + o["x"] + r[2] / 2, r[1] + o["y"] + r[3] / 2 - 62 * s; m = t.p.mouse
    def line(P):
        m.move(X + P[0][0] * s, Y + P[0][1] * s); m.down(); [m.move(X + a * s, Y + q * s) for a, q in P[1:]]; m.up(); t.w(120)
    return line
el = lambda x, y, a, q: [(x + a * math.sin(i / 8 * math.pi), y - q * math.cos(i / 8 * math.pi)) for i in range(18)]
def gotovo(t): t.tap("#oF"); t.p.wait_for_selector("#got .card", timeout=20000); t.p.wait_for_function("!document.querySelector('#ov:not(.off)')", timeout=15000); t.w(900)
def film(t, k):
    """програму складаємо через стан студії (її кнопки перевіряє osnovni_test), знімаємо справжньою кнопкою"""
    t.tap("#ms"); f = t.fr("multstudiia"); f.wait_for_function("window.__MS&&__MS.D&&__MS.D.actors.length&&__MS.rig(0)", timeout=30000); t.w(700); t.tip()
    f.evaluate("""k=>{const D=__MS.D,h=D.actors[0];D.bg='meadow';if(k>5)__MS.addActor('robot');h.script=[{a:'walk',n:1},{a:'wave'},{a:'say',t:'Я знайшла скарб!'}];if(k>5)D.actors[1].script=[{a:'say',t:'Де саме?'}];if(k>6){__MS.scAdd();const E=__MS.D;E.bg='space';E.actors[0].script=[{a:'wave'},{a:'jump'},{a:'say',t:'Готово!'}]}}""", k)
    f.evaluate("()=>__MS.play({all:1})"); t.p.wait_for_function("n=>Object.keys(__H.S.f.done).length>=n-1", arg=t.ev("k=>k===5?5:6", k), timeout=30000); t.shot(f"{k}-studiia"); t.tap("#bRec", f); f.fill("#rT", "Скарб"); t.tap("#rGo", f); t.p.wait_for_selector("#oF.bl", timeout=60000); t.w(300); t.tap("#oF"); t.tap("#nx"); t.p.wait_for_selector("#kn video", timeout=8000)
def kvytok(t, k):
    t.p.fill("#q1", "щось"); t.p.fill("#q2", "Намалювати героя"); t.p.fill("#q3", "Додам друга"); t.tap("#fin"); ok("Глека" in t.p.inner_text("#e1"), "підказка на неточне слово у квитку"); t.p.fill("#q1", "Просвіт"); t.tap("#fin"); t.p.wait_for_selector(".rs .gr"); t.w(900)
    r = t.p.locator(".rs .gr").bounding_box(); ok(r["y"] > 0 and r["y"] + r["height"] < VP[t.z][1], "оцінку видно одразу"); g = int(t.p.inner_text(".rs .gr")); ok(g >= 11, f"повний шлях дає 11–12 балів: {g}"); t.shot(f"{k}-ocinka")
    q = t.ev("__H.row('Тест Т','5-Б')").split("|"); ok(len(q) == 16 and q[1] == str(k) and q[7] == str(g) and q[14] == "завершено", "рядок для вчителя з 16 полів"); t.w(2200); ok("multstudiia" in (t.ev("localStorage.trofei") or ""), "трофей «Золота хлопавка» видано")
    t.p.reload(); t.p.wait_for_selector(".rs .gr"); t.p.wait_for_selector("#kn video", timeout=8000); ok(int(t.p.inner_text(".rs .gr")) == g, "після перезавантаження оцінка й мультик на місці")
def pyat(b):
    t = T(b, Z); t.go(5); t.tap("#pr button[data-v=a]"); t.p.wait_for_selector("#fix:not([hidden])"); t.w(500)
    def drag(x, y, X, Y):
        l = t.p.locator("#sh"); l.evaluate("e=>e.scrollIntoView({block:'end'})"); t.w(250); r = l.bounding_box(); q = r["width"] / 512; m = t.p.mouse; m.move(r["x"] + x * q, r["y"] + y * q); m.down(); m.move(r["x"] + X * q, r["y"] + Y * q, steps=4); m.up()
    drag(180, 385, 60, 300); t.tap("#run"); t.p.wait_for_selector("#fb .bad"); ok("Права рука" in t.p.inner_text("#fb"), "Глек: сказано, що ще не ворушиться"); drag(332, 385, 450, 300); drag(200, 470, 130, 470); t.tap("#run"); t.tap("#nx"); t.shot("5-heroi")
    t.tap("[data-w=chystyi]"); L = barv(t); [L(q) for q in (el(0, 24, 14, 14), el(0, 58, 11, 18), [(-5, 76), (-10, 108)], [(5, 76), (10, 108)], [(-5, 22), (-5, 24)], [(5, 22), (5, 24)])]; gotovo(t); i = t.ev("__H.S.h.id"); p = t.ev("__H.S.h.p"); ok(p["head"] and p["legs"] and not p["armL"], f"герой тонкою лінією: голова й ноги знайдені, рук ще немає {p}")
    t.p.reload(); t.p.wait_for_selector("#fixH"); t.w(600); t.tap("#fixH"); L = barv(t); L([(-10, 50), (-30, 40)]); L([(10, 50), (30, 40)]); gotovo(t); ok(t.parts() == 4 and t.ev("__H.S.h.id") == i, f"домальовані руки ожили, попередні лінії не зникли, герой той самий: {t.parts()} з 4"); t.shot("5-ozhyv")
    t.tap("#useH"); t.p.fill("[name=name]", "Паличка"); t.p.fill("[name=trait]", "швидка"); t.p.fill("[name=say]", "Привіт"); t.tap("#fm .btn"); ok("Привіт" in t.p.inner_text("[data-e=say]"), "«Привіт» замість своєї фрази не проходить"); t.p.fill("[name=say]", "Я знайшла скарб!"); t.tap("#fm .btn"); film(t, 5); kvytok(t, 5); t.c.close()
def sim(b):
    t = T(b, Z); t.go(7); t.to2(); t.tap("[data-w=kont]"); t.tap("#konts [data-w=druh]"); barv(t); gotovo(t); ok(t.parts() == 4, "готовий контур ворушиться весь"); t.tap("#useH")
    for n, v in (("name", "Зоря"), ("bad", "зникло світло"), ("say", "Де всі лампи?"), ("fin", "запустить вітряк")): t.p.fill(f"[name={n}]", v)
    t.tap("#fm .btn"); film(t, 7); kvytok(t, 7); t.c.close()
def inshe(b):
    t = T(b, Z); t.go(6); t.to2(); t.ev(SEED); t.tap("[data-w=bag]"); t.tap(".skr-dlg [data-id]"); t.tap(".skr-dlg [data-take]"); t.p.wait_for_selector("#useH", timeout=15000); ok(t.parts() == 4 and t.ev("__H.S.h.name") == "Мурчик", "герой із рюкзака")
    t.tap("[data-w=atelie]"); f = t.fr("/atelie/"); f.wait_for_selector("[data-a=free]"); t.w(500); t.tip()
    for q in ("free", "menu", "bag", "bh"): t.tap(f"[data-a={q}]", f); t.w(350)
    f.locator(".skr-dlg input").first.fill("Зоря"); t.tap("#skrOk", f); t.p.wait_for_selector("#oF.bl", timeout=20000); t.tap("#oF"); t.p.wait_for_function("__H.S.h&&__H.S.h.src==='atelie'", timeout=40000); t.w(800); ok(t.parts() == 4 and t.ev("__H.S.h.name") == "Зоря", "герой з Ательє"); t.shot("6-atelie"); t.c.close()
    t = T(b, "tel", viewport={"width": 320, "height": 640}, color_scheme="dark")
    for k in (5, 6, 7):
        t.go(k); t.ev("()=>{const S=__H.S;S.g.ok=1;S.g.pr='b';S.h={id:0,name:'Іскринка',th:'/heroi/kontury/druh.svg',pic:'/heroi/kontury/druh.svg',p:{head:1,legs:1},src:'barvynka'};S.sc={ok:1,name:'Іскринка'};S.max=5}")
        for i in range(1, 6):
            t.ev("i=>__H.open(i)", i); t.w(250); w = t.ev("Math.max(document.documentElement.scrollWidth,...[...document.querySelectorAll('main button,main input')].filter(e=>e.offsetParent).map(e=>Math.ceil(e.getBoundingClientRect().right)))"); w <= 320 or ok(False, f"{k} клас, крок {i}: ширше за 320 px ({w})")
    t.p.goto(BASE + "/heroi/vchytel/"); t.w(500); ok(t.ev("document.documentElement.scrollWidth") <= 320, "320 px: усе вміщається"); C = json.load(open(os.path.join(os.path.dirname(__file__), "../site/codes.json"), encoding="utf-8"))
    ok(all(C.get(t.p.inner_text(f"[data-kod='{k}']")) == f"/heroi/?k={k}" for k in (5, 6, 7)), "коди уроку на сторінці вчителя правильні"); t.c.close()
with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path=os.environ.get("CHROMIUM") or None, args=["--no-sandbox", "--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--autoplay-policy=no-user-gesture-required"] + (["--headless=shell"] if os.environ.get("CHROMIUM") else []))
    for n, f in (("5 клас", pyat), ("7 клас", sim), ("інше", inshe)):
        if len(sys.argv) > 3 and sys.argv[3] != n[0]: continue
        print("—", n, flush=True); f(b)
    b.close()
print("❌ " + "; ".join(bad) if bad else "✅ урок «Герой за одне заняття» проходиться"); sys.exit(bool(bad))
