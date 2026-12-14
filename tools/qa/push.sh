#!/bin/bash
# Зберігає результати (jsonl + зменшені скриншоти потрібних кадрів) у гілку qa-tmp/povna-out/<name>/
set -u
SRC=$1; NAME=$2
W=$(mktemp -d)
mkdir -p $W/$NAME/shots
cp $SRC/*.jsonl $SRC/*.json $W/$NAME/ 2>/dev/null
python3 - "$SRC" "$W/$NAME" <<'PY'
import json,glob,os,sys,re,shutil,subprocess
src,dst=sys.argv[1],sys.argv[2]
keep=set()
for f in glob.glob(src+'/*.jsonl'):
  for l in open(f):
    o=json.loads(l); s=re.sub(r'[^a-zA-Z0-9.-]+','_',o['u'].strip('/')) or 'home'
    t=o.get('top') or {}
    bad=t.get('hscroll') or t.get('covered') or t.get('overflowX') or t.get('brokenImg') or o.get('errs') or o.get('net') or o.get('botCovered') or (t.get('lowC') and t['lowC'][0][0]<3)
    if bad: keep.add(f"{s}__{o['mode']}.jpg")
for p in glob.glob(src+'/shots/*.jpg'):
  b=os.path.basename(p)
  suf=b[:-4].split('__')[2:] if b.count('__')>=2 else []
  if b in keep or (suf and suf[0] in ('rez','pislia') and '__m375l__' in b):
    r=subprocess.run(['convert',p,'-resize','420x>','-quality','45',dst+'/shots/'+b]) if shutil.which('convert') else None
    if not r or r.returncode: shutil.copy(p,dst+'/shots/'+b)
PY
cd $W
for i in 1 2 3 4 5 6 7 8; do
  rm -rf repo; git clone -q --depth 1 --branch qa-tmp/povna-out "https://x-access-token:${GH_TOKEN}@github.com/${GITHUB_REPOSITORY}.git" repo || exit 1
  rm -rf repo/$NAME; cp -r $NAME repo/; cd repo
  git config user.name qa-bot; git config user.email qa-bot@users.noreply.github.com
  git add -A && git commit -qm "qa $NAME [skip ci]" && git push -q && exit 0
  cd ..; sleep $((RANDOM % 10 + 3))
done
exit 1
