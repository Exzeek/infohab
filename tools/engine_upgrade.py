#!/usr/bin/env python3
"""Оновлення рушія місії в уже готових уроках (ігрова біблія «Інфо-хаб»). Ідемпотентний.
1) Етап 2 гейміфікації: «⏭ Пропустити етап (0 балів)» у місії видно з першого кроку, а не після 2 помилок
(ігрова біблія: «пропустити можна будь-яке питання»). Кнопку з miss() виносимо в addSkip(i) і викликаємо зі stageCard.

2) П.10 біблії «куди дивитися»: у етапі-коді після помилки підсвічується рядок першої помилки й підказка каже його номер."""
import glob, os, re, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
HEAD = 'if(items[i].err>=2&&!items[i].done&&cards[i]&&!cards[i].querySelector(".skipb")){'
def block(s, start):
    """повертає кінець {...}, що починається з s[start]=='{'"""
    d = 0
    for k in range(start, len(s)):
        c = s[k]
        if c == '{': d += 1
        elif c == '}':
            d -= 1
            if d == 0: return k + 1
    raise ValueError("unbalanced")
done = skip = 0
for p in sorted(glob.glob(os.path.join(ROOT, "a/*/index.html"))):
    s = open(p, encoding="utf-8").read()
    if "function addSkip(i)" in s: skip += 1; continue
    if s.count(HEAD) != 1 or "function stageCard(S,i){" not in s: continue
    a = s.index(HEAD); b = block(s, a + len(HEAD) - 1)
    body = s[a + len(HEAD):b - 1]
    s = s[:a] + "addSkip(i);" + s[b:]
    fn = 'function addSkip(i){ if(items[i].done||!cards[i]||cards[i].querySelector(".skipb")) return;' + body + '}\n'
    s = s.replace("function stageCard(S,i){", fn + "function stageCard(S,i){", 1)
    # кнопку додаємо одразу після побудови етапу (будь-який тип і шаблон рядка)
    s2, n = re.subn(r'(function stageCard\(S,i\)\{[\s\S]*?cards\.push\(card\);[\s\S]*?\(S,i,body,fb\);)( [^\n]*?\})', r'\1 addSkip(i);\2', s, count=1)
    if n != 1: print("NO stageCard tail", p); continue
    open(p, "w", encoding="utf-8").write(s2); done += 1
print("пропуск етапу — змінено:", done, "уже було:", skip)

# ---- 2) «куди дивитися» в етапі code ----
OLD = 'const h=S.blanks.map((b,k)=>inputs[k].classList.contains("bad")&&b.hint?b.hint:null).filter(Boolean); miss(i,go,"Перевір пропуски з червоною рамкою. "+(h[0]||""),fb);'
NEW = ('const h=S.blanks.map((b,k)=>inputs[k].classList.contains("bad")&&b.hint?b.hint:null).filter(Boolean); '
       'const fl=[...pre.children].findIndex(l=>l.querySelector("input.cblank.bad")); [...pre.children].forEach((l,n)=>l.classList.toggle("look",n===fl)); '
       'miss(i,go,(fl>=0?"👀 Дивись на рядок "+(fl+1)+" — там перша помилка. ":"")+"Перевір пропуски з червоною рамкою. "+(h[0]||""),fb);')
OK_OLD = 'inputs.forEach(x=>x.disabled=true); fb.className="fb ok";'
OK_NEW = 'inputs.forEach(x=>x.disabled=true); [...pre.children].forEach(l=>l.classList.remove("look")); fb.className="fb ok";'
CSS_OLD = '.codebox .cl{min-height:1.7em}'
CSS_NEW = '.codebox .cl{min-height:1.7em}.codebox .cl.look{background:rgba(255,176,32,.22);box-shadow:inset 4px 0 0 #ffb020;outline:2px dashed #ffb020;outline-offset:1px;border-radius:4px}'
n2 = 0
for p in sorted(glob.glob(os.path.join(ROOT, "a/*/index.html"))):
    s = open(p, encoding="utf-8").read()
    if OLD not in s or 'classList.toggle("look"' in s: continue
    assert s.count(OLD) == 1 and s.count(OK_OLD) == 1 and s.count(CSS_OLD) >= 1, p
    s = s.replace(OLD, NEW).replace(OK_OLD, OK_NEW).replace(CSS_OLD, CSS_NEW, 1)
    open(p, "w", encoding="utf-8").write(s); n2 += 1
print("«куди дивитися» в етапі-коді — змінено:", n2)
