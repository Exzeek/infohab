#!/usr/bin/env python3
"""Підключає site/islands-plus.js (старт кліком, міні-бос, значки) до карт року 2–4 кл і всіх їхніх сторінок tNN. Ідемпотентно."""
import glob
TAG = '<script src="/site/islands-plus.js" defer></script>'
n = 0
for aid in ['N8nWk6s9qJxtMWec8NqHsV', 'Uwp87XtSAtqkAf14gCRYmR', '6Y1an4szqVVtwZXv39sRtr']:
    for f in sorted(glob.glob(f'/home/claude/infohab/a/{aid}/*.html')):
        s = open(f, encoding='utf-8').read()
        if TAG in s or '</body>' not in s:
            continue
        i = s.index('</body>')
        s = s[:i] + TAG + '\n' + s[i:]
        open(f, 'w', encoding='utf-8').write(s); n += 1
# практичні роботи розділів: після них частина трофея стає золотою (site/ostrovy.js, GOLD)
OST = '<script src="/site/ostrovy.js" defer></script>'
import re
for aid in re.findall(r'\{p:"p\d-\d"[^}]*?u:"/a/(\w+)/"', open('/home/claude/infohab/site/ostrovy.js', encoding='utf-8').read()):
    f = f'/home/claude/infohab/a/{aid}/index.html'
    s = open(f, encoding='utf-8').read()
    if OST not in s and '</body>' in s:
        i = s.index('</body>'); open(f, 'w', encoding='utf-8').write(s[:i] + OST + '\n' + s[i:]); n += 1
import subprocess
subprocess.run(['python3', '/home/claude/infohab/tools/ostrovy_dani.py'], check=True)
print('islands-plus:', n)
