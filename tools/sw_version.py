"""Версія кешу sw.js рахується сама з вмісту файлів, які він кешує, і всіх site/*.js (ідея Workbox:
не треба вручну піднімати V). Змінився хоч один файл → нова V → учні отримують нові файли й тост «Сайт оновився».
Ідемпотентний: ті самі файли — та сама V. Запускає rebuild.sh останнім."""
import hashlib, json, pathlib, re
R = pathlib.Path("/home/claude/infohab")
sw = (R / "sw.js").read_text(encoding="utf-8")
paths = set()
for name in ("CORE", "ENV"):
    m = re.search(name + r"=(\[[^\]]*\])", sw)
    if m:
        paths.update(json.loads(m.group(1)))
def local(p):
    p = p.split("?")[0].lstrip("/")
    f = R / p
    if p == "" or p.endswith("/"):
        f = R / p / "index.html"
    return f
files = {local(p) for p in paths} | set((R / "site").glob("*.js"))
h = hashlib.sha256()
for f in sorted(files):
    if f.is_file():
        h.update(str(f.relative_to(R)).encode()); h.update(f.read_bytes())
v = "urokinfo-" + h.hexdigest()[:10]
new = re.sub(r'const V="[^"]*"', 'const V="%s"' % v, sw, count=1)
if new != sw:
    (R / "sw.js").write_text(new, encoding="utf-8")
    print("sw.js: V =", v)
