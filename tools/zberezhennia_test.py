#!/usr/bin/env python3
"""Збереження даних (аудит, робота 5). python3 tools/zberezhennia_test.py http://localhost:8765 [zviazok|dvoie|zhurnal|vidrazu]
zviazok — зв'язок зник посеред уроку: «Надіслано» не бреше, оцінка доходить сама, навіть якщо сторінку закрили чи оновили без мережі; урок завершили раніше — учень про це знає;
dvoie   — двоє учнів за одним комп'ютером: у кожного свій рядок у Пульті й свій прогрес, перший повертається й нічого не втрачає, чуже ім'я саме не підставляється;
zhurnal — копія журналу: картка після уроку, дата, нагадування, інший комп'ютер, злиття без втрати оцінок, забуте домашнє, повна пам'ять браузера.
Firebase підмінено (tools/baza_mock.py). SHOTS=тека — знімки."""
import json, os, re, sys, tempfile, time
from playwright.sync_api import sync_playwright
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from baza_mock import *
A = sys.argv[1:]; BASE = (A[0] if A and A[0].startswith("http") else "http://localhost:8765").rstrip("/"); PART = [x for x in A if not x.startswith("http")] or ["zviazok", "dvoie", "zhurnal", "vidrazu"]
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); SHOTS = os.environ.get("SHOTS"); bad = []
def ok(c, t): print("✅" if c else "❌", t, flush=True); c or bad.append(t)
INIT = """(()=>{const R=u=>String(u).replace(/^https:\\/\\/[^/]*firebasedatabase\\.app\\//,'%s').replace(/^https:\\/\\/(identitytoolkit|securetoken)\\.googleapis\\.com\\//,'%s'),f=window.fetch;window.fetch=(u,o)=>f(typeof u==='string'?R(u):u,o);
const E=window.EventSource;window.EventSource=function(u){return new E(R(u))};try{localStorage.setItem('ih-tour-pult','1');localStorage.setItem('ih-tour-kit','1')}catch(e){}})()""" % (FB, FB)
L1, L2 = "/a/TxvzcRe3CvzHG8BNdVc2M2/", "/a/L39rrBToq3ReSEwSr593La/"
def row(name, g, d=10): return f"v1|5|Тема|5-А|{name}|1|01.01|{g}|{d}/10|x|1|10 хв|x|x|завершено|" + ",".join(f"В{i}:1" for i in range(d))
def urok(code, tasks=(L1, L2), owner="teacher", **m): DB.setdefault("s", {})[code] = {"owner": owner, "meta": dict({"open": True, "cur": -1, "t": int(time.time() * 1000), "lbl": "5-А", "tasks": [{"title": f"Завдання {i + 1}", "url": u} for i, u in enumerate(tasks)]}, **m)}
def st(code): return {v.get("n"): v for v in ((get("s/" + code) or {}).get("st") or {}).values()}
def until(f, s=25):
    t = time.time()
    while time.time() - t < s:
        try:
            v = f()
            if v: return v
        except Exception: pass
        (PG and PG[-1] or time).__class__; [g.wait_for_timeout(200) for g in PG[-1:]] or time.sleep(.2)
    return None
PG = []; errs = []
with sync_playwright() as p:
    ex = os.environ.get("CHROME_PATH") or os.environ.get("CHROMIUM")
    b = p.chromium.launch(args=["--no-sandbox"] if ex else [], **({"executable_path": ex} if ex else {}))
    def ctx(w=1366, h=768, sw="block", **k):
        c = b.new_context(viewport={"width": w, "height": h}, service_workers=sw, has_touch=w < 1000, is_mobile=w < 1000, locale="uk-UA", accept_downloads=True, **k); c.add_init_script(INIT); return c
    def page(c):
        g = c.new_page(); g.set_default_timeout(20000); g.on("dialog", lambda d: (DLG.append(d.message), d.accept())); g.on("pageerror", lambda e: errs.append(g.url[-40:] + ": " + str(e)[:160])); PG.append(g); return g
    DLG = []
    def shot(g, n): SHOTS and g.screenshot(path=f"{SHOTS}/{n}.png")
    def enter(g, code, name, other=None):
        g.goto(BASE + "/klas/?c=" + code); g.fill("#name", name); g.click("#b")
        if other is not None: g.click("#whoN" if other else "#whoY")
        g.wait_for_selector("#wait", state="visible")
    def lesson(g, u):
        g.goto(BASE + u); g.wait_for_function("window.LIVE&&document.getElementById('liveB')&&/Завдання/.test(document.getElementById('liveB').textContent)")
    def deliver(g, name, n): g.evaluate("r=>{window.__urow=()=>r;window.open('https://docs.google.com/forms/x?entry.1997531456='+encodeURIComponent(r))}", row(name, n))
    seen = lambda g, t, s=8: until(lambda: t in g.inner_text("body"), s)

    if "vidrazu" in PART:
        # середовище пише роботу з паузою: закрили вкладку одразу після дії — зміна все одно має лишитись
        for e, act in (("dokument", "()=>{const d=document.querySelector('#doc');d.innerHTML='<p>Збереглось</p>';d.dispatchEvent(new InputEvent('input',{bubbles:true}))}"), ("fotolab", "()=>document.querySelector('#oFlip').click()"), ("internet", "()=>document.querySelector('#hReset').click()"),
                       ("roboarena", "()=>document.querySelector('#mapRnd').click()"), ("multstudiia", "()=>__MS.addActor('ball')")):
            g = page(ctx()); g.goto(BASE + f"/seredovyshcha/{e}/?set=", wait_until="load"); g.wait_for_function("window.KIT&&KIT.set"); g.wait_for_timeout(2500)
            g.evaluate("()=>{document.querySelectorAll('dialog[open]').forEach(d=>d.close());window.__st=0;const o=KIT.store;KIT.store=v=>{window.__st++;o(v)}}")
            # та сама мить: дія, пауза ще не минула, сторінку закривають
            r = g.evaluate("a=>{eval('('+a+')()');const b=__st;dispatchEvent(new Event('pagehide'));return[b,__st,Object.keys(localStorage).filter(k=>k.startsWith('env-data-')).length]}", act)
            ok(r[0] == 0 and r[1] == 1 and r[2] > 0, f"{e}: закрили одразу після дії, зміну записано {r}"); g.context.close()
        g = page(ctx()); g.goto(BASE + "/seredovyshcha/dokument/?set=", wait_until="load"); g.wait_for_function("window.KIT&&KIT.set"); g.evaluate("()=>{document.querySelectorAll('dialog[open]').forEach(d=>d.close());const o=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){if(k.startsWith('env-data-'))throw new DOMException('full','QuotaExceededError');return o.call(this,k,v)};KIT.store({html:'x'})}")
        ok("заповнена" in g.inner_text(".toast"), "пам'ять браузера заповнена: учня попереджено"); SHOTS and g.screenshot(path=f"{SHOTS}/povna.png"); g.context.close()
    if "zviazok" in PART:
        urok("11111"); c = ctx(360, 654, "allow"); g = page(c); enter(g, "11111", "Оля К."); g.evaluate("navigator.serviceWorker.ready.then(()=>1)"); g.wait_for_timeout(2500)
        lesson(g, L1); g.wait_for_timeout(1500); deliver(g, "Оля К.", 9); ok(seen(g, "✅ Надіслано вчителю") and until(lambda: st("11111")["Оля К."]["r"]["0"]["g"] == 9), "зв'язок є: оцінка в учителя, тоді «Надіслано»")
        lesson(g, L2); g.wait_for_timeout(2500); c.set_offline(True); deliver(g, "Оля К.", 11); w = seen(g, "Немає зв'язку. Оцінку збережено"); t = g.inner_text("body"); shot(g, "1-nema-zviazku")
        ok(w and "✅ Надіслано" not in t, "зв'язок зник: сторінка чесно каже, що оцінка чекає"); ok(not (st("11111")["Оля К."]["r"].get("1") or {}).get("g"), "в учителя цієї оцінки ще немає")
        c.set_offline(False); ok(seen(g, "Зв'язок повернувся", 25) and until(lambda: st("11111")["Оля К."]["r"]["1"]["g"] == 11), "зв'язок повернувся: оцінка дійшла сама"); shot(g, "2-povernuvsia"); ok(st("11111")["Оля К."]["r"]["0"]["g"] == 9, "перша оцінка на місці"); ok(not g.evaluate("localStorage.getItem('live-out')"), "черга порожня")
        # без мережі оновили сторінку, зробили урок, закрили вкладку
        urok("11112"); enter(g, "11112", "Оля К."); lesson(g, L2); g.wait_for_timeout(1500); c.set_offline(True); g.reload(); g.wait_for_function("window.LIVE&&document.getElementById('liveB')")
        ok("Завдання 2/2" in until(lambda: g.inner_text("#liveB")), "без мережі сторінка пам'ятає, котре це завдання уроку"); deliver(g, "Оля К.", 10); ok(seen(g, "Оцінку збережено"), "без мережі після оновлення сторінки оцінка збережена"); g.close(); PG.pop(); c.set_offline(False)
        g = page(c); g.goto(BASE + "/klas/"); ok(until(lambda: st("11112")["Оля К."]["r"]["1"]["g"] == 10), "вкладку закрили: оцінка дійшла з наступного відкриття сайту, до свого завдання")
        # урок завершили, поки учень був без зв'язку
        urok("11113"); enter(g, "11113", "Оля К."); lesson(g, L1); g.wait_for_timeout(1500); c.set_offline(True); deliver(g, "Оля К.", 8); seen(g, "Оцінку збережено"); DB["s"].pop("11113"); c.set_offline(False)
        ok(seen(g, "уже завершено, оцінка не дійшла", 30), "урок завершили раніше: учень бачить, що оцінка не дійшла, і що робити"); shot(g, "3-zaversheno"); ok(until(lambda: g.evaluate("JSON.parse(localStorage.getItem('live')||'{}').end"), 20), "завершений урок більше не підписує учня")
        g.goto(BASE + "/klas/"); ok(g.locator("#f").is_visible(), "на «Увійти на урок» знову форма"); c.close(); PG.clear()

    if "dvoie" in PART:
        urok("22221"); n0 = len(SIGN); c = ctx(); g = page(c); enter(g, "22221", "Оля К."); lesson(g, L1); g.wait_for_timeout(1200); deliver(g, "Оля К.", 9); until(lambda: st("22221")["Оля К."]["r"]["0"]["g"] == 9)
        g.evaluate("localStorage.setItem('ih-xp',JSON.stringify({t:120}));localStorage.setItem('ots-k',JSON.stringify({'22221/a/x/':{g:9}}));localStorage.setItem('env-tablytsi-t1','{\"done\":[1,2]}');localStorage.setItem('pult-x','учитель');localStorage.setItem('fririder-theme','1')")
        g.goto(BASE + "/klas/"); ok(True, "—"); g.evaluate("LIVE.leave()"); g.goto(BASE + "/klas/?c=22221"); ok(g.input_value("#name") == "" and "Я Оля К." in g.inner_text("#was"), "чуже ім'я не вписане, його можна взяти одним дотиком"); shot(g, "4-vkhid")
        g.fill("#name", "Петро М."); g.click("#b"); ok("Оля К." in g.inner_text("#who") and g.locator("#whoN").is_visible(), "сайт питає, чи це той самий учень"); shot(g, "5-khto"); g.click("#whoN"); g.wait_for_selector("#wait", state="visible")
        k = g.evaluate("Object.keys(localStorage)"); ok(not [x for x in k if x in ("ih-xp", "ots-k", "env-tablytsi-t1", "ih-proof") or x.startswith("live-done-")] and "pult-x" in k and "fririder-theme" in k, f"другий учень починає з чистого аркуша, дані вчителя й налаштування на місці {[x for x in k if x.startswith(('ots', 'ih-', 'env'))]}")
        lesson(g, L1); ok("Оля К." not in until(lambda: g.inner_text("body")), "у уроці немає результату першого учня"); g.wait_for_timeout(1200); deliver(g, "Петро М.", 6); until(lambda: st("22221")["Петро М."]["r"]["0"]["g"] == 6)
        s = st("22221"); ok(s["Оля К."]["r"]["0"]["g"] == 9 and s["Петро М."]["r"]["0"]["g"] == 6 and len(get("s/22221/st")) == 2, "у Пульті два рядки, у кожного своя оцінка")
        g.evaluate("LIVE.leave()"); enter(g, "22221", "оля к", True); s = st("22221"); ok(len(get("s/22221/st")) == 2 and until(lambda: st("22221").get("оля к", {}).get("r", {}).get("0", {}).get("g") == 9), "перша повернулась: той самий рядок, оцінка на місці"); ok(g.evaluate("JSON.parse(localStorage.getItem('ih-xp')||'{}').t") == 120 and g.evaluate("!!localStorage.getItem('ots-k')"), "її прогрес повернувся")
        ok(len(SIGN) - n0 == 2, f"входів на сервер рівно два: {len(SIGN) - n0}")
        g.evaluate("LIVE.leave()"); g.goto(BASE + "/klas/?c=22221"); g.click("#was button"); g.click("#b"); ok(until(lambda: g.locator("#wait").is_visible()), "своє ім'я одним дотиком, без зайвого запитання")
        # учитель і учень на одному пристрої: вхід учителя не міняється
        g.evaluate("localStorage.setItem('pult-hist',JSON.stringify([{c:'1',t:1}]))"); u = g.evaluate("JSON.parse(localStorage.getItem('fb-auth')).uid"); g.evaluate("LIVE.leave()"); enter(g, "22221", "Іра Б.", True); ok(g.evaluate("JSON.parse(localStorage.getItem('fb-auth')).uid") == u, "пристрій учителя не втрачає доступу до своїх уроків")
        # ім'я з учорашнього уроку
        g.evaluate("localStorage.setItem('live',JSON.stringify({code:'22221',name:'Оля К.',at:Date.now()-3*36e5}))"); g.goto(BASE + L2); ok(until(lambda: not g.evaluate("localStorage.getItem('live')"), 10), "ім'я з давнього уроку не підписує наступного учня")
        ok(g.evaluate("async()=>{for(const u of ['/site/uchni.js','/site/skrynia.js'])await new Promise(r=>{const s=document.createElement('script');s.src=u;s.onload=r;document.head.append(s)});return UCHNI.PUPIL.source===SKR.PUPIL.source&&UCHNI.LES.source===SKR.LES.source}"), "перелік даних учня в uchni.js і skrynia.js однаковий")
        ok(g.evaluate("['Оля|Оля К.','оля к|Оля К.','Марк|Марко П.','Оля К.|Оля С.','Оля К.|Петро К.'].map(x=>UCHNI.same(...x.split('|'))).join()") == "true,true,false,false,false", "схожі імена розрізняємо"); c.close(); PG.clear()

    if "zhurnal" in PART:
        c = ctx(); g = page(c); g.goto(BASE + "/pult/"); g.fill("#lbl", "5-А"); g.click("#new"); g.wait_for_selector("#live", state="visible"); code = until(lambda: re.fullmatch(r"\d{5}", g.inner_text("#cd").strip()) and g.inner_text("#cd").strip()); uid = get(f"s/{code}/owner")
        setv(f"s/{code}/meta/tasks", [{"title": "Урок", "url": L1}])
        def pup(code, i, n, gr, **k): setv(f"s/{code}/st/{i}", dict({"n": n, "ti": 0, "ts": int(time.time() * 1000), "r": {"0": {"v": 1, "d": 10, "t": 10, "g": gr}}}, **k)); tell(f"s/{code}/st/{i}", "put", get(f"s/{code}/st/{i}"))
        pup(code, "p1", "Оля К.", 9); pup(code, "p2", "Петро М.", 7); setv(f"s/{code}/st/p3", {"n": "Іра Б.", "ts": 1000, "r": {"0": {"v": 1, "d": 2, "t": 10}}}); g.reload(); g.wait_for_selector("#tb tr:nth-child(3)"); DLG.clear()
        g.evaluate("for(const k in SEEN)SEEN[k]=0"); g.click("#end"); g.wait_for_selector("#kopc"); ok(DLG and "Іра Б." in DLG[0] and "Оля" not in DLG[0], "перед завершенням видно, хто без зв'язку ще не здав"); ok("Копії журналу ще немає" in g.inner_text("#kopc"), "після уроку сайт пропонує зберегти копію журналу"); shot(g, "6-pislia-uroku")
        with g.expect_download() as d: g.click("#kopB")
        f = os.path.join(tempfile.mkdtemp(), d.value.suggested_filename); d.value.save_as(f); ok(re.fullmatch(r"zhurnal-urokinfo-\d{4}-\d\d-\d\d\.json", d.value.suggested_filename) and "сьогодні" in g.inner_text("#kopc") and "усі уроки" in g.inner_text("#kopc"), "копію збережено, дата на екрані")
        g.goto(BASE + "/zhurnal/"); ok(not g.locator("#kop").is_visible(), "свіжа копія є: журнал не нагадує"); g.fill("[data-ov]", "12"); g.press("[data-ov]", "Tab")
        # нові оцінки після копії та тиждень по тому
        g.evaluate("(()=>{const J=JSON.parse(localStorage['pult-jrnl']);J.L['99999-1']={c:'99999',t:Date.now(),lbl:'5-А',tasks:['Ще'],st:{p1:{n:'Оля К.',g:11,gn:1,of:1,p:100}}};localStorage['pult-jrnl']=JSON.stringify(J);const b=JSON.parse(localStorage['pult-jrnl-bak']);b.t-=8*864e5;localStorage['pult-jrnl-bak']=JSON.stringify(b)})()")
        g.reload(); ok(g.locator("#kop").is_visible() and "нов" in g.inner_text("#kop"), "через тиждень журнал нагадує про нові уроки"); shot(g, "7-zhurnal")
        with g.expect_download() as d: g.click("#kop button")
        d.value.save_as(f); full = json.load(open(f))
        # інший комп'ютер: порожній і такий, де вже є цей урок без однієї оцінки
        c2 = ctx(); h = page(c2); h.goto(BASE + "/zhurnal/#kopiia"); ok(h.locator("#pIo").is_visible(), "посилання веде одразу на копію"); h.set_input_files("#imp", f); ok(until(lambda: "Додано уроків: 2" in h.inner_text("#ioMsg")), "інший комп'ютер: усі уроки з копії додано")
        k = h.evaluate("[JSON.parse(localStorage['pult-jrnl']).L,JSON.parse(localStorage['pult-jrnl-x'])]"); ok(k[0] == full["J"]["L"] and k[1] == full["X"] and list(k[1]["ov"].values()) == [12], "жодної оцінки не втрачено, разом із ручними правками"); h.click("[data-t=sum]"); ok("Оля К." in h.inner_text("#sOut") and "Петро М." in h.inner_text("#sOut"), "підсумок показує тих самих учнів"); shot(h, "8-inshyi-pk")
        kk = [x for x in full["J"]["L"] if x.startswith(code)][0]
        h.evaluate("k=>{const J=JSON.parse(localStorage['pult-jrnl']),s=J.L[k].st;s.p1.g=null;s.p2.g=10;delete s.p3;s.p4={n:'Новий У.',g:8,gn:1,of:1,p:100};localStorage['pult-jrnl']=JSON.stringify(J)}", kk); h.reload(); h.click("[data-t=io]"); h.set_input_files("#imp", f); until(lambda: "Додано" in h.inner_text("#ioMsg")); s = h.evaluate("k=>JSON.parse(localStorage['pult-jrnl']).L[k].st", kk)
        ok([s[x]["g"] for x in ("p1", "p2", "p4")] == [9, 10, 8] and "p3" in s, f"злиття двох комп'ютерів: відсутня оцінка повернулась, наявна не затерта {[s[x]['g'] for x in s]}"); c2.close(); PG.pop()
        # домашнє, яке вчитель більше не відкривав; старе зникає з сервера лише після запису
        t0 = int(time.time() * 1000); urok("33331", (L1,), uid, hw=1, due=t0 - 9 * 864 * 10**5, lbl="5-Б"); DB["s"]["33331"]["st"] = {"z1": {"n": "Ліна Г.", "ts": t0, "r": {"0": {"v": 1, "d": 9, "t": 10, "g": 10}}}}
        g.evaluate("t=>{localStorage.setItem('pult-hist',JSON.stringify([{c:'33331',t:t-12*864e5,due:t-9*864e5,lbl:'5-Б'}]))}", t0); g.goto(BASE + "/pult/"); ok(until(lambda: "Ліна Г." in g.evaluate("localStorage['pult-jrnl']")), "забуте домашнє: оцінки потрапили в журнал"); ok(until(lambda: not get("s/33331")), "і лише тоді зникли з сервера")
        # два уроки підряд: учні першого не потрапляють у другий
        urok("33332", (L1,), uid, lbl="6-А"); urok("33333", (L1,), uid, lbl="7-А"); DB["s"]["33332"]["st"] = {"q1": {"n": "Шостак Ш.", "ts": t0, "r": {"0": {"v": 1, "d": 9, "t": 10, "g": 10}}}}
        g.evaluate("show('33332')"); g.wait_for_selector("#tb tr"); g.evaluate("show('33333')"); g.wait_for_timeout(2500); J = json.loads(g.evaluate("localStorage['pult-jrnl']"))["L"]; ok([x for x in J if x.startswith("33332")] and not [x for x in J if x.startswith("33333")], "перемкнули урок: учні не змішалися")
        # пам'ять браузера заповнена
        g.evaluate("()=>{const s=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){if(k==='pult-jrnl')throw new DOMException('q','QuotaExceededError');return s.call(this,k,v)};CODE='33332';ST={q:{n:'А Б',ts:1}};jSave()}"); ok("не вміщає" in g.inner_text("body"), "пам'ять браузера заповнена: сайт попереджає, а не мовчить"); c.close()
    ok(not errs, f"помилок на сторінках немає {errs[:3]}"); b.close()
print("РАЗОМ:", "усе гаразд" if not bad else f"{len(bad)} не пройшло"); sys.exit(1 if bad else 0)
