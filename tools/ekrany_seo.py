#!/usr/bin/env python3
"""Текст, назви й посилання для сторінок, де все малює програма (пункт «Google» спільного плану, 26.12.2026).

Екрани тем 2–4 класу (a/<мапа>/tNN.html), проєкти розділів (pK-R), командні ігри (sK-R) і картки-білети (bK-R)
були для пошуку майже порожні: у файлі лише кнопки, а завдання лежать у даних. Тут із тих самих даних складаємо:
  • назву й опис для пошуку (своя тема, клас, що робить учень);
  • початковий вміст, який програма замінює, щойно завантажиться (заголовок h1 і вступ);
  • блок «Про цю тему»: чого вчаться, які завдання, посилання на сусідні теми, уроки й добірки.
    На екранах тем це кнопка на стартовому екрані (під час гри її немає), на решті сторінок — картка внизу.
Відповідей до завдань у тексті немає. Уроки й практичні більше не міняють назву теми на назву історії. Адреси дописуються в sitemap.xml.
Ідемпотентний: усе між <!--ekr--> і <!--/ekr--> перезаписується."""
import base64, glob, html, json, os, re, sys, datetime
ROOT = '/home/claude/infohab'; B = 'https://urokinfo.com.ua'
os.chdir(ROOT); sys.path.insert(0, ROOT + '/tools')
from ih_style import KC
from temy import temy_for

E = lambda s: html.escape(str(s), quote=True).replace('&#x27;', "'")
D = json.load(open('/tmp/topics.json')); T, S = D['T'], D['S']
MAPS = {2: ('N8nWk6s9qJxtMWec8NqHsV', 'Острів', 'Карта року з Піксиком'),
        3: ('Uwp87XtSAtqkAf14gCRYmR', 'Сторінка', 'Щоденник відкриттів Тимка'),
        4: ('6Y1an4szqVVtwZXv39sRtr', 'Зала', 'Цифровий музей Сортика')}
PRJ, GAM, TIC = 'F8CqbBk7kxnBzTjFpTHVuV', 'PQn3pcmqXVtVegiS7e1DX6', '9E6wKUD62cptUZMezVYLLH'
EMO = re.compile(r'[\U0001F000-\U0001FAFF\u2190-\u2BFF\uFE0F\u200D\u20E3]+')

def txt(s):
    return re.sub(r'\s+', ' ', EMO.sub('', html.unescape(re.sub(r'<[^>]+>', '', str(s or ''))))).strip()

def cut(s, n):
    return s if len(s) <= n else s[:n - 1].rsplit(' ', 1)[0].rstrip(' ,;:—–-·«') + '…'

def krap(s):
    s = txt(s); return s if not s or s[-1] in '.!?…' else s + '.'

def zavd(x):
    """Що просить зробити завдання (без відповіді): текст, який чує клас, інакше — чого навчаються."""
    for d in [x] + [v for q in ('vars', 'levels', 'rounds', 'items') for v in (x.get(q) or [])[:1] if isinstance(v, dict)]:
        t = txt(d.get('say'))
        if 25 < len(t) <= 260: return t
    return txt((x.get('sticker') or {}).get('t'))

def nazva(*v):
    """Перша назва, що вміщається у 65 знаків."""
    return next((x for x in v if len(x) <= 65), cut(v[-1], 65))

def low(s):
    """З малої букви, якщо це звичайне слово, а не назва чи скорочення («ШІ», «Python»)."""
    w = s.split(' ')[0]
    return s if len(w) > 1 and (w[1:] != w[1:].lower() or re.match(r'[A-Za-z]', w)) else s[:1].lower() + s[1:]

def plural(n, a, b, c):
    return a if n % 10 == 1 and n % 100 != 11 else b if 2 <= n % 10 <= 4 and not 12 <= n % 100 <= 14 else c

def sec(k, r):
    return next((x[1] for x in S.get(str(k), []) if str(x[0]) == str(r)), '')

def lesson(t):
    """Адреса уроку теми (матеріал для учня на нашому сайті)."""
    for r in t.get('res', []):
        m = re.match(r'a/([A-Za-z0-9]{10,})/$', r.get('url', ''))
        if m and r.get('who') != 't' and r.get('kind') != 'Архів' and os.path.exists(f'a/{m[1]}/index.html'): return f'/a/{m[1]}/'

def topics(k, r):
    """Теми розділу за порядком: [(Т1, назва, адреса уроку)]."""
    out = {}
    for t in T:
        if t['k'] == k and str(t['r']) == str(r) and re.match(r'Т\d+$', str(t.get('t'))):
            u = lesson(t)
            if u: out.setdefault(int(t['t'][1:]), (txt(t['title']), u))
    return [(n,) + out[n] for n in sorted(out)]

UIS = re.search(r'<!--seobody--><style>(.*?)</style>', open(f'a/{MAPS[2][0]}/index.html', encoding='utf-8').read(), re.S)[1]

def put(f, title, desc, block, intro=None):
    s = o = open(f, encoding='utf-8').read()
    s = re.sub(r'<!--ekr-->.*?<!--/ekr-->', '', s, flags=re.S)
    s = re.sub(r'<title>[^<]*</title>', lambda m: f'<title>{html.escape(title, quote=False)}</title>', s, count=1)
    d = f'<meta name="description" content="{E(desc)}">'
    s = re.sub(r'<meta name="description" content="[^"]*">', lambda m: d, s, count=1) if '<meta name="description"' in s else s.replace('</title>', '</title>' + d, 1)
    for p, v in (('title', title), ('description', desc)):
        s = re.sub(rf'(<meta property="og:{p}" content=")[^"]*(")', lambda m: m[1] + E(v) + m[2], s, count=1)
    if intro:
        a, i = intro; assert s.count(a) == 1, (f, a)
        s = s.replace(a, a + '<!--ekr-->' + i + '<!--/ekr-->', 1)
    s = re.sub(r'document\.title *=[^;]*;', '', s)   # назва вже в <title>; інакше програма замінює її, і Google бачить стару
    a, b = block
    if a == '</body>':
        j = s.rfind(a); s = s[:j] + '<!--ekr-->' + b + '<!--/ekr-->' + s[j:]
    else:
        assert s.count(a) == 1, (f, a); s = s.replace(a, '<!--ekr-->' + b + '<!--/ekr-->' + a, 1)
    if s != o: open(f, 'w', encoding='utf-8').write(s); return 1
    return 0

links = lambda L: ''.join(f'<li><a href="{u}">{E(n)}</a></li>' for n, u in L)

# ---------------------------------------------------------------- екрани тем 2–4 класу
OST_CSS = ('<style>#ostA{display:none;position:absolute;right:.7rem;bottom:.7rem;z-index:6;max-width:min(94%,34rem);font:16px/1.5 Nunito,"Segoe UI",system-ui,sans-serif;color:#18202f;text-align:left}'
  '#intro.on~#ostA{display:block}#ostA summary{list-style:none;cursor:pointer;margin-left:auto;width:max-content;max-width:100%;box-sizing:border-box;min-height:44px;display:flex;align-items:center;padding:6px 16px;border-radius:999px;background:#fff;font-weight:800;box-shadow:0 3px 0 var(--line,#dee2e6)}'
  '#ostA summary::-webkit-details-marker{display:none}#ostA .b{background:#fff;border-radius:18px;box-shadow:0 10px 34px #0003;padding:6px 20px 16px;margin-top:8px;max-height:min(62vh,34rem);overflow:auto;-webkit-overflow-scrolling:touch}'
  '#ostA h2{font-size:1.2rem;line-height:1.25;margin:12px 0 6px}#ostA h3{font-size:1rem;margin:14px 0 4px}#ostA p{margin:6px 0}#ostA ul{margin:4px 0;padding-left:20px}#ostA li{margin:4px 0}#ostA a{color:#1c4fd6;font-weight:700}'
  '@media(max-width:900px),(max-height:600px){#ostA{position:static;max-width:none;padding:0 .8rem 1rem}#intro.on{position:relative;inset:auto}#ostA summary{margin:0 auto}#ostA .b{max-height:none}}</style>')

def dani_ostrova(f):
    return json.loads(re.search(r'^window\.G = (.*);\s*$', open(f, encoding='utf-8').read(), re.M)[1])

def ostrovy():
    n = 0; urls = []
    for k, (mid, word, gra) in MAPS.items():
        fs = sorted(glob.glob(f'a/{mid}/t[0-9]*.html')); G = [(f, int(re.search(r't(\d+)\.html', f)[1]), dani_ostrova(f)) for f in fs]
        for i, (f, num, g) in enumerate(G):
            t = txt(g['title']); learn = [txt(x) for x in g['learn']]; st = g['stages']
            title = nazva(f'{t} — гра, інформатика {k} клас', f'{t} — гра, {k} клас', cut(t, 57) + f' {k} клас')
            desc = cut(f'Гра до теми «{t}» для {k} класу: ' + ', '.join(low(x) for x in learn) + f'. {len(st)} {plural(len(st), "завдання", "завдання", "завдань")} на дошку чи планшет, озвучено, без реєстрації.', 160)
            li = ''.join(f'<li><b>{E(krap(x["name"]))}</b> {E(krap(zavd(x)))}</li>' for x in st)
            pam = []
            for x in st:   # підсумкові речення зупинок, без вигуків «Молодці!»
                for r in re.split(r'(?<=[.!?])\s+', txt(x.get('done'))):
                    if len(r) > 28 and r.endswith('.') and r not in pam and not re.match(r"(Ви|Ти|Тепер|Ура|Усі|Я|Ми|Готово|Правильно|Молодці|Він|Вона|Воно|Вони|Їх|Їм|Його|Її|Так|А|З них|Це|Кожна робота|Комп'ютерний клас|Усередині|Угорі|І)\b", r): pam.append(r)
            sus = []
            if i: sus.append((f'← {word} {G[i-1][1]}. {txt(G[i-1][2]["title"])}', f'/a/{mid}/t{G[i-1][1]:02d}.html'))
            if i < len(G) - 1: sus.append((f'{word} {G[i+1][1]}. {txt(G[i+1][2]["title"])} →', f'/a/{mid}/t{G[i+1][1]:02d}.html'))
            same = []
            for x in T:
                if x['k'] == k and str(x.get('t')) == f'{word} {num}':
                    u = lesson(x)
                    if u and all(u != y[1] for y in same): same.append((f'Урок із вправами: {txt(x["title"])}', u))
            dob = [(f'Добірка «{nm}»', u) for u, nm in temy_for(k, 'a', f'{word} {num}', t)]
            b = (OST_CSS + '<details id="ostA"><summary>ℹ️ Про цю тему</summary><div class="b">'
                 f'<h2>{E(t)} {word} {num}, {k} клас</h2>'
                 f'<p>Це {word.lower()} {num} із {len(G)} у грі «{gra}» для уроку інформатики. Клас проходить {len(st)} {plural(len(st), "завдання", "завдання", "завдань")} біля дошки або кожен на своєму пристрої. Завдання читає голос, тож упораються й ті, хто ще читає повільно.</p>'
                 f'<h3>Що роблять діти</h3><ul>{li}</ul>' + (f'<h3>Що варто запам\'ятати</h3><p>{E(" ".join(pam[:4]))}</p>' if pam else '')
                 + f'<h3>Куди далі</h3><ul>{links(sus + same + dob + [(f"Усі теми: {gra}", f"/a/{mid}/"), (f"Інформатика {k} клас", f"/{k}-klas/")])}</ul></div></details>')
            n += put(f, title, desc, ('<section class="screen" id="map"', b),
                     ('<section class="screen" id="intro">', f'<h1>{E(t)}</h1><p>{E(txt(g["intro"]))}</p>'))
            urls.append('/' + f)
    return n, urls

# ---------------------------------------------------------------- картка внизу сторінки (проєкти, ігри, білети)
def kartka(k, r, name, body, extra):
    hub = f'/{k}-klas/rozdil-{r}/'; has = os.path.exists(hub.strip('/') + '/index.html')
    tm = topics(k, r)
    return (f'<style>{UIS}@media print{{.uis{{display:none!important}}}}main:has(>#setup[hidden])~.uis{{display:none}}</style><section class="uis k{k}" aria-label="Про цю сторінку">'
            f'<nav class="bc" aria-label="Навігація"><a href="/">Головна</a> › <a href="/{k}-klas/">{k} клас</a>' + (f' › <a href="{hub}">Розділ {r}. {E(name)}</a>' if has else '') + '</nav>'
            + body + (f'<h3>Уроки розділу</h3><ul>{links([(f"Тема {n}. {t}", u) for n, t, u in tm])}</ul>' if tm else '')
            + '<div class="nx">' + ''.join(f'<a href="{u}">{E(n)}</a>' for n, u in extra) + '</div></section>')

def suputni(k, r, crim):
    L = [('Проєкт розділу', f'a/{PRJ}/p{k}-{r}.html'), ('Командна гра розділу', f'a/{GAM}/s{k}-{r}.html'), ('Картки-білети', f'a/{TIC}/b{k}-{r}.html')]
    return [(n, '/' + f) for n, f in L if os.path.exists(f) and crim not in f]

def proekty():
    n = 0; urls = []
    for f in sorted(glob.glob(f'a/{PRJ}/p[0-9]*.html')):
        P = json.loads(base64.b64decode(re.search(r'atob\("([^"]+)"', open(f, encoding='utf-8').read())[1])); k, r = P['grade'], P['section']
        t = re.sub(r'^Проєкт Р\d+:\s*', '', txt(P['title'])); T1 = t[:1].upper() + t[1:]
        title = nazva(f'{T1} — проєкт з інформатики, {k} клас', f'{T1} — проєкт, {k} клас', f'{T1.split(" — ")[0]} — проєкт з інформатики, {k} клас')
        story = re.sub(r'^Проєкт розділу \d+\.\s*', '', txt(P['story']))
        desc = cut(f'Проєкт з інформатики для {k} класу, розділ {r}. {story}', 160)
        li = ''.join(f'<li><b>{E(krap(s["title"]))}</b> {E(krap(s.get("why")))}</li>' for s in P['steps'])
        ns = len(P['steps'])
        body = (f'<h2>Проєкт «{E(T1)}»: {ns} {plural(ns, "крок", "кроки", "кроків")}</h2><p>{E(story)}</p>'
                f'<p>Програми: {E(krap(P["env"]))} Час: {E(krap(P["span"]))} Учень виконує кроки, вписує результати, сторінка перевіряє їх і рахує оцінку за 12-бальною шкалою.</p>'
                f'<h3>Кроки проєкту</h3><ul>{li}</ul>')
        n += put(f, title, desc, ('</body>', kartka(k, r, sec(k, r), body, suputni(k, r, PRJ) + [('Усі проєкти', f'/a/{PRJ}/')])),
                 ('<div class="wrapP" id="P">', f'<h1>{E(txt(P["title"]))}</h1><p>{E(story)}</p>'))
        urls.append('/' + f)
    return n, urls

def ihry():
    n = 0; urls = []
    for f in sorted(glob.glob(f'a/{GAM}/s[0-9]*.html')):
        k, r = map(int, re.search(r's(\d+)-(\d+)\.html', f).groups()); nm = sec(k, r); tm = topics(k, r)
        title = nazva(f'Гра-вікторина «{nm}» — інформатика {k} клас', f'Гра-вікторина «{nm}», {k} клас')
        desc = cut(f'Командна гра на великий екран для {k} класу: питання розділу «{nm}»' + (f', {len(tm)} {plural(len(tm), "тема", "теми", "тем")}' if tm else '') + '. Кілька форматів, таймер і рахунок команд. Без реєстрації.', 160)
        body = (f'<h2>Гра на повторення розділу «{E(nm)}», {k} клас</h2><p>Відкрийте сторінку на дошці чи проєкторі, оберіть формат гри, кількість команд і теми. Команди відповідають по черзі, а час і рахунок веде сторінка. Коли клас знає не все, зніміть позначку з тем, яких ще не було.</p>'
                '<p>Гра підходить для повторення перед контрольною або для останніх десяти хвилин уроку.</p>')
        n += put(f, title, desc, ('</body>', kartka(k, r, nm, body, suputni(k, r, GAM) + [('Усі ігри розділів', f'/a/{GAM}/')])),
                 ('<h1 id="stitle">', f'Ігри розділу «{E(nm)}», {k} клас'))
        urls.append('/' + f)
    return n, urls

def bilety():
    n = 0; urls = []
    for f in sorted(glob.glob(f'a/{TIC}/b[0-9]*.html')):
        k, r = map(int, re.search(r'b(\d+)-(\d+)\.html', f).groups()); nm = sec(k, r); tm = topics(k, r)
        title = nazva(f'Картки-білети «{nm}» — інформатика {k} клас', f'Картки-білети «{nm}», {k} клас')
        desc = cut(f'Білети з інформатики для {k} класу, розділ «{nm}»' + (f': {len(tm)} {plural(len(tm), "тема", "теми", "тем")}' if tm else '') + ', три рівні на 12 балів, серії для паралельних класів, друк і відповіді.', 160)
        body = (f'<h2>Картки з інформатики до розділу «{E(nm)}», {k} клас</h2><p>Сторінка сама складає білети з трьох карток різної складності й готує їх до друку. Відповіді сховані, доки не ввімкнути позначку «Показати відповіді», а бали можна одразу вписати в журнал і зберегти файлом.</p>')
        n += put(f, title, desc, ('</body>', kartka(k, r, nm, body, suputni(k, r, TIC) + [('Усі білети', f'/a/{TIC}/')])),
                 ('<h1 id="ht">', f'Картки-білети «{E(nm)}», {k} клас'))
        urls.append('/' + f)
    return n, urls

def nazvy_urokiv():
    """Урок і практична після відкриття міняли назву теми («Вигляд документа — інформатика 7 клас») на назву історії
    («Верстальня Кібербази»). Google читає сторінку вже після цього, тож у пошуку зникала тема. Лишаємо назву теми."""
    n = 0
    for f in sorted(glob.glob('a/*/index.html')):
        s = open(f, encoding='utf-8').read(); s2 = re.sub(r'document\.title ?= ?[LP]\.(?:pageTitle|title);', '', s)
        if s2 != s: open(f, 'w', encoding='utf-8').write(s2); n += 1
    return n

if __name__ == '__main__':
    print('назв уроків лишено:', nazvy_urokiv())
    res = {}; U = []
    for nm, fn in (('екрани тем', ostrovy), ('проєкти', proekty), ('ігри', ihry), ('білети', bilety)):
        c, u = fn(); res[nm] = f'{c}/{len(u)}'; U += u
    sm = o = open('sitemap.xml', encoding='utf-8').read(); d = datetime.date.today().isoformat()
    for u in U:
        if f'<loc>{B}{u}</loc>' not in sm: sm = sm.replace('</urlset>', f'<url><loc>{B}{u}</loc><lastmod>{d}</lastmod></url>\n</urlset>')
    if sm != o: open('sitemap.xml', 'w', encoding='utf-8').write(sm)
    print('ekrany_seo:', res)
