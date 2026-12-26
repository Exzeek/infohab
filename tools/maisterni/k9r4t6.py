import sys;sys.path.insert(0,"/home/claude/w")
from pyh import *
with sync_playwright() as p:
    g=S8(p,141,sys.argv[1]);h=H(g)
    g.R();g.F("md","# Байт\nЗамовлення кави без черги\n## Встановлення\npip install -r requirements.txt\n## Запуск\npython src/main.py\n");g.R();g.sh("a");g.F("md","# Байт\nЗамовлення кави без черги\n## Встановлення\n`pip install -r requirements.txt`\n## Запуск\n`python src/main.py`\n");g.R();g.sh("b");g.N()
    g.R();h.r("    \n",'    """Повертає суму всіх цін."""\n');g.R();h.r("# додаємо 10 гривень","# знижка для учнів");g.sh("c");g.N()
    g.K_("q1","q2","q0","q4","q3");g.R();g.sh("d");g.K_("qr0","qr4","qr3","q4","q0","q3");g.R();g.N()
    g.R();g.sh("e");g.F("md","# Байт 2.0\n## Запуск\n`python src/main.py`\n## Зміни\n- 1.0: перша версія\n");g.R();g.F("md","# Байт 2.0\n## Запуск\n`python src/main.py`\n## Зміни\n- 2.0: оплата телефоном\n- 1.0: перша версія\n");g.R();g.sh("f");g.end("141")
