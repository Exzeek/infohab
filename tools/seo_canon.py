#!/usr/bin/env python3
"""Останній крок rebuild.sh: canonical на саму сторінку + короткий опис для пошуку.

Навіщо: Search Console (3.12.2026) — «Копія без вибраної користувачем канонічної».
Без тегу canonical Google сам обирає головну копію серед адрес з параметрами
(…/t05.html?…, /kontrolna/?k=5&s=1 тощо) або склеює схожі екрани тем.
Що робить для кожної сторінки сайту без noindex:
  • немає <link rel="canonical"> — додає власну адресу (index.html → тека зі слешем, без ?параметрів);
  • немає <meta name="description"> — додає опис ≤160 символів (екрани тем tNN, ігри розділів sN-N,
    білети bN-N, проєкти pN-N — з назви сторінки й назви набору; інші — з назви).
Наявні теги не змінює → ідемпотентний."""
import html, os, re
ROOT = '/home/claude/infohab'; B = 'https://urokinfo.com.ua'
os.chdir(ROOT)
SKIP_DIRS = {'.git', 'tools', 'node_modules', 'site', 'media', '.github'}
E = lambda s: html.escape(s, quote=True)

def cut(s, n=160):
    s = re.sub(r'\s+', ' ', s).strip()
    return s if len(s) <= n else s[:n - 1].rsplit(' ', 1)[0].rstrip(',;:—–-·') + '…'

def title_of(s):
    m = re.search(r'<title>([^<]*)</title>', s)
    return html.unescape(m.group(1)).strip() if m else ''

_parent = {}
def parent_name(d):
    """Назва набору з index.html тієї ж теки a/<id>/ (без хвоста «— інформатика …»)."""
    if d not in _parent:
        p = os.path.join(d, 'index.html'); t = ''
        if os.path.exists(p):
            t = title_of(open(p, encoding='utf-8').read())
            t = re.split(r' — інформатика| \| ', t)[0]
            t = re.sub(r'^\d+(?:–\d+)? клас · ', '', t).strip()
        _parent[d] = t
    return _parent[d]

def describe(rel, t):
    d, fn = os.path.split(rel)
    par = parent_name(d) if rel.startswith('a/') else ''
    m = re.match(r't(\d+)\.html$', fn)
    if m:   # екран теми з карти року 2–4 класу: «4 клас · Т1 Якими бувають комп'ютери?»
        k = re.match(r'(\d+) клас', t); topic = re.sub(r'^\d+ клас · Т\d+\s*', '', t)
        return (f'Тема {int(m.group(1))} «{topic}» — інтерактивні завдання з інформатики'
                + (f' для {k.group(1)} класу' if k else '') + (f' у грі «{par}»' if par else '')
                + ': острови, картки й міні-ігри на урок і вдома.')
    m = re.match(r's(\d+)-(\d+)\.html$', fn)
    if m:   # «Ігри розділу: 5 клас · Вивчаємо основи»
        sec = t.split('·', 1)[-1].strip()
        return (f'Командні ігри на великий екран до розділу «{sec}», {m.group(1)} клас: '
                f'питання з інформатики, кілька форматів гри, таймер і рахунок команд.')
    m = re.match(r'b(\d+)-(\d+)\.html$', fn)
    if m:   # «Білети · 5 клас · Розділ 3. Створюємо документ»
        sec = re.sub(r'^Розділ \d+\.\s*', '', t.split('·')[-1].strip())
        return (f'Картки-білети з інформатики, {m.group(1)} клас, розділ {m.group(2)} «{sec}»: '
                f'завдання трьох рівнів на 12 балів, серії для паралельних класів, друк і відповіді.')
    m = re.match(r'p(\d+)-(\d+)\.html$', fn)
    if m:   # «Проєкт Р1: паспорт мого робочого місця»
        name = re.sub(r'^Проєкт Р\d+:\s*', '', t)
        return (f'Практичний проєкт до розділу {m.group(2)}, {m.group(1)} клас: «{name}». '
                f'Покрокове завдання з інформатики, результат учень надсилає вчителю.')
    return f'{t} — інформатика на urokinfo.com.ua' + (f', «{par}»' if par and par not in t else '') + '.'

def url_of(rel):
    if rel == 'index.html': return B + '/'
    if rel.endswith('/index.html'): return f'{B}/{rel[:-len("index.html")]}'
    return f'{B}/{rel}'

nc = nd = 0
for dp, dns, fns in os.walk('.'):
    dns[:] = [x for x in dns if not (dp == '.' and x in SKIP_DIRS)]
    for fn in fns:
        if not fn.endswith('.html'): continue
        rel = os.path.relpath(os.path.join(dp, fn), '.')
        s = open(rel, encoding='utf-8').read(); o = s
        head = s.split('</head>', 1)[0] if '</head>' in s else s[:20000]
        if re.search(r'<meta name="robots" content="[^"]*noindex', head): continue
        if re.search(r'http-equiv="refresh"', head, re.I): continue     # сторінки-редиректи кодів
        mt = re.search(r'<title>[^<]*</title>', head)
        if not mt: continue
        add = ''
        if 'rel="canonical"' not in head:
            add += f'<link rel="canonical" href="{url_of(rel)}">'; nc += 1
        if not re.search(r'<meta name="description"', head):
            t = title_of(head)
            if t:
                add += f'<meta name="description" content="{E(cut(describe(rel, t)))}">'; nd += 1
        if add:
            s = s.replace(mt.group(0), mt.group(0) + add, 1)
            open(rel, 'w', encoding='utf-8').write(s)
print('seo_canon: canonical', nc, 'description', nd)
