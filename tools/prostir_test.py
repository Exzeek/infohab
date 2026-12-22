#!/usr/bin/env python3
"""Перевірки «Простору 3D» так, як працює учень: поставив фігуру, скопіював, вирізав отвір, зліпив, поліпив, закрив і повернувся.
Запуск: python3 tools/prostir_test.py [base_url] [слово з назви]. SHOTS=тека — знімки екрана. Код виходу 1, якщо щось не пройшло."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import ryukzak_test as R
R.SCEN.clear()
scenario = R.scenario

ST = """()=>P3.strokes.filter(o=>!o.userData.host).map(o=>{const u=o.userData;return{k:u.shape||(u.solid?'solid':u.arr?'line':u.img?'img':u.clay?'clay':u.hero?'hero':u.mesh?'mesh':'model'),p:o.position.toArray(),s:o.scale.toArray(),mt:u.mt||'',col:u.col,kids:o.children.filter(c=>c.userData.host===o).length}})"""
VOL = """()=>{const o=P3.sel;let v=0;o.updateMatrixWorld(true);o.traverse(m=>{if(!m.isMesh)return;const g=m.geometry,p=g.attributes.position,ix=g.index,n=ix?ix.count:p.count,a=[0,1,2].map(()=>new P3.T.Vector3());for(let i=0;i<n;i+=3){a.forEach((q,j)=>q.fromBufferAttribute(p,ix?ix.getX(i+j):i+j).applyMatrix4(m.matrixWorld));v+=a[0].dot(a[1].clone().cross(a[2]))/6}});return Math.abs(v)}"""
HERO = """()=>{const c=document.createElement('canvas');c.width=c.height=400;const x=c.getContext('2d');x.lineWidth=8;x.lineJoin='round';x.strokeStyle='#222';const f=(p,c)=>{x.fillStyle=c;x.fill(p);x.stroke(p)},P=()=>new Path2D();let p;
 p=P();p.ellipse(110,215,75,20,-.5,0,7);f(p,'#ffa94d');p=P();p.ellipse(290,215,75,20,.5,0,7);f(p,'#ffa94d');p=P();p.roundRect(145,290,36,95,16);f(p,'#4c6ef5');p=P();p.roundRect(219,290,36,95,16);f(p,'#4c6ef5');p=P();p.ellipse(200,240,68,75,0,0,7);f(p,'#ff6b6b');p=P();p.moveTo(140,70);p.lineTo(150,15);p.lineTo(185,50);p.closePath();f(p,'#ffa94d');p=P();p.moveTo(260,70);p.lineTo(250,15);p.lineTo(215,50);p.closePath();f(p,'#ffa94d');p=P();p.ellipse(200,110,78,68,0,0,7);f(p,'#ffa94d');
 x.fillStyle='#222';for(const a of[170,230]){x.beginPath();x.arc(a,105,11,0,7);x.fill()}x.beginPath();x.arc(200,125,22,.2,2.9);x.stroke();return P3.addHero(c,'Котик').then(o=>!!o)}"""

class Pr:
    def __init__(self, t, url="/prostir-3d/"):
        self.t = t; self.pg = pg = t.page(url); self.ready()
    def ready(self):
        self.pg.wait_for_function("()=>window.P3&&P3.restored", timeout=30000); self.pg.evaluate("()=>P3.restored"); self.pg.wait_for_timeout(500)
        self.b = self.pg.locator("#sp3").bounding_box()
    def xy(self, u, v): return self.b["x"] + self.b["width"] * u, self.b["y"] + self.b["height"] * v
    def tap(self, u, v): self.pg.mouse.click(*self.xy(u, v)); self.pg.wait_for_timeout(300)
    def drag(self, a, z, n=12, button="left"):
        m = self.pg.mouse; m.move(*self.xy(*a)); m.down(button=button)
        for i in range(1, n + 1): m.move(*self.xy(a[0] + (z[0] - a[0]) * i / n, a[1] + (z[1] - a[1]) * i / n))
        m.up(button=button); self.pg.wait_for_timeout(300)
    def btn(self, s): self.pg.evaluate("s=>document.querySelector(s).click()", s); self.pg.wait_for_timeout(500)
    def act(self, a):
        self.t.check(self.pg.locator(f"#ctx [data-a='{a}']").count() == 1, f"на панелі біля фігури немає дії {a}")
        self.pg.locator(f"#ctx [data-a='{a}']").click(); self.pg.wait_for_timeout(300)
    def wait_say(self, w): self.pg.wait_for_function("w=>document.querySelector('#say').textContent.includes(w)", arg=w, timeout=20000); self.pg.wait_for_timeout(300)
    def st(self): return self.pg.evaluate(ST)
    def vol(self): return self.pg.evaluate(VOL)
    def sel(self, i): self.pg.evaluate("i=>{P3.setMode('move');P3.select(P3.strokes.filter(o=>!o.userData.host)[i])}", i); self.pg.wait_for_timeout(300)
    def shape(self, k, u=.5, v=.5): self.btn("[data-sm=shape]"); self.btn(f"[data-sh={k}]"); self.tap(u, v)
    def shot(self, n): self.t.shot(self.pg, n)
    def look(self, rx, ry): self.pg.evaluate("a=>{P3.tr=null;P3.rx=a[0];P3.ry=a[1]}", [rx, ry]); self.pg.wait_for_timeout(350)

@scenario("Простір: чашка з отвором, «Назад» і «Вперед»")
def _(t):
    p = Pr(t); p.shot("p-start"); p.btn("#bTask"); p.shot("p-zavdannia"); p.btn("[data-tk=cup]")
    p.shape("cyl"); p.pg.evaluate("()=>{P3.sel.scale.setScalar(2.4);P3.box=null}"); v0 = p.vol()
    p.shape("cyl"); p.sel(1); p.pg.evaluate("()=>{const o=P3.sel;o.scale.setScalar(2);o.position.set(0,.12,0);P3.box=null}"); p.look(.5, .5); p.shot("p-chashka-do"); p.act("hole"); p.wait_say("Отвір готовий")
    s = p.st(); t.check(len(s) == 1 and s[0]["k"] == "mesh", f"після отвору мала лишитися одна фігура: {s}"); v1 = p.vol(); t.check(.2 < v1 / v0 < .75, f"об'єм чашки дивний: {v0} → {v1}")
    p.look(.6, .5); p.shot("p-chashka"); p.btn("#bUndo"); t.check([x["k"] for x in p.st()] == ["cyl", "cyl"], f"«Назад» не повернув фігур: {p.st()}")
    p.btn("#bRedo"); t.check(len(p.st()) == 1, "«Вперед» не повторив отвір")
    t.check("3/3" in p.pg.inner_text("#bTask"), "кроки завдання не зарахувались: " + p.pg.inner_text("#bTask"))
    p.shape("torus", .62, .5); p.pg.wait_for_timeout(700); t.check("Завдання" in p.pg.inner_text("#bTask"), "завдання «Чашка» не завершилось"); p.shot("p-chashka-hotova")
    ov = p.pg.evaluate("()=>{const x=document.querySelector('.ihxp'),m=[...document.querySelectorAll('div,p')].filter(e=>/готово!/.test(e.textContent)&&!e.closest('.ihxp')).pop();if(!x||!m)return 0;const a=x.getBoundingClientRect(),b=m.getBoundingClientRect();return!(a.right<=b.left||a.left>=b.right||a.bottom<=b.top||a.top>=b.bottom)}"); t.check(not ov, "плашка «+XP» закриває повідомлення про завдання")

@scenario("Простір: копія, магніт, вирівнювання, поворот, матеріал, витягування грані")
def _(t):
    p = Pr(t); p.shape("box", .3, .5); p.btn("[data-sm=move]"); p.tap(.3, .5); p.shot("p-panel"); t.check(p.pg.locator("#ctx").is_visible(), "панель біля фігури не з'явилась")
    p.act("copy"); a = p.st(); t.check(len(a) == 2 and a[1]["p"][0] > a[0]["p"][0] + .15, f"копія не поруч: {a}")
    p.pg.evaluate("()=>{P3.sel.position.x=P3.strokes[0].position.x+.35}"); p.act("copy"); p.act("copy"); a = p.st(); d = [round(a[i + 1]["p"][0] - a[i]["p"][0], 2) for i in range(3)]; t.check(d == [.35] * 3, f"повторна копія не тримає крок: {d}")
    p.sel(0); p.act("s:align"); p.shot("p-rivno"); p.act("down"); t.check(abs(p.pg.evaluate("()=>new P3.T.Box3().setFromObject(P3.sel).min.y") + .8) < .03, "«На підлогу» не поставило на підлогу")
    p.act("top"); a = p.st(); t.check(a[0]["p"][1] > .1, f"«На сусіда» не поставило зверху: {a[0]}")
    p.act("s:mt"); p.shot("p-material"); p.act("m:metal"); t.check(p.st()[0]["mt"] == "metal", "матеріал не змінився")
    p.act("s:turn"); p.pg.evaluate("()=>{const r=document.querySelector('#cAn');r.value=45;r.dispatchEvent(new Event('input'));r.dispatchEvent(new Event('change'))}"); p.pg.wait_for_timeout(300)
    t.check(abs(p.pg.evaluate("()=>P3.sel.rotation.y") - .785) < .02, "поворот на 45° не спрацював"); p.shot("p-povorot")
    # грань: тягнемо крапку праворуч
    p.sel(1); p.look(0, 0); p.pg.wait_for_timeout(300); w0 = p.st()[1]["s"]
    q = p.pg.evaluate("()=>{const b=document.querySelector('#sp3').getBoundingClientRect(),d=P3.ug.children.find(c=>c.userData.k===1&&c.userData.s===1),v=d.getWorldPosition(new P3.T.Vector3()).project(P3.cam);return[(v.x+1)/2,(1-v.y)/2]}")
    p.drag(q, (q[0], q[1] - .16)); w1 = p.st()[1]["s"]; t.check(w1[1] > w0[1] * 1.5 and abs(w1[0] - w0[0]) < .01, f"витягування грані вгору не спрацювало: {w0} → {w1}"); p.shot("p-vytiah")
    n = p.pg.evaluate("()=>P3.hist.length")
    for _ in range(n): p.pg.evaluate("()=>P3.undo()")
    t.check(p.st() == [], f"«Назад» до кінця не очистив сцену: {p.st()}")

@scenario("Простір: зліпити й ліпити, зберегти й повернутися")
def _(t):
    p = Pr(t); p.shape("sphere", .45, .5); p.pg.evaluate("()=>{P3.sel.scale.setScalar(2)}"); p.btn("[data-sc='#40c057']"); p.shape("sphere", .56, .5); p.pg.evaluate("()=>{P3.sel.scale.setScalar(1.6)}")
    p.sel(0); p.act("blend"); p.wait_say("Зрослося"); a = p.st(); t.check(len(a) == 1 and a[0]["k"] == "clay", f"не зліпилось: {a}"); p.shot("p-hlyna"); v0 = p.vol()
    p.act("clay"); p.pg.wait_for_timeout(400); t.check(p.pg.evaluate("()=>P3.mode") == "clay", "не перейшло в ліплення"); p.drag((.5, .47), (.55, .42), 14); v1 = p.vol(); t.check(v1 > v0 * 1.01, f"«Тягнути» не додало глини: {v0} → {v1}")
    p.act("b:push"); p.drag((.45, .52), (.47, .52), 10); t.check(p.vol() < v1, "«Вдавити» не вдавило"); p.act("b:smooth"); p.drag((.5, .47), (.55, .42), 10); p.shot("p-lipymo"); p.act("done")
    v = p.vol(); p.pg.wait_for_timeout(2200); p.pg.reload(wait_until="load"); p.ready(); a = p.st(); t.check(len(a) == 1 and a[0]["k"] == "clay", f"глина не повернулась після перезавантаження: {a}")
    p.sel(0); t.check(abs(p.vol() - v) < v * .01, "форма глини змінилась після перезавантаження"); p.shot("p-hlyna-povernulas")

@scenario("Простір: об'ємний герой, отвір у герої, картинка й герой лишаються після перезавантаження")
def _(t):
    p = Pr(t); p.btn("[data-sm=draw]"); t.check(p.pg.evaluate(HERO), "герой не створився"); p.pg.wait_for_timeout(600)
    for n, a in (("lyts", 0), ("pivoberta", .9), ("zboku", 1.55), ("spyna", 3.14)): p.look(0, a); p.shot("p-heroi-" + n)
    z = p.pg.evaluate("()=>{const b=new P3.T.Box3().setFromObject(P3.sel),s=b.getSize(new P3.T.Vector3());return[s.x,s.y,s.z]}"); p.look(0, 0)
    d = p.pg.evaluate("()=>{const g=P3.sel.children[0].geometry;g.computeBoundingBox();const s=g.boundingBox.getSize(new P3.T.Vector3());return s.z/s.y}"); t.check(d > .22, f"герой плаский: товщина {d} від зросту")
    p.shape("cyl", .5, .62); p.pg.evaluate("()=>{const o=P3.sel;o.rotation.x=Math.PI/2;o.position.set(0,-.12,0);o.scale.set(.6,4,.6)}"); p.sel(1); p.act("hole"); p.wait_say("Отвір готовий"); p.look(0, .4); p.shot("p-heroi-otvir")
    t.check(p.st()[0]["k"] == "hero", f"герой після отвору не герой: {p.st()}")
    p.pg.evaluate("()=>{const c=document.createElement('canvas');c.width=60;c.height=40;c.getContext('2d').fillRect(0,0,60,40);return P3.addImage(c.toDataURL(),'Прямокутник')}"); p.pg.wait_for_timeout(2500); n = [x["k"] for x in p.st()]
    p.pg.reload(wait_until="load"); p.ready(); t.check(sorted(x["k"] for x in p.st()) == sorted(n), f"після перезавантаження: {n} → {p.st()}"); p.look(0, .4); p.shot("p-heroi-povernuvsia")
    with p.pg.expect_download() as d: p.btn("#bGlb")
    b = open(d.value.path(), "rb").read(); t.check(b[:4] == b"glTF" and len(b) > 100000, "GLB не зберігся")
    ok = p.pg.evaluate("""async a=>{const n=P3.strokes.length;const m=await P3.addModel(new Uint8Array(a).buffer,'x');return!!m&&P3.strokes.length>n}""", list(b)) if len(b) < 6e6 else True; t.check(ok, "збережений GLB не відкривається назад")
    with p.pg.expect_download() as d: p.btn("#bStl")
    t.check(os.path.getsize(d.value.path()) > 10000, "STL порожній")

@scenario("Простір: стара робота (збережена до оновлення) відкривається такою ж")
def _(t):
    p = Pr(t); p.pg.evaluate("""()=>{window.onbeforeunload=null;const s={v:1,t:1,fl:true,list:[{p:[0,0,0],s:1,col:'#e03131',t:'l',arr:[[-.4,-.4,0],[0,-.3,0],[.4,-.4,0]],th:.03,mir:false},{p:[0,.1,0],s:1.5,col:'#40c057',t:'s',sh:'box',th:.025,mir:false,pos:[0,.1,0],kids:[{p:[0,0,0],s:1,col:'#fcc419',t:'l',arr:[[0,.1,0],[.1,.3,0],[.2,.4,0]],th:.02,mir:false}]},{p:[.5,.2,0],s:1,col:'#4dabf7',t:'o',P:[[-.2,-.2],[.2,-.2],[.2,.2],[-.2,.2]],f:{h:.4,tw:45,tp:.6,bu:.2},k:'front'}]};Object.defineProperty(document,'hidden',{get:()=>false});P3.saveNow=()=>{};localStorage.setItem('p3-scene',JSON.stringify(s));localStorage.setItem('stara',JSON.stringify(s))}""")
    q = t.ctx.new_page(); q.goto(R.BASE + "/prostir-3d/", wait_until="load"); p.pg = q; p.ready(); a = p.st(); t.check([x["k"] for x in a] == ["line", "box", "solid"] and a[1]["kids"] == 1 and abs(a[1]["s"][0] - 1.5) < .001 and abs(a[2]["p"][0] - .5) < .001, f"стара робота відкрилась інакше: {a}"); p.shot("p-stara")
    p.sel(0); p.act("s:turn"); t.check(p.pg.locator("#szL").is_visible(), "для лінії немає розміру")

def barv_hero(t):
    """учень малює на чистому аркуші чоловічка: голова й тулуб залиті, руки й ноги — товстий пензель"""
    pg = R.barv_blank(t)
    def line(a, b):
        pg.click('[data-tool="brush"]'); m = pg.mouse; x0, y0 = R.barv_xy(pg, *a); x1, y1 = R.barv_xy(pg, *b); m.move(x0, y0); m.down()
        for i in range(1, 13): m.move(x0 + (x1 - x0) * i / 12, y0 + (y1 - y0) * i / 12)
        m.up(); pg.wait_for_timeout(200)
    R.color(pg, R.BLUE)
    for a, b in (((.40, .56), (.27, .47)), ((.60, .56), (.73, .47)), ((.46, .72), (.44, .93)), ((.54, .72), (.56, .93))): line(a, b)
    R.ring(pg, "brush", .5, .62, .1); R.fill(pg, .5, .62, R.GRN); R.color(pg, R.BLUE); R.ring(pg, "brush", .5, .3, .11); R.fill(pg, .5, .3, R.YEL)
    return pg

@scenario("Герой з Барвинки: намалював → 3D → Простір 3D і сцена МультСтудії")
def _(t):
    pg = barv_hero(t); t.shot(pg, "p-barv-1"); pg.evaluate("()=>Barvynka.heroCrop()&&document.querySelector('[data-act=d3],[data-a=d3]').click()"); pg.wait_for_selector("#g3 canvas", timeout=20000); pg.wait_for_timeout(1500)
    pg.evaluate("()=>{const r=document.querySelector('#h3RY');r.value=-50;r.dispatchEvent(new Event('input'))}"); pg.wait_for_timeout(700); t.shot(pg, "p-barv-3d")
    img = pg.evaluate("()=>Barvynka.heroCrop().toDataURL()")
    with t.ctx.expect_page() as w: pg.click("[data-p3]")
    q = w.value; q.wait_for_function("()=>window.P3&&P3.strokes.length", timeout=40000); q.wait_for_timeout(1500); p = Pr.__new__(Pr); p.t, p.pg = t, q; p.ready(); t.check(p.st()[0]["k"] == "hero", f"герой не доїхав у Простір як герой: {p.st()}")
    p.look(0, .8); p.shot("p-barv-prostir"); q.wait_for_timeout(1500); q.reload(wait_until="load"); p.ready(); t.check(len(p.st()) == 1 and p.st()[0]["k"] == "hero", "герой з Барвинки зник після перезавантаження")
    m = R.ms_open(t); m.evaluate("u=>{const D=__MS.D;D.heroes.push({id:900,name:'Мій',img:u});__MS.addActor('hero',900)}", img); m.wait_for_timeout(2500); r = m.evaluate("()=>__MS.rig(0)"); t.check(r["vol"] and r["armL"] and r["armR"] and r["neck"], f"на сцені герой без рук чи голови: {r}"); R.slide(m, "#rotS", 50); t.shot(m, "p-barv-mult")

@scenario("МультСтудія: на слабкому пристрої важка графіка вимикається сама й мультик не ламається")
def _(t):
    pg = R.ms_open(t, "?"); pg.evaluate("()=>{for(const k of['cat','fox','dragon'])__MS.addActor(k)}")
    q0 = pg.evaluate("()=>__MS.q")
    for _ in range(60):
        if pg.evaluate("()=>__MS.q") == 0: break
        pg.wait_for_timeout(1000)
    t.check(pg.evaluate("()=>__MS.q") == 0, f"на сервері без відеокарти якість лишилась {pg.evaluate('()=>__MS.q')} (була {q0})")
    pg.wait_for_timeout(1500); t.check(pg.evaluate("()=>__MS.D.actors.length===3&&!!__MS.rig(0)"), "після спрощення герої зникли"); t.shot(pg, "p-mult-prosto")
    t.check(pg.evaluate("()=>JSON.parse(localStorage.getItem('ms-q')).l") == 0, "рівень не запам'ятався"); t.check(not t.errs, f"помилки: {t.errs[:2]}")

@scenario("МультСтудія: світло сцени зберігається в сценах і кадрах, у старих мультиках — день")
def _(t):
    pg = R.ms_open(t); L = "k=>{document.querySelector('#bBg').click();document.querySelector('#bLight').click();document.querySelector(`#dlgB [data-k=\"${k}\"]`).click()}"
    pg.evaluate("()=>__MS.addActor('cat')"); pg.evaluate(L, "night"); pg.wait_for_timeout(800); t.check(pg.evaluate("()=>[__MS.D.light,__MS.light].join()") == "night,night", "ніч не ввімкнулась")
    pg.evaluate("()=>__MS.scAdd()"); pg.wait_for_timeout(400); pg.evaluate(L, "day"); pg.wait_for_timeout(800); pg.evaluate("()=>__MS.scGo(0)"); pg.wait_for_timeout(600); a = pg.evaluate("()=>__MS.light"); pg.evaluate("()=>__MS.scGo(1)"); pg.wait_for_timeout(600)
    t.check([a, pg.evaluate("()=>__MS.light")] == ["night", "day"], "світло не своє в кожній сцені"); t.check(pg.evaluate("()=>!('light' in __MS.D)"), "у денному мультику не має бути нового поля")
    pg.evaluate("()=>__MS.undo()"); pg.wait_for_timeout(600); t.check(pg.evaluate("()=>(__MS.D.light||'day')===__MS.light"), "після «Скасувати» світло не збігається")
    pg.click("#mFr"); pg.wait_for_timeout(500); pg.evaluate(L, "evening"); pg.wait_for_timeout(500); pg.click("#bShot"); pg.wait_for_timeout(600); pg.evaluate(L, "day"); pg.wait_for_timeout(500); pg.click("#bShot"); pg.wait_for_timeout(600)
    f = pg.evaluate("()=>__MS.D.frames.map(f=>f.light||'day')"); t.check(f[-2:] == ["evening", "day"], f"світло в кадрах: {f}"); t.check(not t.errs, f"помилки: {t.errs[:2]}")

def phone(t, name):
    p = Pr(t); p.shot(name + "-start"); p.shape("box"); p.shot(name + "-panel"); cd = t.ctx.new_cdp_session(p.pg); p.btn("[data-sm=draw]"); n0 = len(p.st()); z0 = p.pg.evaluate("()=>P3.cam.position.z")
    P = lambda a, b: [{"x": p.xy(*a)[0], "y": p.xy(*a)[1], "id": 0}, {"x": p.xy(*b)[0], "y": p.xy(*b)[1], "id": 1}]
    cd.send("Input.dispatchTouchEvent", {"type": "touchStart", "touchPoints": P((.45, .5), (.55, .5))[:1]}); cd.send("Input.dispatchTouchEvent", {"type": "touchStart", "touchPoints": P((.45, .5), (.55, .5))})
    for i in range(8): cd.send("Input.dispatchTouchEvent", {"type": "touchMove", "touchPoints": P((.45 - .03 * i, .5), (.55 + .03 * i, .5))}); p.pg.wait_for_timeout(30)
    cd.send("Input.dispatchTouchEvent", {"type": "touchEnd", "touchPoints": []}); p.pg.wait_for_timeout(400)
    t.check(len(p.st()) == n0, f"щипок намалював зайве: {n0} → {len(p.st())}"); t.check(p.pg.evaluate("()=>P3.cam.position.z") < z0 * .8, "щипок не наближає")
    p.drag((.2, .8), (.8, .8)); t.check(len(p.st()) == n0 + 1, "після щипка не малюється лінія")
    p.sel(0); p.act("s:align"); p.shot(name + "-rivno"); w = p.pg.evaluate("()=>document.documentElement.scrollWidth-innerWidth"); t.check(w <= 1, f"сторінка ширша за екран на {w}")
    small = p.pg.evaluate("()=>[...document.querySelectorAll('#ctx button')].filter(b=>{const r=b.getBoundingClientRect();return r.height<44||b.scrollWidth>b.clientWidth+1}).map(b=>b.textContent)"); t.check(not small, f"кнопки замалі або текст не вміщається: {small}")

@scenario("Простір на телефоні: щипок, панель, малювання", w=390, h=844, touch=True)
def _(t): phone(t, "p-tel")
@scenario("Простір на малому телефоні", w=320, h=640, touch=True)
def _(t): phone(t, "p-malyi")
@scenario("Простір на планшеті", w=820, h=1180, touch=True)
def _(t): phone(t, "p-planshet")

if __name__ == "__main__": sys.exit(R.main())
