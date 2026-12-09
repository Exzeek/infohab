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
print('islands-plus:', n)
