#!/usr/bin/env python3
"""Запасний малювальник картинок для соцмереж (той самий макет, що tools/og_images.js), коли Playwright
із Chromium недоступний. Бере /tmp/og_todo.json від tools/og_pages.py і малює відсутні /media/og/<key>.png
через Pillow зі шрифтами сайту (woff2 → ttf через fontTools у /tmp).
Порядок: python3 tools/og_pages.py → python3 tools/og_images_pil.py → python3 tools/og_pages.py.
Потрібно: pip install pillow fonttools brotli.
"""
import json, os
from fontTools.ttLib import TTFont
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "media/og")
FD = os.path.join(ROOT, "site/fonts")
W, H, S = 1200, 630, 2  # малюємо вдвічі більше й зменшуємо для гладких країв


def ttf(name):
    dst = f"/tmp/ogfont-{name}.ttf"
    if not os.path.exists(dst):
        f = TTFont(os.path.join(FD, name + ".woff2")); f.flavor = None; f.save(dst)
    cmap = set(TTFont(dst).getBestCmap().keys())
    return dst, cmap


class Mixed:
    """Шрифт із двох підмножин (кирилиця + латиниця/цифри)."""
    def __init__(self, fam, w, size):
        self.parts = []
        for sub in ("cyrillic", "latin"):
            p, cm = ttf(f"{fam}-{sub}-{w}-normal")
            self.parts.append((ImageFont.truetype(p, size), cm))

    def font(self, ch):
        for f, cm in self.parts:
            if ord(ch) in cm:
                return f
        return self.parts[-1][0]

    def width(self, s):
        return sum(self.font(c).getlength(c) for c in s)

    def draw(self, d, xy, s, fill):
        x, y = xy
        for c in s:
            f = self.font(c); d.text((x, y), c, font=f, fill=fill); x += f.getlength(c)


def hexrgb(h):
    h = h.lstrip("#"); return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))


def mix(c, a, bg=(255, 255, 255)):
    return tuple(round(c[i] * a + bg[i] * (1 - a)) for i in range(3))


def wrap(fnt, text, maxw):
    lines, cur = [], ""
    for w in text.split():
        t = (cur + " " + w).strip()
        if fnt.width(t) <= maxw or not cur:
            cur = t
        else:
            lines.append(cur); cur = w
    if cur:
        lines.append(cur)
    return lines


def bulbyk(d, cx, cy, sc):
    k = lambda v: v * sc
    ink = (24, 32, 47)
    d.ellipse([cx + k(5), cy + k(9), cx + k(35), cy + k(37)], fill=(224, 49, 49), outline=ink, width=max(2, int(k(1.6))))
    d.line([cx + k(20), cy + k(9), cx + k(20), cy + k(37)], fill=ink, width=max(2, int(k(1.6))))
    for x, y, r, col in [(20, 10, 7, ink), (17.5, 9, 2, (255, 255, 255)), (22.5, 9, 2, (255, 255, 255)),
                         (12, 20, 2.6, ink), (28, 20, 2.6, ink), (13, 29, 2.2, ink), (27, 29, 2.2, ink)]:
        d.ellipse([cx + k(x - r), cy + k(y - r), cx + k(x + r), cy + k(y + r)], fill=col)


def draw(it, path):
    c, ct = hexrgb(it["c"]), hexrgb(it["ct"])
    img = Image.new("RGB", (W * S, H * S), (244, 246, 251)); d = ImageDraw.Draw(img)
    x0, y0, x1, y1 = 48 * S, 44 * S, (W - 48) * S, (H - 58) * S
    d.rounded_rectangle([x0, y0 + 12 * S, x1, y1 + 12 * S], 28 * S, fill=(223, 228, 238))
    d.rounded_rectangle([x0, y0, x1, y0 + 70 * S], 28 * S, fill=c)
    d.rounded_rectangle([x0, y0 + 18 * S, x1, y1], 28 * S, fill=(255, 255, 255), outline=(223, 228, 238), width=2 * S,
                        corners=(False, False, True, True))
    d.rectangle([x0 + 2 * S, y0 + 18 * S, x1 - 2 * S, y0 + 30 * S], fill=(255, 255, 255))
    # бирка
    tag = Mixed("nunito", 800, 30 * S); sub = it.get("sub") or "Інформатика"
    tx, ty = x0 + 56 * S, y0 + 18 * S + 42 * S
    tw = tag.width(sub)
    d.rounded_rectangle([tx, ty, tx + tw + 44 * S, ty + 50 * S], 25 * S, fill=mix(c, .14))
    tag.draw(d, (tx + 22 * S, ty + 4 * S), sub, ct)
    # заголовок
    fs = 66
    while True:
        tf = Mixed("unbounded", 800, fs * S)
        lines = wrap(tf, it["title"], 820 * S)
        lh = int(fs * 1.12 * S)
        if len(lines) * lh <= 300 * S or fs <= 38:
            break
        fs -= 4
    y = ty + 50 * S + 26 * S
    for ln in lines:
        tf.draw(d, (tx, y), ln, (24, 32, 47)); y += lh
    # Бульбик
    bimg = Image.new("RGBA", (150 * S, 150 * S), (0, 0, 0, 0)); bulbyk(ImageDraw.Draw(bimg), 0, 0, 150 * S / 40)
    bimg = bimg.rotate(-8, resample=Image.BICUBIC, expand=True)
    img.paste(bimg, (x1 - 46 * S - bimg.width, y0 + 18 * S + 150 * S - 10 * S), bimg)
    # підвал
    fy = y1 - 30 * S - 36 * S
    d.ellipse([tx, fy + 14 * S, tx + 14 * S, fy + 28 * S], fill=c)
    fb = Mixed("unbounded", 700, 28 * S); fn = Mixed("nunito", 800, 28 * S)
    fb.draw(d, (tx + 28 * S, fy), "urokinfo.com.ua", (24, 32, 47))
    fn.draw(d, (tx + 28 * S + fb.width("urokinfo.com.ua") + 14 * S, fy + 2 * S), "· інтерактивні уроки інформатики", (91, 101, 120))
    img.resize((W, H), Image.LANCZOS).save(path, "PNG", optimize=True)


def main():
    todo = json.load(open("/tmp/og_todo.json", encoding="utf-8"))
    os.makedirs(OUT, exist_ok=True); n = 0
    for it in todo:
        p = os.path.join(OUT, it["key"] + ".png")
        if os.path.exists(p):
            continue
        draw(it, p); n += 1
    print("og_images_pil:", n, "нових")


if __name__ == "__main__":
    main()
