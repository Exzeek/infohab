#!/usr/bin/env python3
"""«Екрани класу»: учитель і шестеро учнів одночасно. python3 tools/ekrany_test.py http://localhost:8765
Картинки сторінок у Пульті, напис в учня, «що саме?», «не на сторінці», «без дій», пауза «Увага», велика картка, показ класу,
«Завдання всім», прибирання картинок, Журнал без картинок, домашнє без екранів. Firebase підмінено маленьким сервером
з тими самими правилами запису й справжнім потоком подій. SHOTS=тека — знімки, CHROME_PATH — свій браузер."""
import json, os, queue, sys, threading, time, urllib.parse
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from playwright.sync_api import sync_playwright
BASE = (sys.argv[1] if len(sys.argv) > 1 else "http://localhost:8765").rstrip("/")
SHOTS = os.environ.get("SHOTS"); bad = []; LOCK = threading.RLock(); DB = {}; SUBS = []; LOG = []
def ok(c, t): print("✅" if c else "❌", t, flush=True); c or bad.append(t)
def sv(v): return int(time.time() * 1000) if isinstance(v, dict) and v.get(".sv") == "timestamp" else {k: x for k, x in ((k, sv(x)) for k, x in v.items()) if x is not None} if isinstance(v, dict) else v
def ks(p): return [k for k in p.strip("/").split("/") if k]
def get(p):
    n = DB
    for k in ks(p):
        n = n[int(k)] if isinstance(n, list) and k.isdigit() and int(k) < len(n) else n.get(k) if isinstance(n, dict) else None
        if n is None: return None
    return n
def setv(p, v):
    K = ks(p); n = DB
    for k in K[:-1]: n = n.setdefault(k, {})
    if v is None: n.pop(K[-1], None)
    else: n[K[-1]] = sv(v)
def tell(p, kind, data):
    for q, L in list(SUBS):
        if p == L or p.startswith(L + "/"): q.put((kind, p[len(L):] or "/", data))
        elif L.startswith(p + "/"): q.put(("put", "/", get(L)))
class H(BaseHTTPRequestHandler):
    protocol_version = "HTTP/1.1"
    def log_message(self, *a): pass
    def out(self, code, body, ct="application/json"):
        b = body.encode(); self.send_response(code)
        for k, v in {"Access-Control-Allow-Origin": "*", "Access-Control-Allow-Methods": "*", "Access-Control-Allow-Headers": "*", "Content-Type": ct, "Content-Length": len(b)}.items(): self.send_header(k, str(v))
        self.end_headers(); self.wfile.write(b)
    def do_OPTIONS(self): self.out(200, "")
    def do(self):
        u = urllib.parse.urlparse(self.path); p = u.path[:-5].strip("/"); uid = (urllib.parse.parse_qs(u.query).get("auth") or ["t-?"])[0][2:]
        n = int(self.headers.get("Content-Length") or 0); body = json.loads(self.rfile.read(n) or "null") if n else None; K = ks(p); m = self.command
        with LOCK:
            own = (get("/".join(K[:2])) or {}).get("owner"); les = get("/".join(K[:2])) is not None
            if m == "GET":
                if not (own == uid or K[2:3] == ["meta"]): return self.out(401, '{"error":"Permission denied"}')
                if "event-stream" in (self.headers.get("Accept") or ""): return self.stream(p)
                return self.out(200, json.dumps(get(p)))
            # правила з tools/firebase-rules/database.rules.json
            may = own == uid or not les and len(K) == 2 or K[2:3] == ["st"] and K[3:4] == [uid] and (get("/".join(K[:4])) is not None or (get("/".join(K[:2]) + "/meta") or {}).get("open") is True)
            if may and K[2:3] == ["st"] and own != uid:
                may = bool((get("/".join(K[:4])) or {}).get("n") or (isinstance(body, dict) and body.get("n"))) and not ((get("/".join(K[:2]) + "/meta") or {}).get("due") or 9e15) < time.time() * 1000
            if not may: LOG.append(("403", m, p)); return self.out(401, '{"error":"Permission denied"}')
            LOG.append((m, p, n, "print=silent" in u.query))
            if m == "PATCH":
                for k, v in body.items(): setv(p + "/" + k, v)
                tell(p, "patch", {k: sv(v) for k, v in body.items()})
            else: setv(p, None if m == "DELETE" else body); tell(p, "put", None if m == "DELETE" else get(p))
        self.out(204 if "print=silent" in u.query else 200, "" if "print=silent" in u.query else json.dumps(body))
    do_GET = do_PUT = do_PATCH = do_DELETE = do
    def stream(self, p):
        q = queue.Queue(); q.put(("put", "/", get(p))); SUBS.append((q, p))
        self.send_response(200); self.send_header("Access-Control-Allow-Origin", "*"); self.send_header("Content-Type", "text/event-stream"); self.send_header("Connection", "close"); self.end_headers()
        self.close_connection = True; LOCK.release()   # потік живе довго: базу не тримаємо
        try:
            while True:
                try: k, a, d = q.get(timeout=5); s = f"event: {k}\ndata: {json.dumps({'path': a, 'data': d})}\n\n"
                except queue.Empty: s = "event: keep-alive\ndata: null\n\n"
                self.wfile.write(s.encode()); self.wfile.flush()
        except OSError: pass
        finally: LOCK.acquire(); [SUBS.remove(x) for x in SUBS[:] if x[0] is q]
srv = ThreadingHTTPServer(("127.0.0.1", 0), H); srv.daemon_threads = True; threading.Thread(target=srv.serve_forever, daemon=True).start(); FB = f"http://127.0.0.1:{srv.server_port}/"
INIT = """(()=>{const R=u=>String(u).replace(/^https:\\/\\/[^/]*firebasedatabase\\.app\\//,'%s'),f=window.fetch,A={t:'t-%s',rt:'r',uid:'%s',exp:Date.now()+9e8};window.fetch=(u,o)=>f(typeof u==='string'?R(u):u,o);
const E=window.EventSource;window.EventSource=function(u){return new E(R(u))};try{localStorage.setItem('fb-auth',JSON.stringify(A));localStorage.setItem('ih-tour-pult','1')}catch(e){}window.EKR_T={first:100,jit:300,every:2500,pz:1000}})()"""
PUP = [("Анна Б.", 360, 654, "/a/A5F7QdrJfhdMaaFkBNdjRb/"), ("Богдан Т.", 820, 1180, "/barvynka/"), ("Вікторія Л.", 1366, 768, "/prostir-3d/"), ("Гнат Р.", 360, 654, "/stezhka/"), ("Данило К.", 1366, 768, "/seredovyshcha/tablytsi/?set=t1"), ("Злата П.", 360, 654, "/rozmalovky/svyata/")]
with sync_playwright() as p:
    ex = os.environ.get("CHROME_PATH") or os.environ.get("CHROMIUM")
    b = p.chromium.launch(args=["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] + (["--no-sandbox"] if ex else []), **({"executable_path": ex} if ex else {})); errs = []
    def ctx(uid, w, h):
        c = b.new_context(viewport={"width": w, "height": h}, service_workers="block", has_touch=w < 1000, is_mobile=w < 1000); c.add_init_script(INIT % (FB, uid, uid)); g = c.new_page(); g.set_default_timeout(25000)
        g.on("dialog", lambda d: d.accept()); g.on("pageerror", lambda e: errs.append(g.url[-40:] + ": " + str(e)[:160])); return g
    def shot(g, n): SHOTS and g.screenshot(path=f"{SHOTS}/{n}.png")
    def tap(g, s): (g.locator(s).first.tap if g.viewport_size["width"] < 1000 else g.locator(s).first.click)()
    def wait(f, t, s=25):
        z = time.time()
        while time.time() - z < s:
            try:
                if f(): ok(True, t); return True
            except Exception as e: last = e
            PG[0].wait_for_timeout(250)
        ok(False, t); return False
    vis = lambda g, s: g.evaluate("s=>{const e=document.querySelector(s);return !!e&&e.getClientRects().length>0}", s)
    t = ctx("teach", 1366, 768); PG = [t]; t.goto(BASE + "/pult/"); t.fill("#lbl", "7-Б"); t.click("#new"); t.wait_for_function("()=>document.querySelector('#cd').textContent.length===5"); code = t.inner_text("#cd").strip(); S = "s/" + code
    ok(vis(t, "#ek1") and vis(t, "#cd") and not vis(t, "#ekP"), "Пульт відкривається на «Прогресі», вкладка «Екрани» поруч")
    with LOCK: setv(S + "/meta/tasks", [{"title": "Пригадаймо Scratch", "url": PUP[0][3]}, {"title": "Барвинка", "url": "/barvynka/"}])
    t.reload(); t.wait_for_selector("#tl [data-cur]")
    P = []
    for i, (n, w, h, u) in enumerate(PUP):
        g = ctx(f"u{i}", w, h); g.goto(f"{BASE}/klas/?c={code}"); g.fill("#name", n); tap(g, "#b"); g.wait_for_selector("#wait", state="visible"); g.goto(BASE + u, wait_until="domcontentloaded"); P.append(g)
    PG[0] = t; wait(lambda: t.locator("#tb tr").count() == 6, "усі шестеро в таблиці «Прогрес»")
    for i, g in enumerate(P): wait(lambda: vis(g, "#liveB"), f"{PUP[i][3]}: смужка уроку в учня")
    ok(not any("scr" in (v or {}) for v in get(S + "/st").values()), "до відкриття «Екранів» картинок ніхто не шле"); ok(not any(g.evaluate("!!window.EKR") for g in P), "і модуль учням не вантажиться")
    t.click("#ek1"); ok(vis(t, "#ekP") and not vis(t, "#cd") and not vis(t, "#tb"), "«Екрани»: видно лише картки"); shot(t, "pusti")
    wait(lambda: t.evaluate("document.querySelectorAll('.ekc img').length") == 6, "у Пульті картинки всіх шести сторінок", 60); t.wait_for_timeout(2500); shot(t, "ekrany-pk")
    sz = {k: len(v["scr"]) // 1024 for k, v in get(S + "/st").items()}; ok(max(sz.values()) <= 40, f"картинка до 40 КБ: {sz}")
    for i, g in enumerate(P): wait(lambda: "бачить цю сторінку" in g.inner_text("#liveB") or "👁" in g.inner_text("#liveB"), f"{PUP[i][3]}: учень бачить, що вчитель дивиться", 12); shot(g, f"uchen{i}")
    ok(all(g.evaluate("document.documentElement.scrollWidth<=innerWidth+1") for g in P), "смужка не розсуває сторінок")
    g = P[4]; tap(g, "#liveB .ey"); wait(lambda: vis(g, "#ekrD img"), "«що саме?» показує ту саму картинку"); shot(g, "shcho-same"); tap(g, "#ekrD button"); ok(not vis(g, "#ekrD"), "вікно закривається")
    # не на сторінці й без дій
    P[5].evaluate("()=>{Object.defineProperty(document,'hidden',{get:()=>true,configurable:true});document.dispatchEvent(new Event('visibilitychange'))}")
    wait(lambda: "не на сторінці" in t.inner_text(".ekc[data-id=u5]") and not t.locator(".ekc[data-id=u5] img").count(), "учень сховав вкладку: «не на сторінці», картинки немає")
    IDLE = "()=>{const n=Date.now;Date.now=()=>n()+6*6e4;LIVE.send(true);Date.now=n}"
    wait(lambda: P[0].evaluate(IDLE) or t.wait_for_timeout(400) or "без дій 6 хв" in t.inner_text(".ekc[data-id=u0]"), "шість хвилин без дотику: «без дій»"); ids = t.evaluate("[...document.querySelectorAll('.ekc')].map(e=>e.dataset.id)"); ok(ids[:2] == ["u5", "u0"], "кому потрібна увага, ті перші: " + ",".join(ids)); shot(t, "uvaha-pershi")
    t.click("#ekC [data-f=out]"); ok(t.locator(".ekc").count() == 1, "фільтр «Не на сторінці»"); t.click("#ekC [data-f='']")
    P[5].evaluate("()=>{Object.defineProperty(document,'hidden',{get:()=>false,configurable:true});document.dispatchEvent(new Event('visibilitychange'))}"); P[0].evaluate("()=>{dispatchEvent(new Event('pointerdown'));dispatchEvent(new Event('pointerup'));LIVE.send(true)}")
    wait(lambda: not t.locator(".ekc.w").count() and t.locator(".ekc img").count() == 6, "повернувся й торкнувся: позначки зникли, картинка знову є")
    # пауза
    P[4].evaluate("()=>{window.__k=0;window.__c=0;addEventListener('keydown',()=>window.__k++);addEventListener('click',()=>window.__c++,true)}"); t.click("#ekA"); ok(vis(t, "#ekZ") and "Зніметься сама" in t.inner_text("#ekZ"), "у вчителя видно, що пауза триває")
    for i, g in enumerate(P): wait(lambda: vis(g, "#ekrP"), f"{PUP[i][3]}: «Увага на вчителя»", 14)
    shot(P[0], "pauza-tel"); shot(P[1], "pauza-planshet"); shot(P[4], "pauza-pk"); g = P[4]; g.keyboard.press("a"); g.keyboard.press("Escape"); g.keyboard.press("Escape"); g.wait_for_timeout(300); ok(g.evaluate("window.__k") == 0 and vis(g, "#ekrP"), "клавіші й Escape під паузою не діють")
    ok(P[0].evaluate("()=>document.elementFromPoint(180,300).closest('#ekrP')!==null&&document.elementFromPoint(40,620).closest('#ekrP')!==null"), "пауза закриває всю сторінку телефона, смужку теж")
    t.reload(); t.wait_for_selector("#ekZ", state="visible"); ok(vis(t, "#ekP"), "після оновлення Пульта пауза й вкладка на місці"); t.click("#ekZ button")
    for i, g in enumerate(P): wait(lambda: not vis(g, "#ekrP"), f"{PUP[i][3]}: паузу знято", 8)
    t.click("#ekA"); wait(lambda: vis(P[0], "#ekrP"), "друга пауза теж доходить", 14); P[0].evaluate("()=>{const n=Date.now;Date.now=()=>n()+301e3}"); wait(lambda: not vis(P[0], "#ekrP"), "забуту паузу через 5 хвилин знято без учителя", 6); t.click("#ekZ button"); wait(lambda: (get(S + "/meta") or {}).get("pz") is None, "пауза зникла з уроку")
    # велика картка
    wait(lambda: t.locator(".ekc[data-id=u4] img").count() == 1, "картинки повернулись після перезавантаження Пульта"); t.click(".ekc[data-id=u4]"); a = len(get(S + "/st/u4/scr") or ""); wait(lambda: len(get(S + "/st/u4/scr") or "") > a * 2, "відкрита картка отримує чіткішу картинку"); t.wait_for_timeout(500); ok("Данило К." in t.inner_text("#ekB .h"), "на великій картці є ім'я"); shot(t, "velyka")
    t.click("#ekS"); t.wait_for_timeout(600); ok(not vis(t, "#ekB .h>b") and vis(t, "#ekB img") and vis(t, "#ekX"), "«Показати класу»: робота без імені"); shot(t, "pokaz"); t.click("#ekX"); t.wait_for_timeout(300); ok(vis(t, "#ekB .h>b"), "✕ повертає велику картку"); t.click("#ekX"); ok(not vis(t, "#ekB"), "ще раз ✕ закриває"); wait(lambda: (get(S + "/meta") or {}).get("fo") is None, "після закриття великих картинок не просимо")
    # завдання всім
    t.click("#ekV"); shot(t, "zavdannia"); t.click("#ekL [data-i='1']"); wait(lambda: get(S + "/meta/cur") == 1, "«Завдання всім» відкриває завдання 2"); wait(lambda: P[4].url.rstrip("/").endswith("/barvynka"), "учень перейшов на завдання", 25); wait(lambda: "завд. 2" in t.inner_text(".ekc[data-id=u4]") and t.locator(".ekc[data-id=u4] img").count() == 1, "картка показує нову сторінку", 30)
    # телефон учителя: той самий урок
    m = ctx("teach", 360, 654); m.add_init_script("localStorage.setItem('pult',JSON.stringify({code:'%s'}))" % code); m.goto(BASE + "/pult/"); m.wait_for_selector("#ek1", state="visible"); tap(m, "#ek1"); wait(lambda: m.locator(".ekc img").count() >= 5, "Пульт на телефоні: картинки є", 40); m.wait_for_timeout(800); shot(m, "ekrany-tel")
    ok(m.evaluate("document.documentElement.scrollWidth<=innerWidth"), "Пульт на телефоні не ширший за екран"); ok(m.evaluate("[...document.querySelectorAll('#ekT button,#ekC button')].every(b=>{const r=b.getBoundingClientRect();return r.left>=0&&r.right<=innerWidth&&r.height>=36})"), "кнопки вкладки вміщаються й під палець"); tap(m, ".ekc"); m.wait_for_timeout(600); shot(m, "velyka-tel"); tap(m, "#ekX"); m.context.close()
    # прибирання
    PG[0] = t; t.click("#ek0"); ok(vis(t, "#cd") and vis(t, "#tb"), "«Прогрес» повернувся таким, як був"); wait(lambda: not any("scr" in (v or {}) for v in get(S + "/st").values()), "вкладку закрито: картинок на сервері немає", 25)
    for i, g in enumerate(P[:3]): wait(lambda: not vis(g, "#liveB .ey") and "👁" not in g.inner_text("#liveB"), f"учень {i}: напису про вчителя більше немає", 12)
    ok("data:image" not in t.evaluate("JSON.stringify(localStorage)"), "у пам'яті комп'ютера вчителя й Журналі картинок немає")
    t.click("#end"); wait(lambda: get(S) is None, "урок завершено: на сервері порожньо"); t.wait_for_timeout(1500); ok(get(S) is None, "учні нічого не дописали після уроку")
    # домашнє: без екранів і паузи
    t.click("#hwbox summary"); t.click("#dueq [data-q^='7|']"); t.click("#newhw"); t.wait_for_selector("#hwbar"); ok(not vis(t, "#ekT") and not vis(t, "#ekP"), "у домашньому вкладки «Екрани» й паузи немає")
    ok(all(x[3] for x in LOG if x[0] == "PUT" and x[1].endswith("/scr") and x[2] > 100), "база не повертає картинку назад")
    d = [x for x in LOG if x[0] == "403"]; print("відмов бази:", len(d), d[:3]); ok(not errs, "помилок JavaScript немає " + "; ".join(sorted(set(errs))[:4])); b.close()
print("❌ Екрани класу: " + "; ".join(bad) if bad else "✅ Екрани класу працюють"); sys.exit(1 if bad else 0)
