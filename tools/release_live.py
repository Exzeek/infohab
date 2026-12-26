#!/usr/bin/env python3
"""Жива звірка цього викладання: переадресації /st, /st/, /pj/, назви сторінок вправ 2-4, пробних файлів немає."""
import re, sys, urllib.request, urllib.error
from playwright.sync_api import sync_playwright
B = sys.argv[1].rstrip('/'); bad = []
def code(u):
    try:
        with urllib.request.urlopen(urllib.request.Request(B + u, headers={'User-Agent': 'Mozilla/5.0'}), timeout=30) as r: return r.status, r.read().decode('utf-8', 'replace')
    except urllib.error.HTTPError as e: return e.code, ''
for k in '234':
    u = f'/{k}-klas/uroky/'; c, s = code(u); L = open(u[1:] + 'index.html', encoding='utf-8').read()
    t = lambda x: re.search(r'<title>([^<]*)', x)[1]; ok = c == 200 and t(s) == t(L)
    print(u, c, t(s) if s else ''); ok or bad.append(u)
for u in ('/pv.html', '/pv-sw.js'):
    c, _ = code(u); print(u, c); c == 404 or bad.append(u)
with sync_playwright() as p:
    b = p.chromium.launch()
    for u in ('/st', '/st/', '/pj', '/pj/'):
        q = b.new_page(); q.goto(B + u); q.wait_for_timeout(2500); print(u, '→', q.url, '|', q.title())
        '/skrynia/proekt/' in q.url or bad.append(u); q.close()
    b.close()
print('❌ ' + ', '.join(bad) if bad else '✅ Усе гаразд'); sys.exit(bool(bad))
