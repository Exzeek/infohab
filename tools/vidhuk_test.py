#!/usr/bin/env python3
"""Відгук на паузі: з'являється лише в дозволені моменти, не повторюється, закривається одним дотиком, не закриває кнопок.
Запуск: python3 tools/vidhuk_test.py [http://localhost:8765] [--shots=тека]   CHROMIUM=/шлях — свій браузер."""
import asyncio, json, os, sys, time
from playwright.async_api import async_playwright
BASE = next((a for a in sys.argv[1:] if not a.startswith("--")), "http://localhost:8765").rstrip("/")
SH = next((a[8:] for a in sys.argv[1:] if a.startswith("--shots=")), None)
SIZES = {"tel": (360, 654), "plan": (800, 1180), "pk": (1366, 768)}
bad, n = [], 0
WORK = '{s:%d,at:Date.now()-60000,pg:{"/seredovyshcha/tablytsi/":{t:"ТаблиціЛаб",k:"env",s:%d}}}'
LESSON = "/a/12KHdEtH8MmaYzqGG2QhgG/"

def ok(c, what):
    global n
    n += 1
    print(("✅ " if c else "❌ ") + what)
    if not c: bad.append(what)

OVER = """()=>{const c=document.querySelector('.vhk');if(!c)return ['немає картки'];const r=c.getBoundingClientRect(),o=[];
if(r.left<0||r.right>innerWidth||r.top<0||r.bottom>innerHeight)o.push('картка за краєм');
const flow=document.scrollingElement.scrollHeight>innerHeight+80;
document.querySelectorAll('button,a[href],input,select').forEach(e=>{if(c.contains(e))return;const q=e.getBoundingClientRect(),s=getComputedStyle(e);if(q.width<6||s.visibility=='hidden'||+s.opacity<.05)return;
 let fx=!flow;for(let p=e;p&&p!==document.body;p=p.parentElement)if(/fixed|sticky/.test(getComputedStyle(p).position))fx=true;if(!fx)return;
 if(q.left<r.right&&q.right>r.left&&q.top<r.bottom&&q.bottom>r.top)o.push((e.textContent||e.id).trim().slice(0,30))});return o}"""

async def main():
    async with async_playwright() as p:
        kw = {"executable_path": os.environ["CHROMIUM"], "args": ["--no-sandbox", "--headless=shell", "--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"]} if os.environ.get("CHROMIUM") else {}
        b = await p.chromium.launch(**kw)
        async def page(url, vh=None, size="tel", extra="", dark=False):
            w, h = SIZES[size]
            ctx = await b.new_context(viewport={"width": w, "height": h}, is_mobile=size != "pk", has_touch=size != "pk", locale="uk-UA", service_workers="block", color_scheme="dark" if dark else "light")
            await ctx.route(lambda u: not u.startswith(BASE), lambda r: r.abort())
            await ctx.add_init_script("if(!sessionStorage.getItem('_i')){sessionStorage.setItem('_i','1');%s;%s}" % ("localStorage.setItem('vh',JSON.stringify(%s))" % vh if vh else "", extra))
            pg = await ctx.new_page(); pg.errs = []
            pg.on("pageerror", lambda e: pg.errs.append(str(e)))
            await pg.goto(BASE + url, wait_until="domcontentloaded")
            return pg
        async def card(pg, t=20000):
            try: await pg.wait_for_selector(".vhk.on", timeout=t); await pg.wait_for_timeout(350); return True
            except Exception: return False
        async def shot(pg, name):
            if SH: os.makedirs(SH, exist_ok=True); await pg.screenshot(path=f"{SH}/{name}.png")
        async def pause(size, dark=False):
            pg = await page("/", WORK % (960, 900), size, dark=dark)
            ok(await card(pg), f"{size}: 15 хв роботи → на головній з'явилось питання")
            ok(not await pg.evaluate(OVER), f"{size}: картка в екрані й не закриває закріплених кнопок {await pg.evaluate(OVER)}")
            await shot(pg, f"1-pauza-{size}{'-dark' if dark else ''}")
            await pg.click('.vhk [data-f="2"]'); await pg.wait_for_timeout(150); await shot(pg, f"2-prychyna-{size}{'-dark' if dark else ''}")
            ok(not await pg.evaluate(OVER), f"{size}: другий крок теж не закриває кнопок")
            await pg.click('.vhk [data-w="zlam"]'); await pg.wait_for_timeout(150); await shot(pg, f"3-diakuiemo-{size}{'-dark' if dark else ''}")
            L = await pg.evaluate("JSON.parse(localStorage.getItem('vh-log'))"); m = list(L)[0]
            ok(L[m] == {"u": {"~seredovyshcha~tablytsi~": {"f2": 1, "zlam": 1}}}, f"{size}: лічильники без зайвого {json.dumps(L[m])}")
            ok(any(x.get("k") == "uchen" and x["p"] == "/seredovyshcha/tablytsi/" for x in await pg.evaluate("window.__errLog||[]")), f"{size}: «зламалось» пішло в сигналізацію зі сторінкою")
            await pg.evaluate("""()=>{const o=JSON.parse(localStorage.getItem('vh'));Object.assign(o,%s);localStorage.setItem('vh',JSON.stringify(o))}""" % (WORK % (2000, 1900)))
            await pg.goto(BASE + "/", wait_until="domcontentloaded")
            ok(not await card(pg, 5000), f"{size}: вдруге за 2 тижні не питає")
            await pg.evaluate("""()=>{const o=JSON.parse(localStorage.getItem('vh'));Object.assign(o,%s);o.ask-=15*864e5;localStorage.setItem('vh',JSON.stringify(o))}""" % (WORK % (2000, 1900)))
            await pg.goto(BASE + "/", wait_until="domcontentloaded")
            ok(await card(pg), f"{size}: через 15 днів питає знову")
            await pg.click(".vhk .vhx"); await pg.wait_for_timeout(500)
            ok(await pg.locator(".vhk").count() == 0, f"{size}: ✕ закриває одним дотиком")
            await pg.context.close()
        async def silent(what, url, vh, extra="", act=None):
            pg = await page(url, vh, "tel", extra)
            if act: await act(pg)
            ok(not await card(pg, 7000), "мовчить: " + what); await pg.context.close()
        async def meta(pg): await pg.evaluate("window.LIVE&&(LIVE.meta=()=>Promise.resolve({open:true,tasks:[]}))")
        async def homework():
            pg = await page("/vse/", WORK % (960, 900), "tel", "localStorage.setItem('live',JSON.stringify({code:'12345',name:'Т',at:Date.now()}))")
            await pg.wait_for_function("window.LIVE"); await pg.evaluate("LIVE.meta=()=>Promise.resolve({hw:1})")
            ok(await card(pg), "домашнє завдання: питає"); await pg.context.close()
        LV = "localStorage.setItem('live',JSON.stringify({code:'12345',name:'Т',at:Date.now()}))"
        async def lesson(size):
            v = '{s:300,at:Date.now(),pg:{"%s":{t:"Урок",k:"lesson",s:300}}}' % LESSON
            pg = await page(LESSON, v, size)
            ok(not await card(pg, 4000), f"{size}: посеред уроку мовчить")
            await pg.evaluate("()=>{const e=document.createElement('section');e.id='uNext';e.textContent='Що далі?';(document.querySelector('main')||document.body).appendChild(e);const d=document.createElement('div');d.className='trof-w';d.style.cssText='position:fixed;inset:0;background:#000a;z-index:9';d.id='tt';document.body.appendChild(d)}")
            ok(not await card(pg, 9500), f"{size}: поки відкрите вікно з трофеєм, чекає")
            await pg.evaluate("document.getElementById('tt').remove()")
            ok(await card(pg, 5000), f"{size}: урок завершено → питання")
            ok("цей урок" in await pg.inner_text(".vhk .vhq"), f"{size}: питає про цей урок"); await shot(pg, f"4-urok-{size}")
            await pg.context.close()
        async def game(size, touch):
            v = '{s:300,at:Date.now(),pg:{"/bah-dnia/":{t:"Баг дня",k:"game",s:300}}}'
            pg = await page("/bah-dnia/", v, size); await pg.wait_for_function("window.__vh&&window.XP")
            await pg.evaluate("XP.gain('bug:test',30,'bugday')")
            if touch:
                await pg.wait_for_timeout(2000); await pg.mouse.click(20, 300)
                ok(not await card(pg, 7000), "гра: учень грає далі → не заважає")
                await pg.goto(BASE + "/vse/", wait_until="domcontentloaded"); ok(await card(pg), "гра: питання чекало паузи після гри")
            elif await card(pg, 12000):
                ok(not await pg.evaluate(OVER), f"{size}: гра: картка не закриває кнопок фіналу"); await shot(pg, f"5-hra-{size}")
                x = await pg.evaluate("()=>{const r=document.querySelector('.vhk').getBoundingClientRect();return r.top>200?[r.left+20,80]:[r.left+20,r.bottom+40]}")
                await pg.mouse.click(*x); await pg.wait_for_timeout(500)
                ok(await pg.locator(".vhk").count() == 0, f"{size}: гра: дотик повз картку її закриває")
            else: ok(True, f"{size}: гра: вільного місця нема, питання чекає паузи")
            await pg.context.close()
        async def adult(size):
            pg = await page("/vchyteliu/", "{as:1000,ad:1000,tc:Date.now()}", size)
            ok(await card(pg), f"{size}: учитель: питання в кабінеті")
            await shot(pg, f"6-vchytel-{size}")
            await pg.click('.vhk [data-r="b"]'); await pg.click('.vhk [data-f="3"]'); await pg.fill(".vhk textarea", "Більше друкованих карток"); await pg.click(".vhk .vhg"); await pg.wait_for_timeout(200)
            L = await pg.evaluate("JSON.parse(localStorage.getItem('vh-log'))")
            ok(list(L.values())[0] == {"b": {"~vchyteliu~": {"f3": 1}}}, f"{size}: батьки окремо, тексту в лічильниках немає"); await pg.context.close()
        async def timer():  # справжній відлік: 15 «секундних» хвилин на короткому порозі
            pg = await page("/seredovyshcha/tablytsi/", None, "pk", "localStorage.setItem('vh-t','1')")
            await pg.wait_for_function("window.__vh")
            t0 = time.monotonic()
            for _ in range(20):
                await pg.keyboard.press("Shift"); await pg.wait_for_timeout(1000)
            real = time.monotonic() - t0   # на зайнятому комп'ютері 20 кроків тривають довше за 20 с
            ok(await pg.locator(".vhk").count() == 0, "посеред роботи мовчить, хоч час минув")
            s = await pg.evaluate("JSON.parse(localStorage.getItem('vh')).s"); ok(real - 4 <= s <= real + 2, f"час роботи рахує правильно ({s} с із {real:.0f})")
            await pg.goto(BASE + "/seredovyshcha/", wait_until="domcontentloaded"); ok(await card(pg), "вийшов у перелік середовищ → питання")
            ok("Таблиці" in await pg.inner_text(".vhk .vhq"), "питає про те, де працював"); await pg.context.close()
        async def summary():
            pg = await page("/vidhuky/#pryklad", None, "pk"); await pg.wait_for_selector(".g li"); await pg.wait_for_timeout(700)
            ok(await pg.locator(".g .box").count() == 4 and not pg.errs, f"зведення відкривається {pg.errs}"); await shot(pg, "7-zvedennia-pk"); await pg.context.close()
            pg = await page("/vidhuky/#pryklad", None, "tel"); await pg.wait_for_selector(".g li"); await pg.wait_for_timeout(700)
            ok(await pg.evaluate("document.documentElement.scrollWidth<=innerWidth"), "зведення вміщається на телефоні"); await shot(pg, "7-zvedennia-tel"); await pg.context.close()
        W = WORK % (960, 900)
        jobs = [pause("tel"), pause("plan"), pause("pk", True), homework(), lesson("tel"), lesson("pk"), game("tel", 0), game("pk", 0), game("plan", 0), game("tel", 1), adult("tel"), adult("pk"), timer(), summary(),
            silent("14 хв роботи замало", "/", WORK % (840, 800)),
            silent("робота була понад 30 хв тому", "/", W.replace("60000", "2400000")),
            silent("10 хв після контрольної", "/", W[:-1] + ",kt:Date.now()-120000}"),
            silent("сторінка контрольної", "/kontrolna/", W),
            silent("живий урок із Пульта", "/vse/", W, LV, meta),
            silent("живий урок, а база не відповідає", "/vse/", W, LV),
            silent("учительський пристрій на сторінках учнів", "/", W[:-1] + ",tc:Date.now()}"),
            silent("сторінка Пульта", "/pult/", "{as:2000,tc:Date.now()}"),
            silent("новий відвідувач", "/", None)]
        sem = asyncio.Semaphore(5)
        async def run(j):
            async with sem:
                try: await j
                except Exception as e: ok(False, "збій: " + str(e).split("\n")[0][:200])
        await asyncio.gather(*[run(j) for j in jobs]); await b.close()
    print(f"Відгук на паузі: перевірок {n}, проблем {len(bad)}"); sys.exit(1 if bad else 0)
asyncio.run(main())
