"""Огляд, прохід 2: дії учня (дотик, клацання) у середовищах. Сайту не змінює."""
import json, os, sys, traceback
from playwright.sync_api import sync_playwright
part, total = int(sys.argv[1]), int(sys.argv[2]); B = "http://localhost:8765"; os.makedirs("out", exist_ok=True)
SC = []; LOG = {}
def sc(name, w, h, touch=False):
    def d(f): SC.append((name, w, h, touch, f)); return f
    return d
TEL, PLAN, NOUT = (390, 844, True), (820, 1180, True), (1366, 768, False)
def both(name, *vs):
    def d(f):
        for n, v in vs: SC.append((name + "-" + n, *v, f))
        return f
    return d
A3 = (("tel", TEL), ("plan", PLAN), ("nout", NOUT))
class X:
    def __init__(s, pg, name, touch): s.pg, s.name, s.t, s.log, s.i = pg, name, touch, [], 0
    def go(s, u, w=1800):
        s.pg.goto(B + u, wait_until="load", timeout=40000); s.pg.wait_for_timeout(w)
        s.pg.evaluate("document.querySelectorAll('dialog[open]').forEach(d=>d.close());document.querySelectorAll('.driver-popover-close-btn').forEach(b=>b.click())"); s.pg.wait_for_timeout(300)
    def shot(s, n): s.i += 1; s.pg.screenshot(path=f"out/{s.name}-{s.i}-{n}.jpg", type="jpeg", quality=55, timeout=30000)
    def tap(s, sel, n=0, w=350, force=False):
        l = s.pg.locator(sel).nth(n); (l.tap if s.t else l.click)(timeout=5000, force=force); s.pg.wait_for_timeout(w)
    def dbl(s, sel, n=0):
        l = s.pg.locator(sel).nth(n); l.scroll_into_view_if_needed(timeout=4000); b = l.bounding_box(); x, y = b["x"] + b["width"] / 2, b["y"] + b["height"] / 2
        if s.t: s.pg.touchscreen.tap(x, y); s.pg.wait_for_timeout(90); s.pg.touchscreen.tap(x, y)
        else: s.pg.mouse.dblclick(x, y)
        s.pg.wait_for_timeout(500)
    def ev(s, js): return s.pg.evaluate(js)
    def rc(s, sel, n=0):
        b = s.pg.locator(sel).nth(n).bounding_box(); vh = s.pg.viewport_size["height"]
        return None if not b else dict(top=round(b["y"]), bottom=round(b["y"] + b["height"]), w=round(b["width"]), h=round(b["height"]), vh=vh)
    def say(s, *a): s.log.append(" ".join(json.dumps(x, ensure_ascii=False) if not isinstance(x, str) else x for x in a))

@both("dyzain", *A3)
def _(x):
    x.go("/seredovyshcha/dyzain/?set=d1"); x.say("полотно", x.rc(".ecan svg"), "мініатюра", x.rc(".ep"))
    x.tap(".etb button:has-text('Прямокутник')" if not x.t else ".etb button", 0); x.shot("pislia-dodavannia"); x.say("полотно", x.rc(".ecan svg"))
@both("vektor", ("tel", TEL), ("plan", PLAN))
def _(x):
    x.go("/seredovyshcha/vektor/?set=v1"); x.say("полотно", x.rc(".ecan svg"), "мініатюра", x.rc(".ep"))
@both("merezha", *A3)
def _(x):
    x.go("/seredovyshcha/merezha/?set=t1"); x.tap("#plan [data-id=router]", w=600); x.shot("router"); x.say("панель", x.rc("#insp"), x.ev("document.querySelector('#insp').innerText.slice(0,200)"))
    x.tap("#insp [data-a]", 0, 600); x.shot("wan"); x.tap("#plan [data-id=pc]", w=500); x.shot("pc")
@both("zalizo", *A3)
def _(x):
    x.go("/seredovyshcha/zalizo/?set=k5a", 2500); x.tap(".part", 0, 900); x.shot("detal"); x.say("3D", x.rc("canvas") if x.pg.locator("canvas").count() else None, "підказка", x.ev("document.querySelector('#hint').innerText"))
    x.ev("[...document.querySelectorAll('button')].find(b=>/2D-плата|3D-вигляд/.test(b.textContent)&&b.offsetParent)?.click()"); x.pg.wait_for_timeout(600); x.shot("2d"); x.tap("#bPow", 0, 1500); x.shot("uvimknuty")
@both("internet", *A3)
def _(x):
    x.go("/seredovyshcha/internet/?set=i3", 2200); x.say(x.ev("[...document.querySelectorAll('#home [data-d]')].map(e=>e.dataset.d)"))
    ids = x.ev("[...document.querySelectorAll('#home [data-d]')].map(e=>e.dataset.d)")
    x.tap("#home [data-d]", 0, 400); x.shot("obrano"); x.tap("#tabs .tab", 1, 900); x.shot("podorozh"); x.ev("document.querySelector('#send')&&document.querySelector('#send').click()"); x.pg.wait_for_timeout(2500); x.shot("letyt")
@both("internet7", ("tel", TEL), ("nout", NOUT))
def _(x):
    x.go("/seredovyshcha/internet/?set=i7", 3000); x.shot("start"); x.ev("[...document.querySelectorAll('button')].filter(b=>/3D-вигляд/.test(b.textContent)&&b.offsetParent)[0]?.click()"); x.pg.wait_for_timeout(2500); x.shot("3d")
@both("bdzhilka", *A3)
def _(x):
    x.go("/seredovyshcha/bdzhilka/?set=k2"); x.tap(".pad [data-d=U]"); x.tap("#run", w=900); x.shot("pomylka"); x.tap("#clr"); x.tap(".pad [data-d=R]"); x.tap(".pad [data-d=R]"); x.tap("#run", w=1500); x.shot("peremoha")
@both("bdzhilka4", ("tel", TEL), ("nout", NOUT))
def _(x):
    x.go("/seredovyshcha/bdzhilka/?set=k4"); x.ev("load(9)"); x.pg.wait_for_timeout(300); x.say("Запустити", x.rc("#run")); x.shot("labirynt")
@both("myshka", ("tel", TEL), ("plan", PLAN))
def _(x):
    x.go("/seredovyshcha/myshka-klaviatura/?set=mouse"); x.ev("load('dbl')"); x.pg.wait_for_timeout(400); x.dbl(".box", 0); x.say("подарунок після подвійного дотику", x.ev("document.querySelector('.box').textContent"), x.ev("document.querySelector('#say').textContent")); x.shot("podarunky")
    x.ev("load('drag')"); x.pg.wait_for_timeout(300); x.shot("frukty")
    x.go("/seredovyshcha/myshka-klaviatura/?set=kb1"); x.ev("document.querySelector('#kb [data-c=\"а\"]').click()"); x.pg.wait_for_timeout(300); x.say("після дотику до екранної А:", x.ev("document.querySelector('#stx').textContent")); x.tap("#kb [data-c='а']"); x.say("дотик:", x.ev("document.querySelector('#stx').textContent"), "фокус", x.ev("document.activeElement.id"))
@both("providnyk", *A3)
def _(x):
    x.go("/seredovyshcha/providnyk/?set=k5c"); x.shot("start"); x.dbl(".it:has-text('старе')"); x.say("після подвійного на «старе»:", x.ev("document.querySelector('#addr').innerText"))
    x.go("/seredovyshcha/providnyk/?set=k3"); x.tap(".it", 0); x.shot("vybrano"); x.dbl(".it", 0); x.say("тост після відкриття:", x.ev("document.querySelector('.toast')?.textContent")); x.shot("vidkryty"); x.tap(".it", 5); x.say("вибрано разом:", x.ev("sel.size"))
@both("pk", *A3)
def _(x):
    x.go("/seredovyshcha/pk/?set=k2"); x.dbl("[data-app=notepad]"); x.say("вікон", x.ev("S.wins.length"), "лічильник dbl", x.ev("S.log.dbl||0")); x.shot("bloknot")
    x.go("/seredovyshcha/pk/?set=b3"); x.dbl("[data-app=browser]"); x.ev("S.wins.length||open('browser')"); x.pg.wait_for_timeout(500); x.shot("brauzer"); x.say("вікно", x.rc(".win"), "робочий стіл", x.rc("#pc"))
@both("poshta", *A3)
def _(x):
    x.go("/seredovyshcha/poshta/?set=k5a"); x.say("листів у списку", x.ev("[document.querySelectorAll('.lst .m').length,document.querySelector('.lst').clientHeight,document.querySelector('.lst').scrollHeight]")); x.tap(".lst .m", 0); x.shot("lyst"); x.say("лист", x.rc("#view")); x.tap("#aRe"); x.shot("vidpovid"); x.say("Надіслати", x.rc("#cSend"))
@sc("sort-9c", *NOUT)
def _(x):
    x.go("/seredovyshcha/sortuvannia/?set=k9c")
    x.ev("""()=>{const solve=()=>{for(let i=0;i<300&&!st().done;i++){const r=st(),a=r.arr;if(alg==='bubble')bubbleAct(a[r.j]>a[r.j+1]);else if(alg==='select'){let m=r.sorted;for(let y=m;y<a.length;y++)if(a[y]<a[m])m=y;selectClick(m)}else{const v=a[r.key];let p=r.key;while(p>0&&a[p-1]>v)p--;insertClick(p)}}};
      for(const k of ['bubble','select','insert']){document.querySelector('#algs [data-a='+k+']').click();solve();document.querySelector('#again').click();solve()}}""")
    x.say("набори чисел:", x.ev("Object.fromEntries(Object.entries(S.runs).map(([k,r])=>[k,r.orig.join(',')+' → порівнянь '+r.cmp+', обмінів '+r.sw]))")); x.pg.wait_for_timeout(400); x.shot("porivniannia")
@both("sort", ("tel", TEL), ("nout", NOUT))
def _(x):
    x.go("/seredovyshcha/sortuvannia/?set=k8a"); x.tap("#bSw"); x.shot("krok"); x.say("повідомлення", x.rc("#msg"))
@both("kibershchyt", *A3)
def _(x):
    x.go("/seredovyshcha/kibershchyt/?set=fish5a"); x.tap("[data-v='0']", 0, 500); x.shot("pomylka"); x.say("пояснення", x.rc(".res"), x.ev("document.querySelector('.res')?.innerText"))
    x.go("/seredovyshcha/kibershchyt/?set=paroli"); x.shot("paroli")
@both("fizlab", *A3)
def _(x):
    x.go("/seredovyshcha/fizlab/?set=f1"); x.tap("#go", 0, 3500); x.shot("postril"); x.say("журнал", x.ev("document.querySelector('#lg').innerText"), x.rc("#lg"), "сцена", x.rc("#cv"))
@both("hralab", *A3)
def _(x):
    x.go("/seredovyshcha/hralab/?set=g1"); x.tap("#go", 0, 3000); x.shot("hra"); x.say("вікно гри", x.rc("iframe") if x.pg.locator("iframe").count() else None)
def kod(s):
    def f(x):
        x.go("/seredovyshcha/kodstudiia/?set=" + s); x.tap("#go", 0, 4500); x.shot(s); x.say("полотно", x.rc("iframe") if x.pg.locator("iframe").count() else None)
    return f
for s in ("p1", "t1", "a1", "p2"):
    for n, v in (("tel", TEL), ("nout", NOUT)): SC.append((f"kod-{s}-{n}", *v, kod(s)))
@both("istoriia", ("tel", TEL), ("nout", NOUT))
def _(x):
    x.go("/seredovyshcha/istoriialab/?set=i1"); x.tap("#go", 0, 1200); x.shot("hra")
@both("rozum", *A3)
def _(x):
    x.go("/seredovyshcha/rozum/?set=kontur"); x.tap("#add"); x.tap("#run", 0, 700); x.shot("doba"); x.say("підпис на графіку, px", x.ev("(()=>{const t=document.querySelector('.ch text');const s=t.ownerSVGElement;return +(parseFloat(t.getAttribute('font-size'))*s.getBoundingClientRect().width/s.viewBox.baseVal.width).toFixed(1)})()")); x.say("правила", x.rc("#rules"))
    x.go("/seredovyshcha/rozum/?set=ai"); x.shot("ai"); x.go("/seredovyshcha/rozum/?set=zdorovia"); x.shot("zdorovia")
@both("roboarena", ("tel", TEL), ("nout", NOUT))
def _(x):
    x.go("/seredovyshcha/roboarena/?set=a4", 3000); x.tap("button[data-p=prog]", 0, 700); x.shot("rishennia"); x.tap("button[data-p=arena]", 0, 700); x.shot("arena"); x.tap("#go", 0, 5000); x.shot("bii")
@both("klaviatura", *A3)
def _(x):
    x.go("/seredovyshcha/klaviatura/?set=k2"); x.ev("load('bal2')"); x.pg.wait_for_timeout(5000); x.shot("kulky"); x.say("клавіша", x.rc("#kbw [data-c=KeyF]"), "ряд пробілу", x.rc("#kbw [data-c=Space]"))
    x.go("/seredovyshcha/klaviatura/?set=k4"); x.ev("load('race')"); x.pg.wait_for_timeout(900); x.shot("honka")
@both("tablytsi", ("tel", TEL), ("nout", NOUT))
def _(x):
    x.go("/seredovyshcha/tablytsi/?set=svyato"); x.shot("start"); x.tap("table.g td", 14); x.shot("klitynka")
@both("prez", *A3)
def _(x):
    x.go("/seredovyshcha/prezentatsiia/?set=t1"); x.shot("start"); x.dbl("#slide .el", 0); x.pg.keyboard.type("Моя команда"); x.shot("zaholovok"); x.say(x.ev("[...document.querySelectorAll('#slide .el')].map(e=>[e.textContent.slice(0,30),e.scrollHeight,e.clientHeight])"))
@both("hm", ("tel", TEL), ("plan", PLAN), ("nout", NOUT))
def _(x):
    x.go("/hramaisternia/", 3000); x.say("Пройти гру", x.rc("#bPlay"), "поле", x.rc("#grid"), "3D", x.rc("#cv")); x.tap("#bPlay", 0, 1500); x.shot("hra")
    if x.t: x.pg.evaluate("document.querySelector('#grid').scrollIntoView()"); x.shot("redaktor")
@both("git", ("tel", TEL), ("nout", NOUT))
def _(x):
    x.go("/seredovyshcha/git/?set=conflict"); x.shot("konflikt"); x.pg.fill("#cmd", "git merge tablo"); x.pg.press("#cmd", "Enter"); x.pg.wait_for_timeout(500); x.shot("zlyttia")
@both("dokument", ("tel", TEL), ("nout", NOUT))
def _(x):
    x.go("/seredovyshcha/dokument/?set=dok7a"); x.tap("#doc", 0, 500); x.shot("redahuvannia")
def win(env, k):
    def f(x):
        x.go(f"/seredovyshcha/{env}/?set={k}"); x.ev("KIT.touch();SETS[KIT.set].tasks.forEach(t=>t.ok=()=>true);KIT.refresh()"); x.pg.wait_for_timeout(700); x.shot("vse-vykonano")
        x.ev("document.querySelector('#kSubmit').click()"); x.pg.wait_for_timeout(2300); x.shot("zdano"); x.pg.wait_for_timeout(3000); x.shot("potim"); x.say("оцінка", x.rc("#kGrade"), "прокрутка сторінки", x.ev("scrollY"), "панель", x.rc(".k-side"))
    return f
for e, k in (("bdzhilka", "k2"), ("providnyk", "k5a")):
    for n, v in A3: SC.append((f"rezultat-{e}-{n}", *v, win(e, k)))

with sync_playwright() as p:
    b = p.chromium.launch(args=["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"])
    for i, (name, w, h, t, f) in enumerate(SC):
        if i % total != part: continue
        ctx = b.new_context(viewport={"width": w, "height": h}, has_touch=t, is_mobile=t); pg = ctx.new_page(); errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)[:200])); pg.on("dialog", lambda d: d.accept())
        x = X(pg, name, t)
        try: f(x)
        except Exception as e:
            x.say("ЗБІЙ СЦЕНАРІЮ: " + str(e)[:300])
            try: x.shot("zbii")
            except Exception: pass
        json.dump({"log": x.log, "errs": errs}, open(f"out/{name}.json", "w"), ensure_ascii=True, indent=1); print(name, len(x.log), errs[:2], flush=True); ctx.close()
    b.close()
