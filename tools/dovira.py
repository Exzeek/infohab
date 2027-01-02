#!/usr/bin/env python3
"""Довіра (аудит, робота 8): «Як учителі використовують urokinfo» на головній і на /pro-proekt/, «Як ми перевіряємо матеріали».
Історії лише справжні й лише з дозволу: tools/data/dosvid.json, порожній список — блоку на сайті немає.
[{"n":"Ім'я","s":"школа, місто","k":"6","t":"слова вчителя","u":"/a/…/","ut":"назва уроку","foto":"/media/dosvid/x.webp","alt":"що на фото","data":"2027-01-20","dozvil":"лист від 20.01.2027"}]
dozvil — звідки дозвіл на публікацію (на сайт не йде), без нього збірка зупиняється. На фото без облич учнів, якщо немає згоди батьків."""
import datetime, html, json, os, pathlib, re
R = pathlib.Path(__file__).resolve().parent.parent; E = lambda s: html.escape(str(s), quote=True)
D = json.loads((R / "tools/data/dosvid.json").read_text(encoding="utf-8"))
for x in D:
    assert all(str(x.get(q, "")).strip() for q in ("n", "s", "t", "data", "dozvil")), f"dosvid.json: бракує полів (n, s, t, data, dozvil): {x.get('n')}"
    datetime.date.fromisoformat(x["data"]); f = x.get("foto")
    assert not f or ((R / f.strip("/")).exists() and x.get("alt")), f"dosvid.json: немає файлу {f} або опису фото"
CSS = ("<style>.dsv{margin:28px 0 8px}.dsv>h2{font:800 22px/1.2 Unbounded,Nunito,sans-serif;margin:0 0 12px}.dsv .dg{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,270px),1fr));gap:14px}"
       ".dsv figure{margin:0;background:var(--surface,var(--s,#fff));border:1px solid var(--line,#dfe4ee);border-radius:18px;overflow:hidden;display:flex;flex-direction:column}.dsv img{display:block;width:100%;height:auto;aspect-ratio:16/10;object-fit:cover}"
       ".dsv blockquote{margin:0;padding:16px 16px 8px;font-size:17px;line-height:1.5}.dsv figcaption{padding:0 16px 16px;margin-top:auto;font-size:15.5px}.dsv figcaption b{display:block}.dsv figcaption a{font-weight:700;color:var(--c-text,var(--accent,var(--acc,#2f5bea)))}</style>")
def card(x):
    im = f'<img src="{E(x["foto"])}" alt="{E(x["alt"])}" loading="lazy" width="640" height="400">' if x.get("foto") else ""
    kl = f', {E(x["k"])} клас' if x.get("k") else ""; u = f'<br><a href="{E(x["u"])}">{E(x.get("ut") or "Відкрити цей урок")}</a>' if x.get("u") else ""
    return f'<figure>{im}<blockquote>{E(x["t"])}</blockquote><figcaption><b>{E(x["n"])}</b>{E(x["s"])}{kl}{u}</figcaption></figure>'
def block(n):
    L = sorted(D, key=lambda x: x["data"], reverse=True)[:n]
    return f'<!--dosvid-->{CSS}<section class="dsv" id="dosvid" aria-labelledby="dsvH"><h2 id="dsvH">Як учителі використовують urokinfo</h2><div class="dg">{"".join(map(card, L))}</div></section><!--/dosvid-->' if L else ""
ROZK = ('<p><b>Провели урок з urokinfo?</b> Розкажіть, як він пройшов. На сайті покажемо вашу історію лише з вашого дозволу.</p><p><button class="btn" onclick="UFBgo(\'teacher\')" '
        'style="border:0;background:#5b3cc4;color:#fff;border-radius:12px;padding:12px 16px;font:800 16px Nunito,sans-serif;cursor:pointer">🍎 Розповісти про урок</button></p>')
PER = ('<!--perevirka--><h2 id="perevirka">Як ми перевіряємо матеріали</h2><div class="box"><p>До кожного завдання ставимо чотири питання:</p><ul class="st">'
       '<li>Чи правильна відповідь і чи немає другої правильної?</li><li>Чи точний факт і чи збігається він із підручником?</li><li>Чи зрозуміло з першого читання, що зробити?</li><li>Чи підходять слова й складність для цього класу?</li></ul>'
       '<p>Якщо урок переглянув учитель, на його сторінці є рядок <b>«Зміст перевірив учитель»</b> з датою. Немає рядка, отже вчитель цей урок ще не переглядав.</p>'
       '<p>Під кожним завданням уроку є кнопка <b>«Знайшли помилку?»</b>. Повідомлення одразу показує авторові, про яке завдання йдеться.</p>'
       '<p>Перед оновленням сайту програма проходить основні дії так, як їх робить учень і вчитель: відкрити урок, виконати вправи, здати роботу, провести урок у Пульті.</p></div>' + block(50) + f'<div class="box" id="rozkazhit">{ROZK}</div><!--/perevirka-->')
def put(p, pat, new, before):
    f = R / p; s = o = f.read_text(encoding="utf-8"); s = re.sub(pat, "", s, flags=re.S)
    assert s.count(before) == 1, (p, before)
    s = s.replace(before, new + before)
    if s != o: f.write_text(s, encoding="utf-8")
put("index.html", r"<!--dosvid-->.*?<!--/dosvid-->", block(3), "<!--khto-->")
put("pro-proekt/index.html", r"<!--perevirka-->.*?<!--/perevirka-->", PER, '<h2 id="prava">')
print(f"dovira: історій учителів {len(D)}")
