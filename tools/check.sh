#!/bin/bash
# Перевірка перед кожним push: збірка → димовий тест усіх уроків, середовищ і кодів.
# Запуск: bash tools/check.sh   (код виходу ≠ 0 — не пушити)
set -e
cd /home/claude/infohab
bash tools/rebuild.sh >/tmp/rebuild.log 2>&1 || { tail -20 /tmp/rebuild.log; echo "❌ rebuild.sh впав"; exit 1; }
node --check site/live.js && node --check site/app.js && node --check site/nav.js && node --check site/gx.js && node --check site/xp.js
python3 tools/gx_build.py --check || { echo "❌ site/gx.js застарів: python3 tools/gx_build.py"; exit 1; }
PORT=$((8800 + RANDOM % 100))
python3 -m http.server $PORT >/dev/null 2>&1 & SRV=$!
trap "kill $SRV 2>/dev/null" EXIT
sleep 1
python3 tools/smoke.py http://localhost:$PORT
# сервіс-воркер: якщо змінено site/*.js, версію кешу треба підняти
if git diff --name-only HEAD | grep -q '^site/.*\.js$' && ! git diff HEAD -- sw.js | grep -q '^+const V='; then
  echo "⚠ Змінено site/*.js — підніміть версію V у sw.js (urokinfo-vN), інакше частина учнів отримає стару версію"
fi
