from k10h import *
with sync_playwright() as p:
    g=T(p,17,sys.argv[1])
    g.im();g.K_("sa","sc","sb","sd","se","sg");g.bad();g.im();g.K_("sb","sc","sd","se","sg");g.im();g.good();g.N()
    g.im();g.bad();g.im();g.F("code",'import os\nTOKEN = os.environ["BOT_TOKEN"]\n\ndef main():\n    run_bot(TOKEN)\n');g.good();g.K_("c/newbot");g.bad();g.im();g.K_("c/revoke");g.good();g.N()
    g.im();g.F("s","субот, коли, котрій");g.F("h","команд");g.F("p","принтер");g.bad();g.im();g.F("h","хакатон, команд");g.good();g.N()
    g.im();g.bad();g.im();g.r("# тут зсунь offset","offset = nomer + 1");g.good();g.bad();g.r('(2, "розклад")','(2, "розклад"), (3, "/hackathon")');g.im();g.good();g.N()
    g.im();g.F("s","Привіт! Я бот лабораторії, знаю розклад і хакатон");g.F("h","Не розумію тебе");g.F("c","/joke");g.F("a","Чому програміст плутає свята? OCT 31 = DEC 25");g.K_("q1","q3");g.im();g.bad();g.F("h","Не розумію. Напиши /help");g.good();g.fin()
