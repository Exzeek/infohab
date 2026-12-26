#!/usr/bin/env python3
"""Живе місто: наслідки місій і спільне місто класу. python3 tools/misto_klas_test.py http://localhost:8765
1. Кожна місія (misto/misii.js) веде на справжню практику чи гру своєї теми.
2. Учень: район чекає (🔧), після практики оживає (✨) і лишається живим після перезавантаження.
3. Клас: урок у Пульті → журнал → рядок із чисел у meta → /klas/ → місто класу на пристрої учня. Імен у рядку немає.
Firebase підмінено (tools/smoke_hw.py). SHOTS=тека — знімки, CHROME_PATH — свій браузер."""
import json, os, re, sys, urllib.parse
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from playwright.sync_api import sync_playwright
from smoke_hw import FakeDB, pidminyty
BASE = (sys.argv[1] if len(sys.argv) > 1 else "http://localhost:8765").rstrip("/")
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SHOTS = os.environ.get("SHOTS"); bad = []
def ok(c, t): print("✅" if c else "❌", t); c or bad.append(t)
SLOW = "window.requestAnimationFrame=c=>setTimeout(()=>c(performance.now()),350)"
NAMES = ["Оля К.", "Марко П.", "Іван Б.", "Софія Р."]
with sync_playwright() as p:
    ex = os.environ.get("CHROME_PATH")
    b = p.chromium.launch(args=["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] + (["--no-sandbox"] if ex else []), **({"executable_path": ex} if ex else {}))
    db = FakeDB(); errs = []
    def ctx(uid, w=390, h=800, ls=None):
        c = b.new_context(viewport={"width": w, "height": h}, service_workers="block", reduced_motion="reduce", has_touch=w < 900, is_mobile=w < 900)
        c.add_init_script(SLOW); pidminyty(c, db, uid, [])
        if ls: c.add_init_script("(o=>{if(localStorage.__t)return;localStorage.__t=1;for(const k in o)localStorage.setItem(k,JSON.stringify(o[k]))})(%s)" % json.dumps(ls))
        g = c.new_page(); g.set_default_timeout(30000); g.on("dialog", lambda d: d.accept()); g.on("pageerror", lambda e: errs.append(g.url.split("#")[0] + ": " + str(e)[:160])); return c, g
    def shot(g, n):
        if SHOTS: g.screenshot(path=f"{SHOTS}/{n}.png")
    # --- 2. місія району
    c, g = ctx("u", ls={"mb-list": {"solo": 1}, "misto-lite": "1", "env-misto6": {"done": {}, "from": 15, "seen": [[8, 0]] * 3 + [[0, 0]] * 2}})
    g.goto(BASE + "/misto/"); M = g.evaluate("import('/misto/misii.js').then(m=>m.MIS)")
    for k in range(5, 10):
        D = json.load(open(f"{ROOT}/site/shliakh/{k}.json", encoding="utf-8"))["b"]
        z = [i for i, m in enumerate(M[str(k)]) if not (m["j"] < len(D[i]["les"]) and D[i]["les"][m["j"]].get(m["y"]) and m["b"] and m["d"] and m["a"])]
        ok(len(M[str(k)]) == len(D) and not z, f"{k} клас: у кожного району є місія зі справжньою практикою")
    READY = "()=>window.CITYV&&document.querySelectorAll('.lb .fx').length"
    g.wait_for_function(READY); g.locator(".lb").nth(2).tap(); g.wait_for_selector(".ms .go"); shot(g, "misiia-do")
    ok("темно" in g.inner_text(".ms"), "район до місії: видно, що не працює"); href = g.get_attribute(".ms .go", "href"); ok("JqYkkteLQUTkWXkrbuTToB" in href, "кнопка місії веде на свою практику")
    r = g.request.get(BASE + href); ok(r.ok, "сторінка практики відкривається")
    ok("🔧" not in g.locator(".lb").nth(3).inner_text(), "споруди ще немає: місії теж")
    g.evaluate("()=>{const o=JSON.parse(localStorage['env-shl']||'{}');o.d=o.d||{};o.d['vis:JqYkkteLQUTkWXkrbuTToB']=Date.now();localStorage['env-shl']=JSON.stringify(o)}")
    g.reload(); g.wait_for_function("()=>/світло!/.test(document.querySelector('#nw').textContent)&&!document.querySelector('#nw').hidden"); ok(True, "після практики місто показує, що змінилося"); shot(g, "misiia-pislia")
    g.wait_for_function("()=>document.querySelector('#nw').hidden", timeout=60000); g.locator(".lb").nth(2).tap(); g.wait_for_selector(".ms.ok"); ok("Район ожив" in g.inner_text(".ms.ok"), "район лишається живим")
    g.reload(); g.wait_for_function(READY); g.wait_for_timeout(2500); ok(g.evaluate("JSON.parse(localStorage['env-misto6']).ms[2]") == 1 and g.evaluate("document.querySelector('#nw').hidden"), "удруге святкування не повторюється")
    ok(g.evaluate("document.documentElement.scrollWidth<=innerWidth"), "сторінка не ширша за телефон"); c.close()
    # --- 3. місто класу: учитель проводить урок
    tc, t = ctx("teacher", 1366, 768); t.goto(BASE + "/pult/"); t.fill("#lbl", "6-А, повторення"); t.click("#new"); t.wait_for_function("()=>document.querySelector('#cd').textContent.length===5"); code = t.inner_text("#cd").strip()
    U = ["/a/4Mr3Y6HsAvQqmEue3qFSD8/", "/seredovyshcha/prezentatsiia/?set=t1"]
    db.put(f"s/{code}/meta/tasks", [{"title": "Цікава презентація", "url": "https://urokinfo.com.ua" + U[0]}, {"title": "ПрезентаціяЛаб", "url": U[1]}])
    for i, n in enumerate(NAMES): db.put(f"s/{code}/st/p{i}", {"n": n, "ts": 1, "r": {"0": {"v": 1, "d": 10 if i < 3 else 2, "t": 10}, **({"1": {"v": 1, "d": 5, "t": 5, "g": 11}} if i < 2 else {})}})
    t.reload(); t.wait_for_function("()=>{const e=document.querySelector('#mkc');return e&&!e.hidden&&/6-А/.test(e.textContent)}"); ok(not t.evaluate("performance.getEntriesByType('resource').some(r=>/three|raion/.test(r.name))"), "Пульт не вантажить 3D"); tx = t.inner_text("#mkc").replace("\u00a0", " "); t.locator("#mkc").scroll_into_view_if_needed(); shot(t, "pult")
    ok("5 робіт" in tx, "Пульт: разом 5 робіт (той, хто зробив менше 70 %, не рахується)")
    for _ in range(40):
        mk = (db.get(f"s/{code}/meta") or {}).get("mk")
        if mk: break
        t.wait_for_timeout(300)
    ok(bool(mk) and re.fullmatch(r"1~6~6-А~4~5~[0-8]{5}~[01]{5}~[01]{5}~[\d.]+~[\d.]+", mk or ""), "учням іде лише рядок із чисел: " + str(mk)); ok(mk and not any(n.split()[0] in mk for n in NAMES), "імен у рядку немає"); ok(mk and mk.split("~")[7][0] == "1", "місію зробила третина класу: район ожив")
    sc, s = ctx("p0"); s.goto(f"{BASE}/klas/?c={code}"); s.fill("#name", "Оля К."); s.click("#b"); s.wait_for_selector("#tl"); s.wait_for_timeout(1500); ok(not s.locator("#mk:visible").count(), "/klas/: під час роботи місто не відволікає"); shot(s, "klas-do"); s.evaluate("c=>localStorage.setItem('live-done-'+c,JSON.stringify({0:11,1:11}))", code); s.reload(); s.wait_for_selector("#mk"); ok("6-А" in s.inner_text("#mk") and "5 робіт" in s.inner_text("#mk").replace("\u00a0", " "), "/klas/: учень бачить місто свого класу"); shot(s, "klas")
    s.locator("#mk").scroll_into_view_if_needed(); s.locator("#mk").tap(); s.wait_for_url("**/misto/#klas=*"); s.wait_for_function("()=>window.CITYV&&/Місто 6-А/.test(document.querySelector('#nx').textContent)"); s.wait_for_timeout(3000); shot(s, "misto-klasu")
    ok(s.evaluate("getComputedStyle(document.querySelector('#fb')).display") == "none" and s.locator("#wh").is_hidden(), "у місті класу немає чужих кнопок (прапор, ім'я)"); ok("Імен і оцінок тут немає" in s.inner_text("#nx"), "сказано, що імен немає")
    ok(not s.evaluate("localStorage['env-misto6']"), "місто класу не змінює власне місто учня"); s.goto(BASE + "/misto/"); s.wait_for_selector("#mk .go"); ok("6-А" in s.inner_text("#mk"), "з власного міста є вхід у місто класу"); sc.close()
    # підроблений рядок не приймаємо
    fc, f = ctx("x"); f.goto(BASE + "/misto/#klas=" + urllib.parse.quote("1~6~Іван Петренко~4~3~10000~00000~00000~1.1.1.1.1~1.0.0.0.0")); f.wait_for_function("()=>window.CITYV!==undefined"); ok("Іван" not in f.content().split("<body", 1)[-1] and f.locator("#wh").is_visible(), "чужий рядок з ім'ям не показуємо"); fc.close()
    # після уроку місто лишається в журналі вчителя
    t.click("#end"); t.wait_for_timeout(800); t.goto(BASE + "/zhurnal/")
    t.wait_for_function("()=>{const e=document.querySelector('#mkc');return e&&!e.hidden&&/5\\sробіт/.test(e.textContent)}"); ok(True, "після уроку місто класу є в Журналі"); t.locator("#mkc").scroll_into_view_if_needed(); shot(t, "zhurnal")
    ok(db.get(f"s/{code}") is None, "на сервері після уроку нічого не лишилось"); tc.close(); b.close()
errs = [e for e in errs if not re.search(r"goatcounter|gc\.zgo|Failed to fetch|NetworkError", e)]; ok(not errs, "без помилок JS " + "; ".join(errs[:3]))
print("❌ Живе місто: " + str(len(bad)) if bad else "✅ Живе місто: усе гаразд"); sys.exit(1 if bad else 0)
