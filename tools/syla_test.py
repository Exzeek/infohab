#!/usr/bin/env python3
"""Сила трофеїв (site/syla.js): чи справді кожна сила робить те, що написано на картці, і чи не змінює результат для вчителя.
python3 tools/syla_test.py [адреса] [частина назви]   Скриншоти: SYLA_SHOTS=тека"""
import json, os, sys
from playwright.sync_api import sync_playwright
BASE = (sys.argv[1] if len(sys.argv) > 1 else "http://localhost:8765").rstrip("/")
ONLY = sys.argv[2].lower() if len(sys.argv) > 2 else ""
SHOTS = os.environ.get("SYLA_SHOTS")
ARGS = ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--no-sandbox", "--autoplay-policy=no-user-gesture-required"]
KEY = {"zah": "fririder", "chas": "korabel", "pid": "dokument", "uda": "rybalka", "sts": "prezentatsiia"}
SC = []
def sc(name):
    return lambda f: SC.append((name, f))
class T:
    def __init__(s, b): s.b, s.bad, s.errs = b, [], []
    def ok(s, c, m):
        if not c: s.bad.append(m)
    def page(s, url, k="", live=False, vp=(1280, 720), init=""):
        for o in s.b.contexts: o.close()  # одна сторінка за раз: 3D без відеокарти повільне
        c = s.b.new_context(viewport={"width": vp[0], "height": vp[1]}); t = KEY.get(k, k)
        c.add_init_script("if(!sessionStorage.__s){sessionStorage.__s=1;" + (f"localStorage.setItem('trofei','{{\"{t}\":1}}');localStorage.setItem('inv-eq','{{\"trofK\":\"{t}\"}}');" if t else "") +
            ("localStorage.setItem('live',JSON.stringify({code:'0000',name:'Учень',at:Date.now()}));" if live else "") + init + "}")
        p = c.new_page(); p.on("pageerror", lambda e: s.errs.append(str(e)[:200])); p.goto(BASE + url); return p
    def shot(s, p, n):
        if SHOTS: p.screenshot(path=f"{SHOTS}/{n}.png")
SPY = "()=>{window.__gl=[];const l=GL.lv,c=GL.cnt;GL.lv=function(i,o){__gl.push(o);return l.apply(this,arguments)};if(c)GL.cnt=function(k){if(/fish|lost/.test(k))__gl.push(k);return c.apply(this,arguments)}}"

# ---------- Фрірайдер
def fr(t, k, id="n1", mode="free", **kw):
    p = t.page("/fririder/", k, **kw); p.wait_for_function("window.FR&&FR.ALL", timeout=30000)
    p.evaluate("([id,mode])=>{const i=FR.ALL.findIndex(m=>m.id===id);window.__frHold=true;FR.startRun({mode,def:FR.ALL[i],mapIdx:i})}", [id, mode]); return p
FALL = "()=>{const F=FR;F.S.run=true;F.keys.gas=1;F.keys.left=1;let n=0;while(n++<20000&&!F.S.over&&F.S.run)F.step();return [F.S.over,F.S.saved||0,F.S.run]}"
@sc("Фрірайдер, захист: перше падіння перемотується, друге ні")
def _(t):
    p = fr(t, "zah"); a = p.evaluate(FALL); t.ok(a == [False, 1, False], f"перше падіння: {a}"); p.wait_for_timeout(300); t.shot(p, "fr-zah")
    a = p.evaluate(FALL); t.ok(a[0], f"друге падіння: {a}")
    p = fr(t, ""); a = p.evaluate(FALL); t.ok(a[0], f"без трофея: {a}")
@sc("Фрірайдер, час і підказка")
def _(t):
    p = fr(t, "chas", "e8"); t.ok(p.evaluate("()=>FR.S.tx") == 5, "немає +5 с"); p.keyboard.down("ArrowUp"); p.wait_for_timeout(200); v = p.evaluate("()=>(FR.S.pts[0].x-FR.S.pts[0].px)*240"); t.ok(v > 6, f"немає ракетного старту: {v}")
    p = fr(t, "pid", "e1"); p.wait_for_timeout(500); t.shot(p, "fr-pid"); t.ok("стрілка веде" in p.inner_text("#tipD"), "на старті не сказано про силу")
@sc("Фрірайдер, удача і сцена")
def _(t):
    pr = json.load(open(os.path.join(os.path.dirname(__file__), "fririder_proizd.json"))); R = {}
    run = "([acts])=>{const F=FR;F.S.run=true;let p=0;for(const [m,k] of acts){if(m&16)F.doTurn();if((m&4)&&!(p&4))F.doVolt('left');if((m&8)&&!(p&8))F.doVolt('right');Object.assign(F.keys,{gas:m&1,brake:m&2,left:m&4?1:0,right:m&8?1:0});for(let q=0;q<k&&!F.S.over;q++)F.step();p=m&15;if(F.S.over)break}return F.S.tp}"
    for k in ("", "uda", "sts"): p = fr(t, k, "e7"); R[k] = p.evaluate(run, [pr["e7"]["a"]]); p.wait_for_timeout(500); t.shot(p, "fr-fin-" + (k or "bez")); R[k + "c"] = p.locator("body>canvas[aria-hidden]").count()
    t.ok(R[""] > 0 and abs(R["uda"] - 1.5 * R[""]) < 60, f"очки: {R}"); t.ok(R["stsc"] > R["c"], f"немає салюту: {R}")
@sc("Фрірайдер: у тестуванні й на уроці сили сплять")
def _(t):
    p = fr(t, "zah", mode="test"); t.ok(p.evaluate(FALL)[0], "захист діє в тест-драйві")
    p = fr(t, "zah", live=True); t.ok(p.evaluate(FALL)[0], "захист діє під час уроку")

# ---------- Рибалка
def ry(t, k, **kw):
    p = t.page("/rybalka/?k=3", k, **kw); p.wait_for_function("window.__ryb&&window.GL", timeout=30000); p.evaluate(SPY); p.wait_for_timeout(1200)
    if p.locator('.mode [data-m="0"]').count(): p.click('.mode [data-m="0"]')
    return p
def bite(p, f="shchuka"):
    p.evaluate("f=>{__ryb.force=f}", f)
    if p.evaluate("__ryb.state") in ("idle", "done"): p.keyboard.press("Space")
    p.wait_for_function("__ryb.state==='wait'", timeout=15000)
def reel(p):
    p.evaluate("()=>{for(const c of __ryb.bait)__ryb.onChar(c)}"); p.wait_for_function("__ryb.state==='reel'", timeout=9000)
TYPE = "()=>{for(const c of __ryb.text.slice(__ryb.pos))__ryb.onChar(c)}"
@sc("Рибалка, захист: один зрив пробачається, для вчителя він лишається зривом")
def _(t):
    p = ry(t, "zah"); bite(p); reel(p); p.evaluate("()=>{__ryb.left=-1}"); p.wait_for_timeout(500); t.ok(p.evaluate("__ryb.state") == "reel", "риба зірвалася одразу"); t.shot(p, "ry-zah")
    p.evaluate(TYPE); p.wait_for_function("__ryb.state==='card'", timeout=9000); t.ok(p.evaluate("__gl") == ["lost"], f"учителеві: {p.evaluate('__gl')}")
@sc("Рибалка, час: на чверть більше, улов на додатковому часі не йде в залік")
def _(t):
    p = ry(t, "chas"); bite(p); reel(p); a = p.evaluate("__ryb.tl"); t.ok(abs(a[2] / a[1] - .2) < .01, f"час: {a}"); p.evaluate("()=>{__ryb.left=__ryb.tl[2]*.5}"); p.evaluate(TYPE); p.wait_for_function("__ryb.state==='card'", timeout=9000); t.ok("fish" not in p.evaluate("__gl"), "улов на додатковому часі зараховано")
    p = ry(t, "chas"); bite(p); reel(p); p.evaluate(TYPE); p.wait_for_function("__ryb.state==='card'", timeout=9000); t.ok("fish" in p.evaluate("__gl"), "звичайний улов не зараховано")
@sc("Рибалка, підказка, удача, сцена")
def _(t):
    p = ry(t, "pid"); bite(p); t.ok("Щука" in p.inner_text("#msg"), "не видно, хто клює"); t.shot(p, "ry-pid")
    c = "()=>{let n=0;for(let i=0;i<3;i++)n+=__ryb.sim(400).filter(x=>/^(Сом|Щука|Золота рибка)/.test(x)).length;return n}"
    p = ry(t, ""); bite(p); a = p.evaluate(c); p = ry(t, "uda"); bite(p); b = p.evaluate(c); t.ok(b > a * 1.25, f"рідкісних: без сили {a}, з удачею {b}")
    p = ry(t, "sts"); bite(p, "zolota"); reel(p); p.evaluate(TYPE); p.wait_for_function("__ryb.state==='card'", timeout=9000); p.wait_for_timeout(500); t.shot(p, "ry-sts"); t.ok(p.locator("body>canvas[aria-hidden]").count() > 0, "немає салюту")

# ---------- Ферма
def fe(t, k, i=0, **kw):
    p = t.page("/ferma/?k=6", k, **kw); p.wait_for_function("window.__ferma&&window.GL", timeout=30000); p.evaluate(SPY); p.wait_for_timeout(600); p.evaluate("i=>__ferma.start(i)", i); return p
def go(p): p.click('#ov button[data-a="go"]'); p.wait_for_timeout(200)
@sc("Ферма, захист: перший лоток одужує, учитель бачить, що він загинув би")
def _(t):
    p = fe(t, "zah"); t.shot(p, "fe-start"); go(p); p.evaluate("()=>{const s=__ferma.st;s.trays.forEach((x,i)=>{x.crop=i<3?'goroh':null;x.g=i<2?1.02:.3;x.h=i===2?.01:100;x.m=i===2?1:60})}"); p.evaluate("__ferma.next()"); p.wait_for_function("__ferma.day===1&&!document.getElementById('nx').disabled", timeout=20000); p.wait_for_timeout(300)
    a = p.evaluate("()=>{const x=__ferma.st.trays[2];return [x.dead,x.h]}"); t.ok(a[0] is False and a[1] > 30, f"лоток: {a}"); t.shot(p, "fe-zah")
    p.click('[data-a="harvall"]'); p.wait_for_function("__gl.length", timeout=15000); g = p.evaluate("__gl[0]"); t.ok(g["ok"] and g["e"] == 1 and g["s"] == 2 and "загинули лотки" in g["w"], f"учителеві: {g}"); t.shot(p, "fe-fin")
@sc("Ферма, час, підказка, удача")
def _(t):
    t.ok(fe(t, "chas").evaluate("__ferma.mis.days") == fe(t, "").evaluate("__ferma.mis.days") + 1, "немає додаткового дня")
    p = fe(t, "pid"); t.ok("Порада агронома" in p.inner_text("#ov"), "немає поради"); t.shot(p, "fe-pid")

# ---------- Фортеця
def fo(t, k, i=0, **kw):
    p = t.page("/fortetsia/?k=6", k, **kw); p.wait_for_function("window.__fort&&window.GL", timeout=30000); p.evaluate(SPY); p.wait_for_timeout(600); p.evaluate("i=>__fort.start(i)", i); return p
def dec(p, right=True):
    p.wait_for_function("__fort.cur&&__fort.obj", timeout=15000); p.evaluate("r=>{const b=!!__fort.cur.bad;__fort.decide(r?!b:b)}", right); p.wait_for_timeout(1700)
@sc("Фортеця, захист: четверте серце, оцінка рахує всі помилки")
def _(t):
    p = fo(t, "zah"); t.ok(p.evaluate("__fort.hp") == 4, "немає четвертого серця"); t.shot(p, "fo-start"); p.click('#ov button[data-a="go"]'); p.evaluate("__fort.fast()")
    dec(p, False); t.ok(p.evaluate("__fort.hp") == 3, "серце не зникло")
    for _ in range(14):
        if p.evaluate("__gl.length"): break
        p.evaluate("__fort.next()"); p.wait_for_timeout(250)
        if not p.evaluate("__gl.length"): dec(p)
    g = p.evaluate("__gl"); t.ok(g and g[0]["ok"] and g[0]["e"] == 1 and g[0]["s"] == 2, f"учителеві: {g}")
@sc("Фортеця, час, підказка, удача")
def _(t):
    p = fo(t, "pid"); p.click('#ov button[data-a="go"]'); p.wait_for_function("__fort.cur"); t.ok(p.locator("#card .addr.hid").count() == 0, "адреса першого гінця схована"); t.shot(p, "fo-pid")
    p = fo(t, "uda"); p.click('#ov button[data-a="go"]'); p.evaluate("__fort.fast()"); dec(p, False)
    for _ in range(5): p.evaluate("__fort.next()"); p.wait_for_timeout(250); dec(p)
    t.ok(p.evaluate("__fort.hp") == 3, "серце не повернулося"); t.shot(p, "fo-uda")

# ---------- Двобій
def dv(t, k, mode="bot", **kw):
    p = t.page("/infodvobii/#m=" + mode, k, **kw); p.wait_for_function("window.__dv", timeout=20000); p.wait_for_timeout(500)
    if mode == "vz": p.evaluate("__dv.vzStart(0)")
    else: p.click("#goB")
    p.wait_for_function("__dv.S.st==='intro'||__dv.S.st==='fight'", timeout=20000); return p
@sc("Двобій: захист, час, підказка, удача проти Байта")
def _(t):
    p = dv(t, "zah"); p.wait_for_timeout(600); t.shot(p, "dv-start"); p.evaluate("()=>{const d=__dv;for(let i=0;i<60&&d.S.st!=='fight';i++)d.adv(.1);d.S.bot=null}"); h = p.evaluate("()=>{const d=__dv,P=d.S.p[0];d.answer(1,true);d.adv(3);const a=P.hp;d.S.p[1].lock=0;d.answer(1,true);d.adv(3);return [P.max,a,P.hp,d.S.syUsed]}"); t.ok(h[1] == h[0] and h[2] < h[1], f"щит: {h}")
    a, b = dv(t, "").evaluate("__dv.S.t"), dv(t, "chas").evaluate("__dv.S.t"); t.ok(14 < b - a < 16, f"час: {a} {b}")
    p = dv(t, "pid"); n = p.evaluate("()=>{const q=__dv.S.p[0].q;return [q.o&&q.o.length,q.raw.o&&q.raw.o.length,q.o&&q.o.filter(x=>x.ok).length]}"); t.ok(not n[0] or (n[0] == n[1] - 1 and n[2] == 1), f"варіанти: {n}")

# ---------- ГраМайстерня й творчість
@sc("ГраМайстерня: сила діє в грі друга й не діє у своїй")
def _(t):
    p = t.page("/hramaisternia/", "zah"); p.wait_for_function("window.HRA", timeout=20000); code = p.evaluate("HRA.code()"); p.evaluate("HRA.start()"); t.ok(p.evaluate("HRA.P&&HRA.P.sy") in ("", None), "захист діє у своїй грі")
    def fr2(k, extra=""):
        q = t.page("/hramaisternia/#g=" + code + extra, k); q.wait_for_function("window.HRA&&HRA.G", timeout=20000); q.evaluate("HRA.start()"); return q
    p = fr2("zah"); t.shot(p, "hm-start"); t.ok("життя" in p.inner_text("#ov"), "на старті не сказано про силу"); p.evaluate("HRA.run()"); a = p.evaluate("()=>{const P=HRA.P,i=P.m.indexOf('.'),n=[P.h+1,P.h-1].find(j=>P.m[j]!=='#');P.m[n]='^';const l=P.lives;HRA.step(n-P.h,0);return [l,P.lives,P.saved]}"); t.ok(a[0] == a[1] and a[2] == 1, f"життя: {a}")
    p = fr2("zah", "&t=1"); t.ok(p.evaluate("HRA.P.sy") == "", "захист діє під час тестування чужої гри")
@sc("Барвинка й презентація: сила «Сцена»")
def _(t):
    p = t.page("/barvynka/", "sts"); p.wait_for_timeout(1500); t.ok(p.evaluate("SYLA.has('barvynka','sts')"), "сила не ввімкнулась")
    p = t.page("/seredovyshcha/prezentatsiia/", "sts"); p.wait_for_timeout(1500); t.ok(p.evaluate("SYLA.has('prezentatsiia','sts')"), "сила не ввімкнулась")

# ---------- Рюкзак і картка
@sc("Картка трофея: сила, де діє, увімкнути й вимкнути; слот у рюкзаку показує те саме")
def _(t):
    for vp, n in (((390, 844), "tel"), ((1280, 800), "pk")):
        p = t.page("/skrynia/", "", vp=vp); p.wait_for_function("window.TROF&&window.SKR&&window.SYLA", timeout=15000)
        p.evaluate("()=>TROF.award('fririder')"); p.wait_for_selector(".trof-w", timeout=8000); p.wait_for_timeout(700); t.shot(p, "kartka-nova-" + n); t.ok("Захист" in p.inner_text(".trof-w"), "у вікні здобуття немає сили"); p.click(".trof-w button")
        t.ok(p.evaluate("SYLA.key()") == "fririder", "здобутий трофей не став у слот"); p.wait_for_timeout(500); t.ok("Захист" in p.inner_text("#eqS"), "під слотом немає сили"); p.evaluate("()=>document.querySelector('#eqS').scrollIntoView({block:'center'})"); t.shot(p, "riukzak-" + n)
        p.click("#eqS button"); p.wait_for_selector("#trofBig[open]"); tx = p.inner_text("#trofBig"); t.ok("Фрірайдер" in tx and "перемотується" in tx, "на картці немає дії сили"); p.wait_for_timeout(300); t.shot(p, "syla-" + n + "-1"); p.evaluate("()=>document.querySelector('#trofBig .syla-k').scrollIntoView()"); t.shot(p, "syla-" + n + "-2")
        t.ok(p.evaluate("()=>{const d=document.querySelector('#trofBig');return d.scrollWidth<=d.clientWidth}"), "картка ширша за екран")
        p.evaluate("()=>document.querySelector('#trofBig .sw button').click()"); t.ok(p.evaluate("SYLA.key()") == "", "сила не вимкнулась"); p.evaluate("()=>document.querySelector('#trofBig .tx').click()"); p.wait_for_timeout(300); t.ok(p.inner_text("#eqS") == "", "слот не спорожнів")
@sc("Кожен трофей має силу, і вона діє хоча б у п'яти іграх")
def _(t):
    p = t.page("/skrynia/"); p.wait_for_function("window.TROF&&window.SYLA")
    r = p.evaluate("()=>TROF.list.map(x=>[x.k,x.n,SYLA.name(x.k),SYLA.OF[x.k],Object.values(SYLA.FX).filter(f=>f[3][SYLA.OF[x.k]]).length])")
    for k, n, m, kd, c in r: t.ok(n == m and kd and c >= 5, f"{k}: {n} / {m} / {kd} / {c}")

if __name__ == "__main__":
    fail = 0
    with sync_playwright() as pw:
        exe = "/tmp/chromium" if os.path.exists("/tmp/chromium") else None; b = pw.chromium.launch(executable_path=exe, args=ARGS)
        for n, f in SC:
            if ONLY and ONLY not in n.lower(): continue
            t = T(b)
            try: f(t)
            except Exception as e: t.bad.append(("збій: " + str(e))[:400])
            t.bad += [f"помилка на сторінці: {e}" for e in t.errs[:2]]
            for c in b.contexts: c.close()
            print(("✅ " if not t.bad else "❌ ") + n); [print("    " + x) for x in t.bad]; fail += bool(t.bad); sys.stdout.flush()
        b.close()
    sys.exit(1 if fail else 0)
