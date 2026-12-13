#!/bin/bash
# Збирає сторонні бібліотеки в site/vendor/ (локально, без CDN): SortableJS, CodeMirror 6, Blockly, Mermaid.
# Потрібно: mkdir -p /tmp/vlib && cd /tmp/vlib && npm init -y && npm i sortablejs@1.15.7 blockly@13.5.1 mermaid@12.4.1 \
#   codemirror@6.0.2 @codemirror/lang-python@6.2.1 @codemirror/legacy-modes @codemirror/lint @codemirror/autocomplete \
#   @codemirror/language @codemirror/state @codemirror/view @codemirror/commands @lezer/highlight esbuild@0.24
# Ліцензії: LICENSE кожного пакета + *.LEGAL.txt (усі ліцензійні коментарі вкладених залежностей, їх виносить esbuild).
set -e
R=/home/claude/infohab; V=$R/site/vendor; N=/tmp/vlib/node_modules; E=$N/.bin/esbuild
cd /tmp/vlib
cp $R/tools/src/vendor/*_entry.js ./
# SortableJS (MIT) — готовий мініфікований файл
mkdir -p $V/sortable && cp $N/sortablejs/Sortable.min.js $V/sortable/ && cp $N/sortablejs/LICENSE $V/sortable/LICENSE
# CodeMirror 6 (MIT)
mkdir -p $V/codemirror
$E cm_entry.js --bundle --minify --format=iife --global-name=CM --target=es2019 --legal-comments=external --metafile=/tmp/vlib/meta-cm.json --outfile=$V/codemirror/cm.js
cp $N/codemirror/LICENSE $V/codemirror/LICENSE
# Blockly (Apache-2.0) + його картинки й курсори (без звуків: звук у сайті вимкнено)
mkdir -p $V/blockly/media
$E blockly_entry.js --bundle --minify --format=iife --target=es2019 --legal-comments=external --metafile=/tmp/vlib/meta-blockly.json --outfile=$V/blockly/blockly.js
cp $N/blockly/LICENSE $V/blockly/LICENSE
for f in 1x1.gif delete-icon.svg dropdown-arrow.svg foldout-icon.svg handclosed.cur handdelete.cur handopen.cur resize-handle.svg sprites.svg; do cp $N/blockly/media/$f $V/blockly/media/; done
# Mermaid (MIT) — ESM із частинами; браузер довантажує лише потрібні для блок-схеми
rm -rf $V/mermaid && mkdir -p $V/mermaid
$E mermaid_entry.js --bundle --minify --splitting --format=esm --target=es2020 --legal-comments=external \
  --metafile=/tmp/vlib/meta-mermaid.json --entry-names=mermaid --chunk-names=chunks/[name]-[hash] --outdir=$V/mermaid
cp $N/mermaid/LICENSE $V/mermaid/LICENSE
# THIRD_PARTY.txt: які npm-пакети потрапили в кожен набір і їхні ліцензії
node -e '
const fs=require("fs"),path=require("path");
for(const [m,dir] of [["cm","codemirror"],["blockly","blockly"],["mermaid","mermaid"]]){
 const meta=JSON.parse(fs.readFileSync("/tmp/vlib/meta-"+m+".json"));const pk=new Map();
 for(const f of Object.keys(meta.inputs)){const x=f.match(/node_modules\/((?:@[^/]+\/)?[^/]+)/);if(!x)continue;const n=x[1];if(pk.has(n))continue;
  let j={};try{j=JSON.parse(fs.readFileSync(path.join("/tmp/vlib/node_modules",n,"package.json")))}catch(e){}pk.set(n,(j.version||"?")+" — "+(j.license||"див. пакет"));}
 const out=["Сторонні пакети в цьому наборі (npm, версія — ліцензія):",...[...pk].sort().map(([n,v])=>n+" "+v)].join("\n")+"\n";
 fs.writeFileSync("/home/claude/infohab/site/vendor/"+dir+"/THIRD_PARTY.txt",out);}'
find $V -name '*.LEGAL.txt' -size 0 -delete
ls -la $V/sortable $V/codemirror $V/blockly; du -sh $V/mermaid; ls $V/mermaid/chunks | wc -l
