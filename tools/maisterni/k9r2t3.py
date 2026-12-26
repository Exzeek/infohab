import sys;sys.path.insert(0,"/home/claude/w")
from sc8 import *
with sync_playwright() as p:
    g=S8(p,127,sys.argv[1]);q=g.p
    [g.S("t%d"%i,v) for i,v in enumerate("dbnn")];g.R();g.sh("a");g.S("t3","p");g.R();g.N()
    g.F("a","Б2Ч4Б2");g.R();g.F("a","2Б3Ч2Б");g.sh("b");g.R();g.F("a","2б4ч2б");g.R();g.F("a","7Ч6Б");g.R();g.R();g.V("r",96);g.R();g.sh("c");g.V("r",44.1);g.R();g.N()
    g.F("w","НГДГ".lower()) if 0 else g.F("w","КАВА");g.R();g.V("h",3);g.sh("d");g.F("w","НГДД");g.R();g.F("w","нгдг");g.R()
    g.S("l","new");g.S("o","pub");g.R();g.S("l","prv");g.R();g.S("l","pub");g.R();g.sh("e");g.S("o","prv");g.R();g.N()
    [g.S("f%d"%i,v) for i,v in enumerate(["wav","mp4","qr","ren"])];g.R();g.S("f0","mp3");g.R();g.sh("f");g.S("f3","enc");g.R();g.end("127")
