#!/usr/bin/env python3
"""Жива звірка сторінок для Google: карта сайту, назви після відкриття, текст і посилання. google_live.py https://urokinfo.com.ua"""
import html, re, sys, urllib.request, concurrent.futures as cf
from playwright.sync_api import sync_playwright
B = sys.argv[1].rstrip('/'); bad = []
def get(u):
    for _ in range(3):
        try:
            with urllib.request.urlopen(urllib.request.Request(B + u, headers={'User-Agent': 'Mozilla/5.0'}), timeout=30) as r: return r.status, r.read().decode('utf-8', 'replace')
        except Exception as e: err = e
    return 0, str(err)
loc = lambda u: 'https://urokinfo.com.ua' + u
sm = get('/sitemap.xml')[1]; mine = open('sitemap.xml', encoding='utf-8').read()
U = re.findall(r'<loc>https://urokinfo\.com\.ua(/[^<]*)</loc>', sm); print('карта:', len(U), 'адрес; збігається з гілкою:', sm == mine)
if sm != mine: bad.append('карта сайту інша')
T = {}
def one(u):
    c, s = get(u); m = re.search(r'<title>([^<]*)</title>', s); T[u] = html.unescape(m[1]).strip() if m else ''
    if c != 200 or not m or len(s) < 500: return f'{u}: {c}, {len(s)} знаків'
    if f'<link rel="canonical" href="{loc(u)}"' not in s: return f'{u}: чужа canonical'
with cf.ThreadPoolExecutor(12) as ex: bad += [x for x in ex.map(one, U) if x]
d = [t for t in T.values() if list(T.values()).count(t) > 1]
if d: bad.append(f'однакові назви: {set(d)}')
print('сторінок прочитано:', len(T))
E_ = re.compile(r'/[tspb]\d[\d-]*\.html$'); ekr = [u for u in U if E_.search(u)]; les = [u for u in U if re.fullmatch(r'/a/\w+/', u)]
pick = ekr[::4] + les[::4]
with sync_playwright() as p:
    b = p.chromium.launch(args=['--use-gl=swiftshader']); c = b.new_context(viewport=dict(width=360, height=654), has_touch=True, is_mobile=True)
    for u in pick:
        q = c.new_page(); er = []; q.on('pageerror', lambda e: er.append(str(e)[:90]))
        try:
            q.goto(B + u, wait_until='domcontentloaded', timeout=45000); q.wait_for_timeout(800)
            r = q.evaluate("()=>({t:document.title,h:document.querySelectorAll('h1').length,ox:document.documentElement.scrollWidth-innerWidth,o:!!document.querySelector('#ostA,.uis')})")
            if T[u].split(' — ')[0][:20] not in r['t'] or r['ox'] > 0 or not r['o'] or er or (E_.search(u) and r['h'] != 1): bad.append(f'{u}: {r} {er} {T[u]}')
        except Exception as e: bad.append(f'{u}: {str(e)[:100]}')
        q.close()
    q = c.new_page(); q.goto(B + '/12/'); q.wait_for_timeout(1500); print('/12/ веде на', q.url)
    if '/a/' not in q.url: bad.append('/12/ не переводить')
    b.close()
print('відкрито в браузері:', len(pick)); [print('❌', x) for x in bad[:40]]; print('✅ Усе гаразд' if not bad else f'❌ зауважень {len(bad)}'); sys.exit(bool(bad))
