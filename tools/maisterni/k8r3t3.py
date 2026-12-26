import sys;sys.path.insert(0,"/home/claude/w")
from sc8 import *
with sync_playwright() as p:
    g=S8(p,102,sys.argv[1]);q=g.p
    X=lambda:q.input_value(".ms [data-f=code]")
    def c(s):g.F("code",s);g.R()
    def r(*a):
        s=X()
        for i in range(0,len(a),2):
            assert a[i] in s,(a[i],s);s=s.replace(a[i],a[i+1],1)
        c(s)
    P=lambda t:g.c(".ms-pred .chip:text-is(\"%s\")"%t)
    g.R();g.sh("a");r('= input("Перший тайм: ")','= int(input("Перший тайм: "))','= input("Другий тайм: ")','= int(input("Другий тайм: "))');g.R();r(' " + pts','", pts') if ' " + pts' in X() else None;r("a + b / 2","(a + b) / 2");g.N()
    c('a = int(input("Г: "))\nb = int(input("Х: "))\nprint("Рахунок", a, b)\n');c('a = int(input("Г: "))\nb = int(input("Х: "))\nprint(f"Рахунок {a} : {b}, усього {a + b}")\n');g.sh("b");g.N()
    r("___","%","___","//");r("%","//","m = t //","m = t %");g.R();r('input("Час, хв: ")','input("Час, хв: ").replace(",", ".")');g.sh("c");g.N()
    g.R();c('name = input("Як тебе звати? ")\nnum = input("Номер? ")\nprint(f"Вітаю, {name}! Твій номер {num}")\n');g.sh("d");g.end("102")
