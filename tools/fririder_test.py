#!/usr/bin/env python3
"""Перевірка Фрірайдера в справжньому браузері: усі 20 трас проїжджаються до фінішу за записами з fririder_proizd.json,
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

@scenario("Усі 20 трас проїжджаються від старту до фінішу")
def _(t):
    pg, bad = game(t), []
    for id in [f"{c}{i}" for c in "ne" for i in range(1, 11)]:
        r = pg.evaluate(PLAY, [id, PR[id]["a"], None, None])
        if "Фініш" not in r["h"] or r["got"] < pg.evaluate("()=>{const g=FR.S&&FR.ALL.find(m=>m.id===FR.RUN.def.id).free.goal;return g&&g.t==='some'?g.n:FR.S.got.length}"): bad.append(f"{id}: {r}")
    t.check(not bad, "; ".join(bad)); t.check(not t.errs, f"помилка: {t.errs[:2]}")

@scenario("Траса з конструктора їде як раніше, код траси від друга відкривається")
def _(t):
    pg = game(t); seg = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "fririder_konstr.json"), encoding="utf-8"))
    pg.evaluate("s=>{window.__frHold=true;FR.startRun({mode:'free',def:{n:'Проба',seg:s}})}", seg)
    r = pg.evaluate(PLAY, ["k1", PR["k1"]["a"], None, 1]); t.check("Фініш" in r["h"], f"траса з конструктора: {r}")
    code = "eyJ2IjoxLCJuIjoi0KLQtdGB0YIiLCJzZWciOlt7InQiOiJ3YXZlIiwiTCI6MjAsIkEiOjEsImsiOjIsInMiOjF9XX0"
    pg.close(); p2 = t.page("/fririder/#t=" + code); p2.wait_for_timeout(1500)
    t.check(p2.evaluate("()=>FR.RUN&&FR.RUN.def.n") == "Тест", "код траси не відкрився")

@scenario("Старі нагороди на трасах 1–10 лишаються, час починається заново, на картках є знімок форми")
def _(t):
    pg = game(t); pg.evaluate("""()=>{const m={};for(let i=1;i<=9;i++)m['n'+i]={best:50+i,medal:i<4?3:1,done:1,con:1,bug:{'6-7':3}};
      localStorage.setItem('fririder-v1',JSON.stringify({maps:m,tp:700,un:{lys:1},helmet:'crown'}));localStorage.setItem('fririder-g-n1','[1,2,3,4,5,6,7,8,9]')}""")
    pg.reload(wait_until="load"); pg.wait_for_function("window.FR&&window.FR.ALL")
    a = pg.evaluate("()=>({m:FR.P.maps,g:localStorage.getItem('fririder-g-n1'),tp:FR.P.tp,h:FR.P.helmet})")
    t.check(all(v.get("best") is None and v["done"] and v["medal"] and v["con"] == 1 and v["bug"]["6-7"] == 3 for v in a["m"].values()) and len(a["m"]) == 9, f"{a['m']}")
    t.check(a["g"] is None and a["tp"] == 700 and a["h"] == "crown", f"{a}")
    t.check("Пройдено трас: 9 з 20" in pg.locator("#hProg").inner_text() and "🥇 3" in pg.locator("#hProg").inner_text(), pg.locator("#hProg").inner_text())
    pg.click("#hFree"); t.check(pg.locator("#mapGrid .mc:not(.lock)").count() == 10 and pg.locator("#mapGrid .mc .th").count() == 10, "картки: замок або немає знімка")
    pg.evaluate(PLAY, ["n1", PR["n1"]["a"], None, None]); m = pg.evaluate("()=>FR.P.maps.n1"); t.check(m["best"] < 20 and m["medal"] == 3, f"{m}")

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

@scenario("Ловець багів на першій десятці: таблички з неправильним числом і провал колеса")
def _(t):
    pg = game(t)
    for i in range(10):
        r = pg.evaluate("""i=>{window.__frHold=true;FR.startRun({mode:'bug',def:FR.ALL[i],mapIdx:i,grade:'6-7',items:[],bugs:new Set(['label','sink'])});
          const a=FR.ALL[i].free.l.map(l=>l[0]),b=[...document.querySelectorAll('#labels .tag')].map(e=>e.textContent);return {n:a.filter((x,j)=>x!==b[j]).length,b}}""", i)
        t.check(r["n"] == 1, f"траса {i + 1}: {r}")
    t.check(not t.errs, f"помилка: {t.errs[:2]}")

@scenario("Телефон 390 px: підказка, фініш, вибір трас і редактор уміщаються", w=390, h=844, touch=True)
def _(t):
    pg, bad = game(t), []
    def fit(sel, what):
        for b in pg.evaluate("s=>[...document.querySelectorAll(s)].filter(e=>e.offsetParent!==null||getComputedStyle(e).position==='fixed').map(e=>{const r=e.getBoundingClientRect();return [r.left,r.right,r.width]})", sel):
            if b[2] and (b[0] < -1 or b[1] > 391): bad.append(f"{what}: {b}")
    pg.click("#hFree"); pg.click("#mapTabs [data-t=new]"); t.check(pg.locator("#mapGrid .mc").count() == 10, "немає 10 нових трас"); fit("#mapGrid .mc", "картка траси")
    pg.click("#mapGrid .mc >> nth=0"); pg.wait_for_timeout(300); fit("#tip", "підказка"); r = pg.evaluate(PLAY, ["e1", PR["e1"]["a"], None, None]); fit("#msg,#msg .btn", "фініш"); t.check("Трюки" in pg.locator("#mT").inner_text(), "немає очок за трюки")
    pg.evaluate("()=>FR.go('ed')"); pg.wait_for_timeout(300); fit("#edGo .btn", "кнопки редактора"); t.check(not bad, "; ".join(bad))

@scenario("Траси 11–20 перероблено: старий рекорд і заїзд-примара стираються, медалі й пройдене лишаються")
def _(t):
    pg = game(t); pg.evaluate("()=>{localStorage.setItem('fririder-v1',JSON.stringify({tv:2,maps:{n1:{best:12,medal:3,done:1},e1:{best:20,medal:2,done:1}},tp:5}));localStorage.setItem('fririder-g-e1','[1,2,3,4,5,6,7]')}")
    pg.reload(wait_until="load"); pg.wait_for_function("window.FR&&window.FR.ALL"); a = pg.evaluate("()=>[FR.P.maps,localStorage.getItem('fririder-g-e1')]")
    t.check(a[0]["n1"]["best"] == 12 and a[0]["e1"].get("best") is None and a[0]["e1"]["medal"] == 2 and a[0]["e1"]["done"] and a[1] is None, f"{a}")

def konstr(t):
    D = lambda q: pg.evaluate("q=>new Function('d','return '+q)(JSON.parse(localStorage['fririder-draft']))", q)
    pg = game(t); pg.evaluate("FR.go('build')"); pg.wait_for_timeout(300); n = pg.locator("#code .cl").count()
    pg.click("#palT [data-g=mech]"); pg.click("#pal [data-t=lift]"); pg.click("#palT [data-g=road]"); pg.click("#pal [data-t=draw]")
    pad = pg.locator("#pad"); pad.scroll_into_view_if_needed(); b = pad.bounding_box(); y0 = D("d.seg.find(s=>s.t=='draw').y.join()"); pg.mouse.move(b["x"] + 20, b["y"] + b["height"] * .6); pg.mouse.down()
    for i in range(1, 12): pg.mouse.move(b["x"] + 20 + i * b["width"] / 12.5, b["y"] + b["height"] * (.6 - .35 * abs((i % 6) - 3) / 3))
    pg.mouse.up(); pg.wait_for_timeout(200); y1 = D("d.seg.find(s=>s.t=='draw').y.join()"); t.check(y1 != y0, "малюнок рельєфу не змінив трасу")
    pg.click("#bUndo"); pg.wait_for_timeout(100); t.check(D("d.seg.find(s=>s.t=='draw').y.join()") == y0, "↶ не повернуло рельєф"); pg.click("#bUndo"); pg.click("#bUndo"); t.check(pg.locator("#code .cl").count() == n, "↶ не прибрало відрізки")
    for _ in range(3): pg.click("#bRedo")
    t.check(D("d.seg.find(s=>s.t=='draw').y.join()") == y1, "↷ не повернуло малюнок")
    pg.click("#prm [data-cov=ice]"); pg.select_option("#gSel", "some"); t.check(D("d.seg.find(s=>s.t=='draw').c||d.seg.find(s=>s.t=='draw').m||JSON.stringify(d)") and D("d.g&&d.g.t") == "some", "мета траси не записалась")
    w = pg.evaluate("[document.querySelector('#build').scrollWidth,innerWidth]"); t.check(w[0] <= w[1], f"конструктор ширший за екран: {w}")
    pg.evaluate("document.querySelector('#build').scrollTop=0"); pg.click("#bNew"); m = pg.locator(".rdy [data-a]").count(); t.check(m >= 4, f"готових трас {m}"); pg.click('.rdy [data-a="1"]'); pg.wait_for_timeout(200)
    pg.click('#code [data-i="3"]'); pg.click("#bHere"); pg.wait_for_timeout(500); a = pg.evaluate("[FR.RUN.from,FR.S.pts[0].x]"); t.check(a[0] is not None and a[1] > 8, f"«Звідси» не працює: {a}"); t.check(not t.errs, f"помилка: {t.errs[:2]}")
@scenario("Конструктор на комп'ютері: малювання, скасування, мета, готові траси, проба з місця")
def _(t): konstr(t)
@scenario("Конструктор на телефоні 390 px: те саме, і все вміщається", w=390, h=844, touch=True)
def _(t): konstr(t)

if __name__ == "__main__":
    import ryukzak_test; ryukzak_test.BASE = BASE; bad = 0
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path=os.environ.get("CHROME_PATH") or None, args=["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--autoplay-policy=no-user-gesture-required"])
        for name, fn, kw in SCEN:
            if len(sys.argv) > 2 and sys.argv[2].lower() not in name.lower(): continue
            t = T(b, **kw)
            try: fn(t); print("✅", name)
            except Fail as e: bad += 1; print("❌", name, "—", e)
            except Exception as e: bad += 1; print("❌", name, "— помилка тесту:", str(e)[:300])
            finally:
                if t.errs: print("   помилки JavaScript:", t.errs[:3])
                t.close()
        b.close()
    print(f"\nСценаріїв: {len(SCEN)}, не пройшли: {bad}"); sys.exit(1 if bad else 0)
