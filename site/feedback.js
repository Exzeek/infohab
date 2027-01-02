/* Форма «Повідомити про помилку / ідею». Лист надходить на пошту автора через Web3Forms — адреса пошти на сайті не показується.
   Ключ доступу Web3Forms публічний за задумом (за ним видно лише форму, не пошту).
   UFB.ask — коротке питання з трьома обличчями (коли питати, вирішує site/vidhuk.js): відповідь іде не листом, а +1 у лічильник
   Firebase vh/<місяць>/<u учень | v учитель | b батьки>/<сторінка>/<позначка>, зведення — /vidhuky/. «Щось зламалось» ще й стає
   записом у err/ (лист від «Сигналізації поломок»). Листом іде лише текст, який написав дорослий. */
(function(){
var KEY=window.UFB_KEY||"c0c99106-d9e3-4332-b4f3-8949459ad57e";/* ← ключ доступу Web3Forms */
if(window.UFB)return;
function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e}
var css=el("style",null,'.ufb-w{position:fixed;inset:0;background:#0009;z-index:9999;display:grid;place-items:center;padding:12px;font:15px/1.45 Nunito,system-ui,sans-serif}'+
'.ufb{background:#fff;color:#1b1e28;border-radius:18px;padding:18px;width:min(520px,100%);max-height:94vh;overflow:auto;box-shadow:0 20px 60px #0006}'+
'.ufb h3{margin:0 0 4px;font:800 19px Unbounded,Nunito,sans-serif}.ufb p{margin:0 0 10px;color:#5c6375;font-size:14px}'+
'.ufb .ty{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px}.ufb>b{display:block;margin:8px 0 6px;font-size:14px}.ufb .ty label{border:2px solid #e3e6ee;border-radius:12px;padding:7px 12px;cursor:pointer;font-weight:800}'+
'.ufb .ty input{position:absolute;opacity:0}.ufb .ty label:has(input:checked){border-color:#c2255c;background:#fff0f6}'+
'.ufb textarea,.ufb input[type=text]{width:100%;box-sizing:border-box;font:15px Nunito,system-ui,sans-serif;border:1px solid #d6d9e3;border-radius:10px;padding:9px;margin:4px 0 8px;background:#fff;color:#1b1e28}'+
'.ufb textarea{min-height:110px;resize:vertical}.ufb small{color:#868e96;display:block;margin-bottom:8px}'+
'.ufb .row{display:flex;gap:8px;justify-content:flex-end;margin-top:6px}.ufb button{border:0;border-radius:12px;padding:10px 16px;font:800 15px Nunito,sans-serif;cursor:pointer}'+
'.ufb .go{background:#c2255c;color:#fff}.ufb .no{background:#f1f3f5;color:#1b1e28}.ufb .msg{font-weight:800;margin-top:8px}.ufb .msg.ok{color:#2b8a3e}.ufb .msg.bad{color:#e03131}'+
'@media (prefers-color-scheme:dark){.ufb{background:#1b1e28;color:#eef0f5}.ufb textarea,.ufb input[type=text]{background:#12141b;color:#eef0f5;border-color:#2c3040}.ufb .ty label{border-color:#2c3040}.ufb .ty label:has(input:checked){background:#3a1a2a}.ufb .no{background:#2c3040;color:#eef0f5}}');
function openT(){if(document.querySelector(".ufb-w"))return;if(!document.getElementById("ufbcss"))(css.id="ufbcss",document.head.appendChild(css));
 var w=el("div","ufb-w"),f=el("form","ufb");w.appendChild(f);var K="";for(var i=2;i<=11;i++)K+='<label><input type="checkbox" name="k" value="'+i+'">'+i+'</label>';
 f.innerHTML='<h3>Відгук учителя 🍎</h3><p>2 хвилини — і сайт стане кращим для вашого класу. Усі поля, крім одного, необов\'язкові.</p>'+
 '<b>У яких класах ви ведете інформатику?</b><div class="ty">'+K+'</div>'+
 '<b>Ви вже пробували сайт?</b><div class="ty"><label><input type="radio" name="u" value="Лише подивився(-лась)" checked>👀 Лише подивився</label><label><input type="radio" name="u" value="Провів(-ла) урок">🧑‍🏫 Провів урок</label><label><input type="radio" name="u" value="Учні працюють регулярно">🔁 Регулярно</label></div>'+
 '<b>Наскільки корисно для ваших уроків?</b><div class="ty">'+[1,2,3,4,5].map(function(n){return '<label><input type="radio" name="r" value="'+n+'"'+(n==4?' checked':'')+'>'+"⭐".repeat(n)+'</label>'}).join("")+'</div>'+
 '<label>Що найбільше сподобалось?<textarea name="g" placeholder="Напр.: Пульт уроку, тренажер таблиць, острови для 2 класу"></textarea></label>'+
 '<label>Чого бракує або що незручно? *<textarea name="m" required minlength="3" placeholder="Напр.: немає теми …, на інтерактивній дошці дрібний шрифт, хочу друковані картки"></textarea></label>'+
 '<label>Ім\'я, школа, місто (необов\'язково)<input type="text" name="n" maxlength="100"></label>'+
 '<label>Куди відповісти (необов\'язково)<input type="text" name="c" maxlength="80" placeholder="Пошта або Telegram"></label>'+
 '<div class="ty"><label><input type="checkbox" name="beta" value="так">🚀 Хочу першим пробувати нові уроки</label><label><input type="checkbox" name="pub" value="так">📣 Дозволяю показати мій відгук на сайті з ім\'ям і школою</label></div>'+
 '<input type="checkbox" name="botcheck" style="display:none" tabindex="-1" autocomplete="off">'+
 '<div class="row"><button type="button" class="no">Скасувати</button><button type="submit" class="go">Надіслати відгук</button></div><div class="msg" role="status"></div>';
 document.body.appendChild(w);
 var close=function(){w.remove()};f.querySelector(".no").onclick=close;w.onclick=function(e){if(e.target===w)close()};
 document.addEventListener("keydown",function k(e){if(e.key==="Escape"){close();document.removeEventListener("keydown",k)}});
 f.onsubmit=function(e){e.preventDefault();var M=f.querySelector(".msg");if(f.botcheck.checked)return;
  var txt=f.m.value.trim();if(txt.length<3){M.className="msg bad";M.textContent="Напишіть хоч кілька слів, чого бракує";return}
  if(f.pub.checked&&f.n.value.trim().length<3){M.className="msg bad";M.textContent="Щоб показати відгук на сайті, впишіть ім'я та школу";f.n.focus();return}
  var last=+(localStorage.getItem("ufb-last")||0);if(Date.now()-last<30000){M.className="msg bad";M.textContent="Зачекайте пів хвилини перед наступним повідомленням";return}
  var kl=[].map.call(f.querySelectorAll("input[name=k]:checked"),function(x){return x.value}).join(", ")||"—",b=f.querySelector(".go");b.disabled=true;b.textContent="Надсилаю…";
  var r=f.querySelector("input[name=r]:checked").value;
  var data={access_key:KEY,subject:"urokinfo · Відгук учителя · "+r+"⭐ · класи "+kl,from_name:"urokinfo.com.ua","Тип":"Відгук учителя","Класи":kl,
   "Досвід":f.querySelector("input[name=u]:checked").value,"Оцінка":r+" з 5","Сподобалось":f.g.value.trim()||"—","Бракує":txt,"Хто":f.n.value.trim()||"—","Контакт":f.c.value.trim()||"—",
   "Бета-тестер":f.beta.checked?"так":"ні","Дозвіл на публікацію":f.pub.checked?"так":"ні","Звідки":document.referrer||"—","Сторінка":location.href,"Екран":innerWidth+"×"+innerHeight,"Час":new Date().toLocaleString("uk-UA")};
  fetch("https://api.web3forms.com/submit",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(data)})
   .then(function(x){return x.json()}).then(function(j){if(!j.success)throw 0;localStorage.setItem("ufb-last",Date.now());localStorage.setItem("ufb-teacher","1");M.className="msg ok";M.textContent="Дякуємо! Ваш відгук уже в автора 💌";setTimeout(close,2000)})
   .catch(function(){b.disabled=false;b.textContent="Надіслати відгук";M.className="msg bad";M.textContent="Не вдалося надіслати. Перевірте інтернет і спробуйте ще раз."})};
}
function ctx(){var c={};try{var K=window.KIT;var s=document.querySelector("#kSet");if(s)c.set=s.options[s.selectedIndex].text;var k=document.querySelector("#kCount");if(k)c.progress=k.textContent}catch(e){}if(window.UFB_CTX)for(var i in UFB_CTX)c[i]=UFB_CTX[i];return c}
function open(type){if(type==="teacher")return openT();if(type==="adult"){ask({role:"v",pick:"b",page:location.pathname,title:document.title,kind:"adult"});return}if(document.querySelector(".ufb-w"))return;if(!document.getElementById("ufbcss"))(css.id="ufbcss",document.head.appendChild(css));
 var w=el("div","ufb-w"),f=el("form","ufb");w.appendChild(f);
 f.innerHTML='<h3>Напишіть нам</h3><p>Знайшли помилку, маєте ідею чи побажання? Повідомлення прочитає автор сайту.</p>'+(window.UFB_CTX&&UFB_CTX.set?'<p class="ufb-z"><b>Завдання:</b> <span></span></p>':'')+
 '<div class="ty"><label><input type="radio" name="t" value="Помилка" '+(type!=="idea"?"checked":"")+'>🐞 Помилка</label><label><input type="radio" name="t" value="Ідея" '+(type==="idea"?"checked":"")+'>💡 Ідея</label><label><input type="radio" name="t" value="Інше">💬 Інше</label></div>'+
 '<label>Що сталося або що запропонуєте?<textarea name="m" required minlength="5" placeholder="Напр.: на телефоні не видно кнопки «Здати роботу» після 4-го завдання"></textarea></label>'+
 '<label>Хто ви (необов\'язково)<input type="text" name="n" maxlength="60" placeholder="Ім\'я, клас або «вчитель»"></label>'+
 '<label>Куди відповісти (необов\'язково)<input type="text" name="c" maxlength="80" placeholder="Пошта або Telegram"></label>'+
 '<small>Разом із повідомленням надішлеться адреса цієї сторінки й розмір екрана — так легше знайти помилку.</small>'+
 '<input type="checkbox" name="botcheck" style="display:none" tabindex="-1" autocomplete="off">'+
 '<div class="row"><button type="button" class="no">Скасувати</button><button type="submit" class="go">Надіслати</button></div><div class="msg" role="status"></div>';
 document.body.appendChild(w);var z=f.querySelector('.ufb-z span');if(z)z.textContent=UFB_CTX.set;f.m.focus();
 var close=function(){w.remove()};f.querySelector(".no").onclick=close;w.onclick=function(e){if(e.target===w)close()};
 document.addEventListener("keydown",function k(e){if(e.key==="Escape"){close();document.removeEventListener("keydown",k)}});
 f.onsubmit=function(e){e.preventDefault();var M=f.querySelector(".msg");if(f.botcheck.checked)return;
  var txt=f.m.value.trim();if(txt.length<5){M.className="msg bad";M.textContent="Опишіть трохи детальніше";return}
  var last=+(localStorage.getItem("ufb-last")||0);if(Date.now()-last<30000){M.className="msg bad";M.textContent="Зачекайте пів хвилини перед наступним повідомленням";return}
  if(!KEY){M.className="msg bad";M.textContent="Форма ще налаштовується. Спробуйте трохи пізніше.";return}
  var t=f.querySelector("input[name=t]:checked").value,c=ctx(),b=f.querySelector(".go");b.disabled=true;b.textContent="Надсилаю…";
  var data={access_key:KEY,subject:"urokinfo · "+t+" · "+(document.title||location.pathname).slice(0,60),from_name:"urokinfo.com.ua",
   "Тип":t,"Повідомлення":txt,"Від":f.n.value.trim()||"—","Контакт":f.c.value.trim()||"—","Сторінка":location.href,"Назва сторінки":document.title,
   "Завдання":c.set||"—","Прогрес":c.progress||"—","Екран":innerWidth+"×"+innerHeight+(matchMedia("(pointer:coarse)").matches?" (сенсорний)":""),"Браузер":navigator.userAgent.slice(0,160),"Час":new Date().toLocaleString("uk-UA")};
  fetch("https://api.web3forms.com/submit",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(data)})
   .then(function(r){return r.json()}).then(function(j){if(!j.success)throw 0;localStorage.setItem("ufb-last",Date.now());M.className="msg ok";M.textContent="Дякуємо! Повідомлення надіслано 💌";setTimeout(close,1800)})
   .catch(function(){b.disabled=false;b.textContent="Надіслати";M.className="msg bad";M.textContent="Не вдалося надіслати. Перевірте інтернет і спробуйте ще раз."})}}
/* ---------- 💬 одне питання на паузі: обличчя → лічильник ---------- */
var DB="https://urokinfo-fb77b-default-rtdb.europe-west1.firebasedatabase.app/",LIVE_HOST=/(^|\.)urokinfo\.com\.ua$/.test(location.hostname);
function pkey(p){return(String(p||"/").replace(/index\.html$/,"").replace(/\//g,"~").replace(/[^A-Za-z0-9~_-]/g,"_")||"~").slice(0,100)}
/* +1 до кожної позначки; без імен, без ідентифікатора пристрою. На копіях сайту — лише в цей браузер (vh-log), щоб не псувати справжні цифри */
function cnt(role,page,marks){var d=new Date(),m=d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2),k=pkey(page),b={};
 marks.forEach(function(x){b[x]={".sv":{increment:1}}});
 marks.forEach(function(x){try{window.goatcounter&&goatcounter.count&&goatcounter.count({path:"ev-vidhuk-"+role+"-"+x,title:"Відгук: "+role+" · "+x,event:true})}catch(e){}});
 if(!LIVE_HOST){try{var L=JSON.parse(localStorage.getItem("vh-log")||"{}"),r=((L[m]=L[m]||{})[role]=L[m][role]||{}),g=r[k]=r[k]||{};marks.forEach(function(x){g[x]=(g[x]||0)+1});localStorage.setItem("vh-log",JSON.stringify(L))}catch(e){}return}
 try{fetch(DB+"vh/"+m+"/"+role+"/"+k+".json",{method:"PATCH",body:JSON.stringify(b),keepalive:true}).catch(function(){})}catch(e){}}
/* «Щось зламалось» → сигналізація поломок: сторінка, скільки працював, що видно за краєм екрана */
function broken(q){var u=navigator.userAgent,br=(u.match(/(Edg|OPR|SamsungBrowser|Firefox|Chrome|Version)\/(\d+)/)||[]),
 os=/Android/.test(u)?"Android":/iPhone|iPad/.test(u)?"iOS":/CrOS/.test(u)?"ChromeOS":/Windows/.test(u)?"Windows":/Mac OS/.test(u)?"macOS":"?",
 m="Учень: щось зламалось · «"+q.title+"» · "+(q.min||0)+" хв роботи"+(q.cut&&q.cut.length?" · за краєм екрана: "+q.cut.join(", "):"")+(q.err?" · помилок коду: "+q.err:"");
 var row={k:"uchen",m:m.slice(0,215),p:String(q.page).slice(0,120),s:"",l:0,c:0,b:((br[1]||"?").replace("Version","Safari").replace("Edg","Edge")+" "+(br[2]||"")+" · "+os).slice(0,40),w:Math.min(10000,Math.round(innerWidth||0))};
 if(!LIVE_HOST){(window.__errLog=window.__errLog||[]).push(row);return}
 row.ts={".sv":"timestamp"};try{fetch(DB+"err.json",{method:"POST",body:JSON.stringify(row),keepalive:true}).catch(function(){})}catch(e){}}
function face(n){var c=["#ff8a65","#ffca45","#57c46b"][n-1],m=["M20 45q12-11 24 0","M20 42h24","M18 37q14 17 28 0"][n-1];
 return'<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="29" fill="'+c+'"/><circle cx="23" cy="26" r="4" fill="#2b2333"/><circle cx="41" cy="26" r="4" fill="#2b2333"/><path d="'+m+'" fill="none" stroke="#2b2333" stroke-width="4.5" stroke-linecap="round"/></svg>'}
var INSHE=["inshe","🤔","Щось інше"],FN=["Не дуже","Так собі","Клас!"],WHY=[["vazhko","😰","Було важко"],["nudno","🥱","Нудно"],["zlam","🐞","Щось зламалось"],["super","🌟","Усе супер"]];
function vcss(){if(document.getElementById("vhCss"))return;var s=el("style",null,
'.vhk{position:fixed;z-index:100003;box-sizing:border-box;width:min(400px,calc(100vw - 24px));background:#fff;color:#1b1e28;border:3px solid #7048e8;border-radius:22px;padding:14px 14px 12px;box-shadow:0 14px 40px #0006;font:16px/1.35 Nunito,system-ui,sans-serif;text-align:left;opacity:0;transition:opacity .25s,transform .25s;transform:translateY(10px)}'+
'.vhk.on{opacity:1;transform:none}.vhk *{box-sizing:border-box}.vhk b.vhq{display:block;margin:0 44px 2px 2px;font:800 19px/1.25 Unbounded,Nunito,system-ui,sans-serif;color:#1b1e28;overflow-wrap:anywhere}.vhk small{display:block;margin:0 44px 10px 2px;color:#4f5668;font-size:14.5px}'+
'.vhk button{font:800 16px/1.2 Nunito,system-ui,sans-serif;cursor:pointer;color:#1b1e28;background:#f3f0ff;border:2px solid #d9cffb;border-radius:16px;margin:0}.vhk button:hover{border-color:#7048e8}.vhk button:focus-visible,.vhk textarea:focus-visible{outline:3px solid #7048e8;outline-offset:2px}'+
'.vhk .vhx{position:absolute;right:6px;top:6px;width:44px;height:44px;border:0;background:none;font-size:20px;color:#4f5668}'+
'.vhk .vhf{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.vhk .vhf button{padding:9px 4px 8px;min-height:92px}.vhk .vhf svg{display:block;width:50px;height:50px;margin:0 auto 5px;transition:transform .15s}.vhk .vhf button:hover svg{transform:scale(1.1)}.vhk .vhf button[aria-pressed=true]{border-color:#7048e8;background:#e5dbff}'+
'.vhk .vhw{display:grid;grid-template-columns:1fr 1fr;gap:8px}.vhk .vhw button{min-height:54px;padding:8px 10px;display:flex;align-items:center;gap:8px;text-align:left}.vhk .vhw i{font-style:normal;font-size:24px;line-height:1}'+
'.vhk .vhr{display:flex;gap:8px;margin:0 0 10px;flex-wrap:wrap}.vhk .vhr button{min-height:44px;padding:8px 14px;border-radius:999px}.vhk .vhr button[aria-pressed=true]{background:#5b3cc4;border-color:#5b3cc4;color:#fff}'+
'.vhk textarea{display:block;width:100%;min-height:72px;margin:10px 0 0;padding:9px 10px;border:2px solid #cfd3df;border-radius:12px;font:16px/1.4 Nunito,system-ui,sans-serif;background:#fff;color:#1b1e28;resize:vertical}.vhk .vhg{width:100%;min-height:48px;margin-top:8px;background:#5b3cc4;border-color:#5b3cc4;color:#fff}.vhk .vhg:disabled{opacity:.55;cursor:default}'+
'.vhk .vhm{margin:8px 2px 0;font-weight:800;color:#c92a2a}.vhk .vhy{display:flex;align-items:center;gap:12px;min-height:64px;padding-right:40px;font:800 18px/1.3 Nunito,system-ui,sans-serif}.vhk .vhy svg{width:54px;height:54px;flex:none}'+
'@media (prefers-reduced-motion:reduce){.vhk,.vhk .vhf svg{transition:none}}'+
'@media (prefers-color-scheme:dark){.vhk{background:#1b1e28;color:#eef0f5;border-color:#9775fa}.vhk b.vhq{color:#eef0f5}.vhk small,.vhk .vhx{color:#c9cede}.vhk button{background:#2a2740;border-color:#4a4270;color:#eef0f5}.vhk .vhx{background:none}.vhk .vhf button[aria-pressed=true]{background:#40366e;border-color:#b197fc}.vhk .vhr button[aria-pressed=true],.vhk .vhg{background:#7048e8;border-color:#7048e8;color:#fff}.vhk textarea{background:#12141b;color:#eef0f5;border-color:#4a5068}.vhk .vhm{color:#ffa8a8}}'+
'@media print{.vhk{display:none}}');s.id="vhCss";document.head.appendChild(s)}
/* місце, де картка не закриває кнопок. На сторінці, що гортається, зважаємо лише на закріплені кнопки.
   Повертає false, якщо в грі вільного місця нема: тоді спитаємо на паузі після гри */
function place(c,strict){var W=innerWidth,H=innerHeight,w=c.offsetWidth,h=c.offsetHeight,sc=document.scrollingElement||document.documentElement,flow=!strict&&sc.scrollHeight>H+80,R=[];
 [].forEach.call(document.querySelectorAll("button,a[href],input,select,textarea,[role=button],[role=tab],summary"),function(e){if(c.contains(e))return;var r=e.getBoundingClientRect();
  if(r.width<6||r.height<6||r.bottom<0||r.top>H||r.right<0||r.left>W)return;var s=getComputedStyle(e);if(s.visibility==="hidden"||s.pointerEvents==="none"||+s.opacity<.05)return;
  if(flow){var fx=false;for(var p=e;p&&p!==document.body;p=p.parentElement)if(/fixed|sticky/.test(getComputedStyle(p).position)){fx=true;break}if(!fx)return}
  var t=document.elementFromPoint(Math.max(1,Math.min(W-1,r.left+r.width/2)),Math.max(1,Math.min(H-1,r.top+r.height/2)));if(t&&t!==e&&!e.contains(t)&&!t.contains(e)&&!c.contains(t))return;R.push(r)});
 var mid=(W-w)/2,S=[[mid,H-h-14],[W-w-12,H-h-14],[12,H-h-14],[mid,12],[W-w-12,12],[12,12],[mid,H-h-84],[W-w-12,H-h-84],[W-w-12,(H-h)/2],[12,(H-h)/2],[mid,72],[mid,(H-h)/2]],best=null;
 S.forEach(function(p){if(p[0]<4||p[1]<4)return;var n=0;R.forEach(function(r){if(r.left<p[0]+w+5&&r.right>p[0]-5&&r.top<p[1]+h+5&&r.bottom>p[1]-5)n++});if(!best||n<best[2])best=[p[0],p[1],n]});
 if(!best)best=[Math.max(4,mid),Math.max(4,H-h-8),strict?1:0];if(strict&&best[2])return false;
 c.style.left=Math.round(best[0])+"px";if(best[1]>H/2-h/2){c.style.bottom=Math.max(8,Math.round(H-h-best[1]))+"px";c.style.top="auto"}else{c.style.top=Math.round(best[1])+"px";c.style.bottom="auto"}return true}
/* q: {role "u"|"v"|"b", page, title, kind, here, min, cut, err, pick} → true, якщо картку показано */
function ask(q){if(document.querySelector(".vhk"))return false;vcss();var adult=q.role!=="u",c=el("section","vhk"),done=false,out=null;
 c.setAttribute("role","region");c.setAttribute("aria-label","Коротке питання про сайт");
 var what=q.kind==="lesson"?"цей урок":q.kind==="game"?"ця гра":q.kind==="env"?"це завдання":"сайт";
 var X='<button type="button" class="vhx" aria-label="Закрити">✕</button>',F='<div class="vhf">'+[1,2,3].map(function(n){return'<button type="button" data-f="'+n+'"'+(adult?' aria-pressed="false"':"")+">"+face(n)+FN[n-1]+"</button>"}).join("")+"</div>";
 function close(){if(!c.isConnected)return;document.removeEventListener("keydown",key);document.removeEventListener("pointerdown",away,true);c.classList.remove("on");setTimeout(function(){c.remove()},260)}
 function key(e){if(e.key==="Escape")close();else if(strict&&!c.contains(e.target))close()}
 function away(e){if(strict&&!c.contains(e.target))close()}
 function thanks(n,t){done=true;c.innerHTML=X+'<div class="vhy" role="status">'+face(n)+"<span></span></div>";c.querySelector("span").textContent=t;c.querySelector(".vhx").onclick=close;setTimeout(close,3200)}
 var strict=!!(q.here&&q.kind!=="lesson");/* гра й середовище: лише на вільному місці, інакше спитаємо на паузі */
 if(!adult){
  c.innerHTML=X+'<b class="vhq"></b><small>Без імені, один-два дотики.</small>'+F;c.querySelector(".vhq").textContent=q.here?"Як тобі "+what+"?":"Як тобі «"+q.title+"»?";
  c.querySelectorAll("[data-f]").forEach(function(b){b.onclick=function(){var n=+b.dataset.f;cnt("u",q.page,["f"+n]);
   var L=n===3?[WHY[3],WHY[0],WHY[1],WHY[2]]:[WHY[0],WHY[1],WHY[2],INSHE];
   c.innerHTML=X+'<b class="vhq">'+(n===3?"Супер! А як було?":"Дякуємо! А що було не так?")+'</b><small>Ще один дотик, і все.</small><div class="vhw">'+L.map(function(w){return'<button type="button" data-w="'+w[0]+'"><i aria-hidden="true">'+w[1]+"</i>"+w[2]+"</button>"}).join("")+"</div>";
   c.querySelector(".vhx").onclick=close;place(c,false);c.querySelector("[data-w]").focus({preventScroll:true});setTimeout(close,60000);
   c.querySelectorAll("[data-w]").forEach(function(w){w.onclick=function(){var k=w.dataset.w;cnt("u",q.page,[k]);if(k==="zlam")broken(q);thanks(k==="zlam"||n<3?Math.max(2,n):3,k==="zlam"?"Дякуємо! Автор сайту перевірить це місце.":"Дякуємо! Твоя думка змінює сайт.")}})}});
 }else{var role=q.pick||q.role,n=0;
  c.innerHTML=X+'<b class="vhq">Як вам urokinfo?</b><small>Без імені. Відповідь побачить автор сайту.</small><div class="vhr"><button type="button" data-r="v">🍎 Я вчитель</button><button type="button" data-r="b">👪 Я з батьків</button></div>'+F+
   '<textarea maxlength="800" aria-label="Що покращити, необов\'язково" placeholder="Що покращити або що зламалось? Необов\'язково, без імен учнів"></textarea><button type="button" class="vhg" disabled>Надіслати</button><div class="vhm" role="status" hidden></div>';
  var rs=c.querySelectorAll("[data-r]"),fs=c.querySelectorAll("[data-f]"),go=c.querySelector(".vhg"),M=c.querySelector(".vhm"),ta=c.querySelector("textarea"),saved=false;
  function pr(){rs.forEach(function(b){b.setAttribute("aria-pressed",b.dataset.r===role)});fs.forEach(function(b){b.setAttribute("aria-pressed",+b.dataset.f===n)});go.disabled=!n}
  rs.forEach(function(b){b.onclick=function(){role=b.dataset.r;pr()}});fs.forEach(function(b){b.onclick=function(){n=+b.dataset.f;pr()}});pr();
  go.onclick=function(){var txt=ta.value.trim(),R=role==="b"?"Батьки":"Учитель";if(!saved){saved=true;cnt(role,q.page,["f"+n])}
   if(!txt||!LIVE_HOST)return thanks(n,"Дякуємо! Це допоможе зробити сайт кращим.");go.disabled=true;go.textContent="Надсилаю…";
   fetch("https://api.web3forms.com/submit",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({access_key:KEY,subject:"urokinfo · "+R+" · "+FN[n-1],from_name:"urokinfo.com.ua","Тип":"Відгук на паузі","Хто":R,"Враження":FN[n-1],"Що покращити":txt,"Сторінка":location.origin+(q.page||"/"),"Екран":innerWidth+"×"+innerHeight,"Час":new Date().toLocaleString("uk-UA")})})
    .then(function(r){return r.json()}).then(function(j){if(!j.success)throw 0;thanks(n,"Дякуємо! Ваш відгук уже в автора.")})
    .catch(function(){go.disabled=false;go.textContent="Надіслати";M.hidden=false;M.textContent="Текст не надіслався. Перевірте інтернет і спробуйте ще раз."})};
 }
 c.querySelector(".vhx").onclick=close;document.body.appendChild(c);
 if(!place(c,strict)){c.remove();return false}
 document.addEventListener("keydown",key);document.addEventListener("pointerdown",away,true);
 requestAnimationFrame(function(){c.classList.add("on")});if(strict||!adult)setTimeout(function(){if(!done&&!c.matches(":hover")&&!c.contains(document.activeElement))close()},strict?25000:60000);
 return true}
window.UFB={open:open,ask:ask,cnt:cnt};
})();
