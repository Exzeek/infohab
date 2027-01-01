#!/usr/bin/env python3
"""Пошук у бібліотеці /vse/ звичайними фразами: запити з аудиту дають правильну тему першою.
Запуск: python3 tools/biblioteka_test.py [http://localhost:8765]   CHROME_PATH=/шлях — свій браузер, SHOTS=тека — знімки."""
import os, sys
from playwright.sync_api import sync_playwright
BASE = (sys.argv[1] if len(sys.argv) > 1 else "http://localhost:8765").rstrip("/"); SHOTS = os.environ.get("SHOTS"); bad = []
def chk(ok, m): print("✓" if ok else "❌", m); ok or bad.append(m)
# запит → коди, один з яких має бути першим
Q = [("Excel", "810 7121"), ("Ворд", "512"), ("ШІ", "903"), ("Пайтон", "715"), ("безпека 6 клас", "6121 6122 6116"), ("створення сайтів", "827 706"), ("мишка", "2113"),
     ("фішинг і паролі, 6 клас", "6121"), ("електронна пошта", "508"), ("501", "501"), ("мишка 2 клас", "2113")]
JS = r"""()=>({b:[...document.querySelectorAll('#bst:not(.hide) a')].map(a=>[(a.querySelector('.kc')||{}).textContent||'',a.querySelector('b').textContent,a.querySelector('small').textContent]),
 c:[...document.querySelectorAll('section:not(.hide) .c:not(.hide):not(.cut)')].map(c=>c.closest('section').dataset.k+' '+c.querySelector('b').textContent),n:document.querySelector('#n').textContent,none:!document.querySelector('#none').classList.contains('hide'),g:[...document.querySelectorAll('.gc:not(.hide) h3')].map(x=>x.textContent)})"""
with sync_playwright() as p:
    ex = os.environ.get("CHROME_PATH"); b = p.chromium.launch(**({"executable_path": ex, "args": ["--no-sandbox", "--headless=shell"]} if ex else {}))
    c = b.new_context(viewport={"width": 360, "height": 654}, has_touch=True, service_workers="block"); g = c.new_page(); err = []; g.on("pageerror", lambda e: err.append(str(e)))
    def ask(q, url="/vse/"):
        g.goto(BASE + url); g.wait_for_function("window.POM"); g.fill("#q", q); g.wait_for_timeout(700); return g.evaluate(JS)
    for q, codes in Q:
        r = ask(q); chk(bool(r["b"]) and r["b"][0][0] in codes.split(), f"«{q}» → {r['b'][0] if r['b'] else 'нічого'} · {r['n']}"); chk(r["c"] and not r["none"], f"   у списку є картки: {r['c'][:3]}")
        if SHOTS and q in ("Excel", "безпека 6 клас"): g.screenshot(path=f"{SHOTS}/vse-{q[:5]}.png")
    r = ask("ШІ"); chk(len(r["c"]) < 60, f"«ШІ» не тягне все підряд: {r['n']}")
    r = ask("безпека 6 клас"); chk(all(x.startswith("6 ") for x in r["c"]), "клас із запиту обмежує список")
    r = ask("пошта 6 клас"); chk(r["b"] and not r["none"], f"для 6 класу пошти немає: показано інші класи {r['b'][:1]}"); chk("немає" in g.inner_text("#bst"), "і про це сказано словами")
    r = ask("рецепт борщу"); chk(r["none"] and not r["b"], "чужа тема: «Нічого не знайдено»")
    r = ask("фішинг", "/vse/?t=game"); chk(any("фортеця" in x.lower() for x in r["g"]), f"вкладка «Ігри»: фішинг → {r['g'][:4]}")
    r = ask("скретч", "/vse/?t=env&k=5"); chk(all("Тренажер" in x[2] or "Серед" in x[2] for x in r["b"]), f"тип «Середовища» тримається: {r['b']}")
    g.goto(BASE + "/vse/?q=Ворд"); g.wait_for_timeout(1500); r = g.evaluate(JS); chk(r["b"] and r["b"][0][0] == "512", "посилання /vse/?q=Ворд одразу показує результат")
    g.fill("#q", ""); g.wait_for_timeout(200); chk(g.evaluate("document.querySelector('#bst').classList.contains('hide')"), "порожній пошук прибирає добірку")
    g.route("**/pomichnyk.js*", lambda r: r.abort()); g.goto(BASE + "/vse/?k=5"); g.fill("#q", "таблиці"); g.wait_for_timeout(300); r = g.evaluate(JS); chk(len(r["c"]) > 0, f"без помічника працює збіг слів: {r['n']}")
    chk(not err, f"без помилок скриптів {err[:2]}")
    w = g.evaluate("document.documentElement.scrollWidth"); chk(w <= 360, f"нічого не виходить за край ({w})")
    if SHOTS: k = b.new_page(viewport={"width": 1366, "height": 768}); k.goto(BASE + "/vse/?q=створення сайтів"); k.wait_for_timeout(1500); k.screenshot(path=f"{SHOTS}/vse-pc.png")
print(f"Бібліотека: проблем {len(bad)}"); sys.exit(bool(bad))
