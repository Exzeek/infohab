import sys;sys.path.insert(0,"/home/claude/w")
from sc8 import *
with sync_playwright() as p:
    g=S8(p,115,sys.argv[1]);q=g.p;r=g.r
    g.R();g.F("d","liga8a.com.ua");g.R();g.sh("a");g.F("n","index.html");g.R();g.K_("fparoli.txt");g.R();g.K_("fstyle.css");g.R();g.K_("fteam.jpg");g.R();g.N()
    g.R();g.sh("b");r("index</title>",'Ліга 8-А, розклад матчів</title>\n  <meta name="description" content="Розклад">');g.R();r('content="Розклад"','content="Розклад матчів шкільної ліги, таблиця очок і запис на гру для всіх охочих"');g.R();g.sh("c");g.N()
    g.R();g.K_("sph","scp","skw");g.R();g.sh("d");g.K_("ser","sln","sh1","smb");g.R();g.N()
    g.S("a","us");g.S("h","roz");g.S("c","ne");g.R();g.S("a","gr");g.R();g.sh("e");g.S("a","bt");g.S("h","kar");g.S("c","dor");g.R();g.N()
    g.F("n","450");g.R();g.sh("f");g.F("n","75");g.R();g.F("n","25");g.R();g.sh("g");g.F("n","17");g.R();g.end("115")
