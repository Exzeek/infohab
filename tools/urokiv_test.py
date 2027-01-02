#!/usr/bin/env python3
"""Робота 8 аудиту: лічильник вдалих уроків (site/urokiv.js, /kroky/), «Як учителі використовують», дозвіл у відгуку, практичні 5–9 класів.
Firebase підмінено (tools/baza_mock.py). python3 tools/urokiv_test.py [http://localhost:8765]; SHOTS=тека — знімки."""
import json, os, re, subprocess, sys, tempfile, time
from playwright.sync_api import sync_playwright
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from baza_mock import *
B = (sys.argv[1] if len(sys.argv) > 1 else "http://localhost:8765").rstrip("/"); R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); SHOTS = os.environ.get("SHOTS"); bad = []
def ok(c, t, x=""): print("✅" if c else "❌", t, "" if c else x, flush=True); c or bad.append(t)
INIT = """(()=>{const R=u=>String(u).replace(/^https:\\/\\/[^/]*firebasedatabase\\.app\\//,'%s').replace(/^https:\\/\\/(identitytoolkit|securetoken)\\.googleapis\\.com\\//,'%s'),f=window.fetch;window.fetch=(u,o)=>f(typeof u==='string'?R(u):u,o);
const E=window.EventSource;window.EventSource=function(u){return new E(R(u))};try{localStorage.setItem('ih-tour-pult','1')}catch(e){}})()""" % (FB, FB)
RULE = json.load(open(R + "/tools/firebase-rules/database.rules.json", encoding="utf-8"))["rules"]["kr"]["$month"]["$page"]["$step"]["$mark"][".write"]
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=os.environ.get("CHROME_PATH") or None, args=["--no-sandbox"]); E = []
    def page(w=1366, h=768, init=INIT, **k):
        c = b.new_context(viewport={"width": w, "height": h}, service_workers="block", locale="uk-UA", **k); init and c.add_init_script(init); g = c.new_page(); g.set_default_timeout(20000)
        g.on("pageerror", lambda e: E.append(g.url[-40:] + " " + str(e)[:160])); g.on("dialog", lambda d: d.accept()); return g
    shot = lambda g, n: SHOTS and g.screenshot(path=f"{SHOTS}/{n}.png")
    LOG = "()=>{const o={};for(const m of Object.values(JSON.parse(localStorage['kr-log']||'{}')))for(const w of Object.values(m['~pult~urok']||{}))for(const k in w)o[k]=(o[k]||0)+w[k];return o}"
    # 1. справжній Пульт: урок почали, троє приєдналися, результати прийшли
    g = page(); g.goto(B + "/pult/"); g.fill("#lbl", "5-А"); g.click("#new"); g.wait_for_selector("#live", state="visible"); g.wait_for_function("/^\\d{5}$/.test(document.querySelector('#cd').textContent.trim())"); code = g.inner_text("#cd").strip()
    setv(f"s/{code}/meta/tasks", [{"title": "Урок", "url": "/a/TxvzcRe3CvzHG8BNdVc2M2/"}])
    def pup(i, gr, d=4):
        setv(f"s/{code}/st/p{i}", {"n": f"Учень {i}", "ti": 0, "ts": int(time.time() * 1000), "r": {"0": dict({"v": 1, "d": d, "t": 10}, **({"g": gr} if gr else {}))}}); tell(f"s/{code}/st/p{i}", "put", get(f"s/{code}/st/p{i}"))
    def have(x):
        for _ in range(40):
            if g.evaluate(LOG) == x: return True
            g.evaluate("draw()"); g.wait_for_timeout(150)
        return False
    ok(have({"v": 1}), "урок почато: +1", g.evaluate(LOG))
    pup(1, 9); pup(2, None); ok(not have({"v": 1, "m3": 1}) and g.evaluate(LOG) == {"v": 1}, "двоє учнів ще не рахуються")
    pup(3, None); pup(4, None); ok(have({"v": 1, "m3": 1}), "троє й більше приєдналися, але результатів мало: не вдалий", g.evaluate(LOG))
    pup(2, 7); ok(have({"v": 1, "m3": 1, "d": 1}), "результати від половини: урок вдалий", g.evaluate(LOG))
    g.reload(); g.wait_for_selector("#tb tr:nth-child(4)"); g.evaluate("draw();draw()"); g.wait_for_timeout(400); ok(g.evaluate(LOG) == {"v": 1, "m3": 1, "d": 1}, "перезавантаження не рахує двічі", g.evaluate(LOG))
    ok(g.evaluate("[['2026-12-31','2026-w53'],['2027-01-03','2026-w53'],['2027-01-04','2027-w01'],['2028-01-01','2027-w52']].every(x=>UROKIV.week(new Date(x[0]+'T12:00'))===x[1])"), "тижні рахуються з понеділка, і через Новий рік")
    ok(g.evaluate("(()=>{const a=localStorage['kr-log'];UROKIV('77777',[{r:{0:{g:9}}},{r:{0:{g:9}}},{r:{0:{g:9}}}],true);return a===localStorage['kr-log']})()"), "домашнє не рахується")
    g.goto(B + "/kroky/"); g.wait_for_selector("#uroky"); ok(g.locator("#uroky .kp b").all_inner_texts() == ["1", "1", "1"] and "1 вдалий з 1" in g.inner_text("#uroky"), "зведення показує цей тиждень", g.inner_text("#uroky")); ok("pult" not in g.inner_text("#out").replace("Пульт", ""), "службова сторінка не потрапила в перелік уроків"); shot(g, "kroky"); g.context.close()
    g = page(360, 740); g.goto(B + "/kroky/#pryklad"); g.wait_for_selector("#uroky"); ok(g.evaluate("document.documentElement.scrollWidth<=innerWidth"), "зведення вміщається на телефоні"); shot(g, "kroky-tel"); g.context.close()
    # 2. демоурок мовчить
    g = page(); g.goto(B + "/pult/?demo=1"); g.wait_for_selector("#tb tr:nth-child(5)"); g.evaluate("draw()"); g.wait_for_timeout(500); ok(g.evaluate("!localStorage['kr-log']&&!localStorage['ur-n']"), "демоурок не рахується"); g.context.close()
    # 3. під справжньою адресою йде лише «+1» дозволеного вигляду, а без правил у базі Пульт мовчить
    for status in (200, 401):
        sent = []; g = page(init="Object.defineProperty(navigator,'webdriver',{get:()=>false})")
        def serve(r):
            u = r.request.url
            if "firebasedatabase" in u: sent.append((r.request.method, u, r.request.post_data)); return r.fulfill(status=status, body="null", headers={"access-control-allow-origin": "*"})
            return r.fulfill(status=200, body="<script src='/site/urokiv.js'></script>" if u.endswith("/pult/") else open(R + "/site/urokiv.js", encoding="utf-8").read(), content_type="text/html; charset=utf-8" if u.endswith("/pult/") else "text/javascript; charset=utf-8")
        g.route("**/*", serve); g.goto("https://urokinfo.com.ua/pult/"); g.evaluate("for(let i=0;i<3;i++)UROKIV('12345',[1,2,3].map(x=>({n:'Оля К.',r:{0:{g:9}}})),false)"); g.wait_for_timeout(500); g.evaluate("UROKIV('12345',[1,2,3].map(x=>({n:'Оля К.',r:{0:{g:9}}})),false)"); g.wait_for_timeout(300)
        good = all(m == "PATCH" and re.fullmatch(r"https://[^/]+/kr/20\d\d-[01]\d/~pult~urok\.json\?print=silent", u) and re.fullmatch(r'\{"20\d\d-w\d\d/(v|m3|d)":\{"\.sv":\{"increment":1\}\}\}', d) for m, u, d in sent)
        ok(good and len(sent) == 3 and "Оля" not in str(sent) and "12345" not in str(sent), f"відповідь бази {status}: три «+1» без коду й імен", sent); g.context.close()
    ok(re.search(r"m\[0-9\]\{1,2\}", RULE) and "v|d|x" in RULE, "правила бази вже дозволяють ці позначки")
    # 4. відгук учителя: дозвіл на публікацію
    g = page(360, 740); post = []
    def web(r): post.append(r.request.post_data_json); r.fulfill(json={"success": True})
    g.route("https://api.web3forms.com/**", web); g.goto(B + "/pro-proekt/"); ok(all(x in g.inner_text("main") for x in ("Як ми перевіряємо матеріали", "Чи точний факт", "Розповісти про урок")), "сторінка про проєкт пояснює перевірку")
    g.locator("#perevirka").scroll_into_view_if_needed(); shot(g, "pro-proekt"); g.click("#rozkazhit button"); g.wait_for_selector(".ufb [name=pub]", state="attached"); g.fill(".ufb [name=m]", "Бракує таймера"); g.locator(".ufb label", has=g.locator("[name=pub]")).click(); shot(g, "vidhuk"); g.click(".ufb .go"); g.wait_for_timeout(300)
    ok(not post and "школу" in g.inner_text(".ufb .msg"), "дозвіл без імені й школи не йде"); g.fill(".ufb [name=n]", "Тестовий відгук"); g.click(".ufb .go"); g.wait_for_timeout(500); ok(post and post[0]["Дозвіл на публікацію"] == "так", "дозвіл приходить разом із відгуком", post)
    D = json.load(open(R + "/tools/data/dosvid.json", encoding="utf-8")); g.goto(B + "/"); ok(g.locator("#dosvid").count() == (1 if D else 0), "без справжніх історій блоку на головній немає"); g.context.close()
    # вигляд блоку з вигаданою історією: лише в тесті, на сайт не потрапляє
    sys.path.insert(0, R + "/tools"); src = open(R + "/tools/dovira.py", encoding="utf-8").read().split("\nput(")[0].replace("D = json.loads((R / \"tools/data/dosvid.json\").read_text(encoding=\"utf-8\"))", "D = X")
    ns = {"X": [{"n": "Приклад", "s": "школа для тесту", "k": "6", "t": "Тут буде відгук учителя.", "u": "/a/TxvzcRe3CvzHG8BNdVc2M2/", "data": "2027-01-02", "dozvil": "тест"}] * 2, "__file__": R + "/tools/dovira.py"}; exec(src, ns); blk = ns["block"](3)
    for w, sc in ((360, "light"), (1366, "dark")):
        g = page(w, 740, color_scheme=sc); g.goto(B + "/"); g.wait_for_selector("#avtor", state="attached"); g.evaluate("h=>{document.querySelector('#avtor').insertAdjacentHTML('beforebegin',h);document.querySelector('#dosvid').scrollIntoView({block:'center'})}", blk); g.wait_for_timeout(300)
        ok(g.evaluate("document.documentElement.scrollWidth<=innerWidth&&document.querySelector('#dosvid blockquote').offsetHeight>20"), f"блок історій вміщається, {w}"); shot(g, f"dosvid-{w}"); g.context.close()
    # 5. практичні роботи 5–9 класів: кожне посилання живе
    g = page(360, 740, init=None); U = set()
    for k in range(5, 10):
        g.goto(f"{B}/{k}-klas/praktychni/"); L = g.eval_on_selector_all("main a", "a=>a.map(x=>x.getAttribute('href'))"); U |= {u.split("?")[0].split("#")[0] for u in L}
        ok(g.locator(".pr>li").count() >= 20 and g.evaluate("document.documentElement.scrollWidth<=innerWidth") and g.locator("h1").count() == 1, f"{k} клас: практичні за темами, {len(L)} посилань"); k == 6 and shot(g, "praktychni-6")
        g.goto(f"{B}/{k}-klas/"); ok(g.locator(f'a[href="/{k}-klas/praktychni/"]').count() >= 1, f"{k} клас: зі сторінки класу є посилання")
    dead = [u for u in sorted(U) if u.startswith("/") and not os.path.exists(R + u + ("index.html" if u.endswith("/") else ""))]; ok(not dead, f"усі {len(U)} адрес існують", dead)
    ok(not E, "без помилок", E); b.close()
print("ГОТОВО" if not bad else f"Не пройшло: {len(bad)}"); sys.exit(1 if bad else 0)
