/* Пульт: картка «🥊 Інфо-двобій» — тема, раунди, відкрити двобій на дошці з кодом уроку, і одна кнопка, щоб клас вболівав з телефонів.
   Працює поверх глобальних CODE, META, setMeta, T з pult/index.html. Двобій пише стан у s/<код>/meta/dv, учні — свої підтримки у st/<uid> (dvr, dvs, dvc). */
(function(){
var live=document.getElementById("live");if(!live||!window.DV_TEMY)return;
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
var c=document.createElement("div");c.className="card";c.id="dvCard";
c.innerHTML='<div class="row" style="justify-content:space-between"><b>🥊 Інфо-двобій на дошці</b><small class="mut">двоє біля дошки б\'ються відповідями в 3D, клас вболіває з телефонів</small></div>'+
 '<div class="row" style="margin-top:8px"><label>Тема <select id="dvT">'+DV_TEMY.map(function(t){return '<option value="'+esc(t.id)+'">'+t.ic+' '+esc(t.n)+'</option>'}).join("")+'<option value="">📚 З підручника — оберу на дошці</option></select></label>'+
 '<label>Раунди <select id="dvR"><option value="2">до 2 перемог</option><option value="1">один раунд</option></select></label></div>'+
 '<div class="row" style="margin-top:8px"><button type="button" class="p" id="dvGo">▶ Відкрити на дошці</button><button type="button" id="dvFan">📣 Учням: вболівати</button><span class="mut" id="dvH" style="font-size:14px"></span></div>';
live.insertBefore(c,live.children[1]||null);
/* до 15 грудня 9:15 картка показує відлік, а кнопки чекають */
if(window.dvOpen&&!dvOpen()){
 var go=document.getElementById("dvGo"),fan=document.getElementById("dvFan");go.disabled=fan.disabled=true;
 var w=document.createElement("div");w.className="row";w.id="dvSoon";w.style.cssText="margin-top:8px;align-items:center;gap:8px;flex-wrap:wrap";
 w.innerHTML='<b>🔒 Відкриється 15 грудня о 9:15.</b><span class="mut">До старту:</span><span id="dvTm" role="timer" style="display:flex;gap:6px"></span>';
 c.appendChild(w);
 var st=document.createElement("style");st.textContent="#dvTm .dvt{border:2px solid currentColor;border-radius:10px;padding:2px 8px;font-weight:800}#dvTm .dvt b{font:800 18px ui-monospace,monospace;margin-right:3px}#dvTm .dvt small{opacity:.8}";document.head.appendChild(st);
 dvCountdown(document.getElementById("dvTm"),function(){go.disabled=fan.disabled=false;w.remove()});
}
var URL_FAN="/infodvobii/vbolivai/";
document.getElementById("dvGo").onclick=function(){
 if(typeof CODE==="undefined"||!CODE){document.getElementById("dvH").textContent="Спершу почніть урок.";return}
 var t=document.getElementById("dvT").value,r=document.getElementById("dvR").value;
 window.open("/infodvobii/#"+(t?"t="+encodeURIComponent(t)+"&":"")+"c="+CODE+"&r="+r,"dvobii");
};
document.getElementById("dvFan").onclick=function(){
 if(typeof CODE==="undefined"||!CODE){document.getElementById("dvH").textContent="Спершу почніть урок.";return}
 var L=T().slice(),i=L.findIndex(function(x){return x.url===URL_FAN});
 if(i<0){if(L.length>=12){alert("Максимум 12 завдань");return}L.push({title:"📣 Інфо-двобій: вболівай",url:URL_FAN});i=L.length-1}
 setMeta({tasks:L,cur:i});document.getElementById("dvH").textContent="✓ Сторінка вболівання відкрилась в учнів.";
};
})();
