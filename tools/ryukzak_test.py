#!/usr/bin/env python3
"""Перевірки «Мого рюкзака», Барвинки й МультСтудії так, як робить учень: намалював, залив, зберіг, відкрив, зняв.
Запуск: python3 tools/ryukzak_test.py [base_url] [слово з назви]   (за замовчуванням http://localhost:8765, усі сценарії)
Код виходу 1, якщо якийсь сценарій не пройшов.

Як додати сценарій (наприклад, для Барвинки чи МультСтудії):
    @scenario("Барвинка: малюнок лишається після перезавантаження")
    def _(t):                            # @scenario("…", w=390, h=844, touch=True) — телефон
        pg = t.page("/barvynka/")          # нова вкладка з чистим браузером (рюкзак порожній)
        ...                                 # дії учня через Playwright
        t.check(умова, "що мало бути")      # провал — повідомлення в звіті
Кожен сценарій отримує власний чистий браузер (context), тож сценарії не заважають один одному."""
import math, os, sys, tempfile, traceback
from playwright.sync_api import sync_playwright

BASE = (sys.argv[1] if len(sys.argv) > 1 else "http://localhost:8765").rstrip("/")
ONLY = sys.argv[2].lower() if len(sys.argv) > 2 else ""
SHOTS = os.environ.get("SHOTS")          # тека для знімків екрана (необов'язково)
CHROME = os.environ.get("CHROME_PATH") or None
SCEN = []

def scenario(name, **kw):
    def deco(fn):
        SCEN.append((name, fn, kw)); return fn
    return deco

class Fail(Exception):
    pass

class T:
    def __init__(self, browser, w=1280, h=860, touch=False):
        self.ctx = browser.new_context(viewport={"width": w, "height": h}, accept_downloads=True, has_touch=touch, is_mobile=touch)
        self.errs = []
    def page(self, url):
        pg = self.ctx.new_page()
        pg.on("pageerror", lambda e: self.errs.append(str(e)[:160]))
        pg.on("dialog", lambda d: d.accept())
        pg.goto(BASE + url, wait_until="load", timeout=30000)
        pg.wait_for_timeout(1200)
        pg.evaluate("document.querySelectorAll('dialog[open]').forEach(d=>d.close())")
        return pg
    def check(self, ok, msg):
        if not ok:
            raise Fail(msg)
    def shot(self, pg, name):
        if SHOTS:
            pg.screenshot(path=os.path.join(SHOTS, name + ".jpg"), type="jpeg", quality=62)
    def close(self):
        self.ctx.close()

# --- допоміжне ---
def leave_tab(pg):
    """учень перемкнувся на іншу вкладку: середовище саме кладе файл у рюкзак"""
    pg.evaluate("Object.defineProperty(document,'hidden',{configurable:true,get:()=>true});document.dispatchEvent(new Event('visibilitychange'));"
                "setTimeout(()=>{Object.defineProperty(document,'hidden',{configurable:true,get:()=>false})},50)")
    pg.wait_for_timeout(2500)

def autos(pg):
    return pg.evaluate("()=>window.SKR?SKR.list().then(a=>a.filter(r=>r.auto).map(r=>({id:r.id,name:r.name}))):[]")

def write_doc(pg, text):
    pg.click("#doc"); pg.keyboard.type(text); leave_tab(pg)

def two_docs(t):
    pg = t.page("/seredovyshcha/dokument/")
    write_doc(pg, "Перша робота Олі.")
    pg.click("#bNew"); pg.wait_for_timeout(400)
    write_doc(pg, "Друга робота, зовсім інша.")
    return pg, autos(pg)

@scenario("Два документи з назвою «Документ1» обидва лежать у рюкзаку")
def _(t):
    pg, a = two_docs(t)
    t.check(len(a) == 2, f"у рюкзаку {len(a)} автозбережених файлів замість 2: {a}")
    t.check(all(x["name"] == "Документ1" for x in a), f"назви не ті: {a}")

def one_doc(t, text="Перша робота Олі."):
    pg = t.page("/seredovyshcha/dokument/")
    write_doc(pg, text)
    return pg, autos(pg)

@scenario("Автозбережений файл відкривається з рюкзака зі своїм текстом")
def _(t):
    pg, a = one_doc(t)
    t.check(len(a) >= 1, "документ не потрапив у рюкзак")
    pg.click("#bNew"); pg.wait_for_timeout(400)
    q = t.page("/seredovyshcha/dokument/#skr=" + a[0]["id"])
    q.wait_for_timeout(2500)
    txt = q.evaluate("document.querySelector('#doc').textContent.trim()")
    t.check("Перша робота" in txt, f"файл {a[0]['id']} відкрився без свого тексту: «{txt[:40]}»")

def seed_pupil_and_teacher(pg):
    pg.add_script_tag(url="/site/xp.js")
    pg.evaluate("""()=>{XP.gain('test:ryukzak',120,'dokument');
      localStorage.setItem('kb-mine',JSON.stringify([{t:'Урок учителя'}]));localStorage.setItem('zj-cert','вчитель');
      localStorage.setItem('pult-teams','[1]');localStorage.setItem('infohab-theme','dark');localStorage.setItem('env-who',JSON.stringify({n:'Оля'}))}""")

@scenario("«Новий учень»: зберегти, очистити й відновити з файлу повертає роботи й XP, дані вчителя лишаються")
def _(t):
    pg, a = one_doc(t)
    t.check(len(a) >= 1, "документ не потрапив у рюкзак")
    seed_pupil_and_teacher(pg)
    r = t.page("/skrynia/")
    r.click("#np"); r.wait_for_timeout(400)
    with r.expect_download(timeout=20000) as dl:
        r.click("#skrNP")
    path = os.path.join(tempfile.mkdtemp(), "ryukzak.zip"); dl.value.save_as(path)
    r.wait_for_timeout(4000)
    q = t.page("/skrynia/")
    st = q.evaluate("""()=>SKR.list().then(a=>({n:a.length,xp:localStorage.getItem('ih-xp'),who:localStorage.getItem('env-who'),
       kb:localStorage.getItem('kb-mine'),zj:localStorage.getItem('zj-cert'),pult:localStorage.getItem('pult-teams'),theme:localStorage.getItem('infohab-theme')}))""")
    t.check(st["n"] == 0, f"після очищення в рюкзаку лишилось {st['n']} робіт")
    t.check(not st["xp"] and not st["who"], "після очищення лишились XP чи ім'я учня")
    t.check(st["kb"] and st["zj"] and st["pult"], f"зникли дані вчителя: {st}")
    t.check(st["theme"] == "dark", "зникло налаштування теми")
    q.set_input_files("#fz", path); q.wait_for_timeout(4000)
    back = q.evaluate("()=>SKR.list().then(a=>({n:a.length,xp:!!localStorage.getItem('ih-xp')}))")
    t.check(back["n"] >= 1, "з файлу не повернулася робота")
    t.check(back["xp"], "з файлу не повернувся XP")

@scenario("Якщо збереження файлу скасовано, «Новий учень» нічого не очищає")
def _(t):
    pg, a = one_doc(t)
    t.check(len(a) >= 1, "документ не потрапив у рюкзак")
    r = t.page("/skrynia/")
    r.evaluate("()=>{SKR.exportZip=()=>Promise.reject(Object.assign(new Error('cancel'),{name:'AbortError'}))}")
    r.click("#np"); r.wait_for_timeout(400); r.click("#skrNP"); r.wait_for_timeout(2500)
    n = r.evaluate("()=>SKR.list().then(a=>a.length)")
    t.check(n >= 1, f"після скасованого збереження в рюкзаку {n} робіт")
    msg = r.evaluate("(document.getElementById('skrNPm')||{}).textContent||''")
    t.check("нічого не очищено" in msg, f"немає повідомлення, що нічого не очищено: «{msg}»")

# --- Барвинка: заливка й контур ---
def barv_blank(t):
    pg = t.page("/barvynka/")
    pg.wait_for_function("()=>window.Barvynka", timeout=15000); pg.wait_for_timeout(1500)
    pg.evaluate("document.querySelector('#mBlank').click()"); pg.wait_for_timeout(1200)   # на телефоні ця кнопка в ☰
    return pg

def barv_xy(pg, fx, fy):
    """точка аркуша в частках (0…1) → координати на екрані"""
    r = pg.evaluate("()=>{const r=document.querySelector('#cPaint').getBoundingClientRect();return[r.left,r.top,r.width,r.height]}")
    return r[0] + r[2] * fx, r[1] + r[3] * fy

def ring(pg, tool, fx=.5, fy=.5, rad=.16, gap=0.0):
    """учень обводить коло: інструмент tool, радіус у частках ширини аркуша; gap — недомальована частина кола"""
    import math
    pg.click(f'[data-tool="{tool}"]'); pg.wait_for_timeout(250)
    w = pg.evaluate("()=>document.querySelector('#cPaint').getBoundingClientRect().width")
    cx, cy = barv_xy(pg, fx, fy); n = 40; end = 2 * math.pi * (1 - gap)
    pt = lambda i: (cx + math.cos(end * i / n) * rad * w, cy + math.sin(end * i / n) * rad * w)
    pg.mouse.move(*pt(0)); pg.mouse.down()
    for i in range(1, n + 1): pg.mouse.move(*pt(i))
    pg.mouse.up(); pg.wait_for_timeout(250)

def color(pg, hx):
    pg.click(f'#tools .pal [data-col="{hx}"]'); pg.wait_for_timeout(150)

def fill(pg, fx, fy, hx):
    pg.click('[data-tool="fill"]'); pg.wait_for_timeout(200); color(pg, hx)
    pg.mouse.click(*barv_xy(pg, fx, fy)); pg.wait_for_timeout(1500)

def px(pg, layer, fx, fy):
    return pg.evaluate("([l,x,y])=>{const c=document.querySelector(l);return[...c.getContext('2d').getImageData(Math.round(c.width*x),Math.round(c.height*y),1,1).data]}", [layer, fx, fy])

RED, BLUE, YEL, GRN = "#e03131", "#4263eb", "#fcc419", "#40c057"
def near(p, hx, d=40):
    return p[3] > 200 and all(abs(p[i] - int(hx[1 + i * 2:3 + i * 2], 16)) <= d for i in range(3))

@scenario("Барвинка: заливка всередині лінії пензля не тече на аркуш")
def _(t):
    pg = barv_blank(t)
    ring(pg, "brush"); o0 = px(pg, "#cPaint", .5 + 238 / 1440, .5)
    fill(pg, .5, .5, YEL); o1 = px(pg, "#cPaint", .5 + 238 / 1440, .5)
    t.check(near(px(pg, "#cPaint", .5, .5), YEL), f"усередині кола немає заливки: {px(pg, '#cPaint', .5, .5)}")
    t.check(px(pg, "#cPaint", .06, .08)[3] == 0, f"заливка витекла на весь аркуш: у кутку {px(pg, '#cPaint', .06, .08)}")
    t.check(near(px(pg, "#cPaint", .66, .5), RED, 60), f"заливка зафарбувала саму лінію пензля: {px(pg, '#cPaint', .66, .5)}")
    fill(pg, .06, .08, BLUE)
    t.check(near(px(pg, "#cPaint", .06, .08), BLUE) and near(px(pg, "#cPaint", .5, .5), YEL), "фон і коло мають бути різних кольорів")
    o2 = px(pg, "#cPaint", .5 + 238 / 1440, .5); t.check(near(o2, RED), f"зовнішній край лінії пензля зник: {o0} → {o1} → {o2}")
    # без білої облямівки між лінією й заливкою
    row = [px(pg, "#cPaint", .5 + i / 1440, .5) for i in range(196, 226)]
    t.check(all(p[3] == 255 and min(p[:3]) < 200 for p in row), "між лінією й фарбою лишилась світла облямівка")
    t.shot(pg, "barvynka-zalyvka")
    pg.click("#bUndo"); pg.wait_for_timeout(400); pg.click("#bUndo"); pg.wait_for_timeout(700)
    t.check(px(pg, "#cPaint", .5, .5)[3] == 0, "«Скасувати» не прибрало заливку")
    fill(pg, .5, .5, GRN)
    t.check(near(px(pg, "#cPaint", .5, .5), GRN) and px(pg, "#cPaint", .06, .08)[3] == 0, "після «Скасувати» заливка знову тече")

@scenario("Барвинка: нова заливка не стирає попередні")
def _(t):
    pg = barv_blank(t)
    for x in (.28, .72): ring(pg, "line", x, .5, .13)
    fill(pg, .28, .5, RED); fill(pg, .72, .5, YEL); fill(pg, .06, .08, BLUE)
    got = [px(pg, "#cPaint", *q) for q in ((.28, .5), (.72, .5), (.06, .08))]
    t.check(near(got[0], RED) and near(got[1], YEL) and near(got[2], BLUE), f"попередня заливка зникла: {got}")

@scenario("Барвинка: «Не виходити за лінії» лишає весь мазок, а не останній шматок")
def _(t):
    pg = barv_blank(t); ring(pg, "line", .5, .5, .2)
    pg.click('[data-tool="brush"]'); pg.wait_for_timeout(600)
    a, b = barv_xy(pg, .4, .5), barv_xy(pg, .85, .5)
    pg.mouse.move(*a); pg.mouse.down()
    for i in range(1, 21): pg.mouse.move(a[0] + (b[0] - a[0]) * i / 20, a[1])
    pg.mouse.up(); pg.wait_for_timeout(500)
    t.check(near(px(pg, "#cPaint", .41, .5), RED) and near(px(pg, "#cPaint", .6, .5), RED), f"початок мазка зник: {px(pg, '#cPaint', .41, .5)}")
    t.check(px(pg, "#cPaint", .8, .5)[3] == 0, "мазок вийшов за контур")

@scenario("Барвинка: межі пензля працюють для кожного пензля й невеликої щілини")
def _(t):
    pg = barv_blank(t)
    for b in ["marker", "pencil", "water", "chalk", "glitter", "rainbow"]:
        pg.click('[data-tool="brush"]'); pg.wait_for_timeout(150); pg.click(f'[data-brush="{b}"]'); pg.wait_for_timeout(150)
        ring(pg, "brush", gap=.004 if b == "marker" else 0); fill(pg, .5, .5, YEL)
        t.check(near(px(pg, "#cPaint", .5, .5), YEL), f"{b}: усередині немає заливки")
        t.check(px(pg, "#cPaint", .06, .08)[3] == 0, f"{b}: заливка витекла на весь аркуш")
        pg.click("#mBlank"); pg.wait_for_timeout(1200)

@scenario("Барвинка: після перезавантаження заливка далі бачить лінію пензля, герой вирізається")
def _(t):
    pg = barv_blank(t)
    ring(pg, "brush"); fill(pg, .5, .5, YEL); pg.wait_for_timeout(4500)
    q = t.page("/barvynka/"); q.wait_for_timeout(2500)
    t.check(near(px(q, "#cPaint", .5, .5), YEL), "малюнок не відновився")
    fill(q, .5, .5, GRN)
    t.check(near(px(q, "#cPaint", .5, .5), GRN) and px(q, "#cPaint", .06, .08)[3] == 0, "після перезавантаження заливка тече на весь аркуш")
    fill(q, .06, .08, BLUE)
    q.evaluate("document.querySelector('[data-act=hero]').click()"); q.wait_for_timeout(1500)
    n = q.evaluate("""async()=>{const i=[...document.querySelectorAll('#dlg img')].pop();if(!i)return null;await i.decode();const c=document.createElement('canvas');c.width=i.naturalWidth;c.height=i.naturalHeight;const x=c.getContext('2d');x.drawImage(i,0,0);
      return{w:c.width,h:c.height,mid:[...x.getImageData(c.width/2,c.height/2,1,1).data],cor:[...x.getImageData(2,2,1,1).data]}}""")
    t.check(n, "намальований пензлем герой не вирізався («Аркуш порожній»)")
    t.check(near(n["mid"], GRN) and n["cor"][3] < 30 and n["w"] < 800, f"герой вирізався разом з тлом: {n}")

@scenario("Барвинка: стара робота без запису мазків відкривається такою самою, заливка тримається лінії")
def _(t):
    pg = barv_blank(t)
    ring(pg, "brush"); pg.wait_for_timeout(4500)
    old = pg.evaluate("""()=>new Promise((ok,no)=>{const r=indexedDB.open('barvynka',2);r.onerror=no;r.onsuccess=()=>{const s=r.result.transaction('state','readwrite').objectStore('state'),g=s.get('cur');g.onsuccess=()=>{const v=g.result;delete v.ink;s.put(v,'cur').onsuccess=()=>ok(true)}}})""")
    before = pg.evaluate("()=>document.querySelector('#cPaint').toDataURL()")
    q = t.page("/barvynka/"); q.wait_for_timeout(2500)
    t.check(old and q.evaluate("()=>document.querySelector('#cPaint').toDataURL()") == before, "стара робота відкрилась інакше")
    fill(q, .5, .5, YEL)
    t.check(near(px(q, "#cPaint", .5, .5), YEL) and px(q, "#cPaint", .06, .08)[3] == 0, "у старій роботі заливка тече на весь аркуш")

@scenario("Барвинка: контур малює обраним кольором і тримає заливку")
def _(t):
    pg = barv_blank(t)
    ring(pg, "line", .28, .5, .13)
    p = px(pg, "#cLine", .41, .5); t.check(p[3] > 200 and max(p[:3]) < 60, f"спершу контур має бути чорний: {p}")
    color(pg, BLUE); ring(pg, "line", .72, .5, .13)
    p = px(pg, "#cLine", .85, .5); t.check(near(p, BLUE), f"контур не став синім: {p}")
    color(pg, "#ffec99"); ring(pg, "line", .5, .2, .09)
    t.check(near(px(pg, "#cLine", .59, .2), "#ffec99"), "контур не став світло-жовтим")
    pg.click('[data-tool="fill"]'); pg.wait_for_timeout(150)
    t.check(pg.evaluate("()=>document.querySelector('#tools .now').style.background").replace(" ", "") == "rgb(224,49,49)", "колір контуру змінив і колір фарби")
    fill(pg, .72, .5, YEL); fill(pg, .5, .2, GRN)
    t.check(near(px(pg, "#cPaint", .72, .5), YEL) and near(px(pg, "#cPaint", .5, .2), GRN), f"кольоровий контур не заливається всередині: {px(pg, '#cPaint', .72, .5)}, {px(pg, '#cPaint', .5, .2)}")
    t.check(px(pg, "#cPaint", .06, .08)[3] == 0, "заливка витекла крізь кольоровий контур")
    pg.click('[data-tool="line"]'); pg.wait_for_timeout(200); t.shot(pg, "barvynka-kontur")
    pg.wait_for_timeout(4500); q = t.page("/barvynka/"); q.wait_for_timeout(2500)
    t.check(near(px(q, "#cLine", .85, .5), BLUE), "після перезавантаження кольоровий контур зник")

# --- МультСтудія 3D ---
BARV_LAYOUT = """()=>{const W=document.documentElement.clientWidth,bad=[],vis=e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0},
 tb=document.querySelector('#tools').getBoundingClientRect(),cols=g=>new Set([...g.children].filter(vis).map(e=>Math.round(e.getBoundingClientRect().left))).size;
 document.querySelectorAll('header.top .b').forEach(b=>{if(!vis(b))return;const r=b.getBoundingClientRect();if(r.right>W+.5||r.left<-.5)bad.push('кнопка шапки '+b.id+' обрізана: '+Math.round(r.right)+' з '+W)});
 document.querySelectorAll('#tools .paints,#tools .pal,#tools .stk,#tools .grid3').forEach(g=>{if(!vis(g))return;const n=[...g.children].filter(vis).length,c=cols(g),need=g.matches('.pal')?Math.min(n,6):Math.min(n,3),r=g.getBoundingClientRect();
  if(c<need)bad.push(g.className+': лише '+c+' стовпч. з '+n+' зразків');if(n>6&&r.width<tb.width*.8)bad.push(g.className+': займає '+Math.round(r.width)+' з '+Math.round(tb.width));
  [...g.children].forEach(e=>{const q=e.getBoundingClientRect();if(q.width&&q.right>tb.right+1)bad.push(g.className+': зразок виходить за край')})});
 const nm=document.querySelector('header.top .logo b');if(nm&&nm.scrollWidth>nm.clientWidth+1&&nm.clientWidth)bad.push('назва обрізана: '+nm.scrollWidth+' з '+nm.clientWidth);
 const T=document.querySelector('#tools');if(T.scrollWidth>T.clientWidth+1)bad.push('панель прокручується вбік: '+T.scrollWidth+' з '+T.clientWidth);return [...new Set(bad)]}"""

def barv_menus(t, name):
    """усі інструменти з розгорнутою панеллю: зразки в кілька стовпчиків, шапка вся на екрані"""
    pg = barv_blank(t); bad = []
    pg.evaluate("()=>document.querySelectorAll('body>div').forEach(e=>{if(getComputedStyle(e).position==='fixed'&&e.innerText.includes('Надіслати собі посилання'))e.remove()})")   # підказка першого візиту закриває шапку
    for tool in pg.evaluate("[...document.querySelectorAll('#tools [data-tool]')].map(b=>b.dataset.tool)"):
        pg.evaluate("k=>document.querySelector(`#tools [data-tool='${k}']`).click()", tool); pg.wait_for_timeout(250)
        if pg.evaluate("document.querySelector('#tools').classList.contains('mini')"):
            pg.evaluate("document.querySelector('#tools [data-act=more]').click()"); pg.wait_for_timeout(250)
        bad += [f"{tool}: {b}" for b in pg.evaluate(BARV_LAYOUT)]
        if tool in ("fill", "brush", "line", "sticker"):
            pg.evaluate("()=>{const T=document.querySelector('#tools'),g=T.querySelector('.paints,.stk,.cur');T.scrollTop=g?Math.max(0,g.getBoundingClientRect().top-T.getBoundingClientRect().top+T.scrollTop-34):0}")
            pg.wait_for_timeout(150); t.shot(pg, f"barv-{name}-{tool}")
    t.check(not bad, "; ".join(bad[:6]))

# --- Барвинка: справжні дотики пальцями (через протокол браузера, а не мишею) ---
class Fingers:
    def __init__(self, pg):
        self.pg = pg; self.c = pg.context.new_cdp_session(pg)
    def send(self, kind, *pts):
        self.c.send("Input.dispatchTouchEvent", {"type": kind, "touchPoints": [{"x": x, "y": y, "id": i} for i, (x, y) in enumerate(pts)]})
    def tap(self, p, ms=40):
        self.send("touchStart", p); self.pg.wait_for_timeout(ms); self.send("touchEnd")
    def twice(self, p, pause=70):
        self.tap(p); self.pg.wait_for_timeout(pause); self.tap(p); self.pg.wait_for_timeout(900)
    def pinch(self, c, d0, d1, late=0, n=12):
        """два пальці: другий торкається на late мс пізніше; відстань між ними змінюється з d0 до d1"""
        at = lambda d: ((c[0] - d / 2, c[1]), (c[0] + d / 2, c[1]))
        if late: self.send("touchStart", at(d0)[0]); self.pg.wait_for_timeout(late)
        self.send("touchStart", *at(d0)); self.pg.wait_for_timeout(90)
        for i in range(1, n + 1): self.send("touchMove", *at(d0 + (d1 - d0) * i / n)); self.pg.wait_for_timeout(16)
        return at(d1)

ZOOM = "()=>({sheet:parseInt(document.querySelector('#zv').textContent),page:+visualViewport.scale.toFixed(2)})"
INKED = "()=>{const d=document.querySelector('#cPaint').getContext('2d').getImageData(0,0,document.querySelector('#cPaint').width,document.querySelector('#cPaint').height).data;let n=0;for(let i=3;i<d.length;i+=4)if(d[i])n++;return n}"
CLOSE_TIP = "()=>document.querySelectorAll('body>div').forEach(e=>{if(getComputedStyle(e).position==='fixed'&&e.innerText.includes('Надіслати собі посилання'))e.remove()})"

def barv_touch(t, name):
    pg = barv_blank(t); pg.evaluate(CLOSE_TIP); f = Fingers(pg); pick = lambda k: (pg.evaluate("k=>document.querySelector(`#tools [data-tool='${k}']`).click()", k), pg.wait_for_timeout(250))
    z0 = pg.evaluate(ZOOM); t.check(z0["sheet"] == 100, f"спочатку аркуш не цілий: {z0}"); home = barv_xy(pg, 0, 0)
    # швидкі подвійні дотики — звичайні дотики
    pick("brush"); f.twice(barv_xy(pg, .3, .4)); a = pg.evaluate(INKED); f.twice(barv_xy(pg, .7, .4)); b = pg.evaluate(INKED)
    t.check(pg.evaluate(ZOOM) == z0, f"подвійний дотик пензлем змінив масштаб: {pg.evaluate(ZOOM)}"); t.check(a > 0 and b > a, f"швидкі дотики пензлем не малюють: {a}, {b}")
    pick("fill"); pg.evaluate("h=>document.querySelector(`#tools .pal [data-col='${h}']`).click()", YEL); pg.wait_for_timeout(200); f.twice(barv_xy(pg, .5, .8)); pg.wait_for_timeout(700)
    t.check(pg.evaluate(ZOOM) == z0 and near(px(pg, "#cPaint", .5, .8), YEL), f"подвійний дотик заливкою: масштаб {pg.evaluate(ZOOM)}, колір {px(pg, '#cPaint', .5, .8)}")
    # палець дав два дотики впритул, вони розійшлися: це не щипок
    c = barv_xy(pg, .5, .5); f.pinch(c, 14, 70); f.send("touchEnd"); pg.wait_for_timeout(300)
    t.check(pg.evaluate(ZOOM) == z0, f"один палець із подвійним контактом змінив масштаб: {pg.evaluate(ZOOM)}")
    # система забрала дотик без pointerup: далі все працює
    pg.evaluate("([x,y])=>{const w=document.querySelector('#wrap');w.setPointerCapture=()=>{};w.dispatchEvent(new PointerEvent('pointerdown',{pointerId:77,pointerType:'touch',isPrimary:false,clientX:x,clientY:y,bubbles:true}));delete w.setPointerCapture}", [c[0] - 120, c[1]])
    pick("brush"); n = pg.evaluate(INKED); f.send("touchStart", c); pg.wait_for_timeout(60)
    for i in range(1, 9): f.send("touchMove", (c[0] + i * 9, c[1])); pg.wait_for_timeout(16)
    f.send("touchEnd"); pg.wait_for_timeout(300); t.check(pg.evaluate(ZOOM) == z0, f"після загубленого дотику один палець змінює масштаб: {pg.evaluate(ZOOM)}")
    # щипок пензлем: масштаб є, мазків немає
    before = pg.evaluate("()=>document.querySelector('#cPaint').toDataURL().length"); same = pg.evaluate("()=>document.querySelector('#cPaint').toDataURL()")
    e = f.pinch(c, 110, 300, late=130); pg.wait_for_timeout(50); f.send("touchEnd", e[1])
    for i in range(1, 7): f.send("touchMove", (e[1][0] - i * 8, e[1][1] + i * 6)); pg.wait_for_timeout(16)
    f.send("touchEnd"); pg.wait_for_timeout(400); z = pg.evaluate(ZOOM); t.shot(pg, f"dotyk-{name}-zbilsheno")
    t.check(z["sheet"] > 180 and z["page"] == z0["page"], f"два пальці не збільшили аркуш: {z}")
    t.check(pg.evaluate("()=>document.querySelector('#cPaint').toDataURL()") == same, "щипок лишив мазок на малюнку")
    # повернення: кнопкою, що є лише поки збільшено, і зведенням пальців
    t.check(pg.locator("#vFit").is_visible(), "немає кнопки «Увесь малюнок»"); q = pg.locator("#vFit").bounding_box(); f.tap((q["x"] + q["width"] / 2, q["y"] + q["height"] / 2)); pg.wait_for_timeout(500)
    h = barv_xy(pg, 0, 0); t.check(pg.evaluate(ZOOM) == z0 and abs(h[0] - home[0]) < 2 and abs(h[1] - home[1]) < 2, f"кнопка не повернула весь малюнок: {pg.evaluate(ZOOM)}"); t.check(not pg.locator("#vFit").is_visible(), "кнопка лишилася, хоч малюнок цілий")
    f.pinch(c, 110, 300); f.send("touchEnd"); pg.wait_for_timeout(300); f.pinch(c, 330, 105); f.send("touchEnd"); pg.wait_for_timeout(400)
    h = barv_xy(pg, 0, 0); t.check(pg.evaluate(ZOOM) == z0 and abs(h[0] - home[0]) < 2 and abs(h[1] - home[1]) < 2, f"зведені пальці не повернули весь малюнок: {pg.evaluate(ZOOM)}, {h} замість {home}")
    t.check(pg.evaluate("()=>document.querySelector('#cPaint').toDataURL()") == same, "зведення пальців лишило мазок"); t.shot(pg, f"dotyk-{name}-tsilyi")
    # швидкий тап двома пальцями далі скасовує
    f.pinch(c, 110, 112, n=1); f.send("touchEnd"); pg.wait_for_timeout(400); t.check(pg.evaluate("()=>document.querySelector('#cPaint').toDataURL()") != same and pg.evaluate(ZOOM) == z0, "тап двома пальцями більше не скасовує крок")
    t.check(not t.errs, f"помилки: {t.errs[:2]}")

@scenario("Барвинка, дотики на планшеті стоячи: подвійний не збільшує, два пальці збільшують і повертають", w=820, h=1180, touch=True)
def _(t): barv_touch(t, "stoiachy")

@scenario("Барвинка, дотики на планшеті лежачи: подвійний не збільшує, два пальці збільшують і повертають", w=1180, h=820, touch=True)
def _(t): barv_touch(t, "lezhachy")

@scenario("Барвинка, дотики на телефоні: подвійний не збільшує, два пальці збільшують і повертають", w=390, h=844, touch=True)
def _(t): barv_touch(t, "telefon")

def loose(t, vp):
    """браузер, що не зважає на заборону масштабу в сторінці (так робить Safari на iPad)"""
    def h(r):
        if r.request.resource_type != "document": return r.continue_()
        x = r.fetch(); r.fulfill(response=x, body=x.text().replace("width=device-width,initial-scale=1,viewport-fit=cover,user-scalable=no", vp, 1))
    t.ctx.route("**/*", h)

@scenario("Барвинка, дотики: браузер дозволяє масштаб сторінки, а подвійний дотик і щипок її не збільшують", w=820, h=1180, touch=True)
def _(t):
    loose(t, "width=1000"); pg = barv_blank(t); pg.evaluate(CLOSE_TIP); f = Fingers(pg); s0 = pg.evaluate(ZOOM)["page"]; bad = []
    B = lambda s: (lambda b: (b["x"] + b["width"] / 2, b["y"] + b["height"] / 2))(pg.locator(s).first.bounding_box())
    k = pg.evaluate("()=>visualViewport.scale"); sc = lambda p: (p[0] * k, p[1] * k)
    for nm, p in (("аркуш", barv_xy(pg, .5, .5)), ("поле біля аркуша", (lambda q: (q[0] + 4, q[1] - 14))(barv_xy(pg, 0, 0))), ("заголовок панелі", B("#tools h2")), ("назва", B("header .logo b"))):
        if nm == "назва": pg.evaluate("document.querySelector('header .logo').removeAttribute('href')")
        f.twice(sc(p)); z = pg.evaluate(ZOOM)["page"]
        if abs(z - s0) > .03: bad.append(f"подвійний дотик, {nm}: {s0} → {z}"); break
    f.pinch(sc(B("#tools h2")), 60, 260); f.send("touchEnd"); pg.wait_for_timeout(400); z = pg.evaluate(ZOOM)["page"]
    if abs(z - s0) > .03: bad.append(f"щипок по панелі: {s0} → {z}")
    t.check(not bad, "; ".join(bad))

@scenario("Барвинка, дотики: якщо сторінка все ж збільшена, вона повертається сама", w=820, h=1180, touch=True)
def _(t):
    loose(t, "width=device-width,initial-scale=1"); pg = barv_blank(t); c = pg.context.new_cdp_session(pg); c.send("Emulation.setPageScaleFactor", {"pageScaleFactor": 1.8}); pg.wait_for_timeout(200)
    z = pg.evaluate("()=>visualViewport.scale"); t.check(z > 1.5, f"не вдалося збільшити сторінку для перевірки: {z}")
    pg.wait_for_timeout(2600); z = pg.evaluate("()=>visualViewport.scale"); t.check(z < 1.03, f"сторінка лишилася збільшеною: {z}")
    a = barv_xy(pg, .5, .5); f = Fingers(pg); pg.evaluate("document.querySelector('#tools [data-tool=brush]').click()"); f.tap(a); pg.wait_for_timeout(300); t.check(pg.evaluate(INKED) > 0, "після повернення не малюється")

@scenario("Барвинка на телефоні: у розгорнутих меню зразки не розтягуються, кнопка ☰ видна", w=360, h=740, touch=True)
def _(t): barv_menus(t, "telefon")

@scenario("Барвинка на малому телефоні: меню й шапка вміщуються", w=320, h=640, touch=True)
def _(t): barv_menus(t, "malyi")

@scenario("Барвинка на планшеті стоячи: зразки в кілька стовпчиків", w=820, h=1180, touch=True)
def _(t): barv_menus(t, "planshet")

@scenario("Барвинка на ноутбуці: усі кнопки шапки на екрані", w=1280, h=720)
def _(t): barv_menus(t, "noutbuk")

@scenario("Барвинка на планшеті лежачи: зразки в кілька стовпчиків", w=1180, h=820, touch=True)
def _(t): barv_menus(t, "lezhachy")

def ms_open(t, q=""):
    pg = t.page("/seredovyshcha/multstudiia/" + (q or "?q=0"))  # q=0 — проста графіка: на сервері немає відеокарти
    pg.wait_for_function("()=>window.__MS&&window.__MS.D", timeout=30000); pg.wait_for_timeout(1500)
    pg.evaluate("document.querySelectorAll('dialog[open]').forEach(d=>d.close())")
    return pg

def ms_hero(pg):
    """учень малює синього героя й ставить на сцену"""
    pg.evaluate("document.querySelector('#bHero').click()"); pg.wait_for_timeout(500)
    pg.evaluate("""()=>{const x=document.querySelector('#drawCv').getContext('2d');x.fillStyle='#0033ff';x.fillRect(120,40,270,440)}""")
    pg.evaluate("document.querySelector('#ok').click()"); pg.wait_for_timeout(2500)

# ширина синього героя на сцені, у пікселях полотна 1280×720
REDW = """()=>{const c=document.querySelector('#out'),d=c.getContext('2d').getImageData(0,0,1280,720).data;let a=1e9,b=-1;for(let x=0;x<1280;x+=2){let n=0;for(let y=60;y<700;y+=6){const k=(y*1280+x)*4;if(d[k+2]>110&&d[k+2]>d[k]*2.4&&d[k+2]>d[k+1]*1.5)n++}if(n>5){a=Math.min(a,x);b=Math.max(b,x)}}return b<0?0:b-a}"""

# кут, на який повернуто намальованого героя (радіани), і чи він об'ємний
YAW = """()=>{const r=window.__MS.rig(0);return r?r.yaw:null}"""
def yaw_mid(pg):
    """напрямок героя без погойдування: стоячи, він плавно хитається на ±0.16 рад, тож беремо середину розмаху за 5 с"""
    a = pg.evaluate("async f=>{const g=eval(f),o=[],t=performance.now();while(performance.now()-t<5000){await new Promise(r=>setTimeout(r,50));o.push(g())}return o}", YAW)
    return (min(a) + max(a)) / 2
def turned(a, b): return abs(math.atan2(math.sin(a - b), math.cos(a - b)))

def slide(pg, sel, v):
    pg.evaluate("([s,v])=>{const e=document.querySelector(s);e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}))}", [sel, v])
    pg.wait_for_timeout(900)

@scenario("МультСтудія: намальований герой повертається на будь-який кут і крутиться в програмі")
def _(t):
    pg = ms_open(t); ms_hero(pg)
    w0 = pg.evaluate(REDW); t.check(w0 > 60, f"намальованого героя не видно на сцені ({w0})"); a0 = yaw_mid(pg)
    t.check(pg.evaluate("()=>window.__MS.rig(0).vol"), "намальований герой не став об'ємним")
    t.shot(pg, "mult-kompiuter")
    slide(pg, "#rotS", 65); w1 = pg.evaluate(REDW); t.shot(pg, "mult-povorot-65")
    a1 = yaw_mid(pg)
    t.check(.75 < turned(a1, a0) < 1.55, f"повзунок не повернув героя: кут {a0} → {a1}")
    slide(pg, "#rotS", 90); white = pg.evaluate("""()=>{const o=document.querySelector('#out').getContext('2d').getImageData(0,0,1280,720).data;return o.length}"""); t.shot(pg, "mult-povorot-90")
    w9 = pg.evaluate(REDW); t.check(w9 > w0 * .4, f"збоку герой плаский, як картка: ширина {w0} → {w9}")
    slide(pg, "#rotS", 0); w2 = pg.evaluate(REDW)
    t.check(abs(w2 - w0) < 12, f"на куті 0° герой має бути таким, як був: {w0} → {w2}")
    # сервер без відеокарти малює мало кадрів за секунду, тому крутимо довго й повільно
    pg.evaluate("()=>{const s=document.querySelector('#spd');s.value=.5;for(let i=0;i<4;i++)document.querySelector('#pal [data-a=\"spin\"]').click();document.querySelector('#pal [data-a=\"turn\"]').click()}")
    pg.evaluate("document.querySelector('#bPlay').click()")
    ws = pg.evaluate("async f=>{const g=eval(f),o=[];const t=performance.now();while(performance.now()-t<8000){await new Promise(r=>setTimeout(r,40));o.push(g())}return o}", YAW)
    t.check(any(1.2 < turned(a, a0) < 1.95 for a in ws) and any(turned(a, a0) > 2.4 for a in ws), f"«Закрутитися» й «Обернутися» не обертають героя повністю: кути {ws[::6]}; {pg.evaluate("()=>[window.__MS.D.actors[0].script.map(b=>b.a).join(),window.__MS.L.played]")}")

@scenario("МультСтудія: у «Кадр за кадром» зберігаються поворот героя й ракурс, який накрутив учень")
def _(t):
    pg = ms_open(t); ms_hero(pg)
    pg.click("#mFr"); pg.wait_for_timeout(400); pg.click("#bShot"); pg.wait_for_timeout(700)
    a0 = pg.evaluate(YAW)
    slide(pg, "#rotS", 65); a1 = pg.evaluate(YAW)
    t.check(.75 < turned(a1, a0) < 1.55, f"у режимі кадрів повзунок не повертає героя: {a0} → {a1}")
    b = pg.locator("#out").bounding_box()
    pg.mouse.move(b["x"] + 25, b["y"] + b["height"] * .5); pg.mouse.down(); pg.mouse.move(b["x"] + 145, b["y"] + b["height"] * .5, steps=8); pg.mouse.up(); pg.wait_for_timeout(1500)
    pg.click("#bShot"); pg.wait_for_timeout(700)
    f = pg.evaluate("()=>window.__MS.D.frames.map(f=>({y:Object.values(f.a)[0].yaw||0,c:f.cf?f.cf.p:null}))")
    t.check(len(f) == 2 and not f[0]["y"] and f[1]["y"] > 1, f"поворот не записався в кадр: {f}")
    t.check(f[1]["c"] and abs(f[1]["c"][0]) > 1, f"ракурс, який накрутив учень, не записався в кадр: {f}")

@scenario("МультСтудія: старий мультик без нових полів відкривається й виглядає так само")
def _(t):
    pg = ms_open(t); ms_hero(pg); w0 = pg.evaluate(REDW)
    pg.evaluate("()=>{const D=window.__MS.D,a=D.actors[0];if('yaw' in a)throw 1}")
    pg.wait_for_timeout(800); q = ms_open(t); q.wait_for_timeout(1500)
    t.check(q.evaluate("()=>window.__MS.D.actors.length") == 1 and abs(q.evaluate(REDW) - w0) < 12, "мультик відкрився інакше")

@scenario("МультСтудія: учень знімає мультик і крутить камеру під час зйомки")
def _(t):
    pg = ms_open(t); pg.evaluate("()=>window.__MS.addActor('cat')"); pg.wait_for_timeout(400)
    pg.evaluate("()=>{for(let i=0;i<2;i++)document.querySelector('#pal [data-a=\"dance\"]').click()}")
    s, r = pg.locator("#screen").bounding_box(), pg.locator("#bRec").bounding_box()
    t.check(0 <= r["y"] - (s["y"] + s["height"]) < 90, "кнопка «Зняти мультик» не під сценою")
    pg.click("#bRec"); pg.wait_for_timeout(300)
    t.check(pg.locator("[name=rCam]").count() >= 2, "у вікні зйомки немає вибору камери"); t.shot(pg, "mult-vikno-ziomky")
    pg.fill("#rT", "Танець"); pg.click("#rGo")
    pg.wait_for_function("()=>document.querySelector('#hint').textContent.includes('Крути камеру')", timeout=20000)
    t.check(pg.locator('#cpad [data-cm="l"]').is_visible(), "під час зйомки не видно стрілок камери"); t.shot(pg, "mult-ziomka")
    b = pg.locator('#cpad [data-cm="l"]').bounding_box(); pg.mouse.move(b["x"] + 9, b["y"] + 9); pg.mouse.down(); pg.wait_for_timeout(800); pg.mouse.up()
    c = pg.evaluate("()=>(window.__MS.D.camFree||{p:[0]}).p[0]"); t.check(abs(c) > 2, f"стрілка не повернула камеру: {c}")
    pg.wait_for_selector("#dlg video", timeout=40000)
    t.check(pg.evaluate("()=>window.__MS.L.recorded") == 1, "відео не записалось")
    t.check(not pg.evaluate("()=>window.__MS.D.camFree"), "після зйомки камера не повернулась на місце")

@scenario("МультСтудія: записаний рух камери повторюється в мультику")
def _(t):
    pg = ms_open(t); pg.evaluate("()=>window.__MS.addActor('cat')"); pg.wait_for_timeout(300)
    pg.evaluate("()=>{for(let i=0;i<2;i++)document.querySelector('#pal [data-a=\"dance\"]').click()}")
    pg.click("#bCamRec"); pg.wait_for_timeout(500)
    b = pg.locator('#cpad [data-cm="r"]').bounding_box(); pg.mouse.move(b["x"] + 9, b["y"] + 9); pg.mouse.down(); pg.wait_for_timeout(900); pg.mouse.up()
    pg.wait_for_function("()=>window.__MS.D.camPath&&window.__MS.D.camPath.length>5", timeout=15000)
    P = pg.evaluate("()=>window.__MS.D.camPath"); t.check(abs(P[-1][1] - P[0][1]) > 1, "рух камери записався нерухомим")
    pg.click("#bRec"); pg.wait_for_timeout(300)
    t.check(pg.locator('[name=rCam][value=path]').is_checked(), "зйомка не пропонує повторити записаний рух")

RIG = """async([i,ms])=>{const o=[],t=performance.now();while(performance.now()-t<ms){o.push(window.__MS.rig(i));await new Promise(r=>setTimeout(r,50))}return o}"""

def ms_moves(pg, moves, i=0):
    """програма з рухів для героя i; повертає, як змінювалися голова й руки"""
    pg.evaluate("i=>{const b=document.querySelectorAll('#actors .ac')[i];if(b)b.click();window.__MS.D.actors[i].script=[]}", i)
    for m in moves: pg.evaluate("m=>document.querySelector(`#pal [data-a='${m}']`).click()", m)
    pg.evaluate("()=>{document.querySelector('#spd').value=.5;document.querySelector('#bPlay').click()}")
    return [x for x in pg.evaluate(RIG, [i, 3400 * len(moves)]) if x]

def span(rs, part, ax):
    v = [r[part][ax] for r in rs if r[part]]
    return round(max(v) - min(v), 2) if v else 0

@scenario("МультСтудія: готовий герой плескає, показує, киває й хитає головою")
def _(t):
    pg = ms_open(t); t.check(pg.locator("#pal [data-a='clap']").count() == 1, "немає рухів руками й головою")
    pg.evaluate("()=>window.__MS.addActor('cat')"); pg.wait_for_timeout(600)
    for m, part, ax, need in (("clap", "armL", 0, 1.2), ("point", "armR", 2, 1.2), ("strong", "armL", 2, 1.4), ("nod", "head", 0, .35), ("nope", "head", 1, .7), ("look", "head", 1, 1.2)):
        d = span(ms_moves(pg, [m]), part, ax); t.check(d > need, f"{m}: рух {d}, мало бути понад {need}")
        pg.evaluate("()=>window.__MS.stopPlay(false)"); pg.wait_for_timeout(300)
    r = pg.evaluate("()=>window.__MS.rig(0)"); t.check(abs(r["head"][0]) < .02 and abs(r["armL"][0]) < .02, f"після рухів герой не став рівно: {r}")
    for k in ("dragon", "snowman", "ball", "gift", "ufo"): pg.evaluate("k=>window.__MS.addActor(k)", k)
    pg.wait_for_timeout(500)
    for i in range(1, 6): pg.evaluate("i=>{window.__MS.D.actors[i].script=['clap','nod','nope'].map(a=>({a}))}", i)
    pg.evaluate("()=>document.querySelector('#bPlay').click()"); pg.wait_for_timeout(1500); t.shot(pg, "ruhy-usi"); pg.wait_for_timeout(5500)
    t.check(not t.errs, f"помилки під час рухів: {t.errs[:2]}")

@scenario("МультСтудія: у намальованого героя голова киває окремо, а колобок без шиї киває весь")
def _(t):
    pg = ms_open(t)
    draw = """k=>{const x=document.querySelector('#drawCv').getContext('2d');x.fillStyle='#0033ff';
      if(k){x.beginPath();x.arc(256,130,80,0,7);x.fill();x.fillRect(236,190,40,50);x.fillRect(176,230,160,150);x.fillRect(100,250,320,30);x.fillRect(190,370,45,110);x.fillRect(280,370,45,110);x.fillStyle='#ffd43b';x.fillRect(220,110,20,20);x.fillRect(275,110,20,20)}
      else{x.beginPath();x.arc(256,260,190,0,7);x.fill()}}"""
    for k in (1, 0):
        pg.evaluate("document.querySelector('#bHero').click()"); pg.wait_for_timeout(500)
        pg.evaluate("()=>{const b=document.querySelector('#hNew');if(b)b.click()}"); pg.wait_for_timeout(200)
        pg.evaluate(draw, k); pg.evaluate("document.querySelector('#ok').click()"); pg.wait_for_timeout(2000)
    n = pg.evaluate("()=>[0,1].map(i=>window.__MS.rig(i).neck)")
    t.check(n[0] and 180 < n[0]["y"] < 270 and abs(n[0]["x"] - 256) < 12, f"шию людини знайдено не там: {n}"); t.check(n[1] is None, f"у колобка знайшлася шия: {n}")
    pg.evaluate("()=>{const D=window.__MS.D;D.actors[0].x=-1.6;D.actors[1].x=1.6;D.actors.forEach(a=>{a.z=1.5})}"); pg.wait_for_timeout(500); t.shot(pg, "ruhy-namal-stoit")
    rs = ms_moves(pg, ["nope", "nod"]); d = span(rs, "head", 1); e = span(rs, "head", 0)
    t.check(d > .6 and e > .3, f"голова намальованого героя не рухається окремо: {d}, {e}")
    pg.wait_for_timeout(1500); t.check(not pg.evaluate("()=>window.__MS.rig(0).cut"), "після руху голова не склеїлася з тулубом")
    d = span(ms_moves(pg, ["nod"], 1), "card", 0); t.check(d > .12, f"колобок не киває: {d}")
    pg.evaluate("()=>window.__MS.stopPlay(false)"); pg.click("#mFr"); pg.wait_for_timeout(400)
    for p in ("lookL", "down", "point"):
        pg.evaluate("()=>document.querySelectorAll('#actors .ac')[0].click()"); pg.evaluate("p=>document.querySelector(`#poses [data-p='${p}']`).click()", p); pg.wait_for_timeout(500); t.shot(pg, f"poza-{p}")
        pg.click("#bShot"); pg.wait_for_timeout(500)
    t.check(pg.evaluate("()=>window.__MS.D.frames.map(f=>Object.values(f.a)[0].pose).join()") == "lookL,down,point", "пози не записались у кадри")
    t.check(not t.errs, f"помилки: {t.errs[:2]}")

@scenario("МультСтудія: героя додали під час мультика — сцена не завмирає")
def _(t):
    pg = ms_open(t); pg.evaluate("()=>window.__MS.addActor('cat')"); pg.wait_for_timeout(300)
    pg.evaluate("()=>{for(let i=0;i<3;i++)document.querySelector('#pal [data-a=\"dance\"]').click();document.querySelector('#bPlay').click()}"); pg.wait_for_timeout(500)
    pg.evaluate("()=>window.__MS.addActor('robot')"); pg.wait_for_function("()=>window.__MS.L.played>0", timeout=25000)
    t.check(not t.errs, f"помилка в кадрі: {t.errs[:2]}")

@scenario("МультСтудія: подвійний дотик до «Мотор!» знімає один мультик")
def _(t):
    pg = ms_open(t); pg.evaluate("()=>window.__MS.addActor('cat')"); pg.wait_for_timeout(300)
    pg.evaluate("()=>document.querySelector('#pal [data-a=\"jump\"]').click()"); pg.click("#bRec"); pg.wait_for_timeout(300)
    pg.evaluate("()=>{const b=document.querySelector('#rGo');b.click();b.click()}")
    pg.wait_for_selector("#dlg video", timeout=40000); pg.wait_for_timeout(4000)
    n = pg.evaluate("()=>window.__MS.L.recorded"); t.check(n == 1 and not t.errs, f"знято {n}, помилки: {t.errs[:2]}")

@scenario("МультСтудія: невдалий другий запис голосу не ламає «Зберегти»")
def _(t):
    t.ctx.grant_permissions(["microphone"]); pg = ms_open(t); pg.evaluate("()=>document.querySelector('#bSnd').click()"); pg.wait_for_timeout(300)
    pg.click("#sRec"); pg.wait_for_timeout(1200); pg.click("#sRec"); pg.wait_for_selector("#sNew:not([hidden])", timeout=8000)
    pg.evaluate("()=>{BaseAudioContext.prototype.decodeAudioData=()=>Promise.reject(new Error('ні'))}")
    pg.click("#sRec"); pg.wait_for_timeout(900); pg.click("#sRec"); pg.wait_for_timeout(900)
    pg.evaluate("()=>document.querySelector('#sSave').click()"); pg.wait_for_timeout(400)
    t.check(not t.errs, f"помилка: {t.errs[:2]}"); t.check(pg.evaluate("()=>(window.__MS.D.sounds||[]).length") == 0, "зберігся зіпсований запис")

OLD_IPAD = "**/*", lambda r: (lambda x: r.fulfill(response=x, body=x.text().replace('type="importmap"', 'type="application/x-off"')))(r.fetch()) if r.request.resource_type == "document" else r.continue_()

@scenario("Старий iPad (без importmap): МультСтудія, Фрірайдер, РобоАрена й Фотолаб запускаються")
def _(t):
    t.ctx.route(*OLD_IPAD); bad = []
    for u in ("/seredovyshcha/multstudiia/", "/fririder/", "/seredovyshcha/roboarena/", "/seredovyshcha/fotolab/", "/infodvobii/", "/hramaisternia/", "/atelie/"):
        t.errs.clear(); pg = t.page(u); pg.wait_for_timeout(2500)
        if any("specifier" in e for e in t.errs): bad.append(u)
        pg.close()
    t.check(not bad, f"не запустилися: {bad}")

NO_GL = """(()=>{const g=HTMLCanvasElement.prototype.getContext;let n=0;HTMLCanvasElement.prototype.getContext=function(k,...a){if(/webgl/.test(k)&&(%s))return null;return g.call(this,k,...a)}})()"""

@scenario("Пристрій без 3D: МультСтудія, Фрірайдер і Рибалка показують зрозумілу картку")
def _(t):
    bad = []
    for why, cond in (("3D немає зовсім", "true"), ("3D є, але сцена не створюється", "++n>1")):
        c = t.ctx.browser.new_context(viewport={"width": 390, "height": 844}); c.add_init_script(NO_GL % cond)
        for u in ("/seredovyshcha/multstudiia/", "/fririder/", "/rybalka/"):
            pg = c.new_page(); pg.goto(BASE + u, wait_until="load"); pg.wait_for_timeout(2500); k = pg.locator("#ih3d")
            if not (k.count() and k.is_visible() and "не вмикається 3D" in k.inner_text() and k.locator("a").count()): bad.append(f"{u} ({why})")
            elif "mult" in u: t.shot(pg, "bez-3d")
            pg.close()
        c.close()
    t.check(not bad, f"немає картки: {bad}")

@scenario("МультСтудія на телефоні боком і на малому: робоча область не стискається", w=740, h=360, touch=True)
def _(t):
    pg = ms_open(t); pg.evaluate("()=>window.__MS.addActor('cat')")
    for w, h in ((740, 360), (360, 640), (320, 568), (568, 320), (360, 420)):
        pg.set_viewport_size({"width": w, "height": h}); pg.wait_for_timeout(700)
        k = pg.evaluate("()=>['.k-main','#screen','#pane'].map(s=>{const e=document.querySelector(s);return e?Math.round(e.getBoundingClientRect().height):-1})")
        t.check(k[0] >= 120 and k[1] >= 90 and k[2] >= 60, f"{w}×{h}: робоча область, сцена, команди заввишки {k}")

def ms_touch(t, name, land):
    pg = ms_open(t); vw, vh = pg.viewport_size["width"], pg.viewport_size["height"]
    box = lambda s: pg.locator(s).first.bounding_box()
    ins = lambda b: b and b["x"] >= -1 and b["y"] >= -1 and b["x"] + b["width"] <= vw + 1 and b["y"] + b["height"] <= vh + 1
    pg.evaluate("()=>window.__MS.addActor('cat')"); pg.wait_for_timeout(500)
    t.check(pg.locator("#rail").is_visible(), "немає бокового меню")
    pg.tap('[data-ds="mo"]'); pg.wait_for_timeout(400); t.shot(pg, f"mult-{name}-ruh")
    t.check(ins(box("#out")) and ins(box('#pal [data-a="walk"]')) and ins(box("#bPlay")) and ins(box("#bRec")), "сцена, команди, «Грати» і «Зняти» не вміщаються на одному екрані")
    pg.tap('#pal [data-a="walk"]'); pg.tap('#pal [data-a="jump"]'); pg.wait_for_timeout(300)
    t.check(pg.evaluate("()=>window.__MS.D.actors[0].script.map(b=>b.a).join()") == "walk,jump", "команди з бокового меню не додались")
    y = pg.evaluate("()=>{const p=document.querySelector('#pane'),m=document.querySelector('.k-main');p.scrollTop=400;return[p.scrollHeight>p.clientHeight?p.scrollTop:1,m.scrollTop]}")
    t.check(y[0] > 0 and y[1] == 0, f"команди мають гортатися окремо, а сцена стояти: {y}")
    t.check(not pg.locator("#kTasks").is_visible(), "завдання мають бути сховані, поки їх не відкрили")
    pg.tap('[data-ds="tsk"]'); pg.wait_for_timeout(500); t.shot(pg, f"mult-{name}-zavdannia")
    t.check(pg.locator("#kTasks li").first.is_visible() and not pg.locator("#pal").is_visible(), "завдання не стали на місце панелі команд")
    t.check(ins(box("#out")), "із завданнями сцени не видно")
    pg.tap('[data-ds="tsk"]'); pg.wait_for_timeout(400)
    t.check(pg.locator("#pal").is_visible() and not pg.locator("#kTasks").is_visible(), "повторний дотик не сховав завдання")
    pg.tap('[data-ds="her"]'); pg.wait_for_timeout(300); t.shot(pg, f"mult-{name}-heroi")
    s = box("#screen"); t.check((s["x"] + s["width"] < box("#pane")["x"] + 1) if land else (s["y"] + s["height"] < box("#pane")["y"]), "меню не там, де має бути")
    # у режимі кадрів — те саме меню
    pg.tap("#mFr"); pg.wait_for_timeout(500); pg.tap('[data-ds="mov"]'); pg.wait_for_timeout(300); pg.tap("#bShot"); pg.wait_for_timeout(700); t.shot(pg, f"mult-{name}-kadry")
    t.check(ins(box("#out")) and ins(box("#pad")) and pg.locator("#film [data-f]").count() == 1, "режим «Кадр за кадром» не вміщається")

@scenario("МультСтудія на телефоні: бокове меню, окрема прокрутка, завдання виїжджають", w=390, h=844, touch=True)
def _(t): ms_touch(t, "telefon", False)

@scenario("МультСтудія на планшеті стоячи: бокове меню й завдання", w=820, h=1180, touch=True)
def _(t): ms_touch(t, "planshet", False)

@scenario("МультСтудія на планшеті лежачи: сцена поруч з меню", w=1180, h=820, touch=True)
def _(t): ms_touch(t, "planshet-lezhachy", True)

# --- «Мій рюкзак» як інвентар RPG ---
SEED_INV = """async()=>{const pic=(c,t)=>new Promise(r=>{const k=document.createElement('canvas');k.width=k.height=200;const x=k.getContext('2d');x.fillStyle=c;x.beginPath();x.arc(100,100,80,0,7);x.fill();x.font='90px serif';x.textAlign='center';x.fillText(t,100,130);k.toBlob(r)});
 for(const a of [['hero','Кіт-ніндзя','#ff922b','🐱'],['item','Чарівний меч','#ffd43b','🗡️'],['bg','Ліс біля річки','#69db7c','🌲']])await SKR.put({kind:a[0],name:a[1],img:await pic(a[2],a[3]),from:'barvynka'});
 localStorage.setItem('env-who',JSON.stringify({n:'Оля'}));return (await SKR.list()).length}"""

def inv_page(t):
    pg = t.page("/skrynia/"); n = pg.evaluate(SEED_INV); pg.reload(wait_until="load"); pg.wait_for_timeout(1500)
    return pg, n

def inv_first(t, name):
    pg, n = inv_page(t); vw, vh = pg.viewport_size["width"], pg.viewport_size["height"]
    t.shot(pg, f"ryukzak-{name}")
    t.check(pg.locator("#pj, .tabs, .pjsw").count() == 0, "у рюкзаку лишився проєкт або ряд кнопок-вкладок")
    t.check(pg.evaluate("()=>document.documentElement.scrollWidth<=innerWidth+1"), "сторінка ширша за екран")
    b = pg.locator("#g .cell[data-id]").first.bounding_box()
    t.check(b and b["y"] + b["height"] <= vh, f"на першому екрані не видно жодної клітинки інвентаря (низ клітинки {b and round(b['y']+b['height'])}, екран {vh})")
    t.check(pg.locator("#g .cell[data-id]").count() == n, "не всі речі з рюкзака стоять у клітинках")
    t.check(pg.locator("#eq [data-eq]").count() == 5 and pg.locator("#chA").is_visible(), "немає героя чи слотів спорядження")
    t.check(pg.locator("#g a.cell.free").count() >= 1, "порожні клітинки не підказують, де взяти нові речі")
    off = pg.evaluate("()=>[...document.querySelectorAll('#eq > div')].map(d=>{const b=d.querySelector('button').getBoundingClientRect(),s=d.querySelector('small').getBoundingClientRect();return Math.abs((b.left+b.right)/2-(s.left+s.right)/2)})")
    t.check(max(off) <= 3, f"підписи слотів спорядження зсунуті від слотів: {[round(x) for x in off]}")
    # картка предмета: на ПК поруч, на телефоні знизу і закривається ✕
    pg.locator("#g .cell[data-id]").first.click(); pg.wait_for_timeout(500)
    d = pg.locator("#det"); db = d.bounding_box()
    t.check(d.locator("h3").is_visible() and d.locator("[data-a=eq]").count() == 1, "картка предмета не відкрилась або без «Спорядити»")
    t.check(db["x"] >= -1 and db["x"] + db["width"] <= vw + 1 and db["y"] < vh, "картка предмета виходить за екран")
    col = pg.evaluate("()=>{const e=document.querySelector('#det p');const c=getComputedStyle(e).color;return c}")
    t.check(col.startswith("rgb(241") or col.startswith("rgb(255"), f"текст картки тьмяний: {col}")
    t.shot(pg, f"ryukzak-{name}-kartka")
    if vw < 1100:
        pg.locator("#det .x").click(); pg.wait_for_timeout(400)
        t.check(not pg.evaluate("()=>document.getElementById('det').classList.contains('open')"), "картка на телефоні не закривається")

@scenario("Рюкзак-інвентар на малому телефоні: клітинки на першому екрані, без проєкту й вкладок", w=320, h=640, touch=True)
def _(t): inv_first(t, "malyi")

@scenario("Рюкзак-інвентар на телефоні", w=390, h=844, touch=True)
def _(t): inv_first(t, "telefon")

@scenario("Рюкзак-інвентар на планшеті", w=820, h=1180, touch=True)
def _(t): inv_first(t, "planshet")

@scenario("Рюкзак-інвентар на ПК: герой, клітинки й картка поруч", w=1366, h=860)
def _(t): inv_first(t, "pk")

@scenario("Спорядження: вибрана річ лишається після перезавантаження й їде у файл рюкзака; стара робота відкривається карткою")
def _(t):
    pg, n = inv_page(t)
    pg.click('#eq [data-eq="item"]'); pg.wait_for_timeout(300)
    t.check(pg.locator("#g .cell[data-id]").count() == 1, "у режимі слота «Предмет» показано не лише предмети")
    pg.locator("#g .cell[data-id]").first.click(); pg.wait_for_timeout(300); pg.click("#det [data-a=eq]"); pg.wait_for_timeout(500)
    pg.reload(wait_until="load"); pg.wait_for_timeout(1500)
    t.check(pg.locator('#eq [data-eq="item"] img').count() == 1, "після перезавантаження слот «Предмет» порожній")
    t.check(pg.evaluate("()=>'inv-eq' in SKR.progMake()"), "спорядження не потрапляє у файл рюкзака")
    # стара робота без нових полів відкривається карткою
    pg.evaluate("()=>new Promise(ok=>{const o=indexedDB.open('urokinfo-skrynia');o.onsuccess=()=>{const s=o.result.transaction('items','readwrite').objectStore('items');s.getAll().onsuccess=e=>{const r=e.target.result.find(x=>x.kind==='bg');delete r.used;delete r.fav;delete r.origin;s.put(r).onsuccess=()=>ok()}}})")
    pg.reload(wait_until="load"); pg.wait_for_timeout(1500)
    pg.select_option("#f", "bg"); pg.wait_for_timeout(300); pg.locator("#g .cell[data-id]").first.click(); pg.wait_for_timeout(300)
    t.check("Ліс біля річки" in pg.locator("#det h3").inner_text(), "стара робота не відкривається карткою")

@scenario("Проєкт 5 класу переїхав: є на сторінці проєкту, посилання на сторінці 5 класу й у меню рюкзака")
def _(t):
    pg = t.page("/skrynia/proekt/?proekt=nabir")
    t.check("Цифровий набір" in pg.locator("#pjH").inner_text() and pg.locator("#pjR .ps").count() == 6, "сторінка проєкту не показує «Цифровий набір»")
    pg.click('[data-pj="hero"]'); pg.wait_for_timeout(400)
    t.check("Мій герой" in pg.locator("#pjH").inner_text(), "не перемикається на «Мій герой»")
    k = t.page("/5-klas/")
    t.check(k.locator('a[href^="/skrynia/proekt/"]').count() >= 1, "на сторінці 5 класу немає посилання на проєкт")
    r = t.page("/skrynia/")
    t.check(r.locator('#mn a[href="/skrynia/proekt/"]').count() == 1, "у меню рюкзака немає «Мій проєкт року»")

# --- Рибалка: гарніша риба, вільний режим, рюкзак, акваріум, «Спробуй ще» ---
def ryb_open(t, q="?k=3"):
    pg = t.page("/rybalka/" + q); pg.wait_for_timeout(3000); return pg

def ryb_catch(pg, force=None):
    if force: pg.evaluate("f=>{window.__ryb.force=f}", force)
    if pg.evaluate("()=>__ryb.state") in ("idle", "done"): pg.keyboard.press("Space")
    for _ in range(60):
        st = pg.evaluate("()=>__ryb.state")
        if st == "wait":
            for ch in pg.evaluate("()=>__ryb.bait")[pg.evaluate("()=>0"):]: pg.evaluate("c=>__ryb.onChar(c)", ch)
        elif st == "reel":
            t_, p_ = pg.evaluate("()=>[__ryb.text,__ryb.pos]")
            for ch in t_[p_:]: pg.evaluate("c=>__ryb.onChar(c)", ch)
        elif st in ("card",): break
        pg.wait_for_timeout(400)
    pg.wait_for_timeout(1500)

def ryb_save(pg):
    return pg.evaluate("()=>JSON.parse(localStorage.getItem('ryb-save')||'{}')")

@scenario("Рибалка на телефоні: на старті лише вибір «Місії», «Вільно» чи «На час», під час гри нових кнопок немає, «Вчителю» нічого не закриває, волосінь іде до рота", w=390, h=844, touch=True)
def _(t):
    pg = ryb_open(t)
    t.check(pg.locator(".mode button").count() == 3 and pg.locator(".mode").is_visible(), "на старті немає вибору «Місії» / «Вільно» / «На час»")
    t.check(not pg.locator("#cast").is_visible(), "поруч із вибором режиму видно ще й кнопку «Закинути вудку»")
    t.shot(pg, "rybalka-start")
    pg.click('.mode [data-m="1"]'); pg.wait_for_timeout(2500)
    vis = pg.evaluate("()=>[...document.querySelectorAll('button')].filter(b=>b.offsetParent&&getComputedStyle(b).visibility!=='hidden').map(b=>b.id||b.className||b.textContent.trim().slice(0,12))")
    t.check(not any(x in ("cPhoto", "cJunk", "colA") for x in vis) and pg.locator(".mode").is_hidden(), f"під час гри видно зайві кнопки: {vis}")
    t.shot(pg, "rybalka-gra")
    ov = pg.evaluate("()=>{const f=document.getElementById('glFab');if(!f||!f.offsetParent)return 0;const a=f.getBoundingClientRect();return ['#msg','#tgt','#hint'].map(s=>document.querySelector(s).getBoundingClientRect()).filter(b=>b.width&&!(b.right<=a.left||b.left>=a.right||b.bottom<=a.top||b.top>=a.bottom)).length}")
    t.check(ov == 0, "кнопка «Вчителю» закриває підказку чи текст для набору")
    ryb_catch(pg, "shchuka")
    gap, sag = pg.evaluate("()=>[__ryb.lineGap,__ryb.sag]")
    t.check(0 <= gap < .05, f"волосінь не йде до рота риби (відстань {gap:.2f})")
    t.check(sag < .15, f"волосінь провисає петлею під рибою ({sag:.2f})")

@scenario("Рибалка, вільний режим: без таймера, риба не зривається через повільність, улов не йде в залік і рекорди")
def _(t):
    pg = ryb_open(t); pg.click('.mode [data-m="1"]')
    pg.wait_for_function("()=>__ryb.state==='wait'", timeout=15000)
    for ch in pg.evaluate("()=>__ryb.bait"): pg.evaluate("c=>__ryb.onChar(c)", ch)
    pg.wait_for_timeout(1500)
    t.check(pg.evaluate("()=>__ryb.state") == "reel", "риба не клюнула")
    t.check(pg.locator("#bar").is_hidden(), "у вільному режимі видно смужку часу")
    pg.wait_for_timeout(9000)
    t.check(pg.evaluate("()=>__ryb.state") == "reel", "у вільному режимі риба зірвалася, поки учень думав")
    ryb_catch(pg)
    sv = ryb_save(pg); gl = pg.evaluate("()=>window.GL&&GL.calc()")
    t.check(pg.evaluate("()=>__ryb.state") == "card" and sv.get("total") == 1, "рибу не спіймано")
    t.check(not (sv.get("best") or {}).get("cpm") and not sv.get("xp"), f"вільний улов змінив рекорд швидкості чи рівень: {sv.get('best')}, xp {sv.get('xp')}")
    t.check(not gl or gl.get("d", 0) == 0, f"вільний улов пішов у залік учителю: {gl}")

@scenario("Рибалка, місії: улов іде в залік і рекорд, після 10-ї рибки «Спробуй ще» з порадою")
def _(t):
    pg = ryb_open(t); pg.click('.mode [data-m="0"]'); pg.wait_for_timeout(500)
    ryb_catch(pg, "karas")
    sv = ryb_save(pg); gl = pg.evaluate("()=>GL.calc()")
    t.check((sv.get("best") or {}).get("cpm", 0) > 0 and gl["d"] == 1, f"улов місії не зараховано: {sv.get('best')}, {gl}")
    t.check("знаків/хв" in pg.locator("#card").inner_text(), "на картці місії немає швидкості")
    pg.click("#cNext"); pg.wait_for_timeout(300); pg.evaluate("()=>GL.cnt('fish',8)")
    ryb_catch(pg, "plitka")
    txt = pg.locator("#card").inner_text()
    t.check("Спробуй ще" in txt and pg.locator('#card a[href="/seredovyshcha/klaviatura/"]').count() == 1, f"після 10-ї рибки немає «Спробуй ще» з однією порадою: {txt[:160]}")
    t.shot(pg, "rybalka-final")

@scenario("Рибалка: знімок улову й мотлох ідуть у рюкзак, риба крутиться пальцем, акваріум показує спійманих і дає фон", w=390, h=844, touch=True)
def _(t):
    pg = ryb_open(t); pg.click('.mode [data-m="1"]'); pg.wait_for_timeout(500)
    ryb_catch(pg, "shchuka")
    t.check(pg.evaluate("()=>{const c=document.getElementById('gl');return c.offsetHeight>0}"), "немає 3D-полотна")
    pg.mouse.move(195, 600); pg.mouse.down(); pg.mouse.move(320, 600, steps=6); pg.mouse.up()
    pg.click("#cPhoto"); pg.wait_for_timeout(2500)
    t.shot(pg, "rybalka-ryba-telefon")
    pg.click("#cNext"); pg.wait_for_timeout(300)
    ryb_catch(pg, "junk")
    t.check(pg.locator("#cJunk").count() == 1, "на картці мотлоху немає «У рюкзак»")
    pg.click("#cJunk"); pg.wait_for_timeout(2500)
    bag = pg.evaluate("()=>SKR.list().then(a=>a.map(r=>[r.kind,r.name,r.from]))")
    t.check(any(k == "poster" and "Щука" in n and f == "rybalka" for k, n, f in bag), f"знімок щуки не потрапив у рюкзак: {bag}")
    t.check(any(k == "item" and f == "rybalka" for k, n, f in bag), f"мотлох не потрапив у рюкзак: {bag}")
    pg.click("#cNext"); pg.wait_for_timeout(300); pg.evaluate("()=>{document.querySelectorAll('.ov').forEach(o=>o.hidden=true)}")
    pg.click("#col"); pg.wait_for_timeout(300); pg.click("#colA"); pg.wait_for_timeout(2500)
    t.check(pg.locator(".ov.aq canvas").is_visible(), "акваріум не відкрився")
    t.shot(pg, "rybalka-akvarium")
    pg.click("#aqBg"); pg.wait_for_timeout(2500)
    bag = pg.evaluate("()=>SKR.list().then(a=>a.map(r=>[r.kind,r.name]))")
    t.check(["bg", "Мій акваріум"] in bag, f"акваріум не ліг у рюкзак фоном: {bag}")

@scenario("Рибалка: старе збереження (улов, рекорди, трофеї) лишається після оновлення гри")
def _(t):
    pg = ryb_open(t)
    pg.evaluate("""()=>{localStorage.setItem('ryb-save',JSON.stringify({caught:{karas:{n:3,best:.7},shchuka:{n:1,best:5.2}},total:4,lost:2,best:{cpm:140},xp:4,junk:{boot:1},trophy:{},bossCD:0}));sessionStorage.setItem('ryb-mode','0')}""")
    pg.reload(wait_until="load"); pg.wait_for_timeout(3000)
    t.check(pg.locator("#cnt").inner_text().strip() == "4", "лічильник улову скинувся")
    pg.click("#col"); pg.wait_for_timeout(300); txt = pg.locator("#colm").inner_text()
    t.check("Карась" in txt and "Щука" in txt and "140" in txt, f"у садку зникли старі рибини чи рекорд: {txt[:200]}")
    ryb_catch(pg)
    t.check(ryb_save(pg).get("total") == 5 and ryb_save(pg)["caught"]["karas"]["n"] >= 3, "новий улов зіпсував старе збереження")

@scenario("Рибалка: швидка літера одразу після приманки чи тексту не ламає гру й не пише учневі зайвої помилки")
def _(t):
    pg = ryb_open(t); pg.click('.mode [data-m="0"]')
    pg.wait_for_function("()=>__ryb.state==='wait'", timeout=15000)
    for ch in pg.evaluate("()=>__ryb.bait"): pg.evaluate("c=>__ryb.onChar(c)", ch)
    bad0 = pg.evaluate("()=>(GL.calc().e)")
    pg.evaluate("()=>{__ryb.onChar('ф');__ryb.onChar('і')}")
    pg.wait_for_function("()=>__ryb.state==='reel'", timeout=5000)
    t_ = pg.evaluate("()=>__ryb.text")
    for ch in t_: pg.evaluate("c=>__ryb.onChar(c)", ch)
    pg.evaluate("()=>{__ryb.onChar('ф');__ryb.onChar(' ')}")
    pg.wait_for_timeout(1500)
    t.check(not t.errs, f"помилка JavaScript після швидкого введення: {t.errs[:2]}")
    t.check(pg.evaluate("()=>GL.calc().e") == bad0, "зайва літера записалася учневі як помилка")
    t.check(pg.evaluate("()=>__ryb.state") in ("jump", "card"), "риба не спіймалась після правильного тексту")

@scenario("Мишка й клавіатура: подія без клавіші (автозаповнення Android) і літера після останнього рядка не ламають тренажер")
def _(t):
    pg = t.page("/seredovyshcha/myshka-klaviatura/?set=kb1"); pg.wait_for_timeout(800)
    pg.evaluate("()=>document.dispatchEvent(new Event('keydown'))"); pg.wait_for_timeout(200)
    t.check(not t.errs, f"подія без клавіші зламала тренажер: {t.errs[:1]}")
    pg.get_by_role("button", name="Слова").first.click(); pg.wait_for_timeout(500)
    seq = pg.evaluate("()=>LV.words.seq")
    for line in seq:
        pg.keyboard.type(line, delay=5); pg.wait_for_timeout(150)
    pg.keyboard.type("ааа", delay=20); pg.wait_for_timeout(500)
    t.check(not t.errs, f"літера після останнього рядка зламала тренажер: {t.errs[:1]}")

# --- Інфо-двобій: свій герой, кібер-хвиля, повтор удару, поза переможця ---
DV_HERO = """async()=>{const k=document.createElement('canvas');k.width=220;k.height=360;const x=k.getContext('2d');
x.fillStyle='#2f9e4f';x.fillRect(70,130,80,120);x.fillStyle='#ffcf99';x.beginPath();x.arc(110,85,55,0,7);x.fill();
x.fillStyle='#1d4ed8';x.fillRect(72,250,30,95);x.fillRect(118,250,30,95);x.fillStyle='#ffcf99';x.fillRect(30,140,40,22);x.fillRect(150,140,40,22);
const b=await new Promise(r=>k.toBlob(r));await SKR.put({kind:'hero',name:'Кібер-Кіт',img:b,from:'barvynka'});return 1}"""

def dv_hero(t, url="/infodvobii/#m=bot&t=klav"):
    pg = t.page(url); pg.wait_for_function("()=>window.SKR&&window.__dv", timeout=15000); pg.evaluate(DV_HERO)
    pg.click('[data-sk="0"][data-v="h"]'); pg.wait_for_selector("#skrG [data-id]", timeout=8000)
    pg.locator("#skrG [data-id]").first.click(); pg.wait_for_timeout(300); pg.locator("[data-take]").click(); pg.wait_for_timeout(1200)
    return pg

def dv_fight(pg):
    pg.click("#goB"); pg.wait_for_function("()=>window.__dv.S.st==='fight'", timeout=25000)
    pg.evaluate("()=>{window.__dv.S.bot=null}")

def dv_ok(pg, n=1):
    for _ in range(n):
        pg.wait_for_function("()=>{const S=window.__dv.S;return S.st==='fight'&&S.p[0].lock<=0}", timeout=15000)
        pg.evaluate("()=>window.__dv.answer(0,true)"); pg.wait_for_timeout(120)

DV_IN = """i=>{const d=window.__dv,f=d.F()[i],c=d.cam();if(!f)return null;const v=f.g.position.clone();v.y+=f.h*.5;v.project(c);return [v.x,v.y]}"""

@scenario("Інфо-двобій: свій герой з рюкзака виходить на ринг, напис завантаження зникає")
def _(t):
    pg = dv_hero(t)
    t.check(pg.evaluate("()=>window.__dv.cfg.sk[0]") == "h", "герой з рюкзака не обрався")
    t.check("Кібер-Кіт" in pg.locator('[data-sk="0"][data-v="h"]').inner_text(), "на кнопці не видно імені героя")
    dv_fight(pg); pg.wait_for_function("()=>document.getElementById('ld').hidden", timeout=20000)
    t.check(not pg.locator("#ld").is_visible(), "напис «Завантажуємо арену…» лишився над ареною")
    t.check(pg.evaluate("()=>!!window.__dv.F()[0].hero"), "боєць синього кута не став героєм з рюкзака")
    pg.wait_for_function("()=>window.__dv.F()[0].vol", timeout=15000)
    t.check(pg.evaluate("()=>{const b=window.__dv.F()[0].b3;return !!(b&&b.head&&b.armL&&b.armR&&b.legL)}"), "об'ємний герой без кісток голови, рук чи ніг")
    pg.reload(wait_until="load"); pg.wait_for_timeout(1500)
    t.check(pg.evaluate("()=>!!window.__dv.HERO[0]"), "герой не зберігся після перезавантаження")
    t.check(not t.errs, f"помилка: {t.errs[:2]}")

def dv_combo(t, phone):
    pg = dv_hero(t); pg.evaluate("()=>{window.__dv.cfg.gfx='full'}"); dv_fight(pg)  # повна графіка: у «Легкій» повтору немає
    dv_ok(pg, 3); pg.wait_for_timeout(700)
    if phone:
        t.check(not dv_overlap(pg, ".botbar", ".tools"), "кнопки звуку й паузи лежать на «Маскобот думає»")
        t.check(not dv_overlap(pg, "#h0 .cmb", "#pips"), "значок «Комбо» налазить на рядок раундів")
    try: pg.wait_for_function("()=>window.__dv.FXN.wave>=1", timeout=4000)
    except Exception: pass
    t.check(pg.evaluate("()=>window.__dv.FXN.wave") >= 1, "3 правильні поспіль не запустили кібер-хвилю: " + str(pg.evaluate("()=>{const S=window.__dv.S;return [S.p[0].cmb,S.p[0].ok,S.st,S.clip]}")))
    dv_ok(pg, 2)
    try: pg.wait_for_function("()=>window.__dv.FXN.ripple>=1", timeout=5000)
    except Exception: pass
    pg.wait_for_timeout(500); F = pg.evaluate("()=>window.__dv.FXN")
    t.check(F["ripple"] >= 1 and F["punch"] >= 1, f"супер-удар без хвилі по клавішах чи наїзду камери: {F}")
    for i in (0, 1):
        xy = pg.evaluate(DV_IN, i); t.check(xy and abs(xy[0]) < .95 and abs(xy[1]) < .95, f"боєць {i + 1} поза кадром: {xy}")
    pg.wait_for_timeout(1500); pg.evaluate("()=>{window.__dv.S.p[1].hp=5}"); dv_ok(pg, 1)
    pg.wait_for_function("()=>window.__dv.FXN.replay>=1", timeout=6000)
    t.check(pg.locator("#rply").is_visible(), "немає позначки «Повтор удару»")
    pg.wait_for_function("()=>window.__dv.FXN.win>=1", timeout=8000); pg.wait_for_timeout(1300)
    xy = pg.evaluate(DV_IN, 0); t.check(xy and abs(xy[0]) < .9 and abs(xy[1]) < .9, f"переможця не видно в позі перемоги: {xy}")
    t.shot(pg, "dvobii-peremoha-" + ("tel" if phone else "dosh"))
    pg.wait_for_function("()=>window.__dv.S.round===2&&window.__dv.S.st==='fight'", timeout=15000)
    t.check(not pg.locator("#rply").is_visible() and pg.evaluate("()=>window.__dv.CAMS.mode") == "arena", "після повтору камера не повернулась на арену")
    t.check(not t.errs, f"помилка: {t.errs[:2]}")

@scenario("Інфо-двобій: на слабкому пристрої герой лишається паперовою наліпкою")
def _(t):
    pg = dv_hero(t, "/infodvobii/#m=bot&t=klav&hero=card"); dv_fight(pg); pg.wait_for_timeout(1500)
    t.check(pg.evaluate("()=>{const f=window.__dv.F()[0];return !!f.hero&&!f.vol}"), "запасна наліпка не з'явилась")
    t.check(not t.errs, f"помилка: {t.errs[:2]}")

def dv_overlap(pg, a, b):
    return pg.evaluate("([a,b])=>{const A=document.querySelector(a),B=document.querySelector(b);if(!A||!B||!A.offsetParent||!B.offsetParent)return false;const p=A.getBoundingClientRect(),q=B.getBoundingClientRect();return p.left<q.right-1&&q.left<p.right-1&&p.top<q.bottom-1&&q.top<p.bottom-1}", [a, b])

@scenario("Інфо-двобій: кібер-хвиля, супер-удар, повтор нокауту й поза переможця, далі раунд 2")
def _(t): dv_combo(t, False)

@scenario("Інфо-двобій на телефоні: обидва бійці й переможець у кадрі", w=390, h=844, touch=True)
def _(t): dv_combo(t, True)

@scenario("Інфо-двобій: Вежа зі звичайним бійцем стартує, нокаут без помилок")
def _(t):
    pg = t.page("/infodvobii/#m=vz"); pg.wait_for_function("()=>window.__dv", timeout=15000)
    pg.evaluate("()=>{const d=window.__dv;d.vzStart(0)}"); pg.wait_for_function("()=>window.__dv.S.st==='intro'"); pg.wait_for_timeout(700)
    pg.click("#stage", position={"x": 200, "y": 200}); pg.wait_for_function("()=>window.__dv.S.st==='fight'", timeout=9000)  # дотик пропускає пояснення
    pg.evaluate("()=>{window.__dv.S.bot=null;window.__dv.S.p[1].hp=5}"); dv_ok(pg, 1)
    pg.wait_for_function("()=>window.__dv.S.st==='end'", timeout=15000)
    t.check(not t.errs, f"помилка: {t.errs[:2]}")

# --- Вежа: усі класи, прийоми охоронців, завдання, розбір, привал ---
VZ_FULL = r"""async()=>{const d=__dv,S=d.S,W=ms=>new Promise(r=>setTimeout(r,ms)),log=[],kinds={};
const btn=(s)=>document.querySelector(s);const press=b=>b.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,cancelable:true}));
btn('#vzGo').click();let guard=0;
while(guard++<900){ if(S.st==='fight'){const P=S.p[0],q=P.q,pan=btn('#pa');if(P.lock>0||(P.hold||0)>S.gt){d.adv(.3);await W(0);continue}
   kinds[q.t||(q.bug?'bug':'vybir')]=(kinds[q.t||(q.bug?'bug':'vybir')]||0)+1;
   if(q.t==='order'){for(let i=0;i<q.a.length;i++){const b=[...pan.querySelectorAll('.k.st')].find(b=>q.a[+b.dataset.s]===q.a[i]&&!b.classList.contains('on'));press(b)}press(pan.querySelector('.hit'))}
   else if(q.t){for(const c of (q.t==='keys'?q.a.split('+'):q.a.toLowerCase().split(''))){const b=[...pan.querySelectorAll('.k')].find(b=>b.dataset.k===c);if(!b){log.push('НЕМАЄ КЛАВІШІ '+c+' у '+q.q);break}press(b)}press(pan.querySelector('.hit'))}
   else{const wrong=S.vz.fl===0&&S.err.length<1;press(pan.querySelectorAll('.o')[q.o.findIndex(o=>wrong?!o.ok:o.ok)])}
   d.adv(2.2);await W(0)}
 else if(btn('#end.on')){const p=btn('[data-pk=tm]');if(p){log.push('привал');p.click();await W(30);continue}
   const nx=btn('#vzNx'),ag=btn('#vzAg');log.push((nx?'✓':ag?'✗':'🏆')+(S.vz.fl+1)+' '+S.vz.g.n+' '+S.vz.zone+' '+document.querySelectorAll('.rv li').length+'пом');if(nx)nx.click();else if(ag)ag.click();else break;await W(30)}
 else{if(d.lift())d.lift().t=9;d.adv(2);await W(60)} }
return {log,kinds,pr:d.vzProg(),lifts:d.FXN.lift,g:guard,xp:document.querySelectorAll('.xpb').length}}"""
VZ_MOVES = r"""async()=>{const d=__dv,S=d.S,out={},W=ms=>new Promise(r=>setTimeout(r,ms));
const start=async(fl,o={})=>{d.vzStart(fl);Object.assign(S.vz,o);d.adv(9);for(let i=0;i<20&&S.st!=='fight';i++){d.adv(3);await W(20)}S.vz.bot.acc=0;S.p[1].lock=1e9;S.ev=[]};
const hit=n=>{for(let i=0;i<n;i++){S.p[0].lock=0;d.answer(0,true,false);d.adv(.45)}};const miss=()=>{S.p[0].lock=0;d.answer(0,false,false,'x');d.adv(3)};const g=()=>{S.p[1].lock=0;d.answer(1,true,false);d.adv(.45);S.p[1].lock=1e9};
const mv=k=>({mv:k,z:[]});
await start(0,mv('kesh'));miss();let back=S.p[0].queue.some(q=>q.back);S.p[0].last={back:1};let h=S.p[1].hp;hit(1);out.kesh=[back,h-S.p[1].hp];
await start(0,mv('bufer'));hit(3);let c=S.p[1].copy;h=S.p[0].hp;g();out.bufer=[c,h-S.p[0].hp,S.p[1].copy];hit(0);S.p[1].copy=15;hit(1);out.bufer.push(S.p[1].copy);
await start(0,mv('drajver'));S.p[1].hp=58;d.adv(2);let u=S.vz.upd,hp=S.p[1].hp;hit(1);out.drajver=[u,hp,S.vz.upd,S.vz.stun>S.gt];
await start(0,mv('faiervol'));g();h=S.p[1].hp;let sh=S.p[1].shield;hit(1);out.faiervol=[sh,h-S.p[1].hp,S.p[1].shield];
await start(0,mv('protokol'));h=S.p[0].hp;g();let a=h-S.p[0].hp;d.adv(4);let b=h-S.p[0].hp;h=S.p[0].hp;g();hit(1);d.adv(4);out.protokol=[a,b,h-S.p[0].hp];
await start(0,mv('kompiliator'));h=S.p[0].hp;miss();out.kompiliator=[h-S.p[0].hp];hit(3);out.kompiliator.push(S.vz.stun>S.gt);
await start(0,mv('server'));g();g();g();out.server=[S.vz.boost];hit(3);out.server.push(S.vz.boost);
await start(0,mv('klaster'));S.p[1].hp=5;hit(1);out.klaster=[S.p[1].hp,S.st,S.vz.node];S.p[1].hp=5;hit(1);out.klaster.push(S.st);
await start(0,{mv:'kursor',z:[]});S.p[0].n=1;let q=S.p[0].q,o=q.o.map(x=>x.x).join();const pn=()=>S.p[0].q.o.map(x=>x.x).join();
d.nextQ(0);S.p[0].n=1;d.nextQ(0);q=S.p[0].q;o=pn();d.adv(1.8);out.kursor=[o!==pn(),S.p[0].hold>S.gt];
await start(0,{mv:'piksel',z:[],perk:'sh'});h=S.p[0].hp;miss();let m1=h-S.p[0].hp;miss();out.perk=[m1,h-S.p[0].hp];
await start(d.vzTopics().length);S.p[1].hp=55;hit(1);out.boss=[S.vz.ph2,d.zone()&&d.zone().ph];d.adv(2);S.t=0.01;await W(700);out.end=S.st;
return out}"""

def vz_open(t, h, gfx="lite"):
    t.ctx.add_init_script(f"localStorage.setItem('dv-gfx','{gfx}')")
    pg = t.page("/infodvobii/#m=vz&" + h); pg.wait_for_function("()=>window.__dv&&__dv.vzTopics().length>2", timeout=20000); pg.set_default_timeout(120000)
    return pg

@scenario("Вежа: у кожному класі 2–9 є обидва семестри, теми, завдання й пояснення; старі набори 5–6 класу ті самі", w=500, h=700)
def _(t):
    pg = vz_open(t, "k=2&s=1")
    r = pg.evaluate("()=>{const d=__dv,o={};for(const k of '23456789')for(const h of '12'){d.cfg.vs=k+'-'+h;const T=d.vzTopics();o[k+h]=[T.length,T.every(x=>(x.z||[]).length>0),T.every(x=>x.qs.length>7),T.map(x=>x.id).join()]}return o}")
    for k, (n, z, q, ids) in r.items():
        t.check(3 <= n <= 10, f"{k[0]} клас, семестр {k[1]}: поверхів {n}"); t.check(z and q, f"{k[0]} клас, семестр {k[1]}: є тема без завдань чи з малою кількістю питань")
    t.check([r[x][0] for x in ("51", "52", "61", "62")] == [7, 7, 9, 9], "набори 5–6 класу змінили розмір: старий прогрес зсунеться")
    for k in "79":
        pg.click(f'[data-vk="{k}"]'); t.check(pg.locator("#vzT li").count() > 4, f"{k} клас: вежа не намалювалась")

@scenario("Вежа 3 класу: від першого поверху до боса справжніми натисканнями, з привалом, ліфтом і розбором", w=500, h=700)
def _(t):
    pg = vz_open(t, "k=3&s=1"); r = pg.evaluate(VZ_FULL); L = " ".join(r["log"])
    t.check("🏆" in L and "привал" in L, f"вежу не пройдено: {r['log']}"); t.check("НЕМАЄ" not in L, f"не вистачає клавіші: {r['log']}")
    t.check("1пом" in r["log"][0], f"після бою немає розбору помилки: {r['log'][0]}"); t.check(r["lifts"] == 4, f"ліфт їхав {r['lifts']} разів замість 4")
    t.check(r["pr"].get("perk") == "tm" and r["pr"]["f"] == 5, f"прогрес чи допомога не збереглись: {r['pr']}"); t.check(not t.errs, f"помилка: {t.errs[:2]}")

@scenario("Вежа: прийом кожного охоронця спрацьовує, і його можна перебити", w=500, h=700)
def _(t):
    pg = vz_open(t, "k=5&s=1"); r = pg.evaluate(VZ_MOVES)
    T = {"kesh": r["kesh"][0] and r["kesh"][1] >= 20, "bufer": r["bufer"][0] > 0 and r["bufer"][2] == 0 and r["bufer"][3] == 0, "drajver": r["drajver"][0] > 0 and r["drajver"][1] > 58 and r["drajver"][2] == 0, "faiervol": r["faiervol"][0] and r["faiervol"][1] < 10,
         "protokol": r["protokol"][1] > r["protokol"][0] >= r["protokol"][2] - 1, "kompiliator": r["kompiliator"] == [12, True], "server": r["server"][0] < 1 and r["server"][1] == 1, "klaster": r["klaster"][0] > 0 and r["klaster"][3] == "ko", "kursor": all(r["kursor"]), "perk": r["perk"] == [0, 6], "boss": r["boss"] == [True, 2]}
    bad = [k for k, v in T.items() if not v]; t.check(not bad, f"не спрацювали: {bad} {r}"); t.check(not t.errs, f"помилка: {t.errs[:2]}")

@scenario("Вежа: старий прогрес 6 класу лишився, поразка показує розбір і не забирає поверх", w=500, h=700)
def _(t):
    t.ctx.add_init_script("if(!localStorage.getItem('dv-vezha'))localStorage.setItem('dv-vezha',JSON.stringify({'6-1|гравець':{f:2,tries:{},miss:{}}}))")
    pg = vz_open(t, "k=6&s=1"); t.check(pg.evaluate("()=>__dv.vzProg().f") == 2, "старий прогрес зник")
    pg.click("#vzGo"); pg.evaluate("async()=>{for(let i=0;i<30&&__dv.S.st!=='fight';i++){__dv.adv(1);await new Promise(r=>setTimeout(r,20))}const S=__dv.S;S.p[0].hp=4;__dv.answer(0,false,false,'не те')}")
    pg.wait_for_selector("#end.on"); t.check(pg.locator(".rv li").count() == 1 and "не те" in pg.locator(".rv .n").inner_text(), "у розборі немає помилки")
    t.check(pg.evaluate("()=>__dv.vzProg().f") == 2 and pg.locator("#vzAg").is_visible(), "поразка зачепила прогрес"); t.check(not t.errs, f"помилка: {t.errs[:2]}")

# --- час роботи в середовищах ---
@scenario("Середовище: перерва в кілька днів не рахується в час роботи й не знімає бал")
def _(t):
    pg = t.page("/seredovyshcha/tablytsi/"); K = pg.evaluate("()=>localStorage.getItem('env-last-tablytsi')?'env-tablytsi-'+JSON.parse(localStorage.getItem('env-last-tablytsi')):null")
    t.check(K, "середовище не записало, який набір відкрито")
    pg.evaluate("K=>{const n=Date.now(),d=5*864e5;const v=JSON.stringify({t0:n-d,tEnd:0,done:{0:1},sub:0,res:null,err:0,lastN:1,lp:n-d+240000});localStorage.setItem(K,v)}", K)
    # переходимо без збереження поточного стану
    pg.context.add_init_script("window.__v=1"); st = pg.evaluate("K=>localStorage.getItem(K)", K)
    p2 = t.ctx.new_page(); p2.on("dialog", lambda d: d.accept()); p2.on("pageerror", lambda e: t.errs.append(str(e)[:160])); pg.close()
    p2.goto(BASE + "/seredovyshcha/tablytsi/", wait_until="load"); p2.evaluate("([K,v])=>localStorage.setItem(K,v)", [K, st]); p2.wait_for_timeout(300)
    p2.clock.install(); p2.reload(wait_until="load"); p2.evaluate("()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close())")
    T = lambda: p2.evaluate("K=>JSON.parse(localStorage.getItem(K)).tm", K)
    p2.mouse.move(300, 300); p2.clock.run_for(12000); a = T(); t.check(240000 <= a <= 262000, f"старий початок: час {a} мс замість близько 4 хв")
    p2.clock.fast_forward("48:00:00"); p2.clock.run_for(15000); b = T(); t.check(b - a < 40000, f"дві доби перерви додали {b - a} мс")
    p2.clock.run_for(400000); c = T(); t.check(c - b < 150000, f"без жодної дії час іде далі: +{c - b} мс")
    p2.mouse.move(320, 330); p2.clock.run_for(30000); d = T(); t.check(15000 <= d - c <= 45000, f"під час роботи час не йде: +{d - c} мс")
    p2.click("#kSubmit"); p2.clock.run_for(1500); b2 = p2.locator("dialog[open] .btn, dialog[open] button").first
    r = p2.evaluate("K=>JSON.parse(localStorage.getItem(K)).res", K); t.check(r and r["timePen"] == 0 and r["T"] < 900000, f"при здачі час знову рахує перерву: {r}")
    row = p2.evaluate("()=>KIT.line('Тест','8-А')"); t.check(row.startswith("v1|") and "|5:" in row or "|4:" in row or "5 хв" in row or "4 хв" in row, f"у рядку журналу не час роботи: {row}")
    t.check(not t.errs, f"помилка: {t.errs[:2]}")

# --- Кібер-фортеця: місії чи вільно, правило дня, викриття шахрая ---
def ft_open(t, k=6):
    pg = t.page(f"/fortetsia/?k={k}"); pg.wait_for_function("()=>window.__fort", timeout=20000); pg.wait_for_selector('#ov button[data-a="free"]', timeout=8000)
    return pg

def ft_walk(pg):
    pg.wait_for_function("()=>window.__fort.obj&&window.__fort.cur", timeout=15000)

@scenario("Кібер-фортеця: на старті вибір «Місії» чи «Вільно», місії як раніше й у фіналі «Спробуй ще»")
def _(t):
    pg = ft_open(t)
    t.check(pg.locator('#ov button[data-a="mis"]').is_visible() and pg.locator('#ov button[data-a="free"]').is_visible(), "немає вибору «Місії» чи «Вільно»")
    pg.click('#ov button[data-a="mis"]'); pg.wait_for_selector('#ov button[data-a="go"]'); pg.click('#ov button[data-a="go"]')
    pg.evaluate("()=>window.__fort.fast()"); ft_walk(pg)
    bad = pg.evaluate("()=>!!window.__fort.cur.bad"); pg.evaluate(f"()=>window.__fort.decide({'true' if bad else 'false'})"); pg.wait_for_timeout(1800)
    t.check(pg.evaluate("()=>window.__fort.hp") == 2, "у місіях помилка не забрала щит")
    for _ in range(12):
        if pg.locator('#ov:not([hidden]) button[data-a="again"]').count(): break
        pg.evaluate("()=>window.__fort.next()"); pg.wait_for_timeout(300)
        if not pg.evaluate("()=>!!window.__fort.cur"): continue
        b = pg.evaluate("()=>!!window.__fort.cur.bad"); pg.evaluate(f"()=>window.__fort.decide({'false' if b else 'true'})"); pg.wait_for_timeout(1700)
    pg.wait_for_selector('#ov:not([hidden]) button[data-a="again"]', timeout=8000)
    t.check("Спробуй ще" in pg.locator('#ov button[data-a="again"]').inner_text(), "у фіналі етапу немає «Спробуй ще»")
    t.check(not t.errs, f"помилка: {t.errs[:2]}")

@scenario("Кібер-фортеця вільно: без життів, без заліку, новий день — нове правило, шахрай стає 3D-карткою")
def _(t):
    pg = ft_open(t)
    pg.evaluate("()=>{window.__glCalls=0;if(window.GL){const o=GL.lv;GL.lv=function(){window.__glCalls++;return o.apply(this,arguments)}}}")
    pg.click('#ov button[data-a="free"]'); pg.wait_for_selector('#ov .rule')
    r1 = pg.locator("#ov .rule b").inner_text()
    q = None
    pg.click('#ov button[data-a="go"]'); ft_walk(pg)
    q = pg.evaluate("()=>window.__fort.queue")
    t.check(len(q) == 8 and sum(1 for m in q if m["bad"] and m["sg"] == "link") >= 2, f"у першому дні мало повідомлень з новим правилом: {q}")
    t.check(all((not m["bad"]) or m["sg"] == "link" for m in q), "у першому дні є правила, яких ще не пояснили")
    wrong = 0; blocked = 0
    for i in range(8):
        pg.wait_for_function("()=>window.__fort.cur&&window.__fort.obj", timeout=15000)
        b = pg.evaluate("()=>!!window.__fort.cur.bad")
        if i < 2: pg.evaluate(f"()=>window.__fort.decide({'true' if b else 'false'})"); wrong += 1
        else:
            pg.evaluate(f"()=>window.__fort.decide({'false' if b else 'true'})")
            if b: blocked += 1
        pg.wait_for_timeout(2300 if b else 1500); pg.evaluate("()=>window.__fort.next()"); pg.wait_for_timeout(300)
        if pg.locator("#ov:not([hidden]) .rule").count() or pg.locator('#ov:not([hidden]) button[data-a="go"]').count(): break
    t.check("∞" in pg.locator("#hp").inner_text(), "у вільному режимі з'явились життя")
    pg.wait_for_selector('#ov:not([hidden]) button[data-a="go"]', timeout=8000)
    t.check("День 2" in pg.locator("#ov h2").inner_text(), "після 8 гінців не почався другий день")
    r2 = pg.locator("#ov .rule b").inner_text() if pg.locator("#ov .rule").count() else ""
    t.check(r2 and r2 != r1, f"другого дня немає нового правила: «{r1}» → «{r2}»")
    F = pg.evaluate("()=>window.__fort.FXC")
    if blocked: t.check(F["unmask"] >= 1 and F["card"] >= 1, f"викритий шахрай не розвернувся чи не став карткою: {F}")
    t.check(pg.evaluate("()=>window.__glCalls||0") == 0, "вільний режим записав результат у залік")
    t.shot(pg, "fort-vilno-den2")
    t.check(not t.errs, f"помилка: {t.errs[:2]}")

@scenario("Кібер-фортеця на телефоні: вибір режиму вміщається, картка викритого шахрая видна", w=390, h=844, touch=True)
def _(t):
    pg = ft_open(t)
    b = pg.locator('#ov button[data-a="free"]').bounding_box(); t.check(b and b["x"] >= 0 and b["x"] + b["width"] <= 390 and b["y"] + b["height"] <= 844, "кнопка «Вільно» не вміщається")
    pg.click('#ov button[data-a="free"]'); pg.click('#ov button[data-a="go"]'); ft_walk(pg)
    fit = pg.evaluate("()=>[...document.querySelectorAll('#card .acts button')].every(b=>b.scrollWidth<=b.clientWidth+1)")
    t.check(fit, "напис на кнопці гінця не вміщається («Розглянути»)")
    for _ in range(8):
        ft_walk(pg)
        if pg.evaluate("()=>!!window.__fort.cur.bad"): break
        pg.evaluate("()=>window.__fort.decide(true)"); pg.wait_for_timeout(1500); pg.evaluate("()=>window.__fort.next()"); pg.wait_for_timeout(300)
    pg.evaluate("()=>window.__fort.decide(false)"); pg.wait_for_timeout(1900)
    t.shot(pg, "fort-kartka-tel")
    t.check(pg.evaluate("()=>window.__fort.FXC.card") >= 1, "картка викритого шахрая не з'явилась")
    t.check(not t.errs, f"помилка: {t.errs[:2]}")

# --- Цифрова ферма: місії чи вільно, листя, автоматика, знімок з облітом ---
def fm_open(t, k=6):
    pg = t.page(f"/ferma/?k={k}"); pg.wait_for_function("()=>window.__ferma", timeout=20000); pg.wait_for_selector('#ov:not([hidden]) button[data-a="free"]', timeout=8000)
    return pg

def fm_day(pg):
    # крок кадру у фермі не більший за 0,05 с, тож без відеокарти (менше 20 кадрів/с) ігровий день триває довше
    pg.wait_for_function("()=>!document.getElementById('nx').disabled", timeout=45000); pg.evaluate("()=>window.__ferma.next()"); pg.wait_for_timeout(200)
    pg.wait_for_function("()=>!document.getElementById('nx').disabled||!document.getElementById('ov').hidden", timeout=45000)

@scenario("Цифрова ферма: на старті «Місії» чи «Вільно», у паростків є листя, місія як раніше")
def _(t):
    pg = fm_open(t)
    t.check(pg.locator('#ov button[data-a="mis"]').is_visible(), "немає вибору «Місії» чи «Вільно»")
    pg.click('#ov button[data-a="mis"]'); pg.wait_for_selector('#ov:not([hidden]) button[data-a="go"]'); pg.click('#ov button[data-a="go"]')
    pg.evaluate("()=>{const st=window.__ferma.st;st.trays[0].crop='goroh';st.trays[0].g=.6;st.trays[1].crop='redys';st.trays[1].g=.9}"); fm_day(pg); pg.wait_for_timeout(1800)
    t.check(pg.evaluate("()=>window.__ferma.leafN") > 100, "у паростків немає листя")
    t.check(not pg.evaluate("()=>window.__ferma.isFree") and "Місія 1" in pg.evaluate("()=>document.querySelector('#tkind').textContent"), "місія не почалась")
    t.check(not t.errs, f"помилка: {t.errs[:2]}")

@scenario("Цифрова ферма вільно: без місій і заліку, за врожаї відкривається автополив, камера облітає ферму й знімок іде в рюкзак")
def _(t):
    pg = fm_open(t)
    pg.evaluate("()=>{window.__glCalls=0;if(window.GL){const o=GL.lv;GL.lv=function(){window.__glCalls++;return o.apply(this,arguments)}}}")
    pg.click('#ov button[data-a="free"]'); pg.wait_for_selector('#ov:not([hidden]) button[data-a="go"]'); pg.click('#ov button[data-a="go"]')
    t.check(pg.evaluate("()=>window.__ferma.isFree") and "вільно" in pg.locator("#tgoal").inner_text(), "вільний режим не почався")
    pg.evaluate("()=>{const st=window.__ferma.st;st.trays.forEach((x,i)=>{x.crop=i%2?'redys':'goroh';x.g=1.02;x.h=100;x.m=60})}")
    pg.locator('#tabs [data-t="pult"]').click(); pg.locator("#body [data-a=harvall]").click(); pg.wait_for_timeout(300)
    t.check(pg.evaluate("()=>window.__ferma.harvested") >= 2, "урожай не зібрався")
    fm_day(pg); pg.wait_for_selector('#ov:not([hidden]) button[data-a="photo"]', timeout=8000)
    t.check("Автополив" in pg.locator("#ov h2").inner_text(), "автополив не відкрився після 2 врожаїв")
    t.check("water" in pg.evaluate("()=>window.__ferma.autoOn"), "автополив не ввімкнувся")
    pg.click('#ov button[data-a="photo"]'); pg.wait_for_function("()=>window.__ferma.FXF.photo>=1", timeout=75000)  # без відеокарти обліт іде повільніше
    t.check(pg.evaluate("()=>window.__ferma.FXF.fly") >= 1, "камера не облетіла ферму")
    pg.wait_for_timeout(600)
    n = pg.evaluate("()=>SKR.list().then(a=>a.filter(r=>r.from==='ferma').length)")
    t.check(n >= 1, "знімок ферми не потрапив у рюкзак")
    pg.evaluate("()=>{const st=window.__ferma.st;st.trays[0].m=20;st.trays[0].crop='goroh';st.trays[0].g=.3}")
    fm_day(pg)
    t.check(pg.evaluate("()=>window.__ferma.st.trays[0].m") > 20, "автополив не полив сухий лоток")
    for _ in range(3): fm_day(pg)
    t.check(pg.evaluate("()=>window.__ferma.isFree") and pg.locator('#ov:not([hidden]) button[data-a="again"]').count() == 0, "вільний режим закінчився сам")
    t.check(len(pg.evaluate("()=>window.__ferma.autoOn")) >= 2, "за 6 врожаїв не відкрився розумний вентилятор")
    t.check(pg.evaluate("()=>window.__glCalls||0") == 0, "вільний режим записав результат у залік")
    t.shot(pg, "ferma-vilno")
    t.check(not t.errs, f"помилка: {t.errs[:2]}")

@scenario("Цифрова ферма на телефоні: вибір режиму вміщається, у кінці місії «Спробуй ще» і знімок", w=390, h=844, touch=True)
def _(t):
    pg = fm_open(t)
    b = pg.locator('#ov button[data-a="free"]').bounding_box(); t.check(b and b["x"] >= 0 and b["x"] + b["width"] <= 390 and b["y"] + b["height"] <= 844, "кнопка «Вільно» не вміщається")
    pg.click('#ov button[data-a="mis"]'); pg.wait_for_selector('#ov:not([hidden]) button[data-a="go"]'); pg.click('#ov button[data-a="go"]')
    pg.evaluate("()=>{const st=window.__ferma.st;st.trays[0].crop='goroh';st.trays[0].g=1.02;st.trays[1].crop='redys';st.trays[1].g=1.02}")
    pg.locator('#tabs [data-t="pult"]').click(); pg.locator("#body [data-a=harvall]").click(); pg.wait_for_selector('#ov:not([hidden]) button[data-a="again"]', timeout=8000)
    t.check("Спробуй ще" in pg.locator('#ov button[data-a="again"]').inner_text() and pg.locator('#ov button[data-a="photo"]').count() == 1, "у кінці місії немає «Спробуй ще» чи знімка")
    t.shot(pg, "ferma-finish-tel")
    t.check(not t.errs, f"помилка: {t.errs[:2]}")

KOS_ROUTE = """()=>{ const M=__kos.M, [r0,c0,d0]=__kos.pos, D=[[-1,0],[0,1],[1,0],[0,-1]];
 const left=M.crystals.filter((q,i)=>true); let r=r0,c=c0,d=d0; const cmds=[]; const got=new Set();
 const visible=()=>M.crystals.map((q,i)=>i).filter(i=>!got.has(i));
 for(let k=0;k<6;k++){ const tg=visible(); if(!tg.length) break; // BFS
  const key=(a,b)=>a+","+b, prev={}, q=[[r,c]]; prev[key(r,c)]=null; let hit=null;
  while(q.length){ const [a,b]=q.shift(); const i=tg.find(j=>M.crystals[j][0]===a&&M.crystals[j][1]===b); if(i!=null&&(a!==r||b!==c)){hit=[a,b,i];break;}
   for(const [x,y] of D){ const A=a+x,B=b+y; if(A<0||B<0||A>=M.H||B>=M.W||M.g[A][B]==="#"||key(A,B) in prev) continue; prev[key(A,B)]=[a,b]; q.push([A,B]); } }
  if(!hit) break; const path=[]; let cur=[hit[0],hit[1]]; while(cur){ path.unshift(cur); cur=prev[key(cur[0],cur[1])]; }
  for(let j=1;j<path.length;j++){ const dr=path[j][0]-path[j-1][0], dc=path[j][1]-path[j-1][1]; const nd=D.findIndex(v=>v[0]===dr&&v[1]===dc);
   const t=(nd-d+4)%4; if(t===1) cmds.push("R"); else if(t===3) cmds.push("L"); else if(t===2) cmds.push("R","R"); d=nd; cmds.push("F"); }
  r=hit[0]; c=hit[1]; got.add(hit[2]); M.crystals.forEach((q,i)=>{ if(q[0]===r&&q[1]===c) got.add(i); }); }
 return cmds; }"""

def kos_open(t, k=4):
    pg = t.page(f"/kosmos/?k={k}"); pg.wait_for_function("()=>window.__kos", timeout=20000); pg.wait_for_selector('#ov:not([hidden]) button[data-a="free"]', timeout=8000)
    return pg

@scenario("Космодиспетчер: на старті «Місії» чи «Вільно», камера їде за ровером, у фіналі злітає ракета, три результати й «Спробуй ще»")
def _(t):
    pg = kos_open(t, 3)
    t.check(pg.locator('#ov button[data-a="mis"]').is_visible(), "немає вибору «Місії» чи «Вільно»")
    pg.click('#ov button[data-a="mis"]'); pg.wait_for_timeout(300)
    t.check(not pg.evaluate("()=>__kos.free") and "Рівень 1" in pg.locator("#tkind").text_content(), "місія не почалась")
    pg.evaluate("()=>{__kos.load(0);__kos.solve();}"); pg.click("#go")
    pg.wait_for_function("()=>__kos.folK>.5", timeout=8000)
    pg.wait_for_function("()=>__kos.dust>0", timeout=8000, polling=50)
    pg.wait_for_function("()=>__kos.rocketY>3", timeout=40000, polling=50)
    pg.wait_for_selector('#ov:not([hidden]) button[data-a="again"]', timeout=40000)
    t.check(pg.locator("#ov .sc3 > div").count() == 3, "у фіналі немає трьох результатів")
    txt = pg.locator("#ov .sc3").inner_text()
    t.check("найкоротша" in txt and "ровера" in txt and "час" in txt, "результати не підписані: " + txt[:80])
    t.check("Спробуй ще" in pg.locator('#ov button[data-a="again"]').inner_text(), "немає «Спробуй ще»")
    t.shot(pg, "kosmos-finish")
    pg.click('#ov button[data-a="again"]'); pg.wait_for_timeout(500)
    t.check(abs(pg.evaluate("()=>__kos.rocketY")) < .01, "ракета не повернулась на місце")
    pg.click("#go"); pg.evaluate("()=>__kos.fast()"); pg.wait_for_selector('#ov:not([hidden]) .sc3', timeout=40000)
    t.check("рекорд" in pg.locator("#ov .sc3").inner_text(), "другий раз не показано рекорд")
    t.check(not t.errs, f"помилка: {t.errs[:2]}")

@scenario("Космодиспетчер: за всі 10 рівнів класу в рюкзак іде трофей «Золотий марсохід», за 9 — ні")
def _(t):
    pg = t.page("/kosmos/?k=5")
    pg.evaluate("()=>localStorage.setItem('kos-save',JSON.stringify({5:[3,2,3,1,3,3,2,3,3]}))"); pg.reload(wait_until="load")
    pg.wait_for_function("()=>window.TROF"); pg.wait_for_timeout(4500)
    t.check(pg.locator(".trof-w").count() == 0 and not pg.evaluate("()=>TROF.got().kosmos"), "трофей видано за 9 рівнів")
    pg.evaluate("()=>localStorage.setItem('kos-save',JSON.stringify({5:[3,2,3,1,3,3,2,3,3,2]}))")
    pg.wait_for_selector(".trof-w", timeout=20000)
    t.check("Золотий марсохід" in pg.locator(".trof-w").inner_text(), "не те вікно трофея")
    n = pg.evaluate("()=>SKR.list({kind:'item'}).then(a=>a.filter(r=>r.trophy==='kosmos').length)")
    t.check(n == 1, f"трофеїв у рюкзаку: {n}")
    t.shot(pg, "kosmos-trofei"); pg.click(".trof-w button")
    pg.reload(wait_until="load"); pg.wait_for_function("()=>window.TROF"); pg.wait_for_timeout(4500)
    t.check(pg.locator(".trof-w").count() == 0, "трофей видано вдруге")
    pg.goto(pg.url.split("/kosmos/")[0] + "/skrynia/", wait_until="load"); pg.wait_for_function("()=>window.TROF")
    pg.evaluate("()=>TROF.open('kosmos')"); pg.wait_for_selector("#trofBig[open]")
    t.check("Золотий марсохід" in pg.locator("#trofBig").inner_text() and pg.locator("#trofBig li a").count() >= 5, "на великій картці немає опису чи місць, де застосувати")
    pg.wait_for_timeout(500); t.shot(pg, "kosmos-trofei-kartka")
    t.check(not t.errs, f"помилка: {t.errs[:2]}")

@scenario("Космодиспетчер вільно: відкрита планета без рівнів і заліку, ровер їде далі з того самого місця")
def _(t):
    pg = kos_open(t, 4)
    pg.evaluate("()=>{window.__glCalls=0;if(window.GL){const o=GL.lv;GL.lv=function(){window.__glCalls++;return o.apply(this,arguments)}}}")
    pg.click('#ov button[data-a="free"]'); pg.wait_for_timeout(600)
    t.check(pg.evaluate("()=>__kos.free") and "Вільно" in pg.locator("#tkind").text_content() and pg.evaluate("()=>__kos.gemsLeft") == 4, "вільний режим не почався")
    cmds = pg.evaluate(KOS_ROUTE); half = cmds[:max(1, len(cmds)//2)]
    pg.evaluate("(x)=>__kos.prog(x)", " ".join(half)); pg.evaluate("()=>__kos.fast()"); pg.click("#go")
    pg.wait_for_function("()=>!__kos.running", timeout=40000); pg.wait_for_timeout(200)
    p1 = pg.evaluate("()=>__kos.pos"); left = pg.evaluate("()=>__kos.gemsLeft")
    t.check(pg.locator("#ov").is_hidden() and left < 4, "після першої програми немає кристалів або вискочило вікно")
    pg.click("#stop"); pg.wait_for_timeout(200)
    t.check(pg.evaluate("()=>__kos.pos") == p1 and pg.evaluate("()=>__kos.gemsLeft") == left, "⏹ скинув ровер і кристали сектора")
    pg.evaluate("(x)=>__kos.prog(x)", " ".join(pg.evaluate(KOS_ROUTE))); pg.click("#go")
    pg.wait_for_selector('#ov:not([hidden]) button[data-a="next"]', timeout=40000)
    t.check("досліджено" in pg.locator("#ov h2").inner_text() and pg.locator("#ov .sc3 > div").count() == 3, "сектор не завершився з трьома результатами")
    t.check(pg.evaluate("()=>__kos.FR.gems") >= 4, "кристали не порахувались")
    pg.click('#ov button[data-a="next"]'); pg.wait_for_timeout(500)
    t.check(pg.evaluate("()=>__kos.free") and pg.evaluate("()=>__kos.gemsLeft") == 4 and "сектор 2" in pg.locator("#tkind").text_content(), "новий сектор не відкрився")
    t.check(pg.evaluate("()=>window.__glCalls||0") == 0, "вільний режим записав результат у залік")
    pg.click("#lvb"); pg.wait_for_selector('#ov:not([hidden]) button[data-l="0"]'); pg.click('#ov button[data-l="0"]'); pg.wait_for_timeout(300)
    t.check(not pg.evaluate("()=>__kos.free"), "з мапи рівнів не вийшло повернутись до місій")
    t.shot(pg, "kosmos-vilno")
    t.check(not t.errs, f"помилка: {t.errs[:2]}")

@scenario("Космодиспетчер на телефоні: вибір режиму й три результати вміщаються", w=390, h=844, touch=True)
def _(t):
    pg = kos_open(t, 3)
    b = pg.locator('#ov button[data-a="free"]').bounding_box(); t.check(b and b["x"] >= 0 and b["x"] + b["width"] <= 390 and b["y"] + b["height"] <= 844, "кнопка «Вільно» не вміщається")
    pg.click('#ov button[data-a="mis"]'); pg.evaluate("()=>{__kos.load(0);__kos.solve();__kos.fast()}"); pg.click("#go")
    pg.wait_for_selector('#ov:not([hidden]) .sc3', timeout=40000)
    for i in range(3):
        bb = pg.locator("#ov .sc3 > div").nth(i).bounding_box(); t.check(bb and bb["x"] >= 0 and bb["x"] + bb["width"] <= 390, f"результат {i+1} не вміщається")
    bb = pg.locator('#ov button[data-a="again"]').bounding_box(); t.check(bb and bb["y"] + bb["height"] <= 844, "«Спробуй ще» за краєм екрана")
    t.shot(pg, "kosmos-finish-tel")
    t.check(not t.errs, f"помилка: {t.errs[:2]}")

# --- 🏝️ острови 2–4 класів ---
OSTR = {2: "/a/N8nWk6s9qJxtMWec8NqHsV/", 3: "/a/Uwp87XtSAtqkAf14gCRYmR/", 4: "/a/6Y1an4szqVVtwZXv39sRtr/"}
OST_ALL = {2: 34, 3: 30, 4: 29}

def ost_passed(pg, k, ns):
    """острови, які клас уже пройшов на цьому комп'ютері (те саме, що пише рушій уроку)"""
    pg.evaluate("([k,ns])=>ns.forEach(n=>localStorage.setItem('g2:'+k+'-T'+String(n).padStart(2,'0'),JSON.stringify({done:[0,1,2,3,4],got:3})))", [k, list(ns)])

def ost_finish(pg, boss=True):
    """урок до фінальної зупинки: усі завдання вже зроблено, лишився міні-бос"""
    pg.evaluate("()=>localStorage.setItem('g2:'+window.G.id,JSON.stringify({done:window.G.stages.map((_,i)=>i),got:3}))")
    pg.reload(wait_until="load"); pg.wait_for_timeout(500)
    pg.evaluate("()=>document.getElementById('go').click()"); pg.wait_for_timeout(300)
    pg.evaluate("()=>[...document.querySelectorAll('button.stop')].pop().click()"); pg.wait_for_timeout(400)
    if not boss:
        pg.locator("#islpBoss .skip").click()
    for _ in range(14 if boss else 0):
        if not pg.locator("#islpBoss").count(): break
        a = pg.evaluate("()=>(document.getElementById('islpBoss')||{}).__a||''").strip()
        for b in pg.locator("#islpBoss .op button:not(.ok):not(.no)").all():
            if a and b.inner_text().strip() == a: b.click(); break
        pg.wait_for_timeout(700)
    pg.wait_for_selector("#ostFin", timeout=9000)

def ost_ok(pg, wait=0):
    """закрити святкові вікна, повернути їхні тексти; wait — скільки мс чекати на перше вікно, якщо воно має бути"""
    out = []
    if wait:
        try: pg.wait_for_selector(".trof-c", timeout=wait)
        except Exception: pass
    pg.wait_for_timeout(600)
    while pg.locator(".trof-c").count():
        out.append(pg.locator(".trof-c").first.inner_text()); pg.locator(".trof-c button").first.click(); pg.wait_for_timeout(1500)   # наступне вікно трофея будує 3D, на слабкому ПК це до секунди
    return out

OST_ITEMS = "async()=>(await SKR.list({})).filter(r=>r.ost||r.trophy).map(r=>[r.ost||r.trophy,r.name,r.kind,r.id])"

@scenario("Острови: коди й розділи в рюкзаку ті самі, що на картах року")
def _(t):
    pg = t.page("/skrynia/")
    bad = pg.evaluate("""async()=>{const c=await(await fetch('/site/codes.json')).json(),b=[];for(const k of [2,3,4]){const d=OST.data[k];d.c.forEach((x,i)=>{const u=d.u+'t'+String(i+1).padStart(2,'0')+'.html';if(c[x]!==u)b.push(x+' → '+c[x])});
      const h=await(await fetch(d.u)).text(),t=d.s.flatMap(s=>s[2]);t.forEach(x=>{if(!h.includes(JSON.stringify(x)))b.push(k+': '+x)})}
      for(const u of Object.values(OST.gold).map(g=>g.u).concat(Object.values(OST.task).map(t=>t[2]))){const r=await fetch(u);if(!r.ok)b.push(u)}return b}""")
    t.check(not bad, f"не сходиться: {bad[:3]}")
    n = pg.evaluate("()=>[2,3,4].map(k=>OST.data[k].c.length)"); t.check(n == list(OST_ALL.values()), f"островів {n}")

@scenario("Острів: після міні-боса є наліпка, XP і куди йти далі; повтор не додає XP двічі")
def _(t):
    pg = t.page(OSTR[2] + "t06.html"); ost_finish(pg)
    tx = pg.locator("#ostFin").inner_text()
    t.check("Наліпка острова 6 у рюкзаку" in tx and "+25 XP" in tx, f"немає наліпки чи XP: {tx[:120]}")
    t.check("Двигун: 1 з 6" in tx, "не видно, скільки лишилось до частини корабля")
    nx = pg.locator('#ostFin [data-g="shliakh"]').get_attribute("href"); t.check("mouse" in nx, f"«Далі» не веде до практики теми: {nx}")
    xp = pg.evaluate("()=>XP.get().t"); ost_finish(pg)
    t.check("вже у рюкзаку" in pg.locator("#ostFin").inner_text() and pg.evaluate("()=>JSON.parse(localStorage.getItem('ih-xp')).t") == xp, "повтор острова дав XP ще раз")
    pg.locator("#ostFin [data-kod]").click(); pg.wait_for_timeout(500)
    t.check(pg.locator(".ost-n").inner_text() == "2127" and pg.locator("#ostQ svg").count() == 1, "немає коду чи QR для учнів")
    t.check(not t.errs, f"помилка: {t.errs[:2]}")

@scenario("Острови: останній острів розділу дає частину в рюкзак, практична робить її золотою")
def _(t):
    pg = t.page(OSTR[2] + "t05.html"); ost_passed(pg, 2, range(1, 5)); pg.goto(BASE + OSTR[2], wait_until="load"); pg.wait_for_timeout(1500); ost_ok(pg)
    pg.goto(BASE + OSTR[2] + "t05.html", wait_until="load"); ost_finish(pg, boss=False)
    w = ost_ok(pg, 12000); t.check(len(w) == 1 and "Маяк" in w[0] and "Скарб розділу" in w[0], f"немає вікна зі скарбом: {w}")
    a = pg.evaluate(OST_ITEMS); t.check([x[:3] for x in a] == [["2-1", "Маяк", "item"]], f"у рюкзаку не те: {a}")
    href = pg.locator('#ostFin [data-g="shliakh"]').get_attribute("href"); t.check("UMukCvheYSdxz776hdsp4J" in href, "після розділу не ведемо до практичної")
    pg.goto(BASE + href, wait_until="load"); pg.wait_for_timeout(600)
    pg.evaluate("()=>localStorage.setItem('prak-p2-1',JSON.stringify({t1:3,t2:2,t3:3,t4:3,t5:1}))")
    w = ost_ok(pg, 12000); t.check(len(w) == 1 and "Золота частина" in w[0], f"після практичної частина не стала золотою: {w}")
    b = pg.evaluate(OST_ITEMS); t.check(len(b) == 1 and b[0][3] == a[0][3] and "✨" in b[0][1], f"золота частина не замінила звичайну: {b}")
    t.check(not t.errs, f"помилка: {t.errs[:2]}")

@scenario("Острови: пройдене раніше зараховується, а «Ще раз» нічого не забирає")
def _(t):
    pg = t.page(OSTR[3]); ost_passed(pg, 3, range(1, 7)); pg.reload(wait_until="load")
    w = ost_ok(pg, 12000); t.check(len(w) == 1 and "Поштова ракета Тимка" in w[0], f"два розділи мали дати одне вікно: {w}")
    t.check(pg.locator(".ost-tr.ok").count() == 2 and pg.locator("#ybp").inner_text() == "6 / 30", "на карті не видно зібраних частин")
    pg.evaluate("()=>localStorage.setItem('g2:3-T02',JSON.stringify({done:[],got:0}))"); pg.reload(wait_until="load"); pg.wait_for_timeout(1500)
    t.check(pg.locator("#ybp").inner_text() == "6 / 30" and not pg.locator(".trof-c").count(), "після «Ще раз» острів зник або вікно показалось удруге")
    t.check(not t.errs, f"помилка: {t.errs[:2]}")

@scenario("Острови: код уроку в рюкзаку дає наліпку раз, чужий код пояснює помилку")
def _(t):
    pg = t.page("/skrynia/#ostrovy")
    def put(c): pg.fill("#osK", c); pg.click("#osF button"); pg.wait_for_timeout(500); return pg.locator("#osM").inner_text()
    m = put("2123"); t.check("Наліпка твоя: острів 2" in m and "+5 XP" in m, f"код не дав наліпки: {m}")
    m = put("2123"); t.check("вже в тебе" in m and "XP" not in m, f"той самий код дав ще раз: {m}")
    m = put("5118"); t.check("Такого коду острова немає" in m, f"чужий код: {m}")
    for c in ("2122", "2124", "2125"): put(c)
    pg.goto(BASE + "/skrynia/?kod=2126", wait_until="load")
    w = ost_ok(pg, 12000); t.check(len(w) == 1 and "Маяк" in w[0], f"п'ять кодів розділу не дали частину: {w}")
    t.check(pg.locator("#osP .ost-st.on").count() == 5 and pg.locator("#osP .ost-s.ok").count() == 1 and pg.locator('#g [data-id]').count() == 1, "полиця чи інвентар не оновились")
    t.check(not t.errs, f"помилка: {t.errs[:2]}")

@scenario("Острови: усі частини складаються в трофей року")
def _(t):
    pg = t.page(OSTR[4]); ost_passed(pg, 4, range(1, 30)); pg.evaluate("()=>localStorage.setItem('env-roboarena-a4',JSON.stringify({done:{a:1},res:{n:4,tot:4}}))"); pg.reload(wait_until="load")
    w = ost_ok(pg, 12000); t.check(len(w) == 2 and "Робот-хранитель музею" in w[1] and "Легендарний трофей" in w[1], f"трофея року немає: {w}")
    a = pg.evaluate(OST_ITEMS); t.check(sorted(x[0] for x in a) == ["4-1", "4-2", "4-3", "4-4", "robotmuz"], f"у рюкзаку: {a}")
    t.check(pg.locator(".ost-tr.gd").count() == 1, "серце-плата не золота після РобоАрени")
    t.check(not t.errs, f"помилка: {t.errs[:2]}")

OST_HERO = """async()=>{const c=document.createElement('canvas');c.width=200;c.height=320;const x=c.getContext('2d');x.fillStyle='#ff922b';x.beginPath();x.arc(100,80,70,0,7);x.fill();x.fillStyle='#7048e8';x.fillRect(50,150,100,160);return SKR.put({kind:'hero',name:'Лис',img:c,from:'barvynka'})}"""

@scenario("Острови: свій герой іде картою до вибраного острова; поворот екрана урок не відкриває")
def _(t):
    pg = t.page("/skrynia/"); pg.evaluate(OST_HERO); pg.goto(BASE + OSTR[2], wait_until="load"); pg.wait_for_timeout(1200)
    t.check(pg.locator("#ostH").count() == 0 and pg.locator("#bot").is_visible(), "герой з'явився на карті без вибору учня")
    pg.click("#ostHb"); pg.wait_for_timeout(500); pg.locator(".skr-sl[data-id]").first.click(); pg.wait_for_timeout(300)
    b = pg.locator(".skr-card button:has-text('Взяти')")
    if b.count(): b.first.click()
    pg.wait_for_selector("#ostH"); pg.wait_for_timeout(300)
    x0 = pg.locator("#ostH").bounding_box()["x"]; pg.set_viewport_size({"width": 1100, "height": 760}); pg.wait_for_timeout(700)
    t.check(pg.url.endswith(OSTR[2]), "зміна розміру вікна сама відкрила урок")
    pg.locator(".il").nth(3).click(force=True); pg.wait_for_timeout(700)
    t.check(pg.locator("#ostH").bounding_box()["x"] > x0 + 100, "герой не побіг до острова"); pg.wait_for_url("**/t04.html", timeout=5000)
    pg.goto(BASE + OSTR[2], wait_until="load"); pg.wait_for_timeout(1200); t.check(pg.locator("#ostH").count() == 1, "герой не лишився на карті")
    pg.click("#ostT"); pg.click("[data-ph]"); pg.wait_for_timeout(300); t.check(pg.locator("#ostH").count() == 0 and pg.locator("#bot").is_visible(), "Піксик не повернувся")
    t.check(not t.errs, f"помилка: {t.errs[:2]}")

@scenario("«Новий учень»: острови, наліпки й практичні йдуть у файл і повертаються з нього")
def _(t):
    pg = t.page(OSTR[2]); ost_passed(pg, 2, range(1, 6)); pg.evaluate("()=>{localStorage.setItem('prak-p2-1',JSON.stringify({t1:3,t2:2,t3:3,t4:3,t5:1,name:'Оля'}));localStorage.setItem('g2log:2-T01','[]')}")
    pg.goto(BASE + "/skrynia/", wait_until="load"); ost_ok(pg, 12000)
    with pg.expect_download() as d:
        pg.evaluate("()=>{SKR.newPupil()}"); pg.click("#skrNP")
    f = os.path.join(tempfile.mkdtemp(), "r.zip"); d.value.save_as(f); pg.wait_for_timeout(3500)
    left = pg.evaluate("()=>Object.keys(localStorage).filter(k=>/^(g2:|isl-|prak-|u-badges)/.test(k)&&localStorage.getItem(k).length>30)")
    t.check(not left and not pg.evaluate(OST_ITEMS), f"наступний учень бачить чужі острови: {left}")
    t.check(pg.evaluate("()=>localStorage.getItem('g2log:2-T01')") == "[]", "стерлась статистика вчителя")
    pg.set_input_files("#fz", f); pg.wait_for_timeout(1800); pg.reload(wait_until="load"); pg.wait_for_timeout(1500)
    a = pg.evaluate(OST_ITEMS); t.check([x[:2] for x in a] == [["2-1", "Маяк ✨"]], f"частина не повернулась одна: {a}")
    t.check(pg.evaluate("()=>Object.keys(OST.state().s).length") == 5 and not pg.locator(".trof-c").count(), "наліпки не повернулись або вікно показалось удруге")
    t.check(not t.errs, f"помилка: {t.errs[:2]}")

@scenario("Телефон: фінал острова, карта й полиця вміщаються", w=390, h=844, touch=True)
def _(t):
    pg = t.page(OSTR[3] + "t13.html"); ost_finish(pg, boss=False)
    wide = "()=>[...document.querySelectorAll('#fin *,#ostBar *,.ost-tr,#ostrovy *')].filter(e=>{const r=e.getBoundingClientRect();return r.width&&(r.right>innerWidth+3||r.left<-14)}).map(e=>e.tagName+'.'+e.className).slice(0,4)"
    w = pg.evaluate(wide); t.check(not w, f"фінал не вміщається: {w}")
    b = pg.locator('#ostFin [data-g="shliakh"]').bounding_box(); t.check(b and b["y"] + b["height"] <= 844, "«Далі» нижче екрана")
    pg.goto(BASE + OSTR[3], wait_until="load"); pg.wait_for_timeout(1500); ost_ok(pg); w = pg.evaluate(wide); t.check(not w, f"карта не вміщається: {w}")
    pg.goto(BASE + "/skrynia/?k=3#ostrovy", wait_until="load"); pg.wait_for_timeout(1200); w = pg.evaluate(wide); t.check(not w and pg.locator("#osP .ost-st.on").count() == 1, f"полиця не вміщається: {w}")
    t.check(not t.errs, f"помилка: {t.errs[:2]}")

OST_LAY = """()=>{const B=e=>{const r=e.getBoundingClientRect();return{l:r.left,t:r.top,r:r.right,b:r.bottom,w:r.width}},hit=(a,b)=>a.w&&b.w&&a.l<b.r-1&&b.l<a.r-1&&a.t<b.b-1&&b.t<a.b-1,bad=[];
 const u=B(document.querySelector('section.uis')),name=e=>e.id||e.className||e.tagName;
 for(const e of document.querySelectorAll('header,.arch,#card'))if(hit(u,B(e))){bad.push('панель під «'+name(e)+'»');break}
 const s=document.getElementById('uSpeak');if(s)for(const e of document.querySelectorAll('#card .t,#card .go'))if(hit(B(s),B(e)))bad.push('«Прочитати» на «'+e.textContent.trim().slice(0,30)+'»');return bad}"""

@scenario("Карти 2–4 класів: панель «Про цей матеріал» не лежить під островами, «Прочитати» не закриває тему")
def _(t):
    for k, u in OSTR.items():
        for w, h in ((1440, 813), (1366, 768), (1920, 1080), (1024, 768)):
            pg = t.ctx.new_page(); pg.set_viewport_size({"width": w, "height": h})
            # повільний інтернет: сторінка вже видна, а повне завантаження ще не настало
            pg.route("**/site/app.js*", lambda r: r.abort())
            pg.goto(BASE + u, wait_until="domcontentloaded"); pg.wait_for_selector(".il")
            bad = pg.evaluate(OST_LAY); t.check(not bad, f"{k} клас {w}×{h}, до повного завантаження: {bad}"); pg.close()
        pg = t.page(u); pg.set_viewport_size({"width": 1366, "height": 768}); pg.wait_for_selector("#uSpeak", state="attached"); pg.wait_for_timeout(700)
        for w, h in ((1366, 768), (1440, 813), (1920, 1080), (1024, 768)):
            pg.set_viewport_size({"width": w, "height": h}); pg.wait_for_timeout(350)
            bad = pg.evaluate(OST_LAY); t.check(not bad, f"{k} клас {w}×{h}, після зміни вікна: {bad}")
        pg.mouse.move(700, 400); pg.mouse.wheel(0, 900); pg.wait_for_timeout(500)
        t.check(pg.locator("section.uis summary").is_visible() and pg.evaluate("()=>document.querySelector('section.uis summary').getBoundingClientRect().bottom<=innerHeight"), f"{k} клас: до панелі не можна прокрутити")
        pg.close()

@scenario("Карти 2–4 класів на телефоні: панель нижче карти, «Прочитати» не закриває тему", w=390, h=844, touch=True)
def _(t):
    for k, u in OSTR.items():
        pg = t.page(u); pg.wait_for_selector("#uSpeak", state="attached"); pg.wait_for_timeout(700)
        for y in ("0", "document.querySelector('#card').getBoundingClientRect().bottom+scrollY-innerHeight+6"):
            pg.evaluate("()=>scrollTo(0," + y + ")"); pg.wait_for_timeout(250)
            bad = pg.evaluate(OST_LAY); t.check(not bad, f"{k} клас, прокрутка {y[:12]}: {bad}")
        pg.close()

# --- 📥 річ із рюкзака справді стає в середовищі (25.12.2026: кнопка сховалась у нижній вкладці, меню давало лише мультики) ---
BAG_SEED = """async()=>{const need=(s,g)=>window[g]?0:new Promise((r,j)=>{const e=document.createElement('script');e.src=s;e.onload=r;e.onerror=j;document.head.append(e)});
 await need('/site/syla.js','SYLA');await need('/site/skrynia.js','SKR');await need('/site/trofei.js','TROF');
 const cv=(w,h,c)=>{const q=document.createElement('canvas');q.width=w;q.height=h;const x=q.getContext('2d');x.fillStyle=c;x.beginPath();x.ellipse(w/2,h/2,w*.38,h*.45,0,0,7);x.fill();return q};
 await SKR.put({kind:'hero',name:'Фіолет',from:'barvynka',img:cv(300,420,'#7048e8')});await SKR.put({kind:'item',name:'Монета',from:'barvynka',img:cv(300,300,'#f59f00')});
 await SKR.put({kind:'bg',name:'Лука',from:'barvynka',img:cv(960,540,'#51cf66')});localStorage.setItem('trofei',JSON.stringify({fririder:1,kosmos:2}));await TROF.put('fririder')}"""

def bag_take(t, pg, name, menu=True, trof=False):
    """учень: 🎒 → «Взяти» → річ → «📥 Взяти»; кнопка «Взяти» має бути на екрані без прокручування"""
    if menu:
        pg.click("#kSkrB"); pg.wait_for_timeout(300); pg.click("[data-m=take]")
    pg.wait_for_timeout(600)
    if trof:
        pg.click(".skr-tabs [data-k=trof]"); pg.wait_for_timeout(400)
    pg.locator(f'.skr-sl:has-text("{name}")').first.click(); pg.wait_for_timeout(500)
    t.check(pg.evaluate("()=>{const b=document.querySelector('[data-take]'),r=b.getBoundingClientRect();return document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)===b}"), f"«Взяти» для «{name}» не видно без прокручування")
    pg.click("[data-take]"); pg.wait_for_timeout(1200)

@scenario("МультСтудія на телефоні: герой, предмет, фон і трофей беруться з рюкзака на сцену", w=393, h=780, touch=True)
def _(t):
    pg = t.page("/seredovyshcha/multstudiia/?set="); pg.evaluate(BAG_SEED)
    t.check(pg.locator("#addS").is_visible(), "немає «З рюкзака» поруч із «Додати героя»")
    for n in ("Фіолет", "Монета", "Лука"):
        bag_take(t, pg, n)
    t.check(pg.evaluate("()=>__MS.D.actors.length===2&&/^my/.test(__MS.D.bg)"), "герой, предмет чи фон не стали на сцену")
    pg.click("#addS"); bag_take(t, pg, "Шолом", menu=False, trof=True)
    pg.click("#addS"); bag_take(t, pg, "марсохід", menu=False, trof=True)  # здобутий, але вилучений із рюкзака
    pg.wait_for_function("()=>[2,3].every(i=>__MS.rig(i).trof)", timeout=8000)
    pg.wait_for_timeout(1500); pg.reload(wait_until="load"); pg.wait_for_timeout(2500)
    t.check(pg.evaluate("()=>__MS.D.actors.length===4&&__MS.D.heroes.filter(h=>h.trof).length===2"), "речі зникли після перезавантаження")
    t.check(not t.errs, f"помилка: {t.errs[:2]}")

@scenario("Картинка з рюкзака стає в документ, на слайд і на постер", w=393, h=780, touch=True)
def _(t):
    pg = t.page("/seredovyshcha/dokument/?set="); pg.evaluate(BAG_SEED); pg.close()
    for env, sel in (("dokument", "#doc img[alt='Фіолет']"), ("prezentatsiia", "#app img[alt='Фіолет']"), ("dyzain", "#app image"), ("vektor", "#app image")):
        pg = t.page(f"/seredovyshcha/{env}/?set="); n = pg.locator(sel).count()
        bag_take(t, pg, "Фіолет"); t.check(pg.locator(sel).count() > n, f"{env}: картинки немає на аркуші"); pg.close()
    t.check(not t.errs, f"помилка: {t.errs[:2]}")

@scenario("Де річ нікуди поставити, меню веде туди, де вона діє", w=393, h=780, touch=True)
def _(t):
    pg = t.page("/seredovyshcha/tablytsi/"); pg.evaluate(BAG_SEED)  # до 26.12 тут була Клавіатура, тепер вона сама бере героя
    pg.click("#kSkrB"); pg.wait_for_timeout(300); pg.click("[data-m=wh]"); bag_take(t, pg, "Шолом", menu=False)
    pg.locator('.skr-menu a:has-text("МультСтудія")').click(); pg.wait_for_function("()=>window.__MS&&__MS.D&&__MS.D.actors.length===1", timeout=15000); pg.wait_for_timeout(900)
    t.check(pg.locator("dialog[open]").count() == 0, "річ на сцені, але її закрило вікно")
    t.check(not t.errs, f"помилка: {t.errs[:2]}")

def main():
    bad = 0
    with sync_playwright() as p:
        # МультСтудії потрібне 3D: на сервері без відеокарти його малює SwiftShader
        gl = ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--autoplay-policy=no-user-gesture-required", "--use-fake-device-for-media-stream", "--use-fake-ui-for-media-stream"]
        b = p.chromium.launch(executable_path=CHROME, args=gl + (["--no-sandbox"] if CHROME else []))
        run = [x for x in SCEN if ONLY in x[0].lower()]
        # SHARD="2/3": друга з трьох частин, щоб на GitHub усе йшло одночасно й вкладалось у ліміт часу
        n, k = (int(x) for x in (os.environ.get("SHARD") or "1/1").split("/"))
        run = run[n - 1::k]
        for name, fn, kw in run:
            t = T(b, **kw)
            try:
                fn(t); print("✅", name)
            except Fail as e:
                bad += 1; print("❌", name, "—", e)
            except Exception as e:
                bad += 1; print("❌", name, "— помилка тесту:", str(e)[:200])
            finally:
                if t.errs: print("   помилки JavaScript:", t.errs[:3])
                t.close()
        b.close()
    print(f"\nСценаріїв: {len(run)}, не пройшли: {bad}")
    return 1 if bad else 0

if __name__ == "__main__":
    sys.exit(main())
