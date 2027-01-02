# run10.sh "01-nout" "01-mal" …
cd /home/claude/w/t10
r(){ n=${1%-*}; s=${1#*-}; timeout 170 python3 $n.py $s > ../s10/$1.txt 2>&1; e=$?; echo "$1 exit=$e $(grep -c '!!!' ../s10/$1.txt) $(grep '^ГОТОВО\|Error\|~~' ../s10/$1.txt | head -4 | cut -c1-260 | tr '\n' ' ')"; }
export -f r
printf '%s\n' "$@" | xargs -P 4 -I{} bash -c 'r {}'
