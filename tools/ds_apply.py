#!/usr/bin/env python3
"""Дизайн-система «Інфо-хаб» (DESIGN.md) на всіх сторінках — ідемпотентно, після збірки.

1. `--ok` у світлій темі: #2e7d32 / #2f9e44 / #2b8a3e → #276b2b (контраст 5,65:1 замість 3,4–4,45).
2. Текст кольором класу: `color:var(--c)` → `color:var(--c-text)`, де
   `--c-text` = color-mix(--c 72%, #000) у світлій темі і color-mix(--c 60%, #fff) у темній.
   Смуги, рамки й заливки лишаються на `--c`.
"""
import os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SKIP = {".git", "node_modules", "tools", "media", "vendor"}
OK_LIGHT = re.compile(r"--ok:\s*#(2e7d32|2f9e44|2b8a3e)\b", re.I)
CTEXT_USE = re.compile(r"(?<![-\w])color:var\(--c\)")
CTEXT_OLD = ('@media (prefers-color-scheme:dark){:root:not([data-theme="light"]) *{--c-text:var(--c)}}'
             ':root[data-theme="dark"] *{--c-text:var(--c)}')
# у темній темі колір класу світлішає (60% кольору + 40% білого), щоб текст мав контраст ≥4,5:1 на темному тлі
CTEXT_DARK = ('@media (prefers-color-scheme:dark){:root:not([data-theme="light"]) *{--c-text:color-mix(in srgb,var(--c) 60%,#fff)}}'
              ':root[data-theme="dark"] *{--c-text:color-mix(in srgb,var(--c) 60%,#fff)}')
CTEXT_CSS = ('<style id="ds-ctext">*{--c-btn:color-mix(in srgb,var(--c) 76%,#000)}@media (prefers-color-scheme:dark){:root:not([data-theme="light"]) *{--c-btn:var(--c);--c-on:#12141b}}:root[data-theme="dark"] *{--c-btn:var(--c);--c-on:#12141b}*{--c-text:color-mix(in srgb,var(--c) 72%,#000)}' + CTEXT_DARK + '</style>')


def in_dark(s, pos):
    """Чи стоїть позиція всередині темного блоку (media dark або [data-theme=dark])."""
    head = s[max(0, s.rfind("<style", 0, pos)):pos]
    last_dark = max(head.rfind("prefers-color-scheme:dark"), head.rfind("prefers-color-scheme: dark"),
                    head.rfind('data-theme="dark"'), head.rfind("data-theme=dark"))
    if last_dark < 0:
        return False
    # темний блок закрився, якщо після нього стоїть «}}» (media) або «}» без нового «{»
    tail = head[last_dark:]
    depth = 0
    for ch in tail:
        if ch == "{": depth += 1
        elif ch == "}": depth -= 1
    return depth > 0


def fix_ok(s):
    out, last = [], 0
    for m in OK_LIGHT.finditer(s):
        if in_dark(s, m.start()):
            continue
        out.append(s[last:m.start()]); out.append("--ok:#276b2b"); last = m.end()
    out.append(s[last:])
    return "".join(out)


def fix_ctext(s):
    if CTEXT_OLD in s:  # оновлення старого блоку (темна тема без підсвітлення)
        s = s.replace(CTEXT_OLD, CTEXT_DARK)
    if not CTEXT_USE.search(s) or not re.search(r"--bg:\s*#f", s):
        return s
    def sub_style(m):
        return CTEXT_USE.sub("color:var(--c-text)", m.group(0))
    s = re.sub(r"<style[\s\S]*?</style>", sub_style, s)
    # inline-рядки в JS-шаблонах головної (style="color:var(--c)")
    s = re.sub(r'style="([^"]*)"', lambda m: 'style="' + CTEXT_USE.sub("color:var(--c-text)", m.group(1)) + '"', s)
    if 'id="ds-ctext"' not in s and "--c-text" in s:
        s = s.replace("</head>", CTEXT_CSS + "</head>", 1)
    return s


SMALL = re.compile(r"(font:\s*(?:\d{3}\s+|italic\s+|normal\s+)*|font-size:\s*)(?:9|10|11|12)px")


def fix_small(s, rel):
    """DESIGN.md: мінімум 13px. Лише сторінки середовищ (у <style>)."""
    if not rel.startswith("seredovyshcha" + os.sep):
        return s
    return re.sub(r"<style[\s\S]*?</style>", lambda m: SMALL.sub(lambda k: k.group(1) + "13px", m.group(0)), s)


def main():
    changed = 0
    for dp, dns, fns in os.walk(ROOT):
        dns[:] = [d for d in dns if d not in SKIP]
        for fn in fns:
            if not fn.endswith(".html"):
                continue
            p = os.path.join(dp, fn)
            s = open(p, encoding="utf-8").read()
            n = fix_small(fix_ctext(fix_ok(s)), os.path.relpath(p, ROOT))
            if n != s:
                open(p, "w", encoding="utf-8").write(n); changed += 1
    print(f"ds_apply: змінено {changed} сторінок")


if __name__ == "__main__":
    main()
