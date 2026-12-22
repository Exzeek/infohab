#!/usr/bin/env python3
"""Картинки для соцмереж (SEO-аудит, 13.12.2026): кожна сторінка з sitemap отримує og:image зі своєю назвою
й кольором класу — /media/og/<ключ>.png. Самі картинки малює tools/og_images.js (Playwright, шрифти сайту),
лише для тих, яких ще немає. Порядок: python3 tools/og_pages.py → node tools/og_images.js → python3 tools/og_pages.py.
У rebuild.sh цей крок лише ставить посилання (браузер не потрібен): немає картинки — лишається загальна /site/og.png.
"""
import hashlib, html, json, os, re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
B = "https://urokinfo.com.ua"
OUT = os.path.join(ROOT, "media/og")
TODO = "/tmp/og_todo.json"
# колір класу (DESIGN.md, світла тема) і --c-text для підпису
CC = {2: ("#d98a00", "#9c6300"), 3: ("#1e8fd6", "#16679a"), 4: ("#7a4fd8", "#7a4fd8"), 5: ("#c2255c", "#c2255c"),
      6: ("#2f9e4f", "#227239"), 7: ("#364fc7", "#364fc7"), 8: ("#e0661b", "#a14913"), 9: ("#0f8a8a", "#0b6363"),
      10: ("#6741d9", "#6741d9"), 0: ("#2f5bea", "#2f5bea")}


def klass(title, rel):
    m = re.match(r"/(\d{1,2})(?:-11)?-klas/", rel)
    if m: return int(m.group(1))
    m = re.search(r"(\d{1,2})(?:–\d{1,2})?\s*клас", title)
    if m and int(m.group(1)) in CC: return int(m.group(1))
    return 0


def parts(title):
    t = re.sub(r"\s*[|·]\s*urokinfo(\.com\.ua)?\s*$", "", title).strip()
    t = re.sub(r"\s*—\s*urokinfo(\.com\.ua)?\s*$", "", t).strip()
    if " — " in t:
        main, sub = t.split(" — ", 1)
    else:
        main, sub = t, ""
    sub = sub.replace(" | ", " · ").strip()
    if sub: sub = sub[0].upper() + sub[1:]
    return main.strip(), sub


def squeeze():
    """Свіжі скриншоти (повнокольорові PNG) → палітра 32 кольори: ~20 КБ замість ~90 КБ."""
    try:
        from PIL import Image
    except ImportError:
        return
    for fn in os.listdir(OUT) if os.path.isdir(OUT) else []:
        f = os.path.join(OUT, fn)
        if re.fullmatch(r"[0-9a-f]{12}\.png", fn) and os.path.getsize(f) > 40000:
            im = Image.open(f).convert("RGB")
            im.quantize(colors=32, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE).save(f, optimize=True)


def main():
    squeeze()
    os.chdir(ROOT)
    urls = re.findall(r"<loc>https://urokinfo\.com\.ua(/[^<]*)</loc>", open("sitemap.xml", encoding="utf-8").read())
    todo, linked, generic, used = [], 0, 0, set()
    for rel in urls:
        f = rel.lstrip("/") + ("index.html" if rel.endswith("/") else "")
        if not f or f == "index.html":
            continue  # головна має власну фірмову картинку
        if not os.path.exists(f): continue
        s = open(f, encoding="utf-8").read(); o = s
        m = re.search(r"<title>([^<]*)</title>", s)
        if not m or "</head>" not in s: continue
        own = re.search(r'property="og:image" content="' + re.escape(B) + r'/media/og/([\w-]+)\.png"', s)
        if own and not re.fullmatch(r"[0-9a-f]{12}", own.group(1)) and os.path.exists(os.path.join(OUT, own.group(1) + ".png")):
            used.add(own.group(1)); linked += 1; continue  # намальована вручну картинка (напр. fririder.png): не замінюємо й не видаляємо
        main_t, sub = parts(html.unescape(m.group(1)).strip())
        k = klass(m.group(1), rel)
        key = hashlib.md5(f"{main_t}|{sub}|{k}".encode()).hexdigest()[:12]
        img = f"/media/og/{key}.png"
        have = os.path.exists(os.path.join(ROOT, img.lstrip("/"))); used.add(key)
        url = B + (img if have else "/site/og.png")
        if not have: todo.append(dict(key=key, title=main_t, sub=sub, c=CC[k][0], ct=CC[k][1], k=k))
        if re.search(r'property="og:image"', s):
            s = re.sub(r'(<meta property="og:image" content=")[^"]*(")', lambda mm: mm.group(1) + url + mm.group(2), s, count=1)
        else:
            s = s.replace("</head>", f'<meta property="og:image" content="{url}"><meta property="og:image:width" content="1200">'
                          f'<meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image"></head>', 1)
        if have: linked += 1
        else: generic += 1
        if s != o: open(f, "w", encoding="utf-8").write(s)
    used.update(t["key"] for t in todo)
    for fn in os.listdir(OUT) if os.path.isdir(OUT) else []:  # картинки сторінок, яких уже немає або що змінили назву
        if fn.endswith(".png") and fn[:-4] not in used: os.remove(os.path.join(OUT, fn))
    json.dump(todo, open(TODO, "w"), ensure_ascii=False)
    print(f"og_pages: власні картинки {linked}, загальна {generic}, до малювання {len(todo)} → {TODO}")


if __name__ == "__main__":
    main()
