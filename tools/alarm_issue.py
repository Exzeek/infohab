#!/usr/bin/env python3
"""Сигналізація поломок: сповіщення автору через GitHub Issue (GitHub сам надсилає лист власнику репозиторію).

Одна відкрита «тривога» на кожен вид (live — живий сайт, err — помилки в браузерах, test — перевірка самої сигналізації):
  - перша поломка → нове Issue з міткою «сигналізація», призначене власнику репозиторію (лист «assigned»);
  - поки Issue відкрите, нові поломки → коментар у ньому (знову лист), а не нове Issue;
  - live: перевірка знову пройшла → коментар «✅ усе знову працює» і Issue закривається.

Запуск у GitHub Actions (потрібні GITHUB_TOKEN з issues: write і GITHUB_REPOSITORY):
  python3 tools/alarm_issue.py live fail report.md
  python3 tools/alarm_issue.py live ok
Без GITHUB_TOKEN (локально) лише друкує, що надіслало б."""
import json, os, sys, urllib.request, urllib.error

API = "https://api.github.com"
LABEL = "сигналізація"
TITLES = {
    "live": "🚨 Сайт urokinfo: щось зламалось",
    "err": "🐞 Помилки на сайті в браузерах учнів і вчителів",
    "test": "🧪 Перевірка сигналізації (тест, можна закрити)",
}


def _req(method, path, body=None):
    tok = os.environ.get("GITHUB_TOKEN")
    data = json.dumps(body).encode() if body is not None else None
    r = urllib.request.Request(API + path, data=data, method=method, headers={
        "Authorization": "Bearer " + tok, "Accept": "application/vnd.github+json",
        "X-GitHub-Api-Version": "2022-11-28", "User-Agent": "urokinfo-alarm"})
    try:
        with urllib.request.urlopen(r, timeout=30) as resp:
            t = resp.read()
            return json.loads(t) if t else None
    except urllib.error.HTTPError as e:
        print("GitHub API", method, path, e.code, e.read()[:300], file=sys.stderr)
        raise


def enabled():
    return bool(os.environ.get("GITHUB_TOKEN") and os.environ.get("GITHUB_REPOSITORY"))


def repo():
    return "/repos/" + os.environ["GITHUB_REPOSITORY"]


def marker(kind):
    return "<!-- alarm:%s -->" % kind


def find(kind, state="open"):
    """Остання тривога цього виду (open або all)."""
    issues = _req("GET", repo() + "/issues?labels=%s&state=%s&per_page=50" % (urllib.request.quote(LABEL), state)) or []
    for i in issues:
        if marker(kind) in (i.get("body") or ""):
            return i
    return None


def ensure_label():
    try:
        _req("GET", repo() + "/labels/" + urllib.request.quote(LABEL))
    except urllib.error.HTTPError as e:
        if e.code == 404:
            _req("POST", repo() + "/labels", {"name": LABEL, "color": "d93f0b", "description": "Автоматичні сповіщення про поломки сайту"})


def run_url():
    s, r, i = os.environ.get("GITHUB_SERVER_URL"), os.environ.get("GITHUB_REPOSITORY"), os.environ.get("GITHUB_RUN_ID")
    return "%s/%s/actions/runs/%s" % (s, r, i) if s and r and i else ""


def raise_alarm(kind, text, state_line=""):
    """Поломка: нове Issue або коментар у відкритому. Повертає номер Issue."""
    if not enabled():
        print("[без GITHUB_TOKEN] тривога", kind, "\n" + text)
        return None
    ensure_label()
    link = run_url()
    if link:
        text += "\n\nПодробиці й скриншоти: " + link
    cur = find(kind)
    if cur:
        _req("POST", repo() + "/issues/%d/comments" % cur["number"], {"body": text})
        if state_line:
            set_state(cur, state_line)
        return cur["number"]
    owner = os.environ.get("GITHUB_REPOSITORY_OWNER") or os.environ["GITHUB_REPOSITORY"].split("/")[0]
    body = text + "\n\n" + marker(kind) + ("\n" + state_line if state_line else "")
    body += "\n\n_Це повідомлення надіслала сигналізація поломок (`.github/workflows/alarm.yml`). Нові поломки додаються коментарями сюди, поки Issue відкрите._"
    i = _req("POST", repo() + "/issues", {"title": TITLES[kind], "body": body, "labels": [LABEL], "assignees": [owner]})
    return i["number"]


def all_clear(kind, text):
    """Перевірка пройшла: якщо тривога відкрита — коментар і закрити."""
    if not enabled():
        print("[без GITHUB_TOKEN] усе гаразд", kind)
        return
    cur = find(kind)
    if cur:
        link = run_url()
        _req("POST", repo() + "/issues/%d/comments" % cur["number"], {"body": text + ("\n\n" + link if link else "")})
        _req("PATCH", repo() + "/issues/%d" % cur["number"], {"state": "closed", "state_reason": "completed"})


def get_state(kind, key):
    """Службове число з тіла останньої тривоги (напр. час останньої обробленої помилки)."""
    if not enabled():
        return None
    i = find(kind, "all")
    if not i:
        return None
    import re
    m = re.search(r"<!-- %s:(\d+) -->" % re.escape(key), i.get("body") or "")
    return int(m.group(1)) if m else None


def set_state(issue, line):
    import re
    body = issue.get("body") or ""
    key = re.match(r"<!-- ([\w-]+):", line).group(1)
    nb, n = re.subn(r"<!-- %s:\d+ -->" % re.escape(key), line, body)
    if not n:
        nb = body + "\n" + line
    if nb != body:
        _req("PATCH", repo() + "/issues/%d" % issue["number"], {"body": nb})


if __name__ == "__main__":
    kind, what = sys.argv[1], sys.argv[2]
    if what == "fail":
        txt = open(sys.argv[3], encoding="utf-8").read()
        n = raise_alarm(kind, txt)
        print("Тривога:", n)
    else:
        all_clear(kind, "✅ Повторна перевірка пройшла: усе знову працює. Закриваю.")
