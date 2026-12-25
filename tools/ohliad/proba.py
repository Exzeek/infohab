"""Пробна копія на githack: клас → урок → практика → гра → місто справжніми переходами. python3 proba.py <адреса pv.html>"""
import sys
from playwright.sync_api import sync_playwright
U = sys.argv[1]; P = U.rsplit("/", 1)[0].split(".com", 1)[1]
FIN = """()=>{const S=__LS.S,n=__LS.L.ex.length;for(let i=0;i<n;i++)S.ex[i]={tries:0,done:true,pts:1};((S.m||{}).items||[]).forEach(x=>{x.done=true;x.pts=1});S.t0=Date.now()-9e5;S.lastTick=Date.now()}"""
CL = "()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close())"
with sync_playwright() as p:
    b = p.chromium.launch(args=["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"]); c = b.new_context(viewport={"width": 1366, "height": 768}, locale="uk-UA"); g = c.new_page(); g.set_default_timeout(45000)
    g.on("pageerror", lambda e: print("❌ помилка", g.url[-50:], str(e)[:150])); g.on("response", lambda r: r.status == 404 and print("404", r.url[-90:]))
    n = [0]
    def s(t): n[0] += 1; print("✅" if P in g.url else "❌ поза копією", t, g.url[-70:], flush=True); g.screenshot(path=f"out/proba-{n[0]}.jpg", type="jpeg", quality=55)
    try:
        g.goto(U)
        if g.get_by_role("button", name="Open the page").count(): g.get_by_role("button", name="Open the page").click()
        g.wait_for_function("document.getElementById('st')?.textContent.includes('готова')"); s("копія готова")
        g.click("a[href='index.html']"); g.wait_for_selector("#way [data-k='6']"); g.click("#way [data-k='6']"); g.wait_for_selector("#way.on"); g.wait_for_timeout(2500); s("головна")
        g.click("#way .shgo"); g.wait_for_function("window.__LS&&__LS.S&&window.SHL"); g.evaluate(CL); g.evaluate(FIN); g.wait_for_timeout(3500); g.evaluate("document.getElementById('finish').click()"); g.wait_for_selector("#uNext.shl", state="attached"); g.evaluate(CL); g.evaluate("__LS.showTab('res')"); g.locator("#uNext").scroll_into_view_if_needed(); g.wait_for_timeout(500); s("урок: " + g.inner_text("#uNext")[:40]); print("   смуга «скопійовано»:", g.locator("text=скопійовано з urokinfo").count())
        g.click("#uNext .go"); g.wait_for_function("window.KIT&&KIT.set&&window.XP"); g.wait_for_timeout(1500); g.evaluate(CL); g.evaluate("()=>{KIT.touch();SETS[KIT.set].tasks.forEach(t=>t.ok=()=>true);KIT.refresh();document.querySelector('#kSubmit').click()}"); g.wait_for_selector("#shlC"); g.wait_for_timeout(3500); g.evaluate("document.querySelectorAll('.trof-w button').forEach(b=>b.click())"); s("практика: " + g.inner_text("#shlC")[:40])
        g.click("#shlC .go"); g.wait_for_selector("#startRun"); g.wait_for_timeout(800); s("гра"); g.evaluate("T[0].score=85;finish('')"); g.wait_for_selector("#shlC"); s("гра: " + g.inner_text("#shlC")[:40])
        g.click("#shlC a[href*='misto'], #shlC >> text=Моє місто"); g.wait_for_function("window.CITYV!==undefined", timeout=180000); g.wait_for_timeout(5000); s("місто: " + g.inner_text("#nx")[:60].replace("\n", " "))
        g.goto(U.replace("pv.html", "index.html")); g.wait_for_selector("#way.on"); g.fill("#codeIn", "616"); g.press("#codeIn", "Enter"); g.wait_for_url("**/a/**"); g.wait_for_timeout(1500); s("код 616")
    except Exception as e:
        print("❌ зупинка", g.url[-80:], str(e)[:300]); g.screenshot(path="out/proba-zupynka.jpg", type="jpeg", quality=55)
