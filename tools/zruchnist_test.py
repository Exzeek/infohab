#!/usr/bin/env python3
"""⏱ Скорочений урок, 🔎 порожні пошуки, сторінка для батьків (2.01.2027).
1) кожен готовий план у 35 і 30 хв сходиться в сумі й містить урок; 2) «Провести урок»: 45 → 30 → 35 → Пульт отримує саме скорочений план;
3) Конструктор: готовий план перебудовується, свій урок лише міняє межу; 4) порожній пошук рахується раз, імена й телефони без тексту;
5) /batkam/ і головна: посилання живі, ніщо не ширше за екран. Дотиками на 360 px і мишею на 1366 px.
Запуск: python3 tools/zruchnist_test.py [http://localhost:8765] [tel|pc]   CHROME_PATH=/шлях"""
import base64, json, os, re, sys, urllib.request
from playwright.sync_api import sync_playwright
B = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:8765"; OUT = os.environ.get("OUT", "/tmp/zruchnist"); os.makedirs(OUT, exist_ok=True); bad = []
def ck(x, m):
    print("✓" if x else "✗", m, flush=True)
    if not x: bad.append(m)
d64 = lambda u: json.loads(base64.urlsafe_b64decode(re.search(r"d=([\w-]+)", u)[1] + "==="))
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=os.environ.get("CHROME_PATH") or None, args=["--no-sandbox"])
    for w, h in [x for x in ((360, 654), (1366, 768)) if len(sys.argv) < 3 or sys.argv[2] == ("tel" if x[0] < 600 else "pc")]:
        tel = w < 600; c = b.new_context(viewport={"width": w, "height": h}, is_mobile=tel, has_touch=tel); g = c.new_page(); er = []; g.on("pageerror", lambda e: er.append(str(e)))
        push = lambda s: (g.locator(s).first.scroll_into_view_if_needed(), g.locator(s).first.tap() if tel else g.locator(s).first.click())
        c.route(re.compile("/pult/"), lambda r: r.fulfill(body="<title>Пульт</title>", content_type="text/html"))
        g.goto(B + "/provesty/#r=518"); g.wait_for_selector("#tv")
        if tel:
            R = g.evaluate("""async()=>{const[R,A]=await Promise.all(['/site/ready.json','/site/catalog.json'].map(u=>fetch(u).then(r=>r.json()))),C={};A.forEach(x=>C[x.i]=x);const z=[];
              for(const x of R)for(const t of KOROTKO.T){const q=KOROTKO.plan(x,t,C);if(KOROTKO.sum(q)!==t||q.length<4||!q.some(y=>y[1]>=15)||!KOROTKO.name(x,t).includes(t+' хв')||!KOROTKO.note(x,t,C))z.push(x.id+'/'+t)}return[R.length,z]}""")
            ck(R[0] > 250 and not R[1], f"{R[0]} планів у 35 і 30 хв сходяться {R[1][:5]}")
        mins = lambda: [int(x.split()[0]) for x in g.locator(".tm b").all_inner_texts()]
        ck(sum(mins()) == 45, f"{w}: звичайний план 45 хв"); push("#tv label:nth-of-type(3)"); ck(sum(mins()) == 30 and "t=30" in g.url and "24" in g.inner_text("#tn"), f"{w}: 30 хв і пояснення, що зникло"); g.screenshot(path=f"{OUT}/plan30-{w}.png")
        g.reload(); g.wait_for_selector("#tn"); ck(sum(mins()) == 30, f"{w}: після оновлення лишилося 30"); push("#tv label:nth-of-type(2)"); m = mins(); ck(sum(m) == 35, f"{w}: 35 хв"); push("#f button[type=submit]"); g.wait_for_url("**/pult/**")
        D = d64(g.url); ck([x[1] for x in D["b"]] == m and "35 хв" in D["n"], f"{w}: Пульт отримав план на 35 хв")
        g.goto(B + "/provesty/#r=501"); g.wait_for_selector("#tv"); has = g.locator("#pl").count(); push("#tv label:nth-of-type(2)"); ck(g.locator("#pl").count() == 0, f"{w}: у скороченому без вибору плану (було {has})"); push("#tv label:nth-of-type(1)"); ck(g.locator("#pl").count() == has and sum(mins()) == 45, f"{w}: назад до 45")
        g.goto(B + "/provesty/#r=o201"); g.wait_for_selector("#tv"); push("#tv label:nth-of-type(3)"); ck(sum(mins()) == 30, f"{w}: 2 клас на великому екрані, 30 хв")
        # Конструктор
        g.goto(B + "/konstruktor/#r=518&t=30"); g.wait_for_selector("#pls [data-tv]"); tx = lambda: g.inner_text("#tm span"); ck(tx() == "30 з 30 хв", f"{w}: Конструктор відкрив 30 хв: {tx()}")
        push('#pls [data-tv="35"]'); ck(tx() == "35 з 35 хв" and "35 хв" in g.input_value("#ln"), f"{w}: Конструктор 35 хв"); g.screenshot(path=f"{OUT}/konstr-{w}.png")
        said = []; g.on("dialog", lambda q: (said.append(q.message), q.dismiss())); g.locator('.bl input.min').nth(1).fill("12"); push('#pls [data-tv="30"]'); ck(said and "35 хв" in tx().replace("з ", ""), f"{w}: змінений план питає перед заміною")
        g.evaluate("localStorage.setItem('kb-draft',JSON.stringify({n:'Мій',k:'5',b:[{o:'Етап',m:20,t:''}],id:null}))"); g.goto(B + "/konstruktor/?x=1"); g.wait_for_selector("#pls [data-tv]"); push('#pls [data-tv="30"]'); ck(tx() == "20 з 30 хв, вільно 10 хв" and g.locator(".bl").count() == 1, f"{w}: свій урок: міняється лише межа: {tx()}")
        # порожні пошуки
        for u, s, n in (("/?imptest=1", "#q", "головна"), ("/vse/?imptest=1&k=all", "#q", "бібліотека"), ("/provesty/?imptest=1#k=5", "#q", "провести урок, 5 клас"), ("/konstruktor/?imptest=1", "#fq", "Конструктор")):
            g.evaluate("sessionStorage.clear()"); g.goto(B + u); g.wait_for_selector(s, state="attached"); g.wait_for_function("!!window.NEMA"); g.wait_for_timeout(500); L = "window.__impLog||[]"
            f = g.locator(s); f.fill("жжщбурунд"); g.wait_for_timeout(600); a = g.evaluate(L); g.wait_for_timeout(2400); z = g.evaluate(L); f.fill("жжщбурундук"); f.fill("жжщбурунд"); g.wait_for_timeout(2900)
            ck(not a and len(z) == 1 and z[0].startswith("ev-nema-жжщбурунд |") and n in z[0] and len(g.evaluate(L)) == 1, f"{w}: {n}: порожній пошук пораховано раз {z}")
            f.fill("таблиці"); g.wait_for_timeout(2900); ck(len(g.evaluate(L)) == 1, f"{w}: {n}: знайдене не рахується")
        if tel:
            P = g.evaluate("""()=>[["Іваненко","Марійка і Сашко","петро","Ковальчук","т. 0971234567","a@b.com","https://x.y","Мельниченко 5 клас","Петрівський","Олена","Дмитрович"],["українська мова","фотошоп","arduino","гіфка","англійська","монтаж відео","калькулятор","чорнобиль","роблокс","майнкрафт освітній","дані"]].map(a=>a.filter(NEMA.pryvatne))""")
            ck(len(P[0]) >= 9 and not P[1], f"імена й контакти сховано: {P}")
        # батьки, головна, 10–11
        for u in ("/batkam/", "/", "/10-11-klas/", "/atelie/?k=3", "/provesty/#r=518&t=35"):
            g.goto(B + u); g.wait_for_timeout(900); ck(g.evaluate("document.documentElement.scrollWidth<=innerWidth"), f"{w}: {u} не ширше за екран")
            if u == "/batkam/":
                H = set(g.eval_on_selector_all("main a", "a=>a.map(x=>x.getAttribute('href').split('#')[0])")) - {""}; M = [x for x in H if c.request.get(B + x).status != 200]; ck(len(H) >= 14 and not M, f"посилання для батьків живі: {len(H)} {M}")
                g.screenshot(path=f"{OUT}/batkam-{w}.png"); push("details summary"); ck(g.locator("details[open] p").first.is_visible(), f"{w}: питання розкривається"); push(".end button"); g.wait_for_timeout(1200); ck(g.evaluate("!!document.querySelector('dialog[open],#ufb,.ufb,[role=dialog]')"), f"{w}: лист автору відкривається"); g.screenshot(path=f"{OUT}/lyst-{w}.png")
            if u == "/": ck("20 уроків" in g.inner_text(".klsn") and "лічба" in g.inner_text(".klsn"), f"{w}: головна: дошкілля й курс 10–12"); 
            if u.startswith("/10"): ck("підручник" not in g.inner_text("header.hero") and "20 уроків" in g.inner_text("header.hero"), f"{w}: 10–11 без чужого підручника")
            if u.startswith("/atelie"): ck(g.locator('[data-g="3"]').is_visible(), f"{w}: Ательє за кодом 3 класу відкриває місії")
        ck(not er, f"{w}: помилок немає {er[:3]}"); c.close()
    b.close()
print("❌ " + "; ".join(bad) if bad else "✅ скорочений урок, порожні пошуки, батькам"); sys.exit(1 if bad else 0)
