/* 📊 Журнал ігор: числа з Рибалки, Цифрової ферми й Фрірайдера стають таблицею (ТаблиціЛаб, набори ihry_*).
   Лише в браузері учня: localStorage «env-dani» (їде у файлі рюкзака, зникає з «Новим учнем»), нічого не надсилає.
     DANI.add("ryb",[назва,кг,знаків/хв,помилки]) · add("ferma",[культура,кг,грн/кг]) · add("frid",[траса,с,падіння,трюки])
     DANI.add("druk",[заїзд,знаків/хв,точність %,хвилин]) — Рибалка на час
   У таблиці головне число завжди в стовпці D: сортування й діаграма беруть останній виділений стовпець.
     DANI.n(g) — скільки рядків · DANI.ready(g) — чи пора показати кнопку «у таблицю» на фініші (одна за раз)
     DANI.table(g) → {name,set,rows,n,cw} · DANI.toBag(g) → id запису .xlsx у рюкзаку · DANI.offer(g) — покласти й запропонувати ТаблиціЛаб
     DANI.sum(g) — підсумки за весь час (для міста) */
(function(){if(window.DANI)return;
var KEY="env-dani",CAP=60,ROWS=20;
var G={
 ryb:{set:"ihry_ryb",name:"Мій улов",from:"rybalka",min:5,e:"🎣",btn:"📊 Улов у таблицю",one:"рибка",few:"рибки",many:"рибок",
  head:["Риба","Знаків/хв","Помилки","Вага, кг"],side:["Підсумок","Число"],lab:["Усього, кг","Найважча, кг","Середня вага, кг","Без помилок, риб"],row:function(r){return[r[0],r[2],r[3],r[1]]}},
 druk:{set:"ihry_druk",name:"Мій друк на час",from:"rybalka",min:4,e:"⏱",btn:"📊 Заїзди в таблицю",one:"заїзд",few:"заїзди",many:"заїздів",
  head:["Заїзд","Хвилин","Точність, %","Знаків/хв"],side:["Підсумок","Число"],lab:["Найкраща швидкість","Середня швидкість","Найкраща точність, %","Заїздів з точністю понад 95 %"],row:function(r){return[r[0],r[3],r[2],r[1]]}},
 ferma:{set:"ihry_ferma",name:"Мій урожай",from:"ferma",min:4,e:"🌱",btn:"📊 Урожай у таблицю",one:"лоток",few:"лотки",many:"лотків",
  head:["Культура","Урожай, кг","Ціна, грн","Виторг, грн"],side:["Підсумок","Число"],lab:["Увесь виторг, грн","Найбільший виторг, грн","Середній урожай, кг","Лотків понад 0,5 кг"],row:function(r){return r.slice(0,3)}},
 frid:{set:"ihry_frid",name:"Мої заїзди",from:"fririder",min:4,e:"🚲",btn:"📊 Заїзди в таблицю",one:"заїзд",few:"заїзди",many:"заїздів",
  head:["Траса","Падіння","Трюки","Час, с"],side:["Підсумок","Число"],lab:["Найкращий час, с","Середній час, с","Усього падінь","Заїздів без падінь"],row:function(r){return[r[0],r[2],r[3],r[1]]}}};
function get(){try{var o=JSON.parse(localStorage.getItem(KEY)||"null");if(o&&o.v===1)return o}catch(e){}return{v:1}}
function put(o){try{localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}}
function rows(g){var a=get()[g];return Array.isArray(a)?a.filter(function(r){return Array.isArray(r)&&typeof r[2]==="number"}):[]}
function word(g,n){var a=n%10,b=n%100,q=G[g];return n+" "+(a===1&&b!==11?q.one:a>=2&&a<=4&&(b<12||b>14)?q.few:q.many)}
function js(src,ok){return ok()?Promise.resolve():new Promise(function(res,rej){var s=document.createElement("script");s.src=src;s.onload=function(){res()};s.onerror=rej;document.head.appendChild(s)})}
var D={G:G,KEY:KEY,rows:rows,word:word,
 /* рядок у журналі: [час, назва, числа…] */
 add:function(g,row){if(!G[g]||!row||typeof row[1]!=="number"||!isFinite(row[1]))return;var o=get(),a=Array.isArray(o[g])?o[g]:[];
  a.push([Date.now()].concat(row));if(a.length>CAP)a=a.slice(-CAP);o[g]=a;o.nw=o.nw||{};o.nw[g]=(o.nw[g]||0)+1;
  if(g==="ferma"){var s=o.sf=o.sf||{},k=String(row[0]);s[k]=Math.round(((s[k]||0)+row[1])*100)/100}
  put(o)},
 n:function(g){return Math.min(ROWS,rows(g).length)},
 enough:function(g){return rows(g).length>=G[g].min},
 /* кнопку показуємо, коли назбиралося нових рядків на таблицю: не на кожному фініші */
 ready:function(g){return D.enough(g)&&((get().nw||{})[g]||0)>=G[g].min},
 sum:function(g){return g==="ferma"?get().sf||{}:null},
 table:function(g){var q=G[g],a=rows(g).slice(-ROWS).map(function(r){return q.row(r.slice(1))}),R=[q.head.concat("",q.side)];
  for(var i=0;i<Math.max(a.length,q.lab.length);i++){var r=(a[i]||[]).slice();if(q.lab[i]){while(r.length<5)r.push("");r.push(q.lab[i])}R.push(r)}
  return{name:q.name,set:q.set,rows:R,n:a.length,cw:{0:88,1:72,2:64,3:70,4:20,5:172,6:80}}},
 toBag:function(g){var q=G[g];return Promise.all([js("/seredovyshcha/zip.js",function(){return window.OZIP}).then(function(){return js("/seredovyshcha/xlsx.js",function(){return window.XLSX})}),js("/site/skrynia.js",function(){return window.SKR})]).then(function(){
   var t=D.table(g),cells={},L="ABCDEFGH";t.rows.forEach(function(r,i){r.forEach(function(v,c){if(v===""||v==null)return;cells[L[c]+(i+1)]={raw:String(v),val:v,st:null}})});
   var o=get(),wid=g+Date.now().toString(36),d=new Date(),nm=t.name+" "+("0"+d.getDate()).slice(-2)+"."+("0"+(d.getMonth()+1)).slice(-2)+" ("+word(g,t.n)+")";
   return SKR.putAuto({kind:"doc",file:XLSX.save({cells:cells,cw:t.cw,mg:[],chart:null,chartData:null,title:t.name}),name:nm,ext:".xlsx",from:q.from,wid:wid,open:q.set}).then(function(id){
    if(!id)throw new Error("empty");o=get();o.nw=o.nw||{};o.nw[g]=0;put(o);return id})})},
 offer:function(g,btn){if(btn){btn.disabled=true;btn.textContent="⏳ Складаю таблицю…"}return D.toBag(g).then(function(id){if(btn)btn.textContent="✓ Таблиця в рюкзаку";
   SKR.next({env:"dani-"+g,force:1,text:"Твої числа вже в таблиці, і вона в рюкзаку. Порахуй підсумки й побудуй діаграму!",items:[{e:"📊",t:"Відкрити в ТаблиціЛаб",d:"Формули, діаграма, а далі слайд",h:SKR.OPEN[G[g].set]+"#skr="+id,go:1}]});return id},
  function(){if(btn){btn.disabled=false;btn.textContent=G[g].btn}js("/site/skrynia.js",function(){return window.SKR}).then(function(){SKR.toast("Не вдалося покласти таблицю в рюкзак")},function(){})})},
 /* два пристрої: рядки обох журналів разом, без повторів */
 merge:function(a,b){var o={v:1,nw:a.nw||b.nw||{}};Object.keys(G).forEach(function(g){var seen={},L=(a[g]||[]).concat(b[g]||[]).filter(function(r){var k=JSON.stringify(r);if(seen[k])return false;return seen[k]=1}).sort(function(x,y){return x[0]-y[0]});if(L.length)o[g]=L.slice(-CAP)});
  var s={};[a.sf||{},b.sf||{}].forEach(function(x){Object.keys(x).forEach(function(k){s[k]=Math.max(s[k]||0,+x[k]||0)})});if(Object.keys(s).length)o.sf=s;return o}};
window.DANI=D})();
