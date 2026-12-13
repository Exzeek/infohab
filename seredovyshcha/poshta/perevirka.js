/* «🔍 Перевір лист» — механіка «документ за списком» (ідея з GameGene, текст і листи власні, всі адреси вигадані). */
(function(){
var LIST=[
 {kind:"mail",from:"Банк «Світанок»",addr:"svitanok-bank@secure-login.top",subj:"Ваш рахунок заблоковано!",body:"Шановний клієнте! Через підозрілу активність картку заблоковано. Протягом 1 години підтвердьте дані, інакше кошти буде списано.",link:["svitanok.ua/unlock","svitanok-unlock.top/login"],bad:true,
  why:"Банк не пише з чужого домену, не лякає списанням і не просить «підтвердити дані» за посиланням.",
  rules:[["Адреса відправника — з домену самої організації",true,"домен secure-login.top не належить банку «Світанок»."],["Немає поспіху й погроз",true,"«протягом 1 години», «буде списано» — тиск поспіхом."],["Посилання веде туди, куди написано",true,"написано svitanok.ua, а насправді svitanok-unlock.top."],["Лист не просить пароль чи код",false,"прямо не просить — але все одно веде на фальшивий вхід."]]},
 {kind:"mail",from:"Олена Ковальчук",addr:"olena.k@shkola.ua",subj:"Екскурсія в бібліотеку в четвер",body:"Доброго дня! У четвер після 3-го уроку йдемо до міської бібліотеки. Візьміть читацькі квитки. Деталі — у шкільному розкладі.",bad:false,
  why:"Звичайний лист від учительки зі шкільної адреси: без посилань, поспіху й прохань про паролі.",
  rules:[["Адреса відправника — з домену самої організації",false,"shkola.ua — шкільний домен."],["Немає поспіху й погроз",false,"спокійний тон, дата заздалегідь."],["Немає підозрілих вкладень",false,"вкладень немає."],["Лист не просить пароль чи код",false,"нічого такого не просить."]]},
 {kind:"mail",from:"Ігровий магазин GameHub",addr:"support@gamehub-gifts.win",subj:"🎁 Ти виграв 5000 монет!",body:"Вітаємо! Ти серед 10 щасливчиків. Щоб отримати приз, відкрий програму у вкладенні й увійди своїм акаунтом.",att:"monety_bonus.exe",bad:true,
  why:"«Виграш», якого ти не розігрував, і програма .exe у вкладенні — класична пастка.",
  rules:[["Адреса відправника — з домену самої організації",true,"gamehub-gifts.win — не офіційний домен магазину."],["Немає підозрілих вкладень",true,"файл .exe — це програма, вона може заразити комп'ютер."],["Лист не просить пароль чи код",true,"«увійди своїм акаунтом» у сторонній програмі — крадіжка пароля."],["Немає поспіху й погроз",false,"тут не тиснуть поспіхом — заманюють призом."]]},
 {kind:"mail",from:"Шкільна бібліотека",addr:"library@shkola.ua",subj:"Нагадування: повернути книжку",body:"Нагадуємо: термін користування книжкою «Таємниця старого маяка» закінчується 20 грудня. Можна продовжити на абонементі.",bad:false,
  why:"Справжнє нагадування: шкільна адреса, звичайний термін, нічого не треба вводити чи відкривати.",
  rules:[["Адреса відправника — з домену самої організації",false,"library@shkola.ua — шкільна адреса."],["Немає поспіху й погроз",false,"термін названо спокійно."],["Посилання веде туди, куди написано",false,"посилань немає."],["Лист не просить пароль чи код",false,"не просить."]]}
];
function go(){if(!window.GG||!GG.checkdoc){var s=document.createElement("script");s.src="/site/gg.js?v=2";s.onload=go;document.head.appendChild(s);return}
 GG.checkdoc({title:"🔍 Перевір лист",intro:"Ти — інспектор пошти. Звір кожен лист зі списком правил, познач порушення й винеси вердикт.",docs:LIST,done:function(r){try{window.UE&&UE("ev-gg-checkdoc","poshta "+r.score+"/"+r.total)}catch(e){}}})}
function btn(){var top=document.querySelector(".k-top");if(!top){return setTimeout(btn,400)}if(document.getElementById("ggChk"))return;
 var b=document.createElement("button");b.id="ggChk";b.type="button";b.textContent="🔍 Перевір лист";b.title="Режим інспектора: звір лист зі списком правил";
 b.style.cssText="font:800 14px var(--f-body,Nunito,system-ui);padding:6px 12px;border-radius:99px;border:2px solid var(--acc,#5b3cc4);background:transparent;color:var(--acc,#5b3cc4);cursor:pointer";
 b.onclick=go;var sp=top.querySelector(".sp");sp?sp.before(b):top.appendChild(b)}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",btn);else btn();
})();
