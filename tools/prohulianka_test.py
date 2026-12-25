#!/usr/bin/env python3
"""Прогулянка містом від першої особи, як учень: python3 tools/prohulianka_test.py http://localhost:8765 [клас …]
Старт на вільному місці, до обох дверей можна дійти, заходимо й виходимо, клавіші, дотик, «Вийти», «Назад», легка графіка, порожнє місто."""
import json, os, sys
from playwright.sync_api import sync_playwright
BASE = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:8765"
KL = [int(x) for x in sys.argv[2:]] or [5, 6, 7, 8, 9]
bad = []
def ok(c, t):
    if not c: bad.append(t); print("  ❌", t)
RAF = "window.requestAnimationFrame=c=>setTimeout(()=>c(performance.now()),%d)"
REACH = """()=>{const W=CITYV.W,q=.1,K=(x,z)=>Math.round(x/q)+','+Math.round(z/q),S=[[W.pos.x,W.pos.z]],V={};V[K(...S[0])]=1;const D=W.doors.map(d=>({t:d.t,best:99,out:W.blocked(d.o.x,d.o.z)}));
while(S.length){const[x,z]=S.pop();W.doors.forEach((d,i)=>D[i].best=Math.min(D[i].best,Math.hypot(d.q.x-x,d.q.z-z)));for(const[a,b]of[[q,0],[-q,0],[0,q],[0,-q]]){const X=x+a,Z=z+b,k=K(X,Z);if(!V[k]&&!W.blocked(X,Z)){V[k]=1;S.push([X,Z])}}}return{st:W.blocked(W.pos.x,W.pos.z),n:Object.keys(V).length,D}}"""
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=os.environ.get("CHROME_PATH") or None, args=["--no-sandbox", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] + (["--no-zygote", "--use-gl=angle", "--in-process-gpu"] if os.environ.get("CHROME_PATH") else []))
    def page(k, frm, w=640, h=480, touch=False, raf=250, extra=None):
        c = b.new_context(viewport={"width": w, "height": h}, service_workers="block", has_touch=touch, is_mobile=touch)
        ls = {f"env-misto{k}": {"done": {}, "from": frm, "seen": [[8, 0]] * 6}, "mb-list": {"solo": 1}, "misto-lite": "1", "trofei": {"fririder": 1, "ferma": 2}, **(extra or {})}
        c.add_init_script(RAF % raf); c.add_init_script("(o=>{if(sessionStorage.i)return;sessionStorage.i=1;for(const k in o)localStorage.setItem(k,typeof o[k]==='string'?o[k]:JSON.stringify(o[k]))})(%s)" % json.dumps(ls))
        g = c.new_page(); g.set_default_timeout(30000); g.on("pageerror", lambda e: bad.append(f"{k}: помилка " + str(e)[:200]))
        g.goto(BASE + ("/misto/" if k == 6 else f"/misto/{k}/")); g.wait_for_function("window.CITYV!==undefined"); g.wait_for_timeout(900); return c, g
    def walk(g): g.evaluate("document.querySelector('#wa').click()"); g.wait_for_function("CITYV.W"); g.wait_for_timeout(500)
    for k in KL:
        c, g = page(k, 60); walk(g); r = g.evaluate(REACH)
        ok(not r["st"], f"{k}: старт у стіні"); ok(r["n"] > 16000, f"{k}: замало місця для прогулянки: {r['n']}"); ok(len(r["D"]) == 2, f"{k}: дверей не дві")
        for d in r["D"]: ok(d["best"] < 1, f"{k}: до дверей «{d['t']}» не дійти ({d['best']:.2f})"); ok(not d["out"], f"{k}: вихід «{d['t']}» у стіні")
        for i in range(len(r["D"])):
            g.evaluate("i=>{const d=CITYV.W.doors[i];CITYV.W.put(d.o.x,d.o.z,0)}", i); g.wait_for_timeout(500)
            g.evaluate("i=>{const d=CITYV.W.doors[i];CITYV.W.put(d.q.x,d.q.z+.6,0)}", i)
            g.wait_for_function("CITYV.W.room"); ok(g.evaluate("CITYV.W.room") == r["D"][i]["t"], f"{k}: не та кімната"); g.wait_for_timeout(700)
            ok(not g.evaluate("CITYV.W.blocked(CITYV.W.pos.x,CITYV.W.pos.z)"), f"{k}: у кімнаті стоїмо в стіні")
            if i == 0: g.click(".wx")   # «Вийти» з кімнати веде в місто
            else: g.keyboard.down("ArrowDown")  # спиною до дверей кімнати
            g.wait_for_function("CITYV.W&&!CITYV.W.room"); g.keyboard.up("ArrowDown"); g.wait_for_timeout(500)
            ok(g.evaluate("!!CITYV.W&&!CITYV.W.blocked(CITYV.W.pos.x,CITYV.W.pos.z)"), f"{k}: після виходу стоїмо в стіні")
        g.click(".wx"); g.wait_for_function("!CITYV.W"); ok(g.locator(".wk").count() == 0 and g.locator(".lb").first.is_visible(), f"{k}: після виходу місто не повернулось"); c.close(); print("✓", k)
    if 6 in KL:
        # клавіші й «Назад»
        c, g = page(6, 60); walk(g); a = g.evaluate("[CITYV.W.pos.x,CITYV.W.pos.z]"); g.keyboard.down("KeyW"); g.wait_for_timeout(1500); g.keyboard.up("KeyW"); z = g.evaluate("[CITYV.W.pos.x,CITYV.W.pos.z]")
        ok(abs(a[0] - z[0]) + abs(a[1] - z[1]) > .5, "клавіша W не веде вперед"); g.go_back(); g.wait_for_function("!CITYV.W"); ok("/misto/" in g.url, "«Назад» винесло зі сторінки міста"); c.close()
        # телефон: лівий палець іде, короткий дотик веде до місця, усе вміщається
        c, g = page(6, 60, 360, 654, True); ok(g.evaluate("document.documentElement.scrollWidth") <= 360, "сторінка ширша за телефон"); q = g.locator("#wa").bounding_box(); ok(q and q["x"] >= 0 and q["x"] + q["width"] <= 360 and q["height"] >= 44, "кнопка прогулянки не вміщається"); walk(g)
        m = "([t,x,y])=>document.querySelector('#v canvas').dispatchEvent(new PointerEvent(t,{pointerId:7,pointerType:'touch',clientX:x,clientY:y,bubbles:true,button:0}))"
        a = g.evaluate("[CITYV.W.pos.x,CITYV.W.pos.z]"); g.evaluate(m, ["pointerdown", 90, 480]); g.evaluate(m, ["pointermove", 90, 420]); ok(g.locator(".ws").is_visible(), "кружечка під пальцем не видно"); g.wait_for_timeout(1500); g.evaluate(m, ["pointerup", 90, 420]); z = g.evaluate("[CITYV.W.pos.x,CITYV.W.pos.z]")
        ok(abs(a[0] - z[0]) + abs(a[1] - z[1]) > .5, "лівий палець не веде"); g.wait_for_timeout(600); a = g.evaluate("[CITYV.W.pos.x,CITYV.W.pos.z]"); g.evaluate(m, ["pointerdown", 230, 500]); g.evaluate(m, ["pointerup", 230, 500]); g.wait_for_timeout(1300); z = g.evaluate("[CITYV.W.pos.x,CITYV.W.pos.z]"); ok(abs(a[0] - z[0]) + abs(a[1] - z[1]) > .2, "короткий дотик не веде"); c.close()
        # місто ще порожнє: гуляти можна, дверей немає
        c, g = page(6, 0, extra={"env-misto6": {"done": {}, "from": 0, "seen": []}}); walk(g); r = g.evaluate(REACH); ok(not r["st"] and r["n"] > 16000 and not r["D"], "порожнє місто: " + str(r)[:120]); c.close()
        # гарна графіка збирається без помилок
        c, g = page(6, 60, 480, 360, raf=900, extra={"misto-lite": "0"}); ok(g.evaluate("CITYV.lite===false"), "гарна графіка не ввімкнулась"); walk(g); c.close()
    b.close()
print("❌ " + "\n".join(bad) if bad else "✅ прогулянка містом: усе гаразд"); sys.exit(1 if bad else 0)
