import sys;sys.path.insert(0,"/home/claude/w")
from sc8 import *
with sync_playwright() as p:
    g=S8(p,62,sys.argv[1]);q=g.p
    g.R();g.S("ln","inv");g.R();g.S("al","e");g.S("vi","c");g.S("ba","v");g.sh("a");g.R();g.S("iv","n");g.R();g.N()
    b=lambda *a:g.B(*['[data-k=%s]'%x for x in a])
    b("mute");g.U(2);b("kick","mute");g.U(4);b("word");g.sh("b");g.U(3);b("word");g.U(5);b("kick");b("scr","win","room");g.sh("c");b("leave","end");g.N()
    b("yes","yes","yes","no");g.sh("d");g.R();b("no");g.R();g.end("62")
