/* Пульт: «📊 Розподіл класу» (замість особистого рейтингу) і «🤫 Таємне голосування» (відповіді відкриваються всім разом).
   Тестова перша хвиля механік GameGene. Працює поверх глобальних CODE, META, ST, setMeta, prog, T з pult/index.html. */
(function(){
if(!window.GG||!document.getElementById("top"))return;
var $=function(s){return document.querySelector(s)},AB="АБВГ";
var host=document.getElementById("fair")||document.getElementById("top");
var dist=document.createElement("div");dist.className="card";dist.id="ggDist";dist.hidden=true;
dist.innerHTML='<div class="row" style="justify-content:space-between"><b>📊 Розподіл класу</b><small class="mut">без імен: скільки учнів на якому етапі — щоб клас бачив спільний рух, а не місця</small></div>'+
 '<div class="row" style="gap:12px;align-items:flex-start;flex-wrap:wrap"><div id="ggH1" style="flex:1 1 280px;min-width:0"></div><div id="ggH2" style="flex:1 1 280px;min-width:0"></div></div>'+
 '<div class="row"><button type="button" id="ggBig">⛶ Показати класу</button><span class="mut" id="ggGoal" style="font-size:14px"></span></div>';
var vote=document.createElement("div");vote.className="card";vote.id="ggVote";vote.hidden=true;
vote.innerHTML='<div class="row" style="justify-content:space-between"><b>🤫 Таємне голосування</b><small class="mut">учні відповідають на своїх пристроях; відповіді видно всім лише разом, після вашої кнопки</small></div>'+
 '<div id="ggVf"><input id="ggQ" placeholder="Питання, напр.: Що зробить ровер після 3-го блоку?" maxlength="120" style="width:100%;margin:6px 0">'+
 [0,1,2,3].map(function(i){return'<div class="row" style="gap:6px;margin:4px 0"><label style="display:flex;gap:6px;align-items:center;flex:1"><b>'+AB[i]+')</b><input class="ggO" maxlength="60" placeholder="'+(i<2?"Варіант (обов'язково)":"Варіант (можна лишити порожнім)")+'" style="flex:1"></label><label class="mut" style="font-size:14px"><input type="radio" name="ggA" value="'+i+'"> правильна</label></div>'}).join("")+
 '<div class="row"><button type="button" id="ggStart">🤫 Почати голосування</button><span class="mut" style="font-size:14px">Правильну можна не позначати — для питань-думок.</span></div></div>'+
 '<div id="ggVr" hidden><p id="ggVq" style="font-weight:800;margin:6px 0"></p><p id="ggVc" class="mut"></p><div id="ggVh"></div>'+
 '<div class="row"><button type="button" id="ggReveal">📊 Відкрити відповіді всім</button><button type="button" id="ggStop">⏹ Завершити</button></div></div>';
host.after(dist);dist.after(vote);

function bigShow(){var o=document.createElement("div");o.className="gg gg-ov";o.innerHTML='<div class="gg-card" style="width:min(900px,100%);text-align:left;font-size:22px"><div id="ggBH"></div><button type="button" class="gg-btn pr" style="margin-top:14px">Закрити</button></div>';document.body.appendChild(o);
  var b=o.querySelector("#ggBH");b.style.zoom="1.4";paint(b);o.onclick=function(e){if(e.target.closest("button")||e.target===o)o.remove()}}
$("#ggBig").onclick=bigShow;

function stud(){try{return Object.values(ST).filter(function(s){return s&&s.n})}catch(e){return[]}}
function paint(box){var S=stud(),L=[];try{L=T()}catch(e){}
  GG.hist(box||$("#ggH1"),{title:"Прогрес уроку",bins:GG.bins5(S.map(function(s){try{return prog(s)}catch(e){return 0}})),cap:S.length+" учнів"});
  if(box)return;
  /* на якому завданні клас найчастіше помиляється — без імен */
  var B=[];L.forEach(function(t,i){if(!t||!t.url)return;var done=0,err=0,es=0;S.forEach(function(s){var x=s.r&&s.r[i];if(!x)return;if(x.g||(x.t&&x.d>=x.t))done++;if(x.e){err++;es+=+x.e||0}});B.push([(i+1)+". "+String(t.title||"завдання").slice(0,22),done,err,es])});
  GG.hist($("#ggH2"),{title:"Виконали завдання",bins:B.map(function(b){return[b[0],b[1]]}),cap:(function(){if(!B.length)return"Додайте завдання уроку.";var W=B.slice().sort(function(a,b){return b[2]-a[2]||b[3]-a[3]})[0];return W[2]?"Найбільше помилок: "+W[0]+" ("+W[2]+" уч.) — варто розібрати разом.":"Поки без помилок."})()});
  var all=S.length,fin=S.filter(function(s){try{return prog(s)>=.999}catch(e){return false}}).length;
  $("#ggGoal").textContent=all?"🎯 Клас проти мети: "+fin+" з "+all+" завершили все. Мета — 80% класу ("+Math.ceil(all*.8)+").":"";}

function drawVote(){var v=META&&META.vote;$("#ggVf").hidden=!!(v&&v.id);$("#ggVr").hidden=!(v&&v.id);if(!(v&&v.id))return;
  var S=stud(),got=S.filter(function(s){return s.vt&&s.vt.id===v.id});
  $("#ggVq").textContent=v.q;$("#ggVc").textContent="Проголосували: "+got.length+" з "+S.length+(v.rv?"":" · відповіді приховані, поки ви не відкриєте");
  $("#ggReveal").hidden=!!v.rv;$("#ggReveal").style.display=v.rv?"none":"";
  if(v.rv){var C=(v.o||[]).map(function(_,i){return got.filter(function(s){return +s.vt.a===i}).length});
    GG.hist($("#ggVh"),{bins:v.o.map(function(x,i){return[AB[i]+") "+x+(+v.a===i&&v.a!==""&&v.a!=null?" ✅":""),C[i]]}),cap:"Обговоріть: чому частина класу обрала інший варіант?"})}else $("#ggVh").innerHTML=""}
$("#ggStart").onclick=function(){var q=$("#ggQ").value.trim(),O=[].map.call(document.querySelectorAll(".ggO"),function(x){return x.value.trim()}).filter(Boolean),a=document.querySelector("input[name=ggA]:checked");
  if(!q||O.length<2){alert("Впишіть питання і щонайменше 2 варіанти");return}
  setMeta({vote:{id:"v"+Date.now().toString(36),q:q,o:O,open:1,rv:0,a:a&&+a.value<O.length?+a.value:""}})};
$("#ggReveal").onclick=function(){var v=META.vote;if(!v)return;var S=stud(),res={};(v.o||[]).forEach(function(_,i){res[i]=S.filter(function(s){return s.vt&&s.vt.id===v.id&&+s.vt.a===i}).length});
  setMeta({vote:Object.assign({},v,{open:0,rv:1,res:res})})};
$("#ggStop").onclick=function(){setMeta({vote:null});document.querySelectorAll(".ggO,#ggQ").forEach(function(x){x.value=""})};

function tick(){var on=false;try{on=!!CODE}catch(e){}dist.hidden=!on;vote.hidden=!on;if(!on)return;try{paint();drawVote()}catch(e){}}
var od=window.draw;if(typeof od==="function"){window.draw=function(){var r=od.apply(this,arguments);try{tick()}catch(e){}return r}}
if(!window.__ggNoTimer)setInterval(tick,4000);tick();
})();
