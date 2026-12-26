#!/usr/bin/env python3
"""«Стежка Піксика»: увесь день від «▶» до ракети в рюкзаку, справжніми дотиками (телефон, телефон на боці, планшет) і мишкою (ПК).
У кожній справі спершу навмисна помилка, потім правильно. Перевіряє: цілі від 44 px (головні від 60), нічого за краєм, закрита справа не відкривається,
прогрес лишається після перезавантаження, складність росте, поворот екрана не губить коло, усі озвучені фрази мають файли.
Запуск: python3 tools/stezhka_test.py [http://localhost:8765] [tel|bik|plan|pk]   CHROME_PATH=/шлях, SHOTS=тека"""
import json, os, re, sys, time
from concurrent.futures import ProcessPoolExecutor
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BASE = next((a for a in sys.argv[1:] if a.startswith("http")), "http://localhost:8765")
VP = {"tel": (360, 654, True), "bik": (654, 360, True), "plan": (820, 1180, True), "pk": (1366, 768, False)}
SHOTS = os.environ.get("SHOTS")

COL = ["#fa5252", "#ff922b", "#ffd43b", "#51cf66", "#4dabf7", "#7048e8"]

def files():
    js = open(ROOT + "/stezhka/stezhka.js", encoding="utf8").read(); fr = json.loads(re.search(r"window\.FR=(\{.*\});", open(ROOT + "/stezhka/frazy.js", encoding="utf8").read())[1]); bad = []
    for k in fr:
        f = f"{ROOT}/stezhka/zvuk/{k}.mp3"
        if not os.path.exists(f) or os.path.getsize(f) < 1500: bad.append("немає запису " + k)
        if not re.search(r"\b" + re.escape(re.sub(r"\d$", "", k)), js): bad.append("фраза без ужитку " + k)
    for k in re.findall(r'(?:say|c\.ask|c\.bad)\("([a-zA-Z0-9]+)"', js):
        if k not in fr and k + "1" not in fr: bad.append("немає фрази " + k)
    return bad

def run(name):
    from playwright.sync_api import sync_playwright
    W, H, touch = VP[name]; log = []; t0 = time.time()
    def need(ok, msg):
        if not ok: raise AssertionError(msg)
    with sync_playwright() as p:
        ch = os.environ.get("CHROME_PATH"); b = p.chromium.launch(executable_path=ch, args=["--no-sandbox"] if ch else [])
        x = b.new_context(viewport={"width": W, "height": H}, has_touch=touch, is_mobile=touch); g = x.new_page(); err = []
        g.on("pageerror", lambda e: err.append(str(e)))
        g.route("**/zvuk/*.mp3*", lambda r: r.abort())   # без звуку фрази минають одразу, тож прохід швидкий; файли перевіряє files()
        cdp = x.new_cdp_session(g) if touch else None
        def box(sel, big=44):
            t = time.time()
            while True:
                r = g.evaluate("""([s])=>{const e=[...document.querySelectorAll(s)].find(e=>!e.hidden&&!e.disabled&&!e.classList.contains('pop')&&getComputedStyle(e).visibility!=='hidden'&&getComputedStyle(e).opacity>.1);if(!e)return null;const r=e.getBoundingClientRect(),X=r.left+r.width/2,Y=r.top+r.height/2,t=document.elementFromPoint(X,Y);return{x:X,y:Y,w:r.width,h:r.height,l:r.left,t:r.top,r:r.right,b:r.bottom,hit:!!t&&(t===e||e.contains(t)||t.contains(e)),by:t&&(t.id||t.className||t.tagName)+''}}""", [sel])
                if r and r["hit"]: break
                need(time.time() - t < 12, f"{sel}: {'закрито: ' + r['by'] if r else 'немає на екрані'}"); g.wait_for_timeout(60)
            need(min(r["w"], r["h"]) >= big - .6, f"{sel}: замала ціль {r['w']:.0f}×{r['h']:.0f}"); need(r["l"] >= -8 and r["t"] >= -8 and r["r"] <= W + 8 and r["b"] <= H + 8, f"{sel}: за краєм {r}")
            return r
        def tap(sel, big=44, wait=60):
            r = box(sel, big); (g.touchscreen.tap if touch else g.mouse.click)(r["x"], r["y"]); g.wait_for_timeout(wait)
        def drag(a, to):
            r = box(a, 44); q = g.evaluate("s=>{const r=document.querySelector(s).getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]}", to) if isinstance(to, str) else to
            P = [(r["x"] + (q[0] - r["x"]) * i / 6, r["y"] + (q[1] - r["y"]) * i / 6) for i in range(7)]
            if touch:
                for i, (X, Y) in enumerate(P): cdp.send("Input.dispatchTouchEvent", {"type": "touchMove" if i else "touchStart", "touchPoints": [{"x": X, "y": Y}]}); g.wait_for_timeout(12)
                g.wait_for_timeout(120)   # різкий змах без паузи браузер вважає гортанням і пропускає наступний дотик на будь-якій сторінці
                cdp.send("Input.dispatchTouchEvent", {"type": "touchEnd", "touchPoints": []})
            else:
                g.mouse.move(*P[0]); g.mouse.down(); [g.mouse.move(*q) for q in P[1:]]; g.mouse.up()
            g.wait_for_timeout(60)
        def shot(n):
            if SHOTS: os.makedirs(SHOTS, exist_ok=True); g.screenshot(path=f"{SHOTS}/{name}-{n}.png")
        rnd = lambda: g.evaluate("STZH.c?STZH.c.r:-1")
        def next_round(r): g.wait_for_function("r=>!STZH.c||STZH.c.r>r", arg=r, timeout=15000); g.wait_for_timeout(80)
        n = lambda: g.evaluate("STZH.S.n")
        def inside():
            o = g.evaluate("()=>[...document.querySelectorAll('#ar button')].filter(e=>!e.hidden).map(e=>e.getBoundingClientRect()).filter(r=>r.left<-2||r.top<-2||r.right>innerWidth+2||r.bottom>innerHeight+2).length"); need(o == 0, f"за краєм {o} кнопок")
        def t_bat(r):
            inside(); r == 0 and tap("#ar [data-k=ball]", 60); k = g.locator("#ar [data-k=bat]").count()
            for _ in range(k): tap("#ar [data-k=bat]:not(.pop)", 60)
        def t_rak(r):
            inside(); f = g.evaluate("document.querySelector('#ar .b').dataset.p"); wrong = "vohon" if f in ("nis", "vikno") else "nis"
            drag("#ar .b", f"[data-s={wrong}]"); g.wait_for_timeout(380); need(g.locator(f"#ar .b[data-p={f}]").count() == 1, "деталь стала не на своє місце")
            for i in range(6):
                k = g.evaluate("document.querySelector('#ar .b').dataset.p"); drag("#ar .b", f"[data-s={k}]"); need(g.locator("[data-s]").count() == 5 - i, f"деталь {k} не стала на місце")
        def t_yab(r):
            inside(); own = g.locator("#ar .big").count(); need_n = g.evaluate("+[...document.querySelectorAll('#ar b')].map(e=>e.textContent)[0]||[...document.querySelectorAll('#ar div svg[viewBox=\"0 0 100 100\"]')].filter(e=>e.parentNode.tagName==='DIV').length")
            if own: tap("#ar .big", 60)
            for i in range(need_n):
                m = g.evaluate("()=>{const r=document.querySelector('#ar>div').getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]}"); drag("#ar .b:not([style*='opacity'])", m) if i % 2 == 0 else tap("#ar .b:not([style*='opacity'])", 48); g.wait_for_timeout(420)
            if own: tap("#ar .big", 60)
        def t_key(r):
            inside(); t = "СТАРТ"[r]
            if r == 0: g.evaluate("t=>{const b=[...document.querySelectorAll('.key')].find(b=>b.dataset.l!==t);b.id='wr'}", t); tap("#wr", 60)
            if name == "pk" and r in (1, 2): g.keyboard.press({1: "KeyN", 2: "KeyF"}[r]); g.wait_for_timeout(60)
            else: tap(f".key[data-l='{t}']", 60)
        def t_str(r):
            inside(); s = g.evaluate("STZH.c.sol()"); tap(f"#ar [data-d={s[0]}]", 44)
            if r == 0: tap("#ar .big", 60); g.wait_for_timeout(900); need(g.locator("#ar .st.f").count() == 1, "після невдалої спроби зникли стрілки")
            for d in s[1:]: tap(f"#ar [data-d={d}]", 44)
            shot(f"5-{r}"); tap("#ar .big", 60)
        def t_voh(r):
            inside(); r == 0 and tap("#ar [data-o='0']", 60); tap("#ar [data-o='1']", 60)
        def t_far(r):
            inside()
            for i, k in enumerate(["korpus", "nis", "vikno", "kryloL", "kryloR", "vohon"]): tap(f"#ar [data-c='{COL[i]}']", 44); tap(f"#ar [data-p={k}]", 20)
            shot("7"); tap("#ar .big", 60)
        T = [t_bat, t_rak, t_yab, t_key, t_str, t_voh, t_far]
        try:
            step = "початок"; g.goto(BASE + "/stezhka/"); g.wait_for_timeout(400); shot("0"); tap("#go"); need(g.locator("#go").count() == 0, "▶ не спрацювала")
            tap(".nd[data-i='3']", 60); need(g.evaluate("document.querySelector('#task').hidden"), "закрита справа відкрилась")
            for i, f in enumerate(T):
                step = f"справа {i + 1}"; tap(f".nd[data-i='{i}']", 60); g.wait_for_timeout(350); R = [3, 1, 3, 5, 3, 3, 1][i]
                if i == 2 and name == "tel":   # поворот телефона посеред справи: коло починається знову й проходиться
                    g.set_viewport_size({"width": H, "height": W}); g.wait_for_timeout(700); g.set_viewport_size({"width": W, "height": H}); g.wait_for_timeout(700)
                for r in range(R): need(rnd() == r, f"коло {r + 1}: на екрані {rnd()}"); shot(f"{i + 1}-{r}") if r == 0 else None; f(r); next_round(r) if r < R - 1 else None
                g.wait_for_function("i=>STZH.S.n>i", arg=i, timeout=15000)
                if i == 2: g.wait_for_selector("#map:not([hidden])"); g.reload(); g.wait_for_timeout(400); need(n() == 3, "прогрес не зберігся"); tap("#go")
            step = "політ"; g.wait_for_timeout(1500); shot("8"); g.wait_for_selector("#zn", timeout=30000); g.wait_for_timeout(1200); shot("9")
            it = g.evaluate("SKR.list({kind:'item'}).then(L=>L.map(x=>x.name))"); need(it == ["Ракета Піксика"], f"у рюкзаку {it}")
            lv = g.evaluate("STZH.S.lv"); need(max(lv.values()) == 2, f"складність не росте {lv}")
            step = "дорослим"; tap("#dor"); shot("d"); g.evaluate("document.querySelector('#dOk').scrollIntoView({block:'end'})"); tap("#dOk"); tap("#zn", 60); need(n() == 0, "«почати спочатку» не працює"); need(not err, f"помилки сторінки {err[:3]}")
            return f"✅ {name}: сім справ, політ і рюкзак, {time.time() - t0:.0f} с"
        except Exception as e:
            try: g.screenshot(path=f"/tmp/stezhka-{name}.png")
            except Exception: pass
            return f"❌ {name}, {step}: {str(e)[:300]} {err[:2]}"

if __name__ == "__main__":
    F = files(); L = [a for a in sys.argv[1:] if a in VP] or list(VP)
    with ProcessPoolExecutor(4) as ex: R = list(ex.map(run, L))
    print("\n".join(F + R)); sys.exit(1 if F or any(r[0] == "❌" for r in R) else 0)
