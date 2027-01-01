#!/usr/bin/env python3
"""🎙 Свій звук у іграх, дотиками на телефоні: запис у МультСтудії з ефектом → рюкзак → Фрірайдер (заїзд, фініш, падіння) і ГраМайстерня (музика, монета, шкода, перемога).
Перевіряє також: звук справді чути в міксі, без запису в рюкзаку грає звук гри, у грі друга чужих звуків немає, «Новий учень» забирає вибір (site/zvuk-ihor.js).
Запуск: python3 tools/zvuk_test.py [http://localhost:8765] [studio|frid|hra]   CHROME_PATH=/шлях; SHOTS=тека"""
import json, os, re, sys
from playwright.sync_api import sync_playwright
A = sys.argv[1:]; BASE = next((a for a in A if a.startswith("http")), "http://localhost:8765").rstrip("/"); ONLY = [a for a in A if not a.startswith("http")]
HERE = os.path.dirname(os.path.abspath(__file__)); SH = os.environ.get("SHOTS"); bad = []
def ck(ok, m): print(("✓ " if ok else "❌ ") + m); ok or bad.append(m)
# короткий «наспіваний» запис: тиша, три ноти, тиша (WAV)
WAV = """async names=>{const R=22050,mk=f=>{const n=R*1.5|0,v=new DataView(new ArrayBuffer(44+n*2)),W=(o,s)=>[...s].forEach((c,i)=>v.setUint8(o+i,c.charCodeAt(0)));W(0,'RIFF');v.setUint32(4,36+n*2,true);W(8,'WAVEfmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,R,true);v.setUint32(28,R*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);W(36,'data');v.setUint32(40,n*2,true);
 for(let i=0;i<n;i++){const t=i/R,on=t>.25&&t<1.2;v.setInt16(44+i*2,on?Math.sin(6.283*f*(1+Math.floor(t*4)*.12)*t)*6000:0,true)}return new Blob([v.buffer],{type:'audio/wav'})};
 for(let i=0;i<60&&!window.SKR;i++)await new Promise(r=>setTimeout(r,100));for(const [i,n] of names.entries())await SKR.put({kind:'sound',file:mk(330+i*110),name:n,from:'multstudiia',ext:'.wav',open:'multstudiia'})}"""
PLAY = re.search(r'PLAY = """(.*?)"""', open(HERE + "/fririder_test.py", encoding="utf-8").read(), re.S).group(1); PR = json.load(open(HERE + "/fririder_proizd.json", encoding="utf-8"))
def shot(g, n): SH and g.screenshot(path=f"{SH}/zv-{n}.png")
def vis(g, n):  # усе в межах екрана й читабельно
    r = g.evaluate("s=>[...document.querySelectorAll(s)].filter(e=>e.offsetParent).map(e=>{const b=e.getBoundingClientRect();return[b.left,b.right,parseFloat(getComputedStyle(e).fontSize)]})", n)
    w = g.viewport_size["width"]; return bool(r) and all(a >= 0 and b <= w + 1 and f >= 14 for a, b, f in r)

def studio(c):
    g = c.new_page(); er = []; g.on("pageerror", lambda e: er.append(str(e)[:200])); g.goto(BASE + "/seredovyshcha/multstudiia/", wait_until="load"); g.wait_for_function("window.__MS&&window.SKR", timeout=60000); g.wait_for_timeout(1500)
    d = g.locator("dialog[open] .x, dialog[open] [aria-label=Закрити]"); d.count() and d.first.tap()
    g.evaluate("document.querySelector('#bSnd').click()"); g.locator("#sRec").tap(); g.wait_for_timeout(1600); g.locator("#sRec").tap(); g.wait_for_selector("#sNew:not([hidden])", timeout=15000)
    g.locator('#sFx [data-fx="robot"]').tap(); g.fill("#sName", "Робоголос"); g.locator("#sSave").tap(); g.locator("#sList [data-sk]").first.tap(); g.wait_for_selector("#skrOk"); g.wait_for_timeout(300); shot(g, "st1"); g.locator("#skrOk").tap()
    g.wait_for_selector(".skr-nx.on"); g.wait_for_timeout(500); shot(g, "st2"); t = g.inner_text(".skr-nx"); ck("Фрірайдер" in t and "ГраМайстерн" in t, "МультСтудія: після «🎒» пропонує дві гри")
    r = g.evaluate("async()=>{const l=(await SKR.list({kind:'sound'}))[0],q=await SKR.get(l.id),a=await new OfflineAudioContext(1,1,44100).decodeAudioData(await q.blob.arrayBuffer());let p=0;a.getChannelData(0).forEach(x=>p=Math.max(p,Math.abs(x)));return{n:q.name,t:q.blob.type,d:a.duration,p}}")
    ck(r["n"] == "Робоголос" and "wav" in r["t"] and .8 < r["d"] < 5.2 and r["p"] > .01, f"ефект «Робот» записано в сам звук: {r}")
    g.locator(".skr-nx a").first.tap(); g.wait_for_selector(".skr-dlg [data-s=fall]", timeout=40000); g.wait_for_timeout(400); shot(g, "st3"); g.locator(".skr-dlg [data-s=fall]").tap(); g.wait_for_selector('#pZ [data-s=fall] [data-do=pl]', timeout=15000); g.wait_for_timeout(500); shot(g, "st4")
    ck("Робоголос" in g.inner_text("#pZ [data-s=fall]"), "звук із картки «Що далі» став на місце у Фрірайдері"); ck(not er, f"без помилок {er[:2]}"); g.close()

def pick(g, row, name):
    g.locator(f'{row} [data-do=go]').tap(); g.wait_for_selector(".skr-dlg"); g.locator(".skr-dlg").get_by_text(name, exact=True).first.tap(); g.wait_for_timeout(350)
    b = g.locator(".skr-dlg button", has_text=re.compile("Взяти")); b.count() and b.first.tap(); g.wait_for_selector(f'{row} [data-do=pl]', timeout=10000)

def frid(c):
    g = c.new_page(); er = []; g.on("pageerror", lambda e: er.append(str(e)[:200])); g.goto(BASE + "/fririder/", wait_until="load"); g.wait_for_function("window.FR&&FR.ALL&&window.SVZ", timeout=60000); g.evaluate(WAV, [["Моя мелодія", "Ура", "Ой-ой"]][0])
    g.evaluate("FR.go('ed')"); g.locator('#tabs [data-p="pZ"]').tap(); g.wait_for_selector("#zv [data-s]"); shot(g, "fr1"); ck(g.locator("#zv [data-s]").count() == 3 and vis(g, "#zv button,#zv small,#zv b"), "Фрірайдер: вкладка «🎙 Звуки», три місця, усе в межах екрана")
    for s, n in (("mus", "Моя мелодія"), ("fin", "Ура"), ("fall", "Ой-ой")): pick(g, f"#zv [data-s={s}]", n)
    g.wait_for_timeout(1200); shot(g, "fr2"); ck(vis(g, "#zv button,#zv small,#zv b"), "Фрірайдер: обрані звуки вміщаються"); ck(g.evaluate("SVZ.log.includes('frid:mus')"), "мелодію чути в гаражі одразу після вибору")
    g.evaluate("document.querySelector('#mus').click()"); g.wait_for_timeout(200); n0 = g.evaluate("SVZ.log.length"); g.locator("#zv [data-s=fin] [data-do=pl]").tap(); g.wait_for_timeout(400); ck(g.evaluate("SVZ.log.length") > n0, "▶ грає запис і з вимкненою музикою"); g.evaluate("document.querySelector('#mus').click()")
    m = g.evaluate("""async()=>{const f=b=>{let s=0,p=0;const d=b.getChannelData(0);d.forEach(x=>{s+=x*x;p=Math.max(p,Math.abs(x))});return[Math.sqrt(s/d.length),p]},S=SVZ.get,a=f(await FR.Music.render('ride',7));SVZ.get=()=>null;const b=f(await FR.Music.render('ride',7));SVZ.get=S;return{own:a,game:b}}""")
    ck(m["own"][0] > .02 and .3 < m["own"][0] / m["game"][0] < 3 and m["own"][1] <= 1.05, f"гучність близька до музики гри, без перевантаження: {m}")
    g.evaluate("SVZ.log.length=0"); r = g.evaluate(PLAY, ["n1", PR["n1"]["a"], 999, None]); g.wait_for_timeout(3800); L = g.evaluate("SVZ.log"); ck("Фініш" in r["h"] and "frid:fin" in L and "frid:mus" in L, f"заїзд: мелодія й звук фінішу зазвучали {L[:6]}"); shot(g, "fr3")
    g.evaluate("""()=>{SVZ.log.length=0;const F=FR;F.startRun({mode:'free',def:F.ALL[0],mapIdx:0});F.S.run=true;let p=0;for(let n=0;n<240*60&&!F.S.over;n++){F.keys.gas=1;F.keys.left=1;F.step()}}"""); g.wait_for_timeout(300); h = g.inner_text("#mH"); ck(("Ой" not in h) or "frid:fall" in g.evaluate("SVZ.log"), f"падіння: свій звук ({h})"); ck("Ой" in h, "тест упав, як і задумано")
    # звук зник із рюкзака: гра йде зі своїм звуком, без помилок
    g.evaluate("async()=>{for(const x of await SKR.list({kind:'sound'}))await SKR.del(x.id)}"); g.reload(wait_until="load"); g.wait_for_function("window.FR&&FR.ALL&&window.SVZ", timeout=60000); g.locator("body").tap(position={"x": 5, "y": 300}); g.wait_for_timeout(600)
    r = g.evaluate(PLAY, ["n1", PR["n1"]["a"], 999, None]); g.wait_for_timeout(400); ck("Фініш" in r["h"] and not g.evaluate("SVZ.log.length"), "записів немає в рюкзаку: грає звук гри"); ck(not er, f"без помилок {er[:2]}"); g.close()

def hra(c):
    g = c.new_page(); er = []; g.on("pageerror", lambda e: er.append(str(e)[:200])); g.goto(BASE + "/hramaisternia/", wait_until="load"); g.wait_for_function("window.HRA&&HRA.G&&window.SVZ", timeout=60000); g.evaluate(WAV, ["Мій ритм", "Дзінь", "Ой", "Перемога"])
    g.locator("#zvD summary").tap(); g.wait_for_selector("#zv [data-s]")
    for s, n in (("mus", "Мій ритм"), ("coin", "Дзінь"), ("hurt", "Ой"), ("win", "Перемога")): pick(g, f"#zv [data-s={s}]", n)
    g.locator("#zvD").scroll_into_view_if_needed(); g.wait_for_timeout(2800); shot(g, "hr1"); ck(vis(g, "#zv button,#zv small,#zv b"), "ГраМайстерня: чотири правила «КОЛИ → мій звук» вміщаються")
    go = """k=>{const G=HRA.G,m=G.m;m.fill('.');m[0]='H';m[1]='c';m[2]='^';m[4]='F';G.r.win="fin";SVZ.log.length=0;HRA.start()}"""; g.evaluate(go); g.locator("#goB").tap(); g.wait_for_timeout(700)
    def st(x, y, w=350): g.evaluate("([x,y])=>HRA.step(x,y)", [x, y]); g.wait_for_timeout(w)
    st(1, 0); st(1, 0, 1700); st(0, 1)
    while g.evaluate("HRA.P.h%HRA.G.s") < 4: st(1, 0)
    st(0, -1)
    g.wait_for_timeout(300); L = g.evaluate("SVZ.log"); ck([x for x in ("hra:mus", "hra:coin", "hra:hurt", "hra:win") if x not in L] == [], f"ГраМайстерня: музика, монета, шкода й перемога звучать {L}"); shot(g, "hr2"); code = g.evaluate("HRA.code()")
    ck(len(code) < 1500, "у посилання на гру звук не йде")
    ck(json.loads(g.evaluate("localStorage.getItem('env-zvuk')"))["hra"]["win"]["n"] == "Перемога", "вибір пам'ятається"); ck(g.evaluate("SKR.PUPIL.test('env-zvuk')"), "«Новий учень» забирає вибір звуків"); ck(not er, f"без помилок {er[:2]}"); g.close()

with sync_playwright() as p:
    o = {"executable_path": os.environ["CHROME_PATH"]} if os.environ.get("CHROME_PATH") else {}
    b = p.chromium.launch(args=["--no-sandbox", "--headless=shell", "--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "--use-fake-ui-for-media-stream", "--use-fake-device-for-media-stream", "--autoplay-policy=no-user-gesture-required"], **o)
    for n, f in (("studio", studio), ("frid", frid), ("hra", hra)):
        if ONLY and n not in ONLY: continue
        c = b.new_context(viewport={"width": 360, "height": 654}, has_touch=True, is_mobile=True, locale="uk-UA", service_workers="block", permissions=["microphone"]); c.route(lambda u: not u.startswith((BASE, "data:", "blob:")), lambda r: r.abort()); c.set_default_timeout(25000)
        try: f(c)
        except Exception as e: ck(False, f"{n}: {str(e)[:400]}"); c.pages and shot(c.pages[-1], n + "-err")
        c.close()
    b.close()
print("❌ " + str(len(bad)) if bad else "✅ свій звук у іграх"); sys.exit(1 if bad else 0)
