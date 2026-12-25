#!/bin/bash
# Збирає гру «Цифрова ферма» (tools/src/ferma.js + ferma_core.js + three.js) у ferma/game.js.
# Потрібні three і esbuild: mkdir -p /tmp/thr && cd /tmp/thr && npm i three@0.187.0 esbuild@0.24
set -e
cd /tmp/thr
cp /home/claude/infohab/tools/src/ferma.js /home/claude/infohab/tools/src/ferma_core.js ./
cp /home/claude/infohab/tools/src/legenda.js ./
./node_modules/.bin/esbuild ferma.js --bundle --minify --format=esm --target=es2020 --legal-comments=none \
  --banner:js="/* Цифрова ферма — urokinfo.com.ua. Містить three.js (MIT, © 2010-2026 three.js authors) */" \
  --outfile=/home/claude/infohab/ferma/game.js
ls -la /home/claude/infohab/ferma/game.js
