#!/usr/bin/env python3
"""Зміст уроків: кнопка «Знайшли помилку?» знає завдання, дата перевірки вчителем видна лише там, де вона є,
варіанти відповідей не повторюються, правильна відповідь не найдовша за інші.  python3 tools/zmist_test.py [адреса]"""
import json, os, pathlib, re, subprocess, sys
from playwright.sync_api import sync_playwright
B = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:8765"; R = pathlib.Path(__file__).resolve().parent.parent
C = json.loads((R / "site/codes.json").read_text(encoding="utf-8")); U = {k: "/" + v.split("#")[0].strip("/") + "/" for k, v in C.items() if re.match(r"^/?a/[A-Za-z0-9]{20,24}/?$", v.split("#")[0])}
bad = []
def chk(t, ok, x=""):
    print("✅" if ok else "❌", t, "" if ok else x); ok or bad.append(t)
# 1. дані уроків: window.L із кожної сторінки
JS = r'''const fs=require("fs"),vm=require("vm");for(const l of fs.readFileSync(0,"utf8").trim().split("\n")){const[k,f]=l.split("\t"),s=fs.readFileSync(f,"utf8"),m=/^window\.L\s*=/m.exec(s);if(!m)continue;const e=s.indexOf("</script>",m.index),x={window:{}};try{vm.runInNewContext(s.slice(m.index,e),x)}catch(q){console.log(k+"\tдані не читаються "+q.message);continue}
const L=x.window.L||{},W=(a,w)=>(a||[]).forEach((q,i)=>[q,...(q.v||[])].forEach((y,j)=>{const o=y.o||(j?null:q.o),a=y.a!==undefined?y.a:q.a;if((y.type||q.type)!=="choice"||!o||!y.q)return;const n=w+(i+1)+(j?"."+j:"");if(new Set(o).size!==o.length)console.log(k+"\t"+n+" однакові варіанти: "+o.join(" | "));
const r=o[a];if(r===undefined)console.log(k+"\t"+n+" немає правильної");else{const z=Math.max(...o.filter((_,t)=>t!==a).map(t=>String(t).length));if(String(r).length>z*1.35&&String(r).length-z>7)console.log(k+"\t"+n+" правильна найдовша: "+o.join(" | "))}}));W(L.warm,"розминка ");W(L.ex,"вправа ")}'''
inp = "\n".join(f"{k}\t{R}{u}index.html" for k, u in sorted(U.items()) if (R / u.strip("/") / "index.html").exists())
out = subprocess.run(["node", "-e", JS], input=inp, capture_output=True, text=True); res = out.stdout.strip()
chk("варіанти відповідей у всіх уроках", not res and not out.stderr, "\n" + res[:6000] + out.stderr[:500])
# 2. кнопка й дата
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=os.environ.get("CHROME_PATH") or None, args=["--no-sandbox", "--headless=shell"])
    for k, w in (("702", 360), ("833", 1366), ("501", 360)):
        g = b.new_context(viewport={"width": w, "height": 740}, service_workers="block").new_page(); E = []; g.on("pageerror", lambda e: E.append(str(e)))
        g.goto(B + U[k]); g.wait_for_selector(".lf-go"); chk(k + ": без дати рядка немає", g.locator(".lf-v").count() == 0)
        g.click(".lf-go"); g.click('nav.tabs [data-t="ex"]'); g.locator("#p-ex .lf-n").nth(2).click(); e = g.locator("#p-ex .lf-e"); e.scroll_into_view_if_needed(); e.click(); g.wait_for_selector(".ufb-z")
        t = g.inner_text(".ufb-z"); chk(k + ": форма знає завдання", "завдання 3" in t and "«" in t and "Вправа" not in t, t); g.screenshot(path=f"/tmp/zmist-{k}.png"); chk(k + ": без помилок", not E, E)
    g = b.new_context(viewport={"width": 360, "height": 740}, service_workers="block").new_page(); h = (R / U["702"].strip("/") / "index.html").read_text(encoding="utf-8").replace("</head>", '<meta name="zmist-perevireno" content="2026-12-28"></head>', 1)
    g.route("**" + U["702"], lambda r: r.fulfill(body=h, content_type="text/html; charset=utf-8")); g.goto(B + U["702"]); g.wait_for_selector(".lf-go")
    t = g.locator(".lf-v").inner_text() if g.locator(".lf-v").count() else ""; chk("дата перевірки вчителем видна до старту", "28 грудня 2026" in t, t); g.screenshot(path="/tmp/zmist-data.png")
    g = b.new_context(viewport={"width": 1000, "height": 700}, color_scheme="dark", service_workers="block").new_page(); g.goto(B + "/zhurnal/"); g.wait_for_selector("footer.uf")
    c = g.evaluate("getComputedStyle(document.querySelector('footer.uf')).backgroundColor.match(/\\d+/g).map(Number)"); chk("низ сторінки темний у темному вигляді", max(c[:3]) < 60, c); b.close()
print("ГОТОВО" if not bad else f"Не пройшло: {len(bad)}"); sys.exit(1 if bad else 0)
