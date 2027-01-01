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
for i, d in D.items():
    p = R / "a" / i / "index.html"
    s = o = p.read_text(encoding="utf-8")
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
