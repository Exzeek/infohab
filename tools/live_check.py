#!/usr/bin/env python3
"""Сигналізація поломок, частина 1: перевірка ЖИВОГО сайту після кожного викладення (і щоранку).

Ловить саме те, що ламалось 13.12.2026:
  - файли, які сайт віддає порожніми або не тими (порівнює кожен html/js/css/json з репозиторієм, байт у байт);
  - сторінки й середовища, які відкриваються порожніми, з помилкою JavaScript або з файлом, що не завантажився;
  - середовище, стиснуте на телефоні (ширина 400px), як від блоку «Для вчителя»;
  - те саме при повторному відкритті, коли сторінку віддає вже кеш (service worker).

Запуск: python3 tools/live_check.py [адреса] [--wait-deploy SHA] [--report звіт.md] [--quick]
  адреса за замовчуванням https://urokinfo.com.ua
  --wait-deploy SHA  — спершу дочекатися, поки GitHub Pages викладе цей коміт (потрібен GITHUB_TOKEN)
  --quick            — лише файли й ключові сторінки (для тестів)
Код виходу 1, якщо є поломки; звіт для сповіщення — у файлі --report."""
import concurrent.futures as cf, datetime, glob, hashlib, json, os, re, subprocess, sys, time, urllib.request, urllib.error

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
args = [a for a in sys.argv[1:]]


def opt(name, default=None):
    if name in args:
        i = args.index(name)
        v = args[i + 1] if i + 1 < len(args) and not args[i + 1].startswith("--") else True
        del args[i:i + (2 if v is not True else 1)]
        return v
    return default


WAIT = opt("--wait-deploy")
REPORT = opt("--report", os.path.join(ROOT, "tools/out/alarm/report.md"))
QUICK = opt("--quick", False)
NOBROWSER = opt("--no-browser", False)
BASE = (args[0] if args else "https://urokinfo.com.ua").rstrip("/")
OUT = os.path.join(ROOT, "tools/out/alarm")
os.makedirs(OUT, exist_ok=True)
STAMP = str(int(time.time()))
problems = []      # (заголовок, деталі)
notes = []


def log(*a):
    print(*a, flush=True)


# ---------- 0. дочекатися викладення ----------
def gh(path):
    r = urllib.request.Request("https://api.github.com/repos/" + os.environ["GITHUB_REPOSITORY"] + path, headers={
        "Authorization": "Bearer " + os.environ["GITHUB_TOKEN"], "Accept": "application/vnd.github+json", "User-Agent": "urokinfo-alarm"})
    with urllib.request.urlopen(r, timeout=30) as resp:
        return json.loads(resp.read())


def wait_deploy(sha):
    if not (os.environ.get("GITHUB_TOKEN") and os.environ.get("GITHUB_REPOSITORY")):
        log("Без GITHUB_TOKEN — не чекаю викладення.")
        return True
    t0 = time.time()
    while time.time() - t0 < 25 * 60:
        try:
            runs = gh("/actions/runs?head_sha=%s&per_page=20" % sha).get("workflow_runs", [])
        except Exception as e:
            log("GitHub API:", e)
            runs = []
        pages = [r for r in runs if r.get("name") == "pages build and deployment"]
        if pages and all(r["status"] == "completed" for r in pages):
            if any(r.get("conclusion") == "cancelled" for r in pages):
                log("Викладення цього коміту скасоване новішим — перевірку зробить його запуск.")
                notes.append("superseded")
                return False
            bad = [r for r in pages if r.get("conclusion") != "success"]
            if bad:
                problems.append(("Викладення на GitHub Pages не вдалося",
                                 "Збірка «pages build and deployment» для коміту %s завершилась зі статусом «%s». Живий сайт лишився на попередній версії або частково оновлений." % (sha[:7], bad[0].get("conclusion"))))
                return False
            log("Викладення завершено за %d с." % (time.time() - t0))
            time.sleep(60)  # CDN GitHub Pages оновлюється ще трохи після кінця збірки
            return True
        # новіший коміт уже на main — цю перевірку зробить його запуск
        try:
            head = gh("/commits/main")["sha"]
            if head != sha and not pages:
                log("На main уже новіший коміт — перевірку зробить його запуск.")
                notes.append("superseded")
                return False
        except Exception:
            pass
        time.sleep(20)
    problems.append(("Викладення не закінчилось за 25 хвилин", "Збірка GitHub Pages для коміту %s не завершилась вчасно." % sha[:7]))
    return False


# ---------- 1. файли: живий сайт = репозиторій ----------
TEXT = re.compile(r"\.(html|js|mjs|css|json|webmanifest|svg|txt|xml)$")
SKIP = re.compile(r"^(tools/|\.github/|\.claude/|README|DESIGN\.md|CNAME$)|(^|/)\.")


def site_files():
    try:
        out = subprocess.run(["git", "ls-files"], cwd=ROOT, capture_output=True, text=True, check=True).stdout.split("\n")
    except Exception:
        out = [os.path.relpath(p, ROOT) for p in glob.glob(os.path.join(ROOT, "**/*"), recursive=True)]
    fs = []
    for f in out:
        if f and TEXT.search(f) and not SKIP.search(f) and os.path.isfile(os.path.join(ROOT, f)):
            fs.append(f)
    return sorted(fs)


def fetch(url, tries=3):
    last = None
    for i in range(tries):
        try:
            r = urllib.request.Request(url, headers={"User-Agent": "urokinfo-alarm", "Cache-Control": "no-cache"})
            with urllib.request.urlopen(r, timeout=40) as resp:
                return resp.status, resp.read()
        except urllib.error.HTTPError as e:
            return e.code, b""
        except Exception as e:
            last = e
            time.sleep(2 + 3 * i)
    return 0, str(last).encode()


def check_file(f):
    local = open(os.path.join(ROOT, f), "rb").read()
    st, body = fetch("%s/%s?alarm=%s" % (BASE, f, STAMP))
    if st != 200:
        return f, "не відкривається (код %s)" % (st or body.decode(errors="replace")[:60])
    if len(body) == 0 and len(local) > 0:
        return f, "сайт віддає ПОРОЖНІЙ файл (у репозиторії %d байт)" % len(local)
    if hashlib.sha256(body).digest() != hashlib.sha256(local).digest():
        return f, "на сайті інша версія (%d байт замість %d)" % (len(body), len(local))
    return f, None


def integrity():
    global STAMP
    files = site_files()
    if QUICK:
        files = [f for f in files if f.startswith(("site/", "seredovyshcha/")) or (f.endswith("index.html") and f.count("/") <= 2) or f == "sw.js"]
    log("Файлів для звірки:", len(files))
    bad = {}
    with cf.ThreadPoolExecutor(16) as ex:
        for f, err in ex.map(check_file, files):
            if err:
                bad[f] = err
    # під час оновлення CDN частина файлів ще стара: два повтори з паузою
    for attempt in range(2):
        if not bad:
            break
        log("Розбіжностей: %d, повтор через 60 с" % len(bad))
        time.sleep(60)
        STAMP = str(int(time.time()))
        with cf.ThreadPoolExecutor(16) as ex:
            bad = {f: err for f, err in ex.map(check_file, list(bad)) if err}
    if bad:
        empty = [f for f, e in bad.items() if "ПОРОЖНІЙ" in e]
        lines = "\n".join("- `/%s` — %s" % (f, e) for f, e in sorted(bad.items(), key=lambda x: ("ПОРОЖНІЙ" not in x[1], x[0]))[:30])
        if len(bad) > 30:
            lines += "\n- …і ще %d файлів" % (len(bad) - 30)
        problems.append(("%d файл(ів) на сайті не такі, як у репозиторії%s" % (len(bad), " (порожніх: %d)" % len(empty) if empty else ""), lines))
    return len(files)


# ---------- 2. сторінки в браузері ----------
def pages_to_check():
    envs = sorted(os.path.basename(os.path.dirname(p)) for p in glob.glob(os.path.join(ROOT, "seredovyshcha/*/index.html")))
    key = ["/", "/vse/", "/seredovyshcha/", "/pult/", "/konstruktor/", "/klas/", "/zhurnal/", "/progres/", "/vchyteliu/",
           "/hramaisternia/", "/barvynka/", "/prostir-3d/", "/kosmos/", "/ferma/", "/fortetsia/", "/rybalka/", "/infobytva/gra/", "/galereia/", "/kody/", "/ktp/"]
    key = [u for u in key if os.path.exists(os.path.join(ROOT, u.strip("/"), "index.html")) or u == "/"]
    lessons = sorted(os.path.basename(os.path.dirname(p)) for p in glob.glob(os.path.join(ROOT, "a/*/index.html")))
    # уроки по черзі: щодня інші 12, за місяць — усі
    day = datetime.date.today().toordinal()
    n = 12
    pick = [lessons[(day * n + i) % len(lessons)] for i in range(n)] if lessons else []
    # уроки, змінені в останньому коміті, — обов'язково
    try:
        ch = subprocess.run(["git", "diff", "--name-only", "HEAD~1", "HEAD"], cwd=ROOT, capture_output=True, text=True).stdout.split()
        pick = sorted(set(pick) | {f.split("/")[1] for f in ch if re.match(r"a/[^/]+/index\.html$", f)})
    except Exception:
        pass
    if QUICK:
        return key[:3] + ["/kody/", "/seredovyshcha/sortuvannia/", "/seredovyshcha/%s/" % envs[0]], []
    return key + ["/seredovyshcha/%s/" % e for e in envs], ["/a/%s/" % x for x in pick]


IGNORE = re.compile(r"goatcounter|gc\.zgo\.at|firebase|googleapis|gstatic|pyodide|youtube|Failed to fetch|NetworkError|Load failed|net::ERR_ABORTED|ResizeObserver", re.I)
PROBE = """()=>{
 const b=document.body; if(!b) return {txt:0,pic:false,km:null};
 const txt=(b.innerText||'').replace(/\\s+/g,'').length;
 const pic=[...document.querySelectorAll('canvas,svg,img,video,iframe')].some(x=>{const r=x.getBoundingClientRect();return r.width>40&&r.height>40});
 const k=document.querySelector('.k-main'); const km=k?Math.round(k.getBoundingClientRect().height):null;
 const sx=document.documentElement.scrollWidth>innerWidth+8;
 return {txt,pic,km,sx};
}"""


def render(urls, lessons):
    from playwright.sync_api import sync_playwright
    host = re.sub(r"^https?://", "", BASE).split("/")[0]
    shots = 0
    with sync_playwright() as p:
        b = p.chromium.launch()
        for label, vp in (("комп'ютер", {"width": 1280, "height": 800}), ("телефон 400px", {"width": 400, "height": 800})):
            ctx = b.new_context(viewport=vp, service_workers="allow")
            pg = ctx.new_page()
            errs, bad_res, resps = [], [], []
            pg.on("pageerror", lambda e: errs.append(str(e).split("\n")[0][:200]))

            def on_resp(r):
                try:
                    u = r.url
                    if host not in u or u.endswith((".mp4", ".mp3", ".webm")):
                        return
                    if r.status >= 400 and not u.endswith("/404.html"):
                        bad_res.append("%s → код %d" % (re.sub(r"https?://[^/]+", "", u).split("?")[0], r.status))
                    elif r.request.resource_type in ("script", "stylesheet") and r.status == 200:
                        cl = r.headers.get("content-length")
                        if cl == "0":
                            bad_res.append("%s → ПОРОЖНІЙ файл" % re.sub(r"https?://[^/]+", "", u).split("?")[0])
                        elif cl is None:
                            resps.append(r)
                except Exception:
                    pass
            pg.on("response", on_resp)
            pg.on("requestfailed", lambda r: (host in r.url and not IGNORE.search(r.failure or "") and not r.url.endswith((".mp4", ".mp3"))) and bad_res.append("%s → %s" % (re.sub(r"https?://[^/]+", "", r.url).split("?")[0], r.failure)))
            todo = urls + (lessons if label == "комп'ютер" else lessons[:4])
            for u in todo:
                for visit in (1, 2):  # 2-й раз — сторінку вже віддає кеш service worker
                    if visit == 2 and not (u == "/" or u.startswith("/seredovyshcha/") or u in ("/hramaisternia/", "/pult/")):
                        break
                    for again in (0, 1):  # одноразова відповідь 5xx від GitHub Pages: ще одна спроба через 20 с
                        errs.clear(); bad_res.clear(); resps.clear()
                        try:
                            if visit == 1 or again:
                                pg.goto(BASE + u, wait_until="load", timeout=45000)
                            else:
                                pg.reload(wait_until="load", timeout=45000)
                            pg.wait_for_timeout(2500)
                            r = pg.evaluate(PROBE)
                            for x in list(resps):  # файли без довжини в заголовку (віддані з кешу service worker): дивимось тіло
                                try:
                                    if len(x.body()) == 0:
                                        bad_res.append("%s → ПОРОЖНІЙ файл" % re.sub(r"https?://[^/]+", "", x.url).split("?")[0])
                                except Exception:
                                    pass
                        except Exception as e:
                            problems.append(("%s (%s) не відкрилась" % (u, label), str(e).split("\n")[0][:160]))
                            break
                        found = []
                        js = [x for x in errs if not IGNORE.search(x)]
                        if js:
                            found.append("помилка JavaScript: `%s`" % js[0].replace("`", "'"))
                        if bad_res:
                            found.append("файли: " + "; ".join(sorted(set(bad_res))[:4]))
                        if bad_res and not again and not js and all(re.search(r"код 5\d\d$", x) for x in bad_res):
                            log("%s: тимчасова відповідь сервера (%s), повтор через 20 с" % (u, "; ".join(sorted(set(bad_res))[:2])))
                            pg.wait_for_timeout(20000)
                            continue
                        if r["txt"] < 30 and not r["pic"]:
                            found.append("сторінка порожня")
                        if r["km"] is not None and r["km"] < 200 and vp["width"] <= 400:
                            found.append("середовище стиснуте до %dpx" % r["km"])
                        if found:
                            where = "%s (%s%s)" % (u, label, ", з кешу" if visit == 2 else "")
                            shot = ""
                            if shots < 12:
                                shots += 1
                                fn = "%02d-%s.png" % (shots, re.sub(r"[^a-z0-9]+", "-", u.lower()).strip("-") or "golovna")
                                try:
                                    pg.screenshot(path=os.path.join(OUT, fn))
                                    shot = " (скриншот `%s`)" % fn
                                except Exception:
                                    pass
                            problems.append((where, "; ".join(found) + shot))
                        break
            ctx.close()
        b.close()
    return len(urls), len(lessons)


def main():
    t0 = time.time()
    if WAIT and not wait_deploy(WAIT):
        if "superseded" in notes:
            return 0
    nf = integrity()
    np_, nl = (0, 0) if NOBROWSER else render(*pages_to_check())
    took = int(time.time() - t0)
    summary = "Перевірено %s: %d файлів звірено з репозиторієм, %d сторінок і середовищ на комп'ютері й телефоні (400px), %d уроків. Тривала %d с." % (BASE, nf, np_, nl, took)
    log(summary)
    if problems:
        txt = ["**Знайдено поломок: %d.** %s" % (len(problems), "Сайт перевірено після викладення." if WAIT else "Планова перевірка живого сайту."), ""]
        for h, d in problems[:40]:
            txt.append("- **%s**: %s" % (h, d) if "\n" not in d else "- **%s**\n%s" % (h, "\n".join("  " + x for x in d.split("\n"))))
        if len(problems) > 40:
            txt.append("- …і ще %d" % (len(problems) - 40))
        txt += ["", summary]
        if WAIT:
            txt.append("Коміт: `%s`." % WAIT[:7])
        open(REPORT, "w", encoding="utf-8").write("\n".join(txt) + "\n")
        log("\n".join(txt))
        return 1
    open(REPORT, "w", encoding="utf-8").write("✅ " + summary + "\n")
    log("✅ Усе гаразд")
    return 0


if __name__ == "__main__":
    sys.exit(main())
