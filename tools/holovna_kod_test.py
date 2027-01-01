#!/usr/bin/env python3
"""Вікно «Я учень» на головній: порожній, короткий, хибний код, 3, 4 і 5 цифр на телефоні, планшеті й ПК. python3 tools/holovna_kod_test.py http://localhost:8765
Картка не розлазиться (пояснення, «Вчуся сам», QR, «Баг дня» лишаються в ній), під полем видно назву й клас, контраст текстів. SHOTS=тека — знімки."""
import json, os, pathlib, sys
from playwright.sync_api import sync_playwright
BASE = (sys.argv[1] if len(sys.argv) > 1 else "http://localhost:8765").rstrip("/"); SHOTS = os.environ.get("SHOTS"); bad = []
def ok(c, t): print("✅" if c else "❌", t, flush=True); c or bad.append(t)
OUT = """()=>{const d=document.querySelector('.doors'),c=d.querySelector('.codebox'),r=c.getBoundingClientRect(),t=d.querySelector('.tdoor').getBoundingClientRect(),o=[];
 [...c.querySelectorAll('form,input,button,.msg,.cdh,#way,.siteurl,.bugd')].forEach(e=>{const q=e.getBoundingClientRect();if(!q.width)return;if(q.left<r.left-1||q.right>r.right+1||q.top<r.top-1||q.bottom>r.bottom+1)o.push((e.id||e.className||e.tagName)+' поза карткою');if(!(q.right<=t.left||q.left>=t.right||q.bottom<=t.top||q.top>=t.bottom))o.push((e.id||e.className)+' на картці вчителя')});
 const K=[...c.children].filter(e=>e.getBoundingClientRect().height>4);for(let i=1;i<K.length;i++)if(K[i].getBoundingClientRect().top<K[i-1].getBoundingClientRect().bottom-3)o.push((K[i].id||K[i].className)+' налазить на сусіда');
 if(document.documentElement.scrollWidth>innerWidth+1)o.push('сторінка ширша за екран');return o}"""
KON = """()=>{const P=c=>{const x=document.createElement('canvas').getContext('2d');x.fillStyle=c;x.fillRect(0,0,1,1);return[...x.getImageData(0,0,1,1).data]},L=c=>{const v=c.slice(0,3).map(x=>{x/=255;return x<=.03928?x/12.92:((x+.055)/1.055)**2.4});return .2126*v[0]+.7152*v[1]+.0722*v[2]},m=document.getElementById('codeMsg'),a=L(P(getComputedStyle(m).color)),b=L(P(getComputedStyle(document.querySelector('.doors .codebox')).backgroundColor));return Math.round(10*(Math.max(a,b)+.05)/(Math.min(a,b)+.05))/10}"""
N = json.loads((pathlib.Path(__file__).resolve().parent.parent / "site/kody-nazvy.json").read_text(encoding="utf-8")); C = json.loads((pathlib.Path(__file__).resolve().parent.parent / "site/codes.json").read_text(encoding="utf-8"))
ok(set(N) == set(C), f"назва є для кожного з {len(C)} кодів")
with sync_playwright() as p:
    ex = os.environ.get("CHROME_PATH") or os.environ.get("CHROMIUM"); b = p.chromium.launch(args=["--no-sandbox"] if ex else [], **({"executable_path": ex} if ex else {}))
    for w, h in ((360, 654), (768, 1024), (1024, 768), (1366, 768)):
        for dark in (False, True):
            c = b.new_context(viewport={"width": w, "height": h}, color_scheme="dark" if dark else "light", service_workers="block", has_touch=w < 1000); g = c.new_page(); er = []; g.on("pageerror", lambda e: er.append(str(e)[:120])); req = []; g.on("request", lambda r: req.append(r.url))
            g.goto(BASE + "/"); g.wait_for_timeout(1300); M = lambda: g.inner_text("#codeMsg").strip(); fail = []
            if any("kody-nazvy" in u for u in req): fail.append("назви вантажаться ще до натискання")
            def chk(st, want, nm=None):
                g.wait_for_timeout(120); m = M(); o = g.evaluate(OUT); k = g.evaluate(KON)
                if want not in m: fail.append(f"{st}: «{m}» замість «{want}»")
                if o: fail.append(f"{st}: {o[:4]}")
                if k < 4.5: fail.append(f"{st}: контраст {k}")
                if SHOTS and nm: g.screenshot(path=f"{SHOTS}/kod-{w}-{'t' if dark else 's'}-{nm}.png")
            def typ(v): g.fill("#codeIn", ""); g.locator("#codeIn").press_sequentially(v); g.wait_for_timeout(250)
            chk("початок", "Наприклад: 827", "0"); g.click("#codeF button"); chk("порожній", "Спершу введи код", "porozhnii")
            typ("82"); g.click("#codeF button"); chk("дві цифри", "лише 2"); typ("501"); chk("501", "Урок, 5 клас: Комп'ютери та пристрої", "3"); typ("6115"); chk("6115", "Гра, 6 клас: Космодиспетчер", "4"); typ("99"); typ("999"); chk("999 під час набору", "Уроку 999 немає. Якщо в коді більше цифр"); g.click("#codeF button"); chk("999", "Коду 999 немає", "khybnyi")
            typ("9999"); chk("9999", "Якщо в коді 5 цифр, введи ще одну"); typ("48213"); chk("5 цифр", "Урок разом з учителем", "5"); g.click(".cdh summary"); chk("пояснення", "Урок разом", "cyfry")
            typ("501"); g.press("#codeIn", "Enter"); g.wait_for_url("**/a/**"); g.goto(BASE + "/"); g.wait_for_timeout(500); typ("48213"); g.click("#codeF button"); g.wait_for_url("**/klas/?c=48213")
            ok(not fail and not er, f"{w}×{h}, {'темна' if dark else 'світла'}: порожній, хибний, 3, 4 і 5 цифр" + ("" if not fail else ": " + "; ".join(fail[:5])) + (" " + er[0] if er else "")); c.close()
    b.close()
print("❌ " + str(len(bad)) if bad else "✅ Вікно «Я учень» працює"); sys.exit(1 if bad else 0)
