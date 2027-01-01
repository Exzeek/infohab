"""Перший урок нового вчителя (аудит, робота 3): плани, час і демоурок.
  python3 tools/pershyi_urok_test.py http://localhost:8765
1) у кожному готовому плані хвилини складаються в урок (40 або 45), а на сам урок відведено не менше за норму, яку бачить учень;
2) сторінка теми показує ті самі хвилини, що й план;
3) /provesty/ на телефоні й ПК: клас → тема → план, кожна тема має план, сторінка не ширша за екран, пошук розуміє звичайні слова;
4) демоурок: нічого не пише в журнал та історію уроків і не звертається до бази, хоч що натискай.
Шлях до справжнього коду й оцінки — у tools/osnovni_test.py."""
import sys, os, re, json, glob, html
from playwright.sync_api import sync_playwright
B = sys.argv[1].rstrip("/") if len(sys.argv) > 1 else "http://localhost:8765"; R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); bad = []
def ok(c, m): print("✓" if c else "✗", m); c or bad.append(m)
RD = json.load(open(R + "/site/ready.json", encoding="utf8")); CT = {x["i"]: x for x in json.load(open(R + "/site/catalog.json", encoding="utf8"))}
e = []
for x in RD:
    for pl in (x["d"]["b"], x.get("p")):
        if not pl: continue
        T = 40 if x["k"] <= 4 else 45; les = [b[1] for b in pl if CT.get(b[0], {}).get("y") == "ex"]
        if sum(b[1] for b in pl) != T or (x.get("nr") and les and les[0] < sum(x["nr"])): e.append(x["id"])
ok(not e, f"плани сходяться за часом: {len(RD)} уроків {e[:5]}")
e = []; by = {}
for f in glob.glob(R + "/*-klas/rozdil-*/tema-*/index.html"):
    s = open(f, encoding="utf8").read(); m = re.search(r"konstruktor/#r=([0-9a-z]+)&go=1", s); x = m and next((r for r in RD if str(r["id"]) == m[1]), None)
    if not x: continue
    t, want = 0, []
    for b in x["d"]["b"] + (x.get("p") or []): want.append(f"{t % sum(z[1] for z in x['d']['b'])}–{t % sum(z[1] for z in x['d']['b']) + b[1]} хв"); t += b[1]
    got = [html.unescape(a) for a in re.findall(r"<tr><td>(\d+–\d+ хв)</td>", s)]
    if got != want: e.append(f[len(R):])
    by[x["id"]] = 1
ok(not e and by, f"план на сторінці теми той самий: {len(by)} тем {e[:3]}")
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=os.environ.get("CHROME_PATH") or None, args=["--no-sandbox"])
    for nm, w, h in (("телефон", 360, 654), ("ПК", 1366, 768)):
        c = b.new_context(viewport={"width": w, "height": h}, has_touch=w < 500, is_mobile=w < 500, locale="uk-UA", service_workers="block"); er, ext = [], []
        c.route(lambda u: not u.startswith(B), lambda r: (ext.append(r.request.url), r.abort()))
        g = c.new_page(); g.on("pageerror", lambda x: er.append(str(x)[:160])); g.on("dialog", lambda d: d.accept())
        g.goto(B + "/provesty/"); g.wait_for_selector(".kl a"); ks = g.eval_on_selector_all(".kl a", "a=>a.map(x=>x.getAttribute('href'))"); n = 0; wide = []
        for k in ks:
            g.evaluate("h=>location.hash=h", k); g.wait_for_selector(".tl a"); L = g.eval_on_selector_all(".tl a", "a=>a.map(x=>x.getAttribute('href'))")
            if g.evaluate("document.documentElement.scrollWidth>innerWidth+1"): wide.append(k)
            for r in (L if nm == "ПК" else L[:6]):
                g.evaluate("h=>location.hash=h", r); g.wait_for_selector("#f .big"); n += 1
                m = sum(int(x.split()[0]) for x in g.eval_on_selector_all(".tm b", "a=>a.map(x=>x.textContent)"))
                if m not in (40, 45) or g.evaluate("document.documentElement.scrollWidth>innerWidth+1"): wide.append(r)
        ok(len(ks) == 9 and not wide and n >= (len(RD) if nm == "ПК" else 50), f"{nm}: {len(ks)} класів, {n} планів, негаразд {wide[:4]}")
        g.evaluate("location.hash='#k=5'"); g.wait_for_selector("#q"); res = []
        for q, want in (("ворд", "текст"), ("скретч", "scratch|цикл|алгоритм"), ("501", "комп'ютери"), ("інтернет", "інтернет")):
            g.fill("#q", q); g.wait_for_timeout(900); t = (g.query_selector(".tl a") and g.inner_text(".tl a") or "").lower(); re.search(want, t) or res.append(f"{q} → {t[:40]}")
        ok(not res, f"{nm}: пошук теми {res}")
        # демоурок
        g.goto(B + "/pult/?demo=1"); g.wait_for_selector("#tb tr:nth-child(7)"); g.wait_for_timeout(1800)
        if g.query_selector(".driver-popover"):
            for _ in range(8):
                x = g.query_selector(".driver-popover-next-btn")
                if not x: break
                x.click(); g.wait_for_timeout(450)
        t = g.inner_text("body"); ok("клас вигаданий" in t and "готово" in t and "без дій 6 хв" in t and "не на сторінці" in t, f"{nm}: демо показує, хто закінчив і кому допомогти"); ok(not re.search(r"\b\d{5}\b", g.inner_text("#live .code")), f"{nm}: замість коду «ДЕМО»")
        g.click("#ek1"); g.wait_for_timeout(700); ok(g.eval_on_selector_all("#ekG img", "a=>a.filter(x=>x.naturalWidth>200).length") >= 5, f"{nm}: екрани учнів"); g.click("#ek0"); g.click("#lock"); g.click("#hide"); g.click("#hide"); g.click("#hwfixB"); g.wait_for_timeout(16500)
        ok("8\nучнів" in g.inner_text("#stats"), f"{nm}: клас живий, приєднався ще один учень"); g.click("#end"); g.wait_for_selector("#dmE"); ok("Обрати готовий урок" in g.inner_text("#dmE"), f"{nm}: після демо кнопка до уроку")
        ks = g.evaluate("Object.keys(localStorage).concat(Object.keys(sessionStorage))"); ok(not [k for k in ks if re.search("pult|jrnl|fb-auth|live|kb-|mk-", k)], f"{nm}: у пам'яті браузера нічого від демо {ks}")
        ok(not [u for u in ext if re.search("firebase|googleapis|web3forms", u)], f"{nm}: до бази не зверталося {[u[:60] for u in ext][:3]}"); ok(not er, f"{nm}: помилок немає {er[:2]}"); c.close()
    b.close()
print("Перший урок: проблем", len(bad)); sys.exit(1 if bad else 0)
