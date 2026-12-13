#!/usr/bin/env python3
"""Фінальна чистка SEO для сторінок із sitemap: title ≤ 65 (зрізати хвіст «| …»/«— …»),
description ≤ 160 (обрізати по слову) і без дублів (SEO-аудит 13.12.2026: назва сторінки на початок опису)."""
import re, html, os
ROOT = '/home/claude/infohab'; B = 'https://urokinfo.com.ua'
os.chdir(ROOT)
U = re.findall(r'<loc>([^<]+)</loc>', open('sitemap.xml', encoding='utf-8').read())
def cut(s, n):
    return s if len(s) <= n else s[:n - 1].rsplit(' ', 1)[0].rstrip(',;:—–-') + '…'
LIM = 65
def short_title(t):
    for sep in [' | ', ' — ', ': ']:
        while len(t) > LIM and sep in t:
            c = t.rsplit(sep, 1)[0]
            if len(c) < 30: break  # не зрізати до голої назви: краще обрізати хвіст по слову
            t = c
    return cut(t, LIM)
nt = nd = 0
for u in U:
    p = u[len(B):]
    f = (p.lstrip('/') + 'index.html') if p.endswith('/') else p.lstrip('/')
    if not os.path.exists(f): continue
    s = open(f, encoding='utf-8').read(); o = s
    m = re.search(r'<title>([^<]*)</title>', s)
    if m:
        t = html.unescape(m.group(1))
        if len(t) > LIM:
            n = short_title(t); s = s.replace(m.group(0), f'<title>{html.escape(n, quote=False)}</title>', 1); nt += 1
    for pat in [r'(<meta name="description" content=")([^"]*)(")', r'(<meta property="og:description" content=")([^"]*)(")']:
        m = re.search(pat, s)
        if m:
            d = html.unescape(m.group(2))
            if len(d) > 160:
                s = s.replace(m.group(0), m.group(1) + html.escape(cut(d, 160), quote=True) + m.group(3), 1); nd += 1
    if s != o: open(f, 'w', encoding='utf-8').write(s)
print('seo_fix: titles', nt, 'descriptions', nd)

# дублі опису: назва сторінки (до « — ») на початок, щоб кожен опис був унікальним
import collections
info = {}
for u in U:
    p = u[len(B):]
    f = (p.lstrip('/') + 'index.html') if p.endswith('/') else p.lstrip('/')
    if not os.path.exists(f): continue
    s = open(f, encoding='utf-8').read()
    m = re.search(r'<meta name="description" content="([^"]*)"', s); t = re.search(r'<title>([^<]*)</title>', s)
    if m and t: info[f] = (html.unescape(m.group(1)), html.unescape(t.group(1)))
grp = collections.defaultdict(list)
for f, (d, t) in info.items(): grp[d].append(f)
nu = 0
for d, fs in grp.items():
    if len(fs) < 2: continue
    for f in fs:
        name = info[f][1].split(' — ')[0].split(' | ')[0].strip()
        if not name or d.startswith(name): continue
        nd = cut(f'{name}. {d}', 158)
        s = open(f, encoding='utf-8').read()
        for pat in [r'(<meta name="description" content=")([^"]*)(")', r'(<meta property="og:description" content=")([^"]*)(")']:
            s = re.sub(pat, lambda mm: mm.group(1) + html.escape(nd, quote=True) + mm.group(3), s, count=1)
        open(f, 'w', encoding='utf-8').write(s); nu += 1
print('seo_fix: унікальні описи', nu)
