#!/usr/bin/env python3
"""Спокійний вигляд: Конструктор уроку (усі дії лишились, одна головна кнопка), фільтри бібліотеки, сторінки вчителя без снігу,
один блок «Спробуйте зараз» на головній. Телефон 360×654 і ПК. Запуск: python3 tools/vyhliad_test.py [http://localhost:8765] [konstr|filtry|snih|holovna]"""
import base64, json, os, sys
from playwright.sync_api import sync_playwright
B = next((a for a in sys.argv[1:] if a.startswith("http")), "http://localhost:8765"); only = [a for a in sys.argv[1:] if not a.startswith("http")]
bad = []
def dec(u): d = u.split("d=")[1].split("&")[0]; return json.loads(base64.urlsafe_b64decode(d + "=" * (-len(d) % 4)))
def konstr(ctx, n, chk):
    g = ctx(); t = n == "tel"; tap = lambda s: (g.tap if t else g.click)(s)
    g.goto(B + "/konstruktor/#r=501"); g.wait_for_selector(".bl:nth-child(5)"); g.wait_for_timeout(900)
    pri = g.evaluate("()=>[...document.querySelectorAll('main .btn.pri')].filter(e=>e.getClientRects().length).map(e=>e.textContent.trim())"); chk("одна головна кнопка", pri == ["Провести наживо"], pri)
    r = g.evaluate("()=>{const q=document.querySelector('#bLive'),b=q.getBoundingClientRect(),e=document.elementFromPoint(b.left+b.width/2,b.top+b.height/2);return b.top>0&&b.bottom<=innerHeight&&q.contains(e)}"); chk("головну кнопку видно одразу, ніщо її не закриває", r)
    chk("без емодзі в кнопках і списках", not g.evaluate("()=>/\\p{Extended_Pictographic}/u.test(document.querySelector('main').innerText.replace(/[→↑↓]/g,''))"), g.evaluate("()=>(document.querySelector('main').innerText.match(/.{0,20}\\p{Extended_Pictographic}.{0,10}/gu)||[]).slice(0,4)"))
    D = lambda: g.evaluate("()=>data()")
    d0 = D(); own = next(i for i, x in enumerate(d0["b"]) if x[0] == "_"); g.fill(f".bl:nth-child({own+1}) .tt", "Заходимо за кодом"); x = D()["b"][own][3]
    chk("назва етапу змінилась, а емодзі для учнів лишилось", x.endswith("Заходимо за кодом") and x != "Заходимо за кодом", x)
    g.fill(".bl:nth-child(1) .min", "4"); chk("час рахується", "46 з 45 хв" in g.inner_text("#tm") and "на 1 хв довше" in g.inner_text("#tm"), g.inner_text("#tm"))
    a = D()["b"]; tap('.bl:nth-child(2) [data-a="up"]'); b = D()["b"]; chk("етап піднявся", b[0][0] == a[1][0] and b[1][0] == a[0][0])
    tap('.bl:nth-child(1) [data-a="rm"]'); chk("етап видалено", len(D()["b"]) == len(a) - 1)
    g.select_option("#fk", "6"); g.select_option("#fy", "game"); g.fill("#fq", "битва"); g.wait_for_timeout(200); nn = g.locator("#res .it").count(); chk("пошук матеріалів", 0 < nn < 40, nn)
    k = len(D()["b"]); tap("#res .add"); chk("матеріал додано", len(D()["b"]) == k + 1 and g.locator("#res .add.in").count() >= 1)
    tap('[data-own^="💬"]'); chk("свій етап додано", D()["b"][-1][3] == "💬 Обговорення в класі")
    tap("#bSave"); chk("урок у «Моїх уроках»", g.locator("#mine li").count() == 1); tap("#mine [data-c]"); chk("копія", g.locator("#mine li").count() == 2)
    tap("#bShare"); u = g.input_value("#lnk"); chk("посилання й QR", "/urok/#d=" in u and g.locator("#qr svg").count() == 1 and dec(u) == json.loads(json.dumps(D())))
    for s, e in (("#bLive", lambda u: "/pult/" in u and "hw=1" not in u), ("#bHw", lambda u: "/pult/" in u and u.endswith("&hw=1"))):
        g.route("**/pult/**", lambda r: r.fulfill(status=200, content_type="text/html", body="<p>пульт")); tap(s); g.wait_for_url("**/pult/**"); chk("перехід " + s, e(g.url), g.url[:80]); g.goto(B + "/konstruktor/"); g.wait_for_selector(".bl"); g.wait_for_timeout(400)
    with g.context.expect_page() as w: tap("#bScreen")
    chk("екран класу", w.value.url.endswith("&v=t"), w.value.url[-30:]); w.value.close()
    g.once("dialog", lambda d: d.accept()); tap("#bNew"); g.wait_for_timeout(200); chk("новий урок порожній, кнопки сховані", D()["b"] == [] and not g.is_visible("#bLive") and g.is_visible("#emp"))
    tap("#eReady") if g.is_visible("#eReady") else None; g.fill("#rq", "611"); g.wait_for_timeout(200); tap('#rl [data-ro="611"]'); g.wait_for_timeout(300); chk("готовий урок відкрито", len(D()["b"]) > 3 and "6" == str(D()["k"]))
    chk("сторінка не ширша за екран", g.evaluate("document.documentElement.scrollWidth-innerWidth") <= 0)
def filtry(ctx, n, chk):
    g = ctx(); SH = "a=>a.map(x=>x.querySelector('b,h3').textContent)"
    g.goto(B + "/vse/?k=6&t=game"); g.wait_for_timeout(900)
    if n == "tel": g.tap("#uB")
    g.select_option("[data-u=h]", "10"); g.select_option("[data-u=r]", "t"); g.wait_for_timeout(300); L = g.eval_on_selector_all(".gc:not(.hide)", SH)
    chk("6 клас, гра, до 10 хв, команди: є що вибрати", 3 <= len(L) <= 20, L); chk("умови лишаються в адресі", "h=10" in g.url and "r=t" in g.url, g.url)
    bd = g.evaluate("()=>[...document.querySelectorAll('.gc:not(.hide)')].filter(e=>!(+e.dataset.h<=10&&/t/.test(e.dataset.r))).length"); chk("кожна картка відповідає умовам", bd == 0, bd)
    g.reload(); g.wait_for_timeout(900); chk("після оновлення вибір той самий", g.eval_on_selector_all(".gc:not(.hide)", SH) == L)
    g.evaluate("document.querySelector('#uX').click()"); g.wait_for_timeout(300); chk("«Скинути» повертає всі ігри", len(g.eval_on_selector_all(".gc:not(.hide)", SH)) > len(L) and "h=" not in g.url, g.url)
def snih(ctx, n, chk):
    for u in ("/vchyteliu/", "/provesty/", "/kody/", "/konstruktor/", "/start/", "/tyzhden/", "/pult/", "/zhurnal/", "/ktp/"):
        g = ctx(); g.goto(B + u); g.wait_for_timeout(1000); im = g.evaluate("()=>[...document.querySelectorAll('canvas')].filter(c=>getComputedStyle(c).position==='fixed'&&c.offsetWidth>=innerWidth*.9).length+(document.body.innerText.includes('🎄')?1:0)"); chk("без снігу й ялинки " + u, im == 0, im)
def vchytel(ctx, n, chk):
    for u, main in (("/vchyteliu/", ["Створити розклад"]), ("/pult/", ["Почати урок"]), ("/pult/?demo=1", []), ("/zhurnal/", [])):
        g = ctx(); g.goto(B + u); g.wait_for_timeout(1800)
        if "demo" in u: g.wait_for_timeout(1500); g.keyboard.press("Escape"); g.wait_for_timeout(500)
        m = g.evaluate("()=>[...document.querySelectorAll('main button.p,main .cbb,main .btn.pri')].filter(e=>e.getClientRects().length&&!e.closest('details:not([open])')&&!e.closest('#hwbox')).map(e=>e.textContent.trim())"); chk(u + " головна кнопка " + (main[0] if main else "не потрібна"), m == main, m)
        e = g.evaluate(r"()=>(document.querySelector('main').innerText.replace(/[\u{1F534}\u{1F535}\u{1F7E0}-\u{1F7EB}✓✔✕→←↑↓↩]/gu,'').match(/.{0,20}\p{Extended_Pictographic}.{0,12}/gu)||[]).slice(0,5)"); chk(u + " без емодзі", not e, e)
        o = g.evaluate("document.documentElement.scrollWidth-innerWidth"); chk(u + " не ширше за екран", o <= 0, o)
        if u == "/vchyteliu/": chk("значки видно", g.evaluate("()=>[...document.querySelectorAll('.tls .i use')].every(x=>document.querySelector(x.getAttribute('href')))")); chk("пояснення згорнуті й розгортаються", g.locator(".vd").count() >= 5 and (g.click(".vd summary") or g.locator(".vd[open] .steps").is_visible()))
        if "demo" in u: chk("учні одразу після чисел", g.evaluate("document.querySelector('#stats').nextElementSibling.id") == "tbw")
def sem2(ctx, n, chk):
    import urllib.request
    g = ctx(); g.goto(B + "/"); g.wait_for_timeout(1300); chk("новорічного блоку немає, теми 2 семестру є", g.evaluate("!document.querySelector('.xmb')&&document.querySelector('#s2').getClientRects().length>0"))
    chk("5 клас відкрито, 4 теми", g.locator("#s2 li:visible").count() == 4 and "517" in g.inner_text("#s2")); g.click('[data-s2="8"]'); g.click('[data-s2l="8"] .s2m'); chk("8 клас: усі теми", g.locator("#s2 li:visible").count() == 21)
    g.reload(); g.wait_for_timeout(900); chk("клас запам'ятався", g.evaluate("document.querySelector('[data-s2=\"8\"]').getAttribute('aria-pressed')") == "true")
    if n == "pk":
        L = g.eval_on_selector_all("#s2 li a", "a=>a.map(x=>x.getAttribute('href'))"); bad_ = []
        for x in L:
            try: urllib.request.urlopen(B + x).read(200)
            except Exception as e: bad_.append(x)
        chk(f"усі {len(L)} посилань відкриваються", len(L) > 120 and not bad_, bad_)
        for q in ("новорічний мультик", "різдво"):
            g.goto(B + "/vse/"); g.wait_for_function("window.POM"); g.fill("#q", q); g.wait_for_timeout(700); chk(f"бібліотека: «{q}» знаходить святкове", "set=ny" in g.evaluate("document.querySelector('#bst').innerHTML"))
        g.fill("#q", "новий проєкт"); g.wait_for_timeout(600); chk("«новий проєкт» не тягне святкового", "set=ny" not in g.evaluate("document.querySelector('#bst').innerHTML"))
    else: g.click('[data-s2="2"]'); g.tap('[data-s2l="2"] li a'); g.wait_for_timeout(1500); chk("урок відкривається", "/t17.html" in g.url, g.url)
def holovna(ctx, n, chk):
    g = ctx(); g.goto(B + "/"); g.wait_for_timeout(1500); H = g.evaluate("()=>[...document.querySelectorAll('h2')].filter(e=>e.getClientRects().length).map(e=>e.textContent.trim())")
    chk("один блок «Спробуйте зараз», без «Новинок»", sum("Спробуйте зараз" in x for x in H) == 1 and not any("Новинки" in x for x in H), H)
    v = g.evaluate("()=>{const s=[...document.querySelectorAll('h2')].find(e=>e.textContent.includes('Спробуйте зараз')).closest('section');const a=[...s.querySelectorAll('a[href]')].filter(e=>e.querySelector('video,img')||e.closest('.dv,.demo,article')).map(e=>e.getAttribute('href'));return a.filter((x,i)=>a.indexOf(x)!==i)}"); chk("без повторів", not v, v)
    chk("відео не грають самі", g.evaluate("()=>[...document.querySelectorAll('video')].filter(v=>!v.paused).length") == 0)
with sync_playwright() as pw:
    kw = {"executable_path": os.environ["CHROME_PATH"]} if os.environ.get("CHROME_PATH") else {}
    b = pw.chromium.launch(args=["--no-sandbox"], **kw)
    for w, h, n in ((360, 654, "tel"), (1366, 768, "pk")):
        for nm, f in (("konstr", konstr), ("filtry", filtry), ("snih", snih), ("holovna", holovna), ("vchytel", vchytel), ("sem2", sem2)):
            if only and nm not in only: continue
            E = []
            def ctx():
                g = b.new_context(viewport={"width": w, "height": h}, has_touch=n == "tel", is_mobile=n == "tel", locale="uk-UA", service_workers="block").new_page(); g.on("pageerror", lambda e: E.append(str(e)[:150])); return g
            def chk(x, ok, d=""):
                print(("✅ " if ok else "❌ ") + n + " " + nm + ": " + x + ("" if ok else " — " + str(d)[:400]), flush=True)
                if not ok: bad.append(n + " " + x)
            try: f(ctx, n, chk)
            except Exception as e: chk("виконано до кінця", False, e)
            chk("без помилок", not E, E)
    b.close()
print("ГОТОВО" if not bad else f"Не пройшло: {len(bad)}"); sys.exit(1 if bad else 0)
