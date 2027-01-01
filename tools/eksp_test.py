#!/usr/bin/env python3
"""🧭 Експедиція тижня (/ekspedytsiia/), дотиками: старт, зупинки зараховуються за справжніми роботами в рюкзаку й журналом ігор, шлях назад із середовища,
щоденник, трофей раз, штамп, новий тиждень, стара незакінчена, «Новий учень». Частини: shliakh (телефон, справжнє Ательє), kinets (усі чотири історії до кінця), rozmir (6 розмірів екрана).
Запуск: python3 tools/eksp_test.py [http://localhost:8765] [частина…]   CHROME_PATH=/шлях; SHOTS=тека"""
import json, os, sys
from playwright.sync_api import sync_playwright
A = sys.argv[1:]; BASE = next((a for a in A if a.startswith("http")), "http://localhost:8765").rstrip("/"); ONLY = [a for a in A if not a.startswith("http")]
SH = os.environ.get("SHOTS"); bad = []
def ck(ok, m): print(("✓ " if ok else "❌ ") + m, flush=True); ok or bad.append(m)
def shot(g, n, full=False): SH and g.screenshot(path=f"{SH}/ek-{n}.png", full_page=full)
P = "/ekspedytsiia/"
# робота, яку лишає середовище: той самий SKR.put, що й на сайті
PUT = """async([kind,from,name,ext])=>{const c=document.createElement('canvas');c.width=640;c.height=kind==='hero'?900:400;const x=c.getContext('2d');if(kind!=='hero'){x.fillStyle='#fff';x.fillRect(0,0,640,400);['#4dabf7','#51cf66','#ffd43b','#ff8787'].forEach((q,i)=>{x.fillStyle=q;x.fillRect(80+i*130,340-(i+1)*62,90,(i+1)*62)})}else{x.fillStyle='#ff922b';x.beginPath();x.arc(320,250,180,0,7);x.fill();x.fillStyle='#7048e8';x.fillRect(200,420,240,430)}
 const f=['film','doc','game','sound'].includes(kind)?{file:new Blob(['{"x":'+Math.random()+'}'],{type:'application/json'}),ext,thumb:c,open:from}:{img:c};return SKR.put({kind,name,from,...f})}"""
ROW = "([g,n])=>{const o=JSON.parse(localStorage.getItem('env-dani')||'{\"v\":1}');o[g]=o[g]||[];for(let i=0;i<n;i++)o[g].push([Date.now()+i,g==='ryb'?'Карась':g==='ferma'?'Горох':'Міст',+(.5+i*.3).toFixed(2),60,0]);localStorage.setItem('env-dani',JSON.stringify(o))}"
W = {"ryba": [("put", "hero", "atelie", "Репортер"), ("row", "ryb", 5), ("put", "poster", "tablytsi", "Мій улов"), ("put", "film", "multstudiia", "Репортаж", ".json")],
     "yarm": [("row", "ferma", 4), ("put", "poster", "tablytsi", "Виторг"), ("put", "poster", "dyzain", "Афіша")],
     "hon": [("put", "sound", "multstudiia", "Мій клич", ".wav"), ("row", "frid", 4), ("put", "poster", "tablytsi", "Час"), ("put", "doc", "prezentatsiia", "Нагороди", ".pptx")],
     "kino": [("put", "hero", "barvynka", "Зірка"), ("put", "game", "hramaisternia", "Гра", ".json"), ("put", "film", "multstudiia", "Фільм", ".json"), ("put", "poster", "dyzain", "Афіша")]}
def do(g, s):
    if s[0] == "row":
        g.evaluate(ROW, [s[1], s[2]])
        if s[1] == "frid": g.evaluate("localStorage.setItem('env-zvuk','{\"frid\":{\"mus\":{\"id\":\"x\",\"n\":\"Мій клич\"}}}')")
    else: g.evaluate(PUT, list(s[1:]) + [""] * (5 - len(s)))
def go(g, q=""): g.goto(BASE + P + q, wait_until="load"); g.wait_for_selector(".st")
def fits(g):
    return g.evaluate("()=>{const w=innerWidth,b=[];document.querySelectorAll('main *').forEach(e=>{if(e.closest('svg')||!e.offsetParent)return;const r=e.getBoundingClientRect();if(r.right>w+1||r.left<-1&&!e.closest('.em')){if(!e.closest('.em'))b.push(e.tagName+'.'+e.className+' '+Math.round(r.right))}});if(document.documentElement.scrollWidth>w+1)b.push('scroll '+document.documentElement.scrollWidth);document.querySelectorAll('main p,main h3,main b,main small,main .rs,main a,main button,main li').forEach(e=>{if(e.offsetParent&&!e.closest('svg')&&parseFloat(getComputedStyle(e).fontSize)<15)b.push('дрібно '+e.textContent.slice(0,20))});return b.slice(0,6)}")

def shliakh(mk):
    g, er = mk(360, 654); go(g); shot(g, "1"); ck(g.locator(".st").count() == 4 and g.locator(".st .btn").count() == 0, "до старту: чотири зупинки, одна кнопка"); g.locator("#go").tap(); g.wait_for_selector(".st.on"); g.wait_for_timeout(900); shot(g, "2")
    # старе не рахується: робота була до старту
    ck(g.locator(".st.ok").count() == 0, "на старті нічого не зараховано"); g.locator(".st.on .btn").tap(); g.wait_for_url("**/atelie/"); g.wait_for_function("window.__at&&window.SKR", timeout=30000)
    ck(g.evaluate("(()=>{SKR.menu({env:'atelie'});const a=document.querySelector('.skr-menu a');return a.textContent+a.getAttribute('href')})()").find("експедиції") >= 0, "меню 🎒 в Ательє веде на карту експедиції"); g.locator(".skr-dlg .skr-x").tap()
    g.evaluate(PUT, ["hero", "atelie", "Репортер", ""]); g.evaluate("SKR.next({env:'atelie',force:1,items:['film','game','box']})"); g.wait_for_selector(".skr-nx.on"); g.wait_for_timeout(400); shot(g, "3"); ck(g.locator(".skr-nx .o").count() == 3 and g.locator(".skr-nx .o.go").count() == 1, "картка «Що далі?»: експедиція перша, головна кнопка одна")
    g.locator(".skr-nx .o").first.tap(); g.wait_for_selector(".st.ok"); g.wait_for_timeout(700); shot(g, "4"); ck(g.locator(".st.ok").count() == 1 and g.locator(".st.on .hr").count() == 1 and "Репортер" in g.inner_text(".st.ok .rs"), "першу зупинку зараховано, герой учня стоїть на наступній")
    g.evaluate(ROW, ["ryb", 2]); g.reload(wait_until="load"); g.wait_for_selector(".st.on .br"); ck("2 з 5" in g.inner_text(".st.on"), "Рибалка: видно 2 з 5"); shot(g, "5")
    ck(g.evaluate("SKR.PUPIL.test('env-eksp')"), "«Новий учень» прибирає експедицію"); g.evaluate("(()=>{const o=JSON.parse(localStorage.getItem('env-eksp'));o.cur.w--;localStorage.setItem('env-eksp',JSON.stringify(o))})()"); g.reload(wait_until="load"); g.wait_for_selector(".st.on"); ck("почекає" in g.inner_text(".hd"), "новий тиждень: незакінчену можна закінчити")
    g.on("dialog", lambda d: d.accept()); g.locator("#dr").tap(); g.wait_for_selector("#go"); ck(g.evaluate("!EKSP.get().cur"), "«Почати іншу» скидає лише експедицію"); ck(g.evaluate("SKR.list().then(a=>a.length)") == 1, "роботи лишилися в рюкзаку"); ck(not er, f"без помилок {er[:2]}")

def kinets(mk):
    g, er = mk(390, 780)
    for i, (k, S) in enumerate(W.items()):
        go(g, "?k=" + k); g.locator("#go").tap(); g.wait_for_selector(".st.on")
        for n, s in enumerate(S):
            ck(g.locator(".st.ok").count() == n, f"{k}: зупинка {n + 1} ще не зарахована") if g.locator(".st.ok").count() != n else None
            do(g, s); g.reload(wait_until="load"); g.wait_for_function("n=>document.querySelectorAll('.st.ok').length===n", arg=n + 1, timeout=10000)
        if i == 0: g.wait_for_selector(".trof-w", timeout=15000); g.wait_for_timeout(1500); shot(g, "trof"); ck("Компас мандрівника" in g.inner_text(".trof-w"), "трофей за першу експедицію"); g.locator(".trof-w button").tap()
        else: g.wait_for_timeout(1500); ck(g.locator(".trof-w").count() == 0, f"{k}: трофей не дається вдруге")
        g.wait_for_timeout(700); g.locator("#cv").scroll_into_view_if_needed(); px = g.evaluate("()=>{const c=document.querySelector('#cv'),d=c.getContext('2d').getImageData(0,0,1200,900).data,s=new Set();for(let i=0;i<d.length;i+=4000)s.add(d[i]>>4<<8|d[i+1]>>4<<4|d[i+2]>>4);return s.size}"); ck(px > 12, f"{k}: щоденник намальовано ({px} кольорів)")
        if SH: import base64; open(f"{SH}/ek-shch-{k}.png", "wb").write(base64.b64decode(g.evaluate("document.querySelector('#cv').toDataURL()").split(",")[1]))
        if i == 0: g.locator("#bg").tap(); g.wait_for_function("document.querySelector('#bg').textContent.includes('Уже')"); ck(g.evaluate("SKR.list().then(a=>a[0].from==='ekspedytsiia'&&a[0].kind==='poster')"), "щоденник у рюкзаку"); shot(g, "fin", True)
        ck(g.locator(".sts li:not(.no)").count() == i + 1, f"{k}: штамп {i + 1} з 4")
    ck(g.evaluate("Object.keys(JSON.parse(localStorage.trofei)).join()") == "ekspedytsiia", "трофей один"); ck(g.evaluate("EKSP.plan(0).k+EKSP.plan(1).k+EKSP.plan(4).k+EKSP.plan(3).k+EKSP.week(new Date(2026,11,28))+EKSP.week(new Date(2027,0,3,23))+EKSP.week(new Date(2027,0,4))") == "rybayarmrybakino001", "історії міняються щопонеділка"); ck(not er, f"без помилок {er[:2]}")

def vykhid(mk):
    """учень зняв мультик і одразу пішов на карту через 🎒: робота мусить лягти в рюкзак сама"""
    g, er = mk(390, 780); go(g); g.locator("#go").tap(); g.wait_for_selector(".st.on")
    g.goto(BASE + "/seredovyshcha/multstudiia/index.html", wait_until="load"); g.wait_for_function("window.__MS&&window.SKR", timeout=60000); g.wait_for_timeout(2500); d = g.locator("dialog[open] button", has_text="6"); d.count() and d.first.tap(); g.wait_for_timeout(500)
    g.locator("button.rl.her").tap(); g.locator("#addA").tap(); g.wait_for_timeout(500); g.locator("dialog[open] button", has_text="Котик").first.tap(); g.wait_for_timeout(500); g.locator("button.rl.lo").tap(); g.locator(".blk[data-a=say]:visible").tap(); i = g.locator('input[data-f="t"]:visible').last; i.fill("Привіт з експедиції"); n = g.evaluate("SKR.list({kind:'film'}).then(a=>a.length)")
    g.locator("#kSkrB").tap(); g.locator(".skr-menu a[data-ek]").tap(); g.wait_for_url("**/ekspedytsiia/**", timeout=20000); g.wait_for_selector(".st"); f = g.evaluate("SKR.list({kind:'film'}).then(a=>a.map(x=>x.id))"); ck(n == 0 and len(f) == 1, f"мультик ліг у рюкзак при виході на карту ({n} → {len(f)})")
    t = g.evaluate("SKR.list({kind:'film'}).then(a=>SKR.get?SKR.get(a[0].id):a[0]).then(r=>(r.blob||r.file).text())"); ck("Привіт з експедиції" in t, "у мультику останні слова учня");
    g.go_back(wait_until="load"); g.wait_for_function("window.__MS&&window.SKR&&__MS.D.actors.length", timeout=60000); g.wait_for_timeout(1500); g.locator("#kSkrB").tap(); g.locator(".skr-menu [data-m=putf]").tap(); g.locator("#skrOk").tap(); g.wait_for_selector(".skr-nx.on"); g.wait_for_timeout(500); shot(g, "v"); g.locator(".skr-nx a.o").first.tap(); g.wait_for_url("**/ekspedytsiia/**", timeout=20000); g.wait_for_selector(".st"); f = g.evaluate("SKR.list({kind:'film'}).then(a=>a.filter(x=>!x.auto).length+'+'+a.filter(x=>x.auto).length)"); ck(f == "1+1", f"після «Покласти мультик» картка веде на карту, без зайвих копій ({f})"); ck(not er, f"без помилок {er[:2]}")

def rozmir(mk):
    for w, h in ((320, 568), (360, 654), (740, 360), (820, 1180), (1024, 768), (1366, 768)):
        g, er = mk(w, h); go(g); b = fits(g); shot(g, f"r{w}a", True); g.locator("#go").tap(); g.wait_for_selector(".st.on"); do(g, W["ryba"][0]); g.evaluate(ROW, ["ryb", 3]); g.reload(wait_until="load"); g.wait_for_selector(".st.ok"); g.wait_for_timeout(500); b += fits(g); shot(g, f"r{w}b", True)
        ck(not b, f"{w}×{h}: усе в межах і читабельно {b}"); ck(not er, f"{w}: без помилок {er[:2]}"); g.context.close()

with sync_playwright() as p:
    o = {"executable_path": os.environ["CHROME_PATH"]} if os.environ.get("CHROME_PATH") else {}
    b = p.chromium.launch(args=["--no-sandbox", "--headless=shell", "--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"], **o)
    def mk(w, h):
        c = b.new_context(viewport={"width": w, "height": h}, has_touch=True, is_mobile=w < 900, locale="uk-UA", service_workers="block"); c.route(lambda u: not u.startswith((BASE, "data:", "blob:")), lambda r: r.abort()); c.set_default_timeout(20000); g = c.new_page(); er = []; g.on("pageerror", lambda e: er.append(str(e)[:200])); return g, er
    for n, f in (("shliakh", shliakh), ("kinets", kinets), ("vykhid", vykhid), ("rozmir", rozmir)):
        if ONLY and n not in ONLY: continue
        try: f(mk)
        except Exception as e: ck(False, f"{n}: {str(e)[:400]}"); b.contexts and b.contexts[-1].pages and shot(b.contexts[-1].pages[-1], n + "-err")
        for c in b.contexts: c.close()
    b.close()
print("❌ " + str(len(bad)) if bad else "✅ експедиція тижня"); sys.exit(1 if bad else 0)
