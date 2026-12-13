#!/usr/bin/env python3
"""Сигналізація поломок: крихітний «буфер помилок» на початку <head> кожної сторінки, що підключає спільні скрипти.
site/err.js вантажиться пізніше (через app.js / nav.js / kit.js / live.js / game_live.js), а помилки під час
завантаження сторінки (напр. «KIT is not defined», коли kit.js прийшов порожнім) стаються раніше. Буфер їх
запам'ятовує (до 20), а err.js потім обробляє. Ідемпотентний; запускає rebuild.sh."""
import pathlib, re, subprocess
R = pathlib.Path("/home/claude/infohab")
SNIP = '<script id="ihEq">window.__eq=[];addEventListener("error",function(e){__eq.length<20&&__eq.push(e)},true);addEventListener("unhandledrejection",function(e){__eq.length<20&&__eq.push(e)})</script>'
USES = re.compile(r'src="(/site/(app|nav|live|game_live)\.js|\.\./kit\.js)')
OLD = re.compile(r'<script id="ihEq">.*?</script>')
n = 0
for f in subprocess.run(["git", "ls-files", "*.html"], cwd=R, capture_output=True, text=True).stdout.split():
    p = R / f
    if f.startswith("tools/") or not p.is_file():
        continue
    t = p.read_text(encoding="utf-8")
    if not USES.search(t):
        continue
    if 'id="ihEq"' in t:
        new = OLD.sub(SNIP, t, count=1)
    else:
        m = re.search(r"<meta charset=[^>]*>", t, re.I) or re.search(r"<head[^>]*>", t, re.I)
        if not m:
            continue
        new = t[:m.end()] + SNIP + t[m.end():]
    if new != t:
        p.write_text(new, encoding="utf-8")
        n += 1
print("err_apply: буфер помилок оновлено на сторінках:", n)
