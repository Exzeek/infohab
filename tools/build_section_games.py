# Ігри розділу (Блок-бласт, Кібер-ранер, Лудо-гонка, Чорна діра) з питань уроків розділу.
# Банк питань будується автоматично з даних уроків (window.L): вправи, картки, етапи місій.
# Шаблон — a/PQn3pcmqXVtVegiS7e1DX6/s8-5.html; результат — a/PQn3pcmqXVtVegiS7e1DX6/s<клас>-<розділ>.html
import json, re, subprocess, random, sys
R = '/home/claude/infohab/'
GD = 'a/PQn3pcmqXVtVegiS7e1DX6/'
CAT = json.load(open(R + 'site/catalog.json', encoding='utf-8'))
clean = lambda s: re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', '', str(s))).strip()

def lessons(k, r):
    pre = f'Р{r}.'
    seen, out = set(), []
    for x in CAT:
        if x['k'] == k and x['s'].startswith(pre) and x['y'] == 'ex' and x['w'] == 's' and x['u'] not in seen:
            seen.add(x['u']); out.append(x)
    return out

def getL(u):
    return json.loads(subprocess.run(['node', R + 'tools/getL.js', R + u.strip('/') + '/index.html'], capture_output=True, text=True).stdout)

def qs_from(L, t):
    Q = []
    def add(q, o, l):
        o = [clean(x) for x in o if clean(x)]
        o = list(dict.fromkeys(o))
        if len(o) >= 2 and clean(q): Q.append({'t': t, 'l': l, 'q': clean(q), 'o': o[:4]})
    for e in L.get('warm', []) + L.get('ex', []):
        for v in [e] + [dict(e, **x) for x in (e.get('v') or [])[1:]]:
            lv = v.get('lv', 1)
            if v['type'] == 'choice':
                o = v['o'][:]; a = v.get('a', 0); add(v['q'], [o[a]] + [x for i, x in enumerate(o) if i != a], lv)
            elif v['type'] == 'match':
                P = v['pairs']
                for i, (a, b) in enumerate(P):
                    add(f'З\'єднай.\n«{a}» —', [b] + [p[1] for j, p in enumerate(P) if j != i][:3], lv)
            elif v['type'] == 'chips':
                for row in v['rows']:
                    c = v['cats']; add(f'{clean(v["q"])}\n«{row[0]}»', [c[row[1]]] + [x for i, x in enumerate(c) if i != row[1]], lv)
    cards = L.get('cards', [])
    for i, (term, d) in enumerate(cards):
        others = [c[1] for j, c in enumerate(cards) if j != i]
        random.Random(i + t * 31).shuffle(others)
        add(f'Що таке «{term}»?', [d] + others[:3], 2)
    for s in (L.get('mission') or {}).get('stages', []):
        if s.get('type') == 'choose':
            for c in s.get('cases', []): add(c['q'], [c['o'][c['a']]] + [x for i, x in enumerate(c['o']) if i != c['a']], 2)
        elif s.get('type') == 'config':
            for f in s.get('fields', []): add(f'{clean(s.get("how") or s.get("title"))}\n«{f["label"]}»', [f['opts'][f['a']]] + [x for i, x in enumerate(f['opts']) if i != f['a']], 3)
        elif s.get('type') == 'sort':
            b = s['bins']
            for it in s['items']:
                if len(b) >= 2: add(f'{clean(s.get("title"))}: куди віднести?\n«{it[0]}»', [b[it[1]]] + [x for i, x in enumerate(b) if i != it[1]][:3], 2)
    return Q

def build(k, r, sec_title):
    tpl = open(R + GD + 's8-5.html', encoding='utf-8').read()
    ls = lessons(k, r)
    if not ls: sys.exit(f'немає уроків {k}-{r}')
    BANK, topics = [], []
    for t, x in enumerate(ls, 1):
        topics.append(x['ti']); BANK += qs_from(getL(x['u']), t)
    G = {"id": f"arc-{k}-{r}", "grade": k, "section": r, "title": f"Ігри розділу: {k} клас · {sec_title}", "topics": topics, "matchUrl": "../QdD6scNmErgV7HjxSz7VCY/"}
    i = tpl.index('const G='); j = tpl.index('\n', tpl.index('const BANK='))
    out = tpl[:i] + 'const G=' + json.dumps(G, ensure_ascii=False) + ';\nconst BANK=' + json.dumps(BANK, ensure_ascii=False).replace('<', '\\u003c') + ';' + tpl[j:]
    out = re.sub(r'<title>[^<]*</title>', f'<title>{G["title"]}</title>', out)
    CL = {6: ('#2f9e4f', '#51cf66'), 7: ('#364fc7', '#748ffc'), 8: ('#e0661b', '#f59152'), 9: ('#0f8a8a', '#3bc9db')}[k]
    out = re.sub(r'--cl:#[0-9a-f]{6};--cd:#[0-9a-f]{6}', f'--cl:{CL[0]};--cd:{CL[1]}', out, count=1)
    open(R + GD + f's{k}-{r}.html', 'w', encoding='utf-8').write(out)
    return len(BANK), topics

if __name__ == '__main__':
    for k, r, name in [(6, 1, 'Створюємо презентацію'), (8, 1, 'Основи інформатики'), (9, 3, 'Упорядкування даних'), (7, 5, 'Медіадизайн'), (8, 6, 'Дизайн-мислення')]:
        n, tp = build(k, r, name); print(f's{k}-{r}.html', n, 'питань,', len(tp), 'тем')
