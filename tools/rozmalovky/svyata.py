# Набір «Свята з Хвостатою командою» — святкові розмальовки для Барвинки (18.12.2026)
import math, sys
sys.path.insert(0, __import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from draw import *

PAGES = []
GY = 2700


def sit(p, key, x, s, **kw):
    puppy(p, key, x, GY - 225 * s, s, **kw)


def pg(fn):
    PAGES.append(fn)
    return fn


def snow_sky(p, pts, r=34):
    for (x, y) in pts:
        snowflake(p, x, y, r)


def vertep_star(p, x, y, s=1.0):
    """Різдвяна зірка колядників на палиці."""
    p.g(x, y, s)
    p.capsule('M 0 0 L 0 420', 22)
    star(p, 0, -10, 150)
    p.circ(0, -10, 54, w=p.ld())
    for i in range(8):
        a = i * math.pi / 4
        p.line('M %s %s L %s %s' % (f(math.cos(a) * 60), f(-10 + math.sin(a) * 60), f(math.cos(a) * 92), f(-10 + math.sin(a) * 92)), w=p.ld(0.8))
    for (rx, ry) in ((-60, 150), (60, 160)):
        p.line('M 0 140 Q %d %d %d %d' % (rx * 0.5, ry, rx, ry + 60), w=p.ld(0.8))
    p.end()


def basket(p, x, y, s=1.0):
    p.g(x, y, s)
    p.path('M -230 -120 Q -250 -300 0 -310 Q 250 -300 230 -120', fill='none', w=p.lw(1.6))
    p.path('M -210 -110 Q 0 -150 210 -110')
    p.path('M -250 -130 L 250 -130 L 200 60 Q 0 90 -200 60 Z')
    for yy in (-80, -30, 20):
        p.line('M -230 %d Q 0 %d 225 %d' % (yy, yy + 26, yy), w=p.ld(0.7))
    for xx in range(-160, 200, 80):
        p.line('M %d -130 L %d 70' % (xx, xx * 0.85), w=p.ld(0.6))
    p.end()


def pysanka(p, x, y, rx, ry, rot=0, kind=0):
    p.ell(x, y, rx, ry, rot=rot)
    p.g(x, y, 1.0, rot=rot)
    if kind == 0:
        p.line('M %s 0 L %s 0' % (f(-rx), f(rx)), w=p.ld(0.8))
        d = 'M %s 0' % f(-rx * 0.9)
        n = 6
        for i in range(n):
            x0 = -rx * 0.9 + i * rx * 1.8 / n
            d += ' L %s %s L %s 0' % (f(x0 + rx * 0.9 / n), f(-ry * 0.22), f(x0 + rx * 1.8 / n))
        p.line(d, w=p.ld(0.8))
        p.line('M %s %s Q 0 %s %s %s' % (f(-rx * 0.8), f(ry * 0.45), f(ry * 0.55), f(rx * 0.8), f(ry * 0.45)), w=p.ld(0.8))
    elif kind == 1:
        for yy in (-0.45, 0.0, 0.45):
            w_ = rx * math.sqrt(max(0.0, 1 - yy * yy))
            p.line('M %s %s L %s %s' % (f(-w_), f(ry * yy), f(w_), f(ry * yy)), w=p.ld(0.8))
        for (dx, dy) in ((-0.4, -0.22), (0, -0.22), (0.4, -0.22), (-0.4, 0.22), (0, 0.22), (0.4, 0.22)):
            p.circ(rx * dx, ry * dy, min(rx, ry) * 0.08, w=p.ld(0.7))
    else:
        star(p, 0, 0, min(rx, ry) * 0.5, w=p.ld(0.8))
        p.line('M 0 %s L 0 %s M 0 %s L 0 %s' % (f(-ry), f(-ry * 0.55), f(ry * 0.55), f(ry)), w=p.ld(0.8))
    p.end()


def cherry_tree(p, x, y, s=1.0):
    p.g(x, y, s)
    p.path('M -24 0 Q -18 -140 -30 -220 L 26 -220 Q 18 -120 30 0 Z')
    p.line('M -10 -190 Q -70 -240 -110 -300 M 10 -200 Q 70 -250 120 -290')
    p.path('M -200 -260 Q -240 -340 -160 -380 Q -150 -470 -40 -460 Q 20 -520 100 -460 Q 210 -470 200 -370 Q 250 -300 180 -250 Q 120 -200 40 -230 Q -20 -200 -80 -230 Q -150 -200 -200 -260 Z')
    for (cx, cy) in ((-120, -320), (-40, -400), (60, -360), (140, -310), (-160, -270), (20, -280), (110, -420)):
        p.circ(cx, cy, 14, w=p.ld(0.7))
        p.circ(cx + 22, cy + 6, 14, w=p.ld(0.7))
        p.line('M %d %d Q %d %d %d %d' % (cx, cy - 14, cx + 8, cy - 40, cx + 22, cy - 8), w=p.ld(0.6))
    p.end()


def flag(p, x, y, s=1.0):
    """Прапор на древку: дві смуги для розфарбування."""
    p.g(x, y, s)
    p.capsule('M 0 0 L 0 -640', 20)
    p.circ(0, -650, 20)
    p.path('M 10 -620 Q 160 -680 320 -620 Q 470 -560 600 -610 L 600 -380 Q 470 -330 320 -390 Q 160 -450 10 -390 Z')
    p.line('M 10 -505 Q 160 -565 320 -505 Q 470 -445 600 -495', w=p.lw())
    p.end()


def shield(p, x, y, s=1.0):
    p.g(x, y, s)
    p.path('M 0 -200 Q 110 -150 170 -170 Q 180 40 0 160 Q -180 40 -170 -170 Q -110 -150 0 -200 Z')
    p.path('M 0 -150 Q 80 -112 126 -126 Q 132 22 0 112 Q -132 22 -126 -126 Q -80 -112 0 -150 Z', w=p.ld())
    heart(p, 0, -10, 1.7)
    p.end()


def sunflower(p, x, y, s=1.0):
    p.g(x, y, s)
    p.capsule('M 0 0 Q -8 -120 0 -240', 16)
    p.path('M 0 -110 Q 60 -150 80 -110 Q 50 -86 0 -110 Z', w=p.ld())
    for i in range(14):
        a = i * math.pi / 7
        p.ell(math.cos(a) * 70, -300 + math.sin(a) * 70, 34, 16, rot=math.degrees(a), w=p.ld())
    p.circ(0, -300, 52, w=p.ld())
    for (dx, dy) in ((-18, -14), (16, -18), (0, 8), (-20, 18), (22, 14)):
        p.dot(dx, -300 + dy, 5)
    p.end()


def backpack(p, x, y, s=1.0):
    p.g(x, y, s)
    p.capsule('M -60 -260 Q 0 -330 60 -260', 18)
    p.rect(-130, -260, 260, 300, 50)
    p.rect(-90, -120, 180, 130, 30, w=p.ld())
    p.line('M -90 -70 L 90 -70', w=p.ld(0.8))
    star(p, 0, -190, 34, w=p.ld())
    p.end()


def school_bell(p, x, y, s=1.0):
    p.g(x, y, s)
    p.path('M -70 40 Q -70 -90 0 -100 Q 70 -90 70 40 L 90 70 L -90 70 Z')
    p.circ(0, 90, 18, w=p.ld())
    p.capsule('M 0 -100 L 0 -150', 20)
    p.line('M 30 -60 Q 40 -20 40 30', w=p.ld(0.7))
    p.end()


def school(p, x, y, s=1.0):
    p.g(x, y, s)
    p.rect(-420, -420, 840, 420)
    p.path('M -460 -410 L 0 -600 L 460 -410 Z')
    p.circ(0, -490, 50, w=p.ld())
    p.line('M 0 -490 L 0 -520 M 0 -490 L 22 -480', w=p.ld(0.8))
    p.rect(-70, -220, 140, 220, 20)
    for xx in (-350, -220, 140, 270):
        for yy in (-360, -220):
            p.rect(xx, yy, 80, 90, 8, w=p.ld())
            p.line('M %d %d L %d %d' % (xx + 40, yy, xx + 40, yy + 90), w=p.ld(0.7))
    p.rect(-200, -330, 400, 70, 16, w=p.ld())
    p.end()


def firework(p, x, y, r=150):
    d = ''
    for i in range(12):
        a = i * math.pi / 6
        d += 'M %s %s L %s %s ' % (f(x + math.cos(a) * r * 0.25), f(y + math.sin(a) * r * 0.25), f(x + math.cos(a) * r), f(y + math.sin(a) * r))
    p.line(d, w=p.ld())
    for i in range(12):
        a = i * math.pi / 6 + math.pi / 12
        p.circ(x + math.cos(a) * r * 0.75, y + math.sin(a) * r * 0.75, 9, w=p.ld(0.7))


def big_heart(p, x, y, s=1.0):
    p.g(x, y, s)
    p.path('M 0 300 Q -480 0 -380 -230 Q -260 -460 0 -250 Q 260 -460 380 -230 Q 480 0 0 300 Z', w=p.lw(1.2))
    p.path('M 0 220 Q -370 -10 -300 -190 Q -210 -360 0 -180 Q 210 -360 300 -190 Q 370 -10 0 220 Z', w=p.ld())
    p.end()


# ----------------------------------------------------------------- сторінки
@pg
def ny_card():
    p = page('З Новим роком!', 'Листівка для рідних: розфарбуй і подаруй.')
    p.rect(220, 420, 1660, 1100, 60, w=p.lw())
    p.rect(270, 470, 1560, 1000, 40, w=p.ld())
    p.text(1050, 860, 'З Новим', 190)
    p.text(1050, 1090, 'роком!', 190)
    for (x, y, r) in ((400, 600, 40), (1700, 620, 46), (420, 1330, 34), (1680, 1320, 40), (1050, 1350, 30)):
        star(p, x, y, r)
    gift(p, 520, GY, 1.5)
    gift(p, 1580, GY, 1.3)
    sit(p, 'kuzia', 1050, 1.9, hat_kind='santa', pose='wave', mood='happy')
    snow_sky(p, ((300, 1700), (1800, 1750), (650, 1900), (1450, 1880)), 34)
    ground(p, GY, hill=False)
    return p


@pg
def ny_fireworks():
    p = page('Новорічний феєрверк', 'Бублик і Мишко рахують: три, два, один!')
    moon(p, 1780, 520, 100)
    firework(p, 520, 700, 210)
    firework(p, 1200, 560, 170)
    firework(p, 1500, 1000, 150)
    firework(p, 820, 1150, 120)
    house(p, 460, 2100, 1.4)
    house(p, 1640, 2100, 1.2)
    pine(p, 1060, 2100, 1.6, snow=True)
    sit(p, 'bublyk', 650, 1.7, hat_kind='beanie', mood='open', look=(0, -1))
    sit(p, 'myshko', 1450, 1.7, hat_kind='santa', mood='happy', look=(0, -1))
    ground(p, GY, hill=False)
    return p


@pg
def koliada():
    p = page('Колядуємо!', 'Зірка несе різдвяну зірку, а друзі співають колядку.')
    moon(p, 300, 500, 90)
    for (x, y, r) in ((700, 520, 30), (1300, 460, 26), (1800, 600, 34), (1550, 900, 24)):
        star(p, x, y, r)
    house(p, 1560, 1900, 1.9)
    pine(p, 420, 1980, 1.6, snow=True)
    vertep_star(p, 980, 1180, 1.25)
    sit(p, 'zirka', 840, 1.75, hat_kind='beanie', pose='wave', mood='open')
    sit(p, 'sonia', 1320, 1.5, hat_kind='none', mood='open')
    sit(p, 'taras', 1760, 1.4, hat_kind='beanie', mood='happy')
    snow_sky(p, ((200, 1200), (1950, 1300), (560, 1500)), 30)
    ground(p, GY, hill=False)
    return p


@pg
def xmas_star():
    p = page('Різдвяна зірка', 'Велика зірка з візерунком — розфарбуй кожен промінь по-своєму.')
    cx, cy = 1050, 1450
    star(p, cx, cy, 820)
    star(p, cx, cy, 560, w=p.ld())
    star(p, cx, cy, 300, w=p.ld())
    p.circ(cx, cy, 130, w=p.ld())
    for i in range(10):
        a = -math.pi / 2 + i * math.pi / 5
        rr = 690 if i % 2 == 0 else 250
        p.circ(cx + math.cos(a) * rr, cy + math.sin(a) * rr, 34 if i % 2 == 0 else 22, w=p.ld())
    for i in range(5):
        a = -math.pi / 2 + i * 2 * math.pi / 5
        heart(p, cx + math.cos(a) * 440, cy + math.sin(a) * 440, 1.1)
    for (x, y) in ((260, 2500), (1840, 2500), (260, 520), (1840, 520)):
        snowflake(p, x, y, 44)
    return p


@pg
def mykolai():
    p = page('До Дня святого Миколая', 'Кузя спить, а під подушкою вже чекає подарунок.')
    p.rect(1250, 440, 640, 660, 30)
    p.line('M 1570 440 L 1570 1100 M 1250 770 L 1890 770', w=p.lw(0.8))
    moon(p, 1420, 600, 80)
    for (x, y, r) in ((1730, 560, 30), (1760, 920, 24), (1400, 950, 26)):
        star(p, x, y, r)
    for (x, y, r) in ((260, 560, 34), (640, 700, 26), (420, 1000, 30), (980, 560, 24)):
        star(p, x, y, r)
    p.text(820, 1650, 'Z', 100, outline=True)
    p.text(920, 1550, 'z', 80, outline=True)
    sc = 2.1
    x, y = 520, 1900
    bed_cushion(p, x + 150 * sc, y + 205 * sc + 50, 1100)
    gift(p, x + 150 * sc + 400, y + 205 * sc + 20, 0.75)
    puppy(p, 'kuzia', x, y, sc, pose='lie', mood='sleep', hat_kind='sleep', bandana=False)
    sit(p, 'sonia', 1700, 1.3, hat_kind='none', mood='smile', flip=True)
    gift(p, 1350, GY, 0.9)
    ground(p, GY, hill=False)
    return p


@pg
def pysanka_big():
    p = page('Писанка', 'Розфарбуй смужки, зірки й хвильки — так, як на справжній писанці.')
    cx, cy, rx, ry = 1050, 1450, 620, 860
    p.ell(cx, cy, rx, ry, w=p.lw(1.2))
    for yy in (-560, -260, 60, 380, 640):
        w_ = rx * math.sqrt(max(0.0, 1 - (yy / ry) ** 2))
        p.line('M %s %s Q %s %s %s %s' % (f(cx - w_), f(cy + yy), f(cx), f(cy + yy + 40), f(cx + w_), f(cy + yy)), w=p.lw(0.8))
    # пояс зубців
    w1 = rx * math.sqrt(1 - (-260 / ry) ** 2)
    d = 'M %s %s' % (f(cx - w1 + 20), f(cy - 240))
    n = 9
    for i in range(n):
        x0 = cx - w1 + 20 + i * (2 * w1 - 40) / n
        d += ' L %s %s L %s %s' % (f(x0 + (w1 - 20) / n), f(cy - 120), f(x0 + (2 * w1 - 40) / n), f(cy - 240))
    p.line(d, w=p.ld())
    for i in range(5):
        star(p, cx - 360 + i * 180, cy + 220, 60, w=p.ld())
    for i in range(6):
        p.circ(cx - 380 + i * 152, cy + 510, 34, w=p.ld())
    for i in range(4):
        p.circ(cx - 210 + i * 140, cy - 420, 40, w=p.ld())
        p.circ(cx - 210 + i * 140, cy - 420, 14, w=p.ld(0.7))
    p.line('M %s %s Q %s %s %s %s' % (f(cx - 140), f(cy + 720), f(cx), f(cy + 790), f(cx + 140), f(cy + 720)), w=p.ld())
    for (x, y) in ((260, 600), (1840, 620), (280, 2400), (1820, 2420)):
        flower(p, x, y, 1.4)
    return p


@pg
def easter_basket():
    p = page('Великодній кошик', 'Лора й Мишко несуть писанки, а зайчик допомагає.')
    sun(p, 1780, 560, 90)
    cloud(p, 420, 560, 1.1)
    basket(p, 1050, 2180, 1.6)
    pysanka(p, 820, 1820, 110, 150, -15, 0)
    pysanka(p, 1060, 1780, 120, 160, 0, 1)
    pysanka(p, 1300, 1820, 110, 150, 15, 2)
    sit(p, 'lora', 380, 1.6, hat_kind='none', pose='wave', mood='happy')
    sit(p, 'myshko', 1730, 1.55, hat_kind='none', mood='open')
    bunny(p, 1330, GY - 160, 1.2, bandage=False)
    for x in (300, 700, 1300, 1850):
        flower(p, x, GY + 20, 1.3)
    ground(p, GY, hill=False)
    return p


@pg
def sadok():
    p = page('Садок вишневий коло хати', 'Шевченкові дні: друзі читають вірші біля хати.')
    moon(p, 1760, 560, 90)
    for (x, y, r) in ((1450, 520, 24), (1900, 820, 20), (1200, 700, 18)):
        star(p, x, y, r)
    house(p, 650, 1900, 2.0)
    cherry_tree(p, 1500, 1960, 1.9)
    p.g(1050, GY - 40, 1.0)
    p.path('M -230 -170 Q -120 -210 0 -170 Q 120 -210 230 -170 L 230 20 Q 120 -20 0 20 Q -120 -20 -230 20 Z')
    p.line('M 0 -170 L 0 20', w=p.ld())
    for yy in (-120, -80, -40):
        p.line('M -200 %d L -40 %d M 40 %d L 200 %d' % (yy, yy, yy, yy), w=p.ld(0.6))
    p.end()
    sit(p, 'zirka', 400, 1.4, hat_kind='none', mood='open')
    sit(p, 'taras', 1700, 1.4, hat_kind='none', mood='happy')
    ground(p, GY, hill=False)
    for x in (700, 1350):
        grass(p, x, GY + 20, 1.4)
    return p


@pg
def defenders():
    p = page('Дякуємо захисникам!', 'Тарас і Бублик з прапором і щитом. Розфарбуй прапор.')
    sun(p, 300, 560, 90)
    cloud(p, 1500, 520, 1.1)
    flag(p, 820, 1950, 1.6)
    shield(p, 1560, 1500, 1.3)
    sit(p, 'taras', 620, 1.7, hat_kind='hard', mood='happy')
    sit(p, 'bublyk', 1520, 1.7, hat_kind='fire', pose='wave', mood='happy')
    for x in (230, 1060, 1900):
        sunflower(p, x, GY + 20, 1.15)
    ground(p, GY, hill=False)
    return p


@pg
def mom_day():
    p = page('Мамі — найкращий букет', 'День матері: Зірка дарує квіти й серце.')
    for i, x in enumerate((430, 550, 670, 790, 910)):
        flower(p, x, 1500 + (i % 2) * 40, 3.0)
    p.path('M 510 1500 L 890 1500 L 770 1840 L 630 1840 Z')
    p.path('M 630 1640 Q 700 1580 770 1640 Q 730 1700 700 1680 Q 670 1700 630 1640 Z', w=p.ld())
    balloon(p, 1650, 820, 2.0)
    heart(p, 1650, 800, 2.2)
    sit(p, 'zirka', 1350, 1.8, hat_kind='none', mood='happy', pose='wave')
    for (x, y) in ((300, 700), (1000, 600), (1200, 1000)):
        heart(p, x, y, 1.6)
    ground(p, GY, hill=False)
    for x in (300, 1800):
        flower(p, x, GY + 20, 1.5)
    return p


@pg
def school_day():
    p = page('Привіт, школо!', 'Кузя з новим рюкзаком іде на перший урок.')
    sun(p, 1820, 520, 80)
    school(p, 1050, 1650, 1.45)
    balloon(p, 300, 1050, 1.6)
    balloon(p, 460, 1150, 1.3)
    sit(p, 'kuzia', 760, 1.7, hat_kind='cap', pose='wave', mood='happy')
    backpack(p, 1180, GY - 40, 1.05)
    school_bell(p, 1650, GY - 140, 1.5)
    ground(p, GY, hill=False)
    for x in (300, 1900):
        flower(p, x, GY + 20, 1.4)
    return p


@pg
def valentine():
    p = page('Валентинка для друга', 'Напиши в серці ім’я друга й розфарбуй.')
    big_heart(p, 1050, 1300, 1.7)
    for (x, y, s) in ((300, 600, 1.4), (1800, 640, 1.6), (260, 1900, 1.2), (1840, 1950, 1.4)):
        heart(p, x, y, s)
    sit(p, 'sonia', 620, 1.6, hat_kind='none', mood='happy')
    sit(p, 'myshko', 1480, 1.6, hat_kind='none', mood='happy', pose='wave')
    heart(p, 1050, GY - 220, 2.2)
    ground(p, GY, hill=False)
    return p
