#!/usr/bin/env python3
"""Галерея: сповіщення вчителю про нові роботи учнів на перевірці (GitHub Actions, halereia.yml, що 15 хвилин).

Сайт кладе поруч із роботою позначку без вмісту gal/c/<id> (site/gallery.js), учитель знімає її, коли погодить чи відхилить.
Скрипт анонімно читає лише ключі gal/c (shallow) і:
  - є нові роботи → Issue «🖼 Нові роботи учнів чекають на перевірку» (або коментар у відкритому), призначене власнику:
    GitHub надсилає лист і сповіщення в GitHub Mobile, у тексті посилання, що відкриває перевірку на телефоні;
  - черга порожня → Issue закривається.
Останній бачений ключ зберігається в тілі Issue (ключі Firebase ростуть із часом).

Запуск: python3 tools/gal_notify.py                — справжня база
        python3 tools/gal_notify.py --ids a,b,c    — тест без бази (без GITHUB_TOKEN лише друкує)
        python3 tools/gal_notify.py --test         — пробне сповіщення: окреме Issue, яке одразу закривається"""
import os, re, sys, urllib.request, urllib.error
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import alarm_issue
from err_digest import http, token, DB

LABEL = "галерея"
TITLE = "🖼 Нові роботи учнів чекають на перевірку"
MARK = "<!-- gal-notify -->"
URL = "https://urokinfo.com.ua/galereia/#perevirka"


def plural(n, a, b, c):
    n = abs(n) % 100
    m = n % 10
    return c if 10 < n < 20 else b if 1 < m < 5 else a if m == 1 else c


def robit(n):
    return "%d %s" % (n, plural(n, "робота", "роботи", "робіт"))


def pending_ids():
    tok = token()
    return sorted((http(DB + "gal/c.json?shallow=true&auth=" + tok) or {}).keys())


def find_open():
    R = alarm_issue.repo()
    for i in alarm_issue._req("GET", R + "/issues?labels=%s&state=open&per_page=20" % urllib.request.quote(LABEL)) or []:
        if MARK in (i.get("body") or ""):
            return i
    return None


def last_seen(issue):
    m = re.search(r"<!-- gal-last:([\w-]+) -->", (issue or {}).get("body") or "")
    return m.group(1) if m else ""


def owner():
    return os.environ.get("GITHUB_REPOSITORY_OWNER") or os.environ["GITHUB_REPOSITORY"].split("/")[0]


def test():
    R = alarm_issue.repo()
    i = alarm_issue._req("POST", R + "/issues", {"title": "🧪 Галерея: пробне сповіщення", "assignees": [owner()],
        "body": "@%s, так виглядатиме сповіщення про нову роботу учня. Робити нічого не треба.\n\nПеревірка робіт: %s" % (owner(), URL)})
    alarm_issue._req("PATCH", R + "/issues/%d" % i["number"], {"state": "closed", "state_reason": "completed"})
    print("Пробне сповіщення: Issue", i["number"])


def main():
    if "--test" in sys.argv:
        return test()
    if "--ids" in sys.argv:
        ids = sorted(x for x in sys.argv[sys.argv.index("--ids") + 1].split(",") if x)
    else:
        try:
            ids = pending_ids()
        except urllib.error.HTTPError as e:
            # поки нових правил (gal/c) немає в консолі Firebase, читання відхиляється: попереджаємо в журналі запуску
            print("::warning title=Галерея::Сповіщення про нові роботи не працюють: gal/c недоступне (%s). Вставте tools/firebase-rules/database.rules.json у консоль Firebase." % e.code)
            return
    if not alarm_issue.enabled():
        print("[без GITHUB_TOKEN] на перевірці:", len(ids), ids[-3:])
        return
    R = alarm_issue.repo()
    cur = find_open()
    if not ids:
        if cur:
            alarm_issue._req("POST", R + "/issues/%d/comments" % cur["number"], {"body": "✅ Усі роботи перевірено, черга порожня. Закриваю."})
            alarm_issue._req("PATCH", R + "/issues/%d" % cur["number"], {"state": "closed", "state_reason": "completed"})
        print("Черга порожня")
        return
    last = last_seen(cur)
    new = [i for i in ids if i > last]
    if not new:
        print("Нових немає, на перевірці:", len(ids))
        return
    text = "@%s, нових: **%s**. Усього на перевірці: %s.\n\n🛡 Відкрити перевірку на учительському комп'ютері: %s" % (owner(), robit(len(new)), robit(len(ids)), URL)
    state = "<!-- gal-last:%s -->" % ids[-1]
    if cur:
        alarm_issue._req("POST", R + "/issues/%d/comments" % cur["number"], {"body": text})
        body = re.sub(r"<!-- gal-last:[\w-]+ -->", state, cur.get("body") or "")
        alarm_issue._req("PATCH", R + "/issues/%d" % cur["number"], {"body": body})
    else:
        try:
            alarm_issue._req("GET", R + "/labels/" + urllib.request.quote(LABEL))
        except Exception:
            alarm_issue._req("POST", R + "/labels", {"name": LABEL, "color": "7048e8", "description": "Нові роботи учнів у галереї чекають на перевірку"})
        body = text + "\n\n_Нові роботи додаються коментарями сюди. Коли черга спорожніє, Issue закриється само (`tools/gal_notify.py`)._\n\n" + MARK + "\n" + state
        alarm_issue._req("POST", R + "/issues", {"title": TITLE, "body": body, "labels": [LABEL], "assignees": [owner()]})
    print("Сповіщено:", len(new), "нових з", len(ids))


if __name__ == "__main__":
    main()
