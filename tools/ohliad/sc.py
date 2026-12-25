"""Міста: входи на головній, у рюкзаку, в кабінеті; ПК, планшет, телефон."""
import os, json, traceback
from playwright.sync_api import sync_playwright
B = os.environ.get("BASE", open("tools/ohliad/base.txt").read().strip()); O = "tools/ohliad/out/"
V = {"nout": (1366, 768, False), "plan": (820, 1180, True), "tel": (390, 844, True)}
with sync_playwright() as p:
    b = p.chromium.launch(args=["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"])
    for n, (w, h, t) in V.items():
        c = b.new_context(viewport={"width": w, "height": h}, has_touch=t, service_workers="block", locale="uk-UA"); c.route("**/*goatcounter*", lambda r: r.abort()); g = c.new_page(); er = []
        g.on("pageerror", lambda e: er.append(str(e)[:200]))
        def step(name, f):
            try: f(); g.wait_for_timeout(700); g.screenshot(path=f"{O}{n}-{name}.jpg", type="jpeg", quality=60)
            except Exception as e: print("ЗБІЙ", n, name, str(e)[:300])
        def home(): g.goto(B + "/", wait_until="load"); g.wait_for_timeout(1500)
        step("1-holovna", home)
        print(n, "вхід", g.locator('a[href="/misto/?my"]').first.bounding_box(), "ширина", g.evaluate("document.documentElement.scrollWidth-innerWidth"))
        step("2-vkhid", lambda: g.locator('.codebox a[href="/misto/?my"]').scroll_into_view_if_needed())
        def city(): g.locator('.codebox a[href="/misto/?my"]').click(); g.wait_for_url("**/misto/**"); g.wait_for_timeout(2500)
        step("3-klas", city)
        def k8(): g.locator('#fd a[href="/misto/8/"]').click(); g.wait_for_url("**/misto/8/"); g.wait_for_function("window.CITYV!==undefined", timeout=60000); g.wait_for_timeout(2500)
        step("4-misto8", k8)
        def back(): g.goto(B + "/skrynia/", wait_until="load"); g.wait_for_timeout(1500); g.locator('main a[href^="/misto/"], a[href="/misto/?my"]').first.scroll_into_view_if_needed(); print(n, "рюкзак", g.locator('a[href^="/misto/"]').count())
        step("5-riukzak", back)
        def kab(): g.goto(B + "/vchyteliu/", wait_until="load"); g.wait_for_timeout(800); g.locator('#instrumenty a[href="/misto/?my"]').scroll_into_view_if_needed(); g.locator('#instrumenty a[href="/misto/?my"]').click(trial=True)
        step("6-kabinet", kab)
        print(n, "помилки", er); c.close()
    b.close()
