/* 🏆 Трофеї: легендарні предмети в «Мою скриню» за повне проходження середовища чи гри.
   Власні малюнки urokinfo (SVG), без чужих персонажів і брендів. Усе лише в браузері учня.
   TROF.list — усі трофеї; TROF.award(key) — видати (раз), святкове вікно; TROF.svg(key) — малюнок; TROF.watch() — ігри, що самі зберігають прогрес */
(function(){if(window.TROF)return;
var O='stroke="#1b1e28" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"';
function W(defs,body){return'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width="512" height="512"><defs>'+defs+'<radialGradient id="gl"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>'+body+'</svg>'}
function lg(id,a,b,c,x2,y2){return'<linearGradient id="'+id+'" x1="0" y1="0" x2="'+(x2||0)+'" y2="'+(y2==null?1:y2)+'"><stop offset="0" stop-color="'+a+'"/>'+(c?'<stop offset=".5" stop-color="'+b+'"/><stop offset="1" stop-color="'+c+'"/>':'<stop offset="1" stop-color="'+b+'"/>')+'</linearGradient>'}
function spark(x,y,s,c){return'<path d="M'+x+' '+(y-s)+'Q'+(x+s*.18)+' '+(y-s*.18)+' '+(x+s)+' '+y+'Q'+(x+s*.18)+' '+(y+s*.18)+' '+x+' '+(y+s)+'Q'+(x-s*.18)+' '+(y+s*.18)+' '+(x-s)+' '+y+'Q'+(x-s*.18)+' '+(y-s*.18)+' '+x+' '+(y-s)+'Z" fill="'+(c||"#fff")+'"/>'}
var ART={
mic:W(lg("m1","#ff8de1","#b15cff","#5b3cc4")+lg("m2","#3a3f55","#12141b")+lg("m3","#00f5d4","#ff4ecd","#ffd43b",1,0),
 '<circle cx="128" cy="128" r="112" fill="url(#gl)" opacity=".35"/><path d="M96 238h64" '+O+' fill="none"/><path d="M128 238v-30" '+O+' fill="none"/>'+
 '<path d="M104 128h48l-8 82h-32z" fill="url(#m2)" '+O+'/><rect x="104" y="150" width="48" height="10" fill="url(#m3)"/><rect x="110" y="176" width="36" height="8" rx="4" fill="url(#m3)" opacity=".8"/>'+
 '<rect x="92" y="118" width="72" height="20" rx="8" fill="#c9cede" '+O+'/>'+
 '<circle cx="128" cy="74" r="54" fill="url(#m1)" '+O+'/><g stroke="#fff" stroke-opacity=".55" stroke-width="3" fill="none"><path d="M78 60h100M76 76h104M80 92h96M128 22v104M104 26c-10 30-10 66 0 98M152 26c10 30 10 66 0 98"/></g>'+
 '<ellipse cx="106" cy="52" rx="14" ry="9" fill="#fff" opacity=".7" transform="rotate(-30 106 52)"/><circle cx="128" cy="74" r="66" fill="none" stroke="#00f5d4" stroke-width="5" stroke-dasharray="10 12" opacity=".85"/>'+spark(206,40,14,"#ffd43b")+spark(46,150,10,"#00f5d4")+spark(204,170,9)),
pero:W(lg("p1","#fff3a0","#ff9f1c","#e63946",1,1)+lg("p2","#ffe066","#d9480f"),
 '<circle cx="128" cy="128" r="110" fill="url(#gl)" opacity=".35"/><path d="M60 214Q120 168 196 34" fill="none" stroke="#5c3b00" stroke-width="8" stroke-linecap="round"/>'+
 '<path d="M196 30C232 70 206 132 160 160l-16 6 8-16-24 12 8-18-26 12 10-20-22 8 12-18C120 102 150 50 196 30z" fill="url(#p1)" '+O+'/>'+
 '<path d="M196 30C170 80 140 130 92 176" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="5" stroke-linecap="round"/>'+
 '<g stroke="#fff" stroke-opacity=".55" stroke-width="3" fill="none"><path d="M180 64l26 6M168 86l30 10M154 108l30 14M140 128l26 14M178 58l-22-12M162 84l-28-10M148 106l-26-6"/></g>'+
 '<path d="M60 214l-10 16" '+O+' fill="none"/><path d="M48 232q-6 4-2 8" stroke="#3a3f55" stroke-width="4" fill="none"/>'+spark(210,140,12,"#ffd43b")+spark(70,90,9,"#ff9f1c")+spark(120,210,8,"#ffe066")),
kryst:W(lg("k1","#c5f6fa","#22b8cf","#0b7285",1,1)+lg("k2","#e3fafc","#66d9e8")+lg("k3","#3bc9db","#1098ad"),
 '<circle cx="128" cy="128" r="112" fill="url(#gl)" opacity=".5"/><path d="M128 18l64 62-64 158-64-158z" fill="url(#k1)" '+O+'/>'+
 '<path d="M128 18l-22 62h44z" fill="url(#k2)"/><path d="M64 80h42l22 158z" fill="url(#k3)" opacity=".9"/><path d="M150 80h42l-64 158z" fill="#0c8599" opacity=".75"/>'+
 '<path d="M64 80h128M106 80l22 158 22-158M106 80l22-62 22 62" fill="none" stroke="#1b1e28" stroke-width="3" opacity=".6"/>'+
 '<text x="128" y="132" text-anchor="middle" font-family="monospace" font-weight="700" font-size="20" fill="#fff" opacity=".85">1011</text><text x="128" y="156" text-anchor="middle" font-family="monospace" font-weight="700" font-size="16" fill="#fff" opacity=".6">010</text>'+
 '<path d="M100 40l-12 32" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".8"/>'+spark(206,46,14)+spark(52,170,11,"#c5f6fa")+spark(200,196,9,"#66d9e8")),
penzel:W(lg("b1","#ffc078","#a05a2c")+lg("b2","#e9ecef","#868e96")+'<linearGradient id="b3" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ff6b6b"/><stop offset=".2" stop-color="#ffa94d"/><stop offset=".4" stop-color="#ffe066"/><stop offset=".6" stop-color="#69db7c"/><stop offset=".8" stop-color="#4dabf7"/><stop offset="1" stop-color="#b197fc"/></linearGradient>',
 '<circle cx="128" cy="128" r="110" fill="url(#gl)" opacity=".35"/><path d="M24 196C60 150 110 210 150 150" fill="none" stroke="url(#b3)" stroke-width="26" stroke-linecap="round"/>'+
 '<path d="M24 196C60 150 110 210 150 150" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="6" stroke-linecap="round"/>'+
 '<g transform="rotate(40 160 110)"><rect x="146" y="10" width="28" height="104" rx="14" fill="url(#b1)" '+O+'/><path d="M152 24v76" stroke="#fff" stroke-opacity=".5" stroke-width="5" stroke-linecap="round"/>'+
 '<rect x="142" y="110" width="36" height="30" rx="4" fill="url(#b2)" '+O+'/><path d="M142 140h36l-6 38q-12 16-24 0z" fill="url(#b3)" '+O+'/></g>'+spark(210,200,13,"#ffe066")+spark(60,60,10,"#b197fc")+spark(222,72,9,"#69db7c")),
navush:W(lg("n1","#ff4ecd","#7048e8","#00f5d4",1,0)+lg("n2","#4c4f63","#1b1e28")+lg("n3","#ffd6f5","#ff8de1"),
 '<circle cx="128" cy="128" r="112" fill="url(#gl)" opacity=".3"/><path d="M48 150V122a80 80 0 0 1 160 0v28" fill="none" stroke="#1b1e28" stroke-width="26" stroke-linecap="round"/><path d="M48 150V122a80 80 0 0 1 160 0v28" fill="none" stroke="url(#n1)" stroke-width="14" stroke-linecap="round"/>'+
 '<path d="M66 82L58 30l42 30z" fill="url(#n1)" '+O+'/><path d="M70 70l-4-24 18 14z" fill="url(#n3)"/><path d="M190 82l8-52-42 30z" fill="url(#n1)" '+O+'/><path d="M186 70l4-24-18 14z" fill="url(#n3)"/>'+
 '<rect x="22" y="130" width="54" height="80" rx="24" fill="url(#n2)" '+O+'/><rect x="180" y="130" width="54" height="80" rx="24" fill="url(#n2)" '+O+'/>'+
 '<rect x="32" y="142" width="34" height="56" rx="16" fill="none" stroke="url(#n1)" stroke-width="6"/><rect x="190" y="142" width="34" height="56" rx="16" fill="none" stroke="url(#n1)" stroke-width="6"/>'+
 '<path d="M54 198q20 34 54 30" fill="none" stroke="#1b1e28" stroke-width="7" stroke-linecap="round"/><circle cx="112" cy="228" r="9" fill="#3a3f55" stroke="#1b1e28" stroke-width="4"/>'+
 '<path d="M118 120l-10 10 10 10M138 120l10 10-10 10" stroke="#00f5d4" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'+spark(128,60,12,"#ffd43b")+spark(220,40,9,"#00f5d4")),
korona:W(lg("c1","#fff3bf","#ffd43b","#e8a400")+lg("c2","#ffe066","#c98a00"),
 '<circle cx="128" cy="128" r="116" fill="url(#gl)" opacity=".55"/><path d="M36 190L28 76l52 42 48-78 48 78 52-42-8 114z" fill="url(#c1)" '+O+'/>'+
 '<rect x="36" y="186" width="184" height="34" rx="8" fill="url(#c2)" '+O+'/>'+
 '<g stroke="#1b1e28" stroke-width="4"><rect x="114" y="120" width="28" height="28" fill="#7048e8" transform="rotate(45 128 134)"/><rect x="62" y="194" width="18" height="18" fill="#ff6b6b"/><rect x="119" y="194" width="18" height="18" fill="#22b8cf"/><rect x="176" y="194" width="18" height="18" fill="#51cf66"/></g>'+
 '<circle cx="28" cy="72" r="11" fill="#ff6b6b" '+O+'/><circle cx="128" cy="36" r="12" fill="#b197fc" '+O+'/><circle cx="228" cy="72" r="11" fill="#22b8cf" '+O+'/>'+
 '<path d="M60 172L56 110M196 172l4-62" stroke="#fff" stroke-opacity=".7" stroke-width="6" stroke-linecap="round"/><path d="M120 128l8-8" stroke="#fff" stroke-width="4"/>'+spark(214,140,14)+spark(46,140,10)+spark(176,40,9,"#fff3bf")),
shchyt:W(lg("s1","#74c0fc","#1c7ed6","#1b3a8a")+lg("s2","#00f5d4","#4dabf7")+lg("s3","#ffe066","#f59f00"),
 '<circle cx="128" cy="128" r="114" fill="url(#gl)" opacity=".4"/><path d="M128 18l90 30v66c0 62-40 102-90 126-50-24-90-64-90-126V48z" fill="url(#s1)" '+O+'/>'+
 '<path d="M128 36l72 24v54c0 50-32 84-72 104-40-20-72-54-72-104V60z" fill="none" stroke="#a5d8ff" stroke-width="4" opacity=".7"/>'+
 '<g stroke="url(#s2)" stroke-width="4" fill="none" stroke-linecap="round"><path d="M64 84h26l12 14M192 84h-26l-12 14M70 150h24l10-12M186 150h-24l-10-12M128 196v-24"/></g><g fill="#00f5d4"><circle cx="64" cy="84" r="5"/><circle cx="192" cy="84" r="5"/><circle cx="70" cy="150" r="5"/><circle cx="186" cy="150" r="5"/><circle cx="128" cy="198" r="5"/></g>'+
 '<path d="M108 112v-14a20 20 0 0 1 40 0v14" fill="none" stroke="#1b1e28" stroke-width="16"/><path d="M108 112v-14a20 20 0 0 1 40 0v14" fill="none" stroke="#dee2e6" stroke-width="8"/>'+
 '<rect x="96" y="110" width="64" height="52" rx="10" fill="url(#s3)" '+O+'/><circle cx="128" cy="130" r="7" fill="#1b1e28"/><path d="M128 134v14" stroke="#1b1e28" stroke-width="6" stroke-linecap="round"/>'+
 '<path d="M66 60c20-8 40-12 62-14" stroke="#fff" stroke-opacity=".7" stroke-width="6" stroke-linecap="round" fill="none"/>'+spark(222,34,12)+spark(34,196,9,"#00f5d4")),
rybka:W(lg("r1","#fff3bf","#ffc94d","#f08c00")+lg("r2","#ffd43b","#e8590c",0,0),
 '<circle cx="128" cy="128" r="112" fill="url(#gl)" opacity=".4"/><path d="M186 128l50-46-6 46 6 46z" fill="url(#r2)" '+O+'/>'+
 '<path d="M106 76l26-30 24 36z" fill="url(#r2)" '+O+'/><path d="M112 176l14 28 22-30z" fill="url(#r2)" '+O+'/>'+
 '<path d="M20 128c30-56 110-70 170 0-60 70-140 56-170 0z" fill="url(#r1)" '+O+'/>'+
 '<g fill="none" stroke="#e8590c" stroke-width="3" opacity=".55"><path d="M96 104q10 10 0 24q10 10 0 24M120 98q10 12 0 30q10 12 0 30M144 102q10 12 0 26q10 12 0 26M166 110q8 10 0 18q8 10 0 18"/></g>'+
 '<path d="M76 116q6 12 0 24" fill="none" stroke="#1b1e28" stroke-width="4" stroke-linecap="round"/><circle cx="54" cy="118" r="12" fill="#fff" stroke="#1b1e28" stroke-width="4"/><circle cx="57" cy="118" r="6" fill="#1b1e28"/><circle cx="59" cy="115" r="2.5" fill="#fff"/>'+
 '<path d="M32 138q8 4 14 0" fill="none" stroke="#1b1e28" stroke-width="4" stroke-linecap="round"/><path d="M80 96q40-18 80-4" stroke="#fff" stroke-opacity=".75" stroke-width="6" stroke-linecap="round" fill="none"/>'+
 '<circle cx="18" cy="92" r="7" fill="none" stroke="#74c0fc" stroke-width="4"/><circle cx="30" cy="66" r="5" fill="none" stroke="#74c0fc" stroke-width="3"/>'+spark(210,48,13)+spark(200,208,10,"#ffe066")),
kapibara:W(lg("y1","#d8a06a","#a0663a")+lg("y2","#ffa94d","#f76707")+lg("y3","#c08457","#8a5530"),
 '<circle cx="128" cy="134" r="110" fill="url(#gl)" opacity=".35"/><ellipse cx="128" cy="238" rx="80" ry="10" fill="#1b1e28" opacity=".15"/>'+
 '<path d="M44 230c-14-60 4-128 84-130 80 2 98 70 84 130z" fill="url(#y1)" '+O+'/>'+
 '<path d="M62 110c0-40 30-62 66-62s66 22 66 62c0 34-28 52-66 52s-66-18-66-52z" fill="url(#y1)" '+O+'/>'+
 '<ellipse cx="80" cy="60" rx="12" ry="10" fill="url(#y3)" '+O+'/><ellipse cx="176" cy="60" rx="12" ry="10" fill="url(#y3)" '+O+'/>'+
 '<path d="M94 124c0-16 68-16 68 0 0 20-68 20-68 0z" fill="url(#y3)" stroke="#1b1e28" stroke-width="4"/><ellipse cx="114" cy="114" rx="4" ry="3" fill="#1b1e28"/><ellipse cx="142" cy="114" rx="4" ry="3" fill="#1b1e28"/><path d="M118 132q10 6 20 0" fill="none" stroke="#1b1e28" stroke-width="4" stroke-linecap="round"/>'+
 '<path d="M92 96q9-9 18 0M146 96q9-9 18 0" fill="none" stroke="#1b1e28" stroke-width="5" stroke-linecap="round"/><ellipse cx="82" cy="120" rx="9" ry="6" fill="#ff8787" opacity=".55"/><ellipse cx="174" cy="120" rx="9" ry="6" fill="#ff8787" opacity=".55"/>'+
 '<circle cx="128" cy="32" r="22" fill="url(#y2)" '+O+'/><path d="M128 10q6-10 18-8-4 12-18 8z" fill="#51cf66" stroke="#1b1e28" stroke-width="4"/><ellipse cx="120" cy="26" rx="6" ry="4" fill="#fff" opacity=".6"/>'+
 '<path d="M80 196q48 20 96 0" fill="none" stroke="#8a5530" stroke-width="5" stroke-linecap="round" opacity=".6"/>'+spark(218,40,12,"#ffd43b")+spark(36,90,9)),
sholom:W(lg("h1","#ff6b6b","#e03131","#a61e4d")+lg("h2","#4dabf7","#1864ab")+lg("h3","#fff","#ced4da"),
 '<circle cx="128" cy="128" r="112" fill="url(#gl)" opacity=".35"/><path d="M40 156c-6-70 40-118 100-118 58 0 92 44 90 104l-8 52H62z" fill="url(#h1)" '+O+'/>'+
 '<path d="M150 40c30 4 60 22 72 58" fill="none" stroke="#fff" stroke-width="14" stroke-linecap="round"/><path d="M118 40c-30 10-56 36-64 80" fill="none" stroke="url(#h3)" stroke-width="10" stroke-linecap="round" opacity=".9"/>'+
 '<path d="M14 98c40-20 90-28 140-18l-6 20C100 94 60 100 22 116z" fill="url(#h2)" '+O+'/>'+
 '<path d="M80 122h120c12 0 18 10 16 22l-6 24c-2 10-10 14-18 14H92c-10 0-16-6-16-16v-28c0-10 0-16 4-16z" fill="#1b1e28"/><path d="M90 132h104c8 0 10 6 9 12l-4 14c-1 6-6 9-11 9H98c-6 0-9-4-9-10v-18c0-5 0-7 1-7z" fill="url(#h2)"/><path d="M100 140h60" stroke="#fff" stroke-opacity=".75" stroke-width="5" stroke-linecap="round"/>'+
 '<path d="M62 194h146v24H62z" fill="#3a3f55" '+O+'/><g fill="#ffd43b"><rect x="78" y="200" width="12" height="12"/><rect x="102" y="200" width="12" height="12"/><rect x="126" y="200" width="12" height="12"/><rect x="150" y="200" width="12" height="12"/><rect x="174" y="200" width="12" height="12"/></g>'+
 '<circle cx="190" cy="94" r="20" fill="#fff" stroke="#1b1e28" stroke-width="4"/><text x="190" y="102" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="24" fill="#e03131">1</text>'+spark(226,36,12,"#ffd43b")+spark(30,200,9))};
var L=[
 {k:"prezentatsiia",a:"mic",n:"Неоновий мікрофон",env:"ПрезентаціяЛаб",how:"Виконай усі завдання будь-якого набору й здай роботу"},
 {k:"dokument",a:"pero",n:"Перо фенікса",env:"ДокументЛаб",how:"Виконай усі завдання будь-якого набору й здай роботу"},
 {k:"tablytsi",a:"kryst",n:"Кристал даних",env:"Таблиці",how:"Виконай усі завдання будь-якого набору й здай роботу"},
 {k:"dyzain",a:"penzel",n:"Веселковий пензель",env:"ДизайнЛаб",how:"Виконай усі завдання будь-якого набору й здай роботу"},
 {k:"kodstudiia",a:"navush",n:"Котячі RGB-навушники",env:"КодСтудія",how:"Виконай усі завдання будь-якого набору й здай роботу"},
 {k:"dvobii",a:"korona",n:"Корона Семестрона",env:"Інфо-двобій",how:"Підкори Вежу: переможи боса Семестрона"},
 {k:"fortetsia",a:"shchyt",n:"Кібер-щит",env:"Кібер-фортеця",how:"Пройди всі 11 рівнів фортеці для свого класу"},
 {k:"rybalka",a:"rybka",n:"Золота рибка",env:"Рибалка",how:"Злови велику рибу-боса"},
 {k:"ferma",a:"kapibara",n:"Капібара-талісман",env:"Цифрова ферма",how:"Пройди всі 7 місій ферми для свого класу"},
 {k:"fririder",a:"sholom",n:"Шолом фрірайдера",env:"Фрірайдер",how:"Пройди всі траси"}];
var TROF={list:L,by:function(k){return L.filter(function(t){return t.k===k})[0]||null},
 svg:function(k){var t=TROF.by(k);return t?ART[t.a]:""},
 url:function(k){return"data:image/svg+xml;charset=utf-8,"+encodeURIComponent(TROF.svg(k))}};
function got(){try{return JSON.parse(localStorage.getItem("trofei")||"{}")||{}}catch(e){return{}}}
TROF.got=got;
function needSkr(){return window.SKR?Promise.resolve():new Promise(function(res,rej){var s=document.createElement("script");s.src="/site/skrynia.js";s.onload=res;s.onerror=rej;document.head.appendChild(s)})}
function png(k){return new Promise(function(res,rej){var i=new Image();i.onload=function(){var c=document.createElement("canvas");c.width=c.height=512;c.getContext("2d").drawImage(i,0,0,512,512);res(c)};i.onerror=rej;i.src=TROF.url(k)})}
function css(){if(document.getElementById("trofCss"))return;var s=document.createElement("style");s.id="trofCss";s.textContent=
".trof-w{position:fixed;inset:0;z-index:2147483001;display:grid;place-items:center;background:rgba(18,14,40,.72);font:16px/1.4 Nunito,system-ui,sans-serif}"+
".trof-c{width:min(380px,92vw);text-align:center;padding:22px 20px 18px;border-radius:26px;background:linear-gradient(160deg,#2d2366,#1b1e33);color:#fff;border:4px solid #ffd43b;box-shadow:0 0 50px rgba(255,212,59,.55);animation:trofIn .5s cubic-bezier(.2,1.6,.4,1)}"+
".trof-c small{display:inline-block;padding:3px 12px;border-radius:999px;background:#ffd43b;color:#1b1e28;font-weight:800;font-size:14px}"+
".trof-c h3{margin:10px 0 2px;font:800 24px/1.2 Unbounded,Nunito,sans-serif;color:#fff}.trof-c p{margin:4px 0 12px;color:#e5dbff;font-size:16px}"+
".trof-c img{width:200px;height:200px;filter:drop-shadow(0 8px 18px rgba(255,212,59,.45));animation:trofSpin 2.4s ease-in-out infinite alternate}"+
".trof-c .row{display:flex;gap:8px;justify-content:center;flex-wrap:wrap}.trof-c a,.trof-c button{min-height:46px;padding:10px 16px;border-radius:14px;border:2px solid #ffd43b;font:800 16px Nunito,sans-serif;cursor:pointer;text-decoration:none}"+
".trof-c a{background:#ffd43b;color:#1b1e28}.trof-c button{background:transparent;color:#fff}"+
"@keyframes trofIn{from{transform:scale(.6);opacity:0}}@keyframes trofSpin{from{transform:rotate(-6deg) scale(1)}to{transform:rotate(6deg) scale(1.06)}}@media (prefers-reduced-motion:reduce){.trof-c,.trof-c img{animation:none}}";document.head.appendChild(s)}
function show(t){css();var w=document.createElement("div");w.className="trof-w";w.setAttribute("role","dialog");w.setAttribute("aria-label","Новий трофей");
 var h=(window.SKR&&SKR.href)?SKR.href("/skrynia/"):"/skrynia/";
 w.innerHTML='<div class="trof-c"><small>🏆 Легендарний трофей</small><h3>'+t.n+'</h3><p>За повне проходження: '+t.env+'. Трофей уже у твоєму рюкзаку 🎒</p><img src="'+TROF.url(t.k)+'" alt="'+t.n+'"><p>Візьми його в мультик, гру чи презентацію, як будь-який предмет.</p><div class="row"><a href="'+h+'" target="_blank" rel="noopener">🎒 До рюкзака</a><button type="button">Далі</button></div></div>';
 document.body.appendChild(w);var close=function(){w.remove()};w.querySelector("button").onclick=close;w.addEventListener("click",function(e){if(e.target===w)close()});try{window.IHFX&&IHFX.win&&IHFX.win({stars:3,el:w.querySelector("img")})}catch(e){}}
var busy={};
TROF.award=function(k){var t=TROF.by(k),g=got();if(!t||g[k]||busy[k])return Promise.resolve(false);busy[k]=1;
 return needSkr().then(function(){return png(k)}).then(function(c){return SKR.put({kind:"item",name:t.n,img:c,from:k,origin:"reward",trophy:k})}).then(function(){g=got();g[k]=Date.now();try{localStorage.setItem("trofei",JSON.stringify(g))}catch(e){}busy[k]=0;show(t);return true},function(){busy[k]=0;return false})};
/* ігри з власним збереженням: перевіряємо прогрес, який вони вже пишуть у браузер */
function J(k,d){try{return JSON.parse(localStorage.getItem(k)||"null")||d}catch(e){return d}}
var CHK={fortetsia:function(){var s=J("fort-save",{}).stars||{};return Object.keys(s).some(function(k){return(s[k]||[]).filter(Boolean).length>=11})},
 ferma:function(){var s=J("ferma-save",{});return Object.keys(s).some(function(k){return Array.isArray(s[k])&&s[k].filter(Boolean).length>=7})},
 rybalka:function(){var t=J("ryb-save",{}).trophy||{};return Object.keys(t).some(function(k){return!/^L\d+$/.test(k)})}};
TROF.watch=function(k){var f=CHK[k];if(!f)return;var run=function(){try{if(!got()[k]&&f())TROF.award(k)}catch(e){}};run();setInterval(run,4000);document.addEventListener("visibilitychange",run)};
window.TROF=TROF;
var me=document.currentScript&&document.currentScript.dataset.watch;if(me)TROF.watch(me);
})();
