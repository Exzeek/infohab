"""Огляд, прохід 2: дії учня (дотик, клацання) у середовищах. Сайту не змінює."""
import json, os, sys, traceback
from playwright.sync_api import sync_playwright
part, total = int(sys.argv[1]), int(sys.argv[2]); B = "https://urokinfo.com.ua"; os.makedirs("out", exist_ok=True)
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

import glob, re, urllib.parse
ENV = sorted(os.path.basename(os.path.dirname(f)) for f in glob.glob("seredovyshcha/*/index.html") if "../kit.js" in open(f, encoding="utf-8").read())
def zdacha(env):
    def f(x):
        x.pg.context.route(re.compile(r"docs\.google\.com|firebase|googleapis"), lambda r: r.abort())
        x.go(f"/seredovyshcha/{env}/", 1500); k = x.ev("KIT.set")
        if env == "multstudiia" and x.t: x.ev("[...document.querySelectorAll('button')].filter(b=>/Завдання/.test(b.textContent)&&b.offsetParent)[0].click()"); x.pg.wait_for_timeout(500); x.shot("zavdannia")
        x.ev("(()=>{KIT.touch();try{SETS[KIT.set].tasks.forEach(t=>t.ok=()=>true)}catch(e){}KIT.refresh()})()"); x.pg.wait_for_timeout(300)
        x.ev("document.querySelector(document.querySelector('#kDone.on')?'#kDone button':'#kSubmit').click()"); x.pg.wait_for_timeout(3800); x.shot("zdano")
        x.say("ОЦІНКА", x.rc("#kGrade"), "НАДІСЛАТИ", x.rc("#kSend"), "ПЕРЕВІРКА", x.rc("#ihProof") if x.pg.locator("#ihProof").count() else None, "ШАПКА", x.rc(".k-top"), "scrollY", x.ev("scrollY"), "ширина", x.ev("document.documentElement.scrollWidth-innerWidth"))
        x.pg.fill("#kName", "Тест Перевірка"); x.pg.fill("#kCls", "8-Т"); x.ev("document.querySelector('#kSend').addEventListener('click',e=>{window.__h=e.currentTarget.href;e.preventDefault()});document.querySelector('#kSend').click()"); x.pg.wait_for_timeout(300)
        h = urllib.parse.unquote(x.ev("window.__h||''")); q = h.split("entry.1997531456=")[-1]; ln = x.ev("KIT.line('Тест Перевірка','8-Т')")
        ks = x.ev("Object.keys(localStorage).filter(k=>/^env-/.test(k)&&/\"res\":\\{/.test(localStorage[k])).length")
        x.say("РЯДОК", "ok" if ln.startswith("v1|") and len(ln.split("|")) == 16 else "ЗБІЙ", len(ln.split("|")), "посилання", "ok" if q.startswith("v1|") else "ЗБІЙ " + h[:80], "збережено", ks, ln[:120])
    return f
for e in ENV:
    for n, v in A3: SC.append((f"zdacha-{e}-{n}", *v, zdacha(e)))
def pult(env):
    def f(x):
        x.go("/404.html", 300); x.pg.set_content(f"<iframe id=f src='{B}/seredovyshcha/{env}/?embed=1' style='width:100%;height:700px'></iframe>")
        x.pg.evaluate("window.M=[];addEventListener('message',e=>{if(e.data&&e.data.type==='kit-progress')M.push(e.data)})"); x.pg.wait_for_timeout(2500)
        fr = x.pg.frames[1]; fr.evaluate("KIT.touch();SETS[KIT.set].tasks.forEach(t=>t.ok=()=>true);KIT.refresh();document.querySelector('#kSubmit').click()"); x.pg.wait_for_timeout(2500)
        x.say("ПУЛЬТ", x.pg.evaluate("M[M.length-1]||null")); x.shot("vbudovano")
    return f
for e in ("sortuvannia", "merezha", "klaviatura", "dyzain"): SC.append((f"pult-{e}", *NOUT, pult(e)))

@both("1-dyzain", *A3)
def _(x):
    x.go("/seredovyshcha/dyzain/?set=d1"); x.say("полотно", x.rc(".ecan svg"), "стрічка", x.rc(".ep")); x.shot("start"); x.tap(".epages button", 0, 500); x.say("після ＋", x.rc(".ecan svg"), x.ev("document.querySelectorAll('.ep').length")); x.shot("storinka")
@both("1-vektor", *A3)
def _(x):
    x.go("/seredovyshcha/vektor/?set=v1"); x.say("полотно", x.rc(".ecan svg"), "стрічка", x.rc(".ep") if x.pg.locator(".ep").count() else None); x.shot("start")
@both("3-katapulta", *A3)
def _(x):
    x.go("/seredovyshcha/fizlab/?set=f1"); x.tap("#go", 0, 1200); x.say("сцена в польоті", x.rc("#cv")); x.shot("polit"); x.pg.wait_for_timeout(5000); x.say("сцена після", x.rc("#cv"), x.ev("document.querySelector('#lg').innerText")); x.shot("pislia")
    x.go("/seredovyshcha/fizlab/?set=f2"); x.shot("f2")
@both("4-hra", *A3)
def _(x):
    x.go("/seredovyshcha/hralab/?set=g1"); x.tap("#go", 0, 3000); x.say("гра", x.rc("iframe")); x.shot("hra")
    x.ev("D.code='add([';view=null;editor()"); x.tap("#go", 0, 2500); x.say("помилка", x.rc("#errs"), x.ev("document.querySelector('#errs').innerText")); x.shot("pomylka")
def kod2(s):
    def f(x): x.go("/seredovyshcha/kodstudiia/?set=" + s); x.tap("#go", 0, 4000); x.say("полотно", x.rc("iframe")); x.shot(s)
    return f
for s in ("p1", "t1", "a1"):
    for n, v in A3: SC.append((f"4-kod-{s}-{n}", *v, kod2(s)))
@both("4-istoriia", *A3)
def _(x):
    x.go("/seredovyshcha/istoriialab/?set=i1"); x.tap("#go", 0, 1500); x.say("книжка", x.rc("#book")); x.shot("hra")
@both("4-shchyt", *A3)
def _(x):
    x.go("/seredovyshcha/kibershchyt/?set=fish5a"); x.tap("[data-v='0']", 0, 1200); x.say("пояснення", x.rc(".res"), "панель завдань", x.rc(".k-side")); x.shot("pomylka")
@both("5-merezha", *A3)
def _(x):
    x.go("/seredovyshcha/merezha/?set=t1"); x.shot("start"); x.say("набір", x.ev("KIT.set"), "план", x.rc("#plan"), "термінал", x.rc(".term"))
    for d in ("router", "pc", "laptop", "camera", "gpc", "phone", "lamp"):
        x.pg.locator(f"#plan [data-id={d}] .bg").scroll_into_view_if_needed(); x.tap(f"#plan [data-id={d}] .bg", w=350, force=True); x.say(d, x.rc("#insp"), x.rc(f"#plan [data-id={d}] .bg")); x.shot(d)
        if d == "router": x.tap("#insp [data-a]", 0, 400); x.shot("wan")
        x.ev("sel=null;draw()")
    x.tap("#bSw", w=900); x.say("комутатор", x.rc("#insp")); x.shot("komutator")
    b = x.pg.locator("#plan [data-id=sw] .bg").bounding_box(); cx, cy = b["x"] + b["width"] / 2, b["y"] + b["height"] / 2
    x.say("вузол", x.rc("#plan [data-id=sw] .bg")); x.pg.mouse.move(cx, cy); x.pg.mouse.down(); x.pg.mouse.move(cx + 40, cy + 40, steps=4); x.say("картка під час перетягування схована:", x.ev("document.querySelector('#insp').hidden")); x.pg.mouse.up(); x.pg.wait_for_timeout(300); x.shot("peretiahnuto")
    x.go("/seredovyshcha/merezha/?set=nas"); x.tap("#plan [data-id=nas] .bg", w=400, force=True); x.say("nas", x.rc("#insp")); x.shot("nas")
@both("6-sort", *A3)
def _(x):
    x.go("/seredovyshcha/sortuvannia/?set=k9c")
    x.ev("""()=>{window.solve=()=>{for(let i=0;i<300&&!st().done;i++){const r=st(),a=r.arr;if(alg==='bubble')bubbleAct(a[r.j]>a[r.j+1]);else if(alg==='select'){let m=r.sorted;for(let y=m;y<a.length;y++)if(a[y]<a[m])m=y;selectClick(m)}else{const v=a[r.key];let p=r.key;while(p>0&&a[p-1]>v)p--;insertClick(p)}}};
      for(const k of ['bubble','select','insert']){document.querySelector('#algs [data-a='+k+']').click();solve();document.querySelector('#again').click();solve()}}""")
    J = "Object.fromEntries(Object.entries(S.runs).map(([k,r])=>[k,r.orig.join('')+' '+r.done+' порівнянь '+r.cmp+' обмінів '+r.sw]))"
    x.say("однаковий набір", x.ev(J)); x.ev("(()=>{S.p1='45';const R=S.runs;S.p2=['bubble','select','insert'].sort((a,b)=>R[a].sw-R[b].sw)[0];save()})()"); x.pg.wait_for_timeout(300); x.say("завдань", x.ev("document.querySelector('#kCount').textContent")); x.shot("porivniannia")
    x.ev("document.querySelector('#algs [data-a=bubble]').click();document.querySelector('#again').click();solve()"); x.say("новий набір для бульбашки", x.ev(J)); x.ev("document.querySelector('#algs [data-a=select]').click();document.querySelector('#again').click();solve()"); x.say("вибір за нею", x.ev(J))
    x.ev("document.querySelector('#algs [data-a=select]').click();document.querySelector('#again').click();solve()"); x.say("повтор того самого", x.ev(J), x.ev("document.querySelector('#msg').textContent"))
SM = (("tel", TEL), ("mal", (360, 640, True)), ("plan", PLAN), ("nout", NOUT))
KB = "(()=>{const v=innerHeight,s=document.querySelector('.k-side').getBoundingClientRect().top,r=c=>{const e=document.querySelector('#kbw [data-c='+c+']');if(!e)return null;const b=e.getBoundingClientRect(),f=getComputedStyle(e).fontSize;return [Math.round(b.width),Math.round(b.height),Math.round(b.top),Math.round(b.bottom),f]};const g=document.querySelector('.stage'),q=g&&g.getBoundingClientRect();return {A:r('KeyF'),Space:r('Space'),Back:r('Backspace'),stage:q&&[Math.round(q.top),Math.round(q.bottom)],vh:v,panel:Math.round(s),over:document.documentElement.scrollWidth-innerWidth}})()"
@both("7-klav", *SM)
def _(x):
    x.go("/seredovyshcha/klaviatura/?set=k2")
    for l in ("explore", "find2", "zones", "bal2"): x.ev(f"load('{l}')"); x.pg.wait_for_timeout(2500 if l == "bal2" else 400); x.say(l, x.ev(KB)); x.shot(l)
    for _i in range(3):
        if x.pg.locator("#kbw .hi").count(): x.tap("#kbw .hi", 0, 250, force=True)
    x.say("кульки", x.ev("document.querySelector('#hud').textContent")); x.shot("lopnuly")
    x.go("/seredovyshcha/klaviatura/?set=k3")
    for l in ("home", "learn", "punct", "bal3"): x.ev(f"load('{l}')"); x.pg.wait_for_timeout(500); x.say(l, x.ev(KB)); x.shot(l)
    x.ev("load('punct')"); x.pg.wait_for_timeout(300)
    x.ev("""()=>{for(let i=0;i<200;i++){const c=document.querySelector('#tg .c');if(!c)break;const t=c.textContent===String.fromCharCode(160)?' ':c.textContent,q=codeFor(t);if(!q){window.STUCK=t;break}if(q.sh)document.querySelector('#kbw [data-c=ShiftLeft]').click();document.querySelector('#kbw [data-c='+q.c+']').click()}}"""); x.pg.wait_for_timeout(300)
    x.say("«Shift і знаки» дотиком:", x.ev("[window.STUCK||'не застряг',!!done.punct,document.querySelector('#say').textContent]")); x.shot("punct-kinets")
    x.go("/seredovyshcha/klaviatura/?set=k4")
    for l in ("find3", "combo", "race"): x.ev(f"load('{l}')"); x.pg.wait_for_timeout(400); x.say(l, x.ev(KB)); x.shot(l)
@both("8-prez", *A3)
def _(x):
    x.go("/seredovyshcha/prezentatsiia/"); x.pg.select_option("#tLay", "title"); x.tap("#bAdd", w=500); x.say("титул", x.ev("(()=>{const e=document.querySelector('#slide .el.text.ph'),n=[...document.querySelectorAll('#slide .el.text.ph')].map(e=>e.getBoundingClientRect());const r=document.createRange();r.selectNodeContents(e);const q=r.getBoundingClientRect();return {текст:[Math.round(q.top),Math.round(q.bottom)],рамка:[Math.round(n[0].top),Math.round(n[0].bottom)],підзаголовок:Math.round(n[1].top)}})()")); x.shot("tytul")
    x.pg.select_option("#tLay", "tt"); x.tap("#bAdd", w=500); x.shot("zaholovok")

H4 = (("1920", (1920, 1080, False)), ("nout", NOUT), ("plan", PLAN), ("tel", TEL))
NAV = "(()=>{const b=document.querySelector('#unInst'),n=document.querySelector('.un nav');b.hidden=false;dispatchEvent(new Event('resize'));const a=[...n.querySelectorAll('a')].pop().getBoundingClientRect(),q=n.getBoundingClientRect();return {кнопка:b.textContent,рюкзак_вміщено:a.right<=q.right+1,видно:n.offsetParent!==null}})()"
@both("9-holovna", *H4)
def _(x):
    x.go("/", 1500); x.say("меню", x.ev(NAV)); x.shot("uchen"); x.ev("document.querySelector('#unInst').hidden=true")
    x.pg.locator("#tdAll").scroll_into_view_if_needed(); x.tap("#tdAll", w=1800); x.say("«Усі інструменти» →", x.pg.url, "режим", x.ev("localStorage.getItem('hub-mode')"), x.rc("#instrumenty")); x.shot("kabinet-z-knopky")
    x.go("/", 1500); x.say("3 кнопки", x.rc("#tpan"), x.ev("[...document.querySelectorAll('#tpan a')].map(a=>a.getAttribute('href'))"), "клас", x.rc(".kls") if x.ev("!!document.querySelector('.kls').offsetParent") else "картки " + str(x.rc("#list"))); x.shot("vchytel")
    x.say("ширина", x.ev("document.documentElement.scrollWidth-innerWidth")); x.ev("scrollTo(0,0)")
    x.go("/vchyteliu/", 1200); x.shot("kabinet"); x.say("меню кабінету", x.ev(NAV)); x.ev("document.querySelector('#unInst').hidden=true")
    x.say("посилання", x.ev("""async()=>{const r=[];for(const a of document.querySelectorAll('main a[href^="/"]')){const u=a.getAttribute('href');const q=await fetch(u);if(!q.ok)r.push(u+' '+q.status)}return r.length?r:'усі відкриваються: '+document.querySelectorAll('main a[href^="/"]').length}"""), "рейтинг", x.ev("!!document.querySelector('.tls a[href*=\"script.google.com\"]')"))
    x.tap("#qrGo", w=500); x.say("QR", x.ev("[!document.querySelector('#qrov').hidden,!!document.querySelector('#qrBig svg')]"), x.rc("#qrBig")); x.shot("qr"); x.tap("#qrClose", w=300); x.say("QR закрито", x.ev("document.querySelector('#qrov').hidden"))
    x.tap("button:has-text('Залишити відгук')", w=1500); x.say("відгук", x.ev("!!document.querySelector('.ufb-w,[class*=ufb]')")); x.shot("vidhuk")
    x.go("/start/#video", 1200); x.say("відео", x.ev("(()=>{const v=document.querySelector('#video');return v?Math.round(v.getBoundingClientRect().top):null})()"))
@sc("9-menu", *NOUT)
def _(x):
    for w in (1100, 1200, 1280, 1366, 1536, 1745, 1920):
        x.pg.set_viewport_size({"width": w, "height": 800}); x.go("/skrynia/", 700); x.say(str(w), x.ev(NAV))

if len(sys.argv) > 3: SC = [q for q in SC if re.match(sys.argv[3], q[0])]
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
