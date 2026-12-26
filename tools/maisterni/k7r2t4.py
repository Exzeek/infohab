import sys;sys.path.insert(0,"/home/claude/w")
from sc8 import *
with sync_playwright() as p:
    g=S8(p,66,sys.argv[1]);q=g.p
    P=lambda t:(g.F("p",t),g.R())
    P("гарний кіт");P("мультяшний кіт у шоломі летить крізь космос");P("подкаст піксельний");g.sh("a");P("піксельний мікрофон у навушниках на рожевому тлі");P("щось красиве і круте");P("акварельний дракон в окулярах серед моря");g.sh("b");g.N()
    g.U(7);g.pr(2);g.U(1);g.K_("o1");g.pr(2);g.K_("o0");g.U(5);g.sh("c");g.K_("o0");g.U(9);g.K_("o0");g.pr(2);g.N()
    for i,z in enumerate(["me","ai","ai","ai","no","me"]):g.put("r%d"%i,z)
    g.F("n","писали самі");g.R();g.c('.sh-z [data-u="2"]');g.put("r2","no");g.sh("d");g.F("n","гарна стаття про нас");g.R();g.F("n","план підказав ШІ");g.R();g.end("66")
