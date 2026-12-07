# Сторінки проєктів розділів з tools/data/new_projects.py (шаблон — p8-4.html; дані кодуються base64).
import json, re, base64, importlib.util
R = '/home/claude/infohab/'; D = R + 'a/F8CqbBk7kxnBzTjFpTHVuV/'
sp = importlib.util.spec_from_file_location('m', R + 'tools/data/new_projects.py'); m = importlib.util.module_from_spec(sp); sp.loader.exec_module(m)
tpl = open(D + 'p8-4.html', encoding='utf-8').read()
for it in m.P:
    P = it['P']; b = base64.b64encode(json.dumps(P, ensure_ascii=False).encode()).decode()
    t = re.sub(r'atob\("[^"]+"\)', f'atob("{b}")', tpl, count=1)
    t = re.sub(r'<title>[^<]*</title>', f"<title>{P['title']} — {P['grade']} клас</title>", t)
    open(D + it['file'], 'w', encoding='utf-8').write(t); print('✓', it['file'], len(P['steps']), 'етапів')
