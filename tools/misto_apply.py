#!/usr/bin/env python3
"""Картка «Твоє місто» на сторінках 5–9 класів (вхід у /misto/…). Ідемпотентно; крок rebuild.sh після сторінок класів."""
import re
from misto_build import CITY
CSS = ('.mst{display:grid;grid-template-columns:minmax(0,220px) 1fr;gap:0 18px;align-items:center;margin:14px 0;border:3px solid %s;border-radius:22px;overflow:hidden;background:var(--surface,#fff);color:inherit!important;text-decoration:none!important}'
       '.mst img{width:100%%;height:100%%;min-height:124px;object-fit:cover;display:block}.mst b{display:block;font:800 20px/1.25 Unbounded,Nunito,sans-serif;margin-bottom:4px}.mst span{display:block;padding:12px 16px 12px 0;font-size:16px;line-height:1.4}.mst em{display:inline-block;margin-top:8px;font-style:normal;font-weight:800;background:%s;color:#fff;border-radius:12px;padding:9px 16px}'
       '@media(max-width:560px){.mst{grid-template-columns:1fr}.mst img{height:150px}.mst span{padding:12px 16px 16px}}')
for k, q in CITY.items():
    p = f"/home/claude/infohab/{k}-klas/index.html"
    s = open(p, encoding="utf-8").read()
    s = re.sub(r"<!--misto-->.*?<!--/misto-->", "", s, flags=re.S)
    b = (f'<!--misto--><style>{CSS % (q["c"][0], q["c"][2])}</style><a class="mst" href="/misto/{"" if k == 6 else f"{k}/"}"><img src="/media/demo/s/misto{k}.webp" width="640" height="360" alt="3D-місто {k} класу. {q["desc"]}" loading="lazy">'
         f'<span><b>🏰 Твоє місто {k} класу</b>Кожна пройдена тема додає споруду, а проєкт робить її золотою.<br><em>Подивитися місто →</em></span></a><!--/misto-->')
    m = re.search(r'<div class="tools">', s)
    assert m, f"{p}: не знайдено місце для картки"
    s = s[:m.start()] + b + s[m.start():]
    open(p, "w", encoding="utf-8").write(s)
print("misto_apply: ок")
