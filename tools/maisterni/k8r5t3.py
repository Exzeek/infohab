import sys;sys.path.insert(0,"/home/claude/w")
from sc8 import *
with sync_playwright() as p:
    g=S8(p,113,sys.argv[1]);q=g.p;r=g.r
    g.R();r("<p>Команди</p>",'<p><a href="team.html">Команди</a></p>');g.R();g.sh("a");r("team.html","teams.html");g.R();g.R();g.sh("b");r('basketball"','basketball" target="blank"');g.R();r('"blank"','"_blank"');g.R();g.N()
    g.R();g.sh("c");r("index.html","../index.html","rozklad.html","../rozklad.html");g.R();r("<a href","<nav>\n<a href","Розклад</a>","Розклад</a>\n</nav>");g.R();g.N()
    g.R();r("Team.jpeg","Team.jpg");g.R();r("Team.jpg","team.jpg");g.R();r('width="200"','alt="Команда Орли" width="200"');g.R();g.R();g.sh("d");r('"60"','"210"');g.R();g.N()
    g.R();r("Кидок року</h1>\n",'Кидок року</h1>\n<video src="kydok.mp4" width="280" controls></video>\n');g.R();g.sh("e");r("controls","controls loop");g.R();g.R();r("autoplay","");g.R();r('gong.mp3"','gong.mp3" controls');g.R();g.N()
    g.F("w","кросс");g.R();g.sh("f");g.F("w","кидок");g.R();g.end("113")
