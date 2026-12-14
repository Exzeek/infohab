#!/usr/bin/env python3
"""Інфо-двобій: збирає /infodvobii/pidruchnyk.json (теми підручника 5–6 класу з банку Інфо-битви)
і перевіряє власні теми в /infodvobii/temy.js: варіанти приблизно однакової довжини, правильна не найдовша.
Запуск: python3 tools/build_dvobii.py [--check]   (ідемпотентний)"""
import json, re, sys, subprocess, os

ROOT = "/home/claude/infohab"
OUT = ROOT + "/infodvobii/pidruchnyk.json"


def fair(o, q=""):
    """правильна (o[0]) не найдовша; найкоротший варіант не вдвічі коротший за найдовший (для коротких — різниця до 8 знаків)"""
    L = [len(x) for x in o]
    if L[0] > max(L[1:]):
        return False
    return max(L) <= 2 * min(L) or max(L) - min(L) <= 8


def bank():
    B = json.load(open(ROOT + "/site/ib-bank.json", encoding="utf8"))
    out = []
    for c in B["cats"]:
        if c.get("k") not in (5, 6) or c.get("src") == "ib":
            continue
        qs = []
        for q in c.get("qs") or []:
            o = q["o"]
            if len(o) < 3 or len(q["q"]) > 95 or max(len(x) for x in o) > 44:
                continue
            if not fair(o, q["q"]):
                continue
            qs.append({"q": q["q"], "o": o[:4]})
        if len(qs) >= 8:
            out.append({"id": "b-" + c["id"], "n": c["n"], "ic": c.get("ic") or "📚", "k": str(c["k"]), "qs": qs})
    return {"v": 1, "temy": out}


def check_temy():
    js = open(ROOT + "/infodvobii/temy.js", encoding="utf8").read()
    node = "global.window={};" + js + ";console.log(JSON.stringify(window.DV_TEMY))"
    T = json.loads(subprocess.check_output(["node", "-e", node]))
    bad = []
    for t in T:
        if t["id"] == "mix":
            continue
        n_in = 0
        for q in t["qs"]:
            if "t" in q:
                n_in += 1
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


if __name__ == "__main__":
    T, bad = check_temy()
    for b in bad:
        print("❌ temy.js", *b)
    data = json.dumps(bank(), ensure_ascii=False, separators=(",", ":"))
    old = open(OUT, encoding="utf8").read() if os.path.exists(OUT) else ""
    if "--check" in sys.argv:
        if old != data:
            print("❌ pidruchnyk.json застарів: python3 tools/build_dvobii.py")
            sys.exit(1)
    elif old != data:
        open(OUT, "w", encoding="utf8").write(data)
    if bad:
        sys.exit(1)
    print("Інфо-двобій:", len(T), "власних тем,", len(json.loads(data)["temy"]), "тем з підручника")
