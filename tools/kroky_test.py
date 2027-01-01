#!/usr/bin/env python3
"""Лічильник кроків (site/kroky.js): уроки, острови, середовища й ігри проходить учень із пальцем (ходи з osnovni_test.py),
а тест звіряє, що пораховано: дійшов, пройшов, пропустив, пішов, повернувся. Окремо: пристрій учителя мовчить, перезавантаження
не рахує двічі, на справжню базу йдуть лише «+1» дозволеного вигляду, без правил у базі сайт працює мовчки.
Запуск: python3 tools/kroky_test.py [http://localhost:8765] [слово з назви]   CHROME_PATH=/шлях, SHARD=1/4"""
import json, os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import osnovni_test as O
import ryukzak_test as R
WALK = {n: f for n, f, k in R.SCEN}; R.SCEN.clear(); BASE = R.BASE; go, scenario = O.go, O.scenario
HIDE = "h=>{Object.defineProperty(document,'hidden',{configurable:true,get:()=>h});document.dispatchEvent(new Event('visibilitychange'))}"
LOG = "()=>{const L=JSON.parse(localStorage.getItem('kr-log')||'{}');return Object.assign({},...Object.values(L))}"
def log(pg): pg.evaluate("window.__kr&&__kr.flush()"); return pg.evaluate(LOG)
def ready(pg): pg.wait_for_function("window.__kr&&__kr.state", timeout=20000)
def walk(name, key, need, end=None):
    """готовий прохід з osnovni_test, наприкінці звірка чисел"""
    full = next(n for n in WALK if n.startswith(name))
    @scenario("Рахує: " + full)
    def _(t):
        got = {}
        def cap(tt):
            pg = tt.ctx.pages[-1]; pg.wait_for_timeout(1200); end and end(pg); pg.evaluate("window.__kr&&__kr.sync()"); got.update(log(pg))
        old, O.done = O.done, cap
        try: WALK[full](t)
        finally: O.done = old
        r = got.get(key) or {}; print("   ", json.dumps(r, ensure_ascii=False)[:420])
        for step, marks in need.items():
            for m in marks.split(): t.check((r.get(step) or {}).get(m) == 1, f"{key} крок {step}: немає «{m}», є {json.dumps(r.get(step))}; усі сторінки {list(got)}")
        for s, m in r.items():
            for k, v in m.items(): t.check(re.fullmatch(r"v|d|x|r|s|h|e|t[1-6]|m\d+|b[a-z]{4}", k) and re.fullmatch(r"[A-Za-z0-9_-]{1,40}", s), f"дивна позначка {s}/{k}")
        O.done(t)

@scenario("Урок: помилки, підказка, пішов посеред вправи, повернувся, дійшов до оцінки")
def _(t):
    pg, p = go(t, "/801/", 800); ready(pg); L = pg.evaluate("()=>({w:__LS.L.warm||[],e:__LS.L.ex,u:location.pathname})"); key = L["u"].replace("/", "~")
    p.tap(None, "Почати урок", wait=600)
    for ex in L["w"]: O.solve(p, "#warmList", ex); p.tap("#p-warm .lf-next", wait=300)
    p.tap('nav.tabs [data-t="ex"]'); O.solve(p, "#exList", L["e"][0]); p.tap("#p-ex .lf-next", wait=900)
    n = 0
    while n < 3: p.tap("#exList>.card:not(.lf-off) .actions .btn", "Перевірити", wait=900); n += 1
    r = log(pg)[key]
    t.check(r["0"].get("v") == 1 and r["w"].get("v") == 1 and r["w"].get("d") == 1, f"розминка: {r.get('w')}"); t.check(r["v1"].get("d") == 1 and "x" not in r["v1"], f"вправа 1: {r['v1']}")
    t.check(r["v2"].get("v") == 1 and r["v2"].get("e") == 1 and "d" not in r["v2"], f"вправа 2: {r['v2']}")
    pg.evaluate(HIDE, True); r = log(pg)[key]; t.check(r["v2"].get("x") == 1, f"телефон сховали — не записано, де пішов: {r['v2']}")
    pg.evaluate(HIDE, False); r = log(pg)[key]; t.check(r["v2"].get("r") == 1, f"повернувся — не враховано: {r['v2']}")
    pg.evaluate(HIDE, True); pg.evaluate(HIDE, False); r = log(pg)[key]; t.check(r["v2"]["x"] == 2 and r["v2"]["r"] == 2, "пішов і повернувся вдруге: числа розійшлись")
    pg.evaluate("delete document.hidden"); pg.reload(wait_until="load"); ready(pg); pg.wait_for_timeout(900); pg.evaluate("document.querySelectorAll('dialog[open]').forEach(d=>d.close())"); p.tap(None, "Почати урок", wait=600); pg.wait_for_timeout(900)
    r = log(pg)[key]; t.check(r["0"]["v"] == 1, f"перезавантаження порахувало другий захід: {r['0']}"); t.check(r["v2"]["x"] == r["v2"]["r"], f"після перезавантаження учень лишився «тим, хто пішов»: {r['v2']}")
    O.done(t)
@scenario("ПК: інша вкладка на хвилинку не рахується, закрита сторінка рахується", w=1366, h=768, touch=False)
def _(t):
    pg, p = go(t, "/801/", 800, touch=False); ready(pg); k = pg.evaluate("location.pathname").replace("/", "~"); p.tap(None, "Почати урок", wait=900)
    pg.evaluate(HIDE, True); pg.wait_for_timeout(300); pg.evaluate(HIDE, False); r = log(pg)[k]; t.check("x" not in r["w"], f"коротке перемикання вкладки пішло в «кинули»: {r}")
    pg.goto(BASE + "/dani/", wait_until="load"); r = pg.evaluate(LOG)[k]; t.check(r["w"].get("x") == 1, f"закрита сторінка не записала крок: {r}")
@scenario("Урок відкрили й нічого не натиснули: захід є, пішли з розминки")
def _(t):
    pg, p = go(t, "/801/", 6500); ready(pg); k = pg.evaluate("location.pathname").replace("/", "~"); pg.goto(BASE + "/dani/", wait_until="load"); r = pg.evaluate(LOG).get(k) or {}
    t.check(r.get("0", {}).get("v") == 1 and r.get("w", {}).get("x") == 1, f"{r}")
@scenario("Острів 3 класу: пройдені зупинки й місце, де пішли")
def _(t):
    pg, p = go(t, "/304/", 1500); ready(pg); k = pg.evaluate("location.pathname").replace(".html", "").replace("/", "~"); pg.touchscreen.tap(180, 400); pg.wait_for_timeout(900)
    pg.evaluate("()=>{const K='g2:'+G.id,s=JSON.parse(localStorage.getItem(K)||'{\"done\":[],\"got\":0}');s.done=[0];localStorage.setItem(K,JSON.stringify(s))}"); pg.touchscreen.tap(180, 400); pg.wait_for_timeout(1000); pg.evaluate(HIDE, True); r = log(pg).get(k) or {}
    t.check(r.get("z1", {}).get("d") == 1 and r.get("z2", {}).get("x") == 1, f"{k}: {r}")
@scenario("Рибалка: спіймана рибка — пройдений крок")
def _(t):
    pg, p = go(t, "/rybalka/?k=3", 2500); ready(pg); pg.touchscreen.tap(100, 300); pg.wait_for_timeout(900); pg.evaluate("GL.cnt('fish')"); pg.touchscreen.tap(100, 300); pg.wait_for_timeout(900); r = log(pg).get("~rybalka~k3") or {}
    t.check(r.get("r1", {}).get("d") == 1 and r.get("r2", {}).get("v") == 1, f"{r}")
@scenario("Учитель: його пристрій не рахується")
def _(t):
    t.ctx.add_init_script("try{localStorage.setItem('vh',JSON.stringify({tc:Date.now()}))}catch(e){}")
    pg, p = go(t, "/801/", 3500); t.check(not pg.evaluate("!!window.__kr"), "лічильник працює на пристрої вчителя")

RULE = json.load(open(os.path.join(O.ROOT, "tools/firebase-rules/database.rules.json"), encoding="utf-8"))["rules"]["kr"]
def live(t, status):
    """той самий код під справжньою адресою: сторінки з диска, база підмінена"""
    sent = []
    def serve(r):
        u = r.request.url
        if "firebasedatabase" in u:
            if "/kr/" in u: sent.append((r.request.method, u, r.request.post_data))
            return r.fulfill(status=status if "/kr/" in u else 401, body="", headers={"access-control-allow-origin": "*"})
        m = re.match(r"https://urokinfo\.com\.ua(/[^?#]*)", u)
        if not m: return r.abort()
        r.continue_(url=BASE + m[1]) if False else r.fulfill(response=t.ctx.request.get(BASE + m[1]))
    t.ctx.route("**/*", serve); t.ctx.add_init_script("Object.defineProperty(navigator,'webdriver',{get:()=>false});Object.defineProperty(navigator,'userAgent',{get:()=>'Mozilla/5.0 Chrome/140'});navigator.serviceWorker&&(navigator.serviceWorker.register=()=>new Promise(()=>{}))")
    pg = t.ctx.new_page(); pg.on("pageerror", lambda e: t.errs.append(str(e)[:160])); u = json.load(open(O.ROOT + "/site/codes.json"))["801"]
    pg.goto("https://urokinfo.com.ua" + u, wait_until="load"); ready(pg); pg.touchscreen.tap(180, 500); pg.wait_for_timeout(900); pg.evaluate(HIDE, True); pg.wait_for_timeout(500); return pg, sent
@scenario("Справжня адреса: у базу йде лише «+1», вигляд дозволяють правила")
def _(t):
    pg, sent = live(t, 204); t.check(len(sent) == 1, f"запитів {len(sent)}: {sent}"); m, u, b = sent[0]; print("   ", u.split(".app")[1], b)
    rx = lambda n, s: re.search("\\$" + n + r"\.matches\(/(.+?)/\)", s)[1]; w = RULE["$month"]["$page"]["$step"]["$mark"][".write"]
    mo, page = re.search(r"/kr/([^/]+)/([^/]+)\.json\?print=silent$", u).groups(); t.check(m == "PATCH" and re.match(rx("month", w), mo) and re.match(rx("page", w), page), f"адреса не за правилами: {u}")
    for k, v in json.loads(b).items():
        s, q = k.split("/"); t.check(re.match(rx("step", w), s) and re.match(rx("mark", w), q) and v == {".sv": {"increment": 1}}, f"правила відхилять {k}: {v}")
    O.done(t)
@scenario("Правил у базі ще немає: одна спроба, далі тиша й жодних помилок")
def _(t):
    pg, sent = live(t, 401); pg.evaluate(HIDE, False); pg.touchscreen.tap(180, 500); pg.wait_for_timeout(500); pg.evaluate(HIDE, True); pg.wait_for_timeout(400); t.check(len(sent) == 1, f"після відмови надіслано ще: {len(sent)}"); O.done(t)

def zved(w, h, touch):
    @scenario(f"Зведення /kroky/ на екрані {w}×{h}: видно, де кидають, кроки уроку з питаннями, нічого за краєм", w=w, h=h, touch=touch)
    def _(t):
        pg, p = go(t, "/kroky/#pryklad", 1200, touch=touch); p.till("()=>document.querySelectorAll('.tp li').length>=8", "немає списку «Де кидають найчастіше»")
        t.check("Вправа 4" in pg.inner_text(".tp li:first-child"), "першим не найгірший крок"); p.tap(".tp li:first-child a", wait=1500)
        t.check(pg.locator("details.pg[open] .st").count() == 17, "кроків уроку не 17"); t.check("RFID" in pg.inner_text("details.pg[open] .st.w"), "біля кроку немає питання вправи")
        t.check(pg.evaluate("document.documentElement.scrollWidth<=innerWidth+1"), "сторінка ширша за екран")
        t.check(pg.evaluate("Math.min(...[...document.querySelectorAll('#out *')].filter(e=>e.offsetParent&&[...e.childNodes].some(n=>n.nodeType==3&&n.data.trim())).map(e=>parseFloat(getComputedStyle(e).fontSize)))") >= 15, "є текст, дрібніший за 15 px")
        p.tap('[data-g="g"]', wait=300); x = pg.inner_text("#out"); t.check("Космодиспетчер" in x and "ТаблиціЛаб" not in x, "відбір «Ігри» не працює"); t.shot(pg, f"kroky-{w}"); O.done(t)
for a in ((360, 654, True), (820, 1180, True), (1366, 768, False)): zved(*a)
@scenario("Зведення копії: пройдений крок одразу видно")
def _(t):
    pg, p = go(t, "/801/", 2500); ready(pg); pg.touchscreen.tap(180, 500); pg.wait_for_timeout(900); pg.goto(BASE + "/kroky/", wait_until="load"); p.till("()=>/Розминка/.test(document.querySelector('.tp')?.innerText||'')", "заходу немає у зведенні"); O.done(t)

walk("Урок 611 до кінця", json.load(open(O.ROOT + "/site/codes.json"))["611"].replace("/", "~"), {"0": "v d bzdat bvchy", "w": "v d", "v1": "v d", "v10": "v d", "f": "v d"})
walk("Середовище tablytsi:", "~seredovyshcha~tablytsi~zhurnal", {"0": "v d bzdat", "s1": "v", "f": "d"})
walk("Рибалка: піймати рибу", "~rybalka~k3", {"0": "v", "free": "v"})
walk("Цифрова ферма: місія", "~ferma~k6", {"0": "v", "r1": "v"})
walk("Кібер-фортеця: місія", "~fortetsia~k6", {"0": "v", "r1": "v"})
walk("Космодиспетчер: скласти", "~kosmos~k3", {"0": "v", "r1": "v"})
walk("Інфо-двобій: бій", "~infodvobii~", {"0": "v", "vybir": "v d", "bii": "v"})
walk("Фрірайдер: вільна", "~fririder~", {"0": "v", "menu": "v", "t1": "v"})
walk("ГраМайстерня: зіграти", "~hramaisternia~", {"0": "v"})
@scenario("Ательє героя: видно, у якій місії учень")
def _(t):
    pg, p = go(t, "/atelie/", 2500); ready(pg); p.tap(None, "Місії", wait=900); p.tap('[data-m="m1"]', wait=1500); pg.wait_for_timeout(900); r = log(pg).get("~atelie~") or {}; print("   ", r); t.check("m1" in r, f"місію не впізнано: {r}, назва «{pg.evaluate('document.getElementById(`et`).textContent')}»"); O.done(t)
if __name__ == "__main__": sys.exit(R.main())
