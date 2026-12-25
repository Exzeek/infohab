#!/usr/bin/env python3
"""Старий збережений результат (site/proof.js) не лягає поверх гри на весь екран, а видно його у вікні «📤 Вчителю».
Привід: Рибалка на телефоні, 25.12.2026. Ще перевіряє садок Рибалки: акваріум угорі, риби з гри, адреса #sadok.
Запуск: python3 tools/kartka_ihry_test.py [http://localhost:8765]   CHROMIUM=/шлях — свій браузер, SHOTS=тека — знімки."""
import json, os, sys
from playwright.sync_api import sync_playwright
BASE = (sys.argv[1] if len(sys.argv) > 1 else "http://localhost:8765").rstrip("/")
SHOTS = os.environ.get("SHOTS")
GAMES = ["/rybalka/", "/ferma/", "/kosmos/", "/fortetsia/"]
bad = []
def chk(ok, m):
    print("✅" if ok else "❌", m)
    if not ok: bad.append(m)
# запис із минулого дня; підпис навмисно чужий: картка все одно має з'явитися (з попередженням), тож місце її видно
with sync_playwright() as p:
    kw = {"executable_path": os.environ["CHROMIUM"]} if os.environ.get("CHROMIUM") else {}
    b = p.chromium.launch(args=["--no-sandbox", "--headless=new", "--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"], **kw)
    for g in GAMES:
        c = b.new_context(viewport={"width": 360, "height": 654}, is_mobile=True, has_touch=True, service_workers="block"); pg = c.new_page()
        try:
            pg.goto(BASE + g, wait_until="domcontentloaded", timeout=30000)
            pg.wait_for_function("window.GL&&window.IHPROOF&&IHPROOF.state&&IHPROOF.state().row", timeout=30000)
            pg.evaluate("()=>{const k=IHPROOF.page(location.pathname)+'#'+IHPROOF.state().row.t;localStorage.setItem('ih-proof',JSON.stringify({[k]:[{at:'1',g:4,sc:'2 з 10',e:1,T:'5 хв',f:0,n:'',ts:Date.now()-2e8,s:'x'}]}));IHPROOF.paint()}")
            pg.wait_for_timeout(300)
            chk(not pg.locator("#ihProofTop").count(), g + " картки поверх гри немає")
            pg.evaluate("GL.open()"); pg.wait_for_timeout(400)
            chk(pg.locator(".glbx #ihProofTop").count() == 1, g + " старий результат видно у вікні «Вчителю»")
            r = pg.evaluate("()=>{const r=document.querySelector('.glbx').getBoundingClientRect();return [r.top,r.bottom,innerHeight]}")
            chk(r[0] >= 0 and r[1] <= r[2], g + " вікно «Вчителю» вміщається на екрані")
            if SHOTS: pg.screenshot(path=os.path.join(SHOTS, "kartka" + g.replace("/", "_") + ".png"))
            pg.evaluate("document.querySelector('.glov [data-x]').click()"); pg.evaluate("IHPROOF.paint()")
            chk(not pg.locator("#ihProofTop").count(), g + " після закриття вікна картки немає")
        except Exception as e:
            chk(False, g + " " + str(e)[:140])
        c.close()
    c = b.new_context(viewport={"width": 360, "height": 654}, is_mobile=True, has_touch=True, service_workers="block"); pg = c.new_page()
    pg.add_init_script("localStorage.setItem('ryb-save',%s)" % json.dumps(json.dumps({"caught": {"okun": {"n": 1, "best": .5}}, "total": 1, "lost": 0, "best": {}, "xp": 1, "junk": {}, "trophy": {}})))
    pg.goto(BASE + "/rybalka/#sadok", wait_until="domcontentloaded", timeout=30000); pg.wait_for_function("window.__ryb", timeout=30000); pg.wait_for_timeout(500)
    chk(pg.locator(".sadok").is_visible(), "/rybalka/#sadok відкриває садок")
    y = pg.evaluate("document.getElementById('colA').getBoundingClientRect().bottom")
    chk(y < 654, "акваріум видно без прокрутки")
    chk(pg.locator(".sadok .fc img").count() == 12, "у садку портрети 9 риб і 3 босів")
    b.close()
print("Не пройшли:", len(bad)); sys.exit(1 if bad else 0)
