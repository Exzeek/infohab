#!/bin/bash
# Хвиля бібліотек з «Топ-30» (локально в site/vendor/, без CDN), кожна з ліцензією.
# Потрібно: mkdir -p /tmp/vlib2 && cd /tmp/vlib2 && npm init -y && npm i chart.js@4.6.3 jspdf@4.2.1 driver.js@1.14.0 workbox-window@7.4.1 \
#   axe-core@4.14.1 @expo-google-fonts/nunito @expo-google-fonts/unbounded   (+ pip install fonttools для підмножини шрифтів)
set -e
R=/home/claude/infohab; V=$R/site/vendor; N=/tmp/vlib2/node_modules
lic(){ mkdir -p "$V/$1"; cp "$N/$2/LICENSE"* "$V/$1/" 2>/dev/null || cp "$N/$2/license"* "$V/$1/LICENSE"; }
# Chart.js (MIT) — графіки в Журналі й ТаблиціЛаб
lic chart chart.js && cp $N/chart.js/dist/chart.umd.min.js $V/chart/chart.umd.min.js
# jsPDF (MIT) — сертифікати семестру; шрифти OFL, підмножина кирилиця + латиниця
lic jspdf jspdf && cp $N/jspdf/dist/jspdf.umd.min.js $V/jspdf/jspdf.umd.min.js
mkdir -p $V/jspdf/fonts && U="U+0020-007E,U+00A0-00BB,U+0400-045F,U+0490-0491,U+2013-2014,U+2018-201E,U+2022,U+2026,U+2116,U+2192,U+2605"
for f in nunito/400Regular/Nunito_400Regular nunito/800ExtraBold/Nunito_800ExtraBold unbounded/800ExtraBold/Unbounded_800ExtraBold; do
  pyftsubset $N/@expo-google-fonts/$f.ttf --unicodes="$U" --no-hinting --layout-features='kern' --output-file=$V/jspdf/fonts/$(basename $f).ttf; done
cp $N/@expo-google-fonts/nunito/LICENSE_FONT $V/jspdf/fonts/OFL-Nunito.txt; cp $N/@expo-google-fonts/unbounded/LICENSE_FONT $V/jspdf/fonts/OFL-Unbounded.txt
# Driver.js (MIT) — екскурсії Пультом і середовищами (власні стилі в site/tour.js, driver.css не потрібен)
lic driver driver.js && cp $N/driver.js/dist/driver.js.iife.js $V/driver/driver.js.iife.js && cp $N/driver.js/dist/driver.css $V/driver/driver.css
# Workbox Window (MIT) — тост «Сайт оновився»
lic workbox workbox-window && cp $N/workbox-window/build/workbox-window.prod.umd.js $V/workbox/workbox-window.prod.umd.js
# axe-core (MPL-2.0) — лише для перевірки перед публікацією (tools/a11y_check.py), на сайт не йде
mkdir -p $R/tools/vendor && cp $N/axe-core/axe.min.js $R/tools/vendor/axe.min.js && cp $N/axe-core/LICENSE $R/tools/vendor/axe-LICENSE.txt
ls -la $V/chart $V/jspdf $V/jspdf/fonts $V/driver $V/workbox
# --- Хвиля 2 (npm i animejs@3.2.2 matter-js@0.20.0 kaplay@3001.0.19) ---
mkdir -p $V/anime $V/matter $V/kaplay
cp $N/animejs/lib/anime.min.js $V/anime/ && cp $N/animejs/LICENSE.md $V/anime/LICENSE.md
cp $N/matter-js/build/matter.min.js $V/matter/ && cp $N/matter-js/LICENSE $V/matter/LICENSE
sed '/sourceMappingURL/d' $N/kaplay/dist/kaplay.js > $V/kaplay/kaplay.js && cp $N/kaplay/LICENSE.md $V/kaplay/LICENSE.md
# --- Хвиля 3 (npm i p5@1.11.13 aframe@1.8.0 tone@15.1.22 inkjs@2.4.0) ---
# p5.js (LGPL-2.1): незмінений файл + ліцензія; вихідний код — https://github.com/processing/p5.js/tree/v1.11.13
mkdir -p $V/p5 $V/aframe $V/tone $V/inkjs
sed 's|//[#@] sourceMappingURL=[^ ]*$||' $N/p5/lib/p5.min.js > $V/p5/p5.min.js && cp $N/p5/license.txt $V/p5/LICENSE.txt
printf 'p5.js 1.11.13, LGPL-2.1. Файл не змінено (прибрано лише рядок sourceMappingURL).\nВихідний код: https://github.com/processing/p5.js/tree/v1.11.13\n' > $V/p5/SOURCE.txt
sed 's|//[#@] sourceMappingURL=[^ ]*$||' $N/aframe/dist/aframe-v1.8.0.min.js > $V/aframe/aframe.min.js && cp $N/aframe/LICENSE $V/aframe/LICENSE
sed 's|//[#@] sourceMappingURL=[^ ]*$||' $N/tone/build/Tone.js > $V/tone/Tone.js && cp $N/tone/LICENSE.md $V/tone/LICENSE.md && cp $N/tone/build/Tone.js.LICENSE.txt $V/tone/
sed 's|//[#@] sourceMappingURL=[^ ]*$||' $N/inkjs/dist/ink-full.js > $V/inkjs/ink-full.js && cp $N/inkjs/LICENSE.md $V/inkjs/LICENSE.md
sed 's|//[#@] sourceMappingURL=[^ ]*$||' $N/inkjs/dist/ink.js > $V/inkjs/ink.js
ls -la $V/p5 $V/aframe $V/tone $V/inkjs
