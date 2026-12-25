#!/usr/bin/env python3
"""Кнопки за краєм екрана. Відкриває кожну вправу уроків 2-4 класу, інші уроки, середовища й головні сторінки
на ширині телефона (360) і планшета (800) і шукає кнопки, поля й клавіші, до яких не дотягтися: за лівим чи правим
краєм, без прокрутки вбік. Привід: екранна клавіатура, вдвічі ширша за телефон (лист учня, 24.12.2026).
Запуск: python3 tools/krai_test.py [http://localhost:8765] [--w=360,800] [--only=рядок_адреси] [--par=6]
Код виходу 1, якщо щось за краєм. CHROMIUM=/шлях — свій браузер."""
import asyncio, glob, os, sys
from playwright.async_api import async_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
opt = dict(a[2:].split("=", 1) for a in sys.argv[1:] if a.startswith("--") and "=" in a)
BASE = next((a for a in sys.argv[1:] if not a.startswith("--")), "http://localhost:8765").rstrip("/")
WS = [int(x) for x in opt.get("w", "360,800").split(",")]
PAR = int(opt.get("par", "6"))
H = {360: 654, 800: 1180}

FIND = r"""()=>{const W=document.documentElement.clientWidth,bad=[];
for(const e of document.querySelectorAll('button,a[href],input,select,textarea,[role=button],[role=tab],.key,.chip,.opt')){
 const r=e.getBoundingClientRect();if(r.width<8||r.height<8)continue;
 const st=getComputedStyle(e);if(st.visibility==='hidden'||st.pointerEvents==='none'||+st.opacity<.05)continue;
 if(e.closest('[aria-hidden=true],[inert],[hidden]')||r.right<-300)continue;
 if(r.bottom<0&&st.position!=='static')continue;
 let L=0,R=W,skip=false;
 for(let p=e;p&&p!==document.documentElement;p=p.parentElement){const s=getComputedStyle(p);if(+s.opacity<.05){skip=true;break}
  if(p===e)continue;
  if(/(auto|scroll)/.test(s.overflowX)&&p.scrollWidth>p.clientWidth+2&&p!==document.body){skip=true;break}
  if(s.overflowX!=='visible'&&p!==document.body){const q=p.getBoundingClientRect();if(q.width<4||q.height<4){skip=true;break} /* згорнута панель */L=Math.max(L,q.left);R=Math.min(R,q.right)}
  if(s.position==='fixed')break}
 if(skip)continue;
 const vis=Math.max(0,Math.min(r.right,R)-Math.max(r.left,L));
 if(vis<Math.min(r.width,W)*.75)bad.push((e.dataset.k||e.textContent||e.id||e.className||e.tagName).toString().trim().replace(/\s+/g,' ').slice(0,24))}
return bad}"""

def pages():
    """Уроки 2-4 класу (усі вправи), решта уроків (кожна вкладка), середовища й сторінки сайту."""
    out = [("st", "/" + os.path.relpath(f, ROOT)) for f in sorted(glob.glob(ROOT + "/a/*/t[0-9][0-9].html"))]
    out += [("tab", "/a/%s/" % os.path.basename(os.path.dirname(f))) for f in sorted(glob.glob(ROOT + "/a/*/index.html"))]
    out += [("tab", "/seredovyshcha/%s/" % os.path.basename(os.path.dirname(f))) for f in sorted(glob.glob(ROOT + "/seredovyshcha/*/index.html"))]
    out += [("tab", u) for u in ("/", "/skrynia/", "/progres/", "/klas/", "/start/", "/vse/", "/kvesty/", "/seredovyshcha/", "/vchyteliu/", "/ktp/", "/kontrolna/", "/tyzhden/", "/galereia/", "/barvynka/", "/rozmalovky/", "/chytannia/")]
    only = opt.get("only")
    return [p for p in out if not only or any(x in p[1] for x in only.split(","))]

async def one(ctx, kind, url, w, res):
    pg = await ctx.new_page()
    async def look(where):
        await pg.wait_for_timeout(120)
        bad = await pg.evaluate(FIND)
        if bad:  # рухоме (кульки, що летять) не рахуємо: дивимось ще раз
            await pg.wait_for_timeout(500)
            again = await pg.evaluate(FIND)
            bad = [b for b in bad if b in again]
        if bad:
            res.append((w, url, where, bad))
    if kind == "st":  # openStage закрита в модулі сторінки: виводимо її назовні лише в тесті
        async def patch(r):
            t = open(ROOT + url, encoding="utf-8").read().replace("\nintro();\n})();", "\nwindow.__open=openStage;intro();\n})();")
            await r.fulfill(body=t, content_type="text/html; charset=utf-8")
        await pg.route(BASE + url, patch)
    try:
        await pg.goto(BASE + url, wait_until="domcontentloaded", timeout=30000)
        await pg.wait_for_timeout(350)
        if kind == "st":
            n = await pg.evaluate("window.G&&G.stages&&window.__open?G.stages.length:0")
            if not n:
                res.append((w, url, "вправи не відкрились", ["?"]))
            for i in range(n):
                t = await pg.evaluate("i=>{__open(i);return G.stages[i].type}", i)
                await look("вправа %d (%s)" % (i + 1, t))
        else:
            await look("перший екран")
            # 🎒 у шапці середовища видно одразу: рядок гортається вбік, тож пошук вище його не бачить (25.12.2026)
            if "/seredovyshcha/" in url and not await pg.evaluate("()=>{const b=document.querySelector('#kSkrB');if(!b)return true;const r=b.getBoundingClientRect();return r.left>=0&&r.right<=innerWidth&&r.top>=0&&r.bottom<=innerHeight}"):
                res.append((w, url, "шапка", ["🎒 Мій рюкзак за краєм"]))
            n = await pg.locator("[role=tab]:visible").count()
            for i in range(min(n, 10)):
                try:
                    await pg.locator("[role=tab]:visible").nth(i).click(timeout=1500, force=True)
                except Exception:
                    continue
                await look("вкладка %d" % (i + 1))
    except Exception as e:
        print("  ?", w, url, str(e).split("\n")[0][:110])
    await pg.close()

async def main():
    todo, res = pages(), []
    async with async_playwright() as p:
        kw = {"executable_path": os.environ["CHROMIUM"], "args": ["--no-sandbox", "--headless=shell"]} if os.environ.get("CHROMIUM") else {}
        b = await p.chromium.launch(**kw)
        for w in WS:
            q = asyncio.Queue()
            for x in todo:
                q.put_nowait(x)
            async def work():
                ctx = await b.new_context(viewport={"width": w, "height": H.get(w, 800)}, is_mobile=True, has_touch=True, locale="uk-UA", reduced_motion="reduce", service_workers="block")
                await ctx.route(lambda u: not u.startswith(BASE), lambda r: r.abort())
                while not q.empty():
                    k, u = q.get_nowait()
                    await one(ctx, k, u, w, res)
                await ctx.close()
            await asyncio.gather(*[work() for _ in range(PAR)])
        await b.close()
    for w, u, where, bad in sorted(res):
        print("❌ %d px %s · %s: %d за краєм: %s" % (w, u, where, len(bad), " | ".join(bad[:8])))
    print("Кнопки за краєм: перевірено %d сторінок на %s px, проблем %d" % (len(todo), "/".join(map(str, WS)), len(res)))
    sys.exit(1 if res else 0)

asyncio.run(main())
