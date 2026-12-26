#!/usr/bin/env python3
"""🧭 Шлях учня: site/shliakh/<клас>.json для site/shliakh.js. Крок теми: урок → практика в середовищі → гра; в кінці розділу — проєкт.
Теми 5–9 беруться з window.CITY сторінок /misto/, 2–4 — з site/ostrovy.js (острів = урок). Тут лише таблиця «яка практика і гра до теми».
Практика: "<середовище>/<набір>" або "a/<id>[#k]" (сторінка без здачі: крок зараховується після 4 хв роботи).
Гра: run|block|hole|ludo — швидка гра з питань розділу на одного; kosmos|fortetsia|ferma|rybalka|hra|fririder|dvobii; "a/<id>[#k]".
Запуск: python3 tools/shliakh.py (після tools/misto_build.py). Перевіряє, що кожна адреса є на сайті."""
import json, re, sys
from pathlib import Path
R = Path(__file__).resolve().parent.parent
CAT = json.load(open(R / "site/catalog.json", encoding="utf-8"))
HUB = "/a/PQn3pcmqXVtVegiS7e1DX6/"
QUICK = {"run": ("🏃", "Кібер-ранер"), "block": ("🧱", "Блок-бласт"), "hole": ("🕳️", "Чорна діра"), "ludo": ("🎲", "Лудо-гонка")}
G3 = {"kosmos": ("🚀", "Космодиспетчер", "/kosmos/?k=%d", "game:kosmos:"), "fortetsia": ("🏰", "Кібер-фортеця", "/fortetsia/?k=%d", "game:fortetsia:"),
      "ferma": ("🌱", "Цифрова ферма", "/ferma/?k=%d", "game:ferma:"), "rybalka": ("🎣", "Рибалка", "/rybalka/?k=%d", "game:rybalka:"),
      "hra": ("🎮", "ГраМайстерня", "/hramaisternia/?k=%d", "hra:"), "fririder": ("🚲", "Фрірайдер", "/fririder/", "fririder:"),
      "dvobii": ("🥊", "Інфо-двобій", "/infodvobii/", "dvobii:")}
P = {  # код уроку: (практика, гра)
 501: ("zalizo/k5a", "run"), 502: ("zalizo/k5", "block"), 503: ("providnyk/k5a", "hole"), 504: ("pk/k5", "rybalka"), 505: ("providnyk/k5", "ludo"),
 506: ("pk/b5", "run"), 507: ("internet/i5", "block"), 508: ("poshta/k5a", "hole"), 509: ("poshta/k5", "ludo"), 510: ("kibershchyt/fish5a", "fortetsia"), 511: ("", "dvobii"),
 512: ("dokument/ogoloshennia", "run"), 513: ("dokument/redaktor", "block"), 514: ("", "hole"), 515: ("dokument/tablytsia", "ludo"), 516: ("dokument/vilnyi", ""),
 517: ("multstudiia/m5", "kosmos"), 518: ("multstudiia/s5", ""), 519: ("fizlab/f1", "a/KGcjg64Hz91E476JsKeSFL#k5"), 520: ("fizlab/f2", "a/XZ9PqyJQsi5kBzFTCrG62n"), 521: ("barvynka/5148", "hra"), 522: ("", ""), 523: ("roboarena/a6", ""), 524: ("", "fririder"),
 525: ("fotolab/f5", "run"), 526: ("dyzain/d1", "block"), 527: ("dyzain/d2", "hole"), 528: ("dyzain/d3", "ludo"), 529: ("", "ferma"),
 601: ("prezentatsiia/t1", "run"), 602: ("prezentatsiia/t2", "block"), 603: ("prezentatsiia/t34", "hole"), 604: ("", "ludo"), 605: ("prezentatsiia/t5", "rybalka"),
 606: ("", "dvobii"), 607: ("dokument/red6a", ""), 608: ("", "a/KGcjg64Hz91E476JsKeSFL#k6"), 609: ("", ""), 610: ("", "ferma"),
 611: ("a/JqYkkteLQUTkWXkrbuTToB", "run"), 612: ("dokument/red6c", "block"), 613: ("kibershchyt/profil", "hole"), 614: ("kibershchyt/paroli", "ludo"), 615: ("kibershchyt/fish6c", "fortetsia"),
 616: ("multstudiia/e6", "run"), 617: ("barvynka/6135", "kosmos"), 618: ("", "block"), 619: ("fizlab/f3", "hole"), 620: ("", "ludo"), 621: ("roboarena/a6", ""), 622: ("", "hra"), 623: ("", "fririder"),
 624: ("", ""), 625: ("", ""), 626: ("", "a/2iHKDvrRvPSquDAi9LJJPT#k6"), 627: ("", ""), 628: ("prezentatsiia/proekt", ""),
 701: ("internet/i7", "run"), 702: ("merezha/nas", "block"), 703: ("merezha/diag", "hole"), 704: ("merezha/bezpeka", "fortetsia"), 705: ("", "ludo"),
 706: ("dyzain/d7a", "run"), 707: ("", "block"), 708: ("dyzain/d4", "hole"), 709: ("dyzain/d7c", "a/2iHKDvrRvPSquDAi9LJJPT#k7"),
 710: ("dokument/dok7a", "run"), 711: ("dokument/dyzain", "block"), 712: ("", "hole"), 713: ("dokument/lyst", "ludo"), 714: ("dokument/dok7c", ""),
 715: ("a/HmaTwnuhJTRWrvV7fWCK9H#k7", "ferma"), 716: ("a/RXqPevv7YiJLFjqkJG1yut#k7", ""), 717: ("kodstudiia/p1", ""), 718: ("", "fririder"), 719: ("", ""), 720: ("", "hra"), 721: ("", ""), 722: ("multstudiia/m7", ""),
 723: ("multstudiia/d7", "run"), 724: ("tablytsi/mediateka", "block"), 725: ("kodstudiia/t1", "hole"), 726: ("", "ludo"), 727: ("istoriialab/i1", ""),
 801: ("fotolab/f8", "run"), 802: ("zalizo/arch", "block"), 803: ("a/FG1PUVAtWpCQycVoZhEue6", "hole"), 804: ("zalizo/zbirka", "ludo"), 805: ("kibershchyt/zah8a", "fortetsia"), 806: ("a/QYjj812CR6dnXKACHsWgMM", ""), 807: ("zalizo/upgrade", "ferma"),
 808: ("", "run"), 809: ("tablytsi/svyato", "block"), 810: ("tablytsi/koshtorys", "hole"), 811: ("tablytsi/zhurnal", ""), 812: ("tablytsi/liga", "ludo"), 813: ("tablytsi/remont", ""), 814: ("prezentatsiia/pr8a", ""), 815: ("dokument/dok8a", ""),
 816: ("", "run"), 817: ("istoriialab/i2", "block"), 818: ("a/RXqPevv7YiJLFjqkJG1yut#k8", "hole"), 819: ("roboarena/a8", ""), 820: ("sortuvannia/k8a", "ludo"),
 821: ("", ""), 822: ("", "hra"), 823: ("vektor/v1", ""), 824: ("vektor/v2", "fririder"), 825: ("vektor/v3", ""), 826: ("vektor/v4", ""),
 827: ("a/HU3czTXrwVPYQDP1GJsHq4", "run"), 828: ("", "block"), 829: ("hralab/g1", "hole"), 830: ("", "ludo"), 831: ("", ""), 832: ("git/first", ""),
 833: ("dyzain/d8a", "run"), 834: ("dyzain/d5", "block"), 835: ("", "hole"), 836: ("dyzain/d8b", "ludo"),
 901: ("rozum/kontur", "run"), 902: ("rozum/mk", "block"), 903: ("rozum/ai", "hole"), 904: ("rozum/zdorovia", "ferma"),
 905: ("", ""), 906: ("tablytsi/ocinky9", ""), 907: ("", "a/AaZVCjzwXjByfVxYQE1Cr5"), 908: ("", ""), 909: ("", "fortetsia"), 910: ("", ""),
 911: ("a/KZB2be21vpFrUoVyftqD3i", "run"), 912: ("", "block"), 913: ("tablytsi/kaviarnia", "hole"), 914: ("", "ludo"), 915: ("tablytsi/mahazyn", ""),
 916: ("hralab/g2", "run"), 917: ("sortuvannia/k9a", "block"), 918: ("", "hole"), 919: ("", ""), 920: ("", "ludo"), 921: ("", ""), 922: ("sortuvannia/k9", ""),
 923: ("", ""), 924: ("", ""), 925: ("", ""), 926: ("", "hra"), 927: ("", ""), 928: ("", "fririder"), 929: ("kodstudiia/a1", ""),
}
# 2–4 класи: ігри після теми (практики — TASK і MULT з ostrovy.js)
G24 = {"2-11": "rybalka", "2-31": "kosmos", "3-6": "rybalka", "3-18": "kosmos", "4-9": "rybalka", "4-15": "fortetsia", "4-22": "kosmos", "4-27": "hra", "4-28": "fririder"}
IDX = {"myshka-klaviatura": "myshka"}  # ключ XP = id у KIT.start, а не папка
def page(u):
    p = u.split("?")[0].split("#")[0].strip("/")
    return (R / p / "index.html").is_file() or (R / p).is_file()
def find(u, k=None):
    L = [x for x in CAT if x["u"] == u and x["w"] == "s"]
    return next((x for x in L if x["k"] == k), L[0] if L else None)
def short(s): return re.sub(r"^[^\w«]+", "", re.sub(r"\s*·.*$", "", s)).strip()
def env(v, k):
    if not v: return None
    if v.startswith("a/"):
        i, _, h = v[2:].partition("#"); u = f"/a/{i}/" + (f"#{h}" if h else ""); x = find(u, k) or sys.exit(f"немає в каталозі {u}")
        return ["🧪", x["ti"], u, f"vis:{i}", x.get("c", "")]
    d, s = v.split("/"); u = f"/barvynka/?set={s}" if d == "barvynka" else f"/seredovyshcha/{d}/?set={s}"
    x = find(u, k) or sys.exit(f"немає в каталозі {u}")
    ti = x["ti"].split(":")[0]; l = short(x["l"].split(": ", 1)[-1] if x["l"].startswith(x["ti"].split(":")[0]) else x["l"])
    l = re.sub(r"^Т\d(–Т\d)?\. ", "", l)
    l = l.split(": ")[0]
    return ["🧪", f"{ti}: {l[0].lower() + l[1:] if re.match(r'^[А-ЯІЇЄҐ][а-яіїєґ’]', l) and not re.match('^(Бульбик|Python|Кібербаз|Байт)', l) else l}" if l and l != ti else ti, u, f"env:{IDX.get(d, d)}:{s}", x.get("c", "")]
def game(v, k, r):
    if not v: return None
    if v in QUICK:
        f = f"{HUB}s{k}-{r}.html"
        if not page(f): sys.exit(f"немає ігор розділу {f}")
        return [QUICK[v][0], QUICK[v][1], f"{f}?g={v}&solo=1", f"arc:{k}-{r}:{v}"]
    if v.startswith("a/"): e = env(v, k); return ["🎮"] + e[1:4]
    e, n, u, key = G3[v]; return [e, n, u % k if "%" in u else u, key]
n = [0, 0, 0]
for k in range(5, 10):
    Y = json.loads(re.search(r"window\.CITY=(\{.*?\});</script>", (R / (f"misto/{k}/index.html" if k != 6 else "misto/index.html")).read_text(encoding="utf-8"), re.S)[1])
    B = []
    for ri, b in enumerate(Y["b"], 1):
        T = []
        for l in b["les"]:
            e, g = P[int(l["c"])]; e, g = env(e, k), game(g, k, ri); n[0] += 1; n[1] += bool(e); n[2] += bool(g)
            for q in (e, g):
                if q and not page(q[2]): sys.exit(f"немає сторінки {q[2]}")
            T.append({"c": l["c"], "t": l["t"], "u": f"/a/{l['i'][0]}/", "i": l["i"], **({"e": e} if e else {}), **({"g": g} if g else {})})
        B.append({"n": b["n"], "s": b["s"], "e": b["e"], "parts": b["parts"], "up": b["up"], "pc": b["pc"], "pu": json.load(open(R / "site/codes.json", encoding="utf-8"))[b["pc"]], "pid": b["pid"], "les": T})
    (R / f"site/shliakh/{k}.json").write_text(json.dumps({"k": k, "n": Y["name"], "e": Y["he"], "u": "/misto/" if k == 6 else f"/misto/{k}/", "b": B}, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
O = (R / "site/ostrovy.js").read_text(encoding="utf-8")
D = json.loads(re.search(r"/\*DANI\*/(.*?)/\*END\*/", O, re.S)[1])
sec = lambda name: O[O.index("var " + name + "="):].split("};", 1)[0] + "}"
TASK = {}
VAR = dict(re.findall(r'(BJ|KO)=(\[[^\]]*\])', O))
for a, v in re.findall(r'"(\d-\d+)":(\[[^\]]*\]|BJ|KO)', sec("TASK")): TASK[a] = json.loads(VAR.get(v, v))
MULT = dict(re.findall(r'"(\d-\d+)":"(m\d)"', sec("MULT")))
GOLD = {a: v for a, v in re.findall(r'"(\d-\d)":\{([^}]*)\}', sec("GOLD"))}
YN = {2: ("Карта року", "🚢"), 3: ("Щоденник Тимка", "🚀"), 4: ("Музей Сортика", "🤖")}
for k in (2, 3, 4):
    d = D[str(k)]; B = []; m = 0; used = set()
    for si, (name, em, tt, ic) in enumerate(d["s"], 1):
        T = []
        for j, t in enumerate(tt):
            m += 1; a = f"{k}-{m}"; x = {"c": d["c"][m - 1], "t": t, "u": f"{d['u']}t{m:02d}.html", "n": m}; e = None
            for z in ([TASK[a]] if a in TASK else []) + ([["🎬", "Зніми мультик", f"/seredovyshcha/multstudiia/?set={MULT[a]}"]] if a in MULT else []):
                if e or z[2] in used or z[2].startswith("/kosmos/"): continue
                w = re.match(r"/(?:seredovyshcha/)?([\w-]+)/\?set=(\w+)", z[2]); used.add(z[2]); e = [z[0], z[1], z[2], f"env:{IDX.get(w[1], w[1])}:{w[2]}"]
            if e: x["e"] = e
            if a in G24: x["g"] = game(G24[a], k, si)
            n[0] += 1; n[1] += bool(e); n[2] += a in G24; T.append(x)
        q = {"n": name, "s": name, "e": em, "les": T}
        g = GOLD.get(f"{k}-{si}")
        if g: q["pr"] = [re.search(r'u:"([^"]+)"', g)[1], f"{k}-{si}"]
        B.append(q)
    (R / f"site/shliakh/{k}.json").write_text(json.dumps({"k": k, "n": YN[k][0], "e": YN[k][1], "u": d["u"], "b": B}, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
print(f"Шлях: {n[0]} тем, практик {n[1]}, ігор {n[2]}")
