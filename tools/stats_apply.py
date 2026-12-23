#!/usr/bin/env python3
"""Лічильники з одного джерела: site/stats.json (його пише build_lib.js).

Вписує поточні цифри в статичний HTML головної, «Про проєкт», «Як користуватися»
й Конструктора — щоб без JS (і для Google) було те саме, що покаже скрипт.
Розмітка на сторінках:
  <span data-st="items">…</span>                        — число з stats.json
  <span data-pl="items" data-f="матеріал|матеріали|матеріалів">…</span> — слово у потрібній формі
  <p id="hstat"></p><p id="htot"></p> на головній — рядок лічильників (як у її скрипті).
Якщо на цих сторінках є число перед «матеріал/карт/код/урок/ігор/…», вписане руками
(не в data-st), збірка падає: правило з tools/README.md.
Ідемпотентний."""
import json, os, re, sys
os.chdir('/home/claude/infohab')
N = json.load(open('site/stats.json', encoding='utf-8'))
FILES = ['index.html', 'pro-proekt/index.html', 'yak-korystuvatysia/index.html', 'konstruktor/index.html']

def pl(n, forms):
    m, h = n % 10, n % 100
    return forms[0 if m == 1 and h != 11 else 1 if 2 <= m <= 4 and (h < 10 or h >= 20) else 2]

def num(k):
    if k not in N: sys.exit(f'stats_apply: у site/stats.json немає ключа «{k}»')
    return N[k]

# головна: той самий рядок, що малює її скрипт після fetch("/site/stats.json")
HL = [('📘', 'ex', 'уроків і вправ', 'vse/?t=ex'), ('🎮', 'game', 'ігор', 'vse/?t=game'),
      ('🧪', 'env', 'середовищ і наборів', 'vse/?t=env'), ('🛠️', 'proj', 'проєктів', 'vse/?t=proj'),
      ('🖥️', 'slides', 'презентацій', 'vse/?t=slides&amp;w=t')]
def hstat():
    return ''.join(f'<a href="{u}">{i} <b>{N[k]}</b>{pl(N[k], ["гра", "гри", "ігор"]) if k == "game" else t}</a>' for i, k, t, u in HL if N.get(k))
def htot():
    c, it, cd = num('cards'), num('items'), num('codes')
    return (f'Разом {c} {pl(c, ["картка", "картки", "карток"])} · {it} {pl(it, ["матеріал", "матеріали", "матеріалів"])} · '
            f'{cd} {pl(cd, ["код", "коди", "кодів"])}. В одній картці буває кілька матеріалів, наприклад урок і презентація.')

WORDS = r'(?:матеріал|карт(?:ок|ки|ка)|код(?:ів|и)?\b|коротк|урок|вправ|ігор|ігр|середовищ|проєкт|презентац)'
bad, changed = [], 0
for f in FILES:
    s = open(f, encoding='utf-8').read(); o = s
    s = re.sub(r'(<span data-st="(\w+)"[^>]*>)[^<]*(</span>)', lambda m: f'{m.group(1)}{num(m.group(2))}{m.group(3)}', s)
    s = re.sub(r'(<span data-pl="(\w+)" data-f="([^"]+)"[^>]*>)[^<]*(</span>)',
               lambda m: m.group(1) + pl(num(m.group(2)), m.group(3).split('|')) + m.group(4), s)
    if f == 'index.html':
        s = re.sub(r'(/\*gk\*/).*?(/\*gk\*/)', lambda m: m.group(1) + json.dumps(N.get('gk', {}), separators=(',', ':')) + m.group(2), s, count=1)
        s = re.sub(r'(<p class="hstat" id="hstat">).*?(</p>)', lambda m: m.group(1) + hstat() + m.group(2), s, count=1)
        s = re.sub(r'(<p class="htot" id="htot">).*?(</p>)', lambda m: m.group(1) + htot() + m.group(2), s, count=1)
    # перевірка: видимий текст без скриптів, стилів і вже підставлених лічильників
    v = re.sub(r'<(script|style)\b.*?</\1>', ' ', s, flags=re.S)
    v = re.sub(r'<span data-(?:st|pl)="\w+"[^>]*>[^<]*</span>', ' ', v)
    v = re.sub(r'<p class="(?:hstat|htot)" id="h(?:stat|tot)">.*?</p>', ' ', v)
    v = re.sub(r'<[^>]+>', ' ', v)
    for m in re.finditer(r'(?<![\d.,:–-])\b(\d{3,5})\+?(?:\s|&nbsp;)+' + WORDS, v):
        bad.append(f'{f}: «{v[max(0, m.start() - 30):m.end() + 10].strip()}»')
    if s != o:
        open(f, 'w', encoding='utf-8').write(s); changed += 1
if bad:
    print('❌ stats_apply: цифри, вписані руками (замініть на <span data-st="…">, див. tools/stats_apply.py):', *bad, sep='\n  ')
    sys.exit(1)
print('stats_apply: оновлено файлів', changed, '·', {k: N[k] for k in ('cards', 'items', 'codes')})
