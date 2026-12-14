"""Живий сайт: кожен файл репозиторію має віддаватися з тим самим розміром (порожні/застарілі файли після деплою)."""
import subprocess, sys, urllib.request, gzip, concurrent.futures as cf, json, os
B = "https://urokinfo.com.ua/"
files = [f for f in subprocess.check_output(["git", "ls-files"], text=True).split("\n") if f and not f.startswith(("tools/", ".github/", "qa-out/")) and not f.endswith((".md", ".py")) and f not in ("CNAME",)]
def get(f):
    url = B + (f[:-10] if f.endswith("/index.html") else ("" if f == "index.html" else f))
    try:
        r = urllib.request.urlopen(urllib.request.Request(url, headers={"Accept-Encoding": "gzip", "User-Agent": "Mozilla/5.0 qa"}), timeout=40)
        b = r.read()
        if r.headers.get("Content-Encoding") == "gzip": b = gzip.decompress(b)
        return f, r.status, len(b), os.path.getsize(f), r.headers.get("Age"), r.headers.get("X-Cache")
    except urllib.error.HTTPError as e:
        return f, e.code, -1, os.path.getsize(f), None, None
    except Exception as e:
        return f, str(e)[:60], -1, os.path.getsize(f), None, None
bad = []
with cf.ThreadPoolExecutor(24) as ex:
    for f, st, n, loc, age, xc in ex.map(get, files):
        if st != 200 or n != loc:
            bad.append({"f": f, "status": st, "live": n, "repo": loc, "age": age, "cache": xc})
json.dump({"checked": len(files), "bad": bad}, open(sys.argv[1], "w"), ensure_ascii=False, indent=1)
print("checked", len(files), "bad", len(bad))
for b in bad[:80]: print(b)
