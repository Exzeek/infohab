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
PAGES = ["/", "/pult/", "/zhurnal/", "/seredovyshcha/", "/seredovyshcha/tablytsi/", "/seredovyshcha/fizlab/", "/seredovyshcha/hralab/", "/vchyteliu/"]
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
def shot(pg, name):
    pg.screenshot(path=os.path.join(OUT, name + ".png"), full_page=False)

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
