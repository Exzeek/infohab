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
# карти року: панель «Про цей матеріал» лежить під картою з першої миті, до неї можна прокрутити.
# Раніше її з-під островів прибирав лише site/app.js через 0,6 с після повного завантаження: на повільному інтернеті
# й після зміни розміру вікна вона лежала під островами, а потім опинялась за екраном, куди не прокрутиш.
MAPCSS = ('<style id="mapInfo">@media (min-width:901px) and (min-height:601px){html{overflow-y:auto;background:%s}body{overflow:visible}'
          '#bot{position:absolute}section.uis{position:absolute;left:0;right:0;top:calc(100vh + 16px);margin-top:0;margin-bottom:24px}}@media (max-width:900px),(max-height:600px){section.uis{margin-bottom:76px!important}}</style>')
for aid, col in (('N8nWk6s9qJxtMWec8NqHsV', '#4dabf7'), ('Uwp87XtSAtqkAf14gCRYmR', '#74c0fc'), ('6Y1an4szqVVtwZXv39sRtr', '#845ef7')):
    f = f'/home/claude/infohab/a/{aid}/index.html'
    s = o = open(f, encoding='utf-8').read()
    if 'id="mapInfo"' not in s:
        i = s.index('</style>', s.index('/* phone: scrolling')) + 8
        s = s[:i] + '\n' + MAPCSS % col + s[i:]
    s = s.replace("bot.style.top=(r.top+r.height/2)+'px'", "bot.style.top=(r.top+r.height/2+(getComputedStyle(bot).position==='absolute'?scrollY:0))+'px'")
    if s != o: open(f, 'w', encoding='utf-8').write(s); n += 1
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
