# Оновлює <lastmod> у sitemap.xml за реальною датою останньої зміни файлу сторінки:
# змінений і ще не закомічений файл → сьогодні, інакше → дата останнього коміту.
# Раніше lastmod лише дописувався при додаванні URL і далі не змінювався.
# Також прибирає з sitemap сторінки з noindex або переспрямуванням (їм там не місце).
import re, os, subprocess, datetime
os.chdir('/home/claude/infohab')
B = 'https://urokinfo.com.ua/'
today = datetime.date.today().isoformat()
dirty = set(subprocess.run(['git', 'diff', '--name-only', 'HEAD'], capture_output=True, text=True).stdout.split())
dirty |= set(subprocess.run(['git', 'ls-files', '--others', '--exclude-standard'], capture_output=True, text=True).stdout.split())
log = subprocess.run(['git', 'log', '--format=@%H %ad', '--date=short', '--name-only'], capture_output=True, text=True).stdout
# У неглибокій копії (git clone --depth N) найстаріший коміт «містить» усі файли —
# його дати не справжні, тож файли лише з нього лишають свою наявну дату в sitemap.
shallow = set(open('.git/shallow').read().split()) if os.path.exists('.git/shallow') else set()
last = {}; d = None
for line in log.splitlines():
    if line.startswith('@'):
        h, dt = line[1:].split(' ', 1); d = None if h in shallow else dt
    elif line.strip() and d and line not in last: last[line] = d
s = open('sitemap.xml', encoding='utf8').read()
chg = rm = 0
def fix(m):
    global chg, rm
    u = m.group(0); loc = re.search(r'<loc>(.*?)</loc>', u).group(1)
    p = loc.replace(B, ''); f = p + 'index.html' if (p == '' or p.endswith('/')) else p
    if os.path.exists(f):
        head = open(f, encoding='utf8', errors='ignore').read(4000).lower()
        if re.search(r'<meta[^>]+robots[^>]+noindex', head) or 'http-equiv="refresh"' in head:
            rm += 1; return ''
    nd = today if f in dirty else last.get(f)
    if not nd: return u
    u2 = re.sub(r'<lastmod>[^<]*</lastmod>', f'<lastmod>{nd}</lastmod>', u) if '<lastmod>' in u else u.replace('</loc>', f'</loc><lastmod>{nd}</lastmod>')
    if u2 != u: chg += 1
    return u2
s2 = re.sub(r'<url>.*?</url>\n?', fix, s, flags=re.S)
if s2 != s: open('sitemap.xml', 'w', encoding='utf8').write(s2)
print('sitemap lastmod changed', chg, 'removed', rm)
