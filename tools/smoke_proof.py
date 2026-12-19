"""Димовий тест захисту оцінки від підробки (site/proof.js; викликає smoke.py).

Сценарій на телефоні 400px у світлій і темній темі:
  урок (рушій LS): прогрес → «Завершити» → картка «🛡 Справжній результат» з кодом перевірки;
  оцінку на екрані змінили (як у панелі розробника) → повертається справжня + попередження;
  оновлення сторінки (F5) → результат і код лишаються; запис у localStorage змінили → «недійсний»;
  середовище (kit.js): здача → картка з кодом; оцінку в збереженні змінили → «змінили вручну»;
  квест і практична: proof.js бачить рядок результату; Пульт показує той самий код;
  /perevirka/: правильний код → ✅, чужий → ❌.
Окремо: python tools/smoke_proof.py http://localhost:8765 [тека для скриншотів]"""
import json, sys, urllib.parse

NAME = "Петренко Іван"
LESSON = "/a/12KHdEtH8MmaYzqGG2QhgG/"
OTHERS = ("/a/64SZxGV7eRipMZJuDjTJNj/", "/a/1S1rDBQuw7GRvJrK7K7A1L/", "/a/2iHKDvrRvPSquDAi9LJJPT/")
ENV = "/seredovyshcha/tablytsi/"
CLOSE = "()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close())"
SUBMIT = "()=>{document.querySelectorAll('dialog[open]').forEach(d=>d.close());const sd=document.querySelector('.k-side');if(sd)sd.classList.remove('min');const b=[...document.querySelectorAll('#kSubmit,#kRedo')].find(x=>!x.hidden);if(b)b.click();return !!b}"


def run(browser, base, problems, shots=None):
    def bad(msg):
        problems.append("захист оцінки: " + msg)

    def shot(pg, name, sel=None):
        if not shots:
            return
        try:
            if sel and pg.locator(sel).count():
                pg.locator(sel).first.scroll_into_view_if_needed()
                pg.wait_for_timeout(300)
            pg.screenshot(path=f"{shots}/{name}.jpg", type="jpeg", quality=55)
        except Exception:
            pass

    for scheme in ("light", "dark"):
        ctx = browser.new_context(viewport={"width": 400, "height": 860}, color_scheme=scheme,
                                  device_scale_factor=1.5, locale="uk-UA")
        ctx.route("**/*goatcounter*", lambda r, q: r.abort())
        pg = ctx.new_page()
        errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)[:160]))
        pg.on("dialog", lambda d: d.accept())
        T = f"[{scheme}]"
        try:
            # 1) урок: виконати частину, завершити → картка з кодом
            pg.goto(base + LESSON, wait_until="load")
            pg.wait_for_timeout(1500)
            pg.evaluate(CLOSE)
            pg.evaluate("""()=>{const S=__LS.S;S.ex[0]={tries:1,done:true,pts:1};S.ex[1]={tries:2,done:true,pts:.6};
              S.t0=Date.now()-900000;S.lastTick=Date.now();document.getElementById('finish').click()}""")
            pg.wait_for_timeout(1200)
            pg.evaluate(f"""()=>{{document.querySelectorAll('dialog[open]').forEach(d=>d.close());if(__LS.showTab)__LS.showTab('res');
              const j=document.getElementById('jName');if(j){{j.value={json.dumps(NAME)};j.dispatchEvent(new Event('input',{{bubbles:true}}))}}}}""")
            pg.wait_for_selector("#ihProof", timeout=8000)
            pg.wait_for_timeout(3000)
            g = int(pg.inner_text("#rGrade").strip())
            code = pg.evaluate(f"()=>IHPROOF.code(location.pathname,{json.dumps(NAME)},{g})")
            card = pg.inner_text("#ihProof")
            if code not in card or NAME not in card:
                bad(f"{T} урок: у картці нема коду {code} або імені ({card[:80]!r})")
            shot(pg, f"urok-rezultat-{scheme}", "#ihProof")
            # 2) підміна в DOM (як у панелі розробника)
            fake = 12 if g != 12 else 11
            pg.evaluate(f"()=>{{document.getElementById('rGrade').textContent='{fake}'}}")
            pg.wait_for_timeout(600)
            now = pg.inner_text("#rGrade").strip()
            if now != str(g):
                bad(f"{T} урок: підмінена оцінка {fake} лишилась на екрані ({now}), очікувалось {g}")
            if not pg.locator("#ihpT").count() or "вручну" not in pg.inner_text("#ihpT"):
                bad(f"{T} урок: нема попередження про ручну зміну оцінки")
            shot(pg, f"urok-pidmina-{scheme}", "#rGrade")
            pg.evaluate("()=>{const c=document.querySelector('#ihProof .g');if(c)c.textContent='12'}")
            pg.wait_for_timeout(400)
            if pg.inner_text("#ihProof .g").strip() != str(g):
                bad(f"{T} урок: оцінку в самій картці вдалося змінити")
            pg.wait_for_timeout(2800)
            if "змінювали вручну" not in pg.inner_text("#ihProof"):
                bad(f"{T} урок: картка не каже, що оцінку змінювали")
            shot(pg, f"urok-kartka-pislia-pidminy-{scheme}", "#ihProof")
            # 3) F5 — результат і код лишаються
            pg.reload(wait_until="load")
            pg.wait_for_timeout(2500)
            pg.evaluate(CLOSE)
            if not pg.locator("#ihProofTop").count():
                bad(f"{T} урок: після оновлення сторінки збереженого результату не видно")
            else:
                top = pg.inner_text("#ihProofTop")
                if code not in top or str(g) not in top:
                    bad(f"{T} урок: після F5 нема оцінки {g} або коду {code}")
                shot(pg, f"urok-pislia-F5-{scheme}", "#ihProofTop")
            # 4) підміна збереженого запису в localStorage
            pg.evaluate("""()=>{const D=JSON.parse(localStorage.getItem('ih-proof'));for(const k in D)for(const r of D[k])r.g=12;
              localStorage.setItem('ih-proof',JSON.stringify(D))}""")
            pg.reload(wait_until="load")
            pg.wait_for_timeout(2500)
            pg.evaluate(CLOSE)
            t = pg.inner_text("#ihProofTop") if pg.locator("#ihProofTop").count() else ""
            if "недійсн" not in t:
                bad(f"{T} урок: змінений у localStorage запис не позначено недійсним ({t[:80]!r})")
            shot(pg, f"urok-localstorage-{scheme}", "#ihProofTop")
            # 5) підміна прямо в рушії (консоль) після завершення
            pg.evaluate("""()=>{const S=__LS.S;S.ex[0]={tries:1,done:true,pts:1};S.t0=Date.now()-900000;document.getElementById('finish').click()}""")
            pg.wait_for_timeout(3000)
            pg.evaluate("()=>{__LS.S.frozen.grade=12}")
            pg.wait_for_timeout(3000)
            if "змінили вручну" not in pg.inner_text("#ihProof"):
                bad(f"{T} урок: зміну оцінки через консоль не помічено")
        except Exception as e:
            bad(f"{T} урок: {str(e)[:140]}")

        try:
            # 6) середовище: здача → картка з кодом; зміна збереження → попередження
            pg.add_init_script(f"try{{localStorage.setItem('env-who',JSON.stringify({{n:{json.dumps(NAME)},c:'5-Б'}}))}}catch(e){{}}")
            pg.goto(base + ENV, wait_until="load")
            pg.wait_for_timeout(1500)
            pg.evaluate(SUBMIT)
            pg.wait_for_timeout(3500)
            if not pg.locator("#ihProof").count():
                bad(f"{T} середовище: після здачі нема картки «Справжній результат»")
            else:
                kg = pg.inner_text("#kGrade").strip()
                if "код перевірки" not in pg.inner_text("#ihProof"):
                    bad(f"{T} середовище: у картці нема коду перевірки")
                shot(pg, f"seredovyshche-rezultat-{scheme}", "#ihProof")
                pg.evaluate("()=>{document.getElementById('kGrade').textContent='12'}")
                pg.wait_for_timeout(600)
                if pg.inner_text("#kGrade").strip() != kg:
                    bad(f"{T} середовище: підмінена оцінка лишилась на екрані")
                # kit.js кожні 1,5 с зберігає свій стан з пам'яті й перезаписав би підміну до F5,
                # тому йдемо зі сторінки середовища, міняємо запис і відкриваємо середовище знову
                pg.goto(base + "/manifest.webmanifest", wait_until="load")
                pg.evaluate("""()=>{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(!/^env-/.test(k))continue;
                  try{const v=JSON.parse(localStorage.getItem(k));if(v&&v.res){v.res.grade=12;localStorage.setItem(k,JSON.stringify(v))}}catch(e){}}}""")
                pg.goto(base + ENV, wait_until="load")
                # proof.js звіряє раз на 2,5 с, а середовище відновлює збереження не одразу: чекаємо до 15 с, а не фіксовані 3,5 с
                box = ""
                for _ in range(30):
                    pg.wait_for_timeout(500)
                    pg.evaluate("()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close())")
                    box = " ".join(pg.inner_text(s) for s in ("#ihProof", "#ihProofTop") if pg.locator(s).count())
                    if kg == "12" or "змінили вручну" in box:
                        break
                if kg != "12" and "змінили вручну" not in box:
                    dbg = pg.evaluate("""()=>{const g=document.getElementById('kGrade');const o={kGrade:g?g.textContent:null,
                      st:window.IHPROOF&&IHPROOF.state?IHPROOF.state():null,env:{}};
                      for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(/^env-/.test(k))o.env[k]=String(localStorage.getItem(k)).slice(0,160)}
                      return JSON.stringify(o).slice(0,900)}""")
                    print("DEBUG захист оцінки:", kg, dbg)
                    bad(f"{T} середовище: змінену в localStorage оцінку не помічено ({box[:80]!r})")
                shot(pg, f"seredovyshche-pidmina-{scheme}", "#ihProof" if pg.locator("#ihProof").count() else "#ihProofTop")
        except Exception as e:
            bad(f"{T} середовище: {str(e)[:140]}")

        if scheme == "light":
            for u in OTHERS:  # квест, практична, урок з рядком: proof.js знаходить рядок результату
                try:
                    pg.goto(base + u, wait_until="load")
                    pg.wait_for_timeout(2000)
                    st = pg.evaluate("()=>window.IHPROOF&&IHPROOF.state?IHPROOF.state():null")
                    if not st or not st.get("fn"):
                        bad(f"{u}: proof.js не знайшов рядок результату")
                except Exception as e:
                    bad(f"{u}: {str(e)[:120]}")
            try:  # Пульт показує той самий код, що й учень
                pg.goto(base + "/pult/", wait_until="load")
                pg.wait_for_timeout(1500)
                ok = pg.evaluate(f"""()=>{{const c=IHPROOF.code({json.dumps(LESSON)},{json.dumps(NAME)},7);
                  return typeof cell==='function'&&cell({{v:1,d:3,t:3,g:7}},{json.dumps(LESSON)},{json.dumps(NAME)}).includes(c)}}""")
                if not ok:
                    bad("Пульт не показує код перевірки біля оцінки")
            except Exception as e:
                bad("Пульт: " + str(e)[:120])

        try:  # сторінка перевірки для вчителя
            c7 = pg.evaluate(f"()=>IHPROOF.code({json.dumps(LESSON)},{json.dumps(NAME)},7)") if pg.evaluate("()=>!!window.IHPROOF") else None
            q = urllib.parse.urlencode({"u": LESSON, "n": NAME, "c": c7 or "XXXX"})
            pg.goto(base + "/perevirka/?" + q, wait_until="load")
            pg.wait_for_timeout(1500)
            if "7 з 12" not in pg.inner_text("#out"):
                bad(f"{T} /perevirka/: правильний код не дав «7 з 12» ({pg.inner_text('#out')[:60]!r})")
            shot(pg, f"perevirka-ok-{scheme}")
            pg.fill("#c", "ZZZZ")
            pg.evaluate("()=>{const f=document.getElementById('f');f.requestSubmit?f.requestSubmit():f.submit()}")
            pg.wait_for_timeout(600)
            if "не збігається" not in pg.inner_text("#out"):
                bad(f"{T} /perevirka/: чужий код не відхилено")
            shot(pg, f"perevirka-ni-{scheme}")
        except Exception as e:
            bad(f"{T} /perevirka/: {str(e)[:120]}")

        for x in errs:
            if "proof" in x.lower() or "IHPROOF" in x:
                bad(f"{T} помилка JS: {x}")
        ctx.close()


if __name__ == "__main__":
    import os
    from playwright.sync_api import sync_playwright
    base = (sys.argv[1] if len(sys.argv) > 1 else "http://localhost:8765").rstrip("/")
    shots = sys.argv[2] if len(sys.argv) > 2 else None
    if shots:
        os.makedirs(shots, exist_ok=True)
    probs = []
    with sync_playwright() as p:
        b = p.chromium.launch()
        run(b, base, probs, shots)
        b.close()
    print("\n".join(probs) if probs else "✅ захист оцінки: усе гаразд")
    sys.exit(1 if probs else 0)
