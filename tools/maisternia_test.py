#!/usr/bin/env python3
"""🛠️ Жива майстерня «Концерт Біта» як учень: python3 tools/maisternia_test.py [адреса] [екран: nout|plan|tel|dark] [тека знімків]
Проходить усі 5 вправ із помилками, фінал, оцінку, поступ міста й рядок для вчителя."""
import os, sys
from playwright.sync_api import sync_playwright
BASE = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:8765"
SC = sys.argv[2] if len(sys.argv) > 2 else "nout"
OUT = sys.argv[3] if len(sys.argv) > 3 else ""
W, H, TOUCH = {"nout": (1366, 768, False), "dark": (1366, 768, False), "plan": (820, 1180, True), "tel": (390, 844, True)}[SC]
U = BASE + "/a/A5F7QdrJfhdMaaFkBNdjRb/index.html"; bad = []; n = [0]
def ok(c, t):
    print("  ✅" if c else "  ❌", t, flush=True)
    if not c: bad.append(t)
with sync_playwright() as p:
    b = p.chromium.launch(**({"executable_path": os.environ["CHROMIUM"], "args": ["--no-sandbox", "--headless=shell"]} if os.environ.get("CHROMIUM") else {}))
    def page():
        c = b.new_context(viewport={"width": W, "height": H}, has_touch=TOUCH, is_mobile=SC == "tel", service_workers="block", locale="uk-UA", color_scheme="dark" if SC == "dark" else "light")
        c.route("**/*goatcounter*", lambda r: r.abort()); c.set_default_timeout(15000); g = c.new_page()
        g.on("pageerror", lambda e: ok(False, "помилка: " + str(e)[:200]))
        g.goto(U, wait_until="load"); g.wait_for_function("window.MISSION&&window.__LS&&document.querySelector('.ms')")
        g.evaluate("()=>{MAIST.k=3;document.querySelectorAll('dialog[open]').forEach(d=>d.close())}"); g.click("nav.tabs [data-t=mission]"); g.wait_for_timeout(700); return c, g
    def shot(g, name):
        if OUT: n[0] += 1; g.screenshot(path=f"{OUT}/{SC}-{n[0]:02d}-{name}.jpg", type="jpeg", quality=70)
    say = lambda g: g.inner_text(".ms-say")
    def idle(g): g.wait_for_function("!document.querySelector('.ms-busy')", timeout=40000); g.wait_for_timeout(150)
    def go(g):
        g.click(".ms-go"); g.wait_for_timeout(700); r = g.evaluate("()=>{const a=document.querySelector('.ms-stage').getBoundingClientRect(),s=document.querySelector('.ms-say').getBoundingClientRect();return [a.top,s.bottom,innerHeight]}")
        if r[0] < 0 or r[1] > r[2]: ok(False, f"під час запуску сцену не видно: {r}")
        idle(g)
    card = lambda g, t: g.locator(".ms-bank .ms-p", has_text=t).first.click()
    def seen(g, t):
        r = g.evaluate("""()=>{const a=document.querySelector('.ms-stage').getBoundingClientRect(),s=document.querySelector('.ms-say').getBoundingClientRect(),k=document.querySelector('.ms-task h3').getBoundingClientRect(),t=document.querySelector('nav.tabs').getBoundingClientRect(),c=document.querySelector('.ms-act').getBoundingClientRect();
          return {top:Math.round(a.top),tabs:Math.round(t.bottom),stH:Math.round(a.height),stW:Math.round(a.width),say:Math.round(s.bottom),h3:Math.round(k.top),act:Math.round(c.bottom),wide:document.documentElement.scrollWidth-innerWidth,vh:innerHeight}}""")
        print("     ", t, r); ok(r["top"] >= r["tabs"] - 3 and r["say"] <= r["vh"], t + ": сцена й підказка на екрані"); ok(r["h3"] < r["vh"] * .75, t + ": завдання видно поруч"); ok(r["wide"] <= 0, t + ": сторінка не ширша за екран")
    def drag(g, src, dst, name=None):
        g.locator(src).first.evaluate("e=>{const t=e.closest('.ms-strip');if(t)t.scrollLeft+=e.getBoundingClientRect().left-t.getBoundingClientRect().left-6}"); g.wait_for_timeout(60)
        a = g.locator(src).first.bounding_box(); z = g.locator(dst).first.bounding_box(); x, y, X, Y = a["x"] + a["width"] / 2, a["y"] + a["height"] / 2, z["x"] + z["width"] / 2, z["y"] + z["height"] / 2
        if TOUCH:
            s = g.context.new_cdp_session(g); f = lambda t, q: s.send("Input.dispatchTouchEvent", {"type": t, "touchPoints": q}); f("touchStart", [{"x": x, "y": y}])
            for i in range(1, 9): f("touchMove", [{"x": x + (X - x) * i / 8, "y": y + (Y - y) * i / 8}]); g.wait_for_timeout(20)
            if name: shot(g, name)
            f("touchEnd", [])
        else:
            g.mouse.move(x, y); g.mouse.down(); g.mouse.move(x + 10, y + 5); g.mouse.move((x + X) / 2, (y + Y) / 2, steps=4); g.mouse.move(X, Y, steps=4)
            if name: shot(g, name)
            g.mouse.up()
        g.wait_for_timeout(250)
    it = lambda t: f".ms-it:has-text('{t}')"
    try:
        c, g = page(); seen(g, "Репетиція"); shot(g, "repetytsiia-pochatok"); ok(g.locator("#resPanel").count() == 1 and g.locator("#mRoot > .card").count() == 0, "стара картка «Твій результат» не дублюється")
        card(g, "Вклонитися"); g.wait_for_timeout(350); ok("порожній залі" in say(g), "уклін першим: " + say(g)); shot(g, "uklin-pershyi"); g.wait_for_timeout(400)
        for t in ["Відкрити завісу", "Вийти на", "сказати", "грати"]: card(g, t); g.wait_for_timeout(900 if t != "грати" else 1200)
        shot(g, "usi-kartky"); go(g); ok(g.evaluate("__LS.S.m.errors") == 1, "помилка порядку порахована: " + say(g))
        uk = g.locator(".ms-scr > li", has_text="Вклонитися")
        if not uk.locator("[data-d]").count(): uk.locator(".ms-bt").click(); g.wait_for_timeout(80)  # на телефоні стрілки лише на вибраному рядку
        for _ in range(4): uk.locator("[data-d]").click(); g.wait_for_timeout(80)
        g.click(".ms-go"); g.wait_for_timeout(1900); shot(g, "repetytsiia-ide"); idle(g); ok("Оплески" in say(g), "порядок добрий: " + say(g)); shot(g, "repetytsiia-hotovo")
        g.click(".ms-next"); g.wait_for_timeout(500); seen(g, "Сцена"); shot(g, "stsena-porozhnia")
        drag(g, it("космос"), ".ms-stage", "tiahnu-kosmos"); drag(g, it("Біт"), ".ms-sprs"); g.wait_for_timeout(250); shot(g, "bit-u-kosmosi"); ok("космосі" in say(g) or "спрайтів" in say(g), "космос: " + say(g))
        g.wait_for_timeout(700); g.click(".ms-bank " + it("старту") if g.locator(".ms-bank " + it("старту")).count() else ".ms-bank .ms-it.ms-b"); g.click(".ms-stage", position={"x": 150, "y": 100}); g.wait_for_timeout(450); shot(g, "blok-upav"); ok("Гуп" in say(g), "блок на сцені: " + say(g))
        g.wait_for_timeout(400); drag(g, ".ms-tray .ms-it.ms-b", ".ms-zone"); drag(g, it("зала"), ".ms-stage"); drag(g, it("Гітара"), ".ms-sprs"); g.wait_for_timeout(500); ok("зібрано" in say(g), "сцену зібрано: " + say(g)); shot(g, "stsena-hotova")
        g.click(".ms-next"); g.wait_for_timeout(500); seen(g, "Вихід"); shot(g, "vykhid-pochatok"); (card(g, "повторити") if TOUCH else drag(g, ".ms-bank .ms-p", ".ms-scrw")); card(g, "перемістити"); g.wait_for_timeout(300); g.click(".ms-go"); g.wait_for_timeout(200); ok("вгадай" in say(g), "спершу прогноз"); g.click(".ms-po button >> nth=1"); shot(g, "vykhid-skrypt")
        g.click(".ms-go"); g.wait_for_function("document.querySelector('.ms-say').innerText.includes('Бабах')"); g.wait_for_timeout(120); shot(g, "babakh"); idle(g); ok("прогноз" in say(g).lower(), "10 кроків: " + say(g))
        g.fill(".ms-scr input", "4"); go(g); ok("4 кроки" in say(g), "4 кроки: " + say(g)); g.fill(".ms-scr input", "6"); go(g); ok("точно на зірку" in say(g), "6 кроків: " + say(g)); shot(g, "na-zirtsi")
        g.click(".ms-next"); g.wait_for_timeout(500); seen(g, "Мій концерт"); go(g); ok("мовчить" in say(g), "порожній концерт: " + say(g)); g.fill("#kWords", "Вітаю, 5-А! Почнімо!"); g.wait_for_timeout(900)
        for i in [2, 11, 20, 13, 30, 39]: g.locator(".kg button").nth(i).click(); g.wait_for_timeout(120)
        g.locator(".kl button").nth(5).click(); g.locator(".ms-bank button", has_text="Стрибок").click(); g.wait_for_timeout(300); g.locator(".ms-bank button", has_text="Махнути").click(); g.wait_for_timeout(300); shot(g, "mii-kontsert")
        g.evaluate("MAIST.k=1"); g.click(".ms-go"); g.wait_for_timeout(500); shot(g, "mii-kontsert-slova"); g.wait_for_timeout(1400); g.evaluate("MAIST.k=3"); g.wait_for_timeout(500); shot(g, "mii-kontsert-muzyka"); idle(g); ok("власний концерт" in say(g), "свій концерт: " + say(g))
        g.click(".ms-next"); g.wait_for_timeout(500); seen(g, "Ремонт"); shot(g, "remont-pochatok"); g.click(".ms-po button >> nth=0"); e0 = g.evaluate("__LS.S.m.items[4].err"); go(g); ok("0 з 3" in say(g) and "справдився" in say(g), "зламаний скрипт: " + say(g)); shot(g, "remont-zlamano")
        g.fill(".ms-scr input", "6"); go(g); ok("1 з 3" in say(g), "перша поломка: " + say(g)); g.locator(".ms-scr > li", has_text="зупинити").locator(".ms-row").click(); g.locator(".ms-bank .ms-p", has_text="грати").click(); g.wait_for_timeout(300); go(g); ok("2 з 3" in say(g), "друга: " + say(g))
        r = g.locator(".ms-scr > li", has_text="Вклонитися"); r.locator(".ms-row").click(); shot(g, "remont-strilky"); r = g.locator(".ms-scr > li", has_text="Вклонитися"); r.locator("[data-d]").click(); g.locator(".ms-scr > li", has_text="Вклонитися").locator("[data-d]").click(); go(g); ok("Усі 3" in say(g), "третя: " + say(g)); ok(g.evaluate("__LS.S.m.items[4].err") == e0, "поступ у ремонті не рахується помилкою")
        g.click(".ms-next"); g.wait_for_timeout(1900); shot(g, "final-hraie"); idle(g); shot(g, "final"); ok("Браво" in say(g), "фінал: " + say(g)); print("     ", g.inner_text(".ms-task").replace("\n", " | ")[:700])
        ok(g.locator("text=Місію виконано").count() == 0, "немає другого підсумку внизу"); m = g.evaluate("({s:__LS.S.m.score,e:__LS.S.m.errors,i:__LS.S.m.items,f:__LS.S.m.fin,x:__LS.S.xp})"); print("     ", m); ok(all(x["done"] for x in m["i"]) and m["f"] == 1 and .6 < m["s"] < 1, "5 етапів, бали")
        g.click("text=Показати класу"); g.wait_for_timeout(900); shot(g, "povnyi-ekran"); g.click(".ms-fs"); g.wait_for_timeout(300); ok(g.locator(".ms-full").count() == 0, "повний екран закрився"); g.wait_for_timeout(3300)
        ks = g.evaluate("Object.fromEntries(Object.entries(localStorage).filter(([k])=>/^(env-les-|mb-l-)/.test(k)))"); print("     ", ks); ok("m5" in str(ks), "поступ записано в місто й рюкзак")
        g.click(".ms-st >> nth=2"); g.wait_for_timeout(300); idle(g); ok(True, "готовий етап можна подивитися ще раз")
        g.click("text=Подивитися результат"); g.wait_for_timeout(300); g.evaluate("document.querySelectorAll('dialog[open]').forEach(d=>d.close())"); g.click("#finish"); g.wait_for_timeout(500); shot(g, "rezultat"); L = g.evaluate("G5line('Тест Учень','5-А')"); print("     ", L); f = L.split("|"); ok(f[0] == "v1" and "Л5:" in L and f[9] == str(round(m["s"] * 100)), "рядок учителю"); c.close()
        # пропуск усіх етапів: 0 балів, далі можна йти
        c, g = page()
        for i in range(5): g.click(".ms-skip"); g.click(".ms-skip"); g.wait_for_timeout(250)
        ok(g.locator("text=Концерт зібрано").count() >= 1 and g.evaluate("__LS.S.m.score") == 0, "пропуск етапів: 0 балів і фінал"); c.close()
    except Exception as e:
        ok(False, "зупинка: " + str(e)[:400]); 
        try: shot(g, "zupynka")
        except Exception: pass
print("РАЗОМ:", "добре" if not bad else f"проблем {len(bad)}"); sys.exit(bool(bad))
