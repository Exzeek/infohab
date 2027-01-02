#!/usr/bin/env python3
"""⏱ Рибалка на час: друк на швидкість 1, 3 і 5 хвилин, від вибору до підсумку (tools/src/rybalka_chas.js).
Телефон 360×654 дотиками й через екранну клавіатуру, ПК справжніми подіями клавіш (і з англійською розкладкою).
Запуск: python3 tools/ryb_chas_test.py [http://localhost:8765] [слово з назви]   SHARD=1/3, SHOTS=тека, CHROME_PATH=/шлях
NASPRAVDI=1 — заїзди справжньої довжини (1, 3 і 5 хвилин), без перемотування годинника.
POVILNO=6 — процесор у 6 разів повільніший; RAZIV=10 — кожен сценарій стільки разів поспіль.
Чекаємо на саму подію, а не сталий час: кадр на слабкому ПК може тривати й пів секунди. wait_for_function не чекає на Promise,
тож для рюкзака є bag(): інакше перевірка проходить до того, як річ справді лягла."""
import json, os, sys, time; SLOW = float(os.environ.get("POVILNO", 0))
from playwright.sync_api import sync_playwright
A = sys.argv[1:]; BASE = next((a for a in A if a.startswith("http")), "http://localhost:8765").rstrip("/"); ONLY = next((a.lower() for a in A if not a.startswith("http")), "")
SHOTS, REAL, SC = os.environ.get("SHOTS"), os.environ.get("NASPRAVDI"), []
def sc(n):
    def d(f): SC.append((n, f)); return f
    return d
# справжня подія клавіші: код за розкладкою, велика літера з Shift; lat — ПК лишився на англійській
KEYS = """window.__kd=(ch,lat)=>{const K={Quote:"є",KeyQ:"й",KeyW:"ц",KeyE:"у",KeyR:"к",KeyT:"е",KeyY:"н",KeyU:"г",KeyI:"ш",KeyO:"щ",KeyP:"з",BracketLeft:"х",BracketRight:"ї",KeyA:"ф",KeyS:"і",KeyD:"в",KeyF:"а",KeyG:"п",KeyH:"р",KeyJ:"о",KeyK:"л",KeyL:"д",Semicolon:"ж",KeyZ:"я",KeyX:"ч",KeyC:"с",KeyV:"м",KeyB:"и",KeyN:"т",KeyM:"ь",Comma:"б",Period:"ю",Slash:".",Space:" ",Backquote:"'",Digit7:"?",Digit1:"!"};
 const low=ch.toLowerCase();let code=Object.keys(K).find(c=>K[c]===low)||"",sh=ch!==low||ch==="?"||ch==="!";if(ch===","){code="Slash";sh=true}
 const key=lat&&/^Key/.test(code)?(sh?code[3]:code[3].toLowerCase()):ch;const e=new KeyboardEvent("keydown",{key,code,shiftKey:sh,bubbles:true,cancelable:true});(document.activeElement||document.body).dispatchEvent(e)}"""
class T:
    def __init__(s, b, name): s.b, s.n, s.errs, s.cs = b, name, [], []
    def ok(s, c, m):
        if not c: raise AssertionError(m)
    def open(s, k=4, tel=False, ls=None, ses=None, w=None, h=None):
        for x in s.cs: x.close()
        s.cs = []; c = s.b.new_context(viewport={"width": w or (360 if tel else 1366), "height": h or (654 if tel else 768)}, has_touch=tel, is_mobile=tel); s.cs.append(c)
        c.route("**/*", lambda r: r.continue_() if r.request.url.startswith((BASE, "data:", "blob:")) else r.abort())
        c.add_init_script("(()=>{const L=%s,S=%s;for(const k in L)if(localStorage.getItem(k)==null)localStorage.setItem(k,JSON.stringify(L[k]));for(const k in S)if(sessionStorage.getItem(k)==null)sessionStorage.setItem(k,S[k])})();" % (json.dumps(ls or {}), json.dumps(ses or {})) + KEYS)
        g = c.new_page(); SLOW and c.new_cdp_session(g).send("Emulation.setCPUThrottlingRate", {"rate": SLOW}); g.on("pageerror", lambda e: s.errs.append(str(e)[:200])); g.goto(f"{BASE}/rybalka/?k={k}", wait_until="domcontentloaded", timeout=40000)
        g.wait_for_function("window.__ryb&&window.GL&&window.SYLA&&window.DANI", timeout=40000); g.wait_for_timeout(600)
        g.evaluate("()=>{window.__cnt=[];const f=GL.cnt;GL.cnt=(...a)=>{__cnt.push(a[0]);return f&&f.apply(GL,a)}}"); return g
    def shot(s, g, n):
        if SHOTS: g.screenshot(path=os.path.join(SHOTS, f"chas-{n}.jpg"), type="jpeg", quality=70)
def go(g, d, tel=False):
    tap = g.tap if tel else g.click
    if g.locator('.mode [data-m="2"]').is_visible(): tap('.mode [data-m="2"]')
    tap(f'.mode [data-d="{d}"]'); g.wait_for_function("__ryb.state==='run'")
need = "()=>{const r=__ryb.chas.run;return r&&!r.over?r.text[r.pos]:null}"
def typ(g, n, tel=False, lat=False, pause=0):
    for _ in range(n):
        c = g.evaluate(need)
        if c is None: return
        if tel: g.evaluate("c=>{const m=document.getElementById('mob');m.value=c;m.dispatchEvent(new Event('input'))}", c)
        else: g.evaluate("([c,l])=>__kd(c,l)", [c, lat])
        if pause: g.wait_for_timeout(pause)
def word(g, tel=False): typ(g, g.evaluate("()=>__ryb.chas.run.text.length-__ryb.chas.run.pos"), tel)
WRONG = "()=>{const r=__ryb.chas.run;__ryb.chas.onChar(r.text[r.pos]==='ь'?'й':'ь','k')}"
run = lambda g, x: g.evaluate("()=>__ryb.chas.run." + x)
def card(g):
    """підсумок на екрані: картка виросла до повного розміру (на повільному ПК анімація триває довше), а кнопка «Ще раз» уже діє"""
    g.wait_for_function("__ryb.state==='card'", timeout=20000); g.wait_for_timeout(800); g.wait_for_function("()=>{const c=document.querySelector('.rc');return c&&c.getAnimations().every(a=>a.playState==='finished')}", timeout=8000)
def finish(g): g.evaluate("()=>__ryb.chas.test.skip(400)"); card(g)
def bag(g, js, s=20):
    """id речі в рюкзаку, щойно вона там з'явиться; None, якщо за s секунд не з'явилась"""
    return g.evaluate("async([f,n])=>{f=eval(f);for(;n>0;n--){const r=window.SKR&&(await SKR.list()).find(f);if(r)return r.id;await new Promise(k=>setTimeout(k,250))}return null}", [js, s * 4])
def saved(g): return g.evaluate("()=>JSON.parse(localStorage.getItem('ryb-chas')||'{}').runs||[]")

@sc("слова: кожен знак є на клавіатурі, трьох наборів вистачає кожному класу")
def _(t):
    import re; s = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "src/rybalka_slova.js"), encoding="utf-8").read(); sets = re.findall(r"S\(`([^`]+)`\)", s); t.ok(len(sets) == 15, f"наборів {len(sets)}")
    for i, x in enumerate(sets):
        L = x.split("|"); t.ok(len(L) == len(set(L)), f"повтори в наборі {i}: {[w for w in L if L.count(w) > 1]}"); bad = [w for w in L if re.search(r"[^а-яіїєА-ЯІЇЄ .,!?']", w) or w != w.strip()]; t.ok(not bad, f"не набрати: {bad}"); t.ok(len(L) >= 20, "замало текстів")
        if i < 6: t.ok(not [w for w in L if re.search(r"[А-ЯІЇЄ.,!?]", w)], f"2–3 клас ще не вчив Shift: {i}")
    g = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "src/rybalka.js"), encoding="utf-8").read(); g = g[g.index("const GR = {"):g.index("// Види риб")]; bad = [w for w in re.findall(r'"([^"]{4,})"', g) if re.search(r"[A-Za-z—–«»№]", w)]; t.ok(not bad, f"у місіях є знаки, яких не набрати: {bad}")

def full(d, k, tel):
    def f(t):
        g = t.open(k, tel); t.shot(g, f"{d}-{k}-menu"); go(g, d, tel); g.wait_for_timeout(500); el0 = run(g, "el"); t.ok(el0 == 0, "годинник пішов до першої літери")
        if tel: t.ok(g.evaluate("document.activeElement.id") == "mob", "клавіатура телефона не відкрилась")
        n = 0
        if REAL:
            t0 = time.time(); typ(g, 1, tel); t0 = time.time()
            while run(g, "over") is False and time.time() - t0 < d * 60 + 20: typ(g, 6, tel, lat=n % 3 == 0, pause=90); n += 1
            dt = time.time() - t0; t.ok(abs(dt - d * 60) < 4, f"заїзд тривав {dt:.1f} с замість {d * 60}"); card(g)
        else:
            for i in range(d * 6 - 1):
                typ(g, 7 + i % 5, tel, lat=i % 3 == 0)
                if i == 2: t.shot(g, f"{d}-{k}-gra")
                g.evaluate("()=>__ryb.chas.test.skip(10)"); g.wait_for_timeout(60)
            finish(g)
        t.shot(g, f"{d}-{k}-kinets"); r = saved(g); t.ok(len(r) == 1 and r[0]["d"] == d and r[0]["k"] == k and r[0]["dev"] == ("t" if tel else "k"), f"результат: {r}")
        t.ok(r[0]["acc"] == 100, f"без помилок, а точність {r[0]['acc']}"); t.ok(r[0]["cpm"] > 5, "швидкість не порахована"); t.ok(g.inner_text(".rn b") == str(r[0]["cpm"]), "на екрані інша швидкість")
        t.ok(r[0]["b"] > 0 if d == 3 else r[0]["sc"] > 0 if d == 5 else r[0]["n"] > 0, "улов порожній")
        t.ok(g.evaluate("__cnt.length") == 0 and g.evaluate("GL.calc().d") == 0 and g.evaluate("GL.calc().g") is None, "заїзд потрапив у залік чи оцінку")
        q = g.evaluate("()=>{const a=document.querySelector('.rc').getBoundingClientRect();return [...document.querySelectorAll('.rc button')].every(b=>{const r=b.getBoundingClientRect();return r.left>=0&&r.right<=innerWidth&&r.bottom<=innerHeight&&r.height>=36})&&a.top>=0}"); t.ok(q, "картка чи кнопки за краєм екрана")
        small = g.evaluate("()=>[...document.querySelectorAll('.rc *')].filter(e=>e.childNodes.length&&[...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim())&&parseFloat(getComputedStyle(e).fontSize)<12.9).map(e=>e.textContent.slice(0,20))"); t.ok(not small, f"дрібний текст: {small}")
        (g.tap if tel else g.click)("#cNext"); g.wait_for_timeout(600); t.ok(g.evaluate("__ryb.state") == "run" and run(g, "gh.n") == "раніше", "«Ще раз» не починає змагання з попереднім результатом")
    return f
for d, k, tel in ((1, 2, True), (3, 4, True), (5, 6, True), (1, 5, False), (3, 3, False), (5, 5, False)): sc(f"заїзд {d} хв, {k} клас, {'телефон' if tel else 'ПК'}: від вибору до підсумку")(full(d, k, tel))

@sc("помилка відпускає рибу: зграя, шторм, турнір; точність чесна")
def _(t):
    g = t.open(4); go(g, 1); word(g); t.ok(run(g, "n") == 1, "чисте слово не дало рибки"); g.evaluate(WRONG); t.ok(run(g, "gone") and run(g, "lostF") == 1, "рибка не втекла"); word(g); t.ok(run(g, "n") == 1, "слово з помилкою дало рибку")
    for _ in range(6): word(g)
    t.ok(run(g, "gold") == 1, f"золота рибка: {run(g, 'gold')}"); g.evaluate("()=>__kd(' ')"); t.ok(run(g, "bad") == 1, "пробіл після слова порахований помилкою"); finish(g); a = saved(g)[0]; t.ok(90 <= a["acc"] < 100 and a["n"] == 7, f"{a}"); t.ok("найважча" in g.inner_text(".r3"), "немає підказки про клавішу")
    g = t.open(2); go(g, 1); g.evaluate(WRONG); t.ok(not run(g, "gone"), "2 клас: рибка втекла з першої помилки"); g.evaluate(WRONG); t.ok(run(g, "gone"), "2 клас: з другої не втекла")
    g = t.open(4); go(g, 3); typ(g, 2); g.evaluate(WRONG); t.ok(run(g, "boat.userData.left") == 2, "хвиля не змила рибу"); word(g); t.ok(run(g, "boats") == 1 and run(g, "n") == 2, "човен не доплив з двома рибами")
    g = t.open(4); go(g, 5); typ(g, 2); [g.evaluate(WRONG) for _ in range(3)]; t.ok(run(g, "gone"), "третя помилка не зірвала рибу"); g.wait_for_function("!__ryb.chas.run.gone", timeout=8000); t.ok(run(g, "lostF") == 1 and run(g, "pos") == 0 and run(g, "sc") == 0, "третя помилка не зірвала рибу"); L = run(g, "text.length"); word(g); t.ok(abs(run(g, "sc") - round(L) / 10) < .06, "вага не за довжиною речення")

@sc("старт заїзду й новий човен не пакують малюнки риб: від цього гра завмирала на кілька секунд")
def _(t):
    for d in (1, 3, 5):
        g = t.open(4); g.evaluate("()=>{window.__png=0;const f=HTMLCanvasElement.prototype.toDataURL;HTMLCanvasElement.prototype.toDataURL=function(...a){__png++;return f.apply(this,a)}}"); go(g, d)
        if d == 3: word(g); word(g); t.ok(run(g, "boats") == 2, "другий човен не вийшов")
        n = g.evaluate("__png"); t.ok(n == 0, f"заїзд {d} хв: малюнків запаковано {n}")
        if d == 3: t.ok(g.evaluate("()=>{let n=0;__ryb.chas.run.boat.traverse(o=>{const u=o.userData;if(u&&u.tail&&u.mouth&&u.tail.parent===o)n++});return n}") == 3, "у човні не три риби з хвостом")

@sc("пауза: вкладка, садок, довга тиша; годинник стоїть")
def _(t):
    g = t.open(4); go(g, 1); typ(g, 3); g.evaluate("()=>dispatchEvent(new Event('blur'))"); e = run(g, "el"); g.wait_for_timeout(1500); t.ok(run(g, "el") == e and "Пауза" in g.inner_text("#msg"), "годинник іде без учня"); t.shot(g, "pauza"); typ(g, 1); t.ok(not run(g, "pause"), "літера не зняла паузу"); g.wait_for_function("e=>__ryb.chas.run.el>e", arg=e, timeout=8000)
    g.click("#col"); e = run(g, "el"); g.wait_for_timeout(700); t.ok(run(g, "el") == e, "садок не ставить паузу"); t.ok("На час" in g.inner_text(".sadok"), "садок не показує режим"); g.click("#colX2"); typ(g, 1); g.evaluate("()=>{__ryb.chas.run.idle=21}"); g.wait_for_function("__ryb.chas.run.pause", timeout=5000)

@sc("повільна мережа: таблиця лягає в рюкзак із запізненням, а без зв'язку кнопка лишається й можна повторити")
def _(t):
    d = {"v": 1, "druk": [[i, "Зграя", 50 + i, 94 + i, 1] for i in range(1, 4)], "nw": {"druk": 3}}; F = lambda u: u.split("?")[0].endswith(("/zip.js", "/xlsx.js", "/skrynia.js"))
    def slow(r): time.sleep(1.5); r.continue_()
    for bad in (False, True):
        g = t.open(4, True, ls={"env-dani": d}); go(g, 1, True); typ(g, 20, True); finish(g)
        if bad: g.route(lambda u: u.split("?")[0].endswith("/xlsx.js"), lambda r: r.abort())
        else: g.route(F, slow)
        g.tap("#cTab"); t.ok(g.locator("#cTab").is_disabled(), "кнопка не показує, що таблиця складається")
        if bad: g.wait_for_function("!document.querySelector('#cTab').disabled", timeout=20000); t.ok(not bag(g, "r=>r.open==='ihry_druk'", 1), "у рюкзаку зламана таблиця"); g.unroute_all(); g.tap("#cTab")
        t.ok(bag(g, "r=>r.open==='ihry_druk'"), "таблиця не лягла в рюкзак"); g.wait_for_function("/рюкзаку/.test(document.querySelector('#cTab').textContent)", timeout=8000)

@sc("кінець заїзду: пробіл не закриває підсумок, Enter починає знову, затиснута клавіша не рахується")
def _(t):
    g = t.open(4); go(g, 1); typ(g, 12); b = run(g, "ok+__ryb.chas.run.bad"); g.evaluate("()=>{for(let i=0;i<9;i++)document.body.dispatchEvent(new KeyboardEvent('keydown',{key:'а',code:'KeyF',repeat:true,bubbles:true}))}"); t.ok(run(g, "ok+__ryb.chas.run.bad") == b, "автоповтор рахується"); finish(g)
    [g.evaluate("()=>__kd(' ')") for _ in range(3)]; t.ok(g.locator(".rc").is_visible(), "пробіл закрив підсумок"); g.evaluate("()=>document.body.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',code:'Enter',bubbles:true}))"); g.wait_for_timeout(300); t.ok(g.evaluate("__ryb.state") == "run", "Enter не починає знову")
    g.select_option("#ksel", "5"); t.ok(g.locator('.mode [data-d="1"]').is_visible() and g.evaluate("!__ryb.chas.active"), "зміна класу не повертає до вибору"); go(g, 3); g.click("#col"); g.click('[data-mm="0"]'); g.wait_for_timeout(200); t.ok(g.locator("#cast").is_visible(), "немає кнопки місій"); g.click("#cast"); g.wait_for_function("__ryb.state==='wait'", timeout=15000); g.wait_for_function("__ryb.chas.wx<.1", timeout=40000)   # погода повертається

RUNS = lambda k, dev, ds: {"runs": [{"d": d, "k": k, "dev": dev, "t": 1, "cpm": 44, "acc": 88, "n": 6, "sc": 20, "b": 5, "g": 0, "l": 1} for d in ds], "tl": {f"{d}-{k}-{dev}": [[i, i] for i in range(1, 31)] for d in ds}, "dev": dev}
@sc("телефон і клавіатура мають окремі результати; суперник міняється з першою літерою")
def _(t):
    g = t.open(4, ls={"ryb-chas": RUNS(4, "t", [1])}); go(g, 1); t.ok(run(g, "gh.n") == "раніше", "не взяв останній спосіб"); typ(g, 2); t.ok(run(g, "dev") == "k" and run(g, "gh.n") == "Біт", "ПК змагається з результатом телефона")
    g = t.open(4, True, ls={"ryb-chas": RUNS(4, "t", [1])}); t.ok("44" not in g.inner_text(".mode"), ""); go(g, 1, True); typ(g, 30, True); g.evaluate("()=>{for(let i=0;i<60;i++){const r=__ryb.chas.run;__ryb.chas.onChar(r.text[r.pos],'t')}}"); finish(g); t.ok("минулого разу (44)" in g.inner_text(".rv"), f"порівняння: {g.inner_text('.rv')}"); t.shot(g, "porivniannia")

@sc("рюкзак: грамота, таблиця заїздів у ТаблиціЛаб, трофей за три заїзди")
def _(t):
    d = {"v": 1, "druk": [[i, "Зграя", 50 + i, 94 + i, 1] for i in range(1, 4)], "nw": {"druk": 3}}
    g = t.open(4, True); go(g, 1, True); typ(g, 20, True); finish(g); g.tap("#cPhoto"); g.wait_for_function("document.querySelector('#cPhoto').disabled", timeout=20000); t.ok(bag(g, "r=>r.kind==='poster'&&/на час/.test(r.name)&&r.from==='rybalka'"), "грамоти немає в рюкзаку")
    g = t.open(4, True, ls={"env-dani": d, "ryb-chas": RUNS(4, "t", [3, 5])}); go(g, 1, True); typ(g, 20, True); finish(g); t.ok("трофей" in g.inner_text(".rc"), "не сказано про трофей"); g.tap("#cTab"); i = bag(g, "r=>r.open==='ihry_druk'"); t.ok(i, "таблиця не лягла в рюкзак"); g.wait_for_timeout(1200)
    g.evaluate("()=>document.getElementById('cOther').click()"); g.wait_for_function("()=>!!JSON.parse(localStorage.getItem('trofei')||'{}').likhtar", timeout=20000); g.wait_for_timeout(1500); t.shot(g, "trofei")
    g.goto(BASE + "/seredovyshcha/tablytsi/?set=ihry_druk#skr=" + i, wait_until="load"); g.wait_for_timeout(2200); v = g.evaluate("()=>[V('A1'),V('D1'),V('A5'),typeof V('D5')]"); t.ok(v[0] == "Заїзд" and v[1] == "Знаків/хв" and "Зграя" in v[2] and v[3] == "number", f"таблиця: {v}"); t.shot(g, "tablytsia")
    g.evaluate("""()=>{const s=(r,x)=>{S(r).raw=x};try{[["G2","=МАКС(D2:D5)"],["G4","=МАКС(C2:C5)"],["G5",'=РАХУНОКЯКЩО(C2:C5;">95")']].forEach(a=>setRaw?setRaw(...a):0)}catch(e){}}"""); g.goto(BASE + "/rybalka/?k=4", wait_until="load"); g.wait_for_function("window.__leg==='likhtar'", timeout=30000); g.wait_for_timeout(700); t.shot(g, "likhtar")

LS = lambda k: {"trofei": {k: 1}, "inv-eq": {"trofK": k}}
@sc("сила трофеїв: додає рибу, не міняє швидкості й точності")
def _(t):
    g = t.open(4, ls=LS("fririder")); go(g, 1); g.evaluate(WRONG); t.ok(not run(g, "gone") and run(g, "bad") == 1, "захист"); word(g); t.ok(run(g, "n") == 1, "захист: рибки немає"); g.evaluate(WRONG); t.ok(run(g, "gone"), "захист діє двічі")
    g = t.open(4, ls=LS("likhtar")); go(g, 1); word(g); typ(g, 2); g.evaluate("()=>__ryb.chas.test.skip(61)"); g.wait_for_function("__ryb.chas.run.grace||__ryb.chas.run.over", timeout=5000); t.ok(run(g, "grace") == 1, "час: немає допису"); n, o = run(g, "n"), run(g, "ok"); word(g); g.wait_for_timeout(200); t.ok(run(g, "n") == n + 1 and run(g, "ok") == o, "час: риба чи швидкість"); g.wait_for_function("__ryb.state==='card'", timeout=9000)
    g = t.open(4, ls=LS("likhtar")); go(g, 1); typ(g, 2); g.evaluate("()=>__ryb.chas.test.skip(61)"); g.wait_for_function("__ryb.state==='card'", timeout=12000)
    g = t.open(4, ls=LS("rybalka")); go(g, 1); [word(g) for _ in range(4)]; t.ok(run(g, "gold") == 1, "удача")
    g = t.open(4, ls=LS("dokument")); go(g, 1); [word(g) for _ in range(4)]; t.ok("✨" in g.inner_text("#hint"), "підказка")
    g = t.open(4, ls={**LS("fririder"), "live": {"name": "Оля", "at": int(time.time() * 1000), "code": "1"}}); go(g, 1); g.evaluate(WRONG); t.ok(run(g, "gone"), "на живому уроці сила має спати")

if __name__ == "__main__":
    i, n = map(int, os.environ.get("SHARD", "1/1").split("/")); L = [s for s in SC if ONLY in s[0].lower()][i - 1::n] * int(os.environ.get("RAZIV", 1)); bad = 0
    with sync_playwright() as p:
        ex = os.environ.get("CHROME_PATH"); b = p.chromium.launch(args=["--no-sandbox", "--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] + (["--headless=shell"] if ex else []), **({"executable_path": ex} if ex else {}))
        for name, f in L:
            t = T(b, name); t0 = time.time(); m = ""
            try: f(t); m = "; ".join(t.errs)
            except Exception as e: m = str(e).split("\n")[0][:300] or repr(e)
            for c in t.cs: c.close()
            bad += bool(m); print(("❌ " if m else "✓ ") + name + (f": {m}" if m else "") + f" ({time.time() - t0:.0f} с)", flush=True)
        b.close()
    print("Рибалка на час: " + ("усе пройдено" if not bad else f"не пройдено {bad}")); sys.exit(bool(bad))
