#!/usr/bin/env python3
"""🧭 Шлях учня як учень: python3 tools/shliakh_test.py [адреса] [екран: nout|plan|tel] [тека знімків]
Перший вхід → клас → урок → «Далі» → практика → «Далі» → гра → «Далі» → головна наступного дня → місто; 3, 6 і 8 класи; двоє за одним ПК; код учителя."""
import json, os, sys
from playwright.sync_api import sync_playwright
BASE = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:8765"
SC = sys.argv[2] if len(sys.argv) > 2 else "tel"
OUT = sys.argv[3] if len(sys.argv) > 3 else ""
W, HH, TOUCH = {"nout": (1366, 768, False), "plan": (820, 1180, True), "tel": (390, 844, True)}[SC]
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); bad = []
D = {k: json.load(open(f"{ROOT}/site/shliakh/{k}.json", encoding="utf-8")) for k in range(2, 10)}
def ok(c, t):
    print("  ✅" if c else "  ❌", t)
    if not c: bad.append(t)
SLOW = "{const r=window.requestAnimationFrame;window.requestAnimationFrame=c=>setTimeout(()=>r(c),120)}"
FIN = """()=>{const S=__LS.S,n=__LS.L.ex.length;for(let i=0;i<n;i++)S.ex[i]={tries:i>7?1:0,done:true,pts:i>7?.5:1};((S.m||{}).items||[]).forEach(x=>{x.done=true;x.pts=1});S.t0=Date.now()-9e5;S.lastTick=Date.now()}"""
KSET = "(()=>{let K;Object.defineProperty(window,'KIT',{configurable:true,get:()=>K,set(v){K=v;if(v&&v.start){const f=v.start;v.start=function(o){window.__SETS=o.sets;return f.apply(this,arguments)}}}})})()"
CLOSE = "()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close())"
with sync_playwright() as p:
    b = p.chromium.launch(args=["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"])
    def ctx():
        c = b.new_context(viewport={"width": W, "height": HH}, has_touch=TOUCH, is_mobile=SC == "tel", service_workers="block", locale="uk-UA", timezone_id="Europe/Kyiv")
        c.route("**/*goatcounter*", lambda r: r.abort()); c.add_init_script(KSET); c.set_default_timeout(20000); g = c.new_page()
        g.on("pageerror", lambda e: ok(False, "помилка на " + g.url[-60:] + ": " + str(e)[:140])); g.on("dialog", lambda d: d.accept()); return c, g
    n = [0]
    def shot(g, name, sel=None):
        if not OUT: return
        n[0] += 1
        if sel:
            try: g.locator(sel).first.scroll_into_view_if_needed(timeout=3000)
            except Exception: pass
            g.wait_for_timeout(500)
        g.screenshot(path=f"{OUT}/{SC}-{n[0]:02d}-{name}.jpg", type="jpeg", quality=60, timeout=60000)
    def home(g): g.goto(BASE + "/", wait_until="load"); g.wait_for_function("document.querySelector('#way').children.length>0"); g.wait_for_timeout(900)
    def lesson(g, hr):
        g.goto(BASE + hr, wait_until="load"); g.wait_for_function("window.__LS&&__LS.S&&window.SHL"); g.evaluate(CLOSE); g.evaluate(FIN); g.wait_for_timeout(3500)
        g.evaluate("()=>{document.getElementById('finish').click()}"); g.wait_for_selector("#uNext.shl", timeout=20000, state="attached"); g.evaluate(CLOSE); g.evaluate("()=>__LS.showTab&&__LS.showTab('res')"); g.wait_for_timeout(500); ok(g.locator("#uNext").is_visible(), "картку «Далі» видно в результатах")
    def env(g, hr):
        g.goto(BASE + hr, wait_until="load"); g.wait_for_function("window.KIT&&KIT.set&&window.XP", timeout=40000); g.evaluate(CLOSE); g.wait_for_timeout(700); g.evaluate(CLOSE)
        g.evaluate("()=>{KIT.touch();__SETS[KIT.set].tasks.forEach(t=>t.ok=()=>true);KIT.refresh();[...document.querySelectorAll('#kSubmit')].forEach(b=>b.click())}")
        g.wait_for_selector("#shlC", timeout=15000); g.wait_for_timeout(3600); g.evaluate(CLOSE)
    def nxt(g, sel): a = g.locator(sel + " .go, " + sel + " .shgo").first; return a.get_attribute("href"), a.inner_text().replace("\n", " ")
    def path(k): return "/" + k.split("//")[-1].split("/", 1)[1] if "//" in k else k
    try:
        c, g = ctx(); home(g); shot(g, "holovna-persha", ".codebox")
        ok(g.locator("#way .shk button").count() == 8, "перший вхід: 8 класів на вибір"); ok(g.evaluate("document.documentElement.scrollWidth-innerWidth") <= 0, "головна не ширша за екран")
        r = g.locator("#codeIn").bounding_box(); ok(r and r["y"] + r["height"] < HH, "поле коду видно без прокрутки")
        # 6 клас: урок → практика → гра → наступний урок
        g.click("#way [data-k='6']"); g.wait_for_selector("#way.on"); g.wait_for_timeout(900); shot(g, "holovna-6", ".codebox")
        L = D[6]["b"][0]["les"]; u, t = nxt(g, "#way"); ok(u == L[0]["u"], "6 клас: перший крок — урок 601: " + str(u))
        lesson(g, u); shot(g, "urok-final", "#uNext"); u, t = nxt(g, "#uNext"); ok(u == L[0]["e"][2], "після уроку — практика: " + t); ok("Збудовано" in g.inner_text("#uNext"), "після уроку сказано, що збудовано")
        ok(g.locator("#uNext .go").count() == 1, "одна головна кнопка")
        env(g, u); shot(g, "praktyka-final", "#shlC"); u, t = nxt(g, "#shlC"); ok(u == L[0]["g"][2], "після практики — гра: " + t); ok("мешканець" in g.inner_text("#shlC"), "після практики новий мешканець")
        g.goto(BASE + u, wait_until="load"); g.wait_for_function("window.SHL"); g.wait_for_timeout(500); g.wait_for_timeout(900); shot(g, "hra-ide"); ok(g.locator("#startRun").is_visible() and g.inner_text("#startRun") == "▶ Старт", "гра відкривається одразу, без вибору команд")
        ok(g.evaluate("S.n") == 1, "швидка гра на одного"); g.evaluate("T[0].score=85;finish('')"); g.wait_for_selector("#shlC"); g.wait_for_timeout(600); shot(g, "hra-final", "#shlC"); ok("85" in g.inner_text(".win"), "бали гри видно"); u, t = nxt(g, "#shlC"); ok(u == L[1]["u"], "після гри — наступний урок: " + t)
        home(g); shot(g, "holovna-tsil", ".codebox"); ok("підросло" in g.inner_text("#way .shp"), "головна кличе подивитися місто"); ok("виконано" in g.inner_text("#way .shl-wk"), "ціль тижня після трьох кроків: " + g.inner_text("#way .shl-wk"))
        # місто: мешканець, ліхтар, замки, знімок на головній
        g.goto(BASE + "/misto/", wait_until="load"); g.wait_for_function("window.CITYV!==undefined", timeout=60000); g.wait_for_function("!!localStorage['shl-pic']", timeout=90000); g.wait_for_timeout(1500); shot(g, "misto-6")
        x = g.inner_text("#bd"); ok("1 мешканець" in x and "1 ліхтар" in x, "у місті мешканець і ліхтар"); ok(g.locator("#bd .lk").count() >= 2, "дальші теми замкнені"); ok("602" in g.inner_text("#nx"), "місто веде до уроку 602")
        ok(g.locator("#fr option[disabled]").count() > 5, "до останньої теми не перестрибнути"); shot(g, "misto-panel", "#bd")
        home(g); ok(g.locator("#way img[src^='data:']").count() == 1, "на головній картинка мого міста"); ok("Моє місто" in g.inner_text("#way .shp"), "після міста напис спокійний"); shot(g, "holovna-misto", ".codebox")
        # код учителя: інший урок стає поточним
        g.fill("#codeIn", "616"); g.press("#codeIn", "Enter"); g.wait_for_url("**/a/**"); ok(True, "код 616 відкриває урок"); g.wait_for_function("window.__LS&&__LS.S&&window.SHL"); g.wait_for_timeout(800); g.evaluate("()=>{__LS.S.ex[0]={tries:0,done:true,pts:1}}"); g.wait_for_timeout(3600); home(g)
        ok("616" in g.inner_text("#way"), "головна продовжує урок від учителя: " + g.inner_text("#way .shi b"))
        # двоє за одним ПК
        g.click("#way .shz"); g.wait_for_selector(".shd[open]"); g.wait_for_timeout(300); shot(g, "vikno"); g.fill(".shm input", "Олена К"); g.select_option(".shc", "8"); g.click(".shm [data-add]"); g.wait_for_function("document.querySelector('#way').innerText.includes('Олена К')")
        g.wait_for_timeout(700); shot(g, "holovna-8", ".codebox"); L8 = D[8]["b"][0]["les"]; u, t = nxt(g, "#way"); ok(u == L8[0]["u"], "8 клас, Олена: урок 801")
        lesson(g, u); u, t = nxt(g, "#uNext"); ok(u == L8[0]["e"][2], "8 клас: далі практика: " + t); env(g, u); shot(g, "praktyka-8", "#shlC")
        g.evaluate("(d=>{d.ok-=36e5;localStorage['mb-list']=JSON.stringify(d)})(JSON.parse(localStorage['mb-list']))"); home(g); shot(g, "khto-vchytsia", ".codebox"); ok("Хто сьогодні" in g.inner_text("#way"), "після перерви питає, хто вчиться")
        g.click("#way [data-solo]"); g.wait_for_selector("#way.on"); ok("6 клас" in g.inner_text("#way"), "перший учень бачить свій 6 клас"); c.close()
        # 3 клас: сторінка щоденника → далі
        c, g = ctx(); home(g); g.click("#way [data-k='3']"); g.wait_for_selector("#way.on"); g.wait_for_timeout(700); shot(g, "holovna-3", ".codebox"); u, t = nxt(g, "#way"); ok(u == D[3]["b"][0]["les"][0]["u"], "3 клас: перша сторінка щоденника")
        g.evaluate("localStorage['isl-r']=JSON.stringify({s:{'3-1':1,'3-2':1,'3-3':1,'3-4':1,'3-5':1},p:{},at:{}});(o=>{o.at='305';localStorage['env-shl']=JSON.stringify(o)})(JSON.parse(localStorage['env-shl']))"); home(g); u, t = nxt(g, "#way"); ok("t06" in u, "3 клас: далі сторінка 6: " + g.inner_text("#way .shi b"))
        g.goto(BASE + u, wait_until="load"); g.wait_for_timeout(1500); g.evaluate("""()=>new Promise((r,j)=>{const go=()=>{let f=document.createElement('section');f.id='tst';f.innerHTML='<h1>Молодець!</h1>';f.style.cssText='position:fixed;inset:0;z-index:99;background:#fff;overflow:auto;padding:16px';document.body.append(f);OST.fin(f,3,6,true,3).then(r)};if(window.OST)go();else{const s=document.createElement('script');s.src='/site/ostrovy.js';s.onload=go;s.onerror=j;document.head.append(s)}})""")
        g.wait_for_selector("#ostFin [data-g=shliakh]"); g.wait_for_timeout(800); a = g.locator("#ostFin [data-g=shliakh]"); ok("providnyk" in a.get_attribute("href"), "3 клас: після сторінки — практика: " + a.inner_text()); shot(g, "ostriv-final"); c.close()
        # 🆘 допомога у вправі
        c, g = ctx(); g.goto(BASE + D[6]["b"][3]["les"][0]["u"], wait_until="load"); g.wait_for_function("window.__LS&&__LS.S&&window.SHL"); g.evaluate(CLOSE); g.evaluate("()=>{__LS.S.ex[0].tries=2;document.querySelector('#exList')}"); g.wait_for_selector(".shl-h", state="attached"); g.evaluate("()=>{__LS.showTab&&__LS.showTab('ex');document.querySelector('.shl-h').click()}"); g.wait_for_timeout(700); ok("Чому так" in g.evaluate("document.querySelector('div.shl-h').textContent"), "🆘 пояснення після другої помилки"); shot(g, "dopomoha", "div.shl-h"); c.close()
        # 3D-гра: картка згори після перемоги
        c, g = ctx(); g.add_init_script("localStorage['env-shl']=localStorage['env-shl']||JSON.stringify({k:6,d:{},sk:{},at:'610'})"); g.goto(BASE + "/ferma/?k=6", wait_until="load"); g.wait_for_function("window.XP", timeout=40000); g.wait_for_timeout(1500); g.evaluate("XP.gain('game:ferma:6:0',30,'ferma')"); g.wait_for_selector(".shl-t"); g.wait_for_timeout(500); shot(g, "hra-3d"); ok("ліхтар" in g.inner_text(".shl-t"), "3D-гра: ліхтар і «Далі»"); c.close()
        # старий ПК без 3D: список тем і наступний крок працюють
        b2 = p.chromium.launch(args=["--disable-3d-apis"]); g2 = b2.new_context(viewport={"width": W, "height": HH}, service_workers="block").new_page(); g2.goto(BASE + "/misto/", wait_until="load"); g2.wait_for_timeout(3500)
        ok(g2.locator("#bd li").count() > 3 and g2.locator("#nx .go").count() == 1, "без 3D місто показує теми й наступний крок"); b2.close()
    except Exception as e:
        bad.append("зупинка: " + str(e)[:400]); print("  ❌ зупинка:", str(e)[:600])
        try: shot(g, "ZUPYNKA")
        except Exception: pass
    b.close()
print(("❌ Шлях учня: " + str(len(bad))) if bad else "✅ Шлях учня: 3, 6 і 8 класи, двоє за одним ПК, код учителя", SC)
sys.exit(1 if bad else 0)
