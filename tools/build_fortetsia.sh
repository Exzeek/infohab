#!/bin/bash
# Збирає гру «Кібер-фортеця» (tools/src/fortetsia.js + fortetsia_data.js + three.js) у fortetsia/game.js.
# Потрібні three і esbuild: mkdir -p /tmp/thr && cd /tmp/thr && npm i three@0.187.0 esbuild@0.24
set -e
cd /tmp/thr
cp /home/claude/infohab/tools/src/fortetsia.js /home/claude/infohab/tools/src/fortetsia_data.js ./
cp /home/claude/infohab/tools/src/legenda.js ./
./node_modules/.bin/esbuild fortetsia.js --bundle --minify --format=esm --target=es2020 --legal-comments=none \
  --banner:js="/* Кібер-фортеця — urokinfo.com.ua. Містить three.js (MIT, © 2010-2026 three.js authors) */" \
  --outfile=/home/claude/infohab/fortetsia/game.js
ls -la /home/claude/infohab/fortetsia/game.js
