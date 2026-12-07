# Збирає сторінки уроків з даних tools/data/new_lessons/*.py (список L з {"aid", "L"}):
# бере опубліковану сторінку того ж рушія як шаблон і замінює блок window.L і <title>.
# Перевіряє правило «правильна відповідь не найдовша» і базову цілісність даних.
# Запуск: python3 tools/build_new_lessons.py  (потім bash tools/rebuild.sh)
import json, os, re, glob, importlib.util, sys
R = '/home/claude/infohab/'
TPL = {7: 'a/5FiJgwSpTNN1AKMvJx42eD/index.html', 8: 'a/2LWmpGo3y6N1VgbrVAeQVL/index.html', 10: 'a/TcTRFXP1USSgpohbgAYooi/index.html'}
warn = []

def longest(opts, a, where):
    lens = [len(re.sub(r'<[^>]+>', '', str(o))) for o in opts]
    if lens[a] == max(lens) and lens.count(max(lens)) == 1 and max(lens) - sorted(lens)[-2] > 2:
        warn.append(f'{where}: правильна відповідь найдовша → «{opts[a]}»')

def check(L, tag):
    for i, e in enumerate(L['warm'] + L['ex']):
        for vv in [e] + [dict(e, **v) for v in e.get('v', [])[1:]]:
            if vv['type'] == 'choice': longest(vv['o'], vv['a'], f'{tag} вправа {i}')
    for j, s in enumerate(L['mission']['stages']):
        for c in s.get('cases', []): longest(c['o'], c['a'], f'{tag} етап {j+1}')
        for f in s.get('fields', []): longest(f['opts'], f['a'], f'{tag} етап {j+1} «{f["label"]}»')
    assert len(L['ex']) == 10 and len(L['warm']) == 3 and len(L['cards']) >= 12, tag

def build(item):
    L = item['L']; tag = f"{L['grade']} кл Р{L['section']} Т{L['topic']}"
    check(L, tag)
    t = open(R + TPL[L['grade']], encoding='utf-8').read()
    i = t.find('window.L=') + 9; j = t.find('</script>', i)
    t = t[:i] + json.dumps(L, ensure_ascii=False) + ';\n' + t[j:]
    cls = '10–11 клас' if L['grade'] == 10 else f"{L['grade']} клас"
    t = re.sub(r'<title>[^<]*</title>', f"<title>{L['title']} — інформатика {cls}</title>", t)
    t = re.sub(r'(<link rel="canonical" href="https://urokinfo\.com\.ua/a/)[A-Za-z0-9]+/', r'\g<1>' + item['aid'] + '/', t)
    os.makedirs(R + f"a/{item['aid']}", exist_ok=True)
    open(R + f"a/{item['aid']}/index.html", 'w', encoding='utf-8').write(t)
    return tag

for f in sorted(glob.glob(R + 'tools/data/new_lessons/*.py')):
    spec = importlib.util.spec_from_file_location('m', f); m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m)
    for it in m.L: print('✓', build(it), it['aid'])
for w in warn: print('W', w)
sys.exit(1 if warn and '--strict' in sys.argv else 0)
