from k10h import *
with sync_playwright() as p:
    g=T(p,14,sys.argv[1])
    g.im();g.K_("zr")
    for k,v in dict(a="8,5",b="5",c="7",d="9,5").items():g.F(k,v)
    g.bad();g.im();g.F("a","8,7");g.good();g.N()
    FD=['=AVERAGE(C2:C11)','=COUNTIF(C2:C11;">=9")','=AVERAGEIF(B2:B11;">4";C2:C11)','=SUMIF(B2:B11;"<=4";C2:C11)/COUNTIF(B2:B11;"<=4")']
    g.im();g.fx(FD[0]);g.good();g.fx('=COUNTIF(C2:C11;">9")');g.bad();g.im()
    for q in FD[1:]:g.fx(q);g.good()
    g.N();g.im()
    for k in "abcd":g.S("k"+k,"y")
    g.bad();g.S("ka","n");g.im();g.good();g.im()
    for i in range(5):g.S("r%d"%i,"y")
    g.bad();g.S("r2","n");g.S("r4","n");g.im();g.good();g.N()
    g.im();g.F("a","сон, год");g.F("b","настрій");g.F("w","8 9\n6 5\n7 8");g.bad();g.im();g.F("w","8 9\n6 5\n7 8\n5 4\n9 9\n7 6");g.good();g.N()
    g.im();g.F("w","Телефон знижує оцінки у 10 учнів, бо вони менше сплять і вчаться");g.bad();g.im();g.F("w","Серед 10 учнів довший екран пов'язаний із нижчим балом, але причину це не доводить: міг вплинути сон.");g.good();g.fin()
