/* 🏆 «Результат місії»: продукт, який учень будує, видно на сторінці уроку й він росте з кожним етапом.
   Сцена читає стан місії (виконані етапи) і самі відповіді учня з DOM (розкладені картки, введені поля). */
(function(){
var LS=window.__LS,root=document.getElementById("mRoot");
if(!LS||!LS.api||!root||document.getElementById("resPanel"))return;
var L=LS.L,ST=(L&&L.mission&&L.mission.stages)||[],lid=(location.pathname.match(/^\/a\/([^\/]+)\//)||[])[1];
/* ---------- доступ до стану місії ---------- */
function cards(){var out=[];root.querySelectorAll(":scope > .card").forEach(function(c){var h=c.querySelector("h3");var m=h&&h.textContent.match(/Етап\s+(\d+)/);if(m)out[+m[1]-1]=c});return out}
function done(){var it=(LS.S&&LS.S.m&&LS.S.m.items)||[];return ST.map(function(s,i){return!!(it[i]&&it[i].done)})}
function placed(i){var c=cards()[i],o={};if(!c)return o;c.querySelectorAll(".bin").forEach(function(b,bi){b.querySelectorAll(".chip").forEach(function(ch){o[ch.textContent.trim()]=bi})});return o}
function fields(i){var c=cards()[i];if(!c)return[];return[].map.call(c.querySelectorAll("input,select"),function(x){return x.tagName==="SELECT"?(x.selectedIndex>=0&&x.value!==""?x.options[x.selectedIndex].text:""):x.value})}
function fl(i,re,k){var c=cards()[i];if(c){var rows=c.querySelectorAll(".cfg-row");for(var j=0;j<rows.length;j++){var sp=rows[j].querySelector("span");if(sp&&re.test(sp.textContent)){var x=rows[j].querySelector("input,select");if(x)return x.tagName==="SELECT"?(x.selectedIndex>=0&&x.value!==""?x.options[x.selectedIndex].text:""):x.value}}}return k==null?"":(fields(i)[k]||"")}
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
/* ---------- рендер pygame-операцій ---------- */
function css(c){return"rgb("+c[0]+","+c[1]+","+c[2]+")"}
function op(x,o){var t=o[0];if(t==="fill"){x.fillStyle=css(o[1]);x.fillRect(0,0,x.canvas.width,x.canvas.height);return}
 if(t==="text"||t==="img")return;var c=css(o[1]);x.fillStyle=c;x.strokeStyle=c;x.beginPath();
 var F=function(w){if(w>0){x.lineWidth=w;x.stroke()}else x.fill()};
 if(t==="line"){x.lineWidth=Math.max(1,o[4]);x.moveTo(o[2][0],o[2][1]);x.lineTo(o[3][0],o[3][1]);x.stroke()}
 else if(t==="lines"){x.lineWidth=Math.max(1,o[4]);o[3].forEach(function(p,k){k?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1])});if(o[2])x.closePath();x.stroke()}
 else if(t==="rect"){var a=o[2],W=o[3];if(W>0){x.lineWidth=W;x.strokeRect(a[0]+W/2,a[1]+W/2,a[2]-W,a[3]-W)}else x.fillRect(a[0],a[1],a[2],a[3])}
 else if(t==="circle"){var W2=o[4];x.arc(o[2][0],o[2][1],W2>0?o[3]-W2/2:o[3],0,Math.PI*2);F(W2)}
 else if(t==="ellipse"){var e=o[2],W3=o[3];x.ellipse(e[0]+e[2]/2,e[1]+e[3]/2,Math.max(0,e[2]/2-(W3>0?W3/2:0)),Math.max(0,e[3]/2-(W3>0?W3/2:0)),0,0,Math.PI*2);F(W3)}
 else if(t==="polygon"){o[2].forEach(function(p,k){k?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1])});x.closePath();F(o[3])}
 else if(t==="arc"){var r=o[2],W4=Math.max(1,o[5]);x.lineWidth=W4;x.ellipse(r[0]+r[2]/2,r[1]+r[3]/2,Math.max(0,r[2]/2-W4/2),Math.max(0,r[3]/2-W4/2),0,-o[3],-o[4],true);x.stroke()}}
/* ---------- сцени ---------- */
var SCN={};
/* малюнок кодом: деталі накладаються на одне полотно — справжня емблема */
SCN.pyComposite=function(D){var py=ST.map(function(s,i){return s.target?i:-1}).filter(function(i){return i>=0});
 var bg=null;py.forEach(function(i){var f=ST[i].target.ops.find(function(o){return o[0]==="fill"});if(f)bg=f[1]});
 var cv=document.createElement("canvas");cv.width=400;cv.height=300;var x=cv.getContext("2d");x.fillStyle=css(bg||[20,20,60]);x.fillRect(0,0,400,300);
 py.forEach(function(i){x.globalAlpha=D[i]?1:0.13;ST[i].target.ops.forEach(function(o){if(o[0]!=="fill")op(x,o)})});x.globalAlpha=1;
 var n=py.filter(function(i){return D[i]}).length;
 return{html:'<img alt="Емблема" style="width:100%;max-width:520px;border-radius:12px;display:block;margin:auto" src="'+cv.toDataURL()+'">',cap:n===py.length?"✨ Емблему повністю намальовано твоїм кодом!":"Деталей намальовано: "+n+" з "+py.length+". Бліді — ще попереду.",n:n,t:py.length,png:cv}};
/* альбом: кожен етап — окремий результат коду */
SCN.pyGallery=function(D){var py=ST.map(function(s,i){return s.target?i:-1}).filter(function(i){return i>=0});var h='<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:8px">';
 py.forEach(function(i){var r=ST[i].target,cv=document.createElement("canvas");cv.width=r.size[0];cv.height=r.size[1];var x=cv.getContext("2d");x.fillStyle="#000";x.fillRect(0,0,cv.width,cv.height);if(D[i])r.ops.forEach(function(o){op(x,o)});
  h+='<figure style="margin:0;text-align:center;font:700 11px var(--f-body,system-ui);color:var(--muted)"><img style="width:100%;border-radius:8px;'+(D[i]?"":"opacity:.25")+'" src="'+cv.toDataURL()+'">'+(D[i]?"✓ ":"🔒 ")+esc(ST[i].title)+'</figure>'});
 var n=py.filter(function(i){return D[i]}).length;return{html:h+"</div>",cap:"Твої програми: "+n+" з "+py.length,n:n,t:py.length}};
/* 7 клас, Т1: мережа Кібербази збирається з відповідей учня */
SCN.net7=function(D){var P=placed(0),F=[fl(1,/SSID|Назва мережі/,0),fl(1,/Протокол/,1),"",fl(1,/Гостьов/,3)];
 var DEV=[["Стаціонарний ПК монтажу відео","🖥️","ПК монтажу",90,70],["Ігрова консоль біля роутера","🎮","Консоль",90,200],["Ноутбук, який носять по школі","💻","Ноутбук",420,60],["Смартфон гостя","📱","Смартфон гостя",430,200],["Бездротові навушники","🎧","Навушники",30,120],["Бездротова миша з адаптером Bluetooth","🖱️","Миша",30,30],["Зовнішній SSD для архіву","💽","SSD",170,20],["Вебкамера до ПК","📷","Вебкамера",175,240]];
 var RX=260,RY=140,pc={x:90,y:70},s='<svg viewBox="0 0 520 300" style="width:100%;display:block"><rect x="4" y="4" width="512" height="292" rx="14" fill="var(--bg,#f1f3f5)" stroke="#adb5bd" stroke-width="3"/>';
 var ssid=(F[0]||"").trim(),sec=F[1]||"",guest=F[3]||"";
 /* лінії з'єднань — так, як розклав учень */
 DEV.forEach(function(d){var b=P[d[0]];if(b==null)return;var x=d[3],y=d[4];
  if(b===0)s+='<line x1="'+x+'" y1="'+y+'" x2="'+(D[2]?RX-70:RX)+'" y2="'+(D[2]?RY+40:RY)+'" stroke="#2b8a3e" stroke-width="5"/>';
  else if(b===1)s+='<line x1="'+x+'" y1="'+y+'" x2="'+RX+'" y2="'+RY+'" stroke="#1c7ed6" stroke-width="3" stroke-dasharray="7 7"/>';
  else if(b===2)s+='<line x1="'+x+'" y1="'+y+'" x2="'+pc.x+'" y2="'+pc.y+'" stroke="#7048e8" stroke-width="2.5" stroke-dasharray="2 5"/>';
  else s+='<line x1="'+x+'" y1="'+y+'" x2="'+pc.x+'" y2="'+pc.y+'" stroke="#495057" stroke-width="3"/>'});
 if(D[2])s+='<line x1="'+(RX-70)+'" y1="'+(RY+40)+'" x2="'+RX+'" y2="'+RY+'" stroke="#2b8a3e" stroke-width="6"/><rect x="'+(RX-98)+'" y="'+(RY+28)+'" width="56" height="24" rx="5" fill="#343a40"/><text x="'+(RX-70)+'" y="'+(RY+45)+'" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">комутатор</text>'+
  '<line x1="'+RX+'" y1="'+RY+'" x2="500" y2="280" stroke="#ae3ec9" stroke-width="5"/><text x="496" y="270" text-anchor="end" font-size="11" font-weight="800" fill="#ae3ec9">оптика → спортзал 300 м</text><text x="360" y="285" font-size="20">📺</text><text x="384" y="282" font-size="10" fill="#868e96">DLNA</text>';
 if(D[3])s+='<text x="470" y="140" font-size="22">📶</text><text x="466" y="160" font-size="10" font-weight="800" fill="#2b8a3e" text-anchor="middle">точка доступу</text>';
 /* роутер з налаштуваннями учня */
 s+='<circle cx="'+RX+'" cy="'+RY+'" r="30" fill="var(--surface,#fff)" stroke="'+(D[1]?"#2b8a3e":"#adb5bd")+'" stroke-width="4"/><text x="'+RX+'" y="'+(RY+10)+'" text-anchor="middle" font-size="28">📡</text>';
 s+='<text x="'+RX+'" y="'+(RY-38)+'" text-anchor="middle" font-size="12" font-weight="800" fill="currentColor">'+esc(ssid?"«"+ssid+"»":"Wi‑Fi без назви")+'</text>';
 if(sec)s+='<text x="'+RX+'" y="'+(RY+48)+'" text-anchor="middle" font-size="12" font-weight="800" fill="'+(sec==="WPA3"?"#2b8a3e":"#e03131")+'">'+(sec==="WPA3"?"🔒 WPA3":"⚠ "+esc(sec))+'</text>';
 if(/Окрема/.test(guest))s+='<text x="'+(RX+40)+'" y="'+(RY-8)+'" font-size="11" font-weight="800" fill="#1c7ed6">🧳 гостьова</text>';
 DEV.forEach(function(d){var b=P[d[0]],on=b!=null;s+='<g opacity="'+(on?1:.3)+'"><text x="'+d[3]+'" y="'+(d[4]+8)+'" text-anchor="middle" font-size="24">'+d[1]+'</text><text x="'+d[3]+'" y="'+(d[4]+24)+'" text-anchor="middle" font-size="10" font-weight="700" fill="currentColor">'+d[2]+'</text>'+(D[3]&&on?'<text x="'+(d[3]+14)+'" y="'+(d[4]-8)+'" font-size="12">✅</text>':"")+'</g>'});
 s+='<text x="14" y="290" font-size="10" fill="#868e96">— кабель   - - Wi‑Fi   ··· Bluetooth   — USB</text></svg>';
 var n=D.filter(Boolean).length;
 return{html:s,cap:["Розклади пристрої — на схемі з'являться з'єднання.","Під'єднання є! Тепер налаштуй роутер: назва й захист з'являться на схемі.","Роутер захищено. Розшир мережу — додадуться комутатор, оптика й DLNA.","Залишилась діагностика — і мережа запрацює.","🛰️ Мережа Кібербази працює — це твоя схема!"][Math.min(4,n)],n:n,t:ST.length}};

/* ---------- помічники для макетів ---------- */
function frameB(url,body,ok){return'<div style="border:2px solid var(--line);border-radius:12px;overflow:hidden;background:var(--surface)"><div style="display:flex;gap:6px;align-items:center;padding:6px 10px;background:var(--bg);border-bottom:1px solid var(--line);font:600 12px var(--f-mono,monospace)"><span style="color:#ff6b6b">●</span><span style="color:#fcc419">●</span><span style="color:#51cf66">●</span><span style="flex:1;background:var(--surface);border:1px solid var(--line);border-radius:99px;padding:3px 10px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+(ok?"🔒 ":"")+esc(url)+'</span></div><div style="padding:10px">'+body+'</div></div>'}
function page(body,st){return'<div style="background:#fff;color:#1b1e28;border:1px solid #ced4da;border-radius:6px;box-shadow:0 4px 14px #0002;padding:12px 14px;'+(st||"")+'">'+body+'</div>'}
function ghost(t){return'<span style="color:#adb5bd">'+esc(t)+'</span>'}
function pill(t,c){return'<span style="display:inline-block;margin:2px;padding:3px 8px;border-radius:99px;background:'+(c||"#e7f5ff")+';color:#1b1e28;font:700 12px var(--f-body,system-ui)">'+esc(t)+'</span>'}
function NN(D){return D.filter(Boolean).length}
/* квест-кімната: літери ключа з етапів відкривають замок */
SCN.quest=function(D){var L=[],w="";ST.forEach(function(s,i){var m=(s.reward||"").match(/[:：]\s*(\S+)\s*$/);if(m)L.push({i:i,ch:m[1],t:s.title})});
 var h='<div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin:6px 0">'+L.map(function(o){return'<div style="width:58px;text-align:center"><div style="font-size:30px">'+(D[o.i]?"🔓":"🔒")+'</div><div style="height:46px;border-radius:10px;border:3px solid '+(D[o.i]?"#2b8a3e":"#adb5bd")+';display:grid;place-items:center;font:900 26px var(--f-display,system-ui);background:var(--surface)">'+(D[o.i]?esc(o.ch):"?")+'</div></div>'}).join("")+'</div>';
 var all=L.every(function(o){return D[o.i]}),fin=D[D.length-1];
 h+='<div style="text-align:center;font-size:44px">'+(fin?"🚪✨":"🚪")+'</div>';
 return{html:h,cap:fin?"Двері відчинено! Кодове слово: "+L.map(function(o){return o.ch}).join(""):all?"Усі літери зібрано — склади кодове слово.":"Кожен замок дає літеру ключа.",n:NN(D),t:ST.length}};
/* 7 кл, Р2 Т1: сайт-портфоліо Кібербази */
SCN.site7=function(D){var P=placed(0),F=["",fl(1,/шрифт/i,1),fl(1,/Назва сайту/,2),fl(1,/Фон|банер/i,3)],BIN=["Головна","Проєкти","Галерея","Контакти"],menu=D[3]?["Головна","Про нас","Проєкти","Галерея","Контакти"]:BIN;
 var name=(F[2]||"").trim()||"Мій сайт",classic=/Класичн/.test(F[1]||""),photo=/Власне фото/.test(F[3]||"");var font=classic?"Georgia,serif":"var(--f-body,system-ui)";
 var sect=BIN.map(function(b,bi){var it=Object.keys(P).filter(function(k){return P[k]===bi});return'<div style="border:1px dashed #ced4da;border-radius:8px;padding:6px 8px"><b style="font-size:12px;color:#5f3dc4">'+b+'</b><div style="font-size:12px">'+(it.length?it.map(function(x){return"• "+esc(x)}).join("<br>"):ghost("порожньо"))+'</div></div>'}).join("");
 var body='<div style="font-family:'+font+'">'+'<div style="height:70px;border-radius:8px;display:grid;place-items:center;color:#fff;font:800 20px '+font+';background:'+(photo?"linear-gradient(#0008,#0008),url(\'data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 4 2%22><text y=%221.6%22 font-size=%221.6%22>🎙️📷💻</text></svg>\') center/cover,#364fc7":"#364fc7")+'">'+esc(name)+'</div>'+
  '<div style="display:flex;gap:10px;flex-wrap:wrap;padding:6px 2px;font:700 12px var(--f-body,system-ui);color:#364fc7">'+menu.map(esc).join(" · ")+'</div><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:6px">'+sect+'</div>'+(D[2]?'<div style="margin-top:6px;display:grid;grid-template-columns:repeat(3,1fr);gap:4px">'+["🎙️ Подкаст","🎬 Фільм","🔬 День науки"].map(function(x){return'<div style="background:#f1f3f5;border-radius:6px;padding:8px;text-align:center;font-size:12px">'+x+'</div>'}).join("")+'</div>':"")+'</div>';
 return{html:frameB("sites.google.com/view/"+(name.toLowerCase().replace(/[^a-zа-яіїєґ0-9]+/gi,"-")||"site"),body,D[3]),cap:["Розклади вміст — сторінки сайту наповняться.","Сторінки є. Налаштуй стиль: назва й тема з'являться на сайті.","Додай рішення дизайнера — з'явиться сітка проєктів.","Впорядкуй меню.","🎨 Твій сайт-портфоліо готовий!"][Math.min(4,NN(D))],n:NN(D),t:ST.length}};
/* 7 кл, Р2 Т2: реліз сайту */
SCN.release7=function(D){var F=[fl(1,/адреса/i,0),fl(1,/Доступ/,1),fl(1,/редагувати/,2)],url=(F[0]||"").trim()||"…";
 var body='<div style="display:grid;gap:6px">'+(D[1]?'<div style="background:#d3f9d8;color:#1b4332;border-radius:8px;padding:8px;font-weight:800">🌍 Опубліковано! Доступ: '+esc(F[1]||"")+' · редагують: '+esc(F[2]||"")+'</div>':'<div style="background:#fff3bf;color:#5c3c00;border-radius:8px;padding:8px;font-weight:800">🛠 Чернетка — ще не опубліковано</div>')+
  '<div style="font-size:13px">'+["Посилання перевірено","Мобільний вигляд перевірено","Особистих даних немає","Права на фото є"].map(function(x){return(D[0]?"✅ ":"⬜ ")+x}).join("<br>")+'</div>'+(D[2]?'<div style="font-weight:800;color:#5f3dc4">🏅 Розділ 1 повторено</div>':"")+'</div>';
 return{html:frameB("sites.google.com/view/"+url,body,D[1]),cap:D[1]?"Сайт у мережі за твоєю адресою!":"Пройди чекліст і опублікуй — адреса з'явиться в рядку браузера.",n:NN(D),t:ST.length}};
/* 7 кл, Р3 Т1: верстальня — лист директорці з параметрами учня */
SCN.doc7a=function(D){var F=[fl(1,/^Шрифт/,0),fl(1,/Розмір/,1),fl(1,/Вирівнювання/,2),fl(1,/інтервал/,3),fl(1,/відступ/,4)];var fam=/Times/.test(F[0]||"")?"'Times New Roman',serif":/Comic/.test(F[0]||"")?"'Comic Sans MS',cursive":F[0]?"Arial,sans-serif":"inherit",sz=parseInt(F[1])||12,al=/ширин/.test(F[2]||"")?"justify":/центр/i.test(F[2]||"")?"center":/прав/i.test(F[2]||"")?"right":"left",lh=parseFloat(String(F[3]||"1").replace(",","."))||1,ind=String(F[4]||"0").replace(",",".");
 var letter=page('<div style="text-align:right;font-size:11px">Директорці ліцею<br>від медіацентру «Кібербаза»</div><div style="text-align:center;font-weight:700;margin:8px 0">ЛИСТ</div><p style="margin:0;font-family:'+fam+';font-size:'+Math.round(sz*0.85)+'px;text-align:'+al+';line-height:'+lh+';text-indent:'+(parseFloat(ind)||0)+'cm">'+(D[3]?"Шановна Ольго Петрівно! ":"")+'Просимо дозволити провести в медіацентрі «Кібербаза» День відкритих дверей для учнів 5–6 класів. Учасники гуртка підготують екскурсію, подкаст і виставку робіт.</p>',"max-width:420px;margin:auto");
 var docs='<div style="display:flex;gap:8px;justify-content:center;margin-top:8px">'+[["📰","Афіша",D[0]],["🗞️","Бюлетень",D[2]],["✉️","Лист",D[1]]].map(function(d){return'<div style="text-align:center;font:700 12px var(--f-body,system-ui);opacity:'+(d[2]?1:.35)+'"><div style="font-size:26px">'+d[0]+'</div>'+d[1]+(d[2]?" ✓":"")+'</div>'}).join("")+'</div>';
 return{html:letter+docs,cap:D[1]?"Лист зверстано саме тими параметрами, які ти обрав(-ла).":"Обирай шрифт, розмір, інтервал — лист одразу зміниться.",n:NN(D),t:ST.length}};
/* 7 кл, Р3 Т2: бюлетень з колонтитулами */
SCN.doc7b=function(D){var F=fields(0),L1=(F[0]||"").trim(),C=F[1]||"",R1=(F[2]||"").trim(),auto=/Оновлювати/.test(C);
 var pg=function(n,title){var sp='<span style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-align:';var hd=(D[1]&&n===1)?"":'<div style="display:flex;gap:3px;font-size:9px;color:#495057;border-bottom:1px solid #dee2e6;padding-bottom:3px">'+sp+'left">'+(L1?esc(L1):ghost("ліворуч"))+'</span>'+sp+'center">'+(C?(auto?"05.12.2026":esc(C)):ghost("центр"))+'</span>'+sp+'right">'+(R1?esc(R1):ghost("праворуч"))+'</span></div>';
  var num=D[2]?(n===1&&D[1]?"":"-"+n+"-"):"";return'<div style="background:#fff;color:#1b1e28;border:1px solid #ced4da;border-radius:4px;width:150px;height:170px;padding:6px;display:flex;flex-direction:column;box-shadow:0 3px 8px #0002">'+hd+'<div style="flex:1;display:grid;place-items:center;font:800 '+(n===1?14:11)+'px var(--f-display,system-ui);text-align:center">'+title+'</div><div style="text-align:'+(D[1]?(n%2?"right":"left"):"center")+';font-size:10px">'+num+'</div></div>'};
 var h='<div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">'+pg(1,"📰 Бюлетень Кібербази")+pg(2,"Новини гуртка")+pg(3,"Фото тижня")+'</div>';
 return{html:h,cap:D[3]?"📰 Бюлетень готовий до друку!":"Колонтитули й номери з'являються так, як ти їх налаштовуєш.",n:NN(D),t:ST.length}};
/* 7 кл, Р3 Т4: злиття — персональні запрошення */
SCN.merge7=function(D){var G=[["Олена","Коваль"],["Тарас","Мельник"],["Іра","Бойко"]];
 var tpl=function(g){return page('<div style="font-size:11px;color:#868e96">'+(D[2]&&g?esc(g[0]+" "+g[1])+", вул. Шкільна":"«Ім'я» «Прізвище» «Адреса»")+'</div><div style="font:800 13px var(--f-display,system-ui);margin:6px 0">🎄 Запрошення</div><div style="font-size:12px">Шановний/-а <b>'+(g?esc(g[0]):"«Ім'я»")+'</b>, запрошуємо на новорічну вечірку Кібербази!</div>',"width:170px;padding:8px")};
 var h;if(D[3])h='<div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center">'+G.map(tpl).join("")+'<div style="display:grid;place-items:center;font:800 16px var(--f-display,system-ui);width:80px">+26 ✉️</div></div>';
 else h='<div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;align-items:flex-start">'+tpl(null)+(D[1]?'<table style="border-collapse:collapse;font-size:11px;background:var(--surface)">'+[["Ім'я","Прізвище","Адреса"]].concat(G).map(function(r,i){return"<tr>"+r.concat(i?["вул. Шкільна"]:[]).slice(0,3).map(function(c){return'<td style="border:1px solid var(--line);padding:3px 6px'+(i?"":";font-weight:800")+'">'+esc(c)+"</td>"}).join("")+"</tr>"}).join("")+"</table>":"")+'</div>';
 return{html:h,cap:D[3]?"✉️ 29 персональних запрошень — одним натисканням!":["Майстер злиття: обери тип документа.","Склади список гостей — він з'явиться поруч.","Встав поля — шаблон почне підставляти імена.","Заверши злиття — і отримаєш стос запрошень."][Math.min(3,NN(D))],n:NN(D),t:ST.length}};
/* 7 кл, Р1 Т3: черговий адмін — планшет класу й браузер */
SCN.admin7=function(D){var P=placed(3),F=[fl(2,/Після запуску/,0),fl(2,/Безпечний/,1),fl(2,/завантажень/,2),fl(2,/Розширення|правопис/i,3)],B=["Освіта","Продуктивність","Подорожі й карти","Новини й мультимедіа"],IC={"Словник англійської":"📖","Тренажер з математики":"➗","Календар із нагадуваннями":"📅","Нотатки та списки справ":"📝","Навігатор маршрутів":"🧭","Пошук готелів":"🏨","Подкасти":"🎧","Стрічка новин":"📰"};
 var tab='<div style="background:#1b1e28;border-radius:18px;padding:10px;width:250px"><div style="background:linear-gradient(135deg,#4dabf7,#9775fa);border-radius:10px;padding:8px;display:grid;grid-template-columns:1fr 1fr;gap:6px">'+B.map(function(b,bi){var it=Object.keys(P).filter(function(k){return P[k]===bi});return'<div style="background:#ffffff55;border-radius:10px;padding:5px;min-height:56px"><div style="font-size:18px;letter-spacing:2px">'+(it.map(function(k){return IC[k]||"▫️"}).join("")||"&nbsp;")+'</div><div style="font:800 10px var(--f-body,system-ui);color:#fff">'+b+'</div></div>'}).join("")+'</div></div>';
 var br=frameB(F[0]&&/школ/i.test(F[0])?"school.edu.ua":"новa вкладка",'<div style="font-size:12px;display:grid;gap:3px">'+[["🏠 Після запуску",F[0]],["🛡 Безпечний перегляд",F[1]],["📥 Завантаження",F[2]],["🧩 Правопис",F[3]]].map(function(r){return"<div>"+r[0]+": <b>"+(r[1]?esc(r[1]):ghost("—"))+"</b></div>"}).join("")+'</div>',D[2]);
 var tk='<div style="font-size:12px;font-weight:700">🎫 Тікети: '+(D[0]?"ОС порадив ✓ ":"")+(D[1]?"програму встановив ✓ ":"")+(D[2]?"браузер ✓ ":"")+(D[3]?"планшет ✓":"")+'</div>';
 return{html:'<div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;align-items:flex-start">'+tab+'<div style="flex:1;min-width:220px">'+br+'</div></div>'+tk,cap:D[3]?"🎧 Усі тікети закрито — планшет і браузери налаштовано твоїми руками.":"Твої налаштування одразу видно на планшеті й у браузері.",n:NN(D),t:ST.length}};
/* 7 кл, Р1 Т4: центр кібербезпеки */
SCN.soc7=function(D){var P=placed(0),B=["Вірус","Хробак","Програма-вимагач","Спам / фішинг"],IC=["🦠","🪱","💀","🎣"];
 var h='<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px">'+B.map(function(b,bi){var n=Object.keys(P).filter(function(k){return P[k]===bi}).length;return'<div style="background:#14171f;color:#d7dae0;border-radius:10px;padding:8px;text-align:center"><div style="font-size:24px">'+IC[bi]+'</div><div style="font:800 11px var(--f-body,system-ui)">'+b+'</div><div style="font:900 20px var(--f-display,system-ui);color:'+(n?"#69db7c":"#495057")+'">'+n+'</div><div style="font-size:10px">'+(n?"нейтралізовано":"—")+'</div></div>'}).join("")+'</div>';
 h+='<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:8px;font-size:12px;font-weight:700"><span>👤 Облікові записи: '+(D[1]?"стандартні для учнів ✓":"⏳")+'</span><span>📲 Дозволи фоторедактора: '+(D[2]?"лише фото й камера ✓":"⏳")+'</span><span>🧠 Рішення: '+(D[3]?"прийнято ✓":"⏳")+'</span></div>';
 var sh=NN(D);h='<div style="text-align:center;font-size:40px">'+(sh===ST.length?"🛡️":"🏢")+'</div><div style="height:10px;border-radius:99px;background:#ffe3e3;overflow:hidden;margin-bottom:8px"><i style="display:block;height:100%;width:'+(100*sh/ST.length)+'%;background:#2b8a3e"></i></div>'+h;
 return{html:h,cap:sh===ST.length?"🛡️ Кібербаза під захистом — рівень загрози: низький.":"Рівень захисту Кібербази росте з кожним рішенням.",n:sh,t:ST.length}};
/* 7 кл, Р1 Т5: онлайн-зустріч */
SCN.meet7=function(D){var F=[fl(0,/Кому/,0),fl(0,/команди/,1),fl(0,/батьків/,2)],ppl=["Ти","Аліна","Богдан","Віра","Гліб","Дарина"];
 var doc=page('<b>📄 План зустрічі</b><div style="font-size:11px;margin-top:4px">👥 '+(F[0]?esc(F[0]):ghost("доступ"))+' · команда: '+(F[1]?esc(F[1]):ghost("—"))+' · батьки: '+(F[2]?esc(F[2]):ghost("—"))+'</div>',"padding:8px");
 var tiles='<div style="background:#1b1e28;border-radius:12px;padding:8px;display:grid;grid-template-columns:repeat(3,1fr);gap:5px">'+ppl.map(function(p,i){var on=D[1]||i===0;return'<div style="background:'+(on?"#343a40":"#212529")+';border-radius:8px;height:52px;display:grid;place-items:center;color:#fff;font:700 11px var(--f-body,system-ui)">'+(on?(i?"🙂":"🧑‍💻")+"<br>"+p:"…")+'</div>'}).join("")+'</div><div style="text-align:center;color:'+(D[1]?"#e03131":"#868e96")+';font:800 12px var(--f-body,system-ui);margin-top:4px">'+(D[1]?"● ЕФІР · екран демонструється":"очікування учасників")+'</div>';
 return{html:'<div style="display:grid;gap:8px">'+doc+tiles+'</div>',cap:D[2]?"🎥 Ефір вдався — зустріч проведено!":"Доступ до документа й учасники зустрічі з'являються наживо.",n:NN(D),t:ST.length}};
var REG={StakgYdFDukqyRr92hdEip:"net7",DR36AkuLTiPn18UNnDrivH:"pyComposite",PbuuPevSDZaCGdz72RngUV:"site7",LcyXWhqQ2vGRSqowYChGQv:"release7",YMB5r73g3wMnJdfmDgbbmm:"doc7a","9Jt7qGReEZDJBU4Js57k2A":"doc7b","1j6fFCZeqeUcP6ZK5fuLVi":"merge7",PuCU88mVk9vHEzbzwNVRRB:"admin7","3iyhWRiGcEuZH4Uk1WkhMj":"soc7",YZXjRzjKEMWvVrq49qu4rM:"meet7"};
var key=REG[lid]||(ST.some(function(s){return s.target&&s.target.ops})?"pyGallery":ST.filter(function(s){return/Літера/.test(s.reward||"")}).length>=2?"quest":null);
if(!key)return;
/* ---------- панель ---------- */
var st=document.createElement("style");st.textContent="#resPanel{border:3px solid #fab005!important}#resPanel .rh{display:flex;justify-content:space-between;align-items:center;gap:8px}#resPanel .rh b{font:800 17px var(--f-display,system-ui)}#resPanel .rb{height:8px;border-radius:99px;background:var(--line);overflow:hidden}#resPanel .rb i{display:block;height:100%;background:#fab005;transition:width .4s}#resPanel .rc{font:700 14px var(--f-body,system-ui)}#resPanel.pop{animation:rpop .7s}@keyframes rpop{40%{transform:scale(1.02);box-shadow:0 0 0 8px #fab00555}}";document.head.appendChild(st);
var P=document.createElement("div");P.className="card";P.id="resPanel";root.parentNode.insertBefore(P,root);
var last=-1,timer=null;
function paint(){var D=done(),r=SCN[key](D);
 P.innerHTML='<div class="rh"><b>🏆 Твій результат</b><span class="rc">'+r.n+" / "+r.t+'</span></div><div class="rb"><i style="width:'+(100*r.n/Math.max(1,r.t))+'%"></i></div>'+r.html+'<div class="rc">'+r.cap+'</div>'+(r.png&&r.n===r.t?'<button type="button" class="btn ghost" id="resDl">⬇ Зберегти зображення</button>':"");
 var dl=document.getElementById("resDl");if(dl)dl.onclick=function(){var a=document.createElement("a");a.href=r.png.toDataURL("image/png");a.download="emblema.png";a.click()};
 if(last>=0&&r.n>last){P.classList.remove("pop");void P.offsetWidth;P.classList.add("pop")}last=r.n}
var orig=LS.api.report;LS.api.report=function(){var x=orig.apply(LS.api,arguments);clearTimeout(timer);timer=setTimeout(paint,250);return x};
new MutationObserver(function(){clearTimeout(timer);timer=setTimeout(paint,300)}).observe(root,{subtree:true,childList:true});
root.addEventListener("input",function(){clearTimeout(timer);timer=setTimeout(paint,300)});root.addEventListener("change",function(){clearTimeout(timer);timer=setTimeout(paint,200)});
paint();
})();
