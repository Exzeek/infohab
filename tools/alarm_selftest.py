#!/usr/bin/env python3
"""Перевірка самої сигналізації (GitHub Actions → «Сигналізація поломок» → Run workflow → test = true).

1. Піднімає локальну копію сайту з навмисними поломками (tools/alarm_test_server.py).
2. live_check.py мусить їх знайти (порожній kit.js, помилка JavaScript на /kody/, порожні середовища).
3. site/err.js у браузері (режим ?errtest=1 — нічого нікуди не шле) мусить зловити ті самі поломки так,
   як зловив би в учня; з цих записів err_digest.py складає зведення.
4. Обидва звіти йдуть в Issue «🧪 Перевірка сигналізації» — так видно, що лист справді приходить.
Код виходу 1, якщо сигналізація чогось НЕ зловила."""
import json, os, subprocess, sys, time
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, "tools"))
import alarm_issue, err_digest

PORT = 8790
BASE = "http://127.0.0.1:%d" % PORT
OUT = os.path.join(ROOT, "tools/out/alarm")
os.makedirs(OUT, exist_ok=True)
srv = subprocess.Popen([sys.executable, os.path.join(ROOT, "tools/alarm_test_server.py"), str(PORT)])
time.sleep(1.5)
fails = []
try:
    # 1) перевірка «живого» сайту — на зламаній копії
    rep = os.path.join(OUT, "test-live.md")
    rc = subprocess.run([sys.executable, os.path.join(ROOT, "tools/live_check.py"), BASE, "--quick", "--report", rep]).returncode
    live = open(rep, encoding="utf-8").read()
    for need in ("kit.js` — сайт віддає ПОРОЖНІЙ", "/kody/", "alarmTestBroken"):
        if need not in live:
            fails.append("перевірка сайту не помітила: " + need)
    if rc != 1:
        fails.append("перевірка сайту не повернула помилку (код %s)" % rc)

    # 2) збирач у браузері
    from playwright.sync_api import sync_playwright
    rows = []
    with sync_playwright() as p:
        b = p.chromium.launch()
        pg = b.new_page(viewport={"width": 400, "height": 800})
        for u in ("/kody/?errtest=1", "/seredovyshcha/sortuvannia/?errtest=1"):
            pg.goto(BASE + u, wait_until="load")
            pg.wait_for_timeout(7500)  # перевірка «порожньої сторінки» — через 6 с після завантаження
            log = pg.evaluate("window.__errLog||null")
            print(u, json.dumps(log, ensure_ascii=False))
            if not log:
                fails.append("збирач помилок не спрацював на " + u)
                continue
            for i, r in enumerate(log):
                r["ts"] = int(time.time() * 1000) + i
                rows.append(r)
        b.close()
    kinds = {(r["k"], r["p"]) for r in rows}
    if ("js", "/kody/") not in kinds:
        fails.append("збирач не зловив помилку JavaScript на /kody/")
    if not any(k == "empty" and p.startswith("/seredovyshcha/") for k, p in kinds):
        fails.append("збирач не помітив порожнє середовище")
    digest = err_digest.md(err_digest.digest({str(i): r for i, r in enumerate(rows)}), len(rows)) if rows else "(порожньо)"
finally:
    srv.terminate()

ok = not fails
text = ["Це **тест**: сайт навмисно зламано лише в тимчасовій копії всередині GitHub Actions (порожній `kit.js` і помилка на сторінці кодів). Справжній сайт не змінювався.",
        "", "Результат: " + ("✅ сигналізація зловила всі навмисні поломки." if ok else "❌ сигналізація пропустила: " + "; ".join(fails)),
        "", "### 1. Так виглядатиме лист про поломку після викладення", "", live.strip(),
        "", "### 2. Так виглядатиме зведення помилок із браузерів учнів", "", digest]
open(os.path.join(OUT, "test-issue.md"), "w", encoding="utf-8").write("\n".join(text))
print("\n".join(text))
if os.environ.get("ALARM_TEST_ISSUE") == "1":
    n = alarm_issue.raise_alarm("test", "\n".join(text))
    print("Тестове Issue:", n)
sys.exit(0 if ok else 1)
