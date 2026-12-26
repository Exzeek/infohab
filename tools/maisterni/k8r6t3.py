import sys;sys.path.insert(0,"/home/claude/w")
from sc8 import *
with sync_playwright() as p:
    g=S8(p,119,sys.argv[1]);q=g.p
    [g.S("h%d"%i,v) for i,v in enumerate("012435")];g.R();g.sh("a");g.S("h3","3");g.S("h4","4");g.R();g.F("g","Матч учнів проти вчителів");g.F("c","весело");g.R();g.F("c","Може статися, що вчителі образяться");g.sh("b");g.R();g.N()
    g.K_("oS","pt");g.sh("c");g.R();g.K_("oE");g.R();g.K_("oC","pd");g.R();g.K_("oS","pf");g.R();g.K_("oE","pt");g.R();g.K_("oP","pd");g.R();g.N()
    for k,v in {"00":"шкільне радіо","01":"наш блог","10":"матч із вчителями","11":"музика","20":"після уроків"}.items():g.F("k"+k,v)
    g.R();g.F("k21","перерва");g.sh("d");g.R();g.N()
    g.K_("vтри кольори");g.F("f","На світлофорі три лампи");g.R();g.F("f","На афіші зелений колір, коли є місця");g.sh("e");g.R();g.c('[data-k="spin"]');q.wait_for_timeout(200);g.vis('.ms [data-k^="v"]');g.c('[data-k^="v"]');g.F("f","Квиток на матч як подарунок");g.R();g.sh("f");g.end("119")
