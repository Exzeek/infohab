#!/usr/bin/env python3
"""«Репортер» у ФотоЛабі, як учень: python3 tools/reporter_test.py [http://localhost:8765] [tel|tab|pc|zv …] [misto|try|mit|svij|vilno …]
misto — три репортажі поспіль: перший раз ідемо до події самі (клавіші або палець), знімаємо повз, тоді влучно, підпис, рюкзак, наступний репортаж.
try — три кадри події. mit — три миті готового мультика. svij — учень сам робить мультик у МультСтудії, кладе в рюкзак і знімає його; покадровий і порожній теж.
vilno — гуляємо, фото в рюкзак. mista — місто, яке збудував учень (7 клас), і місто класу. OUT=папка — складати знімки екрана."""
import json, os, sys, time
from playwright.sync_api import sync_playwright
A = sys.argv[1:]; BASE = A.pop(0) if A and A[0].startswith("http") else os.environ.get("BASE", "http://localhost:8765")
SZ = {"tel": (360, 654), "tab": (820, 1180), "pc": (1366, 768), "zv": (654, 360)}
sizes = [a for a in A if a in SZ] or ["tel"]; parts = [a for a in A if a in ("misto", "try", "mit", "svij", "vilno", "mista")] or ["misto", "try", "mit", "svij", "vilno", "mista"]
OUT = os.environ.get("OUT"); bad = []
def ok(c, t):
    if not c: bad.append(t); print("  ❌", t, flush=True)
    return c
# стати там, звідки виходить потрібний кадр: приміряємо камеру, як учень, що ходить довкола
SPOT = """async([want])=>{const X=__RP.S,R=X.R,W=R.W,S=await import('/seredovyshcha/fotolab/sud.js'),p=R.ep,ok=e=>typeof want==='number'?e.main.in>.95&&e.main.see>.7&&(want!==2||e.two.in>.94)&&S.city(want,e,X.P,X.b.n).every(q=>q.ok):S.plan(e,X.P).k===want&&(want!=='wide'||e.main.in>.98&&e.two.in>.97&&e.main.see>.6&&e.main.h<.4)&&(want!=='mid'||e.main.y>.01&&e.main.see>.65&&e.main.ang<65);
 const go=(x,z,y,t,k)=>{R.zoom(k);W.put(x,z,y,t);W.step(0,1);return R.test(X.fr.fh,4/3)[0]};
 for(const d of want==='det'?[2,2.6,3.2]:want==='wide'?[4,4.6,5.2,3.4]:[2.4,3,3.6,4.4])for(let a=0;a<18;a++){let y=a*.35,t=-.05,x=p.x+Math.sin(y)*d,z=p.z+Math.cos(y)*d;if(W.blocked(x,z))continue;
  if(want==='det'){let y1=y;t=-.25;let e=go(x,z,y1,t,1).detail;for(let n=0;n<3;n++){const f=W.cam.fov*Math.PI/180*X.fr.fh;y1-=(e.x+e.w/2-.5)*f*4/3;t-=(e.y+e.h/2-.5)*f;e=go(x,z,y1,t,1).detail}const k=Math.min(5,.5/Math.max(.02,e.h));if(ok(go(x,z,y1,t,k))){X.zoom(k);return[d,a]}continue}
  for(const k of want==='mid'?[1.3,1.8]:[1])if(ok(go(x,z,y,t,k))){X.zoom(k);return[d,a]}}return null}"""
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=os.environ.get("CHROME_PATH") or None, args=["--no-sandbox", "--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] + (["--headless=shell"] if os.environ.get("CHROME_PATH") else []))
    def page(sz, url="/seredovyshcha/fotolab/#rep", ctx=None, ls=None):
        w, h = SZ[sz]; t = sz != "pc"
        if not ctx:
            ctx = b.new_context(viewport={"width": w, "height": h}, has_touch=t, is_mobile=t, locale="uk-UA", service_workers="block")
            ctx.add_init_script("(o=>{try{if(sessionStorage.i)return;sessionStorage.i=1;for(const k in o)if(!localStorage.getItem(k))localStorage.setItem(k,o[k])}catch(e){}})(%s)" % json.dumps({"misto-lite": "1", **(ls or {})}))
        g = ctx.new_page(); g.set_default_timeout(40000); g.on("dialog", lambda d: d.accept()); g.on("pageerror", lambda e: bad.append(f"{sz}: помилка " + str(e)[:200])); g.goto(BASE + url); g.wait_for_timeout(700)
        g.evaluate("document.querySelectorAll('dialog[open]').forEach(d=>d.close())"); return ctx, g
    def pic(g, n):
        if OUT: g.wait_for_timeout(450); g.screenshot(path=f"{OUT}/{n}.png")
    def tap(g, s):
        l = g.locator(s).first; l.scroll_into_view_if_needed(); (l.click if g.viewport_size["width"] == 1366 else l.tap)()
    def ready(g): g.wait_for_function("document.querySelector('.rp-h')&&!document.querySelector('.rp-h').disabled", timeout=90000); g.wait_for_timeout(500)
    def shoot(g): tap(g, ".rp-h"); g.wait_for_selector(".rr h2"); g.wait_for_timeout(150); return [x.inner_text().replace("\n", " ") for x in g.query_selector_all(".rr li")]
    def seen(g, sz, t):   # нічого не виходить за край, головну кнопку видно без пошуків
        k = g.evaluate("()=>{const b=document.querySelector('.rr .go'),r=b&&b.getBoundingClientRect(),h=document.querySelector('.rr h2');return!b||h.getBoundingClientRect().top<innerHeight*.75}"); ok(k, f"{sz} {t}: вирок редактора сховано під фото")
        r = g.evaluate("()=>{const w=innerWidth,L=[...document.querySelectorAll('.rp button,.rp textarea,.rp h2,.rp li')].filter(e=>e.offsetWidth&&(e.closest('.rr')||!document.querySelector('.rr')));return L.filter(e=>{const r=e.getBoundingClientRect();return r.left<-1||r.right>w+1}).map(e=>(e.className||e.tagName)+' '+e.textContent.slice(0,20))}"); ok(not r, f"{sz} {t}: за краєм екрана {r}")
    def walk(g, sz):      # дійти до події самому: повернутись і йти
        fr = g.locator(".rp iframe").element_handle().content_frame(); box = g.locator(".rp-s").bounding_box(); t0 = time.time(); d0 = d = g.evaluate("__RP.S.R.near()")
        turn = "()=>{const R=__RP.S.R,W=R.W,a=Math.atan2(W.pos.x-R.ep.x,W.pos.z-R.ep.z)-W.yaw;return Math.atan2(Math.sin(a),Math.cos(a))}"
        m = "([t,x,y,i])=>document.querySelector('#v canvas').dispatchEvent(new PointerEvent(t,{pointerId:i,pointerType:'touch',clientX:x,clientY:y,bubbles:true,button:0}))"
        while d > 5.6 and time.time() - t0 < 75:
            a = g.evaluate(turn)
            if abs(a) > .15:
                if sz == "pc": k = "ArrowLeft" if a > 0 else "ArrowRight"; g.keyboard.down(k); g.wait_for_timeout(120); g.keyboard.up(k)
                else:
                    x = box["width"] * .72; y = box["height"] * .5; dx = max(-70, min(70, a * 90)); fr.evaluate(m, ["pointerdown", x, y, 7]); fr.evaluate(m, ["pointermove", x + dx / 2, y, 7]); fr.evaluate(m, ["pointermove", x + dx, y, 7]); fr.evaluate(m, ["pointerup", x + dx, y, 7]); g.wait_for_timeout(60)
                if g.evaluate("a=>{const b=(%s)();return Math.abs(b)>Math.abs(a)+.05}" % turn, a): turnbad.append(sz)
                continue
            if sz == "pc": g.keyboard.down("KeyW"); g.wait_for_timeout(700); g.keyboard.up("KeyW")
            else: fr.evaluate(m, ["pointerdown", 60, box["height"] * .7, 8]); fr.evaluate(m, ["pointermove", 60, box["height"] * .7 - 55, 8]); g.wait_for_timeout(800); fr.evaluate(m, ["pointerup", 60, box["height"] * .7 - 55, 8])
            n = g.evaluate("__RP.S.R.near()")
            if n > d - .06:   # уперлися (годинник, дерево): обходимо боком
                if sz == "pc": side = "KeyD" if int(time.time() / 9) % 2 else "KeyA"; g.keyboard.down(side); g.wait_for_timeout(900); g.keyboard.up(side)
                else: dx = 55 if int(time.time() / 9) % 2 else -55; fr.evaluate(m, ["pointerdown", 80, box["height"] * .7, 8]); fr.evaluate(m, ["pointermove", 80 + dx, box["height"] * .7, 8]); g.wait_for_timeout(900); fr.evaluate(m, ["pointerup", 80 + dx, box["height"] * .7, 8])
                n = g.evaluate("__RP.S.R.near()")
            d = n
        ok(d < d0 - 1, f"{sz}: не дійти до події, було {d0:.1f} м, стало {d:.1f}"); print(f"  {sz}: йшли {d0:.1f} → {d:.1f} м")
    turnbad = []
    def cap(g, sz, tag):  # підпис: спершу неповний, тоді добрий
        g.fill(".rr textarea", "Ой що тут"); tap(g, ".rr .go"); g.wait_for_timeout(150); ok(g.inner_text(".rr .hp"), f"{sz}: неповний підпис без підказки"); pic(g, f"{sz}_{tag}_pidpys")
        g.fill(".rr textarea", g.evaluate("__RP.S.P.main.n+' сьогодні здивував усіх біля споруди '+__RP.S.b.n")); ok(g.locator(".rr .q .on").count() == 3, f"{sz}: добрий підпис не зараховано"); tap(g, ".rr .go"); g.wait_for_selector(".rr [data-s]"); pic(g, f"{sz}_{tag}_kartka"); seen(g, sz, tag)
        tap(g, ".rr [data-s]"); g.wait_for_function("/рюкзаку/.test(document.querySelector('.rr [data-s]').textContent)")
    skr = "SKR.list().then(l=>l.map(r=>r.kind+':'+r.name))"; m = "JSON.parse(localStorage.getItem('env-reporter')||'{}').m"
    for sz in sizes:
        if "misto" in parts:
            c, g = page(sz); g.wait_for_selector(".rc"); pic(g, f"{sz}_holovna"); tap(g, "[data-go=city]"); ready(g); pic(g, f"{sz}_start"); walk(g, sz); pic(g, f"{sz}_diishly")
            for lv in (1, 2, 3):
                g.evaluate("()=>{const W=__RP.S.R.W,p=__RP.S.R.ep;W.put(W.pos.x,W.pos.z,Math.atan2(W.pos.x-p.x,W.pos.z-p.z)+3.14,0)}"); L = shoot(g); ok(any(x.startswith("!") for x in L), f"{sz} репортаж {lv}: кадр повз подію прийнято {L}"); pic(g, f"{sz}_povz{lv}"); tap(g, ".rr .go")
                s = g.evaluate(SPOT, [lv]); 
                if not ok(s, f"{sz} репортаж {lv}: нема звідки зняти"): break
                for a in range(4):   # перехожий або сам герой може на мить затулити
                    L = shoot(g)
                    if L and all(x.startswith("✓") for x in L): break
                    if a < 3: tap(g, ".rr .go"); g.wait_for_timeout(700); g.evaluate(SPOT, [lv])
                ok(L and all(x.startswith("✓") for x in L), f"{sz} репортаж {lv}: {L}"); pic(g, f"{sz}_dobre{lv}"); seen(g, sz, f"аркуш {lv}"); tap(g, ".rr .go"); g.wait_for_selector(".rr textarea"); cap(g, sz, f"misto{lv}"); ok(g.evaluate(m).get(f"c{lv}") == 3, f"{sz}: репортаж {lv} без зірок")
                tap(g, ".rr [data-n]")
                if lv < 3: g.wait_for_function("lv=>{const S=__RP.S;return S&&S.R&&S.P&&!document.querySelector('.rr')&&!document.querySelector('.rp-h').disabled&&document.querySelectorAll('.rp').length===1}", arg=lv, timeout=90000); g.wait_for_timeout(600)
            g.wait_for_function("!document.querySelector('.rp')"); g.wait_for_timeout(1300); pic(g, f"{sz}_dali"); ok(len(g.evaluate(skr)) == 3, f"{sz}: у рюкзаку не три репортажі {g.evaluate(skr)}"); ok("/fotolab/" in g.url and g.locator(".rc").first.is_visible(), f"{sz}: після виходу не у ФотоЛабі"); c.close(); print("✓", sz, "репортаж із міста", flush=True)
        if "try" in parts:
            c, g = page(sz); g.wait_for_selector(".rc"); tap(g, "[data-go=try]"); ready(g); pic(g, f"{sz}_try0")
            for k in ("det", "wide", "mid"):
                s = g.evaluate(SPOT, [k]); 
                if not ok(s, f"{sz}: кадр {k} нема звідки зняти"): break
                for a in range(4):
                    shoot(g)
                    if g.locator(".rr h2.ok").count(): break
                    if a < 3: tap(g, ".rr .go"); g.wait_for_timeout(700); g.evaluate(SPOT, [k])
                ok(g.locator(".rr h2.ok").count(), f"{sz}: кадр {k} не прийнято: " + g.inner_text(".rr h2")); pic(g, f"{sz}_try_{k}"); seen(g, sz, k); tap(g, ".rr .go"); g.wait_for_timeout(200)
            g.wait_for_selector(".rr textarea"); cap(g, sz, "try"); ok(g.evaluate(m).get("try") == 3, f"{sz}: три кадри без зірок"); tap(g, ".rr [data-n]"); g.wait_for_function("!document.querySelector('.rp')"); c.close(); print("✓", sz, "три кадри", flush=True)
        def catch(g, tag):    # чекаємо на мить і тиснемо; замалий герой — додаємо зум
            n = 0
            for a in range(14):
                g.evaluate("()=>new Promise(r=>{const X=__RP.S,R=X.R,t=setInterval(()=>{const m=R.M[X.gi],e=R.el();if(e>m.a+.02&&e<m.b-.03){clearInterval(t);r()}},4)})"); L = g.evaluate("()=>{document.querySelector('.rp-h').click();return[...document.querySelectorAll('.rr li')].map(x=>x.innerText.replace(/\\n/g,' '))}"); g.wait_for_selector(".rr .go"); t = g.inner_text(".rr .go"); pic(g, f"{sz}_{tag}_{a}")
                if a == 0: seen(g, sz, tag)
                tap(g, ".rr .go"); g.wait_for_timeout(200)
                if "Зібрати" in t: return True
                if "ще раз" in t:
                    if any("займає лише" in x for x in L): g.evaluate("()=>__RP.S.zoom(Math.min(4,__RP.S.R.z*1.35))")
                    elif any("не весь" in x or "немає" in x for x in L): g.evaluate("()=>__RP.S.zoom(Math.max(1,__RP.S.R.z/1.3))")
            return ok(False, f"{sz} {tag}: мить не ловиться {L}")
        if "mit" in parts:
            c, g = page(sz); g.wait_for_selector(".rc"); i = sizes.index(sz) % 3; tap(g, "[data-go=mit]"); g.wait_for_selector(".rf"); g.wait_for_timeout(300); pic(g, f"{sz}_filmy"); tap(g, f"[data-r='{i}']"); ready(g); pic(g, f"{sz}_mit"); g.wait_for_timeout(300)
            if catch(g, "mit"): g.wait_for_selector(".rr [data-s]"); pic(g, f"{sz}_mit_kartka"); tap(g, ".rr [data-s]"); g.wait_for_function("/рюкзаку/.test(document.querySelector('.rr [data-s]').textContent)"); ok(g.evaluate(m).get("mit") == 3, f"{sz}: миті без зірок"); tap(g, ".rr [data-n]"); g.wait_for_function("!document.querySelector('.rp')")
            c.close(); print("✓", sz, "упіймай мить", flush=True)
        if "svij" in parts:   # учень робить три мультики в МультСтудії: з діями, покадровий і порожній — і знімає їх
            c, g = page(sz, "/seredovyshcha/multstudiia/?set="); g.wait_for_function("window.__MS&&__MS.D&&window.KIT"); g.wait_for_timeout(1500); g.evaluate("document.querySelectorAll('dialog[open]').forEach(d=>d.close())")
            def her(k): tap(g, "#addA"); tap(g, f"dialog[open] [data-k={k}]"); g.wait_for_function("!document.querySelector('dialog[open]')"); g.wait_for_timeout(400)
            def put(n): tap(g, "#kSkrB"); tap(g, "[data-m=putf]"); g.wait_for_selector("#skrN"); g.fill("#skrN", n); tap(g, "#skrOk"); g.wait_for_function("n=>SKR.list({kind:'film'}).then(l=>l.some(r=>r.name===n))", arg=n); g.evaluate("document.querySelectorAll('dialog[open]').forEach(d=>d.close())"); g.wait_for_timeout(200)
            her("cat"); her("robot"); put("Порожній"); tap(g, ".rl.mo"); tap(g, "#pal [data-a=jump]"); tap(g, "#pal [data-a=toCam]"); tap(g, ".rl.lo"); tap(g, "#pal [data-a=wave]"); put("Мій мультик")
            tap(g, "#mFr"); g.wait_for_selector("#bShot"); g.wait_for_timeout(500); tap(g, ".rl.mov")
            for q in ("stand", "stand", "up", "up", "up", "wave", "wave", "wave", "stand", "stand"): tap(g, f"[data-p={q}]"); g.wait_for_timeout(80); tap(g, "#bShot"); g.wait_for_timeout(250)
            ok(g.evaluate("__MS.D.frames.length") == 10, f"{sz}: кадрів не 10"); put("Покадровий"); g.goto(BASE + "/seredovyshcha/fotolab/#rep"); g.wait_for_selector(".rc"); g.wait_for_timeout(600); ok(not g.locator("dialog[open]").count(), f"{sz}: за посиланням #rep вікно закриває завдання")
            for i, n in enumerate(("Порожній", "Мій мультик", "Покадровий")):
                tap(g, "[data-go=mit]"); g.wait_for_selector("[data-f]"); ok(g.locator("[data-f]").count() == 3, f"{sz}: у списку не три свої мультики"); pic(g, f"{sz}_svoi") if i == 0 else None; tap(g, f"[data-f]:has-text('{n}')"); g.wait_for_selector(".rp"); ready(g)
                if i == 0: g.wait_for_selector(".rr h2.no"); pic(g, f"{sz}_porozhnii"); tap(g, ".rr .go"); g.wait_for_selector("[data-f]"); g.wait_for_function("!document.querySelector('.rp')"); tap(g, "[data-back]"); continue
                M = g.evaluate("__RP.S.R.M.map(m=>m.who.join()+' '+m.txt)"); print(f"  {sz} «{n}»: {M}"); ok(M, f"{sz}: у мультику «{n}» не знайдено миті"); pic(g, f"{sz}_svij{i}")
                if catch(g, f"svij{i}"): g.wait_for_selector(".rr [data-s]"); pic(g, f"{sz}_svij{i}_kartka"); tap(g, ".rr [data-n]"); g.wait_for_function("!document.querySelector('.rp')")
                else: break
            c.close(); print("✓", sz, "свої мультики", flush=True)
        if "mista" in parts:
            for tag, ls in (("своє", {"mb-last": "7", "env-misto7": json.dumps({"done": {}, "from": 60, "seen": [[8, 0]] * 5}), "mb-list": '{"solo":1}'}), ("класу", {"mb-last": "6", "mk-6": json.dumps("1~6~6-А~4~9~88530~10000~10000~0.0.2.4.6~4.3.2.1.0")})):
                c, g = page(sz, ls=ls); g.wait_for_selector(".rc"); before = g.evaluate("JSON.stringify(Object.entries(localStorage).filter(e=>/^(env-misto|mb-|mk-)/.test(e[0])).sort())"); tap(g, "[data-go=city]"); ready(g); r = g.evaluate("[__RP.S.R.name,__RP.S.R.future,__RP.S.R.built.length,__RP.S.b.n,__RP.S.R.built.includes(__RP.S.R.b.findIndex(b=>b.n===__RP.S.b.n))]"); print("  ", sz, tag, r)
                ok(not r[1] and r[4], f"{sz}: місто {tag}: не те місто або подія біля недобудованої споруди {r}"); pic(g, f"{sz}_misto_{'klas' if tag == 'класу' else 'svoie'}")
                s = g.evaluate(SPOT, [1]); ok(s, f"{sz}: місто {tag}: нема звідки зняти"); L = shoot(g); ok(all(x.startswith("✓") for x in L), f"{sz}: місто {tag}: {L}"); g.go_back(); g.wait_for_function("!document.querySelector('.rp')")
                ok(before == g.evaluate("JSON.stringify(Object.entries(localStorage).filter(e=>/^(env-misto|mb-|mk-)/.test(e[0])).sort())"), f"{sz}: зйомка змінила місто учня ({tag})"); c.close()
            print("✓", sz, "своє місто й місто класу", flush=True)
        if "vilno" in parts:
            c, g = page(sz); g.wait_for_selector(".rc"); tap(g, "[data-v=f]"); pic(g, f"{sz}_vilno"); tap(g, "[data-go=fcity]"); ready(g)
            for _ in range(2): tap(g, ".rp-h"); g.wait_for_timeout(700)
            ok(g.locator(".rp-c img").count() == 2, f"{sz}: вільні фото не з'явились"); tap(g, ".rp-x"); g.wait_for_selector(".rr .gr"); pic(g, f"{sz}_albom"); seen(g, sz, "альбом"); tap(g, ".rr [data-i]"); g.wait_for_function("/рюкзаку/.test(document.querySelector('.rr [data-i]').textContent)"); ok(any(x.startswith("bg:") for x in g.evaluate(skr)), f"{sz}: фото не лягло фоном"); tap(g, ".rr .go"); g.wait_for_function("!document.querySelector('.rp')"); g.wait_for_timeout(1200); pic(g, f"{sz}_shcho_dali")
            tap(g, "dialog[open] .x, dialog[open] [aria-label^=Закр]") if g.locator("dialog[open]").count() else None
            c.close(); print("✓", sz, "вільно", flush=True)
    b.close()
if turnbad: ok(False, f"повертання не в той бік: {turnbad}")
print("❌ " + "\n".join(bad) if bad else "✅ «Репортер»: усе гаразд"); sys.exit(1 if bad else 0)
