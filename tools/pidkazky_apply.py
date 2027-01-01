#!/usr/bin/env python3
"""Пояснення після помилки й режими оцінки (аудит, робота 4). Ідемпотентний, запускає rebuild.sh після zmist_apply.py.
data/zmist/pidkazky.json — {id сторінки: {kod, w:[до кожного питання розминки], x:[до кожної вправи]}}:
  ask — запитання про вибрану відповідь (1-ша помилка), hint — підказка (2-га), why — пояснення (3-тя), ok — уточнення після правильної, n — нове схоже завдання.
Урок із цими даними отримує window.L.pid, site/rezhym.js, site/otsinka.js і чотири виклики OTS у рушії; решта уроків працює як раніше.
Список таких уроків для Пульта й сторінки «Провести урок» лягає в site/rezhym.js."""
import json, pathlib, re, sys
R = pathlib.Path(__file__).resolve().parent.parent
D = json.loads((R / "tools/data/zmist/pidkazky.json").read_text(encoding="utf-8"))
OLD = re.compile(r'<script id="ihPid">.*?</script><script src="/site/rezhym\.js"></script><script src="/site/otsinka\.js"></script>', re.S)
ENG = [
    (r'function buildTask\((\w+), ?st, ?onDone, ?opts\)\{(?! ?if\(window\.OTS\))', r'function buildTask(\1, st, onDone, opts){ if(window.OTS) return OTS.task(\1,st,onDone,opts);'),
    (r'function compute\(\)\{(?! ?if\(window\.OTS\))', 'function compute(){ if(window.OTS) return OTS.grade(NORM,elapsed());'),
    (r'(\$\("#finish"\)\.hidden=!!S\.frozen; \$\("#again"\)\.hidden=!S\.frozen;)(?! window\.OTS)', r'\1 window.OTS&&OTS.res(r);'),
    (r'\n(renderWarm\(\); renderEx\(\);)', r'\nwindow.OTS&&OTS.init({S,el,shuffle,norm,LV,start,hurt,floatAt,hud:()=>hud(),showTab,renderWarm,renderEx});\n\1'),
]
TY = {"choice", "input", "number", "chips", "match", "order", "errors"}
bad = []
def zap(a, e, w):
    """запитання після помилки має пасувати до кожної можливої неправильної відповіді"""
    t, n = e.get("type"), None
    if isinstance(a, list):
        n = {"choice": lambda: len(e["o"]), "chips": lambda: len(e["cats"]), "match": lambda: len(e["pairs"])}.get(t, lambda: -1)()
        if len(a) != n or any(not x for j, x in enumerate(a) if not (t == "choice" and j == e["a"])):
            bad.append(f"{w}: запитань {len(a)}, а відповідей {n}, або є порожні")
    elif isinstance(a, dict):
        if "r" in a and (t != "chips" or len(a["r"]) != len(e["rows"]) or not all(a["r"])) or "over" in a and t != "errors" or "re" in a and not a.get("d"):
            bad.append(f"{w}: запитання не для цього виду вправи")
    elif t in ("choice", "chips", "match", "errors"):
        bad.append(f"{w}: одне запитання на всі відповіді")
for i, d in D.items():
    p = R / "a" / i / "index.html"
    s = o = p.read_text(encoding="utf-8")
    E = json.loads(__import__("subprocess").run(["node", "-e", "const s=require('fs').readFileSync(process.argv[1],'utf8'),i=s.search(/^window\\.L\\s*=/m);const window={};eval(s.slice(i,s.indexOf('</script>',i)).replace(/^window\\.L\\s*=/,'var L=window.L='));const c=x=>x.map(e=>({type:e.type,o:e.o,a:e.a,cats:e.cats,rows:e.rows,pairs:e.pairs,q:e.q}));console.log(JSON.stringify([c(window.L.warm),c(window.L.ex)]))", str(p)], capture_output=True, text=True, check=True).stdout)
    if len(E[0]) != len(d["w"]) or len(E[1]) != len(d["x"]):
        bad.append(f'{d["kod"]}: вправ у даних {len(d["w"])}+{len(d["x"])}, на сторінці {len(E[0])}+{len(E[1])}')
    for j, (e, x) in enumerate([*zip(E[0], d["w"]), *zip(E[1], d["x"])]):
        zap(x.get("ask"), e, f'{d["kod"]}: {"розминка" if j < len(E[0]) else "вправа"} {j % len(E[0]) + 1 if j < len(E[0]) else j - len(E[0]) + 1}')
    for n, x in enumerate(d["x"]):
        q = x.get("n") or {}
        if not all(x.get(k) for k in ("ask", "hint", "why")) or not all(q.get(k) for k in ("q", "hint", "why")) or q.get("type") not in TY:
            bad.append(f'{d["kod"]}: вправа {n + 1} без запитання, підказки, пояснення чи нового завдання')
        if q.get("type") == "choice":
            L = [len(t) for t in q["o"]]
            if L[q["a"]] == max(L) and max(L) > 1.35 * sorted(L)[-2]:
                bad.append(f'{d["kod"]}: вправа {n + 1}, у новому завданні правильна відповідь найдовша')
    s = OLD.sub("", s)
    m = re.search(r"^window\.L\s*=", s, re.M)
    k = s.index("</script>", m.start()) + 9
    z = re.compile(r'<script id="ihZm">.*?</script>', re.S).match(s, k)
    k = z.end() if z else k
    js = json.dumps({"w": d["w"], "x": d["x"]}, ensure_ascii=False, separators=(",", ":")).replace("<", "\\u003c")
    s = s[:k] + f'<script id="ihPid">window.L.pid={js}</script><script src="/site/rezhym.js"></script><script src="/site/otsinka.js"></script>' + s[k:]
    for a, b in ENG:
        s = re.sub(a, b, s) if "OTS&&OTS.init" not in b or "OTS.init(" not in s else s
    for t in ("OTS.task(", "OTS.grade(", "OTS.res(", "OTS.init("):
        if s.count(t) != 1:
            bad.append(f'{d["kod"]}: у рушії {t} трапляється {s.count(t)} разів')
    if s != o:
        p.write_text(s, encoding="utf-8")
f = R / "site/rezhym.js"
t = f.read_text(encoding="utf-8")
u = re.sub(r"/\*L\*/.*?/\*/L\*/", "/*L*/" + ",".join(f'"{i}"' for i in D) + "/*/L*/", t)
if u != t:
    f.write_text(u, encoding="utf-8")
print(f"pidkazky_apply: уроків із поясненнями після помилки {len(D)}")
if bad:
    print("\n".join(bad)); sys.exit(1)
