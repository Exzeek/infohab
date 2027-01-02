/* Помічник учителя: знаходить урок за класом, темою, автором підручника чи кодом і відповідає на часті питання.
   Працює в браузері з каталогу сайту, без сервера й без ШІ. Нічого не зберігає і нікуди не надсилає.
   POM.ask(текст, дані) — відповідь об'єктом (той самий код піде в бота); POM.mount(елемент) — поле на сторінці;
   POM.rank(текст, рядки) — нестрогий пошук для головної. Перевірка: node tools/pomichnyk_test.js */
(function(G){
"use strict";
var low=function(s){return String(s||"").toLowerCase().replace(/[’`ʼ]/g,"'").replace(/ё/g,"е")};
/* як кажуть учителі → як написано в каталозі */
/* «а/б/в» — одне поняття кількома словами: досить будь-якого, перше найточніше */
var SYN=[[/скретч\S*|скреч\S*/g,"scratch"],[/пайтон\S*|пітон\S*|питон\S*/g,"python"],[/електронн\S* таблиц\S*/g,"таблиці"],[/умовн\S* (оператор|перех|констр)\S*|розгалужен\S*/g," умови розгалуження рішень"],[/(кібер)?булінг\S*|нетикет\S*|етикет\S*/g,"поводження цифровому просторі"],[/авторськ\S* прав\S*|плагіат\S*/g,"інтелектуальна власність"],[/комп'?ютерн\S* мереж\S*|локальн\S* мереж\S*/g,"мережа"],[/ексел\S*|эксел\S*|excel|calc|калк/g,"таблиці формули"],[/ворд\S*|\bword\b/g,"документ форматування тексту"],
[/павер\s?по[їі]нт\S*|powerpoint|\bслайди?\b/g,"презентація"],[/штучн\S* інтелект\S*|нейромереж\S*|чат\s?gpt|chatgpt|(^|\s)(ші|ai|шi)(?=[-\s]|$)/g," штучний інтелект"],[/блендер\S*/g,"blender"],[/канв[аіиу]\S*/g,"canva"],
[/мікробіт\S*|micro:?bit/g,"micro:bit"],[/чпу|тримірн\S*|тривимірн\S*|3д/g,"3d"],[/імейл\S*|e-?mail|електронн\S* пошт\S*|(^|\s)пошт[аиу]/g," пошта"],[/шахра\S*|фішинг\S*/g,"шахраї/фішинг/безпека"],[/хакер\S*|(анти)?вірус\S*|троян\S*|(^|\s)спам\S*|кібербезпе\S*/g," вірус/безпека"],[/парол\S*/g,"паролі/безпека"],[/музи\S*|голос\S*|аудіо\S*/g,"аудіо/звук"],
[/(двійков|вісімков|шістнадцятков|десятков)\S*( систем\S*)?( числен\S*)?|систем\S* числен\S*/g,"кодування"],
[/дезінформ\S*/g,"фейки"],[/файлов\S*/g,"файли"],[/графічн\S* редактор\S*/g,"зображення"],[/(персональн|особист)\S* (дан|інформац)\S*|приватн\S*/g,"приватність/безпека"],[/моделюван\S*/g,"моделювання/моделі"],[/істор\S* (комп|обчисл|інтернет|технік|техніч|інформатик)\S*/g,"еволюція"],[/масив\S*/g,"списки"],
[/вкладен\S*/g,"вкладені/цикли"],[/фото\S*/g,"фото/зображення"],[/сортуван\S*(\s+(масив|списк)\S*)?/g,"сортування"],[/будов\S*\s+(комп'?ютер\S*|пк)/g,"архітектура комп'ютера пристрої"],[/залізо(?=\s|$)|системник\S*|складання пк/g,"залізолаб системного блока"],[/(^|\s)пк(?=\s|$)|(^|\s)комп(?=\s|$)/g," комп'ютер"],[/сайтобудув\S*|вебсайт\S*|веб-сайт\S*|верстк\S*/g,"сайт вебсторінка"],
[/(^|\s)(субд|access)(?=\s|$)|баз\S* дан\S*/g," база даних"],[/формул\S*/g,"формули обчислення"],[/гіпертекст\S*|(^|\s)css(?=\s|$)|(мов\S* )?розмітк\S*/g," html вебсторінка"],[/растров\S*/g,"типи формати зображень"],[/друк\S* наосліп|швидк\S* друк\S*|клавіатурн\S*|набір тексту/g,"клавіатура"],[/мультик\S*|мультфільм\S*/g,"мультик мультстудія анімація"],[/графік\S* і діаграм\S*/g,"діаграми"],
[/тестуванн\S* програм\S*/g,"тестування"],[/малюва\S*|малюн\S*/g,"малювання графічний"],[/інтернет[- ]?реч\S*|розумн\S* (дім|буди\S*)/g,"інтернет речей"]];
var STOP="задати задавати створення створити зробити створювати робота роботи роботу вивчити навчити а або без будь був бути в вже ви від все всі де для до є ж за зі з із і й його її їх коли котрий мати маю мені ми на над наш не немає ні но о об ось по при про під та так такий там те ти то тобто тут у цей це ця ці чи що щоб щось як який яка які якесь я нам хочу хотів хотіла треба потрібен потрібна потрібно потрібні дай дайте дати знайди знайти знайдіть покажи шукаю підкажіть будь ласка допоможіть привіт добрий день вітаю можна маєте якийсь якась урок урока уроку уроки уроків заняття заняттю тема теми тему темі темою клас класу класі класів класам матеріал матеріали матеріалів завдання вправи вправа інформатика інформатики інформатиці учні учням учнів діти дітям дітей нуш код кодом другий перший початку вивчення повторення закріплення семестр семестру таке такого простий проста легкий цікавий цікаве гарне хороше основи основ".split(" ");
var ST={};STOP.forEach(function(w){ST[w]=1});
/* корінь слова: досить грубий, щоб «таблиці», «таблицями» й «таблиця» збігалися */
function root(w){if(/^[a-z0-9:+#.]+$/.test(w))return w;w=w.length>6?w.replace(/(ами|ями|ах|ях|ів|ою|ею|ові|ого|ому|ими|іми)$/,""):w.length===5?w.replace(/(ах|ях|ів|ам|ям)$/,""):w;if(w.length<=4)return w.length===4?w.slice(0,/[аеиіоуяюєїьй]$/.test(w)?3:4):w;return w.length<=6?w.slice(0,4):w.length===7?w.slice(0,5):w.slice(0,6).replace(/[чцжшщ]$/,"")}
function words(s){return low(s).replace(/інформатик\S*/g," ").match(/[a-z0-9:+#]+|[а-яіїєґ']+/g)||[]}
function norm(q){q=" "+low(q)+" ";SYN.forEach(function(p){q=q.replace(p[0]," "+p[1]+" ")});return q}
var EX={};
function keys(q){var o={},r=[];EX={};norm(q).split(/\s+/).forEach(function(t){if(/^[^\/]+\/[^\/]/.test(t)&&!/\d/.test(t)){var g=t.split("/").map(function(w){var k=root(w);EX[k]=w;return k}).join("/");if(!o[g]){o[g]=1;r.push(g)}return}words(t).forEach(function(w){if(ST[w]||/^\d+$/.test(w)&&w.length<3||w.length<2)return;var k=root(w);if(!o[k]){o[k]=1;EX[k]=w;r.push(k)}})});return r}
/* «корінь» є в слові тексту від його початку; короткі корені лише точно */
function has(set,k){if(k.indexOf("/")>0){var m=0;k.split("/").forEach(function(x,i){m=Math.max(m,has(set,x)*(i?.5:1))});return m}if(set.L[k])return EX[k]&&set.L[EX[k]]?1.2:1;if(k.length<4)return 0;for(var i=0;i<set.A.length;i++)if(set.A[i].indexOf(k)===0||k.length>5&&set.A[i].length>4&&k.indexOf(set.A[i])===0)return .9;return 0}
function bag(s){var A=words(s),L={};A.forEach(function(w){L[w]=1;L[root(w)]=1});return{A:A,L:L}}
var NUMW={"перш":1,"друг":2,"трет":3,"четверт":4,"п'ят":5,"шост":6,"сьом":7,"восьм":8,"дев'ят":9,"десят":10,"одинадцят":11};
function klas(q){q=low(q);var m=q.match(/(?:^|[^\d])(1[01]|[1-9])\s*(?:-|–)?\s*(?:[аiі]?го|му|й|ий|а|б|в|г)?\s*кл/)||q.match(/клас[іиу]?\s*(1[01]|[1-9])(?!\d)/);
 m=m||q.match(/(?:^|\s)(1[01]|[1-9])\s?-?\s?[абвг](?=\s|$|,)/);if(m)return +m[1];for(var w in NUMW)if(new RegExp("(^|\\s)"+w+"\\S*\\s+клас").test(q))return NUMW[w];return /першач|першокласник/.test(q)?1:(["другоклас","третьоклас|третьяклас","четверокл","п'ятиклас","шестиклас","семиклас","восьмиклас","дев'ятиклас","десятиклас","одинадцятиклас"].map(function(w,i){return new RegExp("(^|\\s)("+w+")").test(q)?i+2:0}).filter(Boolean)[0]||0)}
var AUT=[["rivkind",/ривк[іи]нд\S*|r[iy]vkind|лисенко/],["morze",/морзе|morze|барн[аиу](?=\s|$)|оріон/],["korsh",/коршунов\S*|завадськ\S*/]];
/* підручники, теми яких ще не зіставлено з уроками */
var OTH=/біос|бондаренк\S*|казанцев\S*|ломаковськ\S*|воронцов\S*|корнієнк\S*|козак(?=\s|$)|ворожбит\S*|пилипчук\S*|большаков\S*|стеценк\S*/;
var TYPE=[["slides",/презентац|слайд/],["game",/(^|\s)(гр[аиу](?=\s|$)|ігр|ігор|погра|двобій|вікторин)/],["env",/тренажер|середовищ|симулятор|лаборатор|практичн/],["proj",/про[єе]кт(?!ор)/]];

var LEAD=[[/^(excel|ексел\S*|ексель|calc|електронн\S* таблиц\S*|google таблиц\S*)$/,["810","7121","8135","9121"]],[/^(word|ворд\S*|текстов\S* редактор\S*)$/,["512","5108","5124","6124","7119","8131"]],[/^(python|пайтон\S*|пітон\S*|питон\S*)$/,["715","7102","816","8105","916"]],
[/^((створення|створюємо|створити|розробка|зробити|робимо)\s+)?(веб-?)?(сайт\S*|сторінк\S*)$/,["827","706","828","707"]],[/^(комп'ютерн\S* )?миш(а|і|у|ка|ки|ку|кою|ею)$/,["2113","4111","2114"]]];
function lead(t){for(var i=0;i<LEAD.length;i++)if(LEAD[i][0].test(t))return LEAD[i][1];return[]}
/* часті питання. Кожна відповідь перевірена за сторінкою, на яку веде кнопка */
var FAQ=[
 {id:"start",chip:"Як почати?",re:/(як|куди|де).{0,18}(зайти|заходит|увійти|ввести|вводит)|як (почати|розпочати|користуват|працю|провести|проводити)|з чого (почати|починати)|вперше|перший раз|інструкц|я нов(ий|а|енька)/,t:"Перший урок за три кроки",a:["Оберіть клас і тему в готових уроках.","Натисніть «Почати урок» і покажіть учням код із 5 цифр.","Учні вводять його на головній у полі «Я учень», без реєстрації."],b:[["Обрати готовий урок","/provesty/"],["Демоурок","/pult/?demo=1"]]},
 {id:"broken",chip:"Урок не відкрився?",re:/не\s?(відкри|працю|завантаж|вантаж|запуска|видно|грає|показу|реагу|натиска)|зависа|завис|глюч|помилк[аиу] (на|в|у)|поламал|зламал|біл(ий|ого) екран|чорн(ий|ого) екран|баг на|повільно/,t:"Якщо урок не відкривається",a:["Оновіть сторінку: F5 на комп'ютері, на телефоні потягніть униз.","Відкрийте в Chrome, Edge, Firefox або Safari, не всередині іншого застосунку.","Не допомогло? Напишіть, який урок і пристрій. Лист прийде автору сайту."],b:[["Повідомити про поломку","@bug"]]},
 {id:"offline",re:/без (інтернет|мереж|світла|вай|wi)|офлайн|offline|нема[є]? (інтернет|світла)|поган(ий|им|ого) інтернет/,t:"Урок без інтернету",a:["Поки інтернет є, відкрийте план уроку й натисніть «Підготувати до роботи без інтернету». Сайт збереже все, що можна, і покаже, що потребує мережі.","Потім відкривайте сайт на тому самому пристрої як звичайно."],b:[["Обрати урок","/provesty/"]]},
 {id:"rep",re:/репортер|репортаж|журналіст|фотограф(?!ій)|фотосафарі|три кадри|загальн\S* план/,t:"Фоторепортер",a:["Режим «Репортер» у ФотоЛабі, 3–9 клас. Учень знаходить подію в 3D-місті, обирає ракурс, ловить мить у мультику й пише підпис."],b:[["Відкрити «Репортера»","/seredovyshcha/fotolab/#rep"]]},
 {id:"heroi",re:/геро\S* за одне|(намалю|ожив|придума|створ|анім)\S*\s+(\S+\s+){0,2}(геро[йїєя]|персонаж|малюн)|(ожив|анім)\S* (геро|персонаж|малюн)|рух\S* персонаж/,t:"Урок «Герой за одне заняття»",a:["45 хвилин, 5–7 клас. Учень малює героя, бачить його живим у 3D і знімає про нього мультик. Хто не малює, бере готовий контур."],b:[["5 клас","/heroi/?k=5"],["6 клас","/heroi/?k=6"],["7 клас","/heroi/?k=7"],["Хід уроку","/heroi/vchytel/"]]},
 {id:"marks",chip:"Де оцінки учнів?",re:/оцінк[аиу]? (учн|де|як|прих)|(де|як).{0,25}(оцінк|результат)|журнал|здати роботу|надіслати вчител|куди приход/,t:"Де побачити оцінки",a:["Почніть урок у Пульті й дайте учням код із 5 цифр: оцінки видно одразу й вони самі записуються в журнал на вашому комп'ютері.","За кодом теми (3–4 цифри) оцінка до вас не приходить: учень показує картку результату."],b:[["Пульт уроку","/pult/"],["Журнал","/zhurnal/"]]},
 {id:"pult",re:/пульт|наживо|живий урок|5[- ]?(значн|цифр)|п'ятизначн/,t:"Живий урок у Пульті",a:["Натисніть «Почати урок» і покажіть учням 5-значний код.","Ви бачите прогрес кожного й найважчі завдання."],b:[["Відкрити Пульт","/pult/"],["Відео, як провести","/start/#video"]]},
 {id:"ktp",chip:"Як скласти КТП?",re:/ктп|календарн|планування|розклад|навчальн\S* програм|річн\S* план/,t:"КТП і розклад",a:["КТП для 5–9 класів рахує дати під ваші уроки й канікули, його можна завантажити у Word чи Excel.","«Мій тиждень» щодня показує, яка тема в кожного класу."],b:[["КТП 5–9 клас","/ktp/"],["Мій тиждень","/tyzhden/"]]},
 {id:"kontr",re:/контрольн|семестров|підсумков\S* (робот|оцін)|самостійн|(^|\s)тест(и|у|ів|ування знань)?(?=\s|$)/,t:"Семестрова контрольна, 5–9 клас",a:["12 завдань на 40 хвилин, у кожного учня свій варіант.","Бали рахуються самі, запускати краще через Пульт."],b:[["Контрольна","/kontrolna/"]]},
 {id:"hw",re:/домашн|на дім|додому|дистанц/,t:"Домашнє завдання",a:["У Пульті задайте матеріал із терміном здачі, учні відкриють його за кодом."],b:[["Задати домашнє","/pult/#hw"]]},
 {id:"reg",re:/реєстрац|зареєстр|акаунт|логін|парол\S* (для|від) (сайт|вход)|увійти|кошту|ціна|платн|безкоштовн|скільки коштує/,t:"Реєстрація й ціна",a:["Усе безкоштовно. Учням не потрібні ні пошта, ні реєстрація, лише код уроку."],b:[["Які дані збираються","/pro-proekt/#dani"]]},
 {id:"cody",re:/(^|\s)(усі |всі )?код[иів]+(\s|$)|де взяти код|qr/,t:"Коди для учнів",a:["3 цифри це урок теми, 4 цифри гра, середовище чи проєкт, 5 цифр живий урок у Пульті."],b:[["Усі коди за класами","/kody/"]]},
 {id:"warm",re:/розминк|на \d{1,2}\s?хв|(п'ять|десять|п'ятнадцять) хвилин|початок уроку|руханк|чим зайняти|заміна урок|заміщен/,t:"Коротке заняття",a:["«Баг дня»: одна помилка в коді, 5 хвилин, 5–9 клас.","«Інфо-битва»: командна вікторина на проєкторі з тем вашого класу."],b:[["Баг дня","/bah-dnia/"],["Інфо-битва","/infobytva/"]]},
 {id:"gram",re:/грамот|сертифікат|диплом/,t:"Грамоти для учнів",a:["Шаблони є серед інструментів для уроку."],b:[["Інструменти для уроку","/instrumenty/"]]},
 {id:"mal",re:/дошкіл|садоч|садок|садку|дитсад|не вмі\S* читати|не чита/,t:"Для малят і 1 класу",a:["«Стежка Піксика»: п'ять днів по сім коротких озвучених справ, без оцінок і таймера."],b:[["Відкрити стежку","/stezhka/"]]},
 {id:"atelie",re:/одяг|вдягн|одягн|ляльк|вбран|дизайн одяг|ательє|модельєр/,t:"Одягни героя",a:["«Ательє героя»: гра для 1–4 класу. Дитина одягає героя, малює тканину по клітинках і складає правила для погоди."],b:[["Відкрити ательє","/atelie/"]]},
 {id:"eksp",re:/експедиц|завдан\S* на тиждень|на кілька (урок|серед)\S*|міжпредмет|поєднат\S* (ігр|серед)/,t:"Експедиція тижня",a:["Щотижня нова історія на 3–4 ігри й середовища: герой, гра, таблиця з власних чисел, мультик. Зупинки зараховуються самі, у кінці трофей. 3–9 клас."],b:[["Відкрити експедицію","/ekspedytsiia/"]]},
 {id:"sviat",re:/нов(ий|ого|им|орічн)\S*(\s+р(ік|оку|оком))?|різдв|зимов\S* свят|до свят/,t:"До зимових свят",a:["Новорічний мультик у МультСтудії, листівка в Барвинці, святкові розмальовки й зимові траси Фрірайдера."],b:[["Новорічний мультик","/seredovyshcha/multstudiia/?set=ny"],["Чарівна листівка","/barvynka/?set=r3"],["Розмальовки","/rozmalovky/svyata/"],["Фрірайдер","/fririder/"]]},
 {id:"mist",re:/зв'язат|написати автор|ідея|пропозиц|відгук|подяк/,t:"Написати автору",a:["Сайт робить учитель, він читає кожен лист."],b:[["Написати","@idea"]]}
];
var KN={game:"Гра",env:"Тренажер",ex:"Урок",slides:"Презентація",proj:"Проєкт",other:"Матеріал"};
function kl(k){return k===10?"10–11 клас":k===12?"Математика":k?k+" клас":""}
/* загальні слова: самі по собі не кажуть, про що урок («двійкова система» і «операційна система» — різні теми) */
var GEN={};"система програма редактор інформація інформаційний дані процес комп'ютер цифровий людина".split(" ").forEach(function(w){GEN[root(w)]=1});
function idf(D,ks){var n={},N=D.length;ks.forEach(function(k){n[k]=0;D.forEach(function(d){if(has(d.T,k)||has(d.X,k))n[k]++})});return function(k){return n[k]?Math.log(1+N/n[k])*(GEN[k]?.3:1):GEN[k]?1.2:3.5}}
/* рядки {title,text} → [{i,s,c}] за спаданням; c — частка слів запиту, що знайшлися */
/* у частці всі змістовні слова рівні, загальні важать утричі менше */
function cw(k){return GEN[k]?1:3}
function rank(q,rows){var ks=keys(q);if(!ks.length)return[];var D=rows.map(function(r){return r._b||(r._b={T:bag(r.title+" "+norm(r.title)),X:bag(r.text+" "+norm(r.text)),n:words(r.title).length})}),w=idf(D,ks),tot=0;ks.forEach(function(k){tot+=cw(k)});
 return D.map(function(d,i){var s=0,got=0,th=0;ks.forEach(function(k){var a=has(d.T,k),b=has(d.X,k);if(a)th=1;if(a||b){s+=w(k)*Math.max(2*a,b);got+=cw(k)*(k.indexOf("/")>0?Math.max(a,b)>=.9?1:.7:1)}});if(s&&d.n)s+=1.5*Math.min(1,ks.length/d.n);s*=.25+.75*got/tot;return{i:i,s:s,c:got/tot,t:th}}).filter(function(x){return x.s>0}).sort(function(a,b){return b.s-a.s})}
function prep(D){if(D._p)return D._p;var by={};D.catalog.forEach(function(x){if(!x.ti||/^Архів/.test(x.n))return;var t=x.ti.replace(/^[^\wА-Яа-яІіЇїЄєҐґ«]+/,"").trim();(by[x.k+"|"+low(t)]=by[x.k+"|"+low(t)]||[]).push(x)});
 /* один рядок пошуку = одна тема класу; презентації й ігри з тією самою назвою прикріплено до уроку */
 var R=[];for(var key in by){var L=by[key],o={ex:0,env:1,game:2,proj:3,other:4,slides:5};
  var env=L.filter(function(x){return x.y==="env"||x.y==="proj"});if(env.length>1&&env.length===L.length)L.forEach(function(x){R.push(row([x],x.l))});else{L.sort(function(a,b){return(o[a.y]-o[b.y])||(b.c?1:0)-(a.c?1:0)});R.push(row(L))}}
 function row(L,sub){var x=L[0],t=x.ti.replace(/^[^\wА-Яа-яІіЇїЄєҐґ«]+/,"").trim();return{k:x.k,L:L,title:t+(sub?" "+sub:""),name:t,text:L.map(function(y){return y.l+" "+y.s}).join(" ")}}
 var au=D.authors||{};var A=[];for(var a in au)for(var k in au[a].k)au[a].k[k].s.forEach(function(s,si){s.rows.forEach(function(r,ri){A.push({a:a,k:+k,r:si+1,n:ri+1,title:r.t,text:s.name,m:r.m,au:au[a].name})})});
 var CU={};D.catalog.forEach(function(x){if(x.c)CU[x.c]=CU[x.c]||x});
 return D._p={R:R,A:A,CU:CU}}
function item(x,L){var s=(L||[]).filter(function(y){return y.y==="slides"&&y!==x})[0],p=(L||[]).filter(function(y){return/Провести урок/.test(y.l)&&y!==x})[0];
 return{title:x.ti.replace(/^[^\wА-Яа-яІіЇїЄєҐґ«]+/,"").trim(),k:x.k,kl:kl(x.k),kind:KN[x.y]||"Матеріал",about:x.l.replace(/^[^\wА-Яа-яІіЇїЄєҐґ«]+/,"").replace(/^Canva-презентація$/,"Слайди в Canva"),code:x.c||"",u:x.u,slides:s?s.u:"",plan:p?p.u:""}}
function pick(q,code){return low(q).match(code)}
function ask(q,D){
 var P=prep(D),raw=String(q||"").trim(),l=low(raw),k=klas(raw),out={q:raw,k:k,items:[],faq:null,note:""};if(!raw)return out;
 /* код */
 var m=l.match(/(?:^|[^\d])(\d{3,5})(?!\d)/);
 if(m&&!/(19|20)\d\d\s*(р|рік|\/)/.test(l)){var c=m[1];if(c.length===5){out.faq=byId("pult");out.note="5 цифр це живий урок у Пульті. Такий код діє, поки вчитель не завершить урок.";return out}
  if(D.codes[c]){var x=P.CU[c];out.items=[x?item(x,same(P,x)):{title:"Матеріал за кодом "+c,kl:"",kind:"Матеріал",about:"",code:c,u:D.codes[c],slides:"",plan:""}];out.exact=true;if(FAQ[1].re.test(l))out.faq=FAQ[1];return out}
  out.note="Коду "+c+" немає. Перевірте цифри або напишіть тему.";out.faq=byId("cody");return out}
 var ty="";TYPE.forEach(function(t){if(!ty&&t[1].test(l))ty=t[0]});if(ty==="slides"&&(/(створ|зроб|редаг|роб)\S* (\S+ )?(презентац|слайд)/.test(l)||!keys(l.replace(/презентац\S*|слайд\S*/g," ")).length))ty="";
 var f=null;FAQ.forEach(function(x){if(!f&&x.re.test(l))f=x});
 var au="";AUT.forEach(function(a){if(a[1].test(l))au=a[0]});
 /* підручник: «Ривкінд 7 клас тема 3», «Морзе таблиці 6 клас» */
 var oth=!au&&OTH.exec(l);if(oth&&(k||/підручник|тем/.test(l)||oth[0]!=="біос")){var lo=l.replace(new RegExp(OTH.source,"g")," ");
  if(!keys(lo.replace(/підручник\S*/g," ")).length){P.R.forEach(function(r){if(k&&r.k===k&&low(r.title).indexOf(oth[0])>=0&&!out.items.length)out.items.push(item(r.L[0],r.L))});if(out.items.length)return out;
   out.note=(k?"Для "+k+" класу цього підручника на сайті ще немає.":"Цього підручника на сайті ще немає.")+" Можна шукати за назвою теми.";if(k&&(k<5||k>9))out.grade=k;else out.faq=byId("ktp");return out}
  l=lo}
 if(au){var A=P.A.filter(function(r){return r.a===au&&(!k||r.k===k)}),n=(l.match(/тем\S*\s*№?\s*(\d{1,2})/)||l.match(/(\d{1,2})\s*тем/)||[])[1],rz=(l.match(/розділ\S*\s*№?\s*(\d)/)||l.match(/(\d)\s*розділ/)||[])[1],hit=[];
  if(n&&k){var B=rz?A.filter(function(r){return r.r===+rz}):A;if(B[n-1])hit=[B[n-1]]}
  if(!hit.length){var qq=l;AUT.forEach(function(a){qq=qq.replace(new RegExp(a[1].source,"g")," ")});var rr=rank(qq,A);hit=rr.filter(function(x){return x.c>.5}).slice(0,1).map(function(x){return A[x.i]})}
  if(hit.length){var h=hit[0];out.note=h.au.replace(/\s*\(.*/,"")+", "+h.k+" клас, «"+h.title+"». ";var hk=h.m.slice(0,3).map(function(y){return y.c&&P.CU[y.c]?P.CU[y.c].k:0}).filter(Boolean),kk=hk.filter(function(z,i){return hk.indexOf(z)===i}).sort();
   out.note+=kk.length&&kk.indexOf(h.k)<0?"Уроків саме для "+h.k+" класу немає, близькі є "+(kk.length>1?"у "+kk.join(" і ")+" класах":(kk[0]===2?"у ":"в ")+kk[0]+" класі")+":":"До цієї теми підходить:";
   h.m.slice(0,3).forEach(function(y){var x=y.c&&P.CU[y.c];out.items.push(x?item(x,same(P,x)):{title:y.l,kl:"",kind:"Матеріал",about:"",code:y.c||"",u:y.u,slides:"",plan:""})});if(out.items.length)return out}
  if(!A.length){out.note="Для "+k+" класу цього підручника на сайті ще немає. Можна шукати за назвою теми.";out.faq=byId("ktp");return out}
  if(!keys(l.replace(/ривк\S*|морзе|барн\S*|коршунов\S*|завадськ\S*|підручник\S*/g," ")).length){out.faq=byId("ktp");out.note="Теми цього підручника з уроками зібрано в КТП.";return out}}
 var ql=l.replace(/ривк\S*|морзе|барн\S*|коршунов\S*|завадськ\S*|підручник\S*|тренажер\S*|середовищ\S*|симулятор\S*|презентац\S* (про|на тем|до)|слайд\S*|(^|\s)гр[аиу](?=\s)|проєкт\S* (про|на)|\d+\s?хв\S*|хвилин\S*/g," ");
 if(/презентац/.test(l)&&!keys(ql).length)ql=l;
 if(ty&&!keys(ql).length){ty="";ql=l}
 var soft=f&&/^(warm|cody|gram|kontr|reg|hw)$/.test(f.id);if(soft)ql=ql.replace(new RegExp(f.re.source,"g")," ");
 if(k===1){out.faq=byId("mal");return out}
 /* «7 клас розділ 2 тема 3», «8 клас тема 5» */
 var nr=(l.match(/розділ\S*\s*№?\s*(\d)(?!\d)/)||l.match(/(?:^|\s)(\d)\S*\s+розділ/)||[])[1],nt=(l.match(/тем\S*\s*№?\s*(\d{1,2})(?!\d)/)||[])[1];
 if(!au&&k>4&&k<10&&(nr||nt)&&!keys(ql.replace(/розділ\S*/g," ")).length){
  var T=P.R.filter(function(r){return r.k===k&&/^\d{3}$/.test(r.L[0].c)&&(!nr||r.L[0].s.indexOf("Р"+nr+".")===0)}).sort(function(a,b){return a.L[0].c-b.L[0].c});
  if(nt&&T[nt-1])T=[T[nt-1]];if(T.length){T.slice(0,3).forEach(function(r){out.items.push(item(r.L[0],r.L))});if(nr)out.more=["Усі теми розділу "+nr,"/#k"+k+"-r"+nr];return out}}
 var ks=keys(ql),strong=f&&(!soft||!ks.length);
 /* назва інструмента без теми («Excel», «Пайтон», «мишка»): спершу той урок, з якого починають */
 if(!ty&&!f){var ld=low(ql).replace(/\S*клас\S*|(^|[^а-яіїєґ\d])\d{1,2}(?!\d)|[.,!?«»"()]/g," ").trim();lead(ld).forEach(function(c){var x=P.CU[c];if(x&&(!k||x.k===k)&&out.items.length<3)out.items.push(item(x,same(P,x)))});if(out.items.length)return out}
 var R=P.R.filter(function(r){return r.k&&(!k||r.k===k||k===11&&r.k===10)}),rs=rank(ql,R);
 rs.forEach(function(x){var r=R[x.i];if(ty){x.s+=r.L.some(function(y){return y.y===ty})?1.6:-.4}else if(r.L[0].y==="ex"&&x.t)x.s=x.s*(1+.3*x.c)+1.2*x.c;else if(/Лаб|студія|щит/i.test(r.name))x.s+=.2;var tl=low(r.name).match(/^(документ|презентація|таблиці|дизайн)лаб/);if(tl&&!ks.some(function(z){return tl[1].indexOf(z)===0}))x.s*=.6;if(r.L[0].c)x.s+=.4});
 rs.sort(function(a,b){return b.s-a.s});
 var best=rs.filter(function(x){return x.c>=(k?.3:ks.length>2?.51:.46)});
 if(f&&(strong||!best.length||best[0].c<.99)){out.faq=f;if(strong||!best.length||best[0].c<.8)return out}
 if(ty){var bt=best.filter(function(x){return R[x.i].L.some(function(y){return y.y===ty})});if(bt.length)best=bt}
 var seen={},dup={};best.forEach(function(x){if(out.items.length>=3||best[0].s-x.s>best[0].s*.55)return;var r=R[x.i],L=r.L,y=ty&&L.filter(function(z){return z.y===ty})[0]||L[0];if(seen[y.u]||dup[r.title])return;seen[y.u]=dup[r.title]=1;out.items.push(item(y,L))});
 if(!out.items.length){
  if(k){var any=P.R.filter(function(r){return r.k}),o=rank(ql,any).filter(function(x){return x.c>=.55});o.forEach(function(x){x.s/=1+.2*Math.abs(any[x.i].k-k)});o.sort(function(a,b){return b.s-a.s});
   if(o.length){out.note="Для "+k+" класу такої теми немає. Є в інших класах:";o.slice(0,3).forEach(function(x){out.items.push(item(any[x.i].L[0],any[x.i].L))});return out}
   if(!ks.length){out.grade=k;return out}}
  out.none=true}
 return out}
function same(P,x){for(var i=0;i<P.R.length;i++)if(P.R[i].L.indexOf(x)>=0)return P.R[i].L;return[x]}
function byId(id){for(var i=0;i<FAQ.length;i++)if(FAQ[i].id===id)return FAQ[i]}

/* ---------- вигляд ---------- */
var CSS='#pom{margin:0 0 18px;padding:16px;border-radius:22px;background:var(--s);border:1px solid var(--line);scroll-margin-top:64px}#pom h2{margin:0 0 2px;font-size:20px}#pom .sb{margin:0 0 12px;font-size:16px;line-height:1.35;color:var(--mut)}#pom [hidden]{display:none!important}'+
'#pom form{display:flex;gap:8px}#pom .in{position:relative;flex:1;min-width:0}#pom .gh{position:absolute;inset:0 14px 0 18px;display:flex;align-items:center;overflow:hidden;white-space:pre;pointer-events:none;color:var(--mut);font:700 17px Nunito,system-ui,sans-serif}#pom .gh.on:after{content:"";flex:none;width:2px;height:22px;margin-left:1px;background:var(--acc)}#pom input::placeholder{color:var(--mut);opacity:1}#pom input{width:100%;box-sizing:border-box;height:52px;padding:0 16px;border:2px solid var(--line);border-radius:14px;background:var(--bg);color:var(--ink);font:700 17px Nunito,system-ui,sans-serif}#pom input:focus{outline:none;border-color:var(--acc)}'+
'#pom button,#pom .pb{font:800 16px/1.2 Nunito,system-ui,sans-serif;cursor:pointer;border-radius:14px}#pom .go,#pom .pb.m{border:0;background:var(--acc);color:var(--pt,#fff)}#pom .go{height:52px;padding:0 20px}#pom .go svg{display:none}'+
'#pom .ch{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}#pom .ch button{min-height:44px;padding:8px 14px;border:1px solid var(--line);background:none;color:var(--ink);font-size:15px}#pom .ch button:hover{border-color:var(--acc)}'+
'#pom .r{margin-top:14px;font-size:17px;line-height:1.45;color:var(--ink)}#pom .n{margin:0 0 10px;font-weight:700}#pom .c1{display:grid;grid-template-columns:1fr auto;gap:10px 16px;align-items:start;padding:14px 16px;border:2px solid var(--acc);border-radius:18px;background:var(--bg)}#pom .c1+.c1,#pom .c1+.f,#pom .f+.c1{margin-top:12px}'+
'#pom .k{margin:0;font-size:15px;font-weight:800;color:var(--mut)}#pom h3{margin:2px 0 4px;font-size:21px;line-height:1.25;overflow-wrap:anywhere}#pom .ab{margin:-4px 0 0;grid-column:1/-1;overflow-wrap:anywhere}#pom .cd{text-align:center;font-size:14px;font-weight:700;color:var(--mut)}#pom .cd b{display:block;font:800 32px/1.1 Unbounded,sans-serif;color:var(--ink)}'+
'#pom .bs{grid-column:1/-1;display:flex;flex-wrap:wrap;gap:8px}#pom .pb{display:inline-flex;align-items:center;min-height:46px;box-sizing:border-box;padding:8px 18px;border:2px solid var(--line);background:none;color:var(--ink);text-decoration:none}#pom .pb:hover{border-color:var(--acc)}'+
'#pom .al{margin:14px 0 6px;font-weight:800}#pom .o{display:grid;grid-template-columns:1fr auto;gap:0 12px;align-items:center;min-height:56px;padding:8px 14px;margin-top:8px;border:1px solid var(--line);border-radius:14px;color:var(--ink);text-decoration:none}#pom .o:hover{border-color:var(--acc)}#pom .o b{font-size:17px;overflow-wrap:anywhere}#pom .o span{font-size:15px;color:var(--mut);grid-column:1}#pom .o i{font:800 18px Unbounded,sans-serif;grid-row:1/3;grid-column:2}'+
'#pom .f{padding:14px 16px;border:2px solid var(--line);border-radius:18px;background:var(--bg)}#pom .f h3{margin-top:0}#pom .f ul{margin:6px 0 12px;padding-left:22px}#pom .f li{margin:4px 0}'+
'@media (prefers-color-scheme:dark){#pom{--pt:#1b1e28}}@media (max-width:560px){#pom{padding:14px 12px}#pom.has .ch,#pom.has .sb{display:none}#pom.has h2{margin-bottom:10px}#pom .go{flex:none;width:52px;padding:0}#pom .go svg{display:block;margin:auto}#pom .go span{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}#pom input{padding:0 12px;font-size:16px}#pom .gh{inset:0 8px 0 14px;font-size:15.5px;letter-spacing:-.1px}#pom .ch button{padding:8px 11px}#pom .c1{padding:12px}#pom h3{font-size:19px}#pom .cd b{font-size:27px}#pom .c1 .pb{flex:1 1 auto;justify-content:center;padding:8px 12px}}';
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function link(u){return/^https?:/.test(u)?' href="'+esc(u)+'" target="_blank" rel="noopener"':' href="'+esc(u)+'"'}
function card(x){return'<div class="c1"><div><p class="k">'+esc([x.kind,x.kl].filter(Boolean).join(" · "))+'</p><h3>'+esc(x.title)+'</h3>'+'</div>'+(x.code?'<div class="cd">Код учням<b>'+esc(x.code)+'</b></div>':"<div></div>")+(x.about&&x.about!==x.title?'<p class="ab">'+esc(x.about)+'</p>':"")+
 '<div class="bs"><a class="pb m"'+link(x.u)+'>Відкрити</a>'+(x.slides?'<a class="pb"'+link(x.slides)+'>Презентація</a>':"")+(x.plan?'<a class="pb"'+link(x.plan)+'>Готовий план</a>':"")+'</div></div>'}
function row2(x){return'<a class="o"'+link(x.u)+'><b>'+esc(x.title)+'</b><span>'+esc([x.kl,x.kind,x.about&&x.about.length<70?x.about:""].filter(Boolean).join(" · "))+'</span>'+(x.code?'<i>'+esc(x.code)+'</i>':"")+'</a>'}
function faqH(f){return'<div class="f"><h3>'+esc(f.t)+'</h3><ul>'+f.a.map(function(a){return'<li>'+esc(a)+'</li>'}).join("")+'</ul><div class="bs">'+f.b.map(function(b,i){return b[1][0]==="@"?'<button type="button" class="pb'+(i?"":" m")+'" data-fb="'+b[1].slice(1)+'">'+esc(b[0])+'</button>':'<a class="pb'+(i?"":" m")+'"'+link(b[1])+'>'+esc(b[0])+'</a>'}).join("")+'</div></div>'}
function html(r){var h=r.note?'<p class="n">'+esc(r.note)+'</p>':"";
 if(r.faq)h+=faqH(r.faq);
 if(r.items.length){h+=card(r.items[0]);if(r.items.length>1)h+='<p class="al">Ще підходить</p>'+r.items.slice(1).map(row2).join("")}
 if(r.more)h+='<div class="bs" style="margin-top:12px"><a class="pb"'+link(r.more[1])+'>'+esc(r.more[0])+'</a></div>';
 if(r.grade)h+='<p class="n">Допишіть тему, наприклад «'+r.grade+' клас безпека».</p><div class="bs"><a class="pb m" href="/'+(r.grade>9?"10-11":r.grade)+'-klas/">Усі уроки, '+kl(r.grade>9?10:r.grade)+'</a></div>';
 if(r.none)h+='<div class="f"><h3>Такого уроку не знайшов</h3><ul><li>Спробуйте одне-два головні слова: «таблиці», «Scratch цикли».</li><li>Або напишіть, якої теми бракує, автор прочитає.</li></ul><div class="bs"><button type="button" class="pb m" data-fb="idea">Написати, чого бракує</button><a class="pb" href="/vse/?w=t">Уся бібліотека</a></div></div>';
 return h}
var DATA=null;
function load(){if(!DATA){var g=function(u){return fetch(u).then(function(r){if(!r.ok)throw 0;return r.json()})};DATA=Promise.all([g("/site/catalog.json"),g("/site/codes.json"),g("/site/ktp_authors.json").catch(function(){return{}})]).then(function(a){return{catalog:a[0],codes:a[1],authors:a[2]}});DATA.catch(function(){DATA=null})}return DATA}
/* приклади, що самі друкуються в порожньому рядку: видно, що можна питати своїми словами */
var EXA=["Ривкінд 7 клас тема 3","гра про безпеку, 6 клас","ексель формули 8 клас","урок не відкривається","розминка на 5 хвилин"],CALM="таблиці, 7 клас";
function hint(el,I){var G=el.querySelector(".gh"),i=0,c=0,d=1,T=0,off=false,vis=true,foc=false,left=EXA.length*2,mq=matchMedia("(prefers-reduced-motion: reduce)");
 function calm(){I.placeholder=CALM}
 function put(t,on){G.textContent=t;G.classList.toggle("on",!!on)}
 function step(){T=0;if(off||foc||I.value)return;if(mq.matches||left<=0){put(EXA[i=0]);return}if(!vis||document.hidden)return;
  var x=EXA[i],w;c+=d;put(x.slice(0,c),1);if(d>0)w=c<x.length?60:(d=-1,2400);else if(c>0)w=22;else{d=1;i=(i+1)%EXA.length;left--;w=450}T=setTimeout(step,w)}
 function go(){if(!T&&!off&&!foc&&!I.value){I.placeholder="";T=setTimeout(step,500)}}
 function halt(){clearTimeout(T);T=0;put("");calm()}
 I.addEventListener("focus",function(){foc=true;halt()});I.addEventListener("blur",function(){foc=false;c=0;d=1;go()});
 document.addEventListener("visibilitychange",go);
 if(window.IntersectionObserver)new IntersectionObserver(function(e){vis=e[e.length-1].isIntersecting;if(vis)go()}).observe(I);
 go();
 return{now:function(){return foc||off?CALM:EXA[i]},done:function(){if(!off){off=true;halt()}}}}
function mount(el){if(!el||el._pom)return;el._pom=1;var st=document.createElement("style");st.textContent=CSS;document.head.appendChild(st);
 el.innerHTML='<h2>Помічник учителя</h2><p class="sb">Запитайте своїми словами: тему, підручник або що не працює</p><form autocomplete="off"><div class="in"><input type="search" enterkeyhint="search" maxlength="120" aria-label="Запитайте своїми словами: тему, підручник або що не працює"><span class="gh" aria-hidden="true"></span></div><button class="go" type="submit"><span>Знайти</span><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/></svg></button></form><div class="ch">'+FAQ.filter(function(f){return f.chip}).map(function(f){return'<button type="button" data-faq="'+f.id+'">'+f.chip+'</button>'}).join("")+'</div><div class="r" role="status" aria-live="polite" hidden></div>';
 var I=el.querySelector("input"),B=el.querySelector(".r"),n=0,H=hint(el,I);
 function show(h){B.innerHTML=h;B.hidden=!h;el.classList.toggle("has",!!h);if(!h)return;var r=B.getBoundingClientRect();if(r.top>innerHeight*.6||r.top<60)el.scrollIntoView({block:"start",behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"})}
 function run(q){q=q.trim();if(!q)q=I.value=H.now();H.done();var me=++n;if(!DATA)show('<p class="n">Шукаю…</p>');
  load().then(function(D){if(me!==n)return;show(html(ask(q,D)));try{history.replaceState(null,"","#q="+encodeURIComponent(q))}catch(e){}},function(){if(me===n)show('<p class="n">Не вдалося завантажити список уроків. Перевірте інтернет і натисніть «Знайти» ще раз.</p>')})}
 el.querySelector("form").onsubmit=function(e){e.preventDefault();I.blur();run(I.value)};
 I.addEventListener("focus",function(){load().catch(function(){})});I.addEventListener("input",function(){H.done();if(!I.value){n++;show("")}});
 el.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("button");if(!b)return;if(b.dataset.faq){n++;H.done();I.value=b.textContent;show(faqH(byId(b.dataset.faq)))}else if(b.dataset.fb&&window.UFBgo)UFBgo(b.dataset.fb)});
 function fromHash(){var m=location.hash.match(/^#q=(.+)/);if(m){try{I.value=decodeURIComponent(m[1])}catch(e){return}run(I.value)}}
 addEventListener("hashchange",fromHash);fromHash()}

G.POM={EXA:EXA,CALM:CALM,ask:ask,mount:mount,html:html,rank:rank,lead:function(t){return lead(low(t).trim())},keys:keys,klas:klas,FAQ:FAQ};
if(typeof module!=="undefined"&&module.exports)module.exports=G.POM;
if(typeof document!=="undefined"){var go=function(){mount(document.getElementById("pom"))};if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",go);else go()}
})(typeof window!=="undefined"?window:globalThis);
