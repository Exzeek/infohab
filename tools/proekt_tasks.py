#!/usr/bin/env python3
"""Тексти завдань підсумкових проєктів для «Розібрати на екрані» в Пульті: kontrolna/proekt/tasks.json (коди П1.1…)."""
import json, re, subprocess
R = '/home/claude/infohab/'
h = open(R + 'kontrolna/proekt/index.html', encoding='utf-8').read()
src = h[h.index('const PROJ='):h.index('const PR=PROJ[K]')]
PROJ = json.loads(subprocess.check_output(['node', '-e', src.replace('const PROJ=', 'var PROJ=') + ';process.stdout.write(JSON.stringify(PROJ))']))
blocks = open(R + 'tools/sem_sets.py', encoding='utf-8').read()
strip = lambda s: re.sub(r'<[^>]+>', '', s).replace('\\"', '"').strip()
FISH = ["💬 Директ", "🗳 Голосування", "🔔 Сповіщення", "📱 SMS", "✉️ Бібліотека", "🎮 Robux"]


def env_tasks(env, key):
    if key == 'fish6s':
        return [t + ': знайди 🚩 і дай вердикт' for t in FISH] + ['Підсумок: відповідь Біту']
    i = blocks.index('SETS.%s=' % key, blocks.index("BLOCKS['%s']" % env))
    j = blocks.find('SETS.', i + 5)
    seg = blocks[i:j if j > 0 else None]
    return [strip(m) for m in re.findall(r'(?<![\w.])t:(?:LV?\[\d\]\+)?"((?:[^"\\]|\\.)*)"', seg)]


out = {}
for k, P in PROJ.items():
    M = out[k] = {}
    for si, st in enumerate(P['st'], 1):
        if st.get('lab'):
            for ti, t in enumerate(st['tasks'], 1):
                a = ''
                if t['k'] == 'sort':
                    a = '; '.join(x[0] + ' → ' + t['cats'][x[1]] for x in t['items'])
                elif t['k'] == 'bits':
                    a = '%d = %s' % (t['n'], format(t['n'], '08b'))
                elif t['k'] == 'num':
                    a = str(t['a']).replace('.', ',')
                elif t['k'] == 'multi':
                    a = '; '.join(t['o'][q] for q in t['a'])
                elif t['k'] == 'rgb':
                    a = 'R %d–%d, G %d–%d, B %d–%d' % tuple(v for c in t['chk'] for v in c)
                M['П%d.%d' % (si, ti)] = {'n': 'Етап %d · %s — завдання %d' % (si, st['t'], ti), 'q': strip(t['q']), 'a': a}
        else:
            ts = env_tasks(st['env'], st['set'])
            assert len(ts) == st['n'], (k, st['set'], len(ts), st['n'])
            for ti, t in enumerate(ts, 1):
                M['П%d.%d' % (si, ti)] = {'n': 'Етап %d · %s — завдання %d' % (si, st['t'], ti), 'q': re.sub(r'^[🟢🟡🔴]\s*', '', t), 'a': ''}
json.dump(out, open(R + 'kontrolna/proekt/tasks.json', 'w'), ensure_ascii=False, separators=(',', ':'))
print('proekt tasks:', {k: len(v) for k, v in out.items()})
