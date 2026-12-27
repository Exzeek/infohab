#!/usr/bin/env python3
"""Ательє героя: проходить гру як учень, лише дотиками (на ПК мишкою).
Запуск: python3 -m http.server 8765 у корені, потім python3 tools/atelie_test.py [tel|tab|pc] [сценарій…]
Змінні: BASE (адреса), CHROMIUM (браузер), OUT (куди знімки)."""
import json, os, sys
from playwright.sync_api import sync_playwright
BASE = os.environ.get("BASE", "http://localhost:8765"); OUT = os.environ.get("OUT", "/tmp/atelie"); os.makedirs(OUT, exist_ok=True)
SZ = {"tel": (360, 654), "tab": (820, 1180), "pc": (1366, 768), "bik": (654, 360)}
SC = {}; FAIL = []
def sc(f): SC[f.__name__] = f; return f
# кнопка видима, не за краєм екрана й нічим не закрита
VIS = """s=>{const b=typeof s==='string'?document.querySelector(s):s;if(!b)return'немає';b.scrollIntoView({block:'nearest',inline:'center'});const r=b.getBoundingClientRect(),x=r.x+r.width/2,y=r.y+r.height/2;if(r.width<30||r.height<30)return'замала '+Math.round(r.width)+'x'+Math.round(r.height);if(r.left<-1||r.right>innerWidth+1||r.top<-1||r.bottom>innerHeight+1)return'за краєм '+[r.left,r.top,r.right,r.bottom].map(Math.round);const e=document.elementFromPoint(x,y);return e&&(b===e||b.contains(e))?'':'закрита: '+(e&&(e.id||e.className||e.tagName))}"""
class T:
    def __init__(s, b, z): s.b, s.z, s.n, s.w = b, z, 0, ""
    def new(s, url="/atelie/", ctx=None):
        w, h = SZ[s.z]; s.c = ctx or s.b.new_context(viewport={"width": w, "height": h}, has_touch=s.z != "pc", is_mobile=s.z != "pc", locale="uk-UA")
        if not ctx: s.c.route(lambda u: not u.startswith((BASE, "data:", "blob:")), lambda r: r.abort()); s.c.add_init_script("try{navigator.serviceWorker.register=()=>new Promise(()=>{})}catch(e){}")
        s.p = s.c.new_page(); s.p.on("pageerror", lambda e: s.bad("помилка JS: " + str(e)[:160])); s.p.goto(BASE + url, wait_until="load"); s.p.wait_for_function("window.__at&&window.SKR&&window.TROF", timeout=20000); s.p.wait_for_timeout(200); return s.p
    def bad(s, m): FAIL.append(f"[{s.z}] {s.w}: {m}"); print("  ✗", FAIL[-1], flush=True)
    def ok(s, v, m):
        if not v: s.bad(m)
    def tap(s, sel, wait=40):
        v = s.p.evaluate(VIS, sel)
        if v: s.bad(f"{sel} → {v}"); s.p.screenshot(path=f"{OUT}/bad-{s.z}-{s.w}.png")
        l = s.p.locator(sel).first
        try: (l.click if s.z == "pc" else l.tap)(timeout=3000)
        except Exception as e: s.bad(f"не натиснути {sel}"); raise
        s.p.wait_for_timeout(wait)
    def ev(s, js, a=None): return s.p.evaluate(js, a)
    def shot(s, n): s.p.screenshot(path=f"{OUT}/{s.w}-{s.z}-{n}.png")
    def pt(s, x, y): (s.p.mouse.click if s.z == "pc" else s.p.touchscreen.tap)(x, y)
    def cell(s, i, n=8):
        b = s.p.locator("#px").bounding_box(); s.pt(b["x"] + b["width"] * (i % n + .5) / n, b["y"] + b["height"] * (i // n + .5) / n)
    def slot(s, k): s.tap(f'#tabs [data-s="{k}"]')
    def fab(s):
        if not s.ev("document.querySelector('#ed').classList.contains('fab')"): s.tap('[data-a=tab][data-t=fab]')
    def wear(s, sl, k): s.slot(sl); (s.ev("document.querySelector('#ed').classList.contains('fab')") and s.tap('[data-a=tab][data-t=cut]')); s.tap(f'[data-a=wear][data-k="{k}"]')
    def slide(s, i, v):
        q = s.p.locator(f'input[data-v="{i}"]'); q.scroll_into_view_if_needed(); b = q.bounding_box(); s.pt(b["x"] + 16 + (b["width"] - 32) * v / 10, b["y"] + b["height"] / 2); s.p.wait_for_timeout(30)
        g = int(q.input_value())
        if g != v: s.bad(f"повзунок {i}: просили {v}, є {g}")
    def mission(s, m): s.tap("[data-a=mis]") if s.ev("document.body.dataset.mode") == "home" else None; s.tap(f'[data-m={m}]', 150); s.tap(".shb .btn", 80)
    def out(s, exp=True, tag=""):
        s.tap("#bG", 300); s.ev("()=>{window.__q=setInterval(()=>window.__stg&&__stg.skip(),120)}"); s.p.wait_for_function("!document.querySelector('#rc').hidden", timeout=15000); s.ev("clearInterval(__q)"); s.p.wait_for_timeout(450)
        h = s.p.inner_text("#rc h3"); s.ok(("виконано" in h) == exp, f"підсумок «{h}», а чекали {'успіх' if exp else 'ні'}: " + s.p.inner_text("#rc")[:220]); s.shot("rc" + tag)
        for i in range(s.p.locator("#rc .btn").count()):
            v = s.ev("([i,f])=>eval(f)(document.querySelectorAll('#rc .btn')[i])", [i, VIS]); s.ok(not v, f"кнопка підсумку {i}: {v}")
@sc
def misii2(t):
    t.new(); t.shot("home"); t.mission("m1"); t.out(False, "1n"); t.tap("#rc [data-a=edit]")
    t.wear("top", "tee"); t.fab(); t.tap('[data-a=col][data-i="2"]')
    for i in (18, 19, 26): t.cell(i)
    t.tap('[data-a=col][data-i="6"]'); t.cell(27); t.shot("tkan"); t.wear("bot", "sho"); t.wear("shoe", "kro"); t.out(True, "1"); t.tap("#rc [data-a=m]", 200); t.tap(".shb .btn")
    t.ok(t.ev("__at.cur.m.id") == "m2", "далі не m2"); t.tap("[data-a=mir]"); t.tap("[data-a=mir]"); t.tap('[data-a=col][data-i="1"]'); [t.cell(i) for i in (0, 9, 18, 3)]; t.tap('[data-a=col][data-i="2"]'); [t.cell(i) for i in (27, 10)]; t.shot("orn"); t.out(True, "2")
    t.tap("#rc [data-a=m]", 200); t.tap(".shb .btn"); t.slot("top"); t.fab(); t.tap('[data-a=pal][data-p=vesel]'); t.tap('[data-a=zr][data-i="0"]'); t.tap('[data-a=col][data-i="0"]'); t.tap('[data-a=tool][data-t=fill]'); t.cell(4)
    t.slot("bot"); t.tap('[data-a=zr][data-i="0"]'); t.tap('[data-a=col][data-i="0"]'); t.cell(4); t.wear("back", "nap"); t.shot("nich"); t.out(True, "3"); t.p.wait_for_timeout(2200)
    t.ok(t.ev("!!JSON.parse(localStorage.trofei||'{}').atelie"), "трофей не видано"); t.shot("trofei")
@sc
def misii3(t):
    t.new(); t.mission("m4"); K = ["20000002", "02000020", "00211200", "00133100"]
    for r in K + K[::-1]:
        for ch in r: t.tap(f'[data-a=col][data-i="{ch}"]', 0)
    t.shot("kod"); t.out(True, "4"); t.tap("#rc [data-a=m]", 200); t.tap(".shb .btn"); R0 = "11220000"
    for y in range(8):
        w = R0[8 - y:] + R0[:8 - y] if y else R0; h = t.ev("y=>__at.cur.w.top.f.d.substr(y*8,8)", y)
        for x in range(8):
            if h[x] != w[x]: t.tap(f'[data-a=col][data-i="{w[x]}"]', 0); t.cell(y * 8 + x)
    t.out(True, "5"); t.tap("#rc [data-a=m]", 200); t.tap(".shb .btn")
    for s in ("top", "bot"): t.slot(s); t.fab(); t.tap('[data-a=pal][data-p=lis]'); t.tap('[data-a=zr][data-i="8"]')
    t.wear("head", "kap"); t.fab(); t.tap('[data-a=pal][data-p=lis]'); t.tap('[data-a=col][data-i="1"]'); t.tap('[data-a=wipe]'); t.shot("lis"); t.out(True, "6")
@sc
def misii4(t):
    t.new(); t.mission("m7"); t.shot("prav0")
    for w, a in (("rain", ["hand:par", "shoe:cho"]), ("snow", ["head:sha", "top:hud"]), ("sun", ["shoe:san", "bot:sho"])):
        for j, q in enumerate(a): t.tap(f'[data-a=rul][data-w={w}][data-j="{j}"]', 150); (w == "rain" and j == 0 and t.shot("vybir")); t.tap(f'[data-a=rset][data-q="{q}"]', 60)
    t.shot("prav"); t.out(True, "7"); t.tap("#rc [data-a=m]", 200); t.tap(".shb .btn"); [t.slide(i, v) for i, v in ((0, 3), (1, 6), (2, 2))]; t.shot("model"); t.out(True, "8")
    t.tap("#rc [data-a=m]", 200); t.tap(".shb .btn"); t.wear("top", "mai"); t.fab(); t.tap('[data-a=pal][data-p=vesel]'); t.tap('[data-a=col][data-i="4"]'); t.tap('[data-a=wipe]'); t.tap('[data-a=rep][data-r=emb]'); t.tap('[data-a=col][data-i="2"]'); [t.cell(i) for i in (19, 20, 27, 28)]
    t.wear("bot", "sho"); t.wear("shoe", "kro"); t.fab(); t.tap('[data-a=col][data-i="2"]'); t.tap('[data-a=wipe]'); t.shot("komanda"); t.out(True, "9")
@sc
def redaktor(t):
    """усі вкладки, кожна річ, повзунки, скасувати, збереження після перезавантаження"""
    t.new(); t.tap("[data-a=free]", 150)
    for k in ("robot", "zvir", "kid"): t.slot("body"); t.tap(f'[data-a=hero][data-h={k}]'); [t.tap(f'[data-a=st]:nth-of-type({i})', 0) for i in (2, 3)]
    for a, n in (("hc", 4), ("sk", 3), ("ey", 2)): t.tap(f'[data-a={a}][data-i="{n}"]')
    t.shot("body")
    for s in ("head", "top", "bot", "shoe", "back", "hand"):
        t.slot(s)
        for k in t.ev("[...document.querySelectorAll('[data-a=wear]:not(.lock)')].map(b=>b.dataset.k)"):
            t.tap(f'[data-a=wear][data-k="{k}"]', 10); t.ok(t.ev("([s,k])=>__at.cur.w[s]&&__at.cur.w[s].k===k", [s, k]), f"{s}:{k} не вдяглось")
            for i in t.ev("[...document.querySelectorAll('#pn input')].map(e=>+e.dataset.v)"): t.slide(i, 7)
        lk = t.p.locator("[data-a=wear].lock")
        if lk.count(): q = t.ev("JSON.stringify(__at.cur.w)"); t.tap("[data-a=wear].lock"); t.ok(q == t.ev("JSON.stringify(__at.cur.w)") and t.p.locator("#ts").is_visible(), "замкнена річ вдяглась або мовчить")
    t.shot("krii"); t.slot("top"); t.fab(); n = t.ev("__at.cur.w.top.f.d"); t.tap('[data-a=col][data-i="5"]'); [t.cell(i) for i in (0, 7, 56, 63)]; d = t.ev("__at.cur.w.top.f.d"); t.ok(d[0] == d[7] == d[56] == d[63] == "5", "кутові клітинки не фарбуються")
    b = t.p.locator("#px").bounding_box(); m = t.p.mouse
    if t.z == "pc": m.move(b["x"] + 5, b["y"] + b["height"] * .56); m.down(); m.move(b["x"] + b["width"] - 5, b["y"] + b["height"] * .56, steps=3); m.up(); t.ok(t.ev("__at.cur.w.top.f.d.substr(32,8)") == "55555555", "швидка лінія з дірками")
    [t.tap("#bU", 10) for _ in range(5 if t.z == "pc" else 4)]; t.ok(t.ev("__at.cur.w.top.f.d") == n, "скасування не повернуло тканину"); [t.tap("#bR", 10) for _ in range(4)]; t.ok(t.ev("__at.cur.w.top.f.d")[63] == "5", "повернення не спрацювало")
    for a in ('[data-a=pal][data-p=kosmos]', '[data-a=rep][data-r=brick]', '[data-a=size][data-i="2"]', '[data-a=grid][data-n="16"]', '[data-a=zr][data-i="4"]', '[data-a=all]'): t.tap(a)
    t.shot("tkan16"); w = t.ev("JSON.stringify([__at.cur.w,__at.S.h,__at.S.b])"); t.tap('[data-a=share]', 100); code = t.p.input_value("#tc"); t.p.fill("#tp", "дурниця"); t.tap("[data-a=paste]"); t.p.fill("#tp", "Лови код: " + code + " "); t.tap("[data-a=paste]", 100); t.ok(t.ev("JSON.stringify([__at.cur.w,__at.S.h,__at.S.b])") == w, "свій код змінив тканину")
    t.tap("[data-a=menu]", 80); t.shot("menu"); t.tap("[data-a=savel]"); t.p.reload(); t.p.wait_for_function("window.__at&&window.SKR"); t.tap("[data-a=free]", 200); t.ok(t.ev("JSON.stringify([__at.cur.w,__at.S.h,__at.S.b])") == w, "після перезавантаження одяг інший"); t.shot("pislia")
    t.tap("[data-a=menu]", 80); t.tap("[data-a=clear]"); t.ok(t.ev("Object.keys(__at.cur.w).length") == 0, "не знято"); t.tap("[data-a=menu]", 80); t.tap(".shb [data-a=ward]", 200); t.shot("shafa"); t.tap("[data-a=wearl]", 100); t.ok(t.ev("JSON.stringify(__at.cur.w)") == json.dumps(json.loads(w)[0], ensure_ascii=False, separators=(",", ":")), "образ із шафи інший")
@sc
def svity(t):
    """вільний вихід у всі місця"""
    t.new(); t.ev("()=>{for(let i=1;i<10;i++)__at.S.done['m'+i]=1}"); t.tap("[data-a=free]", 150); t.tap("#bG", 250); t.shot("mistsia"); ks = t.ev("[...document.querySelectorAll('[data-a=scgo]')].map(b=>b.dataset.k)")
    for k in ks:
        t.tap(f'[data-a=scgo][data-k={k}]', 3000); t.shot("s-" + k); t.ev("()=>{window.__q=setInterval(()=>window.__stg&&__stg.skip(),120)}"); t.p.wait_for_function("!document.querySelector('#rc').hidden", timeout=15000); t.ev("clearInterval(__q)"); t.p.wait_for_timeout(400); t.ok(len(t.p.inner_text("#rc li")) > 15, f"{k}: порожній підсумок"); t.tap("#rc [data-a=scn]", 200)
@sc
def den(t):
    """замовлення дня можна виконати щодня (60 днів наперед)"""
    t.new(); r = t.ev("""async()=>{const M=await import('/atelie/misii.js'),T=await import('/atelie/tkanyna.js'),{CUT}=await import('/atelie/lialka.js');const C={синього:['vesel',4],зеленого:['vesel',3],червоного:['vesel',1],жовтого:['vesel',2],фіолетового:['vesel',5]},bad=[],SQ={park:['top:tee','bot:sho','shoe:san','head:kep'],mist:['top:kur','shoe:cho','back:pla','hand:par'],zyma:['top:hud','bot:sht','head:sha','back:sha'],sviato:['top:sor','head:kap','bot:shr'],stadion:['top:mai','bot:sho','shoe:kro','head:kep']},ns=new Set;
      for(let i=0;i<60;i++){const o=M.order(M.dayId(new Date(2026,11,27+i)));ns.add(o.need.map(n=>n.t).join());const q=C[o.need[1].t.split(' ')[1]],f=T.plain(...q),w={};for(const g of SQ[o.sc]){const[s,k]=g.split(':');w[s]={k,v:(CUT[s][k].v||[]).slice(),f}}
       const d=f.d.split('');for(const x of[27,28])d[x]='0';if(/рівно 3/.test(o.need[2].t))d[0]=d[7]='7';w.top.f={...f,d:d.join(''),r:/емблема/.test(o.need[2].t)?'emb':'row'};if(/Рукав/.test(o.need[2].t)){if(w.top.v[1]<0)w.top={...w.top,k:'tee',v:[1,3,2]};else w.top.v=[1,3,2];if(o.sc==='stadion')w.top.k='tee'}
       const r=o.need.map(n=>n.ok({w,h:'kid'},{}));if(r.includes(false))bad.push([o.day,o.sc,o.need.filter((n,j)=>!r[j]).map(n=>n.t+' '+(n.now?n.now({w}):''))])}return[bad,ns.size]}"""); t.ok(not r[0], f"нездійсненні дні: {r[0][:4]}"); t.ok(r[1] > 35, f"замовлення повторюються: різних {r[1]} із 60"); print("  різних замовлень за 60 днів:", r[1]); t.tap("[data-a=mis]"); t.tap("[data-a=mday]", 200); t.shot("day")
if __name__ == "__main__":
    A = sys.argv[1:]; Z = [a for a in A if a in SZ] or ["tel"]; N = [a for a in A if a in SC] or list(SC)
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path=os.environ.get("CHROMIUM") or None, args=["--no-sandbox", "--disable-gpu", "--disable-accelerated-2d-canvas"] + (["--headless=shell"] if os.environ.get("CHROMIUM") else []))
        for z in Z:
            for n in N:
                t = T(b, z); t.w = n
                try: SC[n](t); print("✓" if not any(f.startswith(f"[{z}] {n}") for f in FAIL) else "✗", z, n, flush=True)
                except Exception as e: t.bad("зупинився: " + str(e).split("\n")[0][:200]); t.shot("stop")
                t.c.close()
        b.close()
    sys.exit(1 if FAIL else 0)
