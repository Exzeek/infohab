#!/usr/bin/env python3
"""Димовий тест сайту urokinfo: відкриває всі уроки з місіями, усі набори
середовищ і ключові сторінки, ловить помилки JavaScript і биті коди.
Запуск: python3 tools/smoke.py [base_url]   (за замовчуванням http://localhost:8765)
Код виходу 1, якщо є проблеми."""
import glob, json, os, re, sys
from playwright.sync_api import sync_playwright

BASE = (sys.argv[1] if len(sys.argv) > 1 else "http://localhost:8765").rstrip("/")
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
problems = []
nsets = 0

# 1) статична перевірка: кожен код веде на існуючий файл
codes = json.load(open(os.path.join(ROOT, "site/codes.json"), encoding="utf-8"))
for c, u in codes.items():
    path = u.split("?")[0].split("#")[0]
    f = os.path.join(ROOT, path.lstrip("/"))
    if path.endswith("/"):
        f = os.path.join(f, "index.html")
    if not os.path.exists(f):
        problems.append(f"код {c}: немає файлу для {u}")

# 1б) контракт «Надіслати вчителю»: нова сторінка з місією має давати рядок v1 у посиланні
#     з entry.1997531456 (його перехоплює site/live.js і шле в Пульт). Без нього результат не дійде.
for p in glob.glob(os.path.join(ROOT, "a/*/index.html")):
    t = open(p, encoding="utf-8").read()
    if "window.MISSION" in t and "entry.1997531456" not in t:
        problems.append(f"{os.path.relpath(p, ROOT)}: є місія, але немає рядка для «Надіслати вчителю» (entry.1997531456)")

lessons = sorted(p for p in glob.glob(os.path.join(ROOT, "a/*/index.html"))
                 if "window.MISSION" in open(p, encoding="utf-8").read())
envs = sorted(os.path.basename(os.path.dirname(p)) for p in glob.glob(os.path.join(ROOT, "seredovyshcha/*/index.html")))
pages = ["/", "/pult/", "/klas/", "/vse/", "/konstruktor/", "/seredovyshcha/", "/vchyteliu/", "/tyzhden/", "/ktp/", "/ktp/5/", "/ktp/6/", "/ktp/7/", "/ktp/8/", "/ktp/9/"] + ["/ktp/%s/%s/" % (k, a) for a, v in json.load(open("site/ktp_authors.json")).items() for k in v["k"]] + [x for i, x in enumerate(sorted(glob.glob("*-klas/rozdil-*/tema-*/"))) if i % 10 == 0 for x in ["/" + x]]

IGNORE = re.compile(r"goatcounter|gc\.zgo\.at|firebase|googleapis|pyodide|Failed to fetch|NetworkError|Load failed", re.I)

with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page()
    errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)[:160]))

    def visit(url, label, wait=700):
        errs.clear()
        try:
            pg.goto(BASE + url, wait_until="load", timeout=30000)
            pg.wait_for_timeout(wait)
        except Exception as e:
            problems.append(f"{label}: не відкрилася ({str(e)[:80]})")
            return False
        bad = [x for x in errs if not IGNORE.search(x)]
        if bad:
            problems.append(f"{label}: {bad[0]}")
        return True

    for u in pages:
        visit(u, "сторінка " + u)

    for f in lessons:
        lid = os.path.basename(os.path.dirname(f))
        if visit(f"/a/{lid}/", "урок " + lid):
            try:
                if pg.locator("nav.tabs button[data-t=mission]").count():
                    errs.clear()
                    pg.click("nav.tabs button[data-t=mission]")
                    pg.wait_for_timeout(300)
                    bad = [x for x in errs if not IGNORE.search(x)]
                    if bad:
                        problems.append(f"урок {lid} (місія): {bad[0]}")
            except Exception as e:
                problems.append(f"урок {lid}: місія не відкрилася ({str(e)[:60]})")

    for env in envs:
        if not visit(f"/seredovyshcha/{env}/", "середовище " + env):
            continue
        try:
            keys = pg.evaluate("typeof SETS==='object'?Object.keys(SETS):[]")
        except Exception:
            keys = []
        global_n = len(keys)
        nsets += global_n
        for k in keys:
            visit(f"/seredovyshcha/{env}/?set={k}", f"середовище {env}?set={k}", 500)

    # телефон (400px): SEO-блок для вчителя (section.envt) не стискає середовище — він у кінці .k-main
    mob = b.new_page(viewport={"width": 400, "height": 800})
    for env in envs:
        try:
            mob.goto(BASE + f"/seredovyshcha/{env}/", wait_until="load", timeout=30000)
            mob.wait_for_timeout(400)
            r = mob.evaluate("()=>{const m=document.querySelector('.k-main'),s=document.querySelector('section.envt');if(!m||!s)return null;return {h:Math.round(m.getBoundingClientRect().height),in:m.contains(s)}}")
            if r and (not r["in"] or r["h"] < 200):
                problems.append(f"середовище {env} на телефоні: середовище стиснуте до {r['h']}px текстом для вчителя")
        except Exception as e:
            problems.append(f"середовище {env} на телефоні: {str(e)[:60]}")
    mob.close()

    # домашнє з терміном: Конструктор → Пульт → учень на /klas/ → «У журнал» → після терміну (Firebase підмінено)
    import smoke_hw
    smoke_hw.run(b, BASE, problems)

    # доробки середовищ: МультСтудія (скасувати, сцени, гучність), РобоАрена («чому», І/НЕ, версії, чемпіони)
    import smoke_envs
    smoke_envs.run(b, BASE, problems)

    # захист оцінки: підміна в DOM/localStorage видна, результат і код переживають F5, Пульт і /perevirka/
    import smoke_proof
    smoke_proof.run(b, BASE, problems, os.environ.get("PROOF_SHOTS"))

    b.close()

print(f"Перевірено: {len(pages)} сторінок, {len(lessons)} уроків, {len(envs)} середовищ ({nsets} наборів), {len(codes)} кодів, домашнє з терміном, доробки МультСтудії й РобоАрени, захист оцінки")
if problems:
    print(f"\n❌ Проблем: {len(problems)}")
    for x in problems:
        print(" -", x)
    sys.exit(1)
print("✅ Усе гаразд")
