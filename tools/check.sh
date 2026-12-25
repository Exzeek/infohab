#!/bin/bash
# Перевірка перед кожним push: збірка → димовий тест усіх уроків, середовищ і кодів.
# Запуск: bash tools/check.sh   (код виходу ≠ 0 — не пушити)
set -e
cd /home/claude/infohab
bash tools/rebuild.sh >/tmp/rebuild.log 2>&1 || { tail -20 /tmp/rebuild.log; echo "❌ rebuild.sh впав"; exit 1; }
node --check site/live.js && node --check site/app.js && node --check site/nav.js && node --check site/gx.js && node --check site/xp.js
python3 tools/gx_build.py --check || { echo "❌ site/gx.js застарів: python3 tools/gx_build.py"; exit 1; }
cp infodvobii/dvobii.js /tmp/dvobii.mjs && node --check /tmp/dvobii.mjs && node --check pult/dvobii-pult.js && node --check infodvobii/temy.js
PORT=$((8800 + RANDOM % 100))
python3 -m http.server $PORT >/dev/null 2>&1 & SRV=$!
trap "kill $SRV 2>/dev/null" EXIT
sleep 1
node --check site/bud.js && node --check site/skrynia.js
python3 tools/misto_test.py http://localhost:$PORT
python3 tools/prohulianka_test.py http://localhost:$PORT   # прогулянка містом від 1 лиця: кроки, двері, назад, торкання, легкий режим
python3 tools/shliakh_test.py http://localhost:$PORT tel
python3 tools/smoke.py http://localhost:$PORT
python3 tools/kartka_ihry_test.py http://localhost:$PORT   # старий результат не лягає поверх гри, акваріум угорі садка
python3 tools/vidhuk_test.py http://localhost:$PORT   # відгук на паузі: коли питає й коли мовчить
python3 tools/krai_test.py http://localhost:$PORT   # кнопки за краєм екрана на 360 і 800 px
# версію кешу sw.js тепер рахує tools/sw_version.py у rebuild.sh — вручну піднімати не треба
