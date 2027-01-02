#!/usr/bin/env python3
"""Основні дії сайту від початку до кінця, справжніми дотиками на телефоні 360×654 (і Пульт на ПК).
Привід: 25.12.2026 учитель сам знайшов дві поломки (картка поверх Рибалки, рюкзак за краєм шапки МультСтудії).
Чим відрізняється від інших тестів: tap() не натискає те, чого учень не бачить. Дія падає, якщо кнопка схована,
за краєм екрана, закрита іншим вікном чи замала, хоч у коді вона є.

Запуск: python3 tools/osnovni_test.py [http://localhost:8765] [слово з назви]
SHARD=1/4 — частина, SHOTS=тека — знімки, CHROME_PATH=/шлях — свій браузер. Код виходу 1, якщо основну дію не завершити.
Нове середовище чи гра: перевірка «Здати» бере теки seredovyshcha/* сама; куди стає річ із рюкзака, допиши в TAKE."""
import glob, json, os, re, sys, time
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import ryukzak_test as R
from ryukzak_test import Fail
from smoke_hw import FakeDB, pidminyty
R.SCEN.clear()
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BASE = R.BASE

# ---------- учень із пальцем ----------
FIND = r"""([sel,txt,all])=>{const W=innerWidth,H=innerHeight;const re=txt?new RegExp(txt,'iu'):null;
const vis=e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);if(r.width<2||r.height<2||s.visibility==='hidden')return false;for(let p=e;p&&p!==document.documentElement;p=p.parentElement){const q=getComputedStyle(p);if(+q.opacity<.05||q.display==='none')return false}return true};
document.querySelectorAll('[data-ost]').forEach(e=>e.removeAttribute('data-ost'));
const top=[...document.querySelectorAll('dialog[open]')].pop();
let L=[...document.querySelectorAll(sel||'button,a[href],[role=button],[role=tab],[role=option],label,summary')].filter(e=>!re||re.test((e.getAttribute('aria-label')||'')+' '+(e.innerText||e.textContent||e.value||'')));
const n0=L.length;L=L.filter(vis);if(!L.length)return{err:n0?'є, але схована':'немає на сторінці'};
if(top&&L.some(e=>top.contains(e)))L=L.filter(e=>top.contains(e));
let last=null;for(const e of L){let side=false,r=e.getBoundingClientRect();
 for(let p=e.parentElement;p&&p!==document.body&&p!==document.documentElement;p=p.parentElement){const s=getComputedStyle(p),q=p.getBoundingClientRect();if(s.overflowX!=='visible'&&(r.left+r.width/2>q.right-4||r.left+r.width/2<q.left+4))side=true}
 if(r.left+r.width/2>W-4||r.left+r.width/2<4)side=true;
 if(side){last={err:'за краєм екрана, треба гортати вбік'};continue}
 if(r.top<0||r.bottom>H||true){const c=e.getBoundingClientRect();const X=c.left+c.width/2,Y=c.top+Math.min(c.height/2,H/2);const t=document.elementFromPoint(X,Y);if(!(Y>0&&Y<H&&t&&(e===t||e.contains(t)||t.contains(e)&&t.closest('label,button,a')===e)))e.scrollIntoView({block:'center',inline:'nearest',behavior:'instant'})}
 r=e.getBoundingClientRect();const pts=[[.5,.5],[.25,.5],[.75,.5]].map(a=>[r.left+r.width*a[0],r.top+Math.min(r.height*a[1],H*.4)]);let hit=null,by=null;
 for(const [x,y] of pts){const t=document.elementFromPoint(x,y);if(t&&(e===t||e.contains(t)||(t.closest('label,button,a')===e))){hit=[x,y];break}by=t}
 if(!hit){last={err:'закрита: '+(by?(by.id?'#'+by.id:by.className&&by.className.baseVal===undefined?'.'+by.className:by.tagName)+' «'+(by.textContent||'').trim().slice(0,30)+'»':'поза екраном')};continue}
 e.setAttribute('data-ost','1');return{x:hit[0],y:hit[1],w:r.width,h:r.height,l:(e.innerText||e.textContent||'').trim().slice(0,40),dis:!!e.disabled}}
return last}"""
class P:
    def __init__(s, pg, touch=True): s.pg, s.touch = pg, touch
    def where(s, sel=None, txt=None): return s.pg.evaluate(FIND, [sel, txt, 0])
    def sees(s, sel=None, txt=None): return not s.where(sel, txt).get("err")
    def tap(s, sel=None, txt=None, wait=500, tmo=9000, small=20):
        """чекає до tmo мс, поки кнопку справді видно й можна натиснути"""
        t0 = time.time()
        while True:
            r = s.where(sel, txt)
            if not r.get("err") and not r.get("dis"): break
            if time.time() - t0 > tmo / 1000: raise Fail(f"кнопка «{txt or sel}»: {r.get('err') or 'неактивна'}".encode("utf-8", "ignore").decode())
            s.pg.wait_for_timeout(200)
        if min(r["w"], r["h"]) < small: raise Fail(f"кнопка «{txt or sel}» замала для пальця: {r['w']:.0f}×{r['h']:.0f}")
        (s.pg.touchscreen.tap if s.touch else s.pg.mouse.click)(r["x"], r["y"]); s.pg.wait_for_timeout(wait)
    def type(s, sel, text): s.tap(sel, wait=150); s.pg.keyboard.type(text)
    def till(s, js, msg, ms=25000):
        try: return s.pg.wait_for_function(js, timeout=ms).json_value()
        except Exception: raise Fail(msg)

LOCAL = lambda u: u.startswith((BASE, "data:", "blob:"))
def scenario(name, **kw):
    kw = {"w": 360, "h": 654, "touch": True, **kw}
    return R.scenario(name, **kw)
def go(t, url, wait=1500, touch=True, ctx=None):
    """сторінка без зовнішніх адрес, без одноразових підказок; помилки JavaScript рахуються"""
    if not getattr(t, "ready", 0):
        t.ctx.route(lambda u: not LOCAL(u), lambda r: r.abort())
        t.ctx.add_init_script("try{localStorage.setItem('ih-tour-kit','1');navigator.serviceWorker.register=()=>new Promise(()=>{})}catch(e){}"); t.ready = 1
    if ctx is None:
        for old in t.ctx.pages: old.close()      # одна вкладка: 3D попередньої не гальмує наступну
    pg = (ctx or t.ctx).new_page(); pg.on("pageerror", lambda e: t.errs.append(str(e)[:160])); pg.on("dialog", lambda d: d.accept())
    pg.goto(BASE + url, wait_until="load", timeout=30000); pg.wait_for_timeout(wait)
    pg.evaluate("document.querySelectorAll('dialog[open]').forEach(d=>d.close())"); pg.wait_for_timeout(200)
    return pg, P(pg, touch)
def done(t): t.check(not t.errs, f"помилка JavaScript: {t.errs[:2]}")

# ---------- 1. рюкзак: узяти річ там, де її обіцяють ----------
SEED = r"""async()=>{const mk=(w,h,f)=>new Promise(r=>{const k=document.createElement('canvas');k.width=w;k.height=h;f(k.getContext('2d'));k.toBlob(r)});
const hero=await mk(220,360,x=>{x.fillStyle='#2f9e4f';x.fillRect(70,130,80,120);x.fillStyle='#ffcf99';x.beginPath();x.arc(110,85,55,0,7);x.fill();x.fillStyle='#1d4ed8';x.fillRect(72,250,30,95);x.fillRect(118,250,30,95);x.fillStyle='#ffcf99';x.fillRect(30,140,40,22);x.fillRect(150,140,40,22)});
const item=await mk(200,200,x=>{x.fillStyle='#ffd43b';x.fillRect(80,20,40,140);x.fillStyle='#8a5a00';x.fillRect(50,150,100,20)});
const bg=await mk(960,540,x=>{x.fillStyle='#74c0fc';x.fillRect(0,0,960,300);x.fillStyle='#69db7c';x.fillRect(0,300,960,240)});
await SKR.put({kind:'hero',name:'Кібер-Кіт',img:hero,from:'barvynka'});await SKR.put({kind:'item',name:'Чарівний меч',img:item,from:'barvynka'});await SKR.put({kind:'bg',name:'Ліс',img:bg,from:'barvynka'});await SKR.put({kind:'poster',name:'Афіша',img:bg,from:'dyzain'});
return (await SKR.list()).length}"""
def bag(t):
    pg, _ = go(t, "/dani/", 100); pg.add_script_tag(url="/site/skrynia.js"); pg.wait_for_function("window.SKR"); pg.evaluate(SEED); pg.close()
def pick(p, name):
    p.pg.wait_for_selector(".skr-dlg", timeout=20000); p.pg.wait_for_timeout(400)
    p.tap(".skr-dlg [data-id]", name, wait=250); p.tap(".skr-dlg [data-take]", wait=900)
def cherez_shapku(p, name="Кібер"): p.tap("#kSkrB"); p.tap("[data-m=take]"); pick(p, name)
def studiia(p, tab):
    if p.sees(f'[data-ds="{tab}"]'): p.tap(f'[data-ds="{tab}"]')
ACT = "()=>window.__MS&&window.__MS.D.actors.length"
PIC = "()=>document.querySelectorAll('%s').length"
def ms_knopka(p, name="Кібер"): studiia(p, "her"); p.tap("#addS,#bSkr", "рюкзак|скрин"); pick(p, name); p.till(ACT, "герой не став на сцену")
def ms_fon(p): studiia(p, "sc"); p.tap("#bBg"); p.tap(None, "Свій фон"); pick(p, "Ліс"); p.till("()=>(window.__MS.D.myBgs||[]).length", "фон не став на сцену")
def ms_shapka(p): cherez_shapku(p); p.till(ACT, "герой не став на сцену")
def robo(p): p.tap("#bHero"); pick(p, "Кібер"); p.till("()=>!!window.__RA.D.bot.hero", "робот без героя")
def foto(p): p.tap("#oAdd"); pick(p, "Кібер"); p.till("()=>[...document.querySelectorAll('#app button')].some(b=>/Кібер/.test(b.textContent))", "героя немає на фото")
def frider(p): p.tap(None, "Мій роверист"); p.tap(None, "Наліпка"); p.tap("#stkTake"); pick(p, "Кібер"); p.till(PIC % "#stk img", "наліпки немає на велосипеді")
def ateliye(p): p.tap('#home [data-a=free]', wait=300); p.tap('#tabs [data-s=body]'); p.tap('[data-a=mine]'); pick(p, "Кібер"); p.till("()=>window.__at&&__at.L().h==='mine'", "герой з рюкзака не одягається в Ательє")
def hramaist(p): p.tap("#myHero"); pick(p, "Кібер"); p.till("()=>/видно|герой твоєї/.test(document.body.innerText)", "героя немає у грі")
def barv(p):
    p.tap('#tools [data-tool="sticker"]')
    if p.pg.evaluate("document.querySelector('#tools').classList.contains('mini')"): p.tap('#tools [data-act="more"]')
    p.tap("#myStk button", wait=500)
def prostir(p): p.tap("#bFromSkr"); pick(p, "Кібер"); p.tap("[data-how=hero]", wait=1500); p.till("()=>(document.body.innerText.match(/деталей: (\\d+)/)||[])[1]>0", "героя немає в просторі", 15000)
def dvobii(p): p.tap('[data-sk="0"][data-v="h"]'); pick(p, "Кібер"); p.till("()=>window.__dv.cfg.sk[0]=='h'", "бій без свого героя")
def kosmos(p): p.tap(None, "^\\s*🎯 Місії", wait=1200); p.tap("#pilb"); pick(p, "Кібер"); p.till("()=>/Кібер/.test(document.querySelector('#pilb').textContent)", "пілот не змінився")
def ostrovy(p): p.tap("#ostHb"); pick(p, "Кібер"); p.till("()=>localStorage.getItem('isl-h')", "герой не йде картою")
def misto(p): p.tap(None, "Прапор"); p.tap("[data-bag]"); pick(p, "Кібер"); p.tap("[data-ok]"); p.till("()=>!!JSON.parse(localStorage.getItem('env-misto6')||'{}').flag", "прапора немає")
def na_arkush(sel): return lambda p: (cherez_shapku(p), p.till(PIC % sel, "картинки немає на аркуші"))
E = "/seredovyshcha/"
def v_seredu(js): return lambda p: (cherez_shapku(p), p.till(js, "свого героя не видно в середовищі"))
TAKE = [("МультСтудія, кнопка «З рюкзака»", E + "multstudiia/", ms_knopka), ("МультСтудія, предмет", E + "multstudiia/", lambda p: ms_knopka(p, "меч")),
    ("МультСтудія, свій фон", E + "multstudiia/", ms_fon), ("МультСтудія, 🎒 у шапці", E + "multstudiia/", ms_shapka),
    ("РобоАрена", E + "roboarena/", robo), ("Фотолаб", E + "fotolab/", foto), ("Презентація", E + "prezentatsiia/", na_arkush('#app img[src^="data:"]')),
    ("Документ", E + "dokument/", na_arkush("#doc img")), ("ДизайнЛаб", E + "dyzain/", na_arkush("#app svg image")), ("ВекторЛаб", E + "vektor/", na_arkush("#app svg image")),
    ("Фрірайдер", "/fririder/", frider), ("Ательє героя", "/atelie/", ateliye), ("ГраМайстерня", "/hramaisternia/", hramaist), ("Барвинка", "/barvynka/", barv), ("Простір 3D", "/prostir-3d/", prostir),
    ("Інфо-двобій", "/infodvobii/", dvobii), ("Космодиспетчер", "/kosmos/", kosmos), ("Острови", "/2101/", ostrovy), ("Місто класу", "/misto/", misto),
    ("Бджілка", E + "bdzhilka/", v_seredu(PIC % "#bee image")), ("Клавіатура", E + "klaviatura/", v_seredu("()=>CAR('#fff',0).includes('<image')")),
    ("ІнтернетЛаб", E + "internet/", v_seredu(PIC % '#pics [data-p="own"]')), ("Git", E + "git/", v_seredu("()=>page().includes('<img')")),
    ("ІсторіяЛаб", E + "istoriialab/", v_seredu(PIC % "#scn image")), ("КіберЩит", E + "kibershchyt/?set=profil", v_seredu(PIC % "#screen img")),
    ("Гра кодом", E + "hralab/", lambda p: (v_seredu("()=>!!KIT.hero.get()")(p), p.tap("#go", wait=1500), p.till("()=>frame.srcdoc.includes('data:image/png')", "герой не потрапив у гру")))]
def mk_take(name, url, fn):
    @scenario("Рюкзак → " + name + ": узяти й побачити на місці")
    def _(t):
        bag(t); pg, p = go(t, url, 2200); fn(p); t.shot(pg, "take-" + re.sub(r"\W+", "-", name)); done(t)
for x in TAKE: mk_take(*x)

# ---------- 2. кожне середовище: 🎒 у шапці, здати, отримати бал, надіслати вчителю ----------
ENVS = [e for e in sorted(os.path.basename(os.path.dirname(f)) for f in glob.glob(ROOT + "/seredovyshcha/*/index.html")) if e not in ("kaviarnia", "maliuvalka")]
def mk_env(e):
    @scenario(f"Середовище {e}: 🎒 видно, здати, бал, вікно «вчителю»")
    def _(t):
        pg, p = go(t, f"{E}{e}/", 1700)
        if pg.locator("#kSets[open]").count(): p.tap("#kSets [data-n],#kSets [data-k]")
        pg.evaluate("document.querySelectorAll('dialog[open]').forEach(d=>d.close())")
        pg.keyboard.press("Escape"); pg.wait_for_timeout(200)
        w = p.where("#kSkrB"); t.check(not w.get("err"), f"рюкзак 🎒 у шапці: {w.get('err')}")
        if pg.locator("#kSets").count() and not pg.evaluate("document.querySelector('#kSubmit')&&1"): raise Fail("немає кнопки «Здати»")
        if p.sees('[data-ds="tsk"]'): p.tap('[data-ds="tsk"]')
        elif p.sees("#kTog", "розгорнути"): p.tap("#kTog")
        p.tap("#kSubmit", wait=1200); g = pg.evaluate("()=>document.querySelector('#kGrade').textContent")
        t.check(g.strip() not in ("", "—"), "після «Здати» немає бала"); pg.wait_for_timeout(1500)
        p.type("#kName", "Оля К."); p.type("#kCls", "6-А"); p.tap("#kSend", wait=800)
        p.till("()=>!!document.querySelector('#liveAsk input[name=c]')", "вікно «Надіслати вчителю» не відкрилось"); t.shot(pg, "zdaty-" + e); done(t)
for e in ENVS: mk_env(e)

# ---------- 3. зберегти роботу й відкрити знову ----------
@scenario("Документ: написати, покласти в рюкзак, відкрити з рюкзака зі своїм текстом")
def _(t):
    pg, p = go(t, E + "dokument/?set="); t.check(p.sees("#bSave"), "кнопки 💾 не видно"); p.tap("#doc"); pg.keyboard.type("Моя перша казка")
    p.tap("#kSkrB"); p.tap("[data-m=putf],[data-m=put]", wait=700); p.tap("#skrOk", wait=1500)
    pg, p = go(t, "/skrynia/"); p.tap("#g .cell", wait=700); t.shot(pg, "rechi"); p.tap("#det button,#det a", "Відкрити|Продовжити", wait=1500)
    p.till("()=>/Моя перша казка/.test((document.querySelector('#doc')||{}).textContent||'')", "файл відкрився без свого тексту", 15000); done(t)
@scenario("Таблиця й презентація: кнопки 💾 і 📂 видно, дані лишаються після повернення")
def _(t):
    pg, p = go(t, E + "tablytsi/?set=")
    pg.evaluate("()=>{const f=document.querySelector('#fName');f.value='Щоденник погоди нашого класу';f.dispatchEvent(new Event('input',{bubbles:true}))}"); pg.wait_for_timeout(1200)   # довга назва не виштовхує 💾
    for s in ("#bSave", "#bOpen"): w = p.where(s); t.check(not w.get("err"), f"таблиця, {s}: {w.get('err')}")
    p.tap("table.g td", wait=200); pg.keyboard.type("42"); pg.keyboard.press("Enter"); pg.wait_for_timeout(1200); pg.reload(wait_until="load"); pg.wait_for_timeout(1500)
    t.check(pg.evaluate("[...document.querySelectorAll('table.g td')].some(x=>x.textContent.trim()==='42')"), "число зникло після перезавантаження")
    pg, p = go(t, E + "prezentatsiia/?set=")
    for s in ("#bSave", "#bOpen"): w = p.where(s); t.check(not w.get("err"), f"презентація, {s}: {w.get('err')}")
    done(t)
@scenario("Барвинка: розфарбувати, покласти героя в рюкзак, узяти його в МультСтудії")
def _(t):
    pg, p = go(t, "/barvynka/"); r = pg.evaluate("()=>{const r=document.querySelector('canvas').getBoundingClientRect();return [r.left,r.top,r.width,r.height]}")
    pg.touchscreen.tap(r[0] + r[2] * .5, r[1] + r[3] * .55); pg.wait_for_timeout(500)
    if not p.sees("[data-act=skr]"): p.tap(None, "Фарби, товщина й дії")
    p.tap("[data-act=skr]", wait=900); p.tap("dialog[open] [data-k=hero]"); pg.evaluate("document.querySelector('dialog[open] input').value='Мій жук'"); p.tap("#skrOk", wait=1500)
    pg, p = go(t, "/skrynia/"); t.check(pg.locator("#g .cell").count() >= 1, "рюкзак порожній"); p.tap("#g .cell", wait=600); t.check(p.sees("#det button"), "картка речі не відкрилась")
    pg, p = go(t, E + "multstudiia/", 2200); ms_knopka(p, "жук|Герой|Бульбик"); t.shot(pg, "barv-mult"); done(t)
@scenario("Трофей: велика картка після здобуття, у рюкзаку відкривається сила, сила вмикається")
def _(t):
    pg, p = go(t, "/skrynia/"); pg.evaluate("()=>{TROF.award('dokument')}"); pg.wait_for_selector("text=Легендарний трофей", timeout=8000); p.tap(None, "^\\s*Закрити", wait=600)
    pg, p = go(t, "/skrynia/"); p.tap("#g .cell", wait=700); p.tap("#det button", "Сила трофея", wait=900); t.check(p.sees("button", "Сила ввімкнена|Увімкнути силу|Вмикнути"), "немає кнопки сили"); t.shot(pg, "trofei"); done(t)

def stara_kartka(t, pg):
    """картка минулого результату не лежить поверх сторінки й не стоїть над шапкою"""
    r = pg.evaluate("()=>[...document.querySelectorAll('.ihp')].map(c=>{const r=c.getBoundingClientRect(),h=document.querySelector('#uBar,header.un,.k-top'),q=h&&h.getBoundingClientRect();return {pos:getComputedStyle(c).position,up:!!(q&&r.height&&r.bottom<=q.top+2&&r.top<q.top)}})")
    t.check(not [x for x in r if x["pos"] in ("fixed", "absolute", "sticky")], "стара картка лежить поверх сторінки"); t.check(not [x for x in r if x["up"]], "стара картка стоїть над шапкою")

# ---------- 4. ігри від старту до фіналу ----------
OV = "()=>{const o=document.querySelector('#ov');return o&&getComputedStyle(o).display!=='none'&&!o.hidden&&getComputedStyle(o).visibility!=='hidden'?o.innerText:''}"
def misii(p):
    p.tap(None, "^\\s*🎯?\\s*Місії", wait=1200)
    if p.sees(None, "^\\s*Почати"): p.tap(None, "^\\s*Почати", wait=1200)
@scenario("Рибалка: піймати рибу, садок з акваріумом угорі, старий результат не закриває гру")
def _(t):
    pg, p = go(t, "/rybalka/?k=3", 2200); pg.wait_for_function("window.IHPROOF&&IHPROOF.state&&IHPROOF.state().row", timeout=20000); pg.evaluate(OLD); pg.reload(wait_until="load"); pg.wait_for_timeout(2500)
    stara_kartka(t, pg)
    p.tap('.mode [data-m="1"]', wait=1200); ok = 0
    for _ in range(120):
        s = pg.evaluate("()=>__ryb.state")
        if s == "wait":
            for ch in pg.evaluate("()=>__ryb.bait"): pg.keyboard.type(ch)
        elif s == "reel":
            x, i = pg.evaluate("()=>[__ryb.text,__ryb.pos]")
            for ch in x[i:]: pg.keyboard.type(ch)
        elif s == "card": ok = 1; break
        pg.wait_for_timeout(300)
    t.check(ok, "рибу не спіймати"); t.shot(pg, "ryba")
    pg, p = go(t, "/rybalka/#sadok", 1500); y = pg.evaluate("()=>{const a=document.getElementById('colA');return a?a.getBoundingClientRect().bottom:9e9}")
    t.check(y < 654, "акваріум не на першому екрані садка"); done(t)
@scenario("Рибалка на час: вибрати заїзд, друкувати до сигналу, підсумок і ще один заїзд")
def _(t):
    pg, p = go(t, "/rybalka/?k=4", 2200); p.tap(None, "На час", wait=500); p.tap(None, "1 хв", wait=800)
    for _ in range(8):
        x, i = pg.evaluate("()=>{const r=__ryb.chas.run;return [r.text,r.pos]}")
        for ch in x[i:]: pg.keyboard.type(ch)
        pg.wait_for_timeout(150)
    t.shot(pg, "ryba-na-chas"); pg.evaluate("()=>__ryb.chas.test.skip(70)"); p.till("()=>__ryb.state==='card'", "заїзд не закінчився"); pg.wait_for_timeout(900)
    t.check("100%" in pg.inner_text(".rc") and "рибок" in pg.inner_text(".rc"), "у підсумку немає точності чи улову"); t.shot(pg, "ryba-na-chas-kinets"); p.tap("#cNext", wait=600); t.check(pg.evaluate("__ryb.state") == "run", "«Ще раз» не починає заїзд"); done(t)
@scenario("Цифрова ферма: місія доходить до фіналу з кнопкою далі")
def _(t):
    pg, p = go(t, "/ferma/?k=6", 2500); misii(p); end = ""
    for _ in range(40):
        end = pg.evaluate(OV)
        if end: break
        for x in ("Зібрати", "Посіяти", "Полити сухі"):
            if p.sees(None, x): p.tap(None, x, wait=120)
        try: p.tap(None, "Наступний день|Завершити", wait=600)
        except Fail:
            if not pg.evaluate(OV): raise
    pg.wait_for_timeout(700)   # вікно фіналу проявляється плавно
    t.shot(pg, "ferma"); t.check(end and p.sees("#ov button"), "фіналу місії немає"); done(t)
@scenario("Кібер-фортеця: місія доходить до фіналу")
def _(t):
    pg, p = go(t, "/fortetsia/?k=6", 2500); misii(p); end = ""
    for _ in range(150):
        end = pg.evaluate(OV)
        if end and "Продовжити" in end: p.tap("#ov button", "Продовжити", wait=700); end = ""; continue
        if end: break
        bad = pg.evaluate("()=>{const m=__fort.cur;return m?!!m.bad:null}")
        for x in ("^\\s*Далі",) if bad is None else ("^\\s*Далі", "Блок" if bad else "Пропустити"):
            if p.sees("button", x):
                try: p.tap("button", x, wait=300, tmo=1500)
                except Fail: pass        # гінець саме дійшов до воріт, кнопки змінились
                break
        else: pg.wait_for_timeout(300)
    pg.wait_for_timeout(700)   # вікно фіналу проявляється плавно
    t.shot(pg, "fort"); t.check(end and p.sees("#ov button"), "фіналу місії немає"); done(t)
@scenario("Космодиспетчер: скласти програму, пуск, вікно результату")
def _(t):
    pg, p = go(t, "/kosmos/?k=3", 2500); misii(p); p.tap("#pal .blk", "вперед на", wait=400); t.check(pg.evaluate("__kos.prog.length") == 1, "блок не став у програму")
    p.tap("#go", "Пуск", wait=500); p.till("()=>{const o=document.querySelector('#ov');return o&&getComputedStyle(o).display!=='none'&&!o.hidden&&/Виправити|Далі|Ще раз|Чудово/.test(o.innerText)}", "після пуску немає результату", 20000); t.shot(pg, "kosmos"); done(t)
@scenario("Інфо-двобій: бій з ботом стартує, відповідь приймається")
def _(t):
    pg, p = go(t, "/infodvobii/#m=bot", 2500); p.tap(None, "До бою|Почати бій|Старт", wait=1500); p.till("()=>window.__dv.S.st==='fight'", "бій не почався", 30000); pg.wait_for_timeout(1500); t.shot(pg, "dvobii")
    n = pg.evaluate("()=>[...document.querySelectorAll('button')].filter(b=>{const r=b.getBoundingClientRect();return r.width>30&&r.height>30&&r.top>innerHeight*.45&&r.right<=innerWidth+1&&r.bottom<=innerHeight+1}).length"); t.check(n >= 2, "кнопок відповіді не видно на екрані"); done(t)
@scenario("Фрірайдер: вільна їзда стартує, кнопки їзди на екрані")
def _(t):
    pg, p = go(t, "/fririder/", 2500); p.tap(None, "Вільна їзда", wait=1200); p.tap(None, "Перший сніг", wait=3500); t.shot(pg, "frider")
    n = pg.evaluate("()=>[...document.querySelectorAll('button')].filter(b=>{const r=b.getBoundingClientRect();return r.width>40&&r.height>40&&r.top>innerHeight*.5&&r.right<=innerWidth+1&&r.bottom<=innerHeight+1}).length"); t.check(n >= 2, "кнопок їзди не видно"); done(t)
@scenario("ГраМайстерня: зіграти у свою гру, герой слухається стрілок, «Вчителю» видно")
def _(t):
    pg, p = go(t, "/hramaisternia/", 2200); t.check(p.sees("#glFab"), f"«📤 Вчителю»: {p.where('#glFab').get('err')}"); p.tap(None, "^\\s*▶", wait=1200)
    if p.sees("#goB"): p.tap("#goB", wait=700)
    for a in "➡⬇⬅⬆": p.tap("button", a, wait=150)
    t.shot(pg, "hramaist"); p.tap("#bStop", wait=500); done(t)

# ---------- 5. уроки 5–11 ----------
OLD = "()=>{const t=IHPROOF.state().row.t,k=IHPROOF.page(location.pathname)+'#'+t;localStorage.setItem('ih-proof',JSON.stringify({[k]:[{at:'1',g:4,sc:'2 з 10',e:1,T:'5 хв',f:1,n:'Оля К.',ts:Date.now()-2e8,s:'x'}]}));}"
def solve(p, box, ex):
    c = box + ">.card:not(.lf-off)"; pg = p.pg; q = (pg.evaluate("s=>{const q=document.querySelector(s+' .q');return q&&q.textContent}", c) or "").strip()
    for v in ex.get("v") or []:
        if (v.get("q") or "").strip() == q: ex = {**ex, **v}
    ty = ex["type"]
    def one(js, *a): pg.evaluate("([s,...a])=>{document.querySelectorAll('[data-t1]').forEach(x=>x.removeAttribute('data-t1'));const e=(" + js + ")(document.querySelector(s),...a);e&&e.setAttribute('data-t1','1')}", [c, *a]); p.tap("[data-t1]", wait=70, small=10)
    if ty == "choice": p.tap(f'{c} .opt[data-i="{ex["a"]}"]', wait=100)
    elif ty in ("input", "number"):
        a = ex["a"] if ty == "number" else (ex.get("a") or [None])[0]; p.type(c + " input", str("S0nc3-Zirka7!" if a is None else a))
    elif ty == "chips":
        for r, row in enumerate(ex["rows"]): one("(d,r,k)=>d.querySelectorAll('.row')[r].querySelectorAll('.chip')[k]", r, row[1])
    elif ty == "match":
        if pg.evaluate("s=>!!document.querySelector(s+' .ots-p')", c):   # урок із поясненнями (site/otsinka.js): торкнись речі, тоді опису
            for k, pr in enumerate(ex["pairs"]): one("(d,k)=>d.querySelectorAll('.ots-p')[k]", k); one("(d,t)=>[...d.querySelectorAll('.ots-bank .opt')].find(b=>b.textContent===t)", pr[1])
        else:
          for k in range(len(ex["pairs"])):
            for col in (":first-child", ":nth-child(2)"): p.tap(f'{c} .col{col} .mi[data-i="{k}"]', wait=70)
    elif ty == "order":
        for it in ex["items"]: one("(d,t)=>[...d.querySelectorAll('.chips .chip')].find(b=>b.textContent===t)", it)
    elif ty == "errors":
        for r, row in enumerate(ex["rows"]):
            if row[-1]: one("(d,r)=>d.querySelectorAll('tbody tr')[r]", r)
    else: raise Fail("новий вид вправи «" + ty + "»: допиши його в solve()")
    p.tap(c + " .actions .btn", "Перевірити", wait=300)
    if not pg.evaluate("s=>!!document.querySelector(s+'.done')", c): raise Fail(f"{box} ({ty}): правильна відповідь не зарахована")
def mk_lesson(code):
    @scenario(f"Урок {code} до кінця: усі вправи, «Результат», оцінка, вікно «вчителю»")
    def _(t):
        pg, p = go(t, f"/{code}/", 800); pg.wait_for_function("window.__LS&&__LS.L", timeout=15000); L = pg.evaluate("()=>({w:__LS.L.warm||[],e:__LS.L.ex})")
        p.tap(None, "Почати урок", wait=600)
        for box, T, tab in (("#warmList", L["w"], "warm"), ("#exList", L["e"], "ex")):
            if tab == "ex": p.tap('nav.tabs [data-t="ex"]')
            for ex in T: solve(p, box, ex); p.tap(f"#p-{tab} .lf-next", wait=300)
        p.tap('nav.tabs [data-t="mission"]', wait=700); t.check(pg.evaluate("()=>[...document.querySelectorAll('#p-mission button,#p-mission input,#p-mission select')].some(e=>e.offsetParent)"), "майстерня порожня")
        p.tap('nav.tabs [data-t="res"]', wait=700); p.tap("#finish", wait=1800); pg.evaluate("document.querySelectorAll('dialog[open]').forEach(d=>d.close())")
        t.check(re.search(r"\d", pg.evaluate("()=>(document.querySelector('#rGrade')||{}).textContent||''")), "немає оцінки"); t.shot(pg, f"urok-{code}")
        p.type("#jName", "Оля К."); p.type("#jCls", "6-А"); p.tap("#jSend,a[href*='entry.1997531456']", wait=800)
        p.till("()=>!!document.querySelector('#liveAsk input[name=c]')", "вікно «Надіслати вчителю» не відкрилось"); done(t)
for c in (501, 510, 611, 715, 801, 905): mk_lesson(c)

CUT = r"""()=>{const o=[];const vis=e=>e.offsetParent;
document.querySelectorAll('nav.tabs [role=tab],nav.tabs button').forEach(b=>{const r=b.getBoundingClientRect();if(r.width&&r.right>innerWidth-2)o.push('вкладка за краєм: '+b.textContent.trim())});
document.querySelectorAll('.match').forEach(m=>{const c=m.querySelectorAll('.col');if(c.length<2||!vis(m))return;const a=Math.max(...[...c[0].children].map(x=>x.getBoundingClientRect().right)),b=Math.min(...[...c[1].children].map(x=>x.getBoundingClientRect().left));if(a>b+1)o.push('пари налазять одна на одну')});
if(document.documentElement.scrollWidth>innerWidth+2)o.push('сторінка ширша за екран');return [...new Set(o)]}"""
LES = [f"/a/{os.path.basename(os.path.dirname(f))}/" for f in sorted(glob.glob(ROOT + "/a/*/index.html")) if "exList" in open(f, encoding="utf-8").read()]
def mk_cut(i, n):
    @scenario(f"Уроки 5–11, частина {i + 1} з {n}: вкладки й пари вміщаються на телефоні")
    def _(t):
        pg, _ = go(t, "/dani/", 50); pg.evaluate("localStorage.setItem('lf-all','1')"); bad = []
        for u in LES[i::n]:
            pg.goto(BASE + u, wait_until="domcontentloaded"); pg.wait_for_timeout(420); r = []
            for tab in ("warm", "ex", "mission"):
                if pg.evaluate("t=>{const b=document.querySelector('nav.tabs [data-t='+t+']');b&&b.click();return !!b}", tab): pg.wait_for_timeout(100); x = pg.evaluate(CUT); x and pg.wait_for_timeout(600); r += [y for y in x if y in pg.evaluate(CUT)] if x else []
            if r: bad.append(u + " " + "; ".join(sorted(set(r))[:3]))
        t.check(not bad, f"{len(bad)} з {len(LES[i::n])} уроків: " + " | ".join(bad[:4]))
for i in range(4): mk_cut(i, 4)

# ---------- 6. вправи 2–4 класів: кожну річ видно й можна торкнутися ----------
STAGE = r"""()=>{const H=innerHeight,W=innerWidth,o=[];const S=document.querySelector('#stage')||document.body;
for(const e of S.querySelectorAll('button,input,[role=button],[data-i],.bal,.card')){let r=e.getBoundingClientRect();const s=getComputedStyle(e);if(r.width<8||r.height<8||s.visibility==='hidden'||s.pointerEvents==='none'||e.disabled)continue;let op=1;for(let p=e;p&&p!==document.body;p=p.parentElement){op*=+getComputedStyle(p).opacity;if(getComputedStyle(p).pointerEvents==='none')op=0}if(op<.1)continue;
 const hit=()=>{r=e.getBoundingClientRect();for(const [a,b] of [[.5,.5],[.3,.3],[.7,.7],[.3,.7],[.7,.3]]){const x=r.left+r.width*a,y=r.top+r.height*b,t=document.elementFromPoint(x,y);if(t&&(e===t||e.contains(t)||t.contains(e)))return null;var by=t}return by||'поза екраном'};
 let h=hit();if(h){e.scrollIntoView({block:'center',behavior:'instant'});h=hit()}
 if(h)o.push((e.textContent.trim().slice(0,18)||e.className)+' ← '+(h.id?'#'+h.id:h.className||h.tagName||h)+' '+[r.left,r.top,r.width,r.height].map(Math.round));}
scrollTo(0,0);return o}"""
TT = [f[len(ROOT):] for f in sorted(glob.glob(ROOT + "/a/*/t[0-9][0-9].html"))]
def mk_stage(i, n):
    @scenario(f"Уроки 2–4, частина {i + 1} з {n}: предмети вправ не злиплись і не сховались")
    def _(t):
        pg, _ = go(t, "/dani/", 50); pg.emulate_media(reduced_motion="reduce"); bad = []; m = 0
        def patch(r):
            x = r.fetch(); r.fulfill(response=x, body=x.text().replace("\nintro();\n})();", "\nwindow.__open=openStage;intro();\n})();"))
        pg.route(re.compile(r"/a/[^/]+/t\d\d\.html"), patch)
        for u in TT[i::n]:
            pg.goto(BASE + u, wait_until="domcontentloaded"); pg.wait_for_timeout(300)
            for j in range(pg.evaluate("window.G&&G.stages&&window.__open?G.stages.length:0")):
                ty = pg.evaluate("j=>{__open(j);return G.stages[j].type}", j); pg.wait_for_timeout(240); m += 1; r = pg.evaluate(STAGE)
                if r: pg.wait_for_timeout(500); r2 = [y.split(" ← ")[0] for y in pg.evaluate(STAGE)]; r = [x for x in r if x.split(" ← ")[0] in r2]
                if r: bad.append(f"{u} вправа {j + 1} ({ty}): {r[0]}")
        t.check(m >= 3 * len(TT[i::n]), f"відкрилось лише {m} вправ на {len(TT[i::n])} сторінках"); t.check(not bad, f"{len(bad)} з {m} вправ: " + " | ".join(bad[:4]))
for i in range(6): mk_stage(i, 6)

# ---------- 7. старий результат, меню, планшет ----------
def mk_old(u):
    @scenario(f"Учень повернувся зі старим результатом: {u}")
    def _(t):
        pg, p = go(t, u, 600); pg.wait_for_function("window.IHPROOF&&IHPROOF.state&&IHPROOF.state().row", timeout=15000); pg.evaluate(OLD); pg.reload(wait_until="load"); pg.wait_for_timeout(1800)
        stara_kartka(t, pg); done(t)
for u in ("/302/", "/405/", "/7101/", "/8101/", "/1101/", E + "dokument/", E + "multstudiia/", "/ferma/", "/kosmos/", "/fortetsia/"): mk_old(u)

NIZ = r"""()=>{const n=document.querySelector('nav.unb');if(!n||!n.getBoundingClientRect().height)return ['немає нижнього меню'];const N=n.getBoundingClientRect(),o=[];
for(const e of document.querySelectorAll('body *')){if(n.contains(e)||e.contains(n)||e.closest('.unm'))continue;const s=getComputedStyle(e);if(s.position!=='fixed'||s.display==='none'||s.visibility==='hidden'||s.pointerEvents==='none'||+s.opacity<.1)continue;const r=e.getBoundingClientRect();if(r.width&&r.height&&r.height<innerHeight*.6&&r.bottom>N.top+4&&r.top<innerHeight)o.push((e.id||e.className)+' «'+e.textContent.trim().slice(0,24)+'»')}return o}"""
@scenario("Телефон: нижнє меню є, нічого не лежить під ним, «Ще» веде в рюкзак")
def _(t):
    bad = []
    for u in "/ /5-klas/ /vse/ /vse/?t=game /kody/ /start/ /vchyteliu/ /hramaisternia/ /infobytva/ /konstruktor/ /tyzhden/ /klas/ /skrynia/ /misto/ /galereia/".split():
        pg, p = go(t, u, 1300); r = pg.evaluate(NIZ); bad += [u + " " + x for x in r]
        if u == "/": p.tap(".unb button", "Ще"); p.tap(".unm a", "Мій рюкзак", wait=900); t.check("/skrynia/" in pg.url, "«Ще → Мій рюкзак» не відкрив рюкзак")
        pg.close()
    t.check(not bad, " | ".join(bad[:4])); done(t)
def mk_tab(w):
    @scenario(f"Шапка на планшеті {w} px: «Рюкзак» видно без гортання", w=w, h=900)
    def _(t):
        for u in ("/", "/vse/?t=game", "/seredovyshcha/"):
            pg, p = go(t, u, 700); x = p.where(".un nav a", "рюкзак"); t.check(not x.get("err"), f"{u}: {x.get('err')}"); pg.close()
for w in (600, 768, 820, 1024): mk_tab(w)

# ---------- 7a. Помічник учителя й пошук на головній ----------
@scenario("Помічник учителя: запит своїми словами, код і кнопка «Відкрити» веде в урок")
def _(t):
    pg, p = go(t, "/vchyteliu/", 1200)
    p.type("#pom input", "5 клас Scratch алгоритми"); p.tap("#pom button.go", wait=300)
    p.till("()=>{const b=document.querySelector('#pom .cd b');return b&&b.textContent.trim()==='517'}", "не знайшов урок 517")
    p.tap("#pom .c1 a", "Відкрити", wait=1500); t.check("/a/A5F7QdrJfhdMaaFkBNdjRb/" in pg.url, "«Відкрити» не відкрило урок"); pg.close()
    pg, p = go(t, "/vchyteliu/", 1200)
    p.tap("#pom button.go", wait=300); p.till("()=>document.querySelector('#pom .cd b')||document.querySelector('#pom .f')", "«Знайти» без тексту не відповіло на приклад")
    pg.close(); pg, p = go(t, "/vchyteliu/", 1200)
    p.tap("#pom .ch button", "Урок не відкрився?"); p.tap("#pom .f button", "Повідомити", wait=1500); t.check(pg.locator(".ufb").count() == 1, "форма поломки не відкрилась"); done(t)
@scenario("Головна: пошук звичайною фразою, а не лише дослівно")
def _(t):
    pg, p = go(t, "/", 1200)
    for q in ("фішинг і паролі", "5 клас Scratch алгоритми", "таблиці"):
        pg.fill("#q", q); pg.wait_for_timeout(500); t.check(pg.locator("#list article").count() > 0, f"«{q}» нічого не знайшов")
    pg.fill("#q", "абвгдеж"); pg.wait_for_timeout(300); t.check("Нічого не знайдено" in pg.inner_text("#list"), "немає слів «нічого не знайдено»"); done(t)

# ---------- 8. Пульт учителя й учень з телефоном ----------
@scenario("Пульт: почати урок, учень входить за кодом, отримує завдання, учитель бачить учня")
def _(t):
    db, br = FakeDB(), t.ctx.browser; tc = br.new_context(viewport={"width": 1366, "height": 768}, service_workers="block"); sc = br.new_context(viewport={"width": 360, "height": 654}, is_mobile=True, has_touch=True, service_workers="block")
    try:
        for c, uid in ((tc, "teacher"), (sc, "stud1")): c.route(lambda u: not LOCAL(u), lambda r: r.abort()); pidminyty(c, db, uid, [])
        t.ready = 1; tp, T = go(t, "/pult/", touch=False, ctx=tc); T.tap("#new", wait=900); T.till("()=>/^\\d{5}$/.test(document.querySelector('#cd').textContent)", "код уроку не з'явився"); code = tp.evaluate("document.querySelector('#cd').textContent")
        sp, S = go(t, "/klas/", ctx=sc); S.type("#code", code); S.type("#name", "Оля К."); S.tap("#b", wait=1200); t.check(S.sees("#wait"), "учень не ввійшов у клас")
        if not T.sees("#tq"): T.tap("#add summary")
        T.type("#tq", "Документ"); tp.wait_for_timeout(900); T.tap("#add button", "додати|➕|\\+", wait=900)
        t.check((db.get(f"s/{code}/meta") or {}).get("tasks"), "завдання не додалось до уроку")
        S.till("()=>{const g=document.querySelector('#go');return g&&!g.hidden&&g.href&&g.getBoundingClientRect().height>20}", "учень не отримав завдання", 20000)
        t.check((db.get(f"s/{code}/st/stud1") or {}).get("n"), "учителю не дійшло ім'я учня"); t.shot(sp, "pult-uchen"); t.shot(tp, "pult"); done(t)
    finally: tc.close(); sc.close()

# ---------- 9. оцінка: з кодом із 5 цифр і без нього (аудит, робота 1) ----------
def klas(t):
    """учитель на ПК і двоє учнів із телефонами, база спільна й підставна"""
    br, db = t.ctx.browser, FakeDB(); tc = br.new_context(viewport={"width": 1366, "height": 768}, service_workers="block", locale="uk-UA")
    S = [br.new_context(viewport={"width": 360, "height": 654}, is_mobile=True, has_touch=True, service_workers="block", accept_downloads=True, locale="uk-UA") for _ in (1, 2)]
    for c, uid in zip([tc] + S, ("teacher", "stud1", "stud2")):
        c.route(lambda u: not LOCAL(u), lambda r: r.abort()); pidminyty(c, db, uid, []); c.add_init_script("try{localStorage.setItem('ih-tour-kit','1')}catch(e){}")
    t.ready = 1; return db, tc, S
CD = "()=>/^\\d{5}$/.test(document.querySelector('#cd').textContent)&&document.querySelector('#cd').textContent"
def zavershyty(pg, p):
    """учень робить одну вправу як уміє й завершує урок"""
    pg.wait_for_function("window.LIVE&&window.IHPROOF&&window.KARTKA", timeout=15000)
    p.tap('nav.tabs [data-t="ex"]', wait=600)
    pg.evaluate("()=>{for(const e of (window.L||{}).ex||[])if(e.type==='choice'&&e.o&&typeof e.a==='number'){const t=document.createElement('i');t.innerHTML=e.o[e.a];const o=[...document.querySelectorAll('#exList .opt')].find(x=>x.textContent.trim()===t.textContent.trim());if(o){o.click();const c=o.closest('.card');[...c.querySelectorAll('button')].find(x=>/Перевірити/.test(x.textContent)).click()}}}"); pg.wait_for_timeout(500)
    p.tap('nav.tabs [data-t="res"]', wait=700); p.tap("#finish", wait=1800); pg.evaluate("document.querySelectorAll('dialog[open]').forEach(d=>d.close())")
    g = pg.inner_text("#rGrade")
    if not g.isdigit(): raise Fail(f"після «Завершити» немає оцінки: {g}")
    return int(g)

@scenario("Учитель: тема → «Почати урок з оцінками» → код → оцінка учня в Пульті й у журналі під назвою класу")
def _(t):
    db, tc, (s1, s2) = klas(t)
    try:
        tp, T = go(t, "/5-klas/rozdil-1/tema-1/", touch=False, ctx=tc); t.shot(tp, "tema-pk"); T.tap("a", "Почати урок з оцінками", wait=2500)
        t.check("/pult/" in tp.url and tp.input_value("#lbl") == "", f"у полі «Клас» стоїть «{tp.input_value('#lbl')}», а має бути порожньо")
        T.type("#lbl", "5-Б"); T.tap("#new", wait=900); code = T.till(CD, "код уроку не з'явився"); n = len(db.get(f"s/{code}/meta/tasks") or [])
        t.check(db.get(f"s/{code}/meta/lbl") == "5-Б", "клас, який вписав учитель, не зберігся"); t.check(n >= 2, "завдання уроку не додались")
        # учень: головна → код → ім'я → урок → оцінка
        sp, S = go(t, "/", ctx=s1); S.type("#codeIn", code); sp.keyboard.press("Enter"); sp.wait_for_timeout(2500); S.type("#name", "Оля К."); S.tap("#b", wait=1500)
        S.till("()=>{const g=document.querySelector('#go');return g&&!g.hidden&&g.href&&g.getBoundingClientRect().height>20}", "учень не отримав завдання", 20000)
        sp.goto(BASE + "/501/", wait_until="load"); sp.wait_for_url("**/a/**"); sp.wait_for_timeout(1500); g = zavershyty(sp, S)
        t.check(S.sees("#lvMe"), "учень не бачить, що оцінка йде вчителю сама"); S.tap("#jSend", wait=2500); t.shot(sp, "uchen-z-kodom")
        t.check("Надіслано вчителю" in sp.inner_text("#jMsg"), "під кнопкою немає слів, що надіслано: " + sp.inner_text("#jMsg")[:80])
        # другий учень пройшов урок за кодом теми і впізнав код лише наприкінці
        qp, Q = go(t, "/501/", 2000, ctx=s2); g2 = zavershyty(qp, Q); Q.type("#jName", "Бондар Іван"); Q.type("#jCls", "5-Б"); Q.tap("#jSend", wait=900)
        Q.type("#liveAsk [name=c]", "501"); Q.tap("#liveAsk button", "^ ?Надіслати", wait=500); e = qp.inner_text("#liveAsk .e"); t.check("код теми" in e, "на код теми немає пояснення: " + e); t.shot(qp, "kod-temy")
        qp.fill("#liveAsk [name=c]", ""); Q.type("#liveAsk [name=c]", code); Q.tap("#liveAsk button", "^ ?Надіслати", wait=3500)
        # учитель
        tp.reload(wait_until="load"); tp.wait_for_timeout(2500); tx = tp.inner_text("body"); t.check("Оля К." in tx and "Іван Б." in tx, "у Пульті немає учнів"); t.shot(tp, "pult-otsinky")
        tp.wait_for_function("g=>{const J=JSON.parse(localStorage.getItem('pult-jrnl')||'null');const s=J?Object.values(J.L).flatMap(l=>Object.values(l.st)):[];return s.some(x=>x.n==='Оля К.'&&x.g===g[0])&&s.some(x=>x.n==='Іван Б.'&&x.g===g[1])}", arg=[g, g2], timeout=9000)
        jp, J = go(t, "/zhurnal/", touch=False, ctx=tc); r = jp.evaluate("[document.querySelector('#fCls').value,document.querySelectorAll('#sOut tbody tr').length]"); t.check(r == ["5-Б", 2], f"журнал показав {r}, а має 5-Б і двох учнів"); t.shot(jp, "zhurnal"); done(t)
    finally: [c.close() for c in (tc, s1, s2)]

@scenario("Урок «Герой за одне заняття»: код 5151 у Пульті → учень → оцінка в Пульті й у журналі, помилка знижує раз")
def _(t):
    db, tc, (s1, s2) = klas(t)
    try:
        tp, T = go(t, "/pult/", touch=False, ctx=tc); T.type("#lbl", "5-Б"); T.tap("#new", wait=900); code = T.till(CD, "код уроку не з'явився")
        if not T.sees("#tq"): T.tap("#add summary")
        T.type("#tq", "5151"); tp.wait_for_timeout(900); T.tap("#res button", "Герой за одне", wait=900)
        sp, S = go(t, "/klas/", ctx=s1); S.type("#code", code); S.type("#name", "Оля К."); S.tap("#b", wait=1500)
        S.till("()=>{const g=document.querySelector('#go');return g&&!g.hidden&&/heroi/.test(g.href)&&g.getBoundingClientRect().height>20}", "учень не отримав урок про героя", 20000)
        S.tap("#go", wait=3500); t.check("/heroi/" in sp.url, "урок про героя не відкрився: " + sp.url); sp.wait_for_function("window.__H&&window.LIVE", timeout=20000)
        # малювання й зйомку проходить heroi_test.py; тут готовий герой, останній крок і надсилання
        sp.evaluate("()=>{const S=__H.S;S.g.ok=1;S.g.pr='b';S.g.err=9;S.h={id:0,name:'Кіт',th:'/heroi/kontury/zvir.svg',p:{head:1,armL:1,armR:1,legs:1},src:'bag'};S.sc={name:'Кіт',trait:'сміливий',say:'Хто взяв рибку?',ok:1};[0,1,2,3,4].forEach(i=>S.f.done[i]=1);S.f.len=5;S.tm=6e4;__H.open(5)}"); sp.wait_for_timeout(900)
        S.type("#q1", "просвіт"); S.type("#q2", "намалювати кота"); S.type("#q3", "додам музику"); S.tap("#fin", wait=3000); g = sp.evaluate("__H.S.res.g"); s = sp.evaluate("__H.S.res.sum")
        t.check(s == 11.5, f"дев'ять помилок на пробі мають забрати пів бала один раз, а сума {s}"); t.shot(sp, "heroi-trofei"); S.tap("button", "Закрити", wait=600); t.shot(sp, "heroi-ocinka"); S.tap("#send", wait=2500)
        tp.reload(wait_until="load"); tp.wait_for_timeout(2500); t.check("Оля К." in tp.inner_text("body"), "у Пульті немає учня")
        tp.wait_for_function("g=>{const J=JSON.parse(localStorage.getItem('pult-jrnl')||'null');return!!J&&Object.values(J.L).flatMap(l=>Object.values(l.st)).some(x=>x.n==='Оля К.'&&x.g===g)}", arg=g, timeout=9000); t.shot(tp, "heroi-pult"); done(t)
    finally: [c.close() for c in (tc, s1, s2)]

def mk_novyi(tel):
    @scenario(f"Новий учитель {'з телефона' if tel else 'на ПК'}: головна → клас → тема → план → «Почати урок» → код → оцінка учня")
    def _(t):
        """кожен крок — видима кнопка; код з'являється одразу, клас потрапляє в журнал, другий урок не затирає першого"""
        db, tc, (s1, s2) = klas(t); cx = tc
        if tel: cx = s2
        try:
            tp, T = go(t, "/", touch=tel, ctx=cx); T.tap(".tdoor a", "Обрати готовий урок", wait=1500); t.check("/provesty/" in tp.url, "головна кнопка веде не туди: " + tp.url); t.shot(tp, "novyi-klas")
            T.tap(".kl a", "^5", wait=600); T.tap(".tl a", "Комп.ютери та пристрої", wait=600); t.shot(tp, "novyi-plan"); T.tap("#pl label", "З практикою", wait=400); t.check("ЗалізоЛаб" in tp.inner_text(".tm"), "план із практикою не змінився")
            T.tap("#pl label", "Базовий", wait=400); T.type("#c", "5-Б"); T.tap("#f button", "Почати урок", wait=2500); code = T.till(CD, "після «Почати урок» код не з'явився"); t.shot(tp, "novyi-kod")
            m = db.get(f"s/{code}/meta") or {}; t.check(m.get("lbl") == "5-Б" and len(m.get("tasks") or []) >= 2, f"урок створено не так: {m}"); t.check(not tp.locator(".driver-popover").count(), "екскурсія закрила код")
            T.tap("#pln summary", "План уроку", wait=300); t.check(tp.locator("#pln li").count() == 5 and T.sees("#pln a[href*='canva']"), "у Пульті немає плану зі слайдами"); t.shot(tp, "novyi-plan-pult")
            sp, S = go(t, "/", ctx=s1); S.type("#codeIn", code); sp.keyboard.press("Enter"); sp.wait_for_timeout(2500); S.type("#name", "Оля К."); S.tap("#b", wait=1500); t.check(S.sees("#wait"), "учень не ввійшов")
            sp.goto(BASE + "/501/", wait_until="load"); sp.wait_for_url("**/a/**"); sp.wait_for_timeout(1500); g = zavershyty(sp, S); S.tap("#jSend", wait=2500)
            tp.wait_for_function("g=>{const J=JSON.parse(localStorage.getItem('pult-jrnl')||'null');return J&&Object.values(J.L).some(l=>l.lbl==='5-Б'&&Object.values(l.st).some(x=>x.n==='Оля К.'&&x.g===g))}", arg=g, timeout=9000)
            # інший урок, поки цей триває: сайт питає, а не починає мовчки
            pg, P = go(t, "/provesty/#r=502", touch=tel, ctx=cx); P.tap("#f button", "Почати урок", wait=2500); t.check(P.sees("#rsBack") and P.sees("#new"), "немає вибору між старим і новим уроком"); t.check(len(db.get("s") or {}) == 1, "новий урок почався мовчки"); t.check(pg.input_value("#lbl") == "5 клас", "без назви класу має бути «5 клас»"); done(t)
        finally: [c.close() for c in (tc, s1, s2)]
for z in (True, False): mk_novyi(z)

@scenario("2 клас: готовий урок одразу на великому екрані, без коду")
def _(t):
    pg, p = go(t, "/provesty/", 900); p.tap(".kl a", "^2", wait=600); p.tap(".tl a", "Як я можу досліджувати світ", wait=600); p.tap("#f button", "великому екрані", wait=2000); t.check("/urok/" in pg.url and p.sees(".timer"), "екран уроку з таймером не відкрився"); t.shot(pg, "ekran-2"); done(t)

@scenario("Учень без коду: картка результату, картинка й перевірка коду вчителем")
def _(t):
    db, tc, (s1, s2) = klas(t)
    try:
        sp, S = go(t, "/5-klas/rozdil-1/tema-1/", ctx=s1); t.shot(sp, "tema-tel"); S.tap("a", "Відкрити урок для учнів", wait=2500); g = zavershyty(sp, S)
        t.check("5 цифр" in sp.inner_text("#jMsg") or "Надіслати" in sp.inner_text("#jMsg"), "під кнопкою старі слова"); S.type("#jName", "Коваль Оля"); S.type("#jCls", "5-А"); S.tap("#jSend", wait=900); t.shot(sp, "bez-kodu")
        S.tap("#liveAsk .kt", wait=1200); t.check(S.sees('#kart [data-a="png"]') and S.sees('#kart [data-a="x"]'), "кнопки картки не видно"); tx = sp.inner_text("#kart"); t.shot(sp, "kartka")
        t.check("Коваль Оля" in tx and "5-А" in tx and sp.inner_text("#kart .kg strong") == str(g), "на картці не те ім'я, клас чи оцінка"); t.check(not db.d, "картка щось надіслала в базу")
        with sp.expect_download(timeout=9000) as d: S.tap('#kart [data-a="png"]', wait=600)
        png = open(d.value.path(), "rb").read(); wh = (int.from_bytes(png[16:20], "big"), int.from_bytes(png[20:24], "big")); t.check(png[:4] == b"\x89PNG" and wh[0] == 1080 and wh[1] > 900, f"картинка {wh}"); SH = os.environ.get("SHOTS"); SH and open(SH + "/kartka-png.png", "wb").write(png)
        u = sp.evaluate("KARTKA.parse(window.__urow?__urow('Коваль Оля','5-А'):G5line('Коваль Оля','5-А')).url"); S.tap('#kart [data-a="x"]'); t.check("сама не надсилалася" in sp.inner_text("#jMsg"), "після картки під кнопкою не сказано, що оцінку не надіслано")
        vp, V = go(t, u.replace("https://urokinfo.com.ua", ""), 900, touch=False, ctx=tc); t.check(f"Оцінка {g} з 12" in vp.inner_text("#out"), "сторінка перевірки не визнала код з картки: " + vp.inner_text("#out")[:90]); t.shot(vp, "perevirka"); done(t)
    finally: [c.close() for c in (tc, s1, s2)]

@scenario("Домашнє з теми: «Задати додому» відкриває Пульт з цими завданнями")
def _(t):
    db, tc, (s1, s2) = klas(t)
    try:
        tp, T = go(t, "/7-klas/rozdil-1/tema-1/", touch=False, ctx=tc); T.tap("a", "Задати додому", wait=2800); t.check(T.sees("#newhw"), "блок домашнього не відкрито"); T.type("#lbl", "7-А"); T.tap("#newhw", wait=1200)
        code = T.till(CD, "код домашнього не з'явився"); m = db.get(f"s/{code}/meta") or {}; t.check(m.get("hw") == 1 and m.get("lbl") == "7-А" and m.get("tasks"), f"домашнє створено не так: {m}"); done(t)
    finally: [c.close() for c in (tc, s1, s2)]

if __name__ == "__main__": sys.exit(R.main())
