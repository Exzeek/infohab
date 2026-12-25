#!/usr/bin/env python3
"""Інфо-двобій: збирає /infodvobii/pidruchnyk.json — теми для двобою й «Вежі»:
  5–9 клас — питання з банку Інфо-битви (site/ib-bank.json); пояснення («чому») — з карток уроку на ту саму тему,
             завдання «розстав», «знайди помилку», «набери» — з вправ того ж уроку (window.L на сторінках a/*/index.html);
  2–4 клас — tools/data/vezha_2_4.txt (короткі питання за темами островів).
  «Чому» до власних тем і завдання там, де їх немає у вправах, — tools/data/vezha_dodatky.txt.
Перевіряє власні теми в /infodvobii/temy.js: варіанти приблизно однакової довжини, правильна не найдовша.
Запуск: python3 tools/build_dvobii.py [--check]   (ідемпотентний)

Формат теми: {id,n,ic,k,h (семестр),u (урок),c:[[термін,пояснення]],qs:[{q,o,e}],z:[завдання]}
  e — номер картки в c або текст пояснення; o[0] — правильна; v — запис питання (infodvobii/zvuk/p/<v>.mp3, 2–4 клас).
  завдання: {q,t:"order",a:[кроки]} · {q,t:"bug",a:[рядок з помилкою, правильні…],e} · {q,t:"abc"|"num",a,e}"""
import json, re, sys, subprocess, os, glob, hashlib

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = ROOT + "/infodvobii/pidruchnyk.json"
OWN = {"klav": [(5, "Форматування тексту")], "fajly": [(5, "Файли та папки"), (8, "Збереження даних")], "bezpeka": [(5, "Онлайн-безпека"), (7, "Цифрова безпека")],
       "prystroi": [(5, "Комп'ютери та пристрої"), (8, "Архітектура комп'ютера")], "odynytsi": [(8, "Кодування даних"), (8, "Збереження даних")],
       "alhorytmy": [(5, "Алгоритм. Пригадаймо Scratch"), (6, "Цикли")]}
MAPS = {"2": "N8nWk6s9qJxtMWec8NqHsV", "3": "Uwp87XtSAtqkAf14gCRYmR", "4": "6Y1an4szqVVtwZXv39sRtr"}


def fair(o, q=""):
    """правильна (o[0]) не найдовша; найкоротший варіант не вдвічі коротший за найдовший (для коротких — різниця до 8 знаків)"""
    L = [len(x) for x in o]
    if L[0] > max(L[1:]):
        return False
    return max(L) <= 2 * min(L) or max(L) - min(L) <= 8


# ---------- уроки 5–9 класу ----------
JS = r'''const fs=require("fs"),out=[];for(const f of process.argv.slice(1)){const h=fs.readFileSync(f,"utf8");const i=h.search(/window\.L\s*=\s*\{/);if(i<0)continue;let j=h.indexOf("{",i),dep=0,k=j,q=null,e=false;
for(;k<h.length;k++){const c=h[k];if(q){if(e)e=false;else if(c==="\\")e=true;else if(c===q)q=null;continue}if(c==='"'||c==="'"||c==="`"){q=c;continue}if(c==="{")dep++;else if(c==="}"){dep--;if(!dep)break}}
try{const L=eval("("+h.slice(j,k+1)+")");out.push({f,id:L.id,g:L.grade,s:L.section,t:L.topic,n:L.title,ex:L.ex||[],cards:L.cards||[]})}catch(x){}}process.stdout.write(JSON.stringify(out))'''
norm = lambda s: re.sub(r"\s+", " ", re.sub(r"[^а-яіїєґa-z0-9 ]", " ", re.sub(r"['’ʼ]", "", str(s).lower()))).strip()
stem = lambda w: w[:max(4, len(w) - 2)] if len(w) > 4 else w
txt = lambda s: re.sub(r"\s+", " ", re.sub(r"</?(b|i|em|strong|br|span|code|small|kbd|u|sub|sup)\b[^>]*>", "", str(s)).replace("&nbsp;", " ").replace("&lt;", "<").replace("&gt;", ">").replace("&amp;", "&")).strip()


def lessons():
    fs = [f for f in sorted(glob.glob(ROOT + "/a/*/index.html")) if re.search(r"window\.L\s*=\s*\{", open(f, encoding="utf8").read())]
    out = []
    for L in json.loads(subprocess.check_output(["node", "-e", JS, *fs])):
        m = re.match(r"G(\d)-", str(L["id"] or ""))
        g = int(L.get("g") or (m.group(1) if m else 5 if re.match(r"L\d+$", str(L["id"] or "")) else 0))
        if 5 <= g <= 9:
            L["g"] = g
            L["u"] = "/" + os.path.relpath(os.path.dirname(L["f"]), ROOT) + "/"
            out.append(L)
    return out


def lesson_for(c, LS):
    """урок для теми банку: той самий клас і назва, інакше той самий розділ і схожа назва"""
    w = {stem(x) for x in norm(c["n"]).split() if len(x) > 2}
    best = (0, None)
    for L in LS:
        if L["g"] != c["k"]:
            continue
        if norm(L["n"]) == norm(c["n"]):
            return L
        v = {stem(x) for x in norm(L["n"]).split() if len(x) > 2}
        sc = len(w & v) / max(1, len(w)) + (.3 if str(L["s"]) == str(c["r"]) else 0)
        if sc > best[0]:
            best = (sc, L)
    return best[1] if best[0] >= .8 else None


def why(q, cards):
    """картка, термін якої є в правильній відповіді або в питанні"""
    for s in (norm(q["o"][0]), norm(q["q"])):
        for i, (n, d) in enumerate(cards):
            ws = [stem(x) for x in norm(re.sub(r"\(.*?\)", "", n)).split() if len(x) > 2]
            if ws and all(x in s for x in ws):
                return i
    return None


LET = re.compile(r"[а-яіїєґ]{3,9}|[a-z]{2,9}")


def tasks(L):
    out, seen = [], set()

    def add(z):
        if z["q"] not in seen and len(z["q"]) <= 120:
            seen.add(z["q"])
            out.append(z)
    for e in L["ex"]:
        for v in (e.get("v") or [{}]):
            x = {**e, **v}
            q = txt(x.get("q", ""))
            t = e.get("type")
            if t == "order":
                it = [txt(i) for i in x["items"]]
                if 3 <= len(it) <= 5 and max(map(len, it)) <= 44 and len(set(it)) == len(it):
                    add({"q": q, "t": "order", "a": it})
            elif t == "errors":
                q = re.sub(r"\s*(Знайди|Познач|Обери|Клацни|Натисни)[^.!?]*[.!?]", "", q).strip()
                q = re.sub(r"\s*\((три|3) помилки\)", "", q)
                for a, b in ((r"\b(3|три|2|дві) баги", "баг"), (r"\b(3|три|2|дві|4) помилками", "помилкою"), (r"\b(3|три|2|дві|4) помилки", "помилка"), (r"помили(вся|лася) (тричі|двічі)", r"помили\1"),
                             (r"(має|мають|зробив|зробила|зробили|припустився|допустив|допустила) помилка", r"\1 помилку"), (r"(з) помилка", r"\1 помилкою")):
                    q = re.sub(a, b, q)
                rows = x["rows"]
                hw = [h for h in (x.get("hw") or [])]
                bad = [r for r in rows if r[-1]]
                ok = [r for r in rows if not r[-1]]
                S = lambda r: " — ".join(txt(c) for c in (r[1:-1] if len(r) > 2 and re.fullmatch(r"\d+", str(r[0])) else r[:-1]))
                for n, r in enumerate(bad[:2]):
                    a = [S(r)] + [S(o) for o in ok[n:] + ok[:n]][:3]
                    if len(a) == 4 and max(map(len, a)) <= 60 and len(set(a)) == 4 and len(q) <= 95:
                        z = {"q": (q + " " if n == 0 else q + "  ").rstrip(" ") + (" Де помилка?" if n == 0 else " А тут де помилка?"), "t": "bug", "a": a}
                        if n < len(hw) and hw[n]:
                            z["e"] = txt(hw[n])
                        add(z)
            elif t == "input":
                a = x.get("a")
                a = a if isinstance(a, list) else [a]
                a = [str(i).strip().lower() for i in a if i is not None]
                if a and LET.fullmatch(a[0]) and len(set(a[0])) <= 9 and "\n" not in q:
                    add({"q": q, "t": "abc", "a": a[0], **({"alt": a[1:4]} if len(a) > 1 else {})})
                elif a and re.fullmatch(r"\d{1,4}", a[0]):
                    add({"q": q, "t": "num", "a": a[0]})
            elif t == "number" and isinstance(x.get("a"), int) and 0 <= x["a"] < 10000 and len(q) <= 100:
                add({"q": q, "t": "num", "a": str(x["a"])})
    return out


def bank():
    B = json.load(open(ROOT + "/site/ib-bank.json", encoding="utf8"))
    LS = lessons()
    out = []
    for c in B["cats"]:
        if c.get("k") not in (5, 6, 7, 8, 9) or c.get("src") == "ib":
            continue
        qs = []
        for q in c.get("qs") or []:
            o = q["o"]
            if len(o) < 3 or len(q["q"]) > 95 or max(len(x) for x in o) > 44:
                continue
            if not fair(o, q["q"]):
                continue
            qs.append({"q": q["q"], "o": o[:4]})
        if len(qs) < 8:
            continue
        T = {"id": "b-" + c["id"], "n": c["n"], "ic": c.get("ic") or "📚", "k": str(c["k"]), "qs": qs}
        L = lesson_for(c, LS)
        if L:
            T["u"] = L["u"]
            cards = [[txt(x[0]), txt(x[1])] for x in L["cards"] if isinstance(x, list) and len(x) > 1 and len(txt(x[1])) <= 150]
            use = {}
            for q in qs:
                i = why(q, cards)
                if i is not None:
                    q["e"] = use.setdefault(i, len(use))
            if use:
                T["c"] = [cards[i] for i in use]
            z = tasks(L)
            if z:
                T["z"] = z
        if T["id"] in ZAVD:
            T["z"] = T.get("z", []) + ZAVD[T["id"]]
        out.append(T)
    # семестри: навпіл за порядком тем у підручнику (так само, як було для 5–6 класу)
    for k in "56789":
        A = [t for t in out if t["k"] == k]
        for i, t in enumerate(A):
            t["h"] = 1 if i < -(-len(A) // 2) else 2
    return out


def extra():
    """tools/data/vezha_dodatky.txt: «чому» для temy.js і завдання для тем без вправ"""
    klav, chomu, zavd, cur = {}, {}, {}, None
    for ln in open(ROOT + "/tools/data/vezha_dodatky.txt", encoding="utf8"):
        ln = ln.strip()
        if not ln or ln[0] == "#":
            continue
        if ln[0] == "@":
            w = ln[1:].split()
            cur = klav if w[0] == "klav" else {"chomu": chomu, "zavd": zavd}[w[0]].setdefault(w[1], [])
        elif cur is klav:
            a, b = ln.split(" = ", 1)
            klav[a] = b
        elif ln[0] in ">!=" and any(cur is v for v in zavd.values()):
            f = [x.strip() for x in ln[1:].split("|")]
            if ln[0] == ">":
                cur.append({"q": f[0], "t": "order", "a": f[1:]})
            elif ln[0] == "!":
                cur.append({"q": f[0], "t": "bug", "a": f[1:-1], "e": f[-1]})
            else:
                cur.append({"q": f[0], "t": "num" if f[1].isdigit() else "abc", "a": f[1].lower(), "e": f[3]})
        else:
            cur.append(ln)
    return klav, chomu, zavd


def own(TM):
    """пояснення до власних тем (temy.js): картки уроків на ту саму тему"""
    LS = {(L["g"], norm(L["n"])): L for L in lessons()}
    out = {}
    for tid, keys in OWN.items():
        ls = [LS[(g, norm(n))] for g, n in keys]
        cards = [[txt(x[0]), txt(x[1])] for L in ls for x in L["cards"] if isinstance(x, list) and len(x) > 1 and len(txt(x[1])) <= 150]
        use, e = {}, {}
        for q in next(t for t in TM if t["id"] == tid)["qs"]:
            i = why({"q": q["q"], "o": q.get("o") or [q["a"]]}, cards)
            if i is not None:
                e[q["q"]] = use.setdefault(i, len(use))
        qs = next(t for t in TM if t["id"] == tid)["qs"]
        if tid == "klav":
            use, e = {}, {}
            for q in qs:
                c = q["a"] if "a" in q else next((x for x in KLAV if x in q["q"]), q["o"][0])
                e[q["q"]] = KLAV[c]
        elif tid in CHOMU:
            if len(CHOMU[tid]) != len(qs):
                sys.exit(f"❌ {tid}: пояснень {len(CHOMU[tid])}, питань {len(qs)}")
            use, e = {}, {q["q"]: CHOMU[tid][i] for i, q in enumerate(qs)}
        out[tid] = {"u": ls[0]["u"], "c": [cards[i] for i in use], "e": e}
    return out


def small():
    """2–4 клас"""
    out, T, bad = [], None, []
    for ln in open(ROOT + "/tools/data/vezha_2_4.txt", encoding="utf8"):
        ln = ln.strip()
        if not ln or ln[0] == ";":
            continue
        if ln[0] == "#":
            k, h, ic, n = ln[2:].split("|")
            T = {"id": f"m{k}-{sum(t['k'] == k for t in out) + 1}", "n": n, "ic": ic, "k": k, "h": int(h), "u": f"/a/{MAPS[k]}/", "qs": [], "z": []}
            out.append(T)
            continue
        f = [x.strip() for x in ln.lstrip(">!= ").split("|")]
        if ln[0] == ">":
            T["z"].append({"q": f[0], "t": "order", "a": f[1:-1], "e": f[-1]})
        elif ln[0] == "!":
            T["z"].append({"q": f[0], "t": "bug", "a": f[1:-1], "e": f[-1]})
        elif ln[0] == "=":
            a = f[1].split(",")
            T["z"].append({"q": f[0], "t": "num" if a[0].isdigit() else "abc", "a": a[0].lower(), "e": f[2]})
        else:
            if len(f) != 5 or len(set(f[1:4])) != 3:
                bad.append((T["n"], ln, "потрібно 3 різні варіанти й пояснення"))
            if not fair(f[1:4]):
                bad.append((T["n"], ln, "довжини " + ",".join(str(len(x)) for x in f[1:4])))
            T["qs"].append({"q": f[0], "o": f[1:4], "e": f[4]})
    for T in out:
        for q in T["qs"] + T["z"]:
            q["v"] = hashlib.sha1(q["q"].encode()).hexdigest()[:10]
    return out, bad


def check_temy():
    js = open(ROOT + "/infodvobii/temy.js", encoding="utf8").read()
    node = "global.window={};" + js + ";console.log(JSON.stringify(window.DV_TEMY))"
    T = json.loads(subprocess.check_output(["node", "-e", node]))
    bad = []
    for t in T:
        if t["id"] == "mix":
            continue
        for q in t["qs"]:
            if "t" in q:
                if q["t"] not in ("keys", "abc", "num") or not q.get("a"):
                    bad.append((t["id"], q["q"], "введення без відповіді"))
                continue
            if len(q["o"]) != 4 or len(set(q["o"])) != 4:
                bad.append((t["id"], q["q"], "потрібно 4 різні варіанти"))
            elif not fair(q["o"]):
                bad.append((t["id"], q["q"], "довжини: " + ",".join(str(len(x)) for x in q["o"])))
        if len(t["qs"]) < 12:
            bad.append((t["id"], "", "замало питань"))
    return T, bad


KLAV, CHOMU, ZAVD = extra()

if __name__ == "__main__":
    T, bad = check_temy()
    S, b2 = small()
    for b in bad + b2:
        print("❌", *b)
    data = json.dumps({"v": 2, "own": own(T), "temy": S + bank()}, ensure_ascii=False, separators=(",", ":"))
    old = open(OUT, encoding="utf8").read() if os.path.exists(OUT) else ""
    if "--check" in sys.argv:
        if old != data:
            print("❌ pidruchnyk.json застарів: python3 tools/build_dvobii.py")
            sys.exit(1)
    elif old != data:
        open(OUT, "w", encoding="utf8").write(data)
    if bad or b2:
        sys.exit(1)
    J = json.loads(data)["temy"]
    print("Інфо-двобій:", len(T), "власних тем;", ", ".join(f"{k} кл. {sum(t['k'] == k for t in J)}" for k in "23456789"))
