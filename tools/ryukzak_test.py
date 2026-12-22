#!/usr/bin/env python3
"""Перевірки «Мого рюкзака» так, як робить учень: написав, зберіг, відкрив, очистив, відновив.
Запуск: python3 tools/ryukzak_test.py [base_url]   (за замовчуванням http://localhost:8765)
Код виходу 1, якщо якийсь сценарій не пройшов.

Як додати сценарій (наприклад, для Барвинки чи МультСтудії):
    @scenario("Барвинка: малюнок лишається після перезавантаження")
    def _(t):
        pg = t.page("/barvynka/")          # нова вкладка з чистим браузером (рюкзак порожній)
        ...                                 # дії учня через Playwright
        t.check(умова, "що мало бути")      # провал — повідомлення в звіті
Кожен сценарій отримує власний чистий браузер (context), тож сценарії не заважають один одному."""
import os, sys, tempfile, traceback
from playwright.sync_api import sync_playwright

BASE = (sys.argv[1] if len(sys.argv) > 1 else "http://localhost:8765").rstrip("/")
CHROME = os.environ.get("CHROME_PATH") or None
SCEN = []

def scenario(name):
    def deco(fn):
        SCEN.append((name, fn)); return fn
    return deco

class Fail(Exception):
    pass

class T:
    def __init__(self, browser, w=1280, h=860):
        self.ctx = browser.new_context(viewport={"width": w, "height": h}, accept_downloads=True)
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

if __name__ == "__main__":
    bad = 0
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path=CHROME, args=["--no-sandbox"]) if CHROME else p.chromium.launch()
        for name, fn in SCEN:
            t = T(b)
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
    print(f"\nСценаріїв: {len(SCEN)}, не пройшли: {bad}")
    sys.exit(1 if bad else 0)
