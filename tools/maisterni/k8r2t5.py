import sys;sys.path.insert(0,"/home/claude/w")
from sc8 import *
with sync_playwright() as p:
    g=S8(p,96,sys.argv[1]);q=g.p
    fx=lambda t,d=0:(g.F("fx",t),d and g.K_("fd"),g.R())
    fx('=IF(B2>12;"Плей-оф";"Ні")',1);fx('=IF(B2>=12;"Плей-оф";"Ні")',1);g.sh("a");fx('=COUNTIF(B2:B6;">=12")');g.N()
    fx('=IF(B2>=10;"Бронза";IF(B2>=15;"Срібло";IF(B2>=18;"Золото";"Без медалі")))',1);fx('=IF(B2>=18;"Золото";IF(B2>=15;"Срібло";IF(B2>=10;"Бронза";"Без медалі")))',1);g.sh("b");g.N()
    fx('=IF(B2=1;"Грає";"Ні")',1);fx('=IF(AND(B2=1;C2=0);"Грає";"Ні")',1);g.sh("c");fx('=IF(AND(B2>180;C2>=37,5);"Лікар";"Ок")',1);fx('=IF(OR(B2>180;C2>=37,5);"Лікар";"Ок")',1);g.sh("d");g.end("96")
