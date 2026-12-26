#!/usr/bin/env python3
"""☝️ Майстерні уроків під справжнім пальцем: python3 tools/palets_test.py [адреса] [360x654|740x340|412x780] [частина/усього | id,id…]
Дотикові події з рухом і прокручуванням сторінки (CDP), а не миша. На кожному етапі кожної майстерні з блоками чи стрічкою речей:
сцена, стрічка й ▶ на екрані разом; дотик ставить блок; рух угору зі стрічки переносить його в програму; рух убік гортає стрічку;
рух по блоках програми гортає сторінку й нічого не псує; блок із довгої програми за ⠿ сам прогортує вікно біля краю; ↑ ↓ ✕ від 44 px працюють."""
import os, re, sys, json, glob
from playwright.sync_api import sync_playwright
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BASE = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:8765"
W, H = map(int, (sys.argv[2] if len(sys.argv) > 2 else "360x654").split("x")); LAND = W > H
PART = sys.argv[3] if len(sys.argv) > 3 else "0/1"
ids = sorted(os.path.basename(os.path.dirname(f)) for f in glob.glob(R + "/a/*/index.html") if "maisternia.js" in open(f, encoding="utf-8").read())
if "/" in PART: a, n = map(int, PART.split("/")); ids = ids[a::n]
else: ids = PART.split(",")
bad = []; cnt = {"майстерень": 0, "етапів": 0, "з блоками": 0, "зі стрічкою речей": 0}
JS = r"""()=>{const v=e=>e&&e.offsetParent&&!e.hidden?e:null,r=s=>{const e=v(document.querySelector(s));if(!e)return null;const b=e.getBoundingClientRect();return [b.left,b.top,b.width,b.height].map(Math.round)};
 return {l:r('.ms-l'),bank:r('.ms-edb>.ms-bank')||r('.ms-bank')||r('.ms-act'),strip:r('.ms-strip'),scr:r('.ms-edb .ms-scrw'),act:r('.ms-act'),y:Math.round(scrollY),max:document.documentElement.scrollHeight-innerHeight,w:document.documentElement.scrollWidth-innerWidth,
 n:document.querySelectorAll('.ms-scr [data-k]').length,order:[...document.querySelectorAll('.ms-scr [data-k]')].map(e=>e.dataset.k).join(),once:!!document.querySelector('.ms-scr.ms-num-l'),fix:!document.querySelector('.ms-grip')&&[...document.querySelectorAll('.ms-scr [data-k]')].some(e=>!e.querySelector('.ms-kids,.ms-grip')&&!/^[^а-яіїєґ]*коли/i.test(e.innerText.trim())&&e.getBoundingClientRect().left>=e.parentNode.getBoundingClientRect().left-3),lines:document.querySelectorAll('.ms-scr [data-k]').length,
 sl:(document.querySelector('.ms-strip')||{}).scrollLeft,sw:(e=>e?e.scrollWidth-e.clientWidth:0)(document.querySelector('.ms-strip')),items:[...document.querySelectorAll('.ms-strip>*')].filter(e=>v(e)&&!/^[^а-яіїєґ]*коли/i.test(e.innerText.trim())).map(e=>{const b=e.getBoundingClientRect();return [Math.round(b.left),Math.round(b.top),Math.round(b.width),Math.round(b.height)]}),
 tl:[...document.querySelectorAll('.ms-tl button')].filter(v).map(e=>{const b=e.getBoundingClientRect();return [b.left,b.top,b.width,b.height].map(Math.round)}),pick:!!document.querySelector('.ms-strip [aria-pressed=true]'),err:(window.__LS&&__LS.S.m.errors)||0}}"""
with sync_playwright() as p:
    ch = os.environ.get("CHROMIUM"); b = p.chromium.launch(**({"executable_path": ch, "args": ["--no-sandbox", "--headless=shell", "--disable-gpu"]} if ch else {}))
    for id in ids:
        c = b.new_context(viewport={"width": W, "height": H}, has_touch=True, is_mobile=True, service_workers="block", locale="uk-UA"); c.route("**/*", lambda r: r.continue_() if r.request.url.startswith((BASE, "data:", "blob:")) else r.abort()); c.set_default_timeout(8000)
        g = c.new_page(); er = []; g.on("pageerror", lambda e: er.append(str(e)[:160])); s = c.new_cdp_session(g); st = lambda: g.evaluate(JS)
        def ev(t, x=None, y=None): s.send("Input.dispatchTouchEvent", {"type": t, "touchPoints": [] if x is None else [{"x": x, "y": y, "id": 1}]})
        def tap(x, y): ev("touchStart", x, y); g.wait_for_timeout(30); ev("touchEnd"); g.wait_for_timeout(110)
        def move(x, y, X, Y, stay=0, n=9):
            ev("touchStart", x, y)
            for i in range(1, n + 1): ev("touchMove", x + (X - x) * i / n, y + (Y - y) * i / n); g.wait_for_timeout(14)
            for i in range(stay // 50): ev("touchMove", X + i % 2, Y); g.wait_for_timeout(50)
            ev("touchEnd"); g.wait_for_timeout(160)
        try:
            g.goto(f"{BASE}/a/{id}/index.html", wait_until="domcontentloaded"); g.wait_for_function("window.MISSION&&window.__LS&&document.querySelector('.ms')"); g.wait_for_timeout(300)
            g.evaluate("()=>{MAIST.k=4;document.querySelectorAll('dialog[open]').forEach(d=>d.close())}"); g.evaluate("document.querySelector('nav.tabs [data-t=mission]').click()"); g.wait_for_timeout(350)
            cnt["майстерень"] += 1; title = g.title().split("|")[0].strip()[:46]
            was = set()
            for et in range(1, 10):
                cur = g.evaluate("()=>[...document.querySelectorAll('.ms-steps .ms-st')].findIndex(e=>e.classList.contains('cur'))")
                if cur in was: break
                was.add(cur); et = cur + 1
                if not g.locator(".ms-skip").count() or not g.locator(".ms-skip").first.is_visible(): break
                cnt["етапів"] += 1; q = lambda t: bad.append(f"{id} «{title}», етап {et}: {t}")
                z = st()
                if z["w"] > 0: q(f"сторінка ширша за екран на {z['w']}")
                if z["l"] and (z["l"][1] < -3 or z["l"][1] + z["l"][3] > H + (8 if LAND else 0)): q(f"сцена не на екрані {z['l']}")
                o = g.evaluate("()=>[...document.querySelectorAll('.ms-r .ms-dg')].filter(e=>e.offsetParent&&!e.closest('.ms-strip,.ms-scr,.ms-l')).map(e=>e.className+' '+e.innerText.slice(0,20))")
                if o: cnt["речі поза стрічкою"] = cnt.get("речі поза стрічкою", 0) + 1; print("  поза стрічкою:", id, et, o[:3], flush=True)
                if z["strip"] and z["items"]:
                    if z["bank"][1] + z["bank"][3] > H + 2 or z["act"] and z["act"][1] + z["act"][3] > H + 2: q(f"стрічка чи ▶ нижче екрана: {z['bank']} {z['act']}")
                    if not LAND and z["bank"][1] - z["l"][1] - z["l"][3] < 60: q(f"між сценою і стрічкою лише {z['bank'][1]-z['l'][1]-z['l'][3]} px")
                    if min(i[3] for i in z["items"]) < 44: q(f"блок у стрічці нижчий за 44 px: {min(i[3] for i in z['items'])}")
                    vis = [i for i in z["items"] if i[0] >= 0 and i[0] + min(i[2], 60) < z["strip"][0] + z["strip"][2]]; f = vis[0]; X, Y = f[0] + min(f[2] // 2, 40), f[1] + f[3] - 9
                    if z["sw"] > 30:
                        a = z["strip"]; move(a[0] + a[2] - 20, Y, a[0] + 24, Y); k = st()
                        if k["sl"] <= 0: q("стрічка не гортається пальцем убік")
                        if k["n"] != z["n"]: q("гортання стрічки поставило блок")
                        g.wait_for_timeout(700); g.evaluate("document.querySelector('.ms-strip').scrollLeft=0"); g.wait_for_timeout(250)
                    if z["scr"] and z["fix"]:
                        # лагодження: торкнись зламаного блока, а тоді запасного — і він стане на його місце
                        cnt["з блоками"] += 1; top = 0 if LAND else z["l"][1] + z["l"][3]; F = "[...document.querySelectorAll('.ms-scr [data-k]')].filter(e=>!e.querySelector('.ms-kids')&&!/^[^а-яіїєґ]*коли/i.test(e.innerText.trim()))[0]"
                        r = g.evaluate("([t,b])=>{const e=" + F + ".querySelector('.ms-row');scrollBy(0,e.getBoundingClientRect().top-(t+b)/2+20);const r=e.getBoundingClientRect();return [r.left+34,r.top+9]}", [top, z["bank"][1]]); g.wait_for_timeout(150); tap(*r); o = st()["order"]; k = st(); i = k["items"][0]; tap(i[0] + 24, i[1] + i[3] - 9); k = st()
                        if k["n"] != z["n"] or k["order"] == o: q("запасний блок не став на місце вибраного")
                    elif z["scr"]:
                        cnt["з блоками"] += 1; n0 = z["n"]; tap(X, Y); k = st()
                        if k["n"] != n0 + 1: q(f"дотик не поставив блок ({n0}→{k['n']})")
                        top = 0 if LAND else k["l"][1] + k["l"][3]; seen = min(k["bank"][1], k["scr"][1] + k["scr"][3]) - max(top, k["scr"][1])
                        if seen < min(70, k["scr"][3]): q(f"після дотику програму видно лише на {seen} px")
                        if k["items"]:
                            i = k["items"][0]; m = (max(top, k["scr"][1]) + min(k["bank"][1], k["scr"][1] + k["scr"][3])) / 2; tx = k["scr"][0] + k["scr"][2] / 2; move(i[0] + 30, i[1] + i[3] - 9, tx, m + 14); k2 = st()
                            if k2["n"] != k["n"] + 1: q(f"рух зі стрічки вгору не поставив блок ({k['n']}→{k2['n']})")
                            k = k2
                        if not k["once"] and not k["fix"] and k["items"]:
                            # блок лягає саме туди, де риска «наступний блок ляже сюди»
                            w = g.evaluate("()=>{const i=document.querySelector('.ms-ins.at');if(!i){const c=document.querySelector('.ms-b.on>.ms-kids>.ms-nil');return c?['',c.parentNode.dataset.o]:null}const p=i.previousElementSibling;return [p?p.dataset.k||'':'',i.parentNode.dataset.o||'0']}"); i = k["items"][0]; old = set(k["order"].split(",")); tap(i[0] + min(i[2] // 2, 40), i[1] + i[3] - 9); k = st(); new = [x for x in k["order"].split(",") if x not in old]
                            if not w: q("не видно, куди ляже наступний блок")
                            elif len(new) != 1 or g.evaluate("k=>{const e=document.querySelector('.ms-scr [data-k=\"'+k+'\"]'),p=e.previousElementSibling;return [p?p.dataset.k||'':'',e.parentNode.dataset.o||'0']}", new[0]) != w: q(f"блок ліг не туди, куди показувала риска ({w}, {new})")
                        for _ in range(5):
                            if k["items"] and k["n"] < 9: i = k["items"][0]; tap(i[0] + min(i[2] // 2, 40), i[1] + i[3] - 9); k = st()
                        if k["scr"][3] > k["bank"][1] - top + 60:
                            g.evaluate("t=>scrollBy(0,document.querySelector('.ms-edb .ms-scrw').getBoundingClientRect().top-t-10)", top); g.wait_for_timeout(120); k = st(); x = k["scr"][0] + k["scr"][2] - 30; move(x, k["bank"][1] - 16, x, top + 30, n=8); g.wait_for_timeout(250); k2 = st()
                            if abs(k2["y"] - k["y"]) < 20: q(f"палець по блоках не гортає сторінку ({k['y']}→{k2['y']})")
                            if k2["order"] != k["order"]: q("гортання по блоках змінило програму")
                            if not k["fix"] and k["n"] > 5:
                                g.evaluate("t=>scrollBy(0,document.querySelector('.ms-edb .ms-scrw').getBoundingClientRect().top-t-10)", top); g.wait_for_timeout(120); k = st()
                                r = g.evaluate("([t,b])=>{const e=[...document.querySelectorAll('.ms-scr [data-k]')].slice(0,-1).filter(l=>!l.querySelector('.ms-kids')).map(l=>l.querySelector('.ms-grip')).filter(Boolean).map(e=>e.getBoundingClientRect()).find(r=>r.top>t&&r.bottom<b);return e&&[e.left+e.width/2,e.top+e.height/2]}", [top, k["bank"][1]])
                                if r:
                                    move(r[0], r[1], r[0] + 8, k["bank"][1] - 12, stay=900); k2 = st()
                                    if k2["y"] <= k["y"] + 20: q(f"біля краю програма сама не гортається ({k['y']}→{k2['y']})")
                                    if k2["n"] != k["n"]: q("перетягування загубило блок")
                                    if k2["order"] == k["order"]: q("блок за ⠿ не перемістився")
                        g.evaluate("([t,b])=>{const e=(document.querySelector('.ms-scr .ms-tl')||[...document.querySelectorAll('.ms-scr [data-k]>.ms-row')].filter((e,i,a)=>e.querySelector('.ms-grip')||!a.some(x=>x.querySelector('.ms-grip'))).at(-1)).getBoundingClientRect();scrollBy(0,e.top-(t+b)/2+20)}", [top, st()["bank"][1]]); g.wait_for_timeout(120); k = st()
                        if not k["tl"]:
                            r = g.evaluate("()=>{const e=[...document.querySelectorAll('.ms-scr [data-k]>.ms-row')].filter((e,i,a)=>e.querySelector('.ms-grip')||!a.some(x=>x.querySelector('.ms-grip'))).at(-1).getBoundingClientRect();return [e.left+44,e.top+8]}"); tap(*r); k = st()
                        if not k["tl"]: q("на вибраному блоці немає ↑ ↓ ✕ " + str(g.evaluate("([x,y])=>{const e=document.elementFromPoint(x,y);return [x,y,e&&e.className,(document.activeElement||{}).tagName]}", r)))
                        else:
                            if min(min(t[2], t[3]) for t in k["tl"]) < 44: q(f"кнопка блока менша за 44 px: {k['tl'][0]}")
                            t = [t for t in k["tl"] if top < t[1] and t[1] + t[3] <= k["bank"][1] + 2]
                            if len(t) < 3: q(f"кнопки блока сховані {k['tl'][-3:]}, вікно {top}–{k['bank'][1]}")
                            else:
                                t = t[-1]; tap(t[0] + 22, t[1] + 22); k2 = st()
                                if k2["n"] >= k["n"]: q(f"✕ не прибрав блок ({k['n']}→{k2['n']})")
                    else:
                        cnt["зі стрічкою речей"] += 1; tap(X, Y)
                        if not st()["pick"] and st()["items"] == z["items"]: q("дотик не вибрав річ")
                if er: q("помилка: " + er[0]); er.clear()
                [(g.evaluate("()=>{const e=document.querySelector('.ms-skip');e&&e.click()}"), g.wait_for_timeout(120)) for _ in range(2)]; g.wait_for_timeout(420)
        except Exception as e: bad.append(f"{id}: рядок {e.__traceback__.tb_lineno}: {str(e)[:200]}")
        c.close()
    b.close()
print(f"{W}×{H}", json.dumps(cnt, ensure_ascii=False)); print("\n".join("❌ " + x for x in bad) or "✅ Усе гаразд")
sys.exit(1 if bad else 0)
