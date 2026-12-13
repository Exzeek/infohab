/* Прев'ю: тема з ?theme=dark|light і чесний лічильник завантаження */
(function(){
 var m=/[?&]theme=(dark|light)/.exec(location.search);if(m)document.documentElement.dataset.theme=m[1];
 var t0=performance.now();
 function kb(b){return b>=1048576?(b/1048576).toFixed(1).replace(".",",")+" МБ":Math.round(b/1024)+" КБ"}
 window.PV={ready:function(label){
  var ms=Math.round(performance.now()-t0),res=performance.getEntriesByType("resource"),raw=0,net=0;
  res.forEach(function(r){if(/\/site\/fonts|\/pv\.(css|js)/.test(r.name))return;raw+=r.decodedBodySize||0;net+=r.encodedBodySize||0});
  var el=document.getElementById("pvMeter");if(!el)return;
  el.innerHTML='<div>Бібліотека й дані<b>'+kb(raw)+'</b></div>'+(net&&net<raw*.95?'<div>Передача (стиснення)<b>'+kb(net)+'</b></div>':'')+'<div>'+(label||"Готово за")+'<b>'+(ms/1000).toFixed(1).replace(".",",")+' с</b></div>';
  window.__PV={ms:ms,raw:raw,net:net};
 }};
})();
