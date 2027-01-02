#!/bin/bash
# Збирає гру «Рибалка» (tools/src/rybalka.js + three.js) в один мініфікований файл rybalka/game.js.
# Потрібні three і esbuild: mkdir -p /tmp/thr && cd /tmp/thr && npm i three@0.187.0 esbuild@0.24
set -e
cd /tmp/thr
cp /home/claude/infohab/tools/src/rybalka.js ./rybalka.js
cp /home/claude/infohab/tools/src/legenda.js /home/claude/infohab/tools/src/rybalka_chas.js /home/claude/infohab/tools/src/rybalka_slova.js ./
./node_modules/.bin/esbuild rybalka.js --bundle --minify --format=esm --target=es2020 --legal-comments=none \
  --banner:js="/* Рибалка — urokinfo.com.ua. Містить three.js (MIT, © 2010-2026 three.js authors) */" \
  --outfile=/home/claude/infohab/rybalka/game.js
ls -la /home/claude/infohab/rybalka/game.js
