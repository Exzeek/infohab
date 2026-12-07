#!/usr/bin/env python3
"""Фінальна чистка SEO для сторінок із sitemap: title ≤ 70 (зрізати хвіст «| …»/«— …»),
description ≤ 160 (обрізати по слову)."""
import re, html, os
ROOT = '/home/claude/infohab'; B = 'https://urokinfo.com.ua'
os.chdir(ROOT)
U = re.findall(r'<loc>([^<]+)</loc>', open('sitemap.xml', encoding='utf-8').read())
def cut(s, n):
    return s if len(s) <= n else s[:n - 1].rsplit(' ', 1)[0].rstrip(',;:—–-') + '…'
def short_title(t):
    for sep in [' | ', ' — ', ': ']:
        while len(t) > 70 and sep in t:
            t = t.rsplit(sep, 1)[0]
    return cut(t, 70)
nt = nd = 0
for u in U:
    p = u[len(B):]
    f = (p.lstrip('/') + 'index.html') if p.endswith('/') else p.lstrip('/')
    if not os.path.exists(f): continue
    s = open(f, encoding='utf-8').read(); o = s
    m = re.search(r'<title>([^<]*)</title>', s)
    if m:
        t = html.unescape(m.group(1))
        if len(t) > 70:
            n = short_title(t); s = s.replace(m.group(0), f'<title>{html.escape(n, quote=False)}</title>', 1); nt += 1
    for pat in [r'(<meta name="description" content=")([^"]*)(")', r'(<meta property="og:description" content=")([^"]*)(")']:
        m = re.search(pat, s)
        if m:
            d = html.unescape(m.group(2))
            if len(d) > 160:
                s = s.replace(m.group(0), m.group(1) + html.escape(cut(d, 160), quote=True) + m.group(3), 1); nd += 1
    if s != o: open(f, 'w', encoding='utf-8').write(s)
print('seo_fix: titles', nt, 'descriptions', nd)
