#!/usr/bin/env python3
"""site/kody-nazvy.json — {код: ["Урок, 5 клас", "назва"]} для вікна «Я учень» на головній. Запускає rebuild.sh після build_lib.js і codes.py.
Окремий малий файл, щоб головна не вантажила весь каталог (290 КБ)."""
import html, json, pathlib, re
R = pathlib.Path(__file__).resolve().parent.parent / "site"
C = json.loads((R / "codes.json").read_text(encoding="utf-8")); K = json.loads((R / "catalog.json").read_text(encoding="utf-8"))
by, bu = {}, {}
for x in K:
    if x.get("c"): by.setdefault(str(x["c"]), x)
    bu.setdefault(x["u"], x)
WORD = {"ex": "Урок", "game": "Гра", "env": "Середовище", "proj": "Проєкт", "slides": "Презентація"}
out, no = {}, []
for c, u in C.items():
    x = by.get(c) or bu.get(u)
    if not x:   # сторінки, яких немає в каталозі: назва з самої сторінки
        f = R.parent / u.strip("/").split("#")[0] / "index.html"; m = re.search(r"<title>(.*?)( — | \| |</title>)", f.read_text(encoding="utf-8")) if f.exists() else None
        if m: out[c] = ["Матеріал", html.unescape(m.group(1))]
        else: no.append(c)
        continue
    k = {10: "10–11"}.get(x.get("k"), x.get("k")); w = x.get("n") or WORD.get(x.get("y"), "Матеріал")
    t = re.sub(r"^[^\w«]+", "", x["ti"]).strip()
    if len(c) == 4 and x.get("l") and len(x["l"]) <= 48 and x["l"] != x["ti"] and x.get("y") == "env" and re.sub(r"^[^\w«]+", "", x["l"]).lower() not in t.lower(): t += ". " + re.sub(r"^[^\w«]+", "", x["l"])
    if x["ti"].startswith("Наші середовища"): t = x.get("l") or t
    t = re.sub(r"\s*⭐+\s*", " ", t).strip()
    out[c] = [w + (f", {k} клас" if k else ""), t]
(R / "kody-nazvy.json").write_text(json.dumps(out, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
print(f"kody_nazvy: {len(out)} кодів, без назви {no}")
