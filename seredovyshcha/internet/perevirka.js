/* ІнтернетЛаб: «🔍 Перевір сайт» (документ за списком) і «🧩 Розслідування» (пакетна перевірка здогадок).
   Механіки — ідеї з GameGene; сайти, адреси й тексти вигадані, власні. */
(function(){
var SITES=[
 {kind:"site",addr:"https://svitanok.ua/kartky",subj:"Банк «Світанок» — платіжні картки",body:"Умови карток, тарифи, адреси відділень. Вхід в інтернет-банк — кнопкою «Увійти» вгорі.",bad:false,
  why:"Домен збігається з назвою банку, з'єднання захищене, ніхто не квапить і не просить код.",
  rules:[["Адреса починається з https://",false,"з'єднання захищене."],["Домен — справжнє ім'я сайту, без зайвих слів і літер",false,"svitanok.ua — домен банку."],["Сторінка не просить код з SMS чи PIN",false,"не просить."],["Немає «тільки сьогодні» й лічильників",false,"звичайна інформація."]]},
 {kind:"site",addr:"http://svitanok.ua.bonus-vyplata.top/form",subj:"🎉 Державна виплата 6500 грн!",body:"Залишилось 09:58! Введіть номер картки, термін дії та CVV, щоб отримати виплату просто зараз.",bad:true,
  why:"Справжній домен тут — bonus-vyplata.top, а «svitanok.ua» лише частина піддомену. Плюс поспіх і CVV.",
  rules:[["Адреса починається з https://",true,"http:// — дані йдуть незахищеними."],["Домен — справжнє ім'я сайту, без зайвих слів і літер",true,"домен — bonus-vyplata.top; svitanok.ua тут лише маскування."],["Сторінка не просить код з SMS чи PIN",true,"CVV — секретний код картки, його не вводять заради «виплат»."],["Немає «тільки сьогодні» й лічильників",true,"лічильник 09:58 — тиск поспіхом."]]},
 {kind:"site",addr:"https://bibliotekа-online.com/free",subj:"Усі підручники безкоштовно",body:"Завантаж будь-який підручник! Для завантаження встанови наш «Менеджер завантажень» (pidruchnyk_setup.exe).",bad:true,
  why:"В адресі кирилична «а» замість латинської — це підробка, а «менеджер завантажень» .exe може бути шкідливим.",
  rules:[["Адреса починається з https://",false,"https є — але це не робить сайт чесним."],["Домен — справжнє ім'я сайту, без зайвих слів і літер",true,"в «bibliotekа» остання літера кирилична — домен-двійник."],["Не змушує встановлювати програми",true,"встановлювати .exe для «підручника» не треба."],["Сторінка не просить код з SMS чи PIN",false,"не просить."]]}
];
var CASE={title:"🧩 Розслідування: хто що надіслав?",story:"Троє учнів отримали по одному повідомленню. Докази — у трьох повідомленнях нижче. Заповни всі три здогадки й перевір разом — я скажу лише, скільки правильних.",
 hint:"Шахраї найчастіше маскують домен і квапять тебе — шукай саме ці ознаки.",
 why:"Фішинг маскує домен, діпфейк — голос і обличчя, а спам просто рекламує.",
 slots:[{q:"Лист «Ваш акаунт буде видалено! Увійдіть: gamehub.secure-acc.top» — це…",opts:["фішинг","діпфейк","спам","справжній лист"],a:"фішинг"},
  {q:"Голосове від «мами» з незнайомого номера: «Терміново скинь код з SMS» — це…",opts:["фішинг","діпфейк","спам","справжній лист"],a:"діпфейк"},
  {q:"«Найкращі кросівки зі знижкою! Підпишись на розсилку» — без посилань на вхід — це…",opts:["фішинг","діпфейк","спам","справжній лист"],a:"спам"}]};
function need(cb){if(window.GG&&GG.checkdoc)return cb();var s=document.createElement("script");s.src="/site/gg.js?v=2";s.onload=cb;document.head.appendChild(s)}
function sites(){need(function(){GG.checkdoc({title:"🔍 Перевір сайт",intro:"Звір кожну сторінку зі списком перевірки й виріши: справжня чи підробка.",docs:SITES})})}
function inv(){need(function(){var ov=document.createElement("div");ov.className="gg gg-ov";ov.innerHTML='<div class="gg-card" style="text-align:left;max-height:92vh;overflow:auto"><div class="box"></div><button type="button" class="gg-btn" style="margin-top:10px">Закрити</button></div>';document.body.appendChild(ov);
  ov.querySelector(".gg-card > button").onclick=function(){ov.remove()};var b=ov.querySelector(".box");GG.deduce(b,CASE);b.style.border="0";b.style.padding="0"})}
function bar(){if(document.getElementById("ggNet"))return;var d=document.createElement("div");d.id="ggNet";d.className="gg";
 d.style.cssText="position:fixed;right:10px;bottom:10px;z-index:9996;display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end;max-width:calc(100vw - 20px)";
 d.innerHTML='<button type="button" class="gg-chip" data-a="s" style="background:var(--g-bg)">🔍 Перевір сайт</button><button type="button" class="gg-chip" data-a="i" style="background:var(--g-bg)">🧩 Розслідування</button>';
 d.onclick=function(e){var b=e.target.closest("button");if(!b)return;b.dataset.a==="s"?sites():inv()};
 /* у потоці сторінки поруч із «Усі набори завдань»: плаваючі кнопки внизу закривали рядок «Завдання» */
 var tries=0;(function place(){var sb=[].find.call(document.querySelectorAll("button"),function(x){return /Усі набори завдань/.test(x.textContent)});
  if(sb&&sb.parentElement){d.style.cssText="display:flex;gap:6px;flex-wrap:wrap;margin:8px 0";sb.parentElement.insertAdjacentElement("afterend",d)}
  else if(++tries<20)return setTimeout(place,250);else document.body.appendChild(d);window.GG&&GG.css()})()}
function start(){need(bar)}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start);else start();
})();
