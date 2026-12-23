#!/usr/bin/env python3
"""Дані островів 2–4 класу для site/ostrovy.js: розділи, теми, значки, скільки зупинок і код кожного уроку.
Бере їх з карт року (a/…/index.html) і site/codes.json, пише між /*DANI*/ і /*END*/. Ідемпотентно."""
import json, os, re, subprocess
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
M = {2: "N8nWk6s9qJxtMWec8NqHsV", 3: "Uwp87XtSAtqkAf14gCRYmR", 4: "6Y1an4szqVVtwZXv39sRtr"}
codes = {}
for c, u in json.load(open(f"{R}/site/codes.json", encoding="utf8")).items():
    codes.setdefault(u, c)
out = {}
for k, d in M.items():
    s = open(f"{R}/a/{d}/index.html", encoding="utf8").read()
    a = re.search(r"const A=(\[.*?\n\]);", s, re.S).group(1)
    st = re.search(r"const STAGES=(\{.*?\});", s).group(1)
    A, S = json.loads(subprocess.run(["node", "-e", f"console.log(JSON.stringify([{a},{st}]))"], capture_output=True, text=True, check=True).stdout)
    n = sum(len(x["t"]) for x in A)
    out[k] = {"u": f"/a/{d}/", "s": [[re.sub(r"^Крило «(.*)»$", r"\1", x["n"]), x["e"], x["t"], x["i"]] for x in A],
              "st": [S[str(i)] for i in range(1, n + 1)], "c": [codes[f"/a/{d}/t{i:02d}.html"] for i in range(1, n + 1)]}
f = f"{R}/site/ostrovy.js"
js = open(f, encoding="utf8").read()
new = re.sub(r"/\*DANI\*/.*?/\*END\*/", lambda m: "/*DANI*/" + json.dumps(out, ensure_ascii=False, separators=(",", ":")) + "/*END*/", js, count=1, flags=re.S)
if new != js:
    open(f, "w", encoding="utf8").write(new)
print("ostrovy.js: островів", sum(len(x["c"]) for x in out.values()))
