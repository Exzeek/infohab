/* Демоурок у Пульті: /pult/?demo=1 (аудит, робота 3). Вигаданий клас, щоб учитель побачив урок до першого справжнього.
   Підміняє LIVE імітацією в пам'яті й дає Пульту свою «пам'ять» замість localStorage: на сервер, у журнал, у «мої уроки»,
   місто класу й лічильники не йде нічого. Без ?demo=1 файл нічого не робить. */
(function(){
if(!/[?&]demo\b/.test(location.search))return;
var MEM={},DB={},SUB=[],T0=Date.now(),PICS={s1:1,s2:2,s3:3,s4:4,s5:5,s6:1};
var get=function(p){return p.split("/").filter(Boolean).reduce(function(o,k){return o==null?null:o[k]},DB)},cp=function(v){return v==null?null:JSON.parse(JSON.stringify(v))};
function put(p,v,patch){var k=p.split("?")[0].split("/").filter(Boolean),o=DB;k.slice(0,-1).forEach(function(x){o=o[x]=o[x]||{}});var l=k[k.length-1];
 if(v==null)delete o[l];else if(patch){o[l]=o[l]||{};Object.keys(v).forEach(function(q){var z=q.split("/"),t=o[l];z.slice(0,-1).forEach(function(y){t=t[y]=t[y]||{}});if(v[q]==null)delete t[z[z.length-1]];else t[z[z.length-1]]=v[q]})}else o[l]=cp(v);
 SUB.forEach(function(s){if((p+"/").indexOf(s.p+"/")===0&&p!==s.p)s.cb(patch?"patch":"put",p.slice(s.p.length),cp(v))})}
window.LIVE={token:function(){return Promise.resolve({t:"demo",uid:"demo"})},me:function(){return null},
 api:function(p,m,b){if(!m||m==="GET")return Promise.resolve(cp(get(p.split("?")[0])));put(p,m==="DELETE"?null:b,m==="PATCH");return Promise.resolve(cp(b))},
 stream:function(p,cb){var s={p:p,cb:cb};SUB.push(s);setTimeout(function(){cb("put","/",cp(get(p)))},30);return{close:function(){SUB=SUB.filter(function(x){return x!==s})}}},
 meta:function(c){return Promise.resolve(cp(get("s/"+c+"/meta")))},badge:function(){},report:function(){},join:function(){return Promise.reject(new Error("demo"))},leave:function(){}};
/* ---------- клас: [ім'я, зроблено з 13, помилок, без дій хв] і хід подій ---------- */
var U1="/a/TxvzcRe3CvzHG8BNdVc2M2/",U2="/seredovyshcha/zalizo/?set=k5c",N=13;
var K={s1:["Софія К.",8,1],s2:["Максим Т.",13,0,0,12],s3:["Артем П.",3,6,6],s4:["Марія С.",6,2],s5:["Данило Р.",9,1],s6:["Оля Б.",11,0],s7:["Назар Г.",5,2]};
var BAD={s1:"В5:1",s3:"В3:1,В4:2,В5:3",s4:"В4:1,В5:1",s5:"В7:1",s7:"В4:1,В5:1"},WR={s1:"В5~Навушники з мікрофоном → Введення~1",s3:"В4~мегабайт~1|В4~кілограм~1|В5~Принтер → Введення~2|В5~Навушники з мікрофоном → Введення~1",s4:"В4~мегабайт~1|В5~Навушники з мікрофоном → Введення~1",s5:"В7~1000~1",s7:"В4~мегабайт~1|В5~Принтер → Введення~1"};
function row(id){var k=K[id],g=k[4]||null,o={v:1,d:k[1],t:N,g:g,e:k[2]||null,x:BAD[id]||"В1:0",w:WR[id]||null,gp:g?null:Math.max(4,12-k[2])};
 return{n:k[0],pg:"Комп'ютери та пристрої",u:U1,ti:0,d:k[1],t:N,g:g,e:k[2],xp:k[1]*10,idl:k[3]||null,ts:Date.now(),j:T0-6e5,r:{0:o}}}
var EV=[
 [3,function(){step("s1",1)}],[5,function(){K.s8=["Ірина В.",1,0];put("s/"+C+"/st/s8",row("s8"))}],[7,function(){step("s6",1)}],[8,function(){step("s5",1)}],[10,function(){step("s4",1)}],
 [12,function(){step("s6",1,11)}],[14,function(){step("s8",1)}],[16,function(){step("s1",2)}],[19,function(){step("s5",3,11)}],[24,function(){step("s1",2,11)}],[27,function(){step("s4",2)}],[30,function(){step("s8",2)}],[34,function(){lab("s6",1)}],[38,function(){step("s4",4,10)}],[44,function(){lab("s6",3,12)}],[48,function(){step("s8",3)}]];
var C="ДЕМО",iv=null,sec=0;
function step(id,n,g){var k=K[id];k[1]=Math.min(N,k[1]+n);if(g){k[1]=N;k[4]=g}var r=row(id);put("s/"+C+"/st/"+id,{d:r.d,g:r.g,xp:r.xp,ts:Date.now(),"r/0":r.r[0]},true)}
function lab(id,n,g){var s=get("s/"+C+"/st/"+id),d=Math.min(4,((s.r[1]||{}).d||0)+n);put("s/"+C+"/st/"+id,{ti:1,pg:"ЗалізоЛаб",u:U2,env:"ЗалізоЛаб",set:"Комп'ютер для гуртка",xp:s.xp+15,ts:Date.now(),"r/1":{v:1,d:g?4:d,t:4,g:g||null,e:null,x:null,w:null,gp:g?null:11}},true)}
function tick(){sec++;EV.forEach(function(e){if(e[0]===sec)e[1]()});if(sec%20===0)Object.keys(K).forEach(function(id){if(id!=="s7")put("s/"+C+"/st/"+id,{ts:Date.now()},true)})}
/* картинки для вкладки «Екрани»: знімки уроку 501 */
function pics(){Object.keys(PICS).forEach(function(id){fetch("/pult/demo/"+PICS[id]+".jpg").then(function(r){return r.ok?r.blob():Promise.reject()}).then(function(b){var f=new FileReader();f.onload=function(){put("s/"+C+"/st/"+id+"/scr",String(f.result).replace(/^data:[^;]*/,"data:image/jpeg"))};f.readAsDataURL(b)}).catch(function(){})})}
var $=function(s){return document.querySelector(s)};
function tour(){if(!window.IHTOUR)return;IHTOUR.run("pult-demo",[
 {el:"#cd",t:"Код для учнів",d:"На справжньому уроці тут 5 цифр. Учні вводять їх на urokinfo.com.ua разом з ім'ям."},
 {el:"#stats",t:"Клас одним поглядом",d:"Скільки учнів увійшло, який середній прогрес і яка середня оцінка."},
 {el:"#tbw",t:"Хто працює, а кому допомогти",d:"Біля Максима вже «готово». Артему потрібна допомога: багато помилок і 6 хвилин без дій.",side:"top"},
 {el:"#hard",t:"Що не виходить у багатьох",d:"Ці завдання варто розібрати разом: є кнопка «Розібрати на екрані».",side:"top"},
 {el:"#ek1",t:"Екрани",d:"Тут видно сторінку кожного учня."},
 {el:"#end",t:"Завершити урок",d:"Роздивіться все, а тоді натисніть цю кнопку. Покажу, що залишиться після уроку."}])}
window.DEMO={
 ls:function(k,v){if(v===undefined)return cp(MEM[k]);if(v===null)delete MEM[k];else MEM[k]=cp(v)},
 no:function(){alert("У демоуроці це лише для перегляду. На справжньому уроці кнопка працює.")},
 tour:tour,
 start:function(){document.title="Демоурок у Пульті | urokinfo";
  var css=document.createElement("style");css.textContent="main.dm>a,main.dm>p,main.dm>#tourB,main.dm>#tyT,.dm #dvCard,.dm #ggDist,.dm #ggVote,.dm #club,.dm #mkc{display:none!important}#dmB{display:flex;gap:10px 16px;align-items:center;flex-wrap:wrap;border:3px solid var(--acc);margin:10px 0 0;font-size:17px}#dmB p{margin:0;flex:1 1 300px}#dmB b{font-weight:800}.code b#cd{letter-spacing:.04em}#dmE{display:grid;gap:12px;margin-top:14px;font-size:17px}#dmE p,#dmE h2{margin:0}#dmE h2{font:800 22px/1.25 Unbounded,sans-serif}#dmE table{font-size:17px}#dmE .p{background:var(--acc);border-color:var(--acc);color:#fff;font-size:18px;padding:13px 20px}@media (prefers-color-scheme:dark){#dmE a.p{color:#12141b}}";document.head.appendChild(css);
  var m=$("main");m.classList.add("dm");m.querySelector("h1").textContent="Демоурок";
  var b=document.createElement("div");b.id="dmB";b.className="card";b.innerHTML='<p><b>Це приклад: клас вигаданий.</b> Нічого не зберігається і нікуди не надсилається.</p><button type="button" id="dmT">Показати головне</button><a class="btn" href="/pult/">Вийти</a>';
  m.querySelector("h1").after(b);$("#dmT").onclick=tour;
  var st={};Object.keys(K).forEach(function(id){st[id]=row(id)});st.s7.h=Date.now()-240000;Object.assign(st.s2,{ti:1,pg:"ЗалізоЛаб",u:U2,env:"ЗалізоЛаб",set:"Комп'ютер для гуртка",xp:170});st.s2.r[1]={v:1,d:4,t:4,g:12};
  DB.s={};DB.s[C]={owner:"demo",meta:{open:true,cur:-1,t:T0-72e4,lbl:"Приклад",tasks:[{title:"Комп'ютери та пристрої — урок 501",url:U1},{title:"ЗалізоЛаб — комп'ютер для гуртка",url:U2}]},st:st};
  show(C).then(function(){["#qr","#bigq"].forEach(function(q){var e=$(q);e.style.cssText="display:grid;place-items:center;color:#1b1e28;font:700 15px/1.3 Nunito,sans-serif;text-align:center";e.textContent="Тут учні скануватимуть QR-код"});
   iv=setInterval(tick,1000);setTimeout(pics,400);setTimeout(tour,1300)})},
 end:function(){clearInterval(iv);if(window.__ihTour)try{__ihTour.destroy()}catch(e){}try{EKP.end()}catch(e){}
  var A=Object.values(get("s/"+C+"/st")).map(function(s){var g=[s.r[0]&&s.r[0].g,s.r[1]&&s.r[1].g].filter(Boolean);return{n:s.n,g:g.length?g.reduce(function(a,b){return a+b},0)/g.length:null}}).sort(function(a,b){return a.n.localeCompare(b.n,"uk")}),G=A.filter(function(x){return x.g!=null});
  $("#live").remove();var e=document.createElement("section");e.id="dmE";e.className="card";
  e.innerHTML='<h2>Урок завершено</h2><p>На справжньому уроці ці оцінки вже були б у вашому журналі, а роботи учнів зникли б із сервера.</p><table><thead><tr><th>Учень</th><th>Оцінка</th></tr></thead><tbody>'+A.map(function(x){return"<tr><td>"+x.n+"</td><td><b>"+(x.g==null?"ще не здано":String(Math.round(x.g*10)/10).replace(".",","))+"</b></td></tr>"}).join("")+'</tbody></table><div class="row"><a class="btn p" href="/provesty/">Обрати готовий урок</a><a class="btn" href="/pult/?demo=1">Пройти ще раз</a></div>';
  $("#dmB").after(e);$("#dmT").remove();e.scrollIntoView({block:"nearest"})}
};
})();
