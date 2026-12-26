import sys;sys.path.insert(0,"/home/claude/w")
from sc8 import *
with sync_playwright() as p:
    g=S8(p,73,sys.argv[1]);q=g.p
    X=lambda:q.input_value('.ms [data-f=code]')
    P=lambda t:g.c('.ms-pred .chip:text-is("%s")'%t)
    g.R();g.sh("a");g.F("code",X().replace("2player","player2"));g.R();g.F("code",X().replace("my-score","my_score"));g.R();g.R();g.F("code",X().replace("print(Age)","print(age)"));g.R();g.N()
    P("16");g.R();P("Ада");g.R();P("53 і 8");g.R();g.sh("b");g.N()
    g.R();g.sh("c");g.F("code",X().replace('input("Секунд до грому? ")','int(input("Секунд до грому? "))'));g.R();g.N()
    g.R();x=X();g.F("code",x.replace("___","def",1).replace("___","name",1).replace("___","Ада",1));g.R();g.F("code",X()+'greet("Бо")\ngreet("Кіра")\n');g.sh("d");g.R();g.N()
    g.U(0,4,2,3);g.R();g.sh("e");g.K_("w1","rm","w0");g.U(1);g.sh("f");g.R();g.N()
    g.F("w","редок");g.R();g.F("w","Кодер");g.R();g.sh("g");g.end("73")
