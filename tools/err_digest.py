#!/usr/bin/env python3
"""Сигналізація поломок, частина 2: зведення помилок із браузерів (site/err.js → Firebase err/).

Що робить (GitHub Actions, кожні 3 години):
  1. анонімно входить у Firebase тим самим публічним ключем, що й сайт (читати err/ можна лише з входом);
  2. бере записи, новіші за останній оброблений (час зберігається в тілі Issue-тривоги «err»);
  3. групує однакові помилки (тип + текст + сторінка) і, якщо є нові, пише в Issue — GitHub надсилає лист;
  4. видаляє записи, старші за 2 доби (правило бази дозволяє видаляти лише такі).

Запуск: python3 tools/err_digest.py            — справжня база
        python3 tools/err_digest.py --file x.json — записи з файлу (тест без бази)"""
import json, os, sys, time, urllib.request, urllib.error
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import alarm_issue

KEY = "AIzaSyCorRSiv8wEi9JKJ-Yh36Mg3enDv-DuKK8"
DB = "https://urokinfo-fb77b-default-rtdb.europe-west1.firebasedatabase.app/"
KINDS = {"js": "Помилка JavaScript", "promise": "Помилка JavaScript (async)", "res": "Файл не завантажився", "empty": "Порожня сторінка",
         "uchen": "Учень натиснув «Щось зламалось»"}


def http(url, method="GET", body=None):
    data = json.dumps(body).encode() if body is not None else None
    r = urllib.request.Request(url, data=data, method=method, headers={"Content-Type": "application/json", "User-Agent": "urokinfo-alarm"})
    with urllib.request.urlopen(r, timeout=30) as resp:
        t = resp.read()
        return json.loads(t) if t else None


def token():
    j = http("https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=" + KEY, "POST", {"returnSecureToken": True})
    return j["idToken"]


def q(s):
    return urllib.request.quote(s, safe="")


def fetch_since(tok, since):
    url = DB + "err.json?auth=%s&orderBy=%s&startAt=%d&limitToFirst=2000" % (tok, q('"ts"'), since + 1)
    return http(url) or {}


def cleanup(tok):
    old = int(time.time() * 1000) - 2 * 86400000 - 60000
    url = DB + "err.json?auth=%s&orderBy=%s&endAt=%d&limitToFirst=500" % (tok, q('"ts"'), old)
    rows = http(url) or {}
    if rows:
        http(DB + "err.json?auth=" + tok, "PATCH", {k: None for k in rows})
    return len(rows)


def hm(ms):
    import datetime
    try:
        from zoneinfo import ZoneInfo
        tz = ZoneInfo("Europe/Kyiv")
    except Exception:
        tz = datetime.timezone(datetime.timedelta(hours=2))
    return datetime.datetime.fromtimestamp(ms / 1000, tz).strftime("%d.%m %H:%M")


def digest(rows):
    groups = {}
    for k, r in rows.items():
        if not isinstance(r, dict):
            continue
        g = groups.setdefault((r.get("k"), r.get("m"), r.get("p")), {"n": 0, "b": set(), "w": [], "t0": r.get("ts", 0), "t1": 0, "src": "", "st": ""})
        g["n"] += 1
        g["b"].add(r.get("b") or "?")
        g["w"].append(r.get("w") or 0)
        g["t0"] = min(g["t0"], r.get("ts", 0))
        g["t1"] = max(g["t1"], r.get("ts", 0))
        if r.get("s"):
            g["src"] = "%s:%s" % (r["s"], r.get("l", 0))
        if r.get("st"):
            g["st"] = r["st"]
    return sorted(groups.items(), key=lambda x: -x[1]["n"])


def md(groups, total):
    pages = len({k[2] for k, _ in groups})
    out = ["**%d нов%s повідомлен%s про помилки** (%d різн%s, сторінок: %d). Нижче — що саме і де; найчастіші вгорі." % (
        total, "е" if total == 1 else "і", "ня" if total == 1 else "ь", len(groups), "а" if len(groups) == 1 else "і", pages), ""]
    for (k, m, p), g in groups[:25]:
        phones = sum(1 for w in g["w"] if 0 < w < 700)
        line = "- **%s** на [%s](https://urokinfo.com.ua%s): `%s`" % (KINDS.get(k, k), p, p, (m or "").replace("`", "'"))
        line += "\n  %d раз(и), %s–%s; %s%s" % (g["n"], hm(g["t0"]), hm(g["t1"]), ", ".join(sorted(g["b"]))[:120],
                                             "; з них на телефоні: %d" % phones if phones else "")
        if g["src"] and g["src"] != p + ":0":
            line += "\n  файл: `%s`" % g["src"]
        if g["st"]:
            line += "\n  стек: `%s`" % g["st"].replace("`", "'")[:200]
        out.append(line)
    if len(groups) > 25:
        out.append("- …і ще %d різних помилок." % (len(groups) - 25))
    out += ["", "Імен, кодів уроків і даних учнів тут немає: лише текст помилки, сторінка, браузер і ширина екрана."]
    return "\n".join(out)


def main():
    if "--file" in sys.argv:
        rows = json.load(open(sys.argv[sys.argv.index("--file") + 1], encoding="utf-8"))
        tok = None
    else:
        tok = token()
        since = alarm_issue.get_state("err", "last-ts")
        if since is None:
            since = int(time.time() * 1000) - int(3.5 * 3600 * 1000)
        try:
            rows = fetch_since(tok, since)
        except urllib.error.HTTPError as e:
            if e.code in (400, 401, 403):
                print("Firebase не дає читати err/ (код %d): правила бази ще не вставлені в консоль. Пропускаю." % e.code)
                return 0
            raise
    rows = {k: v for k, v in rows.items() if isinstance(v, dict)}
    if rows:
        groups = digest(rows)
        last = max(r.get("ts", 0) for r in rows.values())
        text = md(groups, len(rows))
        print(text)
        alarm_issue.raise_alarm("err", text, "<!-- last-ts:%d -->" % last)
    else:
        print("Нових помилок немає.")
    if tok:
        print("Видалено старих записів:", cleanup(tok))
    return 0


if __name__ == "__main__":
    sys.exit(main())
