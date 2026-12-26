import sys;sys.path.insert(0,"/home/claude/w")
from sc8 import *
with sync_playwright() as p:
    g=S8(p,75,sys.argv[1]);q=g.p
    X=lambda:q.input_value('.ms [data-f=code]')
    d="pygame.draw."
    g.U(0,1,2,4,3,5,6);g.R();g.sh("a");g.K_("w4","up");g.R();g.N()
    x=X();g.F("code",x.replace("# праве око:\n",d+"ellipse(screen, (255, 255, 255), (head_x + 120, head_y + 40, 50, 40))\n"));g.R();g.sh("b");g.F("code",x.replace("# праве око:\n",d+"ellipse(screen, (255, 255, 255), (head_x + 120, head_y + 40, 50, 40))\n"+d+"ellipse(screen, (0, 0, 0), (head_x + 135, head_y + 50, 20, 20))\n"));g.R();g.N()
    x=X();g.R();g.F("code",x.replace("# рот:\n",d+"rect(screen, (220, 40, 60), (head_x + 50, head_y + 120, 100, 25))\n").replace("___","50",1).replace("___","220",1));g.R();g.N()
    x=X();g.F("code",x.replace("___","math.pi / 2",1).replace("___","-math.pi / 2",1));g.R();g.F("code",x.replace("___","-math.pi / 2",1).replace("___","math.pi / 2",1));g.sh("c");g.R();g.N()
    x=X().replace("100, 60\n","160, 40\n",1);g.F("code",x);g.R();g.sh("d");g.F("code",x.replace("(150, 180, 100, 25)","(head_x + 50, head_y + 120, 100, 25)"));g.R();g.R()
    g.F("code",X().replace("(160, 160, 170)","(90, 200, 160)").replace("# твої деталі:\n",d+"circle(screen, (255, 0, 0), (head_x + 100, head_y - 20), 15)\n"+d+"line(screen, (255, 255, 255), (head_x + 100, head_y - 10), (head_x + 100, head_y), 5)\n"));g.R();g.sh("e");g.end("75")
