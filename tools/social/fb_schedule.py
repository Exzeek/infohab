#!/usr/bin/env python3
"""Планує дописи зі social/facebook_posts.json на сторінці urokinfo через Facebook Graph API.

Ключ НЕ передається в скрипт: проксі середовища «infohab» сам додає заголовок
Authorization: Bearer <ключ> до запитів на graph.facebook.com (Network secrets).

  python3 tools/social/fb_schedule.py              # перевірка: що й коли буде заплановано (нічого не публікує)
  python3 tools/social/fb_schedule.py --go         # запланувати
  python3 tools/social/fb_schedule.py --go --start 2026-12-15   # зсунути грудневі дописи (допис 1 = цей день)
  python3 tools/social/fb_schedule.py --list       # показати вже заплановані дописи сторінки

Уже заплановані номери записуються в tools/social/facebook_done.json — повторний запуск їх пропускає.
"""
import json, sys, time, datetime as dt, urllib.request, urllib.parse
from zoneinfo import ZoneInfo

G = "https://graph.facebook.com/v21.0/"
HERE = __file__.rsplit("/", 1)[0]
KYIV = ZoneInfo("Europe/Kyiv")
args = sys.argv[1:]

def api(path, data=None, token=None):
    q = {}
    if token: q["access_token"] = token
    url = G + path + ("&" if "?" in path else "?") + urllib.parse.urlencode(q) if q else G + path
    body = urllib.parse.urlencode(data).encode() if data is not None else None
    try:
        with urllib.request.urlopen(urllib.request.Request(url, data=body), timeout=120) as r:
            return json.load(r)
    except urllib.error.HTTPError as e:
        return {"error": json.load(e).get("error", {"message": str(e)})}

def page():
    """Повертає (id, назва, page_token або None). Ключ може бути ключем сторінки або користувача."""
    me = api("me?fields=id,name")
    if "error" in me: sys.exit("Ключ не працює: " + me["error"].get("message", "") + "\nПеревірте Network secrets для graph.facebook.com (тип Bearer) і що сесія в середовищі «infohab».")
    acc = api("me/accounts?fields=id,name,access_token")
    if "error" not in acc and acc.get("data"):
        pg = next((p for p in acc["data"] if "urok" in p["name"].lower()), acc["data"][0] if len(acc["data"]) == 1 else None)
        if not pg: sys.exit("Ключ користувача, але сторінок кілька: " + ", ".join(p["name"] for p in acc["data"]))
        return pg["id"], pg["name"], pg["access_token"]
    return me["id"], me["name"], None   # ключ сторінки: /me — це сама сторінка

posts = json.load(open(HERE + "/facebook_posts.json"))
try: done = json.load(open(HERE + "/facebook_done.json"))
except FileNotFoundError: done = {}

shift = dt.timedelta(0)
if "--start" in args:
    d0 = dt.date.fromisoformat(args[args.index("--start") + 1])
    shift = dt.timedelta(days=(d0 - dt.date(2026, 12, 13)).days)

pid, pname, ptok = page()
print(f"Сторінка: {pname} ({pid})")

if "--list" in args:
    r = api(f"{pid}/scheduled_posts?fields=id,message,scheduled_publish_time", token=ptok)
    for p in r.get("data", []): print(p.get("scheduled_publish_time"), (p.get("message") or "")[:70].replace("\n", " "))
    print(r.get("error", "")); sys.exit()

now = dt.datetime.now(KYIV)
for p in posts:
    n = str(p["n"])
    t = dt.datetime.fromisoformat(p["at_kyiv"]).replace(tzinfo=KYIV)
    if t.year == 2026 and t.month == 12: t += shift
    if t.year == 2026 and "--all" not in args: print(f"#{n:>2} {t:%d.%m} — пропускаю: грудень уже веде сесія соцмереж (12–27.12 у Планувальнику); --all, щоб примусово"); continue
    tag = f"#{n:>2} {t:%d.%m %H:%M} {p['type']:5} {p['media'].rsplit('/', 1)[1]}"
    if n in done: print(tag, "— уже заплановано", done[n]); continue
    if t < now + dt.timedelta(minutes=20): print(tag, "— час минув, пропускаю (запустіть із --start)"); continue
    if t > now + dt.timedelta(days=74): print(tag, "— надто далеко (ліміт Facebook ~75 днів), заплануйте пізніше"); continue
    if "--go" not in args: print(tag, "— буде заплановано"); continue
    ts = int(t.timestamp())
    if p["type"] == "video":
        r = api(f"{pid}/videos", {"file_url": p["media"], "description": p["text"], "published": "false", "scheduled_publish_time": ts}, ptok)
    else:
        r = api(f"{pid}/photos", {"url": p["media"], "caption": p["text"], "published": "false", "scheduled_publish_time": ts}, ptok)
    if "error" in r: print(tag, "— ПОМИЛКА:", r["error"].get("message")); continue
    done[n] = r.get("id") or r.get("post_id"); json.dump(done, open(HERE + "/facebook_done.json", "w"), indent=1)
    print(tag, "— заплановано", done[n], ("· " + p["note"]) if p["note"] else ""); time.sleep(2)
if "--go" not in args: print("\nЦе перевірка. Щоб запланувати: додайте --go")
