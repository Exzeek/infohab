#!/usr/bin/env python3
"""Після викладання: чи живий сайт віддає саме ті файли, що в репозиторії, і чи немає порожніх (кеш уже зберігав порожні).
Запуск: python3 tools/live_files.py https://urokinfo.com.ua   Перевіряє всі html, js, css і json, крім tools/ та .github/."""
import concurrent.futures as cf, os, subprocess, sys, time, urllib.parse, urllib.request
BASE = sys.argv[1].rstrip("/")
L = [f for f in subprocess.run(["git", "-c", "core.quotepath=off", "ls-files"], capture_output=True, text=True).stdout.splitlines()
     if f.endswith((".html", ".js", ".css", ".json")) and not f.startswith(("tools/", ".")) and os.path.isfile(f)]
def one(f):
    e = ""
    for i in range(3):
        try:
            q = urllib.request.Request(BASE + "/" + urllib.parse.quote(f), headers={"User-Agent": "Mozilla/5.0 (live check)"})
            b = urllib.request.urlopen(q, timeout=30).read()
            if not b and os.path.getsize(f): e = "порожній"
            elif b == open(f, "rb").read(): return None
            else: e = f"інший вміст ({len(b)} замість {os.path.getsize(f)} байт)"
        except Exception as x: e = str(x)[:80]
        time.sleep(2)
    return f + ": " + e
with cf.ThreadPoolExecutor(8) as p: bad = [x for x in p.map(one, L) if x]
for x in bad[:40]: print("❌", x)
print(f"Файлів: {len(L)}, не збіглися: {len(bad)}"); sys.exit(1 if bad else 0)
