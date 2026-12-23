#!/usr/bin/env python3
"""Місце під шапку, яку малює скрипт: щоб сторінка не «стрибала» вниз, коли шапка з'являється.
У <head> ставимо клас html.ub-w: прозора верхня рамка body рівно на висоту шапки; site/app.js (#uBar) і site/nav.js (header.un)
знімають клас у ту саму мить, коли ставлять шапку. Ідемпотентний; запускає rebuild.sh.
Які /a/-сторінки мають смужку, виміряно браузером (22.12.2026) і записано в data/bar_none.json (ті, де її немає)."""
import json, pathlib, re, subprocess
R = pathlib.Path("/home/claude/infohab")
NONE = set(json.loads((R / "tools/data/bar_none.json").read_text(encoding="utf-8")))
OLD = re.compile(r'<style id="ihSp">.*?</style><script id="ihSpJ">.*?</script>')
JS = '<script id="ihSpJ">if(self===top)document.documentElement.classList.add("ub-w")</script>'
APP = '<style id="ihSp">@media screen{html.ub-w body{border-top:45px solid transparent}}@media (max-width:560px){html.ub-w .tabs{flex-wrap:wrap;overflow-x:visible}html.ub-w .tabs>button{flex:1 1 auto;padding:8px 10px;font-size:14px}}</style>' + JS  # вкладки: ті самі правила, що в #ubCss (site/app.js)
NAV = '<style id="ihSp">@media screen{html.ub-w body{border-top:51px solid transparent}}@media screen and (max-width:560px){html.ub-w body{border-top:50px solid transparent}}</style>' + JS
# теки, які зараз ведуть інші чати (22.12.2026): не змінюємо, щоб гілки зливалися без конфліктів. Після спільного викладення прибрати
CHUZHI = ("skrynia/", "progres/", "galereia/", "barvynka/", "prostir-3d/", "rozmalovky/")
n = 0
for f in subprocess.run(["git", "ls-files", "*.html"], cwd=R, capture_output=True, text=True).stdout.split():
    p = R / f
    if f.startswith(("tools/",) + CHUZHI) or not p.is_file():
        continue
    t = p.read_text(encoding="utf-8")
    snip = ""
    if re.fullmatch(r"a/[^/]+/index\.html", f) and 'src="/site/app.js"' in t and f not in NONE:
        snip = APP
    elif '<script src="/site/nav.js" defer></script>' in t:
        snip = NAV
    new = OLD.sub("", t)
    if snip:
        m = re.search(r"<meta charset=[^>]*>", new, re.I) or re.search(r"<head[^>]*>", new, re.I)
        if m:
            new = new[:m.end()] + snip + new[m.end():]
    if new != t:
        p.write_text(new, encoding="utf-8")
        n += 1
print("bar_space: місце під шапку оновлено на сторінках:", n)
