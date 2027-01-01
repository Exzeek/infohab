#!/usr/bin/env python3
"""Спокійний екран уроку (site/spokii.js, зразок: 501). Учень бачить етап, загальний прогрес, XP і одну головну кнопку;
час, рівень, серія й помилки відкриваються за бажанням і стоять у результаті. Запуск: python3 tools/spokii_test.py [http://localhost:8765]; SHOTS=тека
«usi»: коротко кожен урок (SHARD=1/4), телефон і ПК"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
B = next((a for a in sys.argv[1:] if a.startswith("http")), "http://localhost:8765"); USI = "usi" in sys.argv; sys.argv = [sys.argv[0], B]
import osnovni_test as O
from playwright.sync_api import sync_playwright
SH = os.environ.get("SHOTS"); bad = []
URL = "/a/TxvzcRe3CvzHG8BNdVc2M2/"
MAIN = """()=>[...document.querySelectorAll('.wrap button,.wrap a')].filter(e=>{const r=e.getBoundingClientRect(),c=getComputedStyle(e);if(!r.width||c.visibility==='hidden'||e.closest('.sp-d'))return false;const k=getComputedStyle(document.documentElement).getPropertyValue('--class');return e.classList.contains('btn')&&!e.classList.contains('ghost')&&!e.classList.contains('skipx')}).map(e=>e.textContent.trim())"""
def usi():
    import glob
    L = [p.split("/")[-2] for p in sorted(glob.glob(os.path.join(O.ROOT, "a/*/index.html"))) if "spokii.js" in open(p, encoding="utf-8").read()]
    a, n_ = map(int, os.environ.get("SHARD", "1/1").split("/")); L = L[a - 1::n_]
    with sync_playwright() as pw:
        b = pw.chromium.launch(args=["--no-sandbox"], **({"executable_path": os.environ["CHROME_PATH"]} if os.environ.get("CHROME_PATH") else {}))
        for w, h, t, c in ((360, 654, True, "light"), (1366, 768, False, "dark")):
            X = b.new_context(viewport={"width": w, "height": h}, has_touch=t, is_mobile=t, color_scheme=c, locale="uk-UA", service_workers="block")
            for l in L:
                g = X.new_page(); E = []; P = []; g.on("pageerror", lambda e: E.append(str(e)[:150]))
                def ck(nm, ok, d=""): ok or P.append(nm + (": " + str(d)[:200] if d != "" else ""))
                try:
                    g.goto(f"{B}/a/{l}/"); g.wait_for_function("window.__SP&&document.querySelector('.lf-n')", timeout=20000); g.wait_for_timeout(250)
                    ck("старт", g.evaluate(MAIN) == ["▶ Почати урок"], g.evaluate(MAIN)); ck("старт видно", g.evaluate("document.querySelector('.lf-go').getBoundingClientRect().top<innerHeight*1.15"), g.evaluate("document.querySelector('.lf-go').getBoundingClientRect().bottom"))
                    g.evaluate("document.querySelector('.lf-go').click()"); g.wait_for_timeout(250); m = g.evaluate(MAIN); ck("розминка: одна головна кнопка", len(m) == 1, m)
                    for tab in ("ex", "mission", "res", "cards"):
                        g.evaluate("t=>document.querySelector(`nav.tabs [data-t=${t}]`).click()", tab); g.wait_for_timeout(350 if tab != "mission" else 700)
                        o = g.evaluate("document.documentElement.scrollWidth-innerWidth"); ck(tab + ": ширше за екран", o <= 0, o)
                        r = g.evaluate("""()=>{const t=document.querySelector('nav.tabs [aria-selected=true]'),m=getComputedStyle(t).color.match(/[\\d.]+/g).map(Number),l=(m[0]+m[1]+m[2])/3,k=matchMedia('(prefers-color-scheme:dark)').matches;
                          return {c:k?l>120:l<110,w:t.scrollWidth<=t.clientWidth+1,e:document.querySelector('.sp-e').textContent,b:[...document.querySelectorAll('#hudT,.gx-l,#exList .lvl,.gx-hud,#mStat')].filter(e=>e.getClientRects().length).length}}""")
                        ck(tab + ": назва етапу видна", r["c"] and r["w"], r); ck(tab + ": зайвого не видно", r["b"] == 0, r["b"]); ck(tab + ": прогрес", " з 0" not in r["e"] and r["e"].startswith("Етап"), r["e"])
                        if tab == "ex": m = g.evaluate(MAIN); ck("вправа: одна головна кнопка", len(m) == 1, m)
                        if SH and l in (os.environ.get("ZNIMKY") or "").split(","): g.screenshot(path=f"{SH}/{l[:5]}-{tab}-{w}.png")
                    ck("помилки скриптів", not E, E)
                except Exception as e: P.append("зупинка: " + str(e)[:200])
                if P: bad.append(l); print("❌", w, l, P, flush=True)
                g.close()
            X.close()
        b.close()
    print(f"Уроків {len(L)}, з проблемами {len(set(bad))}"); sys.exit(bool(bad))
if USI: usi()
with sync_playwright() as pw:
    kw = {"executable_path": os.environ["CHROME_PATH"]} if os.environ.get("CHROME_PATH") else {}
    b = pw.chromium.launch(args=["--no-sandbox"], **kw)
    for w, h, n in ((360, 654, "tel"), (1366, 768, "pk")):
        t = n == "tel"; g = b.new_context(viewport={"width": w, "height": h}, has_touch=t, is_mobile=t, locale="uk-UA", service_workers="block").new_page(); E = []
        g.on("pageerror", lambda e: E.append(str(e)[:150])); p = O.P(g, t); k = [0]
        def chk(nm, ok, d=""):
            print(("✅ " if ok else "❌ ") + n + ": " + nm + ("" if ok else " — " + str(d)))
            if not ok: bad.append(n + " " + nm)
        def shot(x):
            if SH: os.makedirs(SH, exist_ok=True); g.screenshot(path=f"{SH}/s{k[0]:02d}-{x}-{n}.png"); k[0] += 1
        vis = lambda s: g.evaluate("s=>[...document.querySelectorAll(s)].some(e=>e.getClientRects().length>0)", s)
        g.goto(B + URL); g.wait_for_function("window.__SP&&window.__LS&&__LS.L"); g.wait_for_timeout(900); shot("start")
        chk("до старту одна головна кнопка «Почати урок»", g.evaluate(MAIN) == ["▶ Почати урок"], g.evaluate(MAIN))
        chk("«Почати урок» видно без гортання", g.evaluate("document.querySelector('.lf-go').getBoundingClientRect().bottom<=innerHeight"))
        p.tap(".lf-go"); L = g.evaluate("({w:__LS.L.warm,e:__LS.L.ex})")
        chk("у вправі одна головна кнопка «Перевірити»", g.evaluate(MAIN) == ["Перевірити"], g.evaluate(MAIN))
        chk("час, рівень, серія й помилки сховані", not vis("#hudT") and not vis("#exList .lvl,#warmList .lvl,.gx-l,.gx-hud,#mStat"))
        for i, ex in enumerate(L["w"]):
            if i == 0 and ex["type"] == "choice":
                c = "#warmList>.card:not(.lf-off)"; x = next(j for j in range(4) if j != ex["a"]); p.tap(f'{c} .opt[data-i="{x}"]', wait=100); p.tap(c + " .actions .btn", "Перевірити", wait=700); shot("pomylka")
            O.solve(p, "#warmList", ex); g.wait_for_timeout(1200)
            if i < 2: shot("virno")
            if i == 1: chk("після правильної відповіді одна головна кнопка «Далі»", g.evaluate(MAIN) == ["Далі →"], g.evaluate(MAIN))
            p.tap("#p-warm .lf-next", wait=400)
        shot("rozm-kinets"); chk("прогрес рахує зроблене", "Етап 1 з 5 · зроблено 3 з 16" in g.inner_text(".sp-e"), g.inner_text(".sp-e"))
        p.tap('nav.tabs [data-t="cards"]'); shot("kartky"); p.tap('nav.tabs [data-t="ex"]')
        chk("етап змінився", g.inner_text(".sp-e").startswith("Етап 3 з 5"), g.inner_text(".sp-e"))
        p.tap(".sp-b", wait=300); shot("detali"); d = g.inner_text(".sp-d")
        chk("«Деталі» показують рівень, серію, помилки й час", all(x in d for x in ("Рівень завдання", "Серія", "Помилок", "Час")) and g.inner_text(".sp-d dd:visible" if 0 else ".sp-d dl div:last-child dd").count(":") == 1, d)
        p.tap(".sp-b", wait=300); chk("«Деталі» закриваються", not vis(".sp-d"))
        g.evaluate("document.addEventListener('click',e=>{(window.K=window.K||[]).push((e.target.className||e.target.tagName)+':'+e.target.textContent.slice(0,25)+' y='+Math.round(e.clientY)+' sy='+Math.round(scrollY))},true)")
        for i, ex in enumerate(L["e"]):
            try: O.solve(p, "#exList", ex)
            except O.Fail as e: shot("vprava-%d" % (i+1)); print(i, g.evaluate("K"), str(ex)[:6], g.inner_text("#exList>.card:not(.lf-off)")); raise
            g.wait_for_timeout(250); p.tap("#p-ex .lf-next", wait=250)
        shot("vpravy-kinets"); chk("усі вправи в прогресі", "зроблено 13 з 16" in g.inner_text(".sp-e"), g.inner_text(".sp-e"))
        p.tap('nav.tabs [data-t="mission"]', wait=900); shot("maisternia"); p.tap('nav.tabs [data-t="res"]'); p.tap("#finish", wait=700); g.evaluate("scrollTo(0,0)"); shot("rezultat")
        r = g.inner_text("#p-res"); chk("у результаті є помилки, найдовша серія й час", all(x in r.lower() for x in ("помилок", "найдовша серія", "час")) and int(g.inner_text("#spBest")) >= 5, g.inner_text("#spBest"))
        ov = g.evaluate("document.documentElement.scrollWidth-innerWidth"); chk("сторінка не ширша за екран", ov <= 0, ov); chk("без помилок", not E, E)
    g = b.new_context(viewport={"width": 820, "height": 700}, color_scheme="dark", service_workers="block").new_page(); g.goto(B + URL); g.wait_for_function("window.__SP"); g.wait_for_timeout(600); g.click(".lf-go"); g.wait_for_timeout(300)
    lum = g.evaluate("()=>['nav.tabs [aria-selected=true]','.sp-e','#hudXp','.lf-n.on','.q'].map(s=>{const m=getComputedStyle(document.querySelector(s)).color.match(/[\\d.]+/g).map(Number);return [s,(m[0]+m[1]+m[2])/3]})")
    dk = [x for x in lum if x[1] < 120]; print("❌ темний вигляд: текст не читається" if dk else "✅ темний вигляд: текст видно", dk or ""); bad += [str(x) for x in dk]
    b.close()
print("ГОТОВО" if not bad else f"Не пройшло: {len(bad)}"); sys.exit(1 if bad else 0)
