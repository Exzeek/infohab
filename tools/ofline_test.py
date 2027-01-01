#!/usr/bin/env python3
"""Робота без інтернету (аудит, робота 5). python3 tools/ofline_test.py http://localhost:8765 [i/n] [dii]
i/n — частина сторінок: кожен урок, гра й практика з готових планів зберігається кнопкою (site/ofline.js) у порожній браузер, мережа вимикається, сторінка відкривається: жоден файл не бракує, помилок немає.
dii — кнопка в плані уроку та на картці теми, чесні написи про те, що потребує мережі, картка результату без мережі, урок із першого відвідування, «Немає інтернету» зі списком.
Без аргументів — dii і всі сторінки."""
import json, os, re, sys, time
from playwright.sync_api import sync_playwright
A = sys.argv[1:]; B = (A[0] if A and A[0].startswith("http") else "http://localhost:8765").rstrip("/"); R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); SHOTS = os.environ.get("SHOTS"); bad = []
def ok(c, t): print("✅" if c else "❌", t, flush=True); c or bad.append(t)
T = 15000; SH = next((tuple(map(int, x.split("/"))) for x in A if re.fullmatch(r"\d+/\d+", x)), None); DII = "dii" in A or not SH
RD = json.load(open(R + "/site/ready.json", encoding="utf8")); C = {x["i"]: x for x in json.load(open(R + "/site/catalog.json", encoding="utf8"))}
U = sorted({C[b[0]]["u"].split("#")[0] for x in RD for b in x["d"]["b"] + (x.get("p") or []) if b[0] in C and C[b[0]]["u"][0] == "/"} | {x["u"].split("#")[0] for x in C.values() if x["y"] == "env" and x["u"][0] == "/" and "?" not in x["u"]})
with sync_playwright() as p:
    ex = os.environ.get("CHROME_PATH") or os.environ.get("CHROMIUM")
    b = p.chromium.launch(args=["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] + (["--no-sandbox"] if ex else []), **({"executable_path": ex} if ex else {}))
    def ctx(w=1366, h=768): c = b.new_context(viewport={"width": w, "height": h}, locale="uk-UA", has_touch=w < 1000, is_mobile=w < 1000); c.set_default_timeout(T); c.route(lambda u: not u.startswith(B), lambda r: r.abort()); return c
    def watch(g):
        F, E = [], []; g.on("requestfailed", lambda x: x.url.startswith(B) and "/media/" not in x.url and F.append(x.url[len(B):])); g.on("pageerror", lambda e: E.append(str(e)[:140])); return F, E
    def ready(g): g.evaluate("navigator.serviceWorker.ready.then(()=>1)"); g.wait_for_function("navigator.serviceWorker.controller")
    def shot(g, n): SHOTS and g.screenshot(path=f"{SHOTS}/{n}.png")
    if DII:
        D = open(R + "/site/ofline.js", encoding="utf8").read(); no = [d + "/" + f for d in ("img/gi", "img/fluent", "shliakh") for f in os.listdir(R + "/site/" + d) if re.search(r"\.(svg|json)$", f) and '"' + f.rsplit(".", 1)[0] + '"' not in D]; ok(not no, f"складені адреси перелічено всі {no}")
        # учень один раз відкрив урок, поки мережа була: перше відвідування сайту
        c = ctx(360, 654); g = c.new_page(); L = "/a/TxvzcRe3CvzHG8BNdVc2M2/"; g.goto(B + L); ready(g); g.wait_for_timeout(6000); c.set_offline(True); q = c.new_page(); F, E = watch(q); q.goto(B + L); q.wait_for_timeout(3000)
        ok("Операц" in q.title() or "омп" in q.title(), "урок, відкритий один раз, відкривається без мережі: " + q.title()[:40]); ok(not F and not E, f"усі його файли на місці {sorted(set(F))[:6]} {E[:2]}")
        q.click("[data-t=res]"); q.click("#finish"); q.wait_for_timeout(800); q.fill("#jName", "Коваль Оля"); q.fill("#jCls", "5-А"); q.click("#jSend"); q.wait_for_selector("#liveAsk .kt"); q.click("#liveAsk .kt"); q.wait_for_timeout(1500); ok(not q.query_selector("#liveAsk") and "не вдалося" not in q.inner_text("body").lower(), "картка результату працює без мережі"); shot(q, "o1-kartka")
        q.goto(B + "/nema-takoi/"); ok("Немає інтернету" in q.inner_text("h1"), "незбережена сторінка: «Немає інтернету»"); c.close()
        # учитель готує урок кнопкою в плані
        for w, h, n in ((360, 654, "телефон"), (1366, 768, "ПК")):
            c = ctx(w, h); g = c.new_page(); g.goto(B + "/provesty/#r=501"); ready(g); g.click("#ofb"); g.wait_for_selector("#of h2", timeout=60000); t = g.inner_text("#of"); g.wait_for_timeout(300); shot(g, "o2-plan-" + n)
            ok("Урок збережено" in t and t.count("Працює без інтернету") == 2 and t.count("Потрібен інтернет") == 2 and "Презентація" in t, f"{n}: план показує, що працює без мережі, а що ні"); ok(not g.evaluate("document.documentElement.scrollWidth>innerWidth+1"), f"{n}: сторінка не ширша за екран")
            c.set_offline(True); g.click("#of a"); g.wait_for_timeout(1500); ok("Комп" in g.inner_text("body") and "Урок не знайдено" not in g.inner_text("body"), f"{n}: без мережі урок ведеться з екрана"); g.goto(B + "/nema/"); ok("план уроку" in g.inner_text("#sv"), f"{n}: збережений урок є у списку"); shot(g, "o3-spysok-" + n); g.click("#sv a"); g.wait_for_timeout(1500); ok("Немає інтернету" not in g.inner_text("body")[:400], f"{n}: і відкривається звідти")
            c.set_offline(False); c.close()
        c = ctx(); g = c.new_page(); g.goto(B + "/provesty/#r=501"); g.wait_for_selector("#ofb"); c.route(re.compile("/a/Ko62pQS9TpifYfRbfursyX/"), lambda r: r.abort()); g.click("#ofb"); g.wait_for_selector("#of h2", timeout=60000); t = g.inner_text("#of"); ok("Збереглося не все" in t and "Не збереглося" in t and "Працює без інтернету" in t, "одна частина не завантажилась: план каже котра"); ok(not g.evaluate("localStorage.getItem('off-saved')"), "неповний урок не вважається збереженим"); c.close()
        # картка теми на головній
        c = ctx(); g = c.new_page(); g.goto(B + "/"); ready(g); g.evaluate("""()=>{const i=TOPICS.findIndex(t=>t.k===5&&visibleRes(t).some(r=>/TxvzcRe3CvzHG8BNdVc2M2/.test(r.url)));st.mode='t';const d=document.createElement('div');d.id='tst';d.innerHTML=cardHTML(TOPICS[i],CLASSES[5]);document.body.prepend(d)}"""); ok("потрібен інтернет" in g.inner_text("#tst"), "на картці теми видно, що слайди потребують мережі"); g.click("#tst [data-off]"); g.wait_for_function("/✅|⚠/.test(document.querySelector('#tst [data-off]').textContent)", timeout=60000); ok(g.inner_text("#tst [data-off]") == "✅ Доступно без інтернету, крім слайдів", "картка теми: " + g.inner_text("#tst [data-off]")); shot(g, "o4-kartka-temy"); c.close()
    if SH or not A[1:]:
        i, n = SH or (0, 1); L = U[i::n]; T0 = time.time(); c = ctx(); g = c.new_page(); g.goto(B + "/offline/"); ready(g); g.add_script_tag(url="/site/ofline.js"); no = []; mx = 0
        for u in L:
            r, s = g.evaluate("async u=>{for(const k of await caches.keys())await caches.delete(k);const r=await OFFLINE.save([u]);let s=0;const c=await caches.open('urokinfo-off');for(const q of await c.keys())s+=(await (await c.match(q)).blob()).size;return [r,s]}", u); mx = max(mx, s)
            c.set_offline(True); q = c.new_page(); F, E = watch(q)
            try: q.goto(B + u, wait_until="load", timeout=20000); q.wait_for_timeout(1400)
            except Exception as e: E.append(str(e)[:80])
            if F or E or not r["ok"] or q.title().startswith("Немає інтернету"): no.append(u); print("  ", u, sorted(set(F))[:8], E[:2], r["parts"][0]["bad"][:4], flush=True)
            q.close(); c.set_offline(False)
        ok(not no, f"частина {i}/{n}: {len(L)} сторінок відкриваються без мережі, не відкрилось {len(no)}, найбільша {mx / 1e6:.1f} МБ, {time.time() - T0:.0f} с"); c.close()
    b.close()
print("РАЗОМ:", "усе гаразд" if not bad else f"{len(bad)} не пройшло"); sys.exit(1 if bad else 0)
