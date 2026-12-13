/* Квест 6133 «ШІ-детективи»: фінальне розслідування — пакетна перевірка здогадок (ідея механіки з GameGene, зміст власний). */
(function(){
function go(){if(!window.GG){return setTimeout(go,300)}if(document.getElementById("ggFinal"))return;
 var ex=document.getElementById("exList"),anchor=ex&&(ex.closest("section")||ex);
 var sec=document.createElement("section");sec.id="ggFinal";sec.style.cssText="margin:18px auto;max-width:860px;padding:0 4px";
 if(anchor&&anchor.parentNode)anchor.after(sec);else(document.getElementById("app")||document.querySelector("main")||document.body).appendChild(sec);
 var box=document.createElement("div");sec.appendChild(box);
 GG.deduce(box,{title:"🧩 Фінальне розслідування: що це за доказ?",
  story:"У справі чотири докази. Визнач тип кожного — і перевір усі здогадки разом. Скажу лише, скільки правильних, а не які саме.",
  hint:"Подивись на дрібниці: зайві пальці й дивні тіні — ознаки згенерованого фото; вигадана книжка з «точним» автором — вигадка чат-бота.",
  why:"ШІ помиляється по-різному: малює зайві деталі, підробляє голос, вигадує джерела. Перевірене джерело — справжнє видання й автор.",
  slots:[{q:"1. Фото кота, у якого на лапі шість пальців, а тінь падає в різні боки.",opts:["згенероване ШІ зображення","діпфейк голосу","перевірена інформація","вигадка чат-бота"],a:"згенероване ШІ зображення"},
   {q:"2. Голосове від «друга» з незнайомого номера: голос трохи металевий, просить терміново гроші.",opts:["згенероване ШІ зображення","діпфейк голосу","перевірена інформація","вигадка чат-бота"],a:"діпфейк голосу"},
   {q:"3. Чат-бот радить книжку «Таємниці Марса» та її автора, але в бібліотеці такої книжки немає.",opts:["згенероване ШІ зображення","діпфейк голосу","перевірена інформація","вигадка чат-бота"],a:"вигадка чат-бота"},
   {q:"4. Новина на сайті газети з ім'ям автора, датою й посиланням на першоджерело.",opts:["згенероване ШІ зображення","діпфейк голосу","перевірена інформація","вигадка чат-бота"],a:"перевірена інформація"}],
  done:function(r){try{window.UE&&UE("ev-gg-deduce","6133 спроб "+r.tries)}catch(e){}}})}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",function(){setTimeout(go,600)});else setTimeout(go,600);
})();
