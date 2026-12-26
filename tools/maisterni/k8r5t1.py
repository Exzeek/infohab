import sys;sys.path.insert(0,"/home/claude/w")
from sc8 import *
with sync_playwright() as p:
    g=S8(p,111,sys.argv[1]);q=g.p;r=g.r
    g.R();r('"utf-8">\n\n','"utf-8">\n<titel>Моя</titel>\n');g.R();r("titel","title","titel","title");g.sh("a");g.R()
    g.sh("b");g.R();r("<title>",'<meta charset="utf-8">\n  <title>');g.R();r("  <h1>Ліга 8-А</h1>\n","","<body>\n","<body>\n  <h1>Ліга 8-А</h1>\n");g.R();g.N()
    g.R();r("Ліга 8-А\nМатчі щоп'ятниці у спортзалі.\nНаступний тур 15 січня.","<h1>Ліга 8-А</h1>\n<p>Матчі щоп'ятниці у спортзалі.</p>\n<p>Наступний тур 15 січня.");g.R();g.sh("c");r("15 січня.","15 січня.</p>");g.R()
    g.R();r("15 січня","<b>15 січня</b>");g.R();g.N()
    r("Орли\nЛеви\nВовки\nРисі","<ul>\n<li>Орли</li>\n<li>Леви</li>\n<li>Вовки</li>\n<li>Рисі</li>\n</ul>");g.R();r("<ul>","<ol>","</ul>","</ol>");g.sh("d");g.R();r("Леви","Z","Вовки","Леви","Z","Вовки");g.R();g.N()
    g.R();r("</table>","  <tr>\n    <td>Вовки</td><td>7</td>\n  </tr>\n</table>");g.R();r("<td>Команда</td><td>Очки</td>","<th>Команда</th><th>Очки</th>");g.sh("e");g.R();g.N()
    g.R();r("<title>Ліга 8-А","<title>Мій кіт","<body>\n","<body>\n<h1>Кіт Байт</h1>\n<p>Любить клавіатуру.</p>\n<p>Спить на ноутбуці.</p>\n<ul>\n<li>риба</li>\n<li>сон</li>\n</ul>\n<table border=\"1\">\n<tr><th>День</th><th>Сон</th></tr>\n<tr><td>Пн</td><td>18</td></tr>\n<tr><td>Вт</td><td>20</td></tr>\n</table>");g.R();r("<li>сон</li>","<li>сон</li>\n<li>м'яч</li>");g.R();g.sh("f");g.end("111")
