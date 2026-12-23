#!/usr/bin/env python3
"""Перевірка доступності (axe-core) і скриншоти перед публікацією.
Для кожної сторінки: ширина 400px, світла й темна тема → axe (WCAG 2 A/AA) + скриншот.
Окремо знімає «екрани результату»: здача в середовищі, графіки Журналу, екскурсія Пультом,
повідомлення «Сайт оновився». Звіт — tools/out/a11y/report.md, скриншоти — tools/out/a11y/*.png.
Лише звітує (код виходу 0), щоб не блокувати сайт; рядок «ПОРУШЕННЯ:» показує підсумок.
Запуск: python3 tools/a11y_check.py [base_url] [--pages /,/pult/]"""
import json, os, sys, time
from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
args = [a for a in sys.argv[1:] if not a.startswith("--")]
BASE = (args[0] if args else "http://localhost:8765").rstrip("/")
OUT = os.path.join(ROOT, "tools/out/a11y")
os.makedirs(OUT, exist_ok=True)
AXE = open(os.path.join(ROOT, "tools/vendor/axe.min.js"), encoding="utf-8").read()
PAGES = ["/", "/tyzhden/", "/pult/", "/zhurnal/", "/seredovyshcha/", "/seredovyshcha/tablytsi/", "/seredovyshcha/fizlab/", "/seredovyshcha/hralab/", "/seredovyshcha/kodstudiia/", "/seredovyshcha/istoriialab/", "/vchyteliu/"]
for a in sys.argv[1:]:
    if a.startswith("--pages="):
        PAGES = [x for x in a.split("=", 1)[1].split(",") if x]

# тестовий журнал: 1 клас, 5 уроків, 6 учнів (лише для скриншотів, у браузері перевірки)
SUBMIT = "()=>{document.querySelectorAll('dialog[open]').forEach(d=>d.close());const sd=document.querySelector('.k-side');if(sd)sd.classList.remove('min');const b=[...document.querySelectorAll('#kSubmit,#kRedo')].find(x=>!x.hidden);if(b)b.click();return !!b}"

def demo_journal():
    now = time.time() * 1000
    names = ["Бондар Олег", "Ковальчук Марія", "Лисенко Іра", "Мельник Тарас", "Савчук Дарина", "Ткач Андрій"]
    G = [[9, 10, 8, 11, 12], [12, 11, 12, 10, 12], [6, 7, 5, 8, 7], [4, 6, 7, 5, 6], [10, 9, 11, 12, 11], [8, 8, 9, 7, 10]]
    L = {}
    for i in range(5):
        k = "demo%d" % i
        L[k] = {"k": k, "lbl": "5-Б", "t": now - (5 - i) * 7 * 864e5, "hw": i == 3,
                "st": {str(j): {"n": n, "g": G[j][i]} for j, n in enumerate(names)}}
    return {"v": 1, "L": L}

def run_axe(pg):
    pg.add_script_tag(content=AXE)
    return pg.evaluate("""async()=>{const r=await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']},resultTypes:['violations']});
      return r.violations.map(v=>({id:v.id,impact:v.impact,help:v.help,n:v.nodes.length,t:v.nodes.slice(0,3).map(x=>x.target.join(' ')+' — '+(x.failureSummary||'').split('\\n').slice(1,2).join(''))}))}""")

rep, total = [], 0
LOGSHOTS = os.environ.get("A11Y_LOG_SHOTS", "")  # regex назв: такі скриншоти ще й друкуються в журнал CI (JPEG, base64)
def shot(pg, name):
    pg.screenshot(path=os.path.join(OUT, name + ".png"), full_page=False)
    if LOGSHOTS and __import__("re").search(LOGSHOTS, name):
        import base64
        b64 = base64.b64encode(pg.screenshot(type="jpeg", quality=55)).decode()
        for i in range(0, len(b64), 6000):
            print(f"@@SHOT {name} {i // 6000} {b64[i:i + 6000]}")

def slug(u):
    return (u.strip("/").replace("/", "_") or "golovna")

with sync_playwright() as p:
    b = p.chromium.launch()
    for scheme in ("light", "dark"):
        ctx = b.new_context(viewport={"width": 400, "height": 860}, color_scheme=scheme, device_scale_factor=1.5, locale="uk-UA")
        ctx.add_init_script("try{localStorage.setItem('pult-jrnl',%s)}catch(e){}" % json.dumps(json.dumps(demo_journal())))
        pg = ctx.new_page()
        for u in PAGES:
            try:
                pg.goto(BASE + u, wait_until="load", timeout=30000)
                pg.wait_for_timeout(900)
                pg.keyboard.press("Escape")
                v = run_axe(pg)
            except Exception as e:
                rep.append(f"- ⚠ {u} [{scheme}]: не вдалося перевірити ({str(e)[:100]})")
                continue
            shot(pg, f"{slug(u)}-{scheme}")
            total += sum(x["n"] for x in v)
            rep.append(f"### {u} — {scheme}: " + ("✅ без порушень" if not v else f"{len(v)} правил, {sum(x['n'] for x in v)} елементів"))
            for x in v:
                rep.append(f"- **{x['id']}** ({x['impact']}, {x['n']}): {x['help']}")
                for t in x["t"]:
                    rep.append(f"  - `{t[:220]}`")
        # екрани результату
        try:  # середовище: здача роботи → блок з оцінкою
            pg.goto(BASE + "/seredovyshcha/tablytsi/", wait_until="load"); pg.wait_for_timeout(900)
            pg.keyboard.press("Escape"); pg.wait_for_timeout(300)
            pg.evaluate("()=>{const d=document.getElementById('kSets');if(d&&d.open)d.close()}")
            pg.evaluate(SUBMIT); pg.wait_for_timeout(1200)
            pg.locator("#kRes").scroll_into_view_if_needed(); pg.wait_for_timeout(300)
            shot(pg, f"rezultat-seredovyshcha-{scheme}")
            v = run_axe(pg); total += sum(x["n"] for x in v)
            rep.append(f"### Результат у середовищі — {scheme}: " + ("✅" if not v else ", ".join(f"{x['id']}×{x['n']}" for x in v)))
        except Exception as e:
            rep.append(f"- ⚠ результат середовища [{scheme}]: {str(e)[:120]}")
        for env, setk, sel, wait in (("fizlab", "f2", "#go", 7000), ("hralab", "g1", "#go", 3500)):
            try:  # нові середовища: запуск програми → журнал/гра, потім здача → святкування
                pg.goto(BASE + f"/seredovyshcha/{env}/?set={setk}", wait_until="load"); pg.wait_for_timeout(900)
                pg.evaluate("()=>{const d=document.getElementById('kSets');if(d&&d.open)d.close()}")
                pg.evaluate(f"()=>document.querySelector('{sel}').click()"); pg.wait_for_timeout(wait); shot(pg, f"{env}-zapusk-{scheme}")
                v = run_axe(pg); total += sum(x["n"] for x in v)
                rep.append(f"### {env}: після запуску — {scheme}: " + ("✅" if not v else ", ".join(f"{x['id']}×{x['n']}" for x in v)))
                pg.evaluate(SUBMIT); pg.wait_for_timeout(1500); shot(pg, f"{env}-zdacha-{scheme}")
            except Exception as e:
                rep.append(f"- ⚠ {env} [{scheme}]: {str(e)[:120]}")
        for lu, nm in (("/a/12KHdEtH8MmaYzqGG2QhgG/", "urok-oranzh"), ("/a/64SZxGV7eRipMZJuDjTJNj/", "urok-kvest")):
            try:  # урок: вкладка «Мій результат» — оцінка читається, кнопка «Надіслати вчителю» не закриває плитки
                pg.goto(BASE + lu, wait_until="load"); pg.wait_for_timeout(1200)
                pg.evaluate("()=>{document.querySelectorAll('dialog[open]').forEach(d=>d.close());const t=document.querySelector('[data-t=res]');if(t)t.click();const g=document.getElementById('rGrade');if(g)g.textContent='9'}")
                pg.wait_for_timeout(600); pg.locator("#p-res .stats").scroll_into_view_if_needed(); pg.wait_for_timeout(700)
                fab = pg.evaluate("()=>{const f=document.getElementById('jFab');return f?getComputedStyle(f).visibility:'none'}")
                shot(pg, f"{nm}-rezultat-{scheme}")
                v = run_axe(pg); total += sum(x["n"] for x in v)
                rep.append(f"### Урок {nm}: результат — {scheme}: кнопка вчителю {fab}; " + ("✅" if not v else ", ".join(f"{x['id']}×{x['n']}" for x in v)))
                for x in v:
                    for t in x["t"]:
                        rep.append(f"  - {x['id']}: `{t[:200]}`")
            except Exception as e:
                rep.append(f"- ⚠ урок {nm} [{scheme}]: {str(e)[:160]}")
        try:  # перший візит у середовище: спершу вибір набору, екскурсія — лише після закриття вікна
            c2 = b.new_context(viewport={"width": 400, "height": 860}, color_scheme=scheme, device_scale_factor=1.5, locale="uk-UA")
            p2 = c2.new_page(); p2.goto(BASE + "/seredovyshcha/fizlab/?tour=1", wait_until="load"); p2.wait_for_timeout(2500)
            st1 = p2.evaluate("()=>({sets:!!(document.getElementById('kSets')||{}).open,tour:!!document.querySelector('.ih-bub')})")
            shot(p2, f"pershyi-vizyt-1-{scheme}")
            p2.evaluate("()=>document.getElementById('kSets').close()"); p2.wait_for_timeout(2500)
            st2 = p2.evaluate("()=>({sets:!!(document.getElementById('kSets')||{}).open,tour:!!document.querySelector('.ih-bub')})")
            shot(p2, f"pershyi-vizyt-2-{scheme}")
            rep.append(f"### Перший візит — {scheme}: через 2,5 с {st1}; після закриття наборів {st2}")
            c2.close()
        except Exception as e:
            rep.append(f"- ⚠ перший візит [{scheme}]: {str(e)[:160]}")
        try:  # МультСтудія без 3D: зрозуміле повідомлення замість чорної сцени
            b2 = p.chromium.launch(args=["--disable-webgl", "--disable-3d-apis"])
            c3 = b2.new_context(viewport={"width": 400, "height": 860}, color_scheme=scheme, device_scale_factor=1.5, locale="uk-UA")
            p3 = c3.new_page(); p3.goto(BASE + "/seredovyshcha/multstudiia/", wait_until="load"); p3.wait_for_timeout(1500)
            p3.evaluate("()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close())"); p3.wait_for_timeout(300)
            p3.locator("#screen").scroll_into_view_if_needed(); shot(p3, f"multstudiia-bez-3d-{scheme}")
            rep.append(f"### МультСтудія без 3D — {scheme}: повідомлення {p3.evaluate('()=>!!document.querySelector(\'.no3d\')')}")
            b2.close()
        except Exception as e:
            rep.append(f"- ⚠ МультСтудія без 3D [{scheme}]: {str(e)[:160]}")
        KS = {  # КодСтудія: готовий розв'язок → запуск → що зарахувалось
            "p1": "function setup(){createCanvas(400,400)}\nfunction draw(){background(255,250,230);noStroke();fill(220,30,40);circle(200,210,170);fill(0);circle(200,115,70);circle(160,180,26);circle(240,180,26);circle(165,245,26);circle(235,245,26);fill(47,91,234);rect(20,20,70,44);fill(255,176,32);triangle(320,64,384,64,352,12);for(let i=0;i<10;i++){fill(81,207,102);circle(25+i*39,375,22)}}",
            "p2": "let x=60,speed=4,n=0;\nfunction setup(){createCanvas(400,400)}\nfunction draw(){background(24,32,47);noStroke();fill(random(255),random(255),random(255));circle(x,200,60);x=x+speed;if(x>width||x<0){speed=-speed}\nfill(255);circle(mouseX,mouseY,30);textSize(22);text('Кліки: '+n,20,34)}\nfunction mousePressed(){n=n+1}",
            "a1": '<a-sky color="#9bd3ff"></a-sky>\n<a-plane position="0 0 -4" rotation="-90 0 0" width="10" height="10" color="#7bc67e"></a-plane>\n<a-box position="-1 0.5 -3" color="#2f5bea" animation="property: rotation; to: 0 360 0; loop: true; dur: 4000"></a-box>\n<a-sphere position="0 1.2 -4" radius="0.6" color="#e03131"></a-sphere>\n<a-cylinder position="1.2 0.5 -3" radius="0.3" height="1" color="#ffb020"></a-cylinder>\n<a-entity position="2.5 0 -5"><a-cylinder position="0 0.5 0" radius="0.15" height="1" color="#8b5a2b"></a-cylinder><a-cone position="0 1.5 0" radius-bottom="0.7" height="1.4" color="#2b8a3e"></a-cone></a-entity>\n<a-torus position="-2.5 1 -5" radius="0.5" color="#c3a6ff"></a-torus>\n<a-cone position="-3 0.5 -3" radius-bottom="0.4" height="1" color="#ff8787"></a-cone>',
            "t1": "const synth=new Tone.Synth().toDestination();const drum=new Tone.MembraneSynth().toDestination();const now=Tone.now();\nconst notes=['Bb4','A4','Bb4','G4','Bb4','A4','Bb4','G4'];const durs=['8n','16n','16n','8n'];\nfor(let i=0;i<notes.length;i++){synth.triggerAttackRelease(notes[i],durs[i%4],now+i*0.3)}\nfor(let i=0;i<4;i++){drum.triggerAttackRelease('C2','8n',now+i*0.6)}",
        }
        for setk, src in KS.items():
            try:
                pg.goto(BASE + f"/seredovyshcha/kodstudiia/?set={setk}", wait_until="load"); pg.wait_for_timeout(900)
                pg.evaluate("()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close())")
                cons = []
                pg.on("console", lambda m: cons.append(f"{m.type}: {m.text}"[:200]))
                pg.on("pageerror", lambda e: cons.append(f"pageerror: {e}"[:200]))
                pg.evaluate("()=>{window.__dbg=[];addEventListener('message',e=>{try{__dbg.push(JSON.stringify(e.data).slice(0,180))}catch(x){}})}")
                pg.evaluate("c=>{__KS.setCode(c);__KS.run()}", src); pg.wait_for_timeout(2500)
                fr = pg.frame_locator("#stage iframe")
                if setk == "t1" and fr.locator("#snd").is_visible():
                    fr.locator("#snd").click(); pg.wait_for_timeout(1500)
                if setk == "p2":
                    box = pg.locator("#stage iframe").bounding_box()
                    for i in range(12):
                        pg.mouse.move(box["x"] + box["width"] * (0.2 + i * 0.05), box["y"] + box["height"] * 0.6); pg.wait_for_timeout(60)
                    pg.mouse.click(box["x"] + box["width"] * 0.5, box["y"] + box["height"] * 0.5); pg.wait_for_timeout(300)
                    pg.mouse.click(box["x"] + box["width"] * 0.4, box["y"] + box["height"] * 0.5); pg.wait_for_timeout(1500)
                pg.locator("#stage").scroll_into_view_if_needed(); shot(pg, f"kodstudiia-{setk}-{scheme}")
                lg = pg.evaluate("()=>__KS.log()");
                errs = pg.evaluate("()=>document.getElementById('errs').innerText")
                if setk in ("p1", "p2"):
                    print(f"KSDBG {setk} {scheme} msgs:", pg.evaluate("()=>__dbg.slice(-2)"), "console:", cons[-6:])
                rep.append(f"### КодСтудія {setk} — {scheme}: зараховано {sorted(k for k, v in lg.items() if v)}; повідомлення: {errs[:160]!r}")
                pg.evaluate(SUBMIT); pg.wait_for_timeout(1500); shot(pg, f"kodstudiia-{setk}-zdacha-{scheme}")
                v = run_axe(pg); total += sum(x["n"] for x in v)
                rep.append(f"### КодСтудія {setk}: після здачі — {scheme}: " + ("✅" if not v else ", ".join(f"{x['id']}×{x['n']}" for x in v)))
            except Exception as e:
                rep.append(f"- ⚠ КодСтудія {setk} [{scheme}]: {str(e)[:160]}")
        try:  # Журнал: графіки класу
            pg.goto(BASE + "/zhurnal/", wait_until="load"); pg.wait_for_timeout(800)
            pg.click("#grB", timeout=5000); pg.wait_for_selector("#zcLine", timeout=8000); pg.wait_for_timeout(900)
            pg.locator("#zCharts").scroll_into_view_if_needed(); shot(pg, f"zhurnal-hrafiky-{scheme}")
            pg.locator("#zcStuC").scroll_into_view_if_needed(); pg.wait_for_timeout(400); shot(pg, f"zhurnal-uchen-{scheme}")
            pg.click("#pdfB"); pg.wait_for_timeout(400); shot(pg, f"zhurnal-sertyfikaty-{scheme}")
            v = run_axe(pg); total += sum(x["n"] for x in v)
            rep.append(f"### Журнал: графіки й сертифікати — {scheme}: " + ("✅" if not v else ", ".join(f"{x['id']}×{x['n']}" for x in v)))
        except Exception as e:
            rep.append(f"- ⚠ графіки Журналу [{scheme}]: {str(e)[:120]}")
        try:  # Пульт: екскурсія
            pg.goto(BASE + "/pult/?tour=1", wait_until="load"); pg.wait_for_timeout(800)
            pg.click("#tourB", timeout=5000); pg.wait_for_selector(".driver-popover", timeout=8000); pg.wait_for_timeout(500)
            shot(pg, f"pult-ekskursiia-{scheme}")
            pg.click(".driver-popover-next-btn"); pg.wait_for_timeout(500); shot(pg, f"pult-ekskursiia2-{scheme}")
        except Exception as e:
            rep.append(f"- ⚠ екскурсія Пультом [{scheme}]: {str(e)[:120]}")
        try:  # повідомлення про оновлення сайту
            pg.goto(BASE + "/", wait_until="load"); pg.wait_for_timeout(1200)
            pg.evaluate("()=>window.__ihUpdToast&&window.__ihUpdToast()"); pg.wait_for_timeout(400)
            shot(pg, f"onovlennia-{scheme}")
        except Exception as e:
            rep.append(f"- ⚠ повідомлення про оновлення [{scheme}]: {str(e)[:120]}")
        ctx.close()
    b.close()

open(os.path.join(OUT, "report.md"), "w", encoding="utf-8").write("# Доступність (axe-core, 400px)\n\n" + "\n".join(rep) + "\n")
print("\n".join(rep))
print(f"ПОРУШЕННЯ: {total} елементів (звіт: tools/out/a11y/report.md)")
