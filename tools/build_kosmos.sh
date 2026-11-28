#!/bin/bash
# Збирає гру «Космодиспетчер» (tools/src/kosmos.js + kosmos_core.js + three.js) у kosmos/game.js.
# Потрібні three і esbuild: mkdir -p /tmp/thr && cd /tmp/thr && npm i three@0.187.0 esbuild@0.24
set -e
cd /tmp/thr
cp /home/claude/infohab/tools/src/kosmos.js /home/claude/infohab/tools/src/kosmos_core.js ./
./node_modules/.bin/esbuild kosmos.js --bundle --minify --format=esm --target=es2020 --legal-comments=none \
  --banner:js="/* Космодиспетчер — urokinfo.com.ua. Містить three.js (MIT, © 2010-2026 three.js authors) */" \
  --outfile=/home/claude/infohab/kosmos/game.js
ls -la /home/claude/infohab/kosmos/game.js
