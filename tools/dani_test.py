#!/usr/bin/env python3
"""📊 Числа з ігор → таблиця → діаграма → слайд, дотиками на телефоні (site/dani-ihor.js, seredovyshcha/tablytsi/ihry.js).
Гра записує результат, на фініші з'являється одна пропозиція «у таблицю», файл .xlsx лягає в рюкзак і відкривається з тими самими числами,
завдання рахуються від чисел учня, діаграма стає на слайд, «Продовжуємо» не стирає роботу, без даних є запрошення пограти.
Запуск: python3 tools/dani_test.py [http://localhost:8765] [ryb|ferma|frid|tab]   CHROME_PATH=/шлях — свій браузер"""
import json, os, re, sys
from playwright.sync_api import sync_playwright
A = sys.argv[1:]; BASE = next((a for a in A if a.startswith("http")), "http://localhost:8765").rstrip("/"); ONLY = [a for a in A if not a.startswith("http")]
HERE = os.path.dirname(os.path.abspath(__file__)); bad = []
D = {"v": 1, "ryb": [[i, *r] for i, r in enumerate([("Карась", .45, 62, 0), ("Окунь", .8, 70, 1), ("Плітка", .2, 66, 0), ("Лящ", 2.1, 58, 2)], 1)],
     "ferma": [[1, "Редиска", .45, 180], [2, "Горох", .66, 160], [3, "Броколі", .4, 260]], "frid": [[1, "Перший міст", 31.42, 2, 120], [2, "Перший міст", 28.1, 0, 150], [3, "Печера", 44.9, 1, 300]], "nw": {"ryb": 4, "ferma": 3, "frid": 3}}
F = {"ryb": ["=СУМ(D2:D6)", "=МАКС(D2:D6)", "=ОКРУГЛ(СЕРЕДНЄ(D2:D6);1)", "=РАХУНОКЯКЩО(C2:C6;0)"], "frid": ["=МІН(D2:D5)", "=ОКРУГЛ(СЕРЕДНЄ(D2:D5);1)", "=СУМ(B2:B5)", "=РАХУНОКЯКЩО(B2:B5;0)"],
     "ferma": ["=СУМ(D2:D6)", "=МАКС(D2:D6)", "=ОКРУГЛ(СЕРЕДНЄ(B2:B6);1)", '=РАХУНОКЯКЩО(B2:B6;">0,5")']}
def ck(ok, m):
    print(("✓ " if ok else "❌ ") + m); ok or bad.append(m)

def play(g, k):
    if k == "ryb":
        g.evaluate("__ryb.force='karas'"); g.tap("#cast")
        for _ in range(160):
            s = g.evaluate("()=>{const r=__ryb;if(r.state==='wait')for(const c of r.bait)r.onChar(c);if(r.state==='reel'){const t=r.text;for(let i=r.pos;i<t.length;i++)r.onChar(t[i])}return r.state}")
            if s == "card": break
            g.wait_for_timeout(300)
        return "#cTab"
    if k == "ferma":
        g.evaluate("()=>{__ferma.start(0);document.querySelector('#ov').hidden=true;const s=__ferma.st;s.trays[0].crop='goroh';s.trays[0].g=1.02;s.trays[1].crop='redys';s.trays[1].g=1.02}")
        g.locator("#tabs button >> nth=1").tap(); g.locator('#tabs [data-t="pult"]').tap(); g.locator("#body [data-a=harvall]").tap(); return "#ov [data-a=tab]"
    P = re.search(r'PLAY = """(.*?)"""', open(HERE + "/fririder_test.py", encoding="utf-8").read(), re.S).group(1); R = json.load(open(HERE + "/fririder_proizd.json", encoding="utf-8"))
    g.wait_for_function("window.FR&&FR.ALL"); g.evaluate(P, ["n1", R["n1"]["a"], 999, None]); return "#mSkr"

def game(ctx, k):
    url, n = {"ryb": ("/rybalka/", 5), "ferma": ("/ferma/?k=6", 5), "frid": ("/fririder/", 4)}[k]
    g = ctx.new_page(); er = []; g.on("pageerror", lambda e: er.append(str(e)[:200])); g.on("dialog", lambda d: d.accept())
    g.goto(BASE + url, wait_until="load"); g.wait_for_timeout(2500); b = play(g, k); g.wait_for_selector(b, timeout=20000); g.wait_for_timeout(1200)
    ck("таблицю" in g.inner_text(b), f"{k}: на фініші є кнопка «у таблицю»")
    g.locator(b).tap(); g.wait_for_selector(".skr-nx.on .o.go", timeout=15000); g.wait_for_timeout(400); g.locator(".skr-nx .o.go").tap()
    g.wait_for_function("window.KIT&&typeof sh!=='undefined'&&typeof sh.value('B2')==='number'&&document.querySelector('#fName').value.length>8", timeout=20000); g.wait_for_timeout(500)
    ck(g.evaluate("k=>KIT.set==='ihry_'+k", k) and typeof(g, f"B{n+1}") and not typeof(g, f"B{n+2}"), f"{k}: у ТаблиціЛаб ті самі {n} рядків")
    ck(g.evaluate("(document.querySelector('.gridw').getBoundingClientRect().right)-document.querySelector('td[data-c=\"3\"],#g tbody tr td:nth-child(5)').getBoundingClientRect().left>40"), f"{k}: головне число видно на телефоні")
    g.evaluate("()=>{['A1','B1','C1','D1'].forEach(r=>sh.bold[r]=1);changed()}")
    st = lambda r, v: g.evaluate("([r,v])=>{sh.set(r,v);changed()}", [r, v])
    if k == "ferma": [st(f"D{r}", f"=B{r}*C{r}") for r in range(2, n + 2)]
    for i, f in enumerate(F[k]): st(f"G{i+2}", f)
    if k == "ryb":
        g.evaluate("n=>{anc={c:0,r:1};act={c:3,r:n};render()}", n); g.tap('[data-t="dat"]'); g.locator("#bSortD").tap()
    g.evaluate("n=>{anc={c:0,r:1};act={c:3,r:n};render()}", n); g.tap('[data-t="ins"]'); g.locator("#bChart").tap(); g.fill("#cTitle", "Моя діаграма"); g.locator("#dChart button[value=ok]").tap(); g.wait_for_timeout(900)
    g.locator("#bChBag").tap(); g.wait_for_selector(".skr-nx.on .o.go", timeout=9000); g.wait_for_timeout(300)
    t = g.evaluate("[document.querySelectorAll('#kTasks li.ok').length,document.querySelectorAll('#kTasks li').length]"); ck(t[0] == t[1], f"{k}: усі завдання зараховано {t}")
    white = g.evaluate("()=>SKR.list({kind:'poster'}).then(a=>SKR.get(a[0].id)).then(r=>createImageBitmap(r.blob)).then(b=>{const c=document.createElement('canvas');c.width=b.width;c.height=b.height;const x=c.getContext('2d');x.drawImage(b,0,0);const d=x.getImageData(3,3,1,1).data;return d[0]>250&&d[3]>250})"); ck(white, f"{k}: діаграма в рюкзаку на білому тлі")
    if k == "ryb":
        g.evaluate("()=>document.dispatchEvent(new Event('visibilitychange'))"); id = g.evaluate("st.skr"); g.locator(".skr-nx .o.go").tap(); g.wait_for_function("location.pathname.includes('prezentatsiia')&&window.KIT", timeout=20000); g.wait_for_timeout(2500)
        ck(g.evaluate("()=>document.querySelectorAll('#app img,#app image').length>0"), "діаграма стала на слайд")
        g.goto(BASE + "/seredovyshcha/tablytsi/?set=ihry_ryb#skr=" + id, wait_until="load"); g.wait_for_timeout(2000); ck(typeof(g, "G2") and g.evaluate("!!chart"), "та сама таблиця відкривається з формулами й діаграмою")
    ck(not er, f"{k}: без помилок {er[:2]}"); g.close()
def typeof(g, r): return g.evaluate("r=>typeof sh.value(r)==='number'", r)

def tab(b, new):
    c = new(b, None); g = c.new_page(); g.goto(BASE + "/seredovyshcha/tablytsi/?set=ihry_ryb", wait_until="load"); g.wait_for_timeout(1200)
    a = g.locator("#ihNo a"); ck(a.count() == 1 and a.is_visible() and a.get_attribute("href") == "/rybalka/", "без чисел: запрошення пограти в Рибалку")
    ck(g.evaluate("document.querySelectorAll('#kTasks li.ok').length") == 0, "без чисел жодне завдання не зараховане")
    m = g.evaluate("()=>{const a={v:1,ryb:[[1,'А',1,1,0],[3,'В',1,1,0]],sf:{Горох:2}},b={v:1,ryb:[[1,'А',1,1,0],[2,'Б',1,1,0]],sf:{Горох:1,Редиска:3}};return JSON.stringify(DANI.merge(a,b))}"); m = json.loads(m)
    ck([r[1] for r in m["ryb"]] == ["А", "Б", "В"] and m["sf"] == {"Горох": 2, "Редиска": 3}, "журнали з двох пристроїв складаються без повторів"); c.close()

def new(b, d):
    c = b.new_context(viewport={"width": 360, "height": 654}, has_touch=True, is_mobile=True, locale="uk-UA", service_workers="block")
    c.route(lambda u: not u.startswith((BASE, "data:", "blob:")), lambda r: r.abort())
    c.add_init_script("try{localStorage.setItem('ih-tour-kit','1');sessionStorage.setItem('ryb-mode','0');" + (f"if(!localStorage.getItem('env-dani'))localStorage.setItem('env-dani',{json.dumps(json.dumps(d, ensure_ascii=False), ensure_ascii=False)})" if d else "") + "}catch(e){}"); return c

with sync_playwright() as p:
    o = {"executable_path": os.environ["CHROME_PATH"]} if os.environ.get("CHROME_PATH") else {}
    b = p.chromium.launch(args=["--no-sandbox", "--headless=shell", "--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"], **o)
    for k in ("tab", "ryb", "ferma", "frid"):
        if ONLY and k not in ONLY: continue
        try:
            if k == "tab": tab(b, new)
            else: c = new(b, D); game(c, k); c.close()
        except Exception as e: ck(False, f"{k}: {str(e)[:300]}")
    b.close()
print("❌ " + str(len(bad)) if bad else "✅ числа з ігор доходять до слайда"); sys.exit(1 if bad else 0)
