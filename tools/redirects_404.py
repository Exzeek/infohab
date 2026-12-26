#!/usr/bin/env python3
"""Сторінки-переадресації для адрес, які Google знайшов як 404 (Search Console, 18.12.2026).
/3, /5, /6, /14 — коди уроків без нулів (003, 005, 006, 014), /10, /12, /15 — те саме: у коді уроків є рядки «/12», і Google бере їх за адреси; /a/ — список уроків; /kontrolna/data/ — дані контрольної;
/st/ і /pj/ — уривки адрес бази в коді сторінок (Search Console, 26.12.2026), ведуть на «Мій проєкт»."""
import os,re
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def page(p,u,t):
  os.makedirs(os.path.join(R,p),exist_ok=True)
  open(os.path.join(R,p,'index.html'),'w').write(f'<!DOCTYPE html><html lang="uk"><head><meta charset="utf-8"><title>{t}</title><meta name="robots" content="noindex"><link rel="canonical" href="https://urokinfo.com.ua{u.split("?")[0]}"><meta http-equiv="refresh" content="0;url={u}"><script>location.replace("{u}"+location.hash)</script></head><body><p><a href="{u}">{t}</a></p></body></html>')
for s in ['3','5','6','10','12','14','15']:
  c=s.zfill(3);h=open(os.path.join(R,c,'index.html')).read()
  u=re.search(r'url=([^"]+)"',h).group(1);t=re.search(r'<title>([^<]*)',h).group(1)
  page(s,u,t)
page('a','/vse/','Бібліотека інтерактивів з інформатики')
page('kontrolna/data','/kontrolna/','Семестрова контрольна')
page('st','/skrynia/proekt/','Мій проєкт')
page('pj','/skrynia/proekt/','Мій проєкт')
