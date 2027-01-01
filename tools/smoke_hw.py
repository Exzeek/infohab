"""Димовий тест домашнього завдання (викликає smoke.py).

Firebase і Google Форма підмінені в браузері (page.route), тож тест не ходить у мережу
й не залишає даних. Сценарій:
  Конструктор має «📚 Задати як домашнє» → Пульт з #…&hw=1 розгортає блок домашнього →
  «завтра до 8:00» → домашнє з hw/due/завданнями → учень входить на /klas/?c=КОД, бачить
  термін і відлік, після здачі — ✅ → Пульт: «Здали 1 з 1», «У журнал» лише з ?forma=1,
  рядок v1 з «ДЗ КОД» іде у форму → після терміну /klas/ не пускає."""
import base64, json, re, time, urllib.parse

DBH = re.compile(r"firebasedatabase\.app")
AUTH = re.compile(r"identitytoolkit\.googleapis\.com|securetoken\.googleapis\.com")
FORM = re.compile(r"docs\.google\.com/forms/")
CORS = {"Access-Control-Allow-Origin": "*", "Access-Control-Allow-Methods": "GET,PUT,PATCH,POST,DELETE,OPTIONS",
        "Access-Control-Allow-Headers": "*"}


class FakeDB:
    def __init__(self):
        self.d = {}

    def _sv(self, v):
        if isinstance(v, dict):
            if v.get(".sv") == "timestamp":
                return int(time.time() * 1000)
            return {k: self._sv(x) for k, x in v.items()}
        return v

    def _walk(self, path, make=False):
        node, ks = self.d, [k for k in path.strip("/").split("/") if k]
        for k in ks[:-1]:
            if not isinstance(node.get(k), dict):
                if not make:
                    return None, None
                node[k] = {}
            node = node[k]
        return node, (ks[-1] if ks else None)

    def get(self, path):
        node, k = self._walk(path)
        return self.d if k is None and node is not None else (node.get(k) if isinstance(node, dict) else None)

    def put(self, path, v):
        node, k = self._walk(path, True)
        if v is None:
            node.pop(k, None)
        else:
            node[k] = self._sv(v)

    def patch(self, path, v):
        for k, x in v.items():
            self.put(path.rstrip("/") + "/" + k, x)


def pidminyty(c, db, uid, posts):
    """Firebase і Google Форма в цьому браузері підмінені: база db, учень чи вчитель uid, рядки форми в posts."""
    def on_db(route, req):
        if req.method == "OPTIONS":
            return route.fulfill(status=204, headers=CORS)
        path = urllib.parse.urlparse(req.url).path[:-5]   # без «.json»
        body = req.post_data
        if req.method == "GET" and "event-stream" in (req.headers.get("accept") or ""):
            ev = "event: put\ndata: " + json.dumps({"path": "/", "data": db.get(path)}) + "\n\n"
            return route.fulfill(status=200, headers={**CORS, "Content-Type": "text/event-stream"}, body=ev)
        if req.method in ("PUT", "POST"):
            db.put(path, json.loads(body))
        elif req.method == "PATCH":
            db.patch(path, json.loads(body))
        elif req.method == "DELETE":
            db.put(path, None)
        route.fulfill(status=200, headers={**CORS, "Content-Type": "application/json"}, body=json.dumps(db.get(path)))

    def on_auth(route, req):
        if req.method == "OPTIONS":
            return route.fulfill(status=204, headers=CORS)
        j = {"idToken": "t-" + uid, "refreshToken": "r-" + uid, "localId": uid, "expiresIn": "3600",
             "id_token": "t-" + uid, "refresh_token": "r-" + uid, "user_id": uid, "expires_in": "3600"}
        route.fulfill(status=200, headers={**CORS, "Content-Type": "application/json"}, body=json.dumps(j))

    def on_form(route, req):
        posts.append(req.post_data or "")
        route.fulfill(status=200, headers=CORS, body="ok")
    c.route(DBH, on_db)
    c.route(AUTH, on_auth)
    c.route(FORM, on_form)


def run(browser, base, problems, shots=None):
    db, posts, errs = FakeDB(), [], []

    def ctx(uid, forma=False):
        c = browser.new_context()
        if forma:
            c.add_init_script("try{localStorage.setItem('uk-forma','1')}catch(e){}")

        pidminyty(c, db, uid, posts)
        pg = c.new_page()
        pg.on("dialog", lambda d: d.accept())
        pg.on("pageerror", lambda e: errs.append(f"{pg.url.split('#')[0]}: {str(e)[:140]}"))
        return c, pg

    def bad(msg):
        problems.append("домашнє: " + msg)

    cat = json.load(open("site/catalog.json", encoding="utf-8"))
    pick = [x for x in cat if x.get("w") != "t" and str(x.get("u", "")).startswith("/a/")][:2]
    d = {"n": "ДЗ тест", "k": "5", "b": [[x["i"], 10, ""] for x in pick]}
    h = base64.urlsafe_b64encode(json.dumps(d, ensure_ascii=False).encode()).decode().rstrip("=")

    tc, tp = ctx("teacher")
    try:
        tp.goto(base + "/konstruktor/", wait_until="load")
        if not tp.locator("#bHw").count():
            bad("у Конструкторі немає кнопки «Задати як домашнє» (#bHw)")
        tp.goto(base + "/pult/#d=" + h + "&hw=1", wait_until="load")
        tp.wait_for_function("document.querySelector('#hwbox')&&document.querySelector('#hwbox').open", timeout=8000)
        tp.click("#dueq [data-q^='1|']")
        tp.click("#newhw")
        tp.wait_for_selector("#hwbar", timeout=8000)
        code = next((c for c, v in (db.get("s") or {}).items() if (v.get("meta") or {}).get("hw")), None)
        if not code:
            return bad("Пульт не створив домашнє в базі")
        m = db.get(f"s/{code}/meta")
        hh = tp.evaluate(f"new Date({m['due']}).getHours()+':'+new Date({m['due']}).getMinutes()")
        if hh != "8:0":
            bad(f"«завтра до 8:00» дало час {hh}")
        if len(m.get("tasks") or []) != len(pick):
            bad(f"у домашньому {len(m.get('tasks') or [])} завдань замість {len(pick)}")
        if tp.locator("#hwJ").count():
            bad("кнопка «У журнал» видна без ?forma=1")
    except Exception as e:
        return bad("Пульт: " + str(e)[:120])

    sc, sp = ctx("stud1")
    try:
        sp.goto(f"{base}/klas/?c={code}", wait_until="load")
        sp.fill("#name", "Оля К.")
        sp.click("#b")
        sp.wait_for_function("(document.querySelector('#hwi')||{}).textContent?.includes('залишилось')", timeout=8000)
        db.put(f"s/{code}/st/stud1/r/0", {"v": 1, "d": 3, "t": 3, "g": 10, "e": 1, "x": "В1:10"})
        sp.evaluate(f"localStorage.setItem('live-done-{code}',JSON.stringify({{0:10}}))")
        sp.reload(wait_until="load")
        sp.wait_for_selector("#tl .ok", timeout=8000)
        if shots:
            sp.set_viewport_size({"width": 420, "height": 800}); sp.screenshot(path=shots + "/klas.png")
    except Exception as e:
        bad("сторінка учня /klas/: " + str(e)[:120])

    fc, fp = ctx("teacher", forma=True)
    try:
        fp.add_init_script(f"localStorage.setItem('pult',JSON.stringify({{code:'{code}'}}))")
        fp.goto(base + "/pult/", wait_until="load")
        fp.wait_for_function("(document.querySelector('#hwsum')||{}).textContent?.includes('Здали: 1 з 1')", timeout=10000)
        fp.click("#hwJ")
        fp.wait_for_function("(document.querySelector('#hwJ')||{}).textContent?.includes('Надіслано в журнал')", timeout=8000)
        if len(posts) != 1 or urllib.parse.quote("ДЗ " + code) not in posts[0].replace("+", "%20"):
            bad(f"у журнал пішло {len(posts)} рядк., очікувався 1 з «ДЗ {code}»")
    except Exception as e:
        bad("«У журнал»: " + str(e)[:120])

    # 📒 журнал: Пульт зберігає оцінки на комп'ютері вчителя → /zhurnal/ «Підсумок за семестр»
    try:
        fp.wait_for_function("(()=>{const J=JSON.parse(localStorage.getItem('pult-jrnl')||'null');return J&&Object.values(J.L).some(l=>Object.values(l.st).some(s=>s.n==='Оля К.'&&s.g===10))})()", timeout=8000)
        jp = fc.new_page()
        jp.goto(base + "/zhurnal/", wait_until="load")
        jp.wait_for_selector("#sOut td.sem input", timeout=8000)
        v = jp.evaluate("[...document.querySelectorAll('#sOut tbody tr')].map(r=>r.querySelector('td.l').textContent+'='+r.querySelector('td.sem input').value)")
        if v != ["Оля К.=10"]:
            bad(f"підсумок за семестр показав {v}, очікувалось ['Оля К.=10']")
        jp.close()
    except Exception as e:
        bad("журнал /zhurnal/: " + str(e)[:120])

    try:
        db.put(f"s/{code}/meta/due", int(time.time() * 1000) - 60000)
        sp.click("#out")
        sp.fill("#code", code)
        sp.fill("#name", "Петро М.")
        sp.click("#b")
        sp.click("#whoN")   # за цим комп'ютером щойно була Оля: сайт питає, чи це інший учень
        sp.wait_for_function("(document.querySelector('#err')||{}).textContent?.includes('минув')", timeout=8000)
    except Exception as e:
        bad("після терміну учня ще пускає: " + str(e)[:120])
    if shots:
        fp.set_viewport_size({"width": 1100, "height": 900}); fp.screenshot(path=shots + "/pult.png")
    for x in errs:
        if not re.search(r"goatcounter|gc\.zgo\.at|Failed to fetch|NetworkError|Load failed", x):
            bad("помилка JS " + x)
    for c in (tc, sc, fc):
        c.close()
    return code
