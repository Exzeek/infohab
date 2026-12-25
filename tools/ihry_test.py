#!/usr/bin/env python3
"""Вкладка «Ігри» (/vse/?t=game): одна картка на гру, а всі старі адреси й коди знаходяться.
python tools/ihry_test.py [http://localhost:8765] [--shots тека]
Без браузера: кожна гра каталогу є рівно в одній картці. У браузері: пошук кожного коду, вибір класу й розділу, «Продовжити», ширини екранів."""
import json, os, re, sys
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); B = next((a for a in sys.argv[1:] if a.startswith("http")), "http://localhost:8765")
SH = sys.argv[sys.argv.index("--shots") + 1] if "--shots" in sys.argv else ""
ONLY = sys.argv[sys.argv.index("--only") + 1] if "--only" in sys.argv else ""
bad = []; ok = 0
def chk(c, t):
    global ok
    if c: ok += 1
    else: bad.append(t); print("❌", t, flush=True)
CAT = [x for x in json.load(open(R + "/site/catalog.json", encoding="utf-8")) if x["y"] == "game"]
html = open(R + "/vse/index.html", encoding="utf-8").read()
IG = json.loads(re.search(r"const IG=(\{.*?\});</script>", html, re.S).group(1))
U = {}
for i, g in IG.items():
    for v in g["V"]: U.setdefault(v[3], []).append(i)
for x in CAT:
    hub = re.search(r"/s\d+-\d+\.html$", x["u"])
    if hub: chk(all(x["u"] + "?g=" + m in U for m in ("block", "run", "ludo", "hole")), "розділ без чотирьох ігор: " + x["u"])
    else: chk(len(U.get(x["u"], [])) == 1, f"{x['ti']} ({x['u']}): карток {len(U.get(x['u'], []))}")
    if x["c"] and not hub: chk(any(v[3] == x["u"] and v[4] == x["c"] for g in IG.values() for v in g["V"]), "код загубився: " + x["c"])
for u in U:
    p = re.split(r"[?#]", u)[0].strip("/"); chk(os.path.exists(f"{R}/{p}/index.html") or os.path.isfile(f"{R}/{p}"), "немає сторінки " + u)
chk(json.load(open(R + "/site/stats.json"))["game"] == len(IG), "лічильник ігор на головній не дорівнює числу карток")
for i, g in IG.items(): chk(g["p"] and os.path.getsize(R + g["p"]) > 1500, "картка без знімка: " + i)
for m in set(re.findall(r'data-v="(/media/[^"]+)"', html)): chk(os.path.exists(R + m) and os.path.getsize(R + m) > 5000, "немає ролика " + m)
print(f"каталог: {len(CAT)} записів → {len(IG)} карток, перевірок {ok}, помилок {len(bad)}", flush=True)
if "--bez-brauzera" in sys.argv: sys.exit(1 if bad else 0)
from playwright.sync_api import sync_playwright
EKR = {"tel": (390, 844), "tel360": (360, 740), "plan": (820, 1180), "planl": (1180, 820), "pk": (1366, 768), "mon": (1920, 1080)}
def shot(g, n, **k):
    if SH: os.makedirs(SH, exist_ok=True); g.screenshot(path=f"{SH}/{n}.jpg", type="jpeg", quality=72, **k)
def ctx(b, e, **k):
    w, h = EKR[e]; c = b.new_context(viewport={"width": w, "height": h}, has_touch=e[0] in "tp" and e != "pk", is_mobile=e.startswith("tel"), locale="uk-UA", timezone_id="Europe/Kyiv" if ONLY == "ff" else "Europe/Kiev", service_workers="block", **k)
    g = c.new_page(); g.er = []; g.on("pageerror", lambda x: g.er.append(str(x)[:160])); return c, g
wait = lambda g, ms=250: g.wait_for_timeout(ms)
OVF = "()=>{const W=innerWidth;const o=[];if(document.documentElement.scrollWidth>W+1)o.push('сторінка ширша за екран: '+document.documentElement.scrollWidth);document.querySelectorAll('.gc *,.c.gp *,.pk button,#gd *,#gl *').forEach(e=>{if(e.offsetParent&&e.scrollWidth>e.clientWidth+2&&getComputedStyle(e).display!=='inline'&&!e.matches('.gv,.gi'))o.push(e.tagName+'.'+e.className+': '+(e.innerText||'').slice(0,40))});return o.slice(0,5)}"
with sync_playwright() as p:
    W = {"iphone": p.webkit, "ff": p.firefox}.get(ONLY, p.chromium); b = W.launch()
    for e in ([ONLY] if ONLY in EKR else [] if ONLY == "kody" else ["tel"] if ONLY == "iphone" else ["pk"] if ONLY == "ff" else EKR):
        T = lambda t: f"[{ONLY or 'chromium'} {e}] {t}"
        c, g = ctx(b, e)
        g.goto(B + "/vse/?t=game"); wait(g, 900)
        chk(g.locator(".gc:visible").count() == len(IG), T(f"видно {g.locator('.gc:visible').count()} карток")); chk(not g.evaluate(OVF), T("вилазить: " + str(g.evaluate(OVF))))
        chk(g.inner_text("#n").startswith(str(len(IG)) + " "), T("лічильник " + g.inner_text("#n")))
        shot(g, e + "-1-usi")
        g.evaluate("()=>scrollTo(0,document.body.scrollHeight)"); wait(g, 700); g.evaluate("()=>document.querySelectorAll('.gc img').forEach(i=>i.loading='eager')"); wait(g, 900)
        chk(not g.evaluate("()=>[...document.querySelectorAll('.gc img')].filter(i=>!i.complete||!i.naturalWidth).map(i=>i.src)"), T("не завантажились знімки"))
        g.evaluate("()=>scrollTo(0,0)"); wait(g); shot(g, e + "-2-povna", full_page=True)
        # вибір класу, потім розділу
        g.locator('.gc[data-g="basket"] .go').click(); wait(g); chk(g.locator("#gd .gk>*").count() == 5, T("баскетбол: класів " + str(g.locator("#gd .gk>*").count()))); chk(not g.evaluate(OVF), T("вікно вилазить " + str(g.evaluate(OVF)))); shot(g, e + "-3-klas")
        g.locator('#gd [data-gk="7"]').click(); wait(g); chk(g.locator("#gd .gr").count() == 4, T("7 клас: розділів " + str(g.locator("#gd .gr").count()))); shot(g, e + "-4-rozdil")
        g.locator("#gd [data-bk]").click(); wait(g); chk(g.locator("#gd .gk").count() == 1, T("«Інший клас» не вертає")); g.keyboard.press("Escape"); wait(g); chk(not g.locator("#gd").is_visible(), T("Esc не закриває"))
        g.locator('.gc[data-g="block"] .go').click(); wait(g); g.locator('#gd [data-gk="8"]').click(); wait(g); g.locator("#gd .gr").nth(1).click(); g.wait_for_url("**/s8-2.html?g=block"); wait(g, 700); chk("Блок-бласт" in g.locator('.mode[aria-pressed="true"]').inner_text(), T("блок-бласт не вибраний у розділі"))
        g.goto(B + "/vse/?t=game"); wait(g, 600); chk(g.locator("#gl").is_visible() and "Блок-бласт" in g.inner_text("#gl") and "8 клас" in g.inner_text("#gl"), T("«Продовжити»: " + (g.inner_text("#gl") if g.locator("#gl").count() else "немає"))); shot(g, e + "-5-prodovzhyty")
        # фільтр класу веде одразу в гру свого класу
        g.locator('#fk [data-k="3"]').click(); wait(g); chk(g.locator('.gc[data-g="rybalka"] .go').get_attribute("href") == "/rybalka/?k=3", T("рибалка 3 класу")); chk(not g.locator('.gc[data-g="ferma"]').is_visible(), T("ферма видна в 3 класі")); shot(g, e + "-6-3klas")
        g.goto(B + "/vse/?t=game&k=5"); wait(g, 500); chk(not g.evaluate(OVF), T("5 клас вилазить")); g.locator('.gc[data-g="dvobii"] .go').click(); wait(g); chk(g.locator("#gd .gr").count() == 2 and g.locator("#gd [data-bk]").count() == 0, T("двобій: варіантів " + str(g.locator("#gd .gr").count()))); g.locator("#gd .x").click()
        # пошук за темою і кодом
        g.fill("#q", "спрайт"); wait(g); g.locator('#fk [data-k=""]').click(); wait(g); chk(g.locator('.gc[data-g="shchodennyk"] .hit a').count() >= 1, T("пошук «спрайт» не знаходить сторінку Тимка")); shot(g, e + "-7-poshuk")
        # бібліотека: картки класу згруповані
        g.goto(B + "/vse/?k=2"); wait(g, 700); chk(g.locator('section[data-k="2"] .c.t-game').count() == 6, T("2 клас: ігор " + str(g.locator('section[data-k="2"] .c.t-game').count()))); chk(not g.evaluate(OVF), T("2 клас вилазить " + str(g.evaluate(OVF)))); shot(g, e + "-8-biblioteka-2kl")
        g.evaluate("()=>localStorage.removeItem('vse-k')"); g.goto(B + "/vse/"); wait(g, 700); chk(g.locator("#pk button").count() > 10 and not g.evaluate(OVF), T("«Який клас?» вилазить " + str(g.evaluate(OVF)))); shot(g, e + "-9-yakyi-klas")
        g.goto(B + "/"); wait(g, 1500); shot(g, e + "-holovna"); chk(f"{len(IG)}" in g.inner_text("#hstat"), T("головна: " + g.inner_text("#hstat")))
        if e == "pk": t = g.evaluate("()=>[...document.querySelectorAll('.ovc')].map(x=>x.innerText.replace(/\\s+/g,' ')).join(' | ')"); chk(all(f"{sum(1 for g_ in IG.values() if k in g_['k'])}\u00a0" in t or f"{sum(1 for g_ in IG.values() if k in g_['k'])} і" in t for k in (2, 3, 4)), T("картки класів: " + t[:400]))
        chk(not g.er, T("помилки JS: " + str(g.er[:3]))); c.close()
        if e in ("tel", "pk"):
            c, g = ctx(b, e, color_scheme="dark"); g.goto(B + "/vse/?t=game"); wait(g, 900); shot(g, e + "-temna"); g.locator('.gc[data-g="fortetsia"] .go').click(); wait(g); shot(g, e + "-temna-klas"); c.close()
    if ONLY in ("", "kody"):  # кожен код і кожна тема знаходяться пошуком і ведуть куди вели
        c, g = ctx(b, "pk"); g.goto(B + "/vse/?t=game&k=all"); wait(g, 700); n = 0
        for x in CAT:
            if not x["c"]: continue
            g.evaluate("q=>{const i=document.querySelector('#q');i.value=q;i.dispatchEvent(new Event('input'))}", x["c"]); n += 1
            chk(x["u"] in g.evaluate("()=>[...document.querySelectorAll('.gc:not(.hide) .hit a')].map(a=>a.getAttribute('href'))"), f"код {x['c']} не веде на {x['u']}")
        print("кодів ігор перевірено в пошуку:", n)
        C = json.load(open(R + "/tools/data/codes.json", encoding="utf-8")); m = 0
        for code, v in C.items():  # короткі адреси /КОД/, як і раніше
            f = f"{R}/{code}/index.html"
            if os.path.exists(f): m += 1; chk(v["url"].split("#")[0] in open(f, encoding="utf-8").read().replace("&amp;", "&"), f"/{code}/ веде не туди")
        print("коротких адрес перевірено:", m)
        g.goto(B + "/"); wait(g, 1500); t = g.evaluate("()=>[...document.querySelectorAll('.ovc')].map(e=>e.innerText.replace(/\\s+/g,' ')).join(' | ')"); print("головна:", g.inner_text("#hstat").replace("\n", " "), "|", t[:900]); c.close()
    b.close()
print(f"{'✅' if not bad else '❌'} перевірок {ok}, помилок {len(bad)}"); sys.exit(1 if bad else 0)
