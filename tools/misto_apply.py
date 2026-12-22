#!/usr/bin/env python3
"""Картка «Місто 6 класу» на /6-klas/ (вхід у /misto/). Ідемпотентно; крок rebuild.sh після сторінок класів."""
import re
P = "/home/claude/infohab/6-klas/index.html"
s = open(P, encoding="utf-8").read()
s = re.sub(r"<!--misto-->.*?<!--/misto-->", "", s, flags=re.S)
B = ('<!--misto--><style>.mst{display:grid;grid-template-columns:minmax(0,220px) 1fr;gap:0 18px;align-items:center;margin:14px 0;border:3px solid #2f9e4f;border-radius:22px;overflow:hidden;background:var(--surface,#fff);color:inherit!important;text-decoration:none!important}'
     '.mst img{width:100%;height:100%;min-height:124px;object-fit:cover;display:block}.mst b{display:block;font:800 20px/1.25 Unbounded,Nunito,sans-serif;margin-bottom:4px}.mst span{display:block;padding:12px 16px 12px 0;font-size:16px;line-height:1.4}.mst em{display:inline-block;margin-top:8px;font-style:normal;font-weight:800;background:#1f6b38;color:#fff;border-radius:12px;padding:9px 16px}'
     '@media(max-width:560px){.mst{grid-template-columns:1fr}.mst img{height:150px}.mst span{padding:12px 16px 16px}}</style>'
     '<a class="mst" href="/misto/"><img src="/media/demo/s/misto6.webp" width="640" height="360" alt="3D-місто 6 класу: студія, теплиця, вежа, майстерня й обсерваторія" loading="lazy"><span><b>🏰 Твоє місто 6 класу</b>Кожна пройдена тема додає споруду, а проєкт робить її золотою.<br><em>Подивитися місто →</em></span></a><!--/misto-->')
m = re.search(r'<div class="tools">', s)
assert m, "не знайдено місце для картки"
s = s[:m.start()] + B + s[m.start():]
open(P, "w", encoding="utf-8").write(s)
print("misto_apply: ок")
