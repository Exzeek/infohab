"""Тимчасово: перевірка живого сайту після викладки — версія sw, порожні файли (у мережі й у кеші sw), середовища на телефоні й комп'ютері."""
import json, os, re, sys, pathlib
from playwright.sync_api import sync_playwright
BASE = "https://urokinfo.com.ua"; OUT = sys.argv[1]; os.makedirs(OUT, exist_ok=True)
R = pathlib.Path(".")
sw = (R / "sw.js").read_text(encoding="utf-8")
V = re.search(r'const V="([^"]+)"', sw).group(1)
paths = set()
for n in ("CORE", "ENV"):
    m = re.search(n + r"=(\[[^\]]*\])", sw)
    if m: paths.update(json.loads(m.group(1)))
for f in R.glob("seredovyshcha/*/index.html"): paths.add("/" + str(f.parent) + "/")
paths |= {"/seredovyshcha/kit.css", "/seredovyshcha/kit.js", "/seredovyshcha/office-m.js", "/barvynka/", "/barvynka/app.js", "/barvynka/core.js", "/barvynka/storinky.js", "/ferma/", "/kosmos/"}
def local(p):
    p = p.split("?")[0].lstrip("/"); f = R / p
    return R / p / "index.html" if (p == "" or p.endswith("/")) else f
res = {"V_expected": V, "bad": [], "checked": 0}
with sync_playwright() as pw:
    b = pw.chromium.launch()
    rq = pw.request.new_context()
    for i in range(40):
        live = rq.get(BASE + "/sw.js?nc=%d" % i).text()
        lv = re.search(r'const V="([^"]+)"', live); lv = lv and lv.group(1)
        if lv == V: break
        import time; time.sleep(15)
    res["V_live"] = lv
    for p in sorted(paths):
        f = local(p)
        try:
            r = rq.get(BASE + p + ("&" if "?" in p else "?") + "nc=1")
            n = len(r.body())
            exp = f.stat().st_size if f.is_file() else None
            res["checked"] += 1
            if r.status != 200 or n == 0 or (exp is not None and n != exp):
                res["bad"].append([p, r.status, n, exp])
        except Exception as e:
            res["bad"].append([p, "err", str(e)[:120]])
    # кеш service worker у справжньому браузері
    ctx = b.new_context(viewport={"width": 412, "height": 915}, is_mobile=True, has_touch=True, device_scale_factor=2)
    pg = ctx.new_page(); pg.goto(BASE + "/", wait_until="load"); pg.wait_for_timeout(8000)
    pg.goto(BASE + "/seredovyshcha/dokument/", wait_until="load"); pg.wait_for_timeout(5000)
    res["swCache"] = pg.evaluate("""async()=>{const out={};for(const k of await caches.keys()){const c=await caches.open(k);const ks=await c.keys();const z=[];for(const q of ks){const r=await c.match(q);const b=await r.clone().arrayBuffer();if(b.byteLength===0)z.push(q.url)}out[k]={n:ks.length,empty:z}}return out}""")
    ctx.close()
    for tag, w, h, mob in [("tel", 412, 915, True), ("pk", 1366, 768, False)]:
        for s in ["dokument", "tablytsi", "fotolab"]:
            c = b.new_context(viewport={"width": w, "height": h}, is_mobile=mob, has_touch=mob, device_scale_factor=2 if mob else 1, locale="uk-UA")
            pg = c.new_page(); errs = []
            pg.on("pageerror", lambda e: errs.append(str(e)[:200]))
            pg.goto(BASE + f"/seredovyshcha/{s}/", wait_until="load"); pg.wait_for_timeout(3000)
            pg.keyboard.press("Escape")
            info = pg.evaluate("""()=>({envt:!!document.querySelector('section.envt details'),open:!!document.querySelector('section.envt details[open]'),main:!!document.querySelector('.k-main'),tasks:document.querySelectorAll('.k-tasks li').length,stick:(document.querySelector('.stick')||{}).offsetHeight||0})""")
            info["errors"] = errs
            res[f"{s}|{tag}"] = info
            pg.screenshot(path=f"{OUT}/{s}-{tag}.png")
            c.close()
        c = b.new_context(viewport={"width": w, "height": h}, is_mobile=mob, has_touch=mob, device_scale_factor=2 if mob else 1)
        pg = c.new_page(); errs = []; pg.on("pageerror", lambda e: errs.append(str(e)[:200]))
        pg.goto(BASE + "/barvynka/", wait_until="load"); pg.wait_for_timeout(3000)
        res[f"barvynka|{tag}"] = {"errors": errs, "title": pg.title()}
        pg.screenshot(path=f"{OUT}/barvynka-{tag}.png"); c.close()
    b.close()
json.dump(res, open(f"{OUT}/live.json", "w"), ensure_ascii=False, indent=1)
print(json.dumps({k: v for k, v in res.items() if k != "swCache"}, ensure_ascii=False)[:3000])
