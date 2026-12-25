"""🎬 Відео шляху учня 6 класу: справжні натискання, підписи, запис екрана (Xvfb + ffmpeg). python3 tools/ohliad/video.py [адреса] [вихід.mp4]"""
import json, os, subprocess, sys, tempfile, time
from playwright.sync_api import sync_playwright
BASE = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:8765"; OUT = sys.argv[2] if len(sys.argv) > 2 else "out/shliakh-6.mp4"
W, H = 1280, 720
D = json.load(open("site/shliakh/6.json", encoding="utf-8"))["b"][0]["les"]
INIT = r"""(()=>{ if(window!==top) return; Element.prototype.requestFullscreen=function(){return Promise.resolve()};
const mk=()=>{ if(document.getElementById('vCap')||!document.body) return;
 const st=document.createElement('style'); st.textContent=`#vCap{position:fixed;left:50%;bottom:14px;top:auto;right:auto;transform:translateX(-50%);margin:0;border:0;padding:12px 24px;border-radius:16px;background:#111827f2;color:#fff;font:800 23px/1.25 Nunito,Arial,sans-serif;max-width:1120px;width:max-content;text-align:center;pointer-events:none;z-index:2147483646;box-shadow:0 8px 30px #0007}#vCap:empty{display:none}
 #vCur{position:fixed;left:0;top:0;right:auto;bottom:auto;margin:0;border:0;padding:0;background:none;overflow:visible;width:30px;height:34px;pointer-events:none;z-index:2147483647}#vCur svg{display:block;filter:drop-shadow(0 2px 3px #0008)}#vCur.d svg{transform:scale(.8);transform-origin:0 0}`;
 document.head.append(st);
 const c=document.createElement('div'); c.id='vCap'; c.popover='manual'; c.textContent=sessionStorage.vCap||'';
 const k=document.createElement('div'); k.id='vCur'; k.popover='manual'; k.innerHTML='<svg width="30" height="34" viewBox="0 0 24 27"><path d="M2 1v20l5.2-4.6 3.4 8 3.8-1.6-3.4-7.8H18z" fill="#ffd43b" stroke="#111" stroke-width="1.8" stroke-linejoin="round"/></svg>';
 document.documentElement.append(c,k); const xy=(sessionStorage.vXY||'640,360').split(','); const put=(x,y)=>{k.style.transform=`translate(${x}px,${y}px)`;sessionStorage.vXY=x+','+y}; put(...xy);
 addEventListener('mousemove',e=>put(e.clientX,e.clientY),true); addEventListener('mousedown',()=>k.classList.add('d'),true); addEventListener('mouseup',()=>k.classList.remove('d'),true);
 const up=()=>{for(const e of [c,k]){try{e.hidePopover()}catch(_){ }try{e.showPopover()}catch(_){ }}}; up();
 const sm=HTMLDialogElement.prototype.showModal; HTMLDialogElement.prototype.showModal=function(){sm.call(this);up()};
 window.__cap=t=>{sessionStorage.vCap=t;c.textContent=t;up()} };
 if(document.body) mk(); else document.addEventListener('DOMContentLoaded',mk); })()"""
NS = [0]; SEG = []; T0 = [0]; XY = [640, 360]
def seg(v):  # швидкість від цієї миті: 0 — вирізати
    SEG.append((time.time() - T0[0], v))
with sync_playwright() as p:
    pd = tempfile.mkdtemp(); os.makedirs(pd + "/Default"); json.dump({"translate": {"enabled": False}, "intl": {"accept_languages": "uk-UA,uk", "selected_languages": "uk-UA,uk"}}, open(pd + "/Default/Preferences", "w"))
    c = p.chromium.launch_persistent_context(pd, headless=False, no_viewport=True, service_workers="block", locale="uk-UA", timezone_id="Europe/Kyiv", ignore_default_args=["--enable-automation"],
        args=["--kiosk", f"--window-size={W},{H}", "--window-position=0,0", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "--disable-infobars", "--lang=uk", "--disable-features=Translate,TranslateUI", "--test-type"])
    c.route("**/*goatcounter*", lambda r: r.abort()); c.add_init_script(INIT); g = c.pages[0]; g.set_default_timeout(30000)
    g.on("pageerror", lambda e: print("помилка", g.url, str(e)[:200])); g.on("dialog", lambda d: d.accept())
    def w(s): g.wait_for_timeout(int(s * 1000))
    def cap(t, s=0): g.evaluate("t=>__cap(t)", t); print(f"{time.time()-T0[0]:.1f}", t, flush=True); w(s)
    def mv(x, y, n=22):
        a, b = XY; n = NS[0] or n
        for i in range(1, n + 1):
            k = i / n; k = k * k * (3 - 2 * k); g.mouse.move(a + (x - a) * k, b + (y - b) * k); g.wait_for_timeout(11)
        XY[:] = [x, y]
    def still(l):
        r = None
        for _ in range(40):
            q = l.bounding_box()
            if q and r and abs(q["y"] - r["y"]) < 1 and abs(q["x"] - r["x"]) < 1: return q
            r = q; w(.12)
        return r
    def see(l):
        l = g.locator(l).first if isinstance(l, str) else l.first
        l.wait_for(state="visible"); r = still(l)
        if not r or r["y"] < 90 or r["y"] + r["height"] > H - 100: l.evaluate("e=>e.scrollIntoView({block:'center',behavior:'smooth'})"); w(.3); still(l)
        return l
    def to(l, dy=.5): l = see(l); r = l.bounding_box(); mv(r["x"] + min(r["width"] / 2, 260), r["y"] + r["height"] * dy); return l
    def tap(l, s=.45): to(l); w(.15); g.mouse.down(); w(.09); g.mouse.up(); w(s)
    def typ(t, d=45): g.keyboard.type(t, delay=d)
    def ready(js, t=60000): g.wait_for_function(js, timeout=t)
    CL = "()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close())"
    g.goto(BASE + "/", wait_until="load"); ready("document.querySelector('#way').children.length>0"); w(1.5)
    ff = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "x11grab", "-framerate", "25", "-video_size", f"{W}x{H}", "-draw_mouse", "0", "-i", os.environ.get("DISPLAY", ":99"), "-c:v", "libx264", "-preset", "ultrafast", "-crf", "16", "raw.mkv"], stdin=subprocess.PIPE)
    T0[0] = time.time(); seg(1); w(.6)
    try:
        cap("Шлях учня 6 класу: сам, без вчителя", 3); g.evaluate("document.querySelector('#way').scrollIntoView({block:'center',behavior:'smooth'})"); w(.8)
        cap("Клас обирають один раз", .6); tap("#way [data-k='6']"); g.wait_for_selector("#way.on"); w(1)
        cap("Сайт сам показує перший крок і що за нього збудується", 1); to("#way h3, #way .shi b"); w(2.6); tap("#way .shgo", 0)
        # урок
        seg(0); ready("window.__LS&&__LS.S&&window.SHL"); g.evaluate(CL); w(1); g.evaluate("()=>{__LS.showTab('ex')}"); w(1.5); g.evaluate("document.querySelector('#p-ex .lf-p').scrollIntoView({block:'start'});scrollBy(0,-70)"); w(1.5); seg(1)
        cap("Урок 601. Учень виконує вправи", .8); C = g.locator("#exList > .card")
        w(.6); O1 = C.nth(0).locator(".opt[data-i='0']"); tap(O1)
        if O1.get_attribute("aria-pressed") != "true": print("вибір не став", O1.get_attribute("aria-pressed")); tap(O1)
        tap(C.nth(0).get_by_role("button", name="Перевірити")); w(1.2)
        tap(".lf-f:not([hidden]) .lf-next >> visible=true", .5); tap(C.nth(1).locator("input"), .2); typ("слайд", 90); tap(C.nth(1).get_by_role("button", name="Перевірити")); w(1)
        cap("Помилився двічі? Є підказка, а потім пояснення", .2); n = C.nth(5); tap(g.locator("#p-ex .lf-p button").nth(5), .5); tap(n.locator("input"), .2); typ("7"); tap(n.get_by_role("button", name="Перевірити")); w(.7); tap(n.locator("input"), .1); g.keyboard.press("Control+A"); typ("5"); tap(n.get_by_role("button", name="Перевірити")); w(1.7)
        h = n.locator(".shl-h").first; h.wait_for(timeout=6000); tap(h, 0); to(n.locator("div.shl-h"), .8); w(3.2); tap(n.locator("input"), .1); g.keyboard.press("Control+A"); typ("3"); tap(n.get_by_role("button", name="Перевірити")); w(1)
        cap("Решту вправ і майстерню у відео пропускаємо", 1.6); seg(0)
        g.evaluate("""()=>{const S=__LS.S,n=__LS.L.ex.length;for(let i=0;i<n;i++)if(!S.ex[i]||!S.ex[i].done)S.ex[i]={tries:0,done:true,pts:1};((S.m||{}).items||[]).forEach(x=>{x.done=true;x.pts=1});if(S.m)S.m.score=1;S.t0=Date.now()-15e5;S.lastTick=Date.now()}"""); w(3.2); g.evaluate("()=>{__LS.showTab('res');scrollTo(0,0)}"); w(.6); seg(1)
        cap("Урок закінчено: одразу видно, що збудовано", .4); tap("#finish"); g.wait_for_selector("#uNext.shl", state="attached"); w(.5); g.evaluate(CL); to("#uNext"); w(3); cap("І одна кнопка «Далі»: тепер практика", .8); tap("#uNext .go", 0)
        # практика
        seg(0); ready("window.KIT&&KIT.set&&window.XP&&document.querySelector('#slide')"); g.evaluate(CL); w(1.2); g.evaluate(CL); w(.4); seg(1); cap("Практика: справжня презентація з нуля", 1); seg(1.7)
        def box(i): r = g.locator("#slide .el").nth(i).bounding_box(); return r["x"] + r["width"] / 2, r["y"] + r["height"] / 2
        def put(i, t, d=35):
            x, y = box(i); mv(x, y); g.mouse.click(x, y); w(.35); g.mouse.click(x, y); w(.25); g.keyboard.press("Control+A"); typ(t, d); w(.3)
        put(0, "Мікрозелень у нашому класі"); to("#tTheme"); g.select_option("#tTheme", "eco"); w(.8)
        tap("#bAdd"); put(0, "Що ми виростили"); 
        x, y = box(1); mv(x, y); g.mouse.click(x, y); w(.35); g.mouse.click(x, y); w(.25); g.keyboard.press("Control+A")
        for i, t in enumerate(["горох", "редиска", "соняшник"]):
            if i: g.keyboard.press("Enter")
            typ(t, 45)
        w(.4); tap("#iPic"); tap("#dlgBox [data-p]", .6); tap("#notes", .2); typ("Розповім, як ми поливали паростки", 28); w(.3); tap("#bAdd"); put(0, "Наш урожай"); tap("#bAdd"); put(0, "Дякуємо за увагу!")
        g.evaluate("scrollTo({top:0,behavior:'smooth'})"); w(.4); tap("#bShow", .8)
        for i in range(8):
            if not g.evaluate("document.querySelector('#show').classList.contains('on')"): break
            g.keyboard.press("ArrowRight"); w(.9)
        w(.4); print("завдання:", g.evaluate("SETS[KIT.set].tasks.map(t=>!!t.ok())")); seg(1); cap("Здав роботу: у місті новий мешканець", .2); tap("#kSubmit", 0); g.wait_for_selector("#shlC"); w(.6); g.evaluate(CL); w(.4); to("#shlC"); w(1)
        try: g.wait_for_selector(".trof-w", timeout=8000); cap("Усі завдання виконано: ще й трофей у рюкзак", 1.6); tap(".trof-w button", .6)
        except Exception: print("трофея не було")
        cap("Здав роботу: у місті новий мешканець", .1); to("#shlC"); w(2); cap("«Далі» веде до гри з цієї ж теми", .6); tap("#shlC .go", 0)
        # гра
        seg(0); ready("window.SHL&&typeof nextQ==='function'"); w(1); g.evaluate("nextQ=(f=>()=>window.__q=f())(nextQ)"); seg(1); cap("Гра на повторення, грає сам", 1.2); seg(1.5); w(.8); tap("#startRun", .1)
        gate = 0; t1 = time.time()
        while time.time() - t1 < 200 and not g.locator("#shlC").count():
            q = g.evaluate("()=>window.__q&&{q:__q.q,a:__q.o[0]}")
            if q and q["q"] != gate:
                gate = q["q"]; w(.9)
                r = g.evaluate("a=>{const G=[...document.querySelectorAll('#run .gate')].slice(-3);return G.findIndex(x=>x.textContent===a)}", q["a"]); f = g.locator("#run").bounding_box()
                if r >= 0: mv(f["x"] + f["width"] * (r + .5) / 3, f["y"] + f["height"] * .8, 14); g.mouse.down(); g.mouse.up()
                SEG.append((time.time() - T0[0], None)); k = sum(1 for s in SEG if s[1] is None)
                if k == 1: SEG[-1] = (SEG[-1][0], None); 
                if k == 3: seg(0)
            w(.15)
        g.wait_for_selector("#shlC"); w(.8); seg(1); cap("Після гри на вулиці засвітився ліхтар", .3); to("#shlC"); w(3)
        # місто
        seg(0); g.goto(BASE + "/", wait_until="load"); g.wait_for_selector("#way.on"); w(1); g.evaluate("document.querySelector('#way').scrollIntoView({block:'center'})"); w(.3); seg(1); cap("Три кроки зроблено: ціль тижня виконано", .3); to("#way .shl-wk"); w(2.4); cap("Головна кличе: місто підросло!", .2)
        to("#way .shp"); w(1.4); tap("#way .shp", 0); seg(0); ready("window.CITYV!==undefined", 90000); ready("!!localStorage['shl-pic']", 120000); g.evaluate(CL); w(2)
        print(f"{time.time()-T0[0]:.1f} місто готове", flush=True)
        NS[0] = 3; g.evaluate("t=>__cap(t)", "Його місто росте з уроку, практики й гри"); w(1); seg(3); w(9)
        for _ in range(3): tap("#br", 5)
        w(4); g.evaluate("t=>__cap(t)", "Дальші теми під замком: відкриваються по черзі"); w(1.5)
        if g.locator("#bd .lk").count(): to(g.locator("#bd .lk"))
        w(8); print(f"{time.time()-T0[0]:.1f} місто знято", flush=True); NS[0] = 0; seg(0); g.goto(BASE + "/", wait_until="load"); g.wait_for_selector("#way.on"); w(1); g.evaluate("document.querySelector('#way').scrollIntoView({block:'center'})"); w(.3); seg(1)
        cap("Наступного разу сайт пам'ятає місце: його місто і урок 602", 1); to("#way .shgo"); w(3); cap("urokinfo.com.ua · Вчуся сам", 2.6)
    except Exception as e:
        print("ЗУПИНКА", str(e)[:900]); 
        try: g.screenshot(path="out/video-zupynka.png")
        except Exception: pass
    seg(0); w(.6); ff.stdin.write(b"q"); ff.stdin.flush(); ff.wait(timeout=60); c.close()
S = [s for s in SEG if s[1] is not None]; F = []; tot = 0
for (a, v), (b, _) in zip(S, S[1:]):
    if v and b - a > .05: F.append(f"[0:v]trim={a:.2f}:{b:.2f},setpts=(PTS-STARTPTS)/{v},fps=25[v{len(F)}]"); tot += (b - a) / v
print("тривалість", round(tot, 1))
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", "raw.mkv", "-filter_complex", ";".join(F) + ";" + "".join(f"[v{i}]" for i in range(len(F))) + f"concat=n={len(F)}:v=1[o]", "-map", "[o]", "-c:v", "libx264", "-preset", "slow", "-crf", "23", "-pix_fmt", "yuv420p", "-movflags", "+faststart", OUT], check=True)
