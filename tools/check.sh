#!/bin/bash
# Перевірка перед кожним push: збірка → димовий тест усіх уроків, середовищ і кодів.
# Запуск: bash tools/check.sh   (код виходу ≠ 0 — не пушити)
set -e
cd /home/claude/infohab
bash tools/rebuild.sh >/tmp/rebuild.log 2>&1 || { tail -20 /tmp/rebuild.log; echo "❌ rebuild.sh впав"; exit 1; }
node --check site/live.js && node --check site/kartka.js && node --check site/ekran.js && node --check pult/ekrany.js && node --check pult/demo.js && node --check site/app.js && node --check site/nav.js && node --check site/gx.js && node --check site/xp.js && node --check site/kroky.js && node --check kroky/zvedennia.js
python3 tools/gx_build.py --check || { echo "❌ site/gx.js застарів: python3 tools/gx_build.py"; exit 1; }
cp infodvobii/dvobii.js /tmp/dvobii.mjs && node --check /tmp/dvobii.mjs && node --check pult/dvobii-pult.js && node --check infodvobii/temy.js
PORT=$((8800 + RANDOM % 100))
python3 -m http.server $PORT >/dev/null 2>&1 & SRV=$!
trap "kill $SRV 2>/dev/null" EXIT
sleep 1
node tools/pomichnyk_test.js
python3 tools/slova_scratch.py || { echo "❌ назва блока не така, як у Scratch: python3 tools/slova_scratch.py --vypravyty"; exit 1; }
node tools/vyrazy_test.js || { echo "❌ шаблон відповіді, якого браузер не розуміє"; exit 1; }
python3 tools/biblioteka_test.py http://localhost:$PORT || { echo "❌ пошук у бібліотеці не знаходить теми з аудиту"; exit 1; }
python3 tools/pershyi_urok_test.py http://localhost:$PORT || { echo "❌ перший урок нового вчителя: план, час або демоурок"; exit 1; }
node --check site/otsinka.js && node --check site/rezhym.js && node --check site/korotko.js && node --check site/porozhno.js
python3 tools/zruchnist_test.py http://localhost:$PORT || { echo "❌ скорочений урок, порожні пошуки або сторінка для батьків"; exit 1; }
python3 tools/holovna_kod_test.py http://localhost:$PORT || { echo "❌ вікно «Я учень» на головній"; exit 1; }   # порожній, хибний, 3, 4 і 5 цифр на чотирьох екранах
# пояснення після помилки: кожна вправа 29 уроків 5 класу на двох екранах; режими, контрольна від учителя до Пульта, відповіді відкриває вчитель
# одна помилка знижує оцінку лише раз: кожен урок, лабораторія й квест
P=(); for i in 0 1 2; do python3 -u tools/otsinka_raz_test.py http://localhost:$PORT $i/3 >/tmp/raz.$i 2>&1 & P+=($!); done
R=0; for p in "${P[@]}"; do wait $p || R=1; done; cat /tmp/raz.[0-2]; [ $R = 0 ] || { echo "❌ помилка знижує оцінку двічі"; exit 1; }
P=(); for i in 1 2 3 4; do SHARD=$i/4 python3 -u tools/otsinka_test.py http://localhost:$PORT >/tmp/otsinka.$i 2>&1 & P+=($!); done
R=0; for p in "${P[@]}"; do wait $p || R=1; done; cat /tmp/otsinka.[1-4]; [ $R = 0 ] || { echo "❌ пояснення після помилки або режими оцінки"; exit 1; }
python3 tools/urokiv_test.py http://localhost:$PORT || { echo "❌ лічильник вдалих уроків, відгуки вчителів або практичні 5–9 класів"; exit 1; }
python3 tools/zmist_test.py http://localhost:$PORT || { echo "❌ зміст уроків: варіанти відповідей, кнопка про помилку або дата перевірки"; exit 1; }
python3 tools/zhurnal_sem_test.py http://localhost:$PORT || { echo "❌ журнал відкриває не той семестр"; exit 1; }
node --check site/bud.js && node --check site/skrynia.js
python3 tools/misto_test.py http://localhost:$PORT
python3 tools/misto_klas_test.py http://localhost:$PORT   # місії змінюють район, місто класу від Пульту до учня
python3 tools/misto_ihry_test.py http://localhost:$PORT   # улов, урожай і мультик учня видно в місті
python3 tools/dani_test.py http://localhost:$PORT || { echo "❌ числа з ігор не доходять до таблиці"; exit 1; }   # Рибалка, Ферма, Фрірайдер → рюкзак → ТаблиціЛаб → слайд
python3 tools/zvuk_test.py http://localhost:$PORT || { echo "❌ свій звук не грає в іграх"; exit 1; }   # МультСтудія → рюкзак → Фрірайдер і ГраМайстерня
python3 tools/eksp_test.py http://localhost:$PORT || { echo "❌ експедиція тижня не проходиться"; exit 1; }   # старт, зупинки, щоденник, трофей, 6 екранів
python3 tools/misto_zvuk_test.py http://localhost:$PORT   # звук міста: сигнал, вимикачі, запис, відмова від мікрофона
python3 tools/prohulianka_test.py http://localhost:$PORT   # прогулянка містом від 1 лиця: кроки, двері, назад, торкання, легкий режим
python3 tools/reporter_test.py http://localhost:$PORT tel || { echo "❌ «Репортер» у ФотоЛабі не проходиться"; exit 1; }   # репортажі з міста, мить у мультику (і своєму), три кадри, вільна зйомка — дотиками
python3 tools/ekrany_test.py http://localhost:$PORT || { echo "❌ «Екрани класу» не працюють"; exit 1; }   # учитель і шестеро учнів: картинки, пауза, показ класу, прибирання
python3 tools/shliakh_test.py http://localhost:$PORT tel
python3 tools/stezhka_test.py http://localhost:$PORT   # «Стежка Піксика»: п'ять днів від початку до рюкзака на 4 екранах
python3 tools/smoke.py http://localhost:$PORT
P=(); for i in 1 2 3; do SHARD=$i/3 python3 -u tools/ryb_chas_test.py http://localhost:$PORT >/tmp/rybchas.$i 2>&1 & P+=($!); done   # Рибалка на час: 1, 3 і 5 хвилин, паузи, трофей, таблиця
R=0; for p in "${P[@]}"; do wait $p || R=1; done; cat /tmp/rybchas.[1-3]; [ $R = 0 ] || { echo "❌ Рибалка на час не проходиться"; exit 1; }
python3 tools/kartka_ihry_test.py http://localhost:$PORT   # старий результат не лягає поверх гри, акваріум угорі садка
python3 tools/vidhuk_test.py http://localhost:$PORT   # відгук на паузі: коли питає й коли мовчить
# лічильник кроків: урок, острів, середовище й ігри дотиком, що саме пораховано й що йде в базу
P=(); for i in 1 2 3; do SHARD=$i/3 python3 -u tools/kroky_test.py http://localhost:$PORT >/tmp/kroky.$i 2>&1 & P+=($!); done
R=0; for p in "${P[@]}"; do wait $p || R=1; done; cat /tmp/kroky.[1-3]; [ $R = 0 ] || { echo "❌ лічильник кроків рахує не те"; exit 1; }
BASE=http://localhost:$PORT python3 tools/atelie_test.py tel || { echo "❌ Ательє героя не проходиться"; exit 1; }   # 9 місій, кожна річ, свій герой, збереження — дотиками
BASE=http://localhost:$PORT python3 tools/heroi3d_test.py || { echo "❌ герой з Ательє не оживає в 3D"; exit 1; }   # гра → 🎒 → МультСтудія → Простір 3D, рухи, обличчя, збереження
# урок «Герой за одне заняття»: три шляхи водночас, від малюнка до оцінки, справжній запис мультика
P=(); for i in 5 7 і; do python3 -u tools/heroi_test.py http://localhost:$PORT tel $i >/tmp/heroi.$i 2>&1 & P+=($!); done
R=0; for p in "${P[@]}"; do wait $p || R=1; done; cat /tmp/heroi.[57] /tmp/heroi.і; [ $R = 0 ] || { echo "❌ урок «Герой за одне заняття» не проходиться"; exit 1; }
python3 tools/krai_test.py http://localhost:$PORT   # кнопки за краєм екрана на 360 і 800 px
# ЗалізоЛаб: паста, кабелі й 11 клієнтів дотиком, без 3D (потрібен node playwright)
node tools/zalizo_test.js http://localhost:$PORT || { echo "❌ майстерня ЗалізоЛабу не проходиться"; exit 1; }
# збереження даних: обрив зв'язку, двоє учнів за одним ПК, копія журналу; потім кожен урок, гра й практика з планів без мережі
P=(); for i in zviazok dvoie zhurnal vidrazu; do python3 -u tools/zberezhennia_test.py http://localhost:$PORT $i >/tmp/zber.$i 2>&1 & P+=($!); done; python3 -u tools/ofline_test.py http://localhost:$PORT dii >/tmp/zber.dii 2>&1 & P+=($!)
R=0; for p in "${P[@]}"; do wait $p || R=1; done; cat /tmp/zber.*; [ $R = 0 ] || { echo "❌ оцінки чи збережений урок можуть загубитися"; exit 1; }
P=(); for i in 0 1 2; do python3 -u tools/ofline_test.py http://localhost:$PORT $i/3 >/tmp/ofl.$i 2>&1 & P+=($!); done
R=0; for p in "${P[@]}"; do wait $p || R=1; done; cat /tmp/ofl.[0-2]; [ $R = 0 ] || { echo "❌ частина уроків не відкривається без інтернету"; exit 1; }
# основні дії справжніми дотиками на телефоні 360 px, чотири частини водночас: кнопку сховано чи дію не завершити — не викладати
P=(); for i in 1 2 3 4; do SHARD=$i/4 python3 -u tools/osnovni_test.py http://localhost:$PORT >/tmp/osnovni.$i 2>&1 & P+=($!); done
R=0; for p in "${P[@]}"; do wait $p || R=1; done; cat /tmp/osnovni.[1-4]; [ $R = 0 ] || { echo "❌ основні дії не проходять"; exit 1; }
# майстерні уроків під справжнім пальцем: дотик ставить блок, стрічка й сторінка гортаються, ↑ ↓ ✕, стоячи й лежачи
P=(); for i in 0 1 2 3; do V=360x654; [ $((i%2)) = 1 ] && V=740x340; python3 -u tools/palets_test.py http://localhost:$PORT $V $((i/2))/2 >/tmp/palets.$i 2>&1 & P+=($!); done
R=0; for p in "${P[@]}"; do wait $p || R=1; done; cat /tmp/palets.[0-3]; [ $R = 0 ] || { echo "❌ майстерні на телефоні не проходять"; exit 1; }
# версію кешу sw.js тепер рахує tools/sw_version.py у rebuild.sh — вручну піднімати не треба
