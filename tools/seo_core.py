#!/usr/bin/env python3
"""Правки за семантичним ядром (18.12.2026, документ «urokinfo: семантичне ядро і план сторінок»).

Що робить (ідемпотентно, запускається з rebuild.sh одразу після env_seo.py):
  1. TD — title, og:title і description зі словами, якими шукають (≤ 65 / ≤ 160 символів).
  2. BLOCK — статичний текст для повноекранних застосунків (Барвинка, Простір 3D, 3D-ігри):
     H1 (або H2, якщо H1 уже є), що це, для кого, як на уроці, часті питання, схожі середовища.
     У застосунках на весь екран блок прихований візуально (як для екранних читачів): не ламає сітку й не додає прокрутки.
  3. FAQ — «Часті питання» і «Схоже» всередині блоку env_seo.py для середовищ.
  4. Заголовки екранів тем 2–4 класу: «2 клас · Т13 · Назва» → «Назва — інформатика 2 клас».
  5. Сторінки «Інформатика N клас <автор>» з відповідності тем підручника урокам (site/ktp_authors.json,
     та сама, що в КТП) і посилання на них зі сторінок класів.
  6. Збірка «Квести й ігри з інформатики» /kvesty/.
  7. Нові адреси в sitemap.xml.
"""
import html, json, os, re, sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from env_seo import CSS as ENV_CSS  # спільний вигляд блоку «Для вчителя»

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
E = lambda s: html.escape(str(s), quote=True)
SITE = "https://urokinfo.com.ua"


def rd(p):
    return open(os.path.join(ROOT, p), encoding="utf-8").read()


def wr(p, s):
    open(os.path.join(ROOT, p), "w", encoding="utf-8").write(s)


# ---------------------------------------------------------------- 1. title + description
TD = {
 "barvynka": ("Розмальовки онлайн для дітей — Барвинка: малюй і оживляй у 3D",
   "Безкоштовні розмальовки онлайн для дітей на планшеті й комп'ютері: за номерами, живі фарби, мандали, піксель-код і свій герой, що оживає в 3D."),
 "prostir-3d": ("3D-моделювання для дітей онлайн безкоштовно — Простір 3D",
   "3D-моделювання для дітей у браузері: лінії в повітрі, фігури, малюнок-контур → 3D-модель і файл STL для 3D-друку. 2–9 клас, без реєстрації."),
 "seredovyshcha/multstudiia": ("Створити мультик онлайн безкоштовно — МультСтудія 3D для дітей",
   "Створи мультфільм онлайн сам: 3D-сцена, свій намальований герой, алгоритм дій, озвучка й відео. Без реєстрації, для 2–7 класу й уроків інформатики."),
 "seredovyshcha/tablytsi": ("ТаблиціЛаб — тренажер Excel і електронних таблиць онлайн",
   "Безкоштовний тренажер електронних таблиць, як Excel, у браузері: формули, сортування, фільтр, діаграми, файл .xlsx. Автоперевірка, 7–9 клас."),
 "seredovyshcha/dokument": ("ДокументЛаб — тренажер Word онлайн для учнів 5–9 класу",
   "Безкоштовний тренажер текстового редактора, як Word, у браузері: шрифти, абзаци, списки, таблиці, файл .docx. Завдання з автоперевіркою."),
 "seredovyshcha/prezentatsiia": ("ПрезентаціяЛаб — створити презентацію онлайн, 6–9 клас",
   "Редактор презентацій, як PowerPoint, у браузері: теми, фото, діаграми, анімація, показ і файл .pptx. Безкоштовно, з автоперевіркою для 6–9 класу."),
 "seredovyshcha/klaviatura": ("Клавіатурний тренажер для дітей українською — онлайн, 2–4 клас",
   "Безкоштовний клавіатурний тренажер для дітей українською: домашній ряд, слабкі клавіші, ігри й гонка з Бітом. Онлайн, без реєстрації."),
 "seredovyshcha/myshka-klaviatura": ("Тренажер мишки для дітей онлайн — мишка й клавіатура, 2–4 клас",
   "Тренажер мишки для дітей: клік, подвійне клацання, перетягування, прокручування, а потім перші клавіші. Безкоштовно, українською, 2–4 клас."),
 "seredovyshcha/dyzain": ("ДизайнЛаб — створити плакат онлайн безкоштовно, 5–8 клас",
   "Створи плакат, інфографіку, колаж чи допис для соцмережі онлайн: фігури, текст, фото й чек-лист до кожного завдання. Безкоштовно, 5–8 клас."),
 "seredovyshcha/vektor": ("ВекторЛаб — векторний графічний редактор онлайн українською",
   "Векторний графічний редактор онлайн українською для 8 класу: примітиви, градієнт, обведення, групи, текст, макет і прототип. Безкоштовно."),
 "rybalka": ("Рибалка 3D — гра на швидкість друку для дітей, 2–6 клас",
   "Тренажер друку у формі 3D-гри: набирай літери, слова й речення українською, щоб упіймати рибу. Швидкість і точність видно в Пульті."),
 "fortetsia": ("Гра про кібербезпеку для дітей — Кібер-фортеця 3D, 4–9 клас",
   "Безкоштовна 3D-гра про безпеку в інтернеті: пропускай справжні листи й зупиняй фішинг, віруси й шахраїв. Для уроків 4–9 класу."),
 "hramaisternia": ("Створи свою гру онлайн без програмування — ГраМайстерня 3D",
   "Конструктор 3D-ігор для учнів: поле, герой, монети, вороги й правила «КОЛИ — ТО». Пройди сам і дай посилання другу. Безкоштовно, 4–9 клас."),
 "kosmos": ("Алгоритми для дітей онлайн — Космодиспетчер, 3D-гра з блоками",
   "3D-гра на алгоритми: склади програму з блоків, як у Scratch, і проведи марсохід до бази. Повторення, умови, цикли. Безкоштовно, 2–6 клас."),
 "instrumenty/ihry": ("Ігри з інформатики для інтерактивної дошки — на весь клас",
   "Ігри з інформатики для інтерактивної дошки й проєктора: вікторини, командні битви й 3D-ігри на урок. Безкоштовно, без реєстрації, 2–11 клас."),
 "kontrolna": ("Семестрова контрольна з інформатики онлайн — НУШ, з автоперевіркою",
   "Семестрова контрольна робота з інформатики онлайн за НУШ: завдання з автоперевіркою, результати учнів у Пульті й журналі. Безкоштовно."),
}
for k in range(2, 10):
    TD[f"{k}-klas"] = (f"Уроки інформатики {k} клас НУШ — інтерактивні вправи й ігри",
        f"Інтерактивні уроки інформатики {k} клас НУШ: вправи з автоперевіркою, квести, ігри на дошку й практичні. Безкоштовно, без реєстрації.")


def set_td(s, t, d):
    s = re.sub(r"<title>[^<]*</title>", lambda m: f"<title>{E(t)}</title>", s, count=1)
    s = re.sub(r'(<meta property="og:title" content=")[^"]*(")', lambda m: m.group(1) + E(t) + m.group(2), s, count=1)
    if d:
        if re.search(r'<meta name="description" content="[^"]*"', s):
            s = re.sub(r'(<meta name="description" content=")[^"]*(")', lambda m: m.group(1) + E(d) + m.group(2), s, count=1)
        else:
            s = s.replace("</title>", f'</title><meta name="description" content="{E(d)}">', 1)
        s = re.sub(r'(<meta property="og:description" content=")[^"]*(")', lambda m: m.group(1) + E(d) + m.group(2), s, count=1)
    return s


def ihry_title(s, k):
    """/N-klas/ihry/: «X: ігри року — інформатика N клас» → «Ігри з інформатики N клас онлайн — X»."""
    m = re.search(r"<title>([^<]*)</title>", s)
    if not m:
        return s
    t = html.unescape(m.group(1))
    if t.startswith("Ігри з інформатики"):
        return s
    name = re.split(r"\s+—\s+", t)[0]
    name = re.sub(r":?\s*ігри року$|:?\s*ігри на великий екран$", "", name, flags=re.I).strip()
    new = f"Ігри з інформатики {k} клас онлайн" + (f" — {name}" if name and name.lower() != "ігри на великий екран" else " — на великий екран")
    if len(new) > 65:
        new = f"Ігри з інформатики {k} клас онлайн — на великий екран"
    return set_td(s, new, None)


# ---------------------------------------------------------------- 2. статичний блок для повноекранних сторінок
BLOCK = {
 "barvynka": dict(
   h="Барвинка — розмальовки онлайн для дітей",
   p=["Барвинка — студія розмальовок для планшета й комп'ютера. Діти розфарбовують готові сторінки з героями «Хвостатої команди» або власний малюнок: живими фарбами (акварель, олівець, пастель, метал, блискітки), заливкою без протікань, за номерами чи з дзеркальною симетрією для мандал.",
      "Розмальовка не закінчується картинкою. Готового героя можна вирізати, перетворити на 3D-героя й оживити: він стрибає, гойдається чи танцює, а відео можна зберегти. Фото перетворюється на піксель-код, де кожне число — колір, як у пам'яті комп'ютера."],
   who="Діти 5–10 років удома й учні 2–4 класу на уроках інформатики. Працює в браузері на планшеті, телефоні чи комп'ютері, без реєстрації й реклами.",
   how="Почніть з розмальовки за номерами — це перша розмова про те, як комп'ютер кодує кольори. Далі учні малюють свого героя і через 🎒 Рюкзак переносять його в МультСтудію 3D чи Простір 3D.",
   faq=[("Чи можна роздрукувати розмальовку?", "Так. Кнопка «🖨️ Друк» робить листівку «Вітаю!», ляльку-вирізанку з підставкою або дві розмальовки на аркуші A4."),
        ("Чи є розмальовки за номерами?", "Так, режим «🔢 За номерами» працює з будь-якою сторінкою: кожна ділянка має число, а число — свій колір."),
        ("Чи працює на планшеті й iPad?", "Так, Барвинка зроблена для дотику: зум двома пальцями, стилус, великі кнопки. На комп'ютері працює мишею."),
        ("Чи є святкові розмальовки?", "Так, категорія «Свята»: Новий рік, Різдво, Миколай, Великдень, День матері, 1 вересня й інші. Їх можна й роздрукувати.")],
   rel=[("Святкові розмальовки", "/rozmalovky/svyata/"), ("МультСтудія 3D", "/seredovyshcha/multstudiia/"), ("Простір 3D", "/prostir-3d/"), ("ФотоЛаб", "/seredovyshcha/fotolab/"), ("ДизайнЛаб", "/seredovyshcha/dyzain/")]),
 "prostir-3d": dict(
   h="Простір 3D — 3D-моделювання для дітей онлайн",
   p=["Простір 3D — найпростіший вхід у 3D-моделювання прямо в браузері. Учні малюють об'ємними лініями в повітрі, ставлять і рухають фігури, змінюють розмір і товщину, а намальований контур одним кліком перетворюють на 3D-модель з висотою, закруткою й звуженням.",
      "Готову модель можна зберегти файлом STL (до 8 см) і надрукувати на 3D-принтері. Малюнок із Барвинки переходить у Простір 3D кнопкою, тож дитина бачить шлях від плаского малюнка до об'ємної речі."],
   who="2–9 клас. Без встановлення програм і реєстрації; на шкільному комп'ютері, планшеті чи телефоні.",
   how="10 хвилин: намалюйте контур тварини, підніміть його в 3D, порівняйте з класом, у кого модель стійкіша. Старшим — задача на розміри для 3D-друку. Це перший крок перед Tinkercad чи Blender.",
   faq=[("Чим Простір 3D відрізняється від Tinkercad?", "Тут не потрібні акаунт і англійський інтерфейс: перша модель виходить за кілька хвилин. Коли учні освояться, легше перейти до Tinkercad чи Blender."),
        ("Як надрукувати модель на 3D-принтері?", "Натисніть збереження STL: файл відкриває програма будь-якого 3D-принтера. Тонкі лінії краще робити товщими."),
        ("З якого класу можна?", "З 2 класу: малювання лініями й контур → 3D. Розміри, масштаб і підготовка до друку — для 5–9 класу.")],
   rel=[("Барвинка", "/barvynka/"), ("МультСтудія 3D", "/seredovyshcha/multstudiia/"), ("ГраМайстерня 3D", "/hramaisternia/")]),
 "fortetsia": dict(
   h="Кібер-фортеця — гра про кібербезпеку для дітей",
   p=["Кібер-фортеця — 3D-гра, де учень захищає «фортецю» свого комп'ютера. До воріт підходять листи, повідомлення й посилання: справжні треба пропустити, а фішинг, віруси, фальшиві сайти й шахраїв — зупинити. Боси перевіряють, чи учень пам'ятає про надійні паролі й особисті дані.",
      "Гра закриває типові теми безпеки в інтернеті з програми 4–9 класу: ознаки фішингу, надійний пароль, двофакторна автентифікація, що не можна публікувати про себе."],
   who="4–9 клас. Добре підходить до уроків безпеки й до Дня безпечного інтернету в лютому.",
   how="Учні грають 10–15 хвилин за кодом із дошки, вчитель бачить рівні й помилки в Пульті. Після гри обговоріть найхитріший лист і запишіть ознаки шахрайства на дошці.",
   faq=[("Чим відрізняється від Spoofy чи Interland?", "Кібер-фортеця прив'язана до уроку: учень входить за кодом класу, а вчитель бачить прогрес кожного й може поставити оцінку."),
        ("Чи потрібен потужний комп'ютер?", "Ні, гра працює в браузері на звичайному шкільному ПК і на планшеті."),
        ("Що взяти після гри?", "КіберЩит — тренажер на фішинг у SMS, листах і QR-кодах, і тему «Безпека в інтернеті» з уроками для кожного класу.")],
   rel=[("КіберЩит", "/seredovyshcha/kibershchyt/"), ("Безпека в інтернеті", "/tema/bezpeka/"), ("Поштова скринька", "/seredovyshcha/poshta/")]),
 "rybalka": dict(
   h="Рибалка — гра на швидкість друку для дітей",
   p=["Рибалка — тренажер друку у формі 3D-гри. Набери літеру-приманку — почнеться покльовка, а щоб витягнути рибу, треба швидко й без помилок надрукувати слово чи речення. Що краще друкуєш, то рідкісніша риба в колекції.",
      "Гра підлаштовується під клас: у 2 класі — окремі літери й склади, далі — слова й речення українською. Рекорди, підказки щодо пальців і слабких клавіш допомагають тренуватися щодня по 5 хвилин."],
   who="2–6 клас; удома теж працює. Безкоштовно, без реєстрації.",
   how="5–7 хвилин на початку уроку. У Пульті видно швидкість, точність і клавіші, на яких учні помиляються найчастіше. Для «Друку Єдності» є готовий урок із заміром «Старт» і «Фініш».",
   faq=[("Чим відрізняється від клавіатурного тренажера?", "Клавіатурний тренажер вчить, де клавіші й як ставити пальці. Рибалка — гра, щоб тренувати швидкість, коли основи вже є."),
        ("Чи є українська розкладка?", "Так, усі слова й речення українською, з апострофом і ґ."),
        ("Як побачити результати класу?", "Запустіть урок у Пульті: кожна спіймана рибка, швидкість і помилки учнів приходять наживо.")],
   rel=[("Клавіатурний тренажер", "/seredovyshcha/klaviatura/"), ("Мишка й клавіатура", "/seredovyshcha/myshka-klaviatura/"), ("Ігри на дошку", "/instrumenty/ihry/")]),
 "hramaisternia": dict(
   h="ГраМайстерня 3D — створи свою гру без програмування",
   p=["ГраМайстерня — конструктор 3D-ігор для учнів. Намалюй поле, розстав героя, монети, ключі, двері, шипи, ворогів, телепорти й персонажів із питаннями, а потім задай правила «КОЛИ — ТО»: що стається, коли герой торкається ворога чи збирає всі монети.",
      "Гру треба пройти самому — лише тоді з'являється посилання для друга й місце в галереї класу. Так учні на практиці вчать умови, події й тестування, як справжні розробники ігор."],
   who="4–9 клас. У ГраМайстерні три зали: 3D-конструктор, катапульта на справжній фізиці й гра кодом на JavaScript для 8–9 класу.",
   how="Перший урок — лабіринт за шаблоном, другий — власна гра й обмін посиланнями. У Пульті з'являється «Ярмарок ігор» з балами за чек-листом.",
   faq=[("Чи треба вміти програмувати?", "Ні. Правила складаються з готових блоків «КОЛИ — ТО», як у Scratch, але без коду."),
        ("Як поділитися грою?", "Пройди свою гру до кінця — і з'явиться посилання. Друг відкриє його без реєстрації й зможе зробити ремікс."),
        ("Що є, крім лабіринту?", "Збирач монет, квест-вікторина з персонажами-питаннями і Танкодром «Біт» — поле бою, де треба захистити базу-сервер.")],
   rel=[("Танкодром «Біт»", "/hramaisternia/tankodrom/"), ("Космодиспетчер", "/kosmos/"), ("РобоАрена 3D", "/seredovyshcha/roboarena/")]),
 "hramaisternia/tankodrom": dict(
   h="Танкодром «Біт» — збудуй поле бою і захисти базу-сервер",
   p=["Танкодром «Біт» — зала ГраМайстерні, де учні будують власний рівень із цегли, броні, води й кущів, налаштовують правила «КОЛИ — ТО» й бонуси, а потім захищають базу-сервер самі або вдвох.",
      "Гра вчить мислити як розробник: перевірити, чи рівень прохідний, збалансувати ворогів і бонуси, дати другові посилання й подивитися, як він впорається."],
   who="4–9 клас, на уроці чи вдома. Безкоштовно, у браузері.",
   how="Дайте учням 15 хвилин на свій рівень, потім обмін посиланнями в парах і коротке обговорення: що робить рівень цікавим, а що — нечесним.",
   faq=[("Чи можна грати вдвох?", "Так, на одній клавіатурі, захищаючи одну базу."),
        ("Чим Танкодром пов'язаний з інформатикою?", "Правила «КОЛИ — ТО» — це умови й події, а збалансувати рівень — це тестування й налагодження.")],
   rel=[("ГраМайстерня 3D", "/hramaisternia/"), ("РобоАрена 3D", "/seredovyshcha/roboarena/")]),
}

FULL = {"barvynka", "prostir-3d", "fortetsia", "rybalka", "hramaisternia", "hramaisternia/tankodrom"}

CSS_X = ('<style>.envt.seoc-off{position:absolute;top:0;left:0;width:1px;height:1px;margin:0;overflow:hidden;clip-path:inset(50%);border:0}'
         '.envt summary h2{font:800 1rem/1.2 Unbounded,Nunito,system-ui,sans-serif;margin:0;flex:1;color:inherit;text-transform:none;letter-spacing:0}'
         '.envt .seoc-q{font-weight:800;margin:10px 0 2px}.envt .seoc-rel a{display:inline-block;margin:0 10px 4px 0}</style>')


def faq_html(faq, rel):
    out = ""
    if faq:
        out += "<h2>Часті питання</h2>" + "".join(f'<p class="seoc-q">{E(q)}</p><p>{E(a)}</p>' for q, a in faq)
    if rel:
        out += '<h2>Схожі середовища</h2><p class="seoc-rel">' + "".join(f'<a href="{E(u)}">{E(n)}</a>' for n, u in rel) + "</p>"
    return out


def block(slug, b, has_h1):
    tag = "h2" if has_h1 else "h1"
    cls = "envt seoc-off" if slug in FULL else "envt"
    paras = "".join(f"<p>{E(x)}</p>" for x in b["p"])
    return ("<!--seocore-->" + ENV_CSS + CSS_X +
            f'<section class="{cls}" aria-labelledby="seoc-h"><details><summary><{tag} id="seoc-h">{E(b["h"])}</{tag}>'
            '<span class="envt-m">Про середовище для вчителя</span></summary><div class="envt-b">' + paras +
            f'<h2>Для кого</h2><p>{E(b["who"])}</p><h2>Як провести на уроці</h2><p>{E(b["how"])}</p>' +
            faq_html(b.get("faq"), b.get("rel")) +
            '<p><small>Усі середовища: <a href="/seredovyshcha/">каталог тренажерів</a> · <a href="/kvesty/">квести й ігри</a></small></p>'
            "</div></details></section><!--/seocore-->")


# ---------------------------------------------------------------- 3. часті питання в блоці env_seo
FAQ = {
 "seredovyshcha/multstudiia": ([
   ("Як створити мультик на комп'ютері безкоштовно?", "Відкрийте МультСтудію 3D у браузері: оберіть фон і героїв, складіть для кожного алгоритм дій, зніміть кадри й натисніть запис відео. Нічого встановлювати не треба."),
   ("Чи можна створити мультик на телефоні чи планшеті?", "Так, МультСтудія працює на сенсорному екрані. Для довгого мультика з кількома сценами зручніше комп'ютер."),
   ("Чим це краще за мультик зі ШІ?", "Тут дитина сама придумує сюжет, малює героя й складає алгоритм — це і є урок інформатики. ШІ зробить ролик замість дитини."),
   ("Чи можна взяти свого намальованого героя?", "Так: намалюйте героя в Барвинці, покладіть у 🎒 рюкзак — і він з'явиться в МультСтудії з ногами, що ходять.")],
   [("Барвинка", "/barvynka/"), ("Простір 3D", "/prostir-3d/"), ("ФотоЛаб", "/seredovyshcha/fotolab/")]),
 "seredovyshcha/tablytsi": ([
   ("Чи схожий ТаблиціЛаб на Excel?", "Так: ті самі клітинки, формули, сортування, фільтр і діаграми. Файл зберігається у .xlsx і відкривається в Excel чи LibreOffice."),
   ("Чи можна без встановлення Excel?", "Так, усе працює в браузері на будь-якому шкільному комп'ютері, планшеті чи Chromebook."),
   ("Як перевіряються завдання?", "Сторінка сама рахує й перевіряє відповіді, а вчитель бачить результат кожного учня в Пульті.")],
   [("ДокументЛаб", "/seredovyshcha/dokument/"), ("ПрезентаціяЛаб", "/seredovyshcha/prezentatsiia/"), ("Кав'ярня «Байт»", "/seredovyshcha/kaviarnia/")]),
 "seredovyshcha/dokument": ([
   ("Чи схожий ДокументЛаб на Word?", "Так: шрифти, абзаци, стилі заголовків, списки, таблиці й зображення. Документ зберігається у справжній файл .docx."),
   ("Для якого класу?", "Набори є для 5–9 класу: від першого форматування тексту до документа зі змістом і таблицями.")],
   [("ТаблиціЛаб", "/seredovyshcha/tablytsi/"), ("ПрезентаціяЛаб", "/seredovyshcha/prezentatsiia/"), ("Кав'ярня «Байт»", "/seredovyshcha/kaviarnia/")]),
 "seredovyshcha/klaviatura": ([
   ("З якого віку можна?", "З 7 років, коли дитина знає літери. Для 2 класу є вправи на окремі клавіші й домашній ряд."),
   ("Скільки треба тренуватися?", "5–10 хвилин щодня дають більше, ніж одна довга година раз на тиждень."),
   ("Що робити, коли основи вже є?", "Перейти до гри Рибалка 3D: там швидкість друку тренується на словах і реченнях.")],
   [("Рибалка 3D — гра на швидкість друку", "/rybalka/"), ("Мишка й клавіатура", "/seredovyshcha/myshka-klaviatura/")]),
 "seredovyshcha/myshka-klaviatura": ([
   ("Що вміє дитина після тренажера?", "Клацати, двічі клацати, перетягувати, прокручувати й вводити перші літери — усе, що потрібно для подальших уроків."),
   ("Чи працює на сенсорній дошці?", "Так, але для вправ із мишкою краще звичайний комп'ютер.")],
   [("Клавіатурний тренажер", "/seredovyshcha/klaviatura/"), ("Рибалка 3D", "/rybalka/")]),
 "seredovyshcha/kibershchyt": ([
   ("Як навчити дітей розпізнавати фішинг?", "У КіберЩиті учні бачать справжні на вигляд SMS, листи, QR-коди й дзвінки і вирішують, чи це шахраї. Після кожного рішення — пояснення, за якою ознакою це видно.")],
   [("Кібер-фортеця 3D", "/fortetsia/"), ("Поштова скринька", "/seredovyshcha/poshta/")]),
 "seredovyshcha/dyzain": ([
   ("Чим ДизайнЛаб відрізняється від Canva?", "Тут не треба акаунт, а кожне завдання має чек-лист: учень бачить, чи дотримався правил контрасту, композиції й ієрархії тексту.")],
   [("ВекторЛаб", "/seredovyshcha/vektor/"), ("ФотоЛаб", "/seredovyshcha/fotolab/"), ("Барвинка", "/barvynka/")]),
 "kosmos": ([
   ("Чим Космодиспетчер схожий на Scratch?", "Програма складається з блоків, а є ще вигляд Blockly й Python. Але тут одразу є мета: провести марсохід до бази."),
   ("Що можна зробити після 50 рівнів?", "Створити «Свій рівень» і дати посилання другу — він спробує пройти коротшою програмою.")],
   [("ГраМайстерня 3D", "/hramaisternia/"), ("Бджілка-робот", "/seredovyshcha/bdzhilka/"), ("РобоАрена 3D", "/seredovyshcha/roboarena/")]),
}


def inject_faq(s, slug):
    s = re.sub(r"<!--seocfaq-->.*?<!--/seocfaq-->", "", s, flags=re.S)
    if slug not in FAQ or "<!--envseo-->" not in s:
        return s
    faq, rel = FAQ[slug]
    ins = "<!--seocfaq-->" + faq_html(faq, rel) + "<!--/seocfaq-->"
    blk = re.search(r"<!--envseo-->.*?<!--/envseo-->", s, re.S)
    b = blk.group(0)
    i = b.rfind("<p><small>Усі середовища")
    nb = b[:i] + ins + b[i:] if i > 0 else b.replace("</div></details>", ins + "</div></details>", 1)
    if CSS_X not in nb:
        nb = nb.replace("<!--envseo-->", "<!--envseo-->" + CSS_X, 1)
    return s.replace(b, nb, 1)


# ---------------------------------------------------------------- 4. заголовки екранів тем
def lesson_titles():
    n = 0
    for dp, _, fs in os.walk(os.path.join(ROOT, "a")):
        for f in fs:
            if not f.endswith(".html"):
                continue
            p = os.path.join(dp, f)
            s = open(p, encoding="utf-8").read()
            if 'content="noindex' in s[:4000]:
                continue
            m = re.search(r"<title>([^<]*)</title>", s)
            if not m:
                continue
            t = html.unescape(m.group(1)).strip()
            mm = re.match(r"^(\d) клас · Т\d+ · (.+)$", t) or re.match(r"^([\d–]+ клас) · (.+)$", t)
            if not mm:
                continue
            k = mm.group(1) if "клас" in mm.group(1) else mm.group(1) + " клас"
            name = mm.group(2).strip()
            new = f"{name} — інформатика {k}"
            if len(new) > 65:
                new = name if len(name) <= 65 else name[:63].rstrip() + "…"
            s2 = s.replace(m.group(0), f"<title>{E(new)}</title>", 1)
            s2 = re.sub(r'(<meta property="og:title" content=")[^"]*(")', lambda x: x.group(1) + E(new) + x.group(2), s2, count=1)
            if s2 != s:
                open(p, "w", encoding="utf-8").write(s2); n += 1
    return n


# ---------------------------------------------------------------- спільний шаблон нових сторінок
def styles_from(src):
    s = rd(src)
    head = s[: s.find("</head>")]
    st = [x for x in re.findall(r"<style[^>]*>.*?</style>", head, re.S) if 'id="ds-ctext"' not in x]
    return "".join(st)


PAGE_CSS = ('<style>.sc-sec{margin:22px 0}.sc-sec h2{font:800 1.15rem/1.25 Unbounded,Nunito,system-ui,sans-serif;margin:0 0 8px}'
            '.sc-t{list-style:none;padding:0;margin:0;display:grid;gap:8px}'
            '.sc-t li{background:var(--surface,#fff);border:1px solid var(--line,#dfe4ee);border-radius:14px;padding:10px 14px}'
            '.sc-t b{display:block;margin-bottom:4px}.sc-t a{display:inline-block;margin:2px 10px 2px 0;font-weight:700;color:var(--c-text,var(--accent,#2f5bea))}'
            '.sc-t small,.sc-note{color:var(--muted,#5b6578)}.sc-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:10px}'
            '.sc-card{display:block;background:var(--surface,#fff);border:1px solid var(--line,#dfe4ee);border-radius:16px;padding:14px;text-decoration:none;color:inherit}'
            '.sc-card:hover{border-color:var(--accent,#2f5bea)}.sc-card b{display:block;font-size:1.02rem;margin-bottom:4px}.sc-card small{color:var(--muted,#5b6578)}'
            '.sc-card .sc-k{display:inline-block;font:800 12px Nunito,system-ui,sans-serif;border-radius:999px;padding:2px 8px;margin-bottom:6px;background:color-mix(in srgb,var(--accent,#2f5bea) 14%,transparent);color:var(--c-text,var(--accent,#2f5bea))}'
            '.sc-links a{display:inline-block;margin:4px 12px 4px 0;font-weight:700}</style>')


def page(path, src_css, title, desc, crumbs, h1, badge, lead, body):
    url = f"{SITE}/{path}/"
    bc = {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
        {"@type": "ListItem", "position": i + 1, "name": n, "item": SITE + u} for i, (n, u) in enumerate(crumbs)]}
    cp = {"@context": "https://schema.org", "@type": "CollectionPage", "name": h1, "description": desc, "url": url,
          "inLanguage": "uk", "isAccessibleForFree": True}
    bct = " › ".join(f'<a href="{E(u)}">{E(n)}</a>' for n, u in crumbs[:-1]) + f" › {E(crumbs[-1][0])}"
    return ('<!DOCTYPE html><html lang="uk"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">\n'
            f'<title>{E(title)}</title><meta name="description" content="{E(desc)}"><link rel="canonical" href="{url}">'
            '<link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="/site/fonts.css">\n'
            '<meta property="og:type" content="website"><meta property="og:site_name" content="Інтерактивні уроки інформатики"><meta property="og:locale" content="uk_UA">'
            f'<meta property="og:title" content="{E(title)}"><meta property="og:description" content="{E(desc)}"><meta property="og:url" content="{url}">\n'
            f'<script type="application/ld+json">{json.dumps(bc, ensure_ascii=False)}</script><script type="application/ld+json">{json.dumps(cp, ensure_ascii=False)}</script>'
            + styles_from(src_css) + PAGE_CSS +
            '<link rel="manifest" href="/manifest.webmanifest"><meta name="theme-color" content="#5b3cc4"><link rel="apple-touch-icon" href="/site/apple-touch-icon.png">'
            f'</head><body><main><nav class="bc">{bct}</nav><header class="hero"><span class="badge">{E(badge)}</span><h1>{E(h1)}</h1><p class="lead">{E(lead)}</p></header>'
            + body +
            '<footer>Безкоштовні інтерактивні уроки інформатики для 2–11 класу. Відкриваються без реєстрації — посилання можна давати учням. '
            '<a href="/vse/">Усі матеріали одним списком</a> · <a href="/">Головна</a></footer></main><script src="/site/nav.js" defer></script></body></html>')


# ---------------------------------------------------------------- 5. сторінки «Інформатика N клас <автор>»
AUTH = {"rivkind": ("Ривкінд", "Ривкінда"), "morze": ("Морзе", "Морзе й Барни"), "korsh": ("Коршунова", "Коршунової й Завадського")}


def author_pages():
    d = json.loads(rd("site/ktp_authors.json"))
    made = []
    for slug, a in d.items():
        short, gen = AUTH.get(slug, (a["name"].split()[0], a["name"].split()[0]))
        for k, kd in sorted(a["k"].items()):
            path = f"{k}-klas/{slug}"
            ntop = sum(len(s["rows"]) for s in kd["s"])
            nmat = len({m["u"] for s in kd["s"] for r in s["rows"] for m in r["m"]})
            title = f"Інформатика {k} клас {short} — уроки й вправи за темами"
            desc = (f"Інформатика {k} клас НУШ за підручником {gen}: {ntop} тем і {nmat} інтерактивних уроків, вправ і середовищ до них. "
                    "Безкоштовно, без реєстрації.")[:160]
            secs = []
            for s in kd["s"]:
                lis = []
                for r in s["rows"]:
                    links = "".join(f'<a href="{E(m["u"])}">{E(m["l"])}</a>' for m in r["m"][:4])
                    lis.append(f"<li><b>{E(r['t'])}</b>{links or '<small>матеріал готується</small>'}</li>")
                secs.append(f'<section class="sc-sec"><h2>{E(s["name"])}</h2><ul class="sc-t">{"".join(lis)}</ul></section>')
            lead = (f"Теми підручника {a['name']} для {k} класу і готові інтерактивні матеріали urokinfo до кожної: урок із вправами, "
                    "гра на дошку чи середовище, де учень щось будує сам. Відповідність тем та сама, що в календарно-тематичному плані.")
            body = ('<p class="sc-links"><a href="/ktp/' + k + '/' + slug + '/">📅 КТП ' + E(short) + ' для ' + k + ' класу</a>'
                    f'<a href="/{k}-klas/">Усі уроки {k} класу</a><a href="/kvesty/">Квести й ігри</a></p>' + "".join(secs) +
                    '<p class="sc-note">Номери параграфів у різних виданнях можуть відрізнятися: орієнтуйтеся на назву теми. '
                    'Помітили неточність — напишіть через <a href="/maisternia/">Майстерню вчителів</a>.</p>')
            out = page(path, f"{k}-klas/index.html", title, desc,
                       [("Головна", "/"), (f"{k} клас", f"/{k}-klas/"), (short, f"/{path}/")],
                       f"Інформатика {k} клас: {short}", f"{k} клас · {short}", lead, body)
            os.makedirs(os.path.join(ROOT, path), exist_ok=True)
            p = f"{path}/index.html"
            if not os.path.exists(os.path.join(ROOT, p)) or rd(p) != out:
                wr(p, out)
            made.append((k, slug, short, path))
    return made


def class_links(made):
    # 🎁 річний проєкт 5 класу (переїхав з рюкзака 22.12.2026): картка на сторінці класу
    PROJ5 = '<section class="sc-sec" id="proekt"><h2>🎁 Річний проєкт 5 класу</h2><div class="sc-grid"><a class="sc-card" href="/skrynia/proekt/?proekt=nabir"><span class="sc-k">Проєкт на рік</span><b>«Цифровий набір для молодших»</b><small>Учні збирають для 3 класу набір на одну тему: герой-провідник, паспорт, факти, посібник, гра й афіша. На сторінці проєкту видно, що вже готово, і кожен крок можна здати вчителю.</small></a><a class="sc-card" href="/skrynia/vitryna/"><span class="sc-k">Вітрина</span><b>Вітрина набору</b><small>Збирає всі частини проєкту на одній сторінці, щоб показати класу чи надрукувати.</small></a></div></section>'
    by = {}
    for k, slug, short, path in made:
        by.setdefault(k, []).append((short, path))
    n = 0
    for k in range(2, 10):
        p = f"{k}-klas/index.html"
        if not os.path.exists(os.path.join(ROOT, p)):
            continue
        s = rd(p); o = s
        s = re.sub(r"<!--seoccls-->.*?<!--/seoccls-->", "", s, flags=re.S)
        links = "".join(f'<a href="/{pp}/">За підручником {E(sh)}</a>' for sh, pp in by.get(str(k), []))
        if str(k) in {"5", "6", "7", "8", "9"}:
            links = f'<a href="/ktp/{k}/">📅 КТП {k} клас</a>' + links
        links += f'<a href="/{k}-klas/ihry/">Ігри з інформатики {k} клас</a><a href="/kvesty/">Квести й ігри</a>'
        pj = PROJ5 if k == 5 else ""
        blk = f'<!--seoccls-->{PAGE_CSS}{pj}<section class="sc-sec"><h2>Ще для {k} класу</h2><p class="sc-links">{links}</p></section><!--/seoccls-->'
        if "<footer>" in s:
            s = s.replace("<footer>", blk + "<footer>", 1)
        if s != o:
            wr(p, s); n += 1
    return n


# ---------------------------------------------------------------- 6. квести й ігри
KV = [
 ("Квести", [
   ("Що я знаю про Інтернет?", "/a/AEHKxTbVVW7wurqmuayKJL/", "3 клас", "Квест про безпечний інтернет і пошук."),
   ("ШІ-детективи: справи 1–4", "/a/Nurhr1eRb8PfBbPsmJJLE8/", "3–5 клас", "Учні розслідують, де ШІ помиляється чи обманює."),
   ("Чат-патруль", "/a/GkCKL4PoKc1ai3Dh3HVJ9Q/", "4 клас", "Квест про спілкування в чатах і безпеку."),
   ("Як створювати схеми класифікації", "/a/EjFs51WUKc9yWKeQjxNfoZ/", "4 клас", "Квест на класифікацію об'єктів."),
   ("Які дії можна виконувати над об'єктами", "/a/EoHKR6pGUCQ1SktmmAnHAe/", "4 клас", "Квест про об'єкти, властивості й дії."),
   ("Справа про зниклу презентацію", "/a/64SZxGV7eRipMZJuDjTJNj/", "6 клас", "Детективний квест про структуру слайдів, шрифти й фото."),
   ("ШІ-детективи: справа про бота в масці", "/a/Jq8sRzY3mKcW5vT2nXe7Pd/", "6 клас", "Чат-боти, діпфейки й персональні дані."),
   ("Детектив дипфейків", "/a/HQuMmmHD1xyLCr5RkErERQ/", "10–11 клас", "Справи детектива: як розпізнати дипфейк."),
 ]),
 ("3D-ігри на урок", [
   ("Інфо-двобій", "/infodvobii/", "2–9 клас", "3D-файтинг на дошці: правильна відповідь — удар. Режим «Вежа» для одного гравця: теми 2–9 класів."),
   ("Кібер-фортеця", "/fortetsia/", "4–9 клас", "Гра про кібербезпеку: зупини фішинг і віруси."),
   ("Рибалка", "/rybalka/", "2–6 клас", "Гра на швидкість друку українською."),
   ("Космодиспетчер", "/kosmos/", "2–6 клас", "Алгоритми з блоками: проведи марсохід до бази."),
   ("Цифрова ферма", "/ferma/", "5–9 клас", "Гра про дані й автоматизацію."),
   ("РобоАрена 3D", "/seredovyshcha/roboarena/", "4–9 клас", "Склади правила «ЯКЩО — ТО» для свого робота."),
 ]),
 ("Створи свою гру", [
   ("ГраМайстерня 3D", "/hramaisternia/", "4–9 клас", "Конструктор 3D-ігор без коду."),
   ("Танкодром «Біт»", "/hramaisternia/tankodrom/", "4–9 клас", "Збудуй поле бою і захисти базу-сервер."),
   ("Гра кодом", "/seredovyshcha/hralab/", "8–9 клас", "Справжня гра на JavaScript за урок."),
 ]),
 ("Командні вікторини на дошку", [
   ("Інфо-битва", "/infobytva/", "2–11 клас", "Командна вікторина з тем вашого підручника."),
   ("Ігри на великий екран за класами", "/instrumenty/ihry/", "2–11 клас", "Ігри для інтерактивної дошки й проєктора."),
 ]),
]


def kvesty():
    secs = []
    for name, items in KV:
        cards = "".join(f'<a class="sc-card" href="{E(u)}"><span class="sc-k">{E(k)}</span><b>{E(t)}</b><small>{E(d)}</small></a>'
                        for t, u, k, d in items if os.path.exists(os.path.join(ROOT, u.strip("/").split("#")[0], "index.html")))
        secs.append(f'<section class="sc-sec"><h2>{E(name)}</h2><div class="sc-grid">{cards}</div></section>')
    klas = "".join(f'<a href="/{k}-klas/ihry/">{k} клас</a>' for k in range(2, 10) if os.path.exists(os.path.join(ROOT, f"{k}-klas/ihry/index.html")))
    body = ("".join(secs) +
            f'<section class="sc-sec"><h2>Ігри за класами</h2><p class="sc-links">{klas}</p></section>'
            '<section class="sc-sec"><h2>Як провести квест на уроці</h2><p>Відкрийте квест на дошці або дайте учням код. '
            'Кожен квест — сюжет на 15–30 хвилин із завданнями, де треба не лише обрати відповідь, а й щось зробити: впорядкувати, виправити, ввести. '
            'Результати приходять у <a href="/pult/">Пульт</a>, а оцінки — в журнал.</p></section>')
    out = page("kvesty", "tema/index.html", "Квести з інформатики онлайн — 2–11 клас, грати з класом",
               "Квести й ігри з інформатики онлайн: детективні квести, 3D-ігри на дошку, командні вікторини й конструктор власної гри. Безкоштовно, 2–11 клас.",
               [("Головна", "/"), ("Квести й ігри", "/kvesty/")], "Квести й ігри з інформатики", "2–11 клас",
               "Сюжетні квести, 3D-ігри та командні вікторини для уроку чи дому. Усе відкривається в браузері без реєстрації, а результати учнів бачить учитель.",
               body)
    os.makedirs(os.path.join(ROOT, "kvesty"), exist_ok=True)
    if not os.path.exists(os.path.join(ROOT, "kvesty/index.html")) or rd("kvesty/index.html") != out:
        wr("kvesty/index.html", out)


# ---------------------------------------------------------------- 8. святкові розмальовки
SV = [
 ("Розмальовки до Нового року і Різдва", [1, 2, 3, 4]),
 ("До Дня святого Миколая", [5]),
 ("Великодні розмальовки", [6, 7]),
 ("Шевченкові дні", [8]),
 ("До Дня захисників і захисниць", [9]),
 ("До Дня матері", [10]),
 ("До Дня знань, 1 вересня", [11]),
 ("До Дня святого Валентина", [12]),
]


def svyata_page():
    d = json.loads(rd("barvynka/storinky/index.json"))
    pages = {int(x["file"][7:9]): x for x in d["pages"] if x["file"].startswith("svyata/")}
    if not pages:
        return None
    secs = []
    for name, ids in SV:
        cards = ""
        for i in ids:
            x = pages.get(i)
            if not x:
                continue
            cards += ('<div class="sc-card sc-rz"><img src="/barvynka/storinky/' + E(x["thumb"]) + '" width="240" height="339" loading="lazy" alt="Розмальовка «' + E(x["t"]) + '»">'
                      f'<b>{E(x["t"])}</b><span class="sc-links"><a href="/barvynka/?cat=holiday">🎨 Розфарбувати онлайн</a>'
                      f'<a href="/barvynka/storinky/{E(x["file"])}" download>🖨️ PNG для друку</a></span></div>')
        secs.append(f'<section class="sc-sec"><h2>{E(name)}</h2><div class="sc-grid">{cards}</div></section>')
    body = ('<style>.sc-rz img{display:block;width:100%;max-width:240px;height:auto;margin:0 auto 8px;border-radius:10px;border:1px solid var(--line,#dfe4ee);background:#fff}'
            '.sc-rz{text-align:center}.sc-rz .sc-links a{margin:4px 6px}</style>' + "".join(secs) +
            '<section class="sc-sec"><h2>Як розфарбувати</h2><p>Натисніть «Розфарбувати онлайн» — відкриється Барвинка з категорією «Свята». '
            'Там можна фарбувати пальцем чи мишею, заливкою або за номерами, а готового героя оживити в 3D. '
            'Для друку завантажте PNG: аркуш A4, чіткий контур, без реклами.</p>'
            '<p>Усі малюнки — власні герої «Хвостатої команди» urokinfo. Користуйтеся вдома й у класі безкоштовно.</p></section>')
    n = sum(len(ids) for _, ids in SV)
    out = page("rozmalovky/svyata", "tema/index.html", "Святкові розмальовки для дітей — Новий рік, Різдво, Великдень",
               f"{n} безкоштовних святкових розмальовок для дітей: Новий рік, Різдво, Миколай, Великдень, День матері. Розфарбуй онлайн або роздрукуй.",
               [("Головна", "/"), ("Барвинка", "/barvynka/"), ("Святкові розмальовки", "/rozmalovky/svyata/")],
               "Святкові розмальовки", "Барвинка · свята",
               "Розмальовки до свят із героями «Хвостатої команди»: розфарбуйте онлайн на планшеті чи комп'ютері або роздрукуйте на A4.",
               body)
    os.makedirs(os.path.join(ROOT, "rozmalovky/svyata"), exist_ok=True)
    if not os.path.exists(os.path.join(ROOT, "rozmalovky/svyata/index.html")) or rd("rozmalovky/svyata/index.html") != out:
        wr("rozmalovky/svyata/index.html", out)
    return "rozmalovky/svyata"


# ---------------------------------------------------------------- 7. sitemap
def sitemap(paths):
    sm = rd("sitemap.xml"); o = sm
    add = ""
    for p in paths:
        loc = f"{SITE}/{p}/"
        if f"<loc>{loc}</loc>" not in sm:
            add += f"<url><loc>{loc}</loc></url>\n"
    if add:
        sm = sm.replace("</urlset>", add + "</urlset>")
    if sm != o:
        wr("sitemap.xml", sm)
    return add.count("<url>")


def main():
    n = 0
    for slug, (t, d) in TD.items():
        p = f"{slug}/index.html"
        if not os.path.exists(os.path.join(ROOT, p)):
            continue
        s = rd(p); o = s
        s = set_td(s, t, d)
        s = inject_faq(s, slug)
        if slug in BLOCK:
            s = re.sub(r"<!--seocore-->.*?<!--/seocore-->", "", s, flags=re.S)
            has_h1 = bool(re.search(r"<h1[\s>]", s))
            s = s.replace("</body>", block(slug, BLOCK[slug], has_h1) + "</body>", 1)
        if s != o:
            wr(p, s); n += 1
    for slug in FAQ:
        if slug in TD:
            continue
        p = f"{slug}/index.html"
        s = rd(p); o = s; s = inject_faq(s, slug)
        if s != o:
            wr(p, s); n += 1
    for slug in BLOCK:
        if slug in TD:
            continue
        p = f"{slug}/index.html"
        s = rd(p); o = s
        s = re.sub(r"<!--seocore-->.*?<!--/seocore-->", "", s, flags=re.S)
        s = s.replace("</body>", block(slug, BLOCK[slug], bool(re.search(r"<h1[\s>]", s))) + "</body>", 1)
        if s != o:
            wr(p, s); n += 1
    for k in range(2, 10):
        p = f"{k}-klas/ihry/index.html"
        if os.path.exists(os.path.join(ROOT, p)):
            s = rd(p); s2 = ihry_title(s, k)
            if s2 != s:
                wr(p, s2); n += 1
    lt = lesson_titles()
    made = author_pages()
    cl = class_links(made)
    kvesty()
    sv = svyata_page()
    sm = sitemap(["kvesty", "hramaisternia/tankodrom", "tyzhden"] + [m[3] for m in made] + ([sv] if sv else []))
    print(f"seo_core: сторінок {n}, заголовків тем {lt}, сторінок авторів {len(made)}, класів з посиланнями {cl}, нових у sitemap {sm}")


if __name__ == "__main__":
    main()
