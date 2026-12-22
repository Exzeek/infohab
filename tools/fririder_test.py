#!/usr/bin/env python3
"""Перевірка Фрірайдера в справжньому браузері: усі 10 нових трас проїжджаються до фінішу за записами з fririder_proizd.json,
після падіння можна їхати від останнього бага, «Ловець багів» веде до виправленої версії, старі траси й коди працюють, на телефоні все вміщається.
Запуск: python3 tools/fririder_test.py [base_url]. Знайти нові проїзди після зміни траси: node tools/fririder_bot.mjs e5"""
import json, os, sys
from playwright.sync_api import sync_playwright
from ryukzak_test import T, Fail

BASE = (sys.argv[1] if len(sys.argv) > 1 else "http://localhost:8765").rstrip("/")
PR = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "fririder_proizd.json"), encoding="utf-8"))
SCEN = []

def scenario(name, **kw):
    return lambda fn: SCEN.append((name, fn, kw)) or fn

# проїзд за записом кнопок тією самою грою; upto — зупинитися на цій секунді
PLAY = """([id,acts,upto,mode])=>{const F=window.FR,i=F.ALL.findIndex(m=>m.id===id);window.__frHold=true;if(!mode)F.startRun({mode:'free',def:F.ALL[i],mapIdx:i});
F.S.run=true;let p=0,n=0;const N=Math.round((upto||999)*240);for(const [m,k] of acts){if(m&16)F.doTurn();if((m&4)&&!(p&4))F.doVolt('left');if((m&8)&&!(p&8))F.doVolt('right');
Object.assign(F.keys,{gas:m&1,brake:m&2,left:m&4?1:0,right:m&8?1:0});for(let q=0;q<k&&n<N&&!F.S.over;q++,n++)F.step();p=m&15;if(n>=N||F.S.over)break}
return {over:F.S.over,t:F.S.t,got:F.S.got.filter(Boolean).length,all:F.S.got.length,h:document.querySelector('#mH').textContent}}"""

def game(t):
    pg = t.page("/fririder/"); pg.wait_for_function("window.FR&&window.FR.ALL", timeout=30000); return pg

@scenario("10 нових трас проїжджаються від старту до фінішу")
def _(t):
    pg, bad = game(t), []
    for i in range(1, 11):
        id = f"e{i}"; r = pg.evaluate(PLAY, [id, PR[id]["a"], None, None])
        if "Фініш" not in r["h"] or r["got"] != r["all"]: bad.append(f"{id}: {r}")
    t.check(not bad, "; ".join(bad)); t.check(not t.errs, f"помилка: {t.errs[:2]}")

@scenario("Стара траса, її рекорд і код траси від друга працюють")
def _(t):
    pg = game(t); r = pg.evaluate(PLAY, ["n4", PR["n4"]["a"], None, None]); t.check("Фініш" in r["h"], f"стара траса: {r}")
    t.check(pg.evaluate("()=>FR.P.maps.n4.best") > 5, "рекорд старої траси не записався")
    code = "eyJ2IjoxLCJuIjoi0KLQtdGB0YIiLCJzZWciOlt7InQiOiJ3YXZlIiwiTCI6MjAsIkEiOjEsImsiOjIsInMiOjF9XX0"
    pg.close(); p2 = t.page("/fririder/#t=" + code); p2.wait_for_timeout(1500)
    t.check(p2.evaluate("()=>FR.RUN&&FR.RUN.def.n") == "Тест", "код траси не відкрився")

@scenario("Після падіння на новій трасі їдемо від останнього бага, спіймані лишаються")
def _(t):
    pg = game(t); a = pg.evaluate(PLAY, ["e2", PR["e2"]["a"], 9, None]); pg.evaluate("()=>{FR.S.pts[2].y=-500;FR.step()}")
    t.check(pg.locator("#mFlag").is_visible(), "немає кнопки «Від останнього бага»"); pg.click("#mFlag")
    b = pg.evaluate("()=>({over:FR.S.over,got:FR.S.got.filter(Boolean).length,t:FR.S.t})")
    t.check(not b["over"] and b["got"] == a["got"] and abs(b["t"] - a["t"] - 3) < .2, f"було {a}, стало {b}")

@scenario("Ловець багів на новій трасі: звіт і заїзд виправленою версією")
def _(t):
    pg = game(t); pg.evaluate("()=>{FR.P.grade='8-9';FR.startBug(11)}"); pg.click(".ov [data-a=go]"); pg.evaluate("()=>FR.RUN.bugs.clear()")
    pg.evaluate(PLAY, ["e2", PR["e2"]["a"], None, 1]); pg.click("#mReport"); pg.click(".ov [data-a=send]")
    t.check("Результат тестування" in pg.locator(".ov").inner_text(), "немає результату"); pg.click(".ov [data-a=fixed]")
    t.check("Виправлена версія" in pg.locator("#runName").inner_text() and "Виправлено" in pg.locator("#tipD").inner_text(), "немає виправленої версії")
    r = pg.evaluate(PLAY, ["e2", PR["e2"]["a"], None, 1]); t.check("Виправлення перевірено" in r["h"], f"{r}")

@scenario("Телефон 390 px: підказка, фініш, вибір трас і редактор уміщаються", w=390, h=844, touch=True)
def _(t):
    pg, bad = game(t), []
    def fit(sel, what):
        for b in pg.evaluate("s=>[...document.querySelectorAll(s)].filter(e=>e.offsetParent!==null||getComputedStyle(e).position==='fixed').map(e=>{const r=e.getBoundingClientRect();return [r.left,r.right,r.width]})", sel):
            if b[2] and (b[0] < -1 or b[1] > 391): bad.append(f"{what}: {b}")
    pg.click("#hFree"); pg.click("#mapTabs [data-t=new]"); t.check(pg.locator("#mapGrid .mc").count() == 10, "немає 10 нових трас"); fit("#mapGrid .mc", "картка траси")
    pg.click("#mapGrid .mc >> nth=0"); pg.wait_for_timeout(300); fit("#tip", "підказка"); r = pg.evaluate(PLAY, ["e1", PR["e1"]["a"], None, None]); fit("#msg,#msg .btn", "фініш"); t.check("Трюки" in pg.locator("#mT").inner_text(), "немає очок за трюки")
    pg.evaluate("()=>FR.go('ed')"); pg.wait_for_timeout(300); fit("#edGo .btn", "кнопки редактора"); t.check(not bad, "; ".join(bad))

if __name__ == "__main__":
    import ryukzak_test; ryukzak_test.BASE = BASE; bad = 0
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path=os.environ.get("CHROME_PATH") or None, args=["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--autoplay-policy=no-user-gesture-required"])
        for name, fn, kw in SCEN:
            t = T(b, **kw)
            try: fn(t); print("✅", name)
            except Fail as e: bad += 1; print("❌", name, "—", e)
            except Exception as e: bad += 1; print("❌", name, "— помилка тесту:", str(e)[:300])
            finally:
                if t.errs: print("   помилки JavaScript:", t.errs[:3])
                t.close()
        b.close()
    print(f"\nСценаріїв: {len(SCEN)}, не пройшли: {bad}"); sys.exit(1 if bad else 0)
