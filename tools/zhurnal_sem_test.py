#!/usr/bin/env python3
"""Журнал /zhurnal/: який семестр відкривається сам (після канікул уроки ІІ семестру мають бути видні одразу).
Запуск: python3 tools/zhurnal_sem_test.py [http://localhost:8765]   CHROME_PATH=/шлях — свій браузер"""
import datetime as D, json, os, sys
from playwright.sync_api import sync_playwright
B = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:8765"
ms = lambda *a: int(D.datetime(*a, 10).timestamp() * 1000)
les = lambda n, t: {"lbl": n, "t": t, "st": {"a": {"n": "Оля К.", "g": 10}}}
I, II = "І семестр 2026/2027", "ІІ семестр 2026/2027"
dec, dec2, jan, feb = ms(2026, 12, 21), ms(2026, 11, 3), ms(2027, 1, 12), ms(2027, 2, 3)
# назва, «сьогодні», уроки, що збережено раніше, клас, який семестр, скільки уроків видно
T = [("канікули, нових уроків ще немає", ms(2027, 1, 3), [("5-А", dec)], None, I),
     ("перший урок після канікул", ms(2027, 1, 12), [("5-А", dec), ("5-А", jan)], None, II),
     ("у грудні вибрали І, у січні новий урок", ms(2027, 1, 12), [("5-А", dec), ("5-А", jan)], "1-2026", II),
     ("вибір учителя лишається, поки нового уроку немає", ms(2027, 1, 14), [("5-А", dec), ("5-А", jan)], {"id": "1-2026", "c": "5-А", "t": jan}, I),
     ("лютий", ms(2027, 2, 5), [("5-А", dec), ("5-А", feb)], None, II),
     ("осінь", ms(2026, 12, 22), [("5-А", dec2), ("5-А", dec)], None, I),
     ("червень", ms(2027, 6, 20), [("5-А", dec), ("5-А", feb)], None, II)]
bad = 0
with sync_playwright() as p:
    ex = os.environ.get("CHROME_PATH") or os.environ.get("CHROMIUM")
    b = p.chromium.launch(**({"executable_path": ex, "args": ["--no-sandbox", "--headless=shell"]} if ex else {}))
    def op(now, L, sem):
        c = b.new_context(locale="uk-UA", timezone_id="Europe/Kyiv"); c.route(lambda u: not u.startswith(B), lambda r: r.abort())
        J = {"v": 1, "L": {f"{i}-{t}": les(n, t) for i, (n, t) in enumerate(L)}}
        c.add_init_script(f"if(!localStorage.getItem('pult-jrnl')){{localStorage.setItem('pult-jrnl',{json.dumps(json.dumps(J))});" + (f"localStorage.setItem('pult-jrnl-sem',{json.dumps(json.dumps(sem))})" if sem else "") + "}")
        g = c.new_page(); g.set_default_timeout(5000); g.clock.set_fixed_time(now / 1000); g.goto(B + "/zhurnal/", wait_until="load"); g.wait_for_timeout(300); return c, g
    st = lambda g: g.evaluate("[document.querySelector('#fSem').selectedOptions[0].text,document.querySelectorAll('#sOut tbody tr').length]")
    for nm, now, L, sem, want in T:
        c, g = op(now, L, sem); v = st(g); ok = v == [want, 1]; bad += not ok; print("✓" if ok else "✗", nm, "→", *v); c.close()
    # два класи: 5-А вже мав урок у січні, 6-Б ще ні; перемикання класу саме відкриває потрібний семестр, а вибір учителя не збиває
    c, g = op(ms(2027, 1, 13), [("5-А", dec), ("5-А", jan), ("6-Б", dec)], None); r = [st(g)[0]]
    g.select_option("#fCls", "6-Б"); r.append(st(g)[0]); g.select_option("#fCls", "5-А"); r.append(st(g)[0]); g.select_option("#fSem", label=I); g.select_option("#fCls", "6-Б"); g.select_option("#fCls", "5-А"); r.append(st(g)[0])
    g.reload(); g.wait_for_timeout(300); r.append(st(g)[0]); ok = r == [II, I, II, I, I]; bad += not ok; print("✓" if ok else "✗", "два класи", r); c.close(); b.close()
sys.exit(1 if bad else 0)
