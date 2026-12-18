# Генератор розмальовок «Хвостата команда» — контурні SVG-малюнки
import math

W, H = 2100, 2970
LW = 13      # головна лінія (одиниці сторінки, 10 од. = 1 мм)
LD = 8       # деталі
INK = '#111'


def f(v):
    return ('%.1f' % v).rstrip('0').rstrip('.')


class Pic:
    def __init__(self):
        self.out = []
        self.s = 1.0  # поточний масштаб групи

    # базові примітиви ---------------------------------------------------
    def lw(self, k=1.0):
        return f(LW * k / self.s)

    def ld(self, k=1.0):
        return f(LD * k / self.s)

    def add(self, x):
        self.out.append(x)

    def g(self, x, y, s, flip=False, rot=0):
        sx = -s if flip else s
        self.add('<g transform="translate(%s %s) rotate(%s) scale(%s %s)">' % (f(x), f(y), f(rot), f(sx), f(s)))
        self._stack = getattr(self, '_stack', []) + [self.s]
        self.s = self.s * s

    def end(self):
        self.add('</g>')
        self.s = self._stack.pop()

    def path(self, d, fill='#fff', w=None, extra=''):
        w = w or self.lw()
        self.add('<path d="%s" fill="%s" stroke="%s" stroke-width="%s" stroke-linejoin="round" stroke-linecap="round" %s/>' % (d, fill, INK, w, extra))

    def line(self, d, w=None):
        self.path(d, fill='none', w=w or self.ld())

    def ell(self, cx, cy, rx, ry, fill='#fff', w=None, rot=0):
        w = w or self.lw()
        t = ' transform="rotate(%s %s %s)"' % (f(rot), f(cx), f(cy)) if rot else ''
        self.add('<ellipse cx="%s" cy="%s" rx="%s" ry="%s" fill="%s" stroke="%s" stroke-width="%s"%s/>' % (f(cx), f(cy), f(rx), f(ry), fill, INK, w, t))

    def circ(self, cx, cy, r, fill='#fff', w=None):
        self.ell(cx, cy, r, r, fill, w)

    def dot(self, cx, cy, r):
        self.add('<circle cx="%s" cy="%s" r="%s" fill="%s"/>' % (f(cx), f(cy), f(r), INK))

    def rect(self, x, y, w_, h_, r=0, fill='#fff', w=None):
        w = w or self.lw()
        self.add('<rect x="%s" y="%s" width="%s" height="%s" rx="%s" fill="%s" stroke="%s" stroke-width="%s" stroke-linejoin="round"/>' % (f(x), f(y), f(w_), f(h_), f(r), fill, INK, w))

    def capsule(self, d, width, w=None):
        """Товста «ковбаска» з контуром: лапи, хвости, шланги."""
        w = float(w or self.lw())
        self.add('<path d="%s" fill="none" stroke="%s" stroke-width="%s" stroke-linecap="round" stroke-linejoin="round"/>' % (d, INK, f(width + 2 * w)))
        self.add('<path d="%s" fill="none" stroke="#fff" stroke-width="%s" stroke-linecap="round" stroke-linejoin="round"/>' % (d, f(width)))

    def text(self, x, y, t, size, family='Balsamiq Sans', weight='bold', outline=True, anchor='middle'):
        if outline:
            self.add('<text x="%s" y="%s" font-family="%s" font-weight="%s" font-size="%s" text-anchor="%s" fill="#fff" stroke="%s" stroke-width="%s" stroke-linejoin="round" paint-order="stroke">%s</text>' % (
                f(x), f(y), family, weight, f(size), anchor, INK, f(size * 0.11), t))
            # cairosvg не знає paint-order — малюємо білу заливку поверх
            self.add('<text x="%s" y="%s" font-family="%s" font-weight="%s" font-size="%s" text-anchor="%s" fill="#fff">%s</text>' % (
                f(x), f(y), family, weight, f(size), anchor, t))
        else:
            self.add('<text x="%s" y="%s" font-family="%s" font-weight="%s" font-size="%s" text-anchor="%s" fill="%s">%s</text>' % (
                f(x), f(y), family, weight, f(size), anchor, INK, t))

    def svg(self):
        tail_ = '</g>' if getattr(self, 'clipped', False) else ''
        return ('<svg xmlns="http://www.w3.org/2000/svg" width="%d" height="%d" viewBox="0 0 %d %d">'
                '<rect width="100%%" height="100%%" fill="#fff"/>%s</svg>') % (W, H, W, H, ''.join(self.out) + tail_)


# =====================================================================
# Персонажі
# =====================================================================
TEAM = {
    'bublyk': dict(name='Бублик', ears='pointy', head=(108, 90), tail='stub', hat='fire', badge='flame',
                   patch=None, muzzle='wide', cheeks=True),
    'sonia': dict(name='Соня', ears='curly', head=(100, 90), tail='pom', hat='medic', badge='cross',
                  patch=None, muzzle='normal', topknot=True),
    'taras': dict(name='Тарас', ears='droopy', head=(112, 94), tail='long', hat='hard', badge='gear',
                  patch='blaze', muzzle='wide'),
    'lora': dict(name='Лора', ears='long', head=(96, 86), tail='long', hat='pilot', badge='wing',
                 patch=None, muzzle='long'),
    'myshko': dict(name='Мишко', ears='fold', head=(106, 92), tail='curl', hat='sailor', badge='anchor',
                   patch=None, muzzle='pug'),
    'zirka': dict(name='Зірка', ears='fluffy', head=(100, 88), tail='curl', hat='beanie', badge='snow',
                  patch=None, muzzle='small', fluff=True),
    'kuzia': dict(name='Кузя', ears='mutt', head=(98, 88), tail='wag', hat='cap', badge='star',
                  patch='eye', muzzle='normal', spots=True),
}


def ears_back(p, c):
    e = c['ears']
    if e == 'pointy':  # коргі — великі вуха-трикутники
        for sx in (-1, 1):
            p.path('M %d -60 Q %d -150 %d -170 Q %d -150 %d -40 Z' % (sx * 25, sx * 70, sx * 112, sx * 125, sx * 98))
            p.line('M %d -70 Q %d -135 %d -145 Q %d -120 %d -60' % (sx * 50, sx * 82, sx * 104, sx * 108, sx * 96))
    elif e == 'fluffy':  # шпіц — маленькі пухнасті
        for sx in (-1, 1):
            p.path('M %d -65 Q %d -125 %d -140 Q %d -110 %d -50 Z' % (sx * 30, sx * 60, sx * 82, sx * 100, sx * 92))
            p.line('M %d -72 Q %d -112 %d -120' % (sx * 52, sx * 68, sx * 80))
    elif e == 'mutt':  # одне вухо стоїть
        p.path('M 25 -65 Q 60 -140 98 -155 Q 112 -110 95 -45 Z')
        p.line('M 48 -75 Q 72 -122 92 -130')


def fluff_ring(p, c):
    hw, hh = c['head']
    pts = []
    n = 16
    for i in range(n + 1):
        a = math.pi * (0.15 + 0.7 * i / n)  # нижня дуга
        pts.append((math.cos(a) * (hw + 18), math.sin(a) * (hh + 14) + 8))
    d = 'M %s %s' % (f(-hw + 5), f(10))
    for i in range(n):
        x0, y0 = pts[n - i]
        x1, y1 = pts[n - i - 1]
        mx, my = (x0 + x1) / 2, (y0 + y1) / 2
        ox, oy = mx * 0.12, my * 0.12 + 6
        d += ' Q %s %s %s %s' % (f(mx + ox), f(my + oy), f(x1), f(y1))
    d += ' L %s 10 Z' % f(hw - 5)
    p.path(d)


def ears_front(p, c):
    e = c['ears']
    if e == 'curly':  # пудель — пухнасті кучері
        for sx in (-1, 1):
            for (x, y, r) in ((92, -30, 30), (108, 8, 30), (104, 46, 28), (88, 76, 24)):
                p.circ(sx * x, y, r)
    elif e == 'droopy':  # бернський — широкі
        for sx in (-1, 1):
            p.path('M %d -70 Q %d -78 %d -40 Q %d 20 %d 45 Q %d 50 %d 10 Q %d -40 %d -70 Z' % (
                sx * 55, sx * 120, sx * 128, sx * 125, sx * 105, sx * 82, sx * 78, sx * 70, sx * 55))
    elif e == 'long':  # такса — довгі
        for sx in (-1, 1):
            p.path('M %d -62 Q %d -70 %d -20 Q %d 60 %d 105 Q %d 120 %d 90 Q %d 20 %d -62 Z' % (
                sx * 55, sx * 112, sx * 120, sx * 128, sx * 112, sx * 90, sx * 82, sx * 72, sx * 55))
    elif e == 'fold':  # мопс — складені трикутнички
        for sx in (-1, 1):
            p.path('M %d -78 Q %d -95 %d -62 Q %d -38 %d -30 Q %d -55 %d -78 Z' % (
                sx * 45, sx * 100, sx * 118, sx * 112, sx * 96, sx * 80, sx * 45))
    elif e == 'mutt':
        p.path('M -50 -72 Q -115 -80 -125 -30 Q -128 20 -105 35 Q -88 30 -86 0 Q -80 -40 -50 -72 Z')


def face(p, c, mood='smile', look=(0, 0)):
    hw, hh = c['head']
    lx, ly = look
    # плями
    if c.get('patch') == 'eye':
        p.path('M -72 -40 Q -40 -62 -12 -38 Q 2 -5 -14 18 Q -45 30 -70 10 Q -84 -15 -72 -40 Z', w=p.ld())
    if c.get('patch') == 'blaze':
        p.line('M -12 -88 Q -20 -40 -38 0 M 12 -88 Q 20 -40 38 0')
    # морда
    m = c['muzzle']
    if m == 'wide':
        p.ell(0, 40, 58, 36, w=p.ld())
    elif m == 'long':
        p.ell(0, 42, 44, 38, w=p.ld())
    elif m == 'pug':
        p.ell(0, 42, 54, 34, w=p.ld())
        p.line('M -28 18 Q -12 10 0 14 Q 12 10 28 18')
    elif m == 'small':
        p.ell(0, 40, 38, 28, w=p.ld())
    else:
        p.ell(0, 40, 46, 32, w=p.ld())
    if c.get('cheeks'):
        p.line('M -86 30 Q -74 48 -60 40 M 86 30 Q 74 48 60 40')
    # очі
    ex, ey = 40, -6
    for sx in (-1, 1):
        x = sx * ex
        if mood == 'sleep':
            p.line('M %d %d Q %d %d %d %d' % (x - 18, ey, x, ey + 14, x + 18, ey), w=p.lw(0.9))
            continue
        if mood == 'happy':
            p.line('M %d %d Q %d %d %d %d' % (x - 18, ey + 6, x, ey - 16, x + 18, ey + 6), w=p.lw(0.9))
            continue
        p.ell(x, ey, 21, 25, w=p.ld())
        p.add('<ellipse cx="%s" cy="%s" rx="14" ry="17" fill="%s"/>' % (f(x + lx * 6), f(ey + 3 + ly * 6), INK))
        p.add('<circle cx="%s" cy="%s" r="5.5" fill="#fff"/>' % (f(x + lx * 6 - 5), f(ey - 4 + ly * 6)))
        p.add('<circle cx="%s" cy="%s" r="2.5" fill="#fff"/>' % (f(x + lx * 6 + 5), f(ey + 9 + ly * 6)))
        # брови
        if mood == 'brave':
            p.line('M %d %d L %d %d' % (x - 16 * sx, ey - 36, x + 14 * sx, ey - 30))
        else:
            p.line('M %d %d Q %d %d %d %d' % (x - 14, ey - 34, x, ey - 42, x + 14, ey - 34))
    # ніс
    p.add('<path d="M -17 18 Q 0 10 17 18 Q 18 28 0 36 Q -18 28 -17 18 Z" fill="%s" stroke="%s" stroke-width="%s" stroke-linejoin="round"/>' % (INK, INK, p.ld()))
    p.add('<ellipse cx="-5" cy="19" rx="6" ry="3" fill="#fff"/>')
    # рот
    if mood in ('smile', 'happy', 'brave'):
        p.line('M 0 36 L 0 44 M -24 44 Q -12 58 0 44 Q 12 58 24 44')
    if mood in ('open', 'happy'):
        p.path('M -22 50 Q 0 54 22 50 Q 18 78 0 80 Q -18 78 -22 50 Z', w=p.ld())
        p.line('M -10 66 Q 0 72 10 66', w=p.ld(0.8))
    if mood == 'sleep':
        p.line('M -12 50 Q 0 56 12 50')
    if mood == 'smile' and c.get('tongue', True):
        p.path('M -10 51 Q 0 72 10 51', w=p.ld())


def hat(p, c, kind=None):
    kind = kind or c['hat']
    hw, hh = c['head']
    if kind == 'fire':
        p.path('M -96 -42 Q -96 -150 0 -152 Q 96 -150 96 -42 Z')
        p.path('M -122 -40 Q 0 -66 122 -40 Q 124 -24 108 -22 Q 0 -44 -108 -22 Q -124 -24 -122 -40 Z')
        p.line('M 0 -150 Q -10 -100 0 -52')
        # емблема — щит-крапля з вогником
        p.path('M -34 -126 Q 0 -140 34 -126 Q 34 -80 0 -62 Q -34 -80 -34 -126 Z')
        badge_icon(p, 'flame', 0, -98, 0.8)
    elif kind == 'medic':
        p.path('M -58 -78 Q -62 -128 0 -132 Q 62 -128 58 -78 Q 0 -90 -58 -78 Z')
        p.path('M -9 -124 L 9 -124 L 9 -112 L 21 -112 L 21 -96 L 9 -96 L 9 -84 L -9 -84 L -9 -96 L -21 -96 L -21 -112 L -9 -112 Z', w=p.ld())
        if c.get('topknot'):
            pass
    elif kind == 'hard':
        p.path('M -94 -50 Q -96 -152 0 -156 Q 96 -152 94 -50 Z')
        p.path('M -16 -154 Q -18 -100 -16 -54 L 16 -54 Q 18 -100 16 -154 Z', w=p.ld())
        p.path('M -116 -52 L 130 -52 Q 132 -34 116 -32 L -108 -34 Q -120 -36 -116 -52 Z')
    elif kind == 'pilot':
        p.path('M -92 -30 Q -100 -130 0 -134 Q 100 -130 92 -30 Q 70 -70 0 -78 Q -70 -70 -92 -30 Z')
        p.line('M -40 -128 Q -45 -100 -42 -78 M 40 -128 Q 45 -100 42 -78')
        p.capsule('M -88 -92 Q 0 -112 88 -92', 14)
        for sx in (-1, 1):
            p.circ(sx * 34, -100, 28)
            p.circ(sx * 34, -100, 18, w=p.ld())
            p.line('M %d -110 Q %d -114 %d -106' % (sx * 34 - 10, sx * 34 - 2, sx * 34 + 6), w=p.ld(0.7))
        p.capsule('M -10 -102 L 10 -102', 6)
    elif kind == 'sailor':
        p.path('M -78 -70 Q 0 -96 78 -70 L 74 -100 Q 0 -122 -74 -100 Z')
        p.ell(0, -112, 96, 30, rot=-6)
        p.ell(0, -116, 26, 9, w=p.ld(), rot=-6)
        p.line('M -70 -82 Q 0 -104 70 -82')
        p.path('M 66 -82 Q 96 -64 100 -34 L 88 -30 L 82 -42 Q 76 -60 56 -76 Z', w=p.ld())
    elif kind == 'beanie':
        p.path('M -92 -46 Q -98 -156 0 -158 Q 98 -156 92 -46 Z')
        p.path('M -104 -40 Q 0 -70 104 -40 L 100 -72 Q 0 -100 -100 -72 Z')
        for x in range(-80, 90, 26):
            p.line('M %d %d L %d %d' % (x, -78 - (6 - abs(x) / 20), x, -46 - (8 - abs(x) / 16)), w=p.ld(0.7))
        p.line('M -60 -120 Q 0 -134 60 -120')
        for i in range(7):
            a = 2 * math.pi * i / 7
            p.circ(math.cos(a) * 16, -178 + math.sin(a) * 16, 14, w=p.ld())
        p.circ(0, -178, 16, w=p.ld())
    elif kind == 'cap':
        p.path('M -88 -50 Q -96 -146 0 -148 Q 96 -146 88 -50 Z')
        p.path('M -10 -56 Q 80 -84 150 -56 Q 154 -38 132 -36 Q 60 -54 -8 -40 Z')
        star(p, 0, -102, 26, w=p.ld())
        p.circ(0, -148, 10, w=p.ld())
    elif kind == 'party':
        p.path('M -50 -80 L 0 -210 L 50 -80 Z')
        p.line('M -32 -126 Q 0 -112 30 -132 M -18 -164 Q 0 -156 16 -170')
        p.circ(0, -214, 16, w=p.ld())
    elif kind == 'santa':
        p.path('M -92 -46 Q -90 -150 10 -156 Q 100 -150 150 -80 L 120 -70 Q 80 -110 30 -112 Q 40 -80 92 -46 Z')
        p.capsule('M -96 -50 Q 0 -78 96 -50', 26)
        p.circ(140, -66, 24)
    elif kind == 'sleep':
        p.path('M -92 -46 Q -90 -150 10 -156 Q 100 -150 150 -60 L 120 -56 Q 80 -110 30 -112 Q 40 -80 92 -46 Z')
        p.capsule('M -96 -50 Q 0 -78 96 -50', 22)
        p.circ(138, -48, 20)


def star(p, cx, cy, r, w=None, fill='#fff'):
    pts = []
    for i in range(10):
        a = -math.pi / 2 + i * math.pi / 5
        rr = r if i % 2 == 0 else r * 0.48
        pts.append('%s %s' % (f(cx + math.cos(a) * rr), f(cy + math.sin(a) * rr)))
    p.path('M ' + ' L '.join(pts) + ' Z', fill=fill, w=w)


def badge_icon(p, icon, x, y, k=1.0):
    p.g(x, y, k)
    if icon == 'flame':
        p.path('M 0 -20 Q 16 -4 12 8 Q 8 18 0 18 Q -10 18 -12 6 Q -12 -4 -4 -8 Q -4 0 2 2 Q 4 -8 0 -20 Z', w=p.ld())
    elif icon == 'cross':
        p.path('M -6 -16 L 6 -16 L 6 -6 L 16 -6 L 16 6 L 6 6 L 6 16 L -6 16 L -6 6 L -16 6 L -16 -6 L -6 -6 Z', w=p.ld())
    elif icon == 'gear':
        d = ''
        for i in range(8):
            a = i * math.pi / 4
            d += 'M %s %s L %s %s ' % (f(math.cos(a) * 9), f(math.sin(a) * 9), f(math.cos(a) * 17), f(math.sin(a) * 17))
        p.line(d, w=p.ld(1.3))
        p.circ(0, 0, 11, w=p.ld())
        p.circ(0, 0, 4, w=p.ld(0.7))
    elif icon == 'wing':
        p.path('M -18 6 Q -6 -18 18 -14 Q 8 -8 14 -4 Q 4 0 10 6 Q -2 10 -18 6 Z', w=p.ld())
    elif icon == 'anchor':
        p.line('M 0 -16 L 0 16 M -10 -6 L 10 -6 M -15 4 Q -12 18 0 16 Q 12 18 15 4', w=p.ld(1.1))
        p.circ(0, -18, 4, w=p.ld(0.8))
    elif icon == 'snow':
        p.line('M 0 -17 L 0 17 M -15 -8 L 15 8 M -15 8 L 15 -8 M -4 -13 L 0 -9 L 4 -13 M -4 13 L 0 9 L 4 13', w=p.ld(1.1))
    elif icon == 'star':
        star(p, 0, 0, 17, w=p.ld())
    elif icon == 'paw':
        p.ell(0, 5, 9, 7, w=p.ld(0.8))
        for (xx, yy) in ((-11, -6), (-4, -12), (4, -12), (11, -6)):
            p.ell(xx, yy, 3.5, 4.5, w=p.ld(0.7))
    p.end()


def tail(p, c):
    t = c['tail']
    if t == 'stub':
        p.capsule('M 70 185 Q 112 178 122 150', 34)
    elif t == 'pom':
        p.capsule('M 70 185 Q 112 172 118 136', 16)
        for (x, y) in ((120, 114), (138, 126), (104, 126), (122, 136), (130, 104)):
            p.circ(x, y, 18, w=p.ld())
    elif t == 'long':
        p.capsule('M 70 190 Q 130 186 150 140 Q 160 110 150 88', 26)
    elif t == 'curl':
        p.capsule('M 66 170 Q 112 174 122 140 Q 128 106 98 106 Q 78 108 86 130', 32)
    elif t == 'wag':
        p.capsule('M 70 185 Q 120 180 140 130', 26)
        p.line('M 158 110 Q 172 122 168 140 M 172 90 Q 192 110 186 136', w=p.ld(0.8))


def puppy(p, key, x, y, s, mood='smile', pose='sit', hat_kind=None, flip=False, look=(0, 0), rot=0,
          bandana=True, prop=None):
    """pose: sit | wave | head (лише голова з шиєю) | lie"""
    c = TEAM[key]
    hw, hh = c['head']
    p.g(x, y, s, flip, rot)
    if pose in ('sit', 'wave'):
        tail(p, c)
        # задні лапи
        for sx in (-1, 1):
            p.ell(sx * 74, 172, 50, 46)
        for sx in (-1, 1):
            p.ell(sx * 98, 210, 36, 18)
            p.line('M %d 203 L %d 219 M %d 203 L %d 219' % (sx * 90, sx * 90, sx * 106, sx * 106), w=p.ld(0.8))
        # тулуб
        p.path('M -60 70 Q -96 150 -80 214 L 80 214 Q 96 150 60 70 Z')
        if c.get('fluff'):
            p.line('M -30 150 Q -20 165 -10 150 Q 0 168 10 150 Q 20 165 30 150')
        if c.get('spots'):
            p.ell(-58, 170, 14, 18, w=p.ld())
            p.ell(-66, 198, 8, 9, w=p.ld())
        # передні лапи
        p.capsule('M -33 140 L -35 198', 40)
        p.ell(-35, 210, 30, 17)
        p.line('M -44 203 L -44 219 M -26 203 L -26 219', w=p.ld(0.8))
        if pose == 'sit':
            p.capsule('M 33 140 L 35 198', 40)
            p.ell(35, 210, 30, 17)
            p.line('M 26 203 L 26 219 M 44 203 L 44 219', w=p.ld(0.8))
    elif pose == 'lie':
        p.capsule('M 300 160 Q 370 150 380 100', 28)
        p.ell(150, 132, 190, 74)
        p.ell(250, 150, 70, 52)
        p.ell(300, 196, 40, 16)
        p.ell(0, 140, 82, 62)
        for xx in (-52, 52):
            p.ell(xx, 194, 46, 20)
            p.line('M %d 186 L %d 202 M %d 186 L %d 202' % (xx - 10, xx - 10, xx + 10, xx + 10), w=p.ld(0.8))
    if pose == 'wave':
        p.capsule('M 40 140 Q 130 130 165 50', 38)
        p.ell(170, 36, 26, 30, rot=20)
        p.line('M 154 18 L 164 10 M 174 10 L 182 4', w=p.ld(0.8))
        p.line('M 214 20 Q 228 40 220 62 M 230 -6 Q 252 26 242 66', w=p.ld(0.8))
    # шия/хустка
    if bandana and pose != 'lie':
        p.path('M -66 72 Q 0 96 66 72 Q 58 120 0 150 Q -58 120 -66 72 Z')
        p.circ(0, 110, 24)
        badge_icon(p, c['badge'], 0, 110, 0.9)
    if c.get('fluff'):
        fluff_ring(p, c)
    ears_back(p, c)
    # голова
    p.ell(0, 0, hw, hh)
    if c.get('topknot') and (hat_kind or c['hat']) != 'none':
        pass
    ears_front(p, c)
    face(p, c, mood, look)
    hk = hat_kind or c['hat']
    if hk != 'none':
        if c.get('topknot') and hk == 'medic':
            for (xx, yy) in ((-30, -96), (0, -104), (30, -96)):
                p.circ(xx, yy, 22, w=p.ld())
        hat(p, c, hk)
    elif c.get('topknot'):
        for (xx, yy) in ((-34, -90), (0, -112), (34, -90), (-16, -122), (18, -124)):
            p.circ(xx, yy, 24, w=p.ld())
    p.end()


# =====================================================================
# Фон і речі
# =====================================================================
def cloud(p, x, y, s=1.0):
    p.g(x, y, s)
    p.path('M -120 30 Q -150 30 -150 0 Q -150 -34 -110 -34 Q -100 -80 -50 -78 Q -20 -116 30 -100 Q 70 -110 90 -66 Q 140 -70 146 -24 Q 160 30 110 30 Z')
    p.end()


def sun(p, x, y, r=90, face_=True):
    d = ''
    for i in range(12):
        a = i * math.pi / 6
        d += 'M %s %s L %s %s ' % (f(x + math.cos(a) * (r + 22)), f(y + math.sin(a) * (r + 22)), f(x + math.cos(a) * (r + 62)), f(y + math.sin(a) * (r + 62)))
    p.line(d, w=p.lw())
    p.circ(x, y, r)
    if face_:
        p.dot(x - r * 0.32, y - r * 0.1, r * 0.09)
        p.dot(x + r * 0.32, y - r * 0.1, r * 0.09)
        p.line('M %s %s Q %s %s %s %s' % (f(x - r * 0.35), f(y + r * 0.25), f(x), f(y + r * 0.55), f(x + r * 0.35), f(y + r * 0.25)))


def tree(p, x, y, s=1.0, apples=False):
    p.g(x, y, s)
    p.path('M -26 0 Q -20 -120 -24 -200 L 24 -200 Q 20 -120 30 0 Z')
    p.line('M 0 -150 Q 30 -180 50 -220')
    p.path('M -130 -230 Q -170 -300 -110 -350 Q -110 -430 -20 -430 Q 30 -480 90 -420 Q 170 -420 160 -340 Q 200 -270 140 -220 Q 100 -180 40 -200 Q 0 -170 -40 -200 Q -100 -180 -130 -230 Z')
    if apples:
        for (ax, ay) in ((-70, -300), (30, -360), (90, -270), (-20, -240), (110, -350)):
            p.circ(ax, ay, 18, w=p.ld())
            p.line('M %d %d L %d %d' % (ax, ay - 18, ax + 4, ay - 28), w=p.ld(0.7))
    p.end()


def pine(p, x, y, s=1.0, snow=False, deco=False):
    p.g(x, y, s)
    p.rect(-22, -60, 44, 60, 4)
    p.path('M 0 -420 L 90 -300 L 50 -300 L 130 -180 L 80 -180 L 170 -60 L -170 -60 L -80 -180 L -130 -180 L -50 -300 L -90 -300 Z')
    if snow:
        p.line('M -60 -300 Q -30 -285 0 -300 Q 30 -285 60 -300 M -100 -180 Q -50 -165 0 -180 Q 50 -165 100 -180')
    if deco:
        for (bx, by) in ((-40, -250), (30, -330), (50, -220), (-80, -120), (10, -150), (100, -100), (-20, -90)):
            p.circ(bx, by, 16, w=p.ld())
        star(p, 0, -440, 40)
    p.end()


def bush(p, x, y, s=1.0):
    p.g(x, y, s)
    p.path('M -100 0 Q -130 -50 -80 -70 Q -60 -120 0 -100 Q 50 -130 80 -80 Q 130 -60 100 0 Z')
    p.end()


def flower(p, x, y, s=1.0):
    p.g(x, y, s)
    p.line('M 0 0 Q -4 -40 0 -70', w=p.ld())
    p.path('M 0 -30 Q 24 -46 30 -30 Q 18 -18 0 -30 Z', w=p.ld())
    for i in range(6):
        a = i * math.pi / 3
        p.circ(math.cos(a) * 18, -88 + math.sin(a) * 18, 13, w=p.ld())
    p.circ(0, -88, 12, w=p.ld())
    p.end()


def grass(p, x, y, s=1.0):
    p.g(x, y, s)
    p.line('M -20 0 Q -16 -20 -26 -34 M 0 0 Q 2 -26 -4 -44 M 18 0 Q 20 -18 30 -30')
    p.end()


def house(p, x, y, s=1.0):
    p.g(x, y, s)
    p.rect(-160, -260, 320, 260)
    p.path('M -200 -250 L 0 -420 L 200 -250 Z')
    p.rect(-50, -150, 100, 150, 50)
    p.circ(28, -70, 7, w=p.ld())
    for xx in (-120, 80):
        p.rect(xx, -210, 50, 50, 6, w=p.ld())
        p.line('M %d -210 L %d -160 M %d -185 L %d -185' % (xx + 25, xx + 25, xx, xx + 50))
    p.rect(80, -400, 50, 90, 4)
    p.end()


def mountains(p, y, xs):
    for (x, w_, h_) in xs:
        p.path('M %s %s L %s %s L %s %s Z' % (f(x - w_), f(y), f(x), f(y - h_), f(x + w_), f(y)))
        p.path('M %s %s L %s %s L %s %s L %s %s L %s %s L %s %s Z' % (
            f(x - w_ * 0.28), f(y - h_ * 0.72), f(x), f(y - h_), f(x + w_ * 0.28), f(y - h_ * 0.72),
            f(x + w_ * 0.12), f(y - h_ * 0.64), f(x), f(y - h_ * 0.76), f(x - w_ * 0.14), f(y - h_ * 0.62)), w=p.ld())


def waves(p, y, x0=60, x1=2040, amp=26, step=150, w=None):
    d = 'M %d %d' % (x0, y)
    x = x0
    while x < x1:
        d += ' Q %s %s %s %s' % (f(x + step / 2), f(y - amp), f(x + step), f(y))
        x += step
    p.line(d, w=w or p.lw(0.8))


def ground(p, y, x0=60, x1=2040, hill=True):
    if hill:
        p.line('M %d %d Q 500 %d 1050 %d Q 1600 %d %d %d' % (x0, y, y - 60, y, y + 50, x1, y - 20), w=p.lw())
    else:
        p.line('M %d %d L %d %d' % (x0, y, x1, y), w=p.lw())


def paw_print(p, x, y, s=1.0, rot=0):
    p.g(x, y, s, rot=rot)
    p.ell(0, 10, 22, 18, w=p.ld())
    for (xx, yy) in ((-26, -14), (-9, -28), (9, -28), (26, -14)):
        p.ell(xx, yy, 8, 10, w=p.ld())
    p.end()


def heart(p, x, y, s=1.0):
    p.g(x, y, s)
    p.path('M 0 30 Q -50 -5 -40 -28 Q -28 -50 0 -28 Q 28 -50 40 -28 Q 50 -5 0 30 Z', w=p.ld())
    p.end()


def wheel(p, x, y, r):
    p.circ(x, y, r)
    p.circ(x, y, r * 0.45, w=p.ld())
    p.circ(x, y, r * 0.12, w=p.ld())


def balloon(p, x, y, s=1.0):
    p.g(x, y, s)
    p.line('M 0 70 Q -16 130 6 200', w=p.ld(0.7))
    p.path('M 0 70 Q -60 40 -58 -10 Q -55 -70 0 -72 Q 55 -70 58 -10 Q 60 40 0 70 Z')
    p.path('M -8 70 L 8 70 L 10 82 L -10 82 Z', w=p.ld())
    p.line('M -30 -30 Q -32 -50 -16 -56', w=p.ld(0.7))
    p.end()


def snowflake(p, x, y, r=24):
    d = ''
    for i in range(6):
        a = i * math.pi / 3
        d += 'M %s %s L %s %s ' % (f(x), f(y), f(x + math.cos(a) * r), f(y + math.sin(a) * r))
    p.line(d, w=p.ld())


# ---------------- транспорт (вид збоку, дивиться праворуч; y=0 — низ коліс)
def fire_truck(p, x, y, s=1.0, driver=None):
    p.g(x, y, s)
    if driver:
        puppy(p, driver, 515, -165, 0.62, look=(1, 0))
    # кузов
    p.path('M -40 -60 L -40 -250 Q -40 -262 -28 -262 L 420 -262 L 420 -60 Z')
    # кабіна з вікном (дірка)
    p.path('M 420 -60 L 420 -330 Q 420 -345 436 -345 L 560 -345 Q 600 -340 620 -260 L 650 -180 Q 660 -150 660 -120 L 660 -60 Z '
           'M 450 -310 L 450 -200 L 625 -200 L 595 -296 Q 590 -310 575 -310 Z', extra='fill-rule="evenodd"')
    p.rect(600, -150, 50, 26, 6, w=p.ld())
    p.rect(460, -170, 40, 12, 6, w=p.ld())
    # мигалка
    p.path('M 470 -345 L 478 -385 Q 500 -398 522 -385 L 530 -345 Z')
    p.line('M 478 -400 L 466 -420 M 500 -404 L 500 -428 M 522 -400 L 534 -420', w=p.ld())
    # драбина
    p.rect(-20, -310, 420, 30, 8)
    for xx in range(10, 400, 48):
        p.line('M %d -308 L %d -282' % (xx, xx), w=p.ld())
    p.rect(330, -296, 40, 34, 6, w=p.ld())
    # смуга, шланг, відсіки
    p.line('M -40 -120 L 420 -120 M 420 -120 L 660 -120', w=p.ld())
    p.rect(0, -230, 150, 90, 12, w=p.ld())
    p.rect(180, -230, 150, 90, 12, w=p.ld())
    p.circ(375, -185, 36, w=p.ld())
    p.circ(375, -185, 14, w=p.ld())
    badge_icon(p, 'flame', 255, -185, 1.6)
    badge_icon(p, 'paw', 75, -185, 1.6)
    p.rect(-60, -80, 40, 22, 6, w=p.ld())
    wheel(p, 100, -20, 64)
    wheel(p, 520, -20, 64)
    p.end()


def ambulance(p, x, y, s=1.0, driver=None):
    p.g(x, y, s)
    if driver:
        puppy(p, driver, 470, -175, 0.6, look=(1, 0))
    p.path('M -20 -60 L -20 -330 Q -20 -350 0 -350 L 390 -350 L 390 -60 Z')
    p.path('M 390 -60 L 390 -300 Q 390 -312 404 -312 L 520 -312 Q 560 -306 580 -250 L 620 -170 Q 630 -150 630 -120 L 630 -60 Z '
           'M 410 -284 L 410 -200 L 590 -200 L 556 -270 Q 550 -284 536 -284 Z', extra='fill-rule="evenodd"')
    p.path('M 420 -312 L 428 -346 Q 450 -358 472 -346 L 480 -312 Z')
    p.line('M -20 -110 L 630 -110')
    p.rect(40, -300, 120, 120, 14, w=p.ld())
    p.line('M 100 -300 L 100 -180', w=p.ld())
    badge_icon(p, 'cross', 270, -240, 2.6)
    heart(p, 270, -150, 0.6)
    p.rect(570, -150, 50, 24, 6, w=p.ld())
    wheel(p, 90, -20, 62)
    wheel(p, 500, -20, 62)
    p.end()


def excavator(p, x, y, s=1.0, driver=None):
    p.g(x, y, s)
    # гусениця
    p.path('M -40 -10 Q -80 -10 -80 -60 Q -80 -110 -40 -110 L 400 -110 Q 440 -110 440 -60 Q 440 -10 400 -10 Z')
    for xx in (-30, 60, 150, 240, 330, 400):
        p.circ(xx if xx < 400 else 390, -60, 34, w=p.ld())
    p.rect(-20, -150, 400, 40, 8)
    if driver:
        puppy(p, driver, 120, -300, 0.62, look=(1, 0))
    # кабіна
    p.path('M 10 -150 L 10 -440 Q 10 -460 30 -460 L 220 -460 Q 240 -460 244 -440 L 260 -150 Z '
           'M 40 -430 L 40 -280 L 214 -280 L 204 -420 Q 202 -430 192 -430 Z', extra='fill-rule="evenodd"')
    p.path('M 260 -150 L 380 -150 L 380 -260 L 255 -260 Z')
    p.line('M 290 -230 L 360 -230 M 290 -200 L 360 -200 M 290 -170 L 360 -170', w=p.ld())
    # стріла і ківш
    p.capsule('M 330 -240 L 520 -470', 50)
    p.capsule('M 520 -470 L 640 -260', 42)
    p.circ(520, -470, 24, w=p.ld())
    p.path('M 600 -280 L 700 -250 Q 720 -190 690 -130 L 620 -150 Q 590 -200 600 -280 Z')
    p.line('M 640 -140 L 630 -112 M 665 -136 L 660 -108 M 688 -132 L 690 -104', w=p.ld())
    p.end()


def helicopter(p, x, y, s=1.0, driver=None):
    p.g(x, y, s)
    p.capsule('M -380 -120 L -120 -120', 46)
    p.path('M -400 -150 L -360 -210 L -340 -210 L -350 -130 Z')
    p.circ(-390, -150, 30, w=p.ld())
    p.line('M -410 -150 L -370 -150 M -390 -170 L -390 -130', w=p.ld())
    if driver:
        puppy(p, driver, 40, -230, 0.6, look=(1, 0))
    p.path('M -160 -60 Q -200 -60 -200 -140 Q -200 -260 -40 -280 L 120 -280 Q 260 -260 280 -150 Q 290 -60 200 -60 Z '
           'M -40 -250 Q 140 -258 220 -190 Q 230 -150 160 -150 L -40 -150 Z', extra='fill-rule="evenodd"')
    p.line('M -40 -250 L -40 -60', w=p.ld())
    p.rect(-140, -220, 70, 60, 12, w=p.ld())
    badge_icon(p, 'wing', -80, -110, 1.8)
    p.rect(-10, -320, 20, 40, 4)
    p.line('M -340 -330 Q 0 -350 340 -330', w=p.lw(1.6))
    p.ell(0, -330, 34, 14)
    p.capsule('M -140 0 L 220 0', 16)
    p.line('M -80 0 L -60 -60 M 140 0 L 120 -60', w=p.lw())
    p.end()


def boat(p, x, y, s=1.0, driver=None):
    p.g(x, y, s)
    if driver:
        puppy(p, driver, 40, -180, 0.62, look=(1, 0))
    p.path('M -300 -120 L 330 -120 Q 300 -20 220 0 L -240 0 Q -290 -40 -300 -120 Z')
    p.line('M -280 -80 L 310 -80', w=p.ld())
    for xx in (-180, -100, 120, 200):
        p.circ(xx, -46, 16, w=p.ld())
    p.path('M 140 -120 L 160 -230 Q 166 -244 180 -244 L 260 -244 L 270 -120 Z '
           'M 176 -224 L 166 -160 L 250 -160 L 248 -224 Z', extra='fill-rule="evenodd"')
    p.path('M 226 -244 L 230 -270 Q 240 -280 250 -270 L 254 -244 Z', w=p.ld())
    # рятувальний круг на борту
    p.circ(-200, -180, 50)
    p.circ(-200, -180, 24)
    p.line('M -236 -216 L -222 -202 M -164 -216 L -178 -202 M -236 -144 L -222 -158 M -164 -144 L -178 -158', w=p.ld())
    p.end()


def snowmobile(p, x, y, s=1.0, driver=None):
    p.g(x, y, s)
    p.capsule('M -260 0 L 200 0 Q 260 0 270 -40', 22)
    p.line('M -160 0 L -140 -60 M 120 0 L 100 -60', w=p.lw())
    if driver:
        puppy(p, driver, -40, -270, 0.62, look=(1, 0))
    p.path('M -240 -60 L 220 -60 Q 300 -70 300 -140 L 120 -180 L 60 -150 L -200 -150 Q -250 -140 -240 -60 Z')
    p.path('M 120 -180 L 170 -270 Q 190 -270 200 -250 L 190 -170 Z', w=p.ld())
    p.capsule('M 110 -190 L 70 -250', 14)
    badge_icon(p, 'snow', 160, -110, 1.6)
    p.line('M -200 -110 L 20 -110', w=p.ld())
    p.end()


def drone(p, x, y, s=1.0):
    p.g(x, y, s)
    p.capsule('M -110 -10 L 110 -10', 14)
    for sx in (-1, 1):
        p.line('M %d -10 L %d -40' % (sx * 110, sx * 110))
        p.ell(sx * 110, -44, 60, 10, w=p.ld())
    p.rect(-60, -30, 120, 60, 20)
    p.circ(0, 40, 20, w=p.ld())
    p.circ(0, 40, 8, w=p.ld())
    p.line('M -40 30 L -60 70 M 40 30 L 60 70', w=p.ld())
    p.end()


def base_tower(p, x, y, s=1.0):
    p.g(x, y, s)
    p.rect(-330, -340, 660, 340, 20)
    p.path('M -370 -330 Q 0 -440 370 -330 Z')
    # вежа
    p.rect(-110, -760, 220, 420, 16)
    p.path('M -150 -760 L 0 -900 L 150 -760 Z')
    p.circ(0, -640, 70)
    paw_print(p, 0, -640, 1.4)
    p.rect(-70, -520, 140, 110, 14, w=p.ld())
    p.line('M 0 -520 L 0 -410', w=p.ld())
    p.line('M 0 -900 L 0 -980')
    p.path('M 0 -980 L 90 -955 L 0 -930 Z', w=p.ld())
    # ворота
    for xx in (-280, -40, 200):
        p.path('M %d 0 L %d -200 Q %d -250 %d -250 Q %d -250 %d -200 L %d 0 Z' % (xx, xx, xx, xx + 40, xx + 80, xx + 80, xx + 80), w=p.ld())
    p.line('M -280 -150 L -200 -150 M -40 -150 L 40 -150 M 200 -150 L 280 -150', w=p.ld())
    # гірка зі сходинками
    p.capsule('M 330 -300 Q 520 -260 560 0', 40)
    p.end()


# =====================================================================
# Сторінка
# =====================================================================
def page(title, sub=None, num=None):
    p = Pic()
    p.rect(50, 50, W - 100, H - 100, 60, w=LW * 1.2)
    p.text(W / 2, 245, title, 118)
    p.add('<defs><clipPath id="area"><rect x="58" y="58" width="%d" height="%d" rx="54"/></clipPath></defs><g clip-path="url(#area)">' % (W - 116, H - 116))
    p.clipped = True
    if sub:
        p.text(W / 2, H - 95, sub, 60, family='Pangolin', weight='normal', outline=False)
    if num is not None:
        p.circ(W - 170, H - 170, 60, w=LD)
        p.text(W - 170, H - 150, str(num), 56, outline=False)
    return p


def clip_start(p, x=50, y=300, w=W - 100, h=H - 360):
    p.add('<defs><clipPath id="c"><rect x="%d" y="%d" width="%d" height="%d"/></clipPath></defs><g clip-path="url(#c)">' % (x, y, w, h))


def clip_end(p):
    p.add('</g>')


# ---------------- дрібні герої та речі
def kitten(p, x, y, s=1.0):
    p.g(x, y, s)
    p.capsule('M 30 60 Q 90 50 90 0 Q 90 -30 70 -30', 16)
    p.ell(0, 50, 46, 40)
    for sx in (-1, 1):
        p.path('M %d -30 L %d -82 L %d -42 Z' % (sx * 20, sx * 44, sx * 54))
    p.ell(0, -12, 56, 46)
    for sx in (-1, 1):
        p.ell(sx * 20, -18, 9, 12, w=p.ld(0.8))
        p.dot(sx * 20 + 2, -16, 6)
        p.line('M %d 0 L %d -4 M %d 8 L %d 10' % (sx * 30, sx * 70, sx * 30, sx * 70), w=p.ld(0.6))
    p.add('<path d="M -7 -2 L 7 -2 L 0 6 Z" fill="%s"/>' % INK)
    p.line('M 0 6 Q -8 16 -14 10 M 0 6 Q 8 16 14 10', w=p.ld(0.7))
    p.ell(-20, 84, 16, 10, w=p.ld())
    p.ell(20, 84, 16, 10, w=p.ld())
    p.end()


def bunny(p, x, y, s=1.0, bandage=True):
    p.g(x, y, s)
    p.ell(0, 70, 56, 54)
    p.circ(56, 96, 20, w=p.ld())
    for sx in (-1, 1):
        p.ell(sx * 24, -80, 16, 52, rot=sx * 10)
        p.ell(sx * 24, -80, 7, 34, w=p.ld(0.7), rot=sx * 10)
    p.ell(0, -6, 52, 46)
    for sx in (-1, 1):
        p.dot(sx * 18, -12, 8)
        p.add('<circle cx="%s" cy="-15" r="2.5" fill="#fff"/>' % f(sx * 18 - 2))
    p.ell(0, 8, 7, 5, fill=INK)
    p.line('M 0 13 Q -8 22 -14 16 M 0 13 Q 8 22 14 16', w=p.ld(0.7))
    if bandage:
        p.rect(-56, -36, 112, 18, 8, w=p.ld(0.8), fill='#fff')
        p.add('<g transform="rotate(-20 -24 -60)">')
        p.rect(-40, -70, 32, 16, 6, w=p.ld(0.8))
        p.add('</g>')
    p.ell(-28, 120, 20, 11, w=p.ld())
    p.ell(28, 120, 20, 11, w=p.ld())
    p.end()


def duck(p, x, y, s=1.0, flip=False):
    p.g(x, y, s, flip)
    p.path('M -80 0 Q -90 -50 -40 -50 Q -10 -50 10 -40 Q 10 -100 50 -104 Q 90 -100 90 -64 Q 88 -40 70 -30 Q 100 -10 70 20 Q 0 40 -80 0 Z')
    p.path('M 86 -72 Q 120 -70 124 -60 Q 110 -50 86 -56 Z', w=p.ld())
    p.dot(60, -76, 7)
    p.line('M -40 -16 Q -10 -30 20 -10', w=p.ld())
    p.end()


def seagull(p, x, y, s=1.0):
    p.g(x, y, s)
    p.line('M -60 0 Q -30 -30 0 0 Q 30 -30 60 0', w=p.lw(0.8))
    p.end()


def snowman(p, x, y, s=1.0):
    p.g(x, y, s)
    p.circ(0, -110, 110)
    p.circ(0, -300, 85)
    p.circ(0, -450, 66)
    for yy in (-140, -80):
        p.circ(0, yy, 10, w=p.ld())
    for yy in (-320, -280):
        p.circ(0, yy, 9, w=p.ld())
    p.dot(-22, -465, 8)
    p.dot(22, -465, 8)
    p.path('M 0 -448 L 60 -440 L 0 -430 Z', w=p.ld())
    p.line('M -24 -418 Q 0 -404 24 -418', w=p.ld())
    p.rect(-60, -540, 120, 22, 6)
    p.rect(-40, -620, 80, 82, 8)
    p.line('M -80 -300 L -170 -360 M -150 -346 L -170 -390 M 80 -300 L 170 -350 M 150 -340 L 186 -330', w=p.lw())
    p.capsule('M -70 -376 Q 0 -350 70 -376', 22)
    p.capsule('M 50 -370 L 70 -300', 20)
    p.end()


def gift(p, x, y, s=1.0):
    p.g(x, y, s)
    p.rect(-80, -140, 160, 140, 8)
    p.rect(-92, -170, 184, 40, 8)
    p.rect(-14, -170, 28, 170, 0, w=p.ld())
    p.path('M 0 -170 Q -60 -230 -70 -190 Q -66 -170 0 -170 Z', w=p.ld())
    p.path('M 0 -170 Q 60 -230 70 -190 Q 66 -170 0 -170 Z', w=p.ld())
    p.end()


def cake(p, x, y, s=1.0):
    p.g(x, y, s)
    p.ell(0, 0, 260, 34)
    p.rect(-200, -160, 400, 160, 20)
    p.path('M -200 -110 Q -170 -80 -140 -110 Q -110 -80 -80 -110 Q -50 -80 -20 -110 Q 10 -80 40 -110 Q 70 -80 100 -110 Q 130 -80 160 -110 Q 180 -90 200 -110 L 200 -160 L -200 -160 Z', w=p.ld())
    p.rect(-150, -290, 300, 130, 20)
    for xx in (-90, 0, 90):
        p.rect(xx - 12, -380, 24, 90, 6, w=p.ld())
        p.path('M %d -390 Q %d -410 %d -430 Q %d -410 %d -390 Q %d -380 %d -390 Z' % (xx - 12, xx - 14, xx, xx + 14, xx + 12, xx, xx - 12), w=p.ld())
    paw_print(p, 0, -60, 1.3)
    for xx in (-110, 110):
        heart(p, xx, -225, 0.7)
    p.end()


def ball(p, x, y, r=70):
    p.circ(x, y, r)
    p.line('M %s %s Q %s %s %s %s M %s %s Q %s %s %s %s' % (
        f(x - r), f(y), f(x), f(y - r * 0.55), f(x + r), f(y),
        f(x), f(y - r), f(x + r * 0.5), f(y), f(x), f(y + r)))


def watering_can(p, x, y, s=1.0):
    p.g(x, y, s)
    p.path('M -80 0 L -70 -130 L 70 -130 L 80 0 Z')
    p.capsule('M 70 -40 L 170 -150', 22)
    p.ell(180, -160, 26, 14, rot=-40)
    p.capsule('M -60 -130 Q 0 -210 60 -130', 16)
    heart(p, 0, -64, 0.8)
    p.end()


def magnifier(p, x, y, s=1.0, rot=0):
    p.g(x, y, s, rot=rot)
    p.capsule('M 50 50 L 140 140', 30)
    p.circ(0, 0, 80)
    p.circ(0, 0, 60, w=p.ld())
    p.line('M -30 -30 Q -20 -44 -4 -44', w=p.ld())
    p.end()


def med_bag(p, x, y, s=1.0):
    p.g(x, y, s)
    p.capsule('M -50 -130 Q 0 -180 50 -130', 18)
    p.rect(-130, -130, 260, 130, 26)
    p.line('M -130 -96 L 130 -96', w=p.ld())
    badge_icon(p, 'cross', 0, -50, 2.0)
    p.end()


def cone(p, x, y, s=1.0):
    p.g(x, y, s)
    p.rect(-70, -20, 140, 20, 6)
    p.path('M -50 -20 L -14 -200 L 14 -200 L 50 -20 Z')
    p.line('M -36 -80 L 36 -80 M -26 -130 L 26 -130', w=p.ld())
    p.end()


def bricks(p, x, y, s=1.0):
    p.g(x, y, s)
    for row in range(3):
        n = 3 - row
        for i in range(n):
            bx = -n * 60 + i * 120 + 0
            p.rect(bx, -60 * (row + 1), 120, 60, 6)
    p.end()


def lifebuoy(p, x, y, r=90):
    p.circ(x, y, r)
    p.circ(x, y, r * 0.48)
    for a in (45, 135, 225, 315):
        ra = math.radians(a)
        p.line('M %s %s L %s %s' % (f(x + math.cos(ra) * r * 0.52), f(y + math.sin(ra) * r * 0.52),
                                    f(x + math.cos(ra) * r * 0.96), f(y + math.sin(ra) * r * 0.96)), w=p.ld())


def moon(p, x, y, r=110):
    p.path('M %s %s A %s %s 0 1 0 %s %s A %s %s 0 1 1 %s %s Z' % (
        f(x), f(y - r), f(r), f(r), f(x), f(y + r), f(r * 0.78), f(r * 0.78), f(x), f(y - r)))


def hydrant(p, x, y, s=1.0):
    p.g(x, y, s)
    p.rect(-60, -24, 120, 24, 6)
    p.rect(-44, -200, 88, 176, 14)
    p.path('M -54 -200 Q 0 -270 54 -200 Z')
    p.rect(-10, -282, 20, 26, 4, w=p.ld())
    for sx in (-1, 1):
        p.rect(sx * 44 - (24 if sx < 0 else 0), -150, 24, 50, 6, w=p.ld())
    p.circ(0, -120, 18, w=p.ld())
    p.end()


def bed_cushion(p, x, y, w_=520, s=1.0):
    p.g(x, y, s)
    p.ell(0, -40, w_ / 2, 80)
    p.ell(0, -62, w_ / 2 - 48, 44, w=p.ld())
    p.end()


def bed_front(p, x, y, w_=520, s=1.0):
    p.g(x, y, s)
    p.path('M %s -40 Q %s 40 0 40 Q %s 40 %s -40 Q %s -2 0 -4 Q %s -2 %s -40 Z' % (
        f(-w_ / 2), f(-w_ / 2), f(w_ / 2), f(w_ / 2), f(w_ / 2 - 40), f(-w_ / 2 + 40), f(-w_ / 2)))
    p.end()


def bone(p, x, y, s=1.0, rot=0):
    p.g(x, y, s, rot=rot)
    p.path('M -60 -14 L 60 -14 Q 70 -40 88 -30 Q 104 -18 90 0 Q 104 18 88 30 Q 70 40 60 14 L -60 14 Q -70 40 -88 30 Q -104 18 -90 0 Q -104 -18 -88 -30 Q -70 -40 -60 -14 Z', w=p.ld())
    p.end()


def sprout(p, x, y, s=1.0):
    p.g(x, y, s)
    p.line('M 0 0 Q -4 -30 0 -60', w=p.ld())
    p.path('M 0 -60 Q -40 -90 -50 -60 Q -30 -44 0 -60 Z', w=p.ld())
    p.path('M 0 -60 Q 40 -96 52 -66 Q 32 -46 0 -60 Z', w=p.ld())
    p.end()


def rainbow(p, cx, cy, r=700):
    for k in range(4):
        rr = r - k * 60
        p.path('M %s %s A %s %s 0 0 1 %s %s' % (f(cx - rr), f(cy), f(rr), f(rr), f(cx + rr), f(cy)), fill='none')
