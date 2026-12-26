/* 🏆 Трофеї: легендарні предмети в «Мій рюкзак» за повне проходження середовища чи гри.
   Власні малюнки urokinfo (SVG), без чужих персонажів і брендів. Усе лише в браузері учня.
   TROF.list — усі трофеї; TROF.award(key) — видати (раз), святкове вікно; TROF.partSvg / yearSvg — частини й трофеї островів 2–4 класу; TROF.svg(key) — малюнок; TROF.open(key) — картка на весь екран (опис, де застосувати); TROF.watch() — ігри, що самі зберігають прогрес */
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
marsokhid:W(lg("g1","#fff3bf","#ffd43b","#e8a400")+lg("g2","#74c0fc","#1c4fb8")+lg("g3","#ff9a6b","#c2410c"),
 '<circle cx="128" cy="128" r="112" fill="url(#gl)" opacity=".4"/><path d="M18 226q50-18 108-8t112-2v22H18z" fill="url(#g3)" '+O+'/>'+
 '<path d="M62 204l34-40h64l34 40M128 164v40" fill="none" stroke="#1b1e28" stroke-width="16" stroke-linejoin="round" stroke-linecap="round"/><path d="M62 204l34-40h64l34 40M128 164v40" fill="none" stroke="#e8a400" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>'+
 '<circle cx="62" cy="204" r="25" fill="#3a3f55" '+O+'/><circle cx="62" cy="204" r="10" fill="url(#g1)" stroke="#1b1e28" stroke-width="4"/><circle cx="128" cy="204" r="25" fill="#3a3f55" '+O+'/><circle cx="128" cy="204" r="10" fill="url(#g1)" stroke="#1b1e28" stroke-width="4"/><circle cx="194" cy="204" r="25" fill="#3a3f55" '+O+'/><circle cx="194" cy="204" r="10" fill="url(#g1)" stroke="#1b1e28" stroke-width="4"/>'+
 '<path d="M190 124V72" stroke="#1b1e28" stroke-width="16" stroke-linecap="round"/><path d="M190 124V72" stroke="#ffd43b" stroke-width="6" stroke-linecap="round"/>'+
 '<rect x="48" y="120" width="164" height="50" rx="14" fill="url(#g1)" '+O+'/><path d="M64 134h52" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".9"/>'+
 '<path d="M30 112l18-44h108l-10 44z" fill="url(#g2)" '+O+'/><path d="M66 68l-12 44M96 68l-8 44M126 68l-7 44M40 90h110" stroke="#d0ebff" stroke-width="3" opacity=".8"/>'+
 '<rect x="160" y="36" width="64" height="42" rx="14" fill="url(#g1)" '+O+'/><circle cx="180" cy="57" r="10" fill="#1b1e28"/><circle cx="206" cy="57" r="10" fill="#1b1e28"/><circle cx="183" cy="54" r="3.5" fill="#fff"/><circle cx="209" cy="54" r="3.5" fill="#fff"/>'+
 '<path d="M150 140l10 12-10 12-10-12z" fill="#66d9e8" stroke="#1b1e28" stroke-width="4" stroke-linejoin="round"/><circle cx="188" cy="146" r="8" fill="#ff6b6b" stroke="#1b1e28" stroke-width="4"/>'+spark(34,44,13)+spark(234,104,11,"#ffe066")+spark(122,34,9,"#ff9a6b")),
sholom:W(lg("h1","#ff6b6b","#e03131","#a61e4d")+lg("h2","#4dabf7","#1864ab")+lg("h3","#fff","#ced4da"),
 '<circle cx="128" cy="128" r="112" fill="url(#gl)" opacity=".35"/><path d="M40 156c-6-70 40-118 100-118 58 0 92 44 90 104l-8 52H62z" fill="url(#h1)" '+O+'/>'+
 '<path d="M150 40c30 4 60 22 72 58" fill="none" stroke="#fff" stroke-width="14" stroke-linecap="round"/><path d="M118 40c-30 10-56 36-64 80" fill="none" stroke="url(#h3)" stroke-width="10" stroke-linecap="round" opacity=".9"/>'+
 '<path d="M14 98c40-20 90-28 140-18l-6 20C100 94 60 100 22 116z" fill="url(#h2)" '+O+'/>'+
 '<path d="M80 122h120c12 0 18 10 16 22l-6 24c-2 10-10 14-18 14H92c-10 0-16-6-16-16v-28c0-10 0-16 4-16z" fill="#1b1e28"/><path d="M90 132h104c8 0 10 6 9 12l-4 14c-1 6-6 9-11 9H98c-6 0-9-4-9-10v-18c0-5 0-7 1-7z" fill="url(#h2)"/><path d="M100 140h60" stroke="#fff" stroke-opacity=".75" stroke-width="5" stroke-linecap="round"/>'+
 '<path d="M62 194h146v24H62z" fill="#3a3f55" '+O+'/><g fill="#ffd43b"><rect x="78" y="200" width="12" height="12"/><rect x="102" y="200" width="12" height="12"/><rect x="126" y="200" width="12" height="12"/><rect x="150" y="200" width="12" height="12"/><rect x="174" y="200" width="12" height="12"/></g>'+
 '<circle cx="190" cy="94" r="20" fill="#fff" stroke="#1b1e28" stroke-width="4"/><text x="190" y="102" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="24" fill="#e03131">1</text>'+spark(226,36,12,"#ffd43b")+spark(30,200,9))};
var L=[
 {k:"prezentatsiia",a:"mic",n:"Неоновий мікрофон",env:"ПрезентаціяЛаб",how:"Виконай усі завдання будь-якого набору й здай роботу",d:"Світиться, коли виступ готовий: думка ясна, слайди короткі, голос упевнений."},
 {k:"dokument",a:"pero",n:"Перо фенікса",env:"ДокументЛаб",how:"Виконай усі завдання будь-якого набору й здай роботу",d:"Легке, але пише без помилок. Дістається тому, хто оформив документ до останнього абзацу."},
 {k:"tablytsi",a:"kryst",n:"Кристал даних",env:"Таблиці",how:"Виконай усі завдання будь-якого набору й здай роботу",d:"Усередині одиниці й нулі. Кристал ясніє, коли формули в таблиці рахують правильно."},
 {k:"dyzain",a:"penzel",n:"Веселковий пензель",env:"ДизайнЛаб",how:"Виконай усі завдання будь-якого набору й здай роботу",d:"Залишає слід усіх кольорів одразу. Його власник знає, як поєднати колір, шрифт і порожнє місце."},
 {k:"kodstudiia",a:"navush",n:"Котячі RGB-навушники",env:"КодСтудія",how:"Виконай усі завдання будь-якого набору й здай роботу",d:"Котячі вушка мигають у такт, коли код запускається без помилок."},
 {k:"dvobii",a:"korona",n:"Корона Семестрона",env:"Інфо-двобій",how:"Підкори Вежу: переможи боса Семестрона",d:"Її носив Семестрон, бос останнього поверху Вежі. Тепер вона в того, хто відповів краще."},
 {k:"fortetsia",a:"shchyt",n:"Кібер-щит",env:"Кібер-фортеця",how:"Пройди всі 11 рівнів фортеці для свого класу",d:"Тримає удар вірусів і фішингових листів. На ньому замок, бо сильний пароль захищає найкраще."},
 {k:"kosmos",a:"marsokhid",n:"Золотий марсохід",env:"Космодиспетчер",how:"Пройди всі 10 рівнів Космодиспетчера для свого класу",d:"Їде лише за програмою і сам обминає скелі. Дістається диспетчеру, який довів марсохід до бази на всіх рівнях."},
 {k:"rybalka",a:"rybka",n:"Золота рибка",env:"Рибалка",how:"Злови велику рибу-боса",d:"Найхитріша риба озера. Клює лише на швидкі й точні пальці."},
 {k:"ferma",a:"kapibara",n:"Капібара-талісман",env:"Цифрова ферма",how:"Пройди всі 7 місій ферми для свого класу",d:"Найспокійніша капібара з мандаринкою на голові. Їй добре там, де датчики й умови працюють самі."},
 {k:"fririder",a:"sholom",n:"Шолом фрірайдера",env:"Фрірайдер",how:"Пройди всі траси",d:"Подряпин безліч, а цілий. Шолом того, хто проїхав усі траси й жодної не кинув."}];
/* сила трофея живе в site/syla.js: довантажуємо поруч, де її ще немає */
function needSyla(){return window.SYLA?Promise.resolve():new Promise(function(res,rej){var s=document.createElement("script");s.src=(window.SKR&&SKR.href?SKR.href("/site/syla.js"):"/site/syla.js")+"?v=1";s.onload=res;s.onerror=rej;document.head.appendChild(s)})}
var TROF={list:L,by:function(k){return L.filter(function(t){return t.k===k})[0]||null},
 svg:function(k){var t=TROF.by(k);return t?(t.ost?TROF.yearSvg(t.ost):ART[t.a]):""},
 url:function(k){return"data:image/svg+xml;charset=utf-8,"+encodeURIComponent(TROF.svg(k))}};
/* об'ємна модель на картці (site/trofei3d.js): вантажиться лише з карткою; без 3D лишається малюнок */
var URL3=(document.currentScript&&document.currentScript.src||"/site/trofei.js").replace(/trofei\.js.*$/,"trofei3d.js");
TROF.view=function(box,k,o){o=o||{};var t=TROF.by(k),q=window.SYLA&&SYLA.OF[k]?SYLA.KIND[SYLA.OF[k]].c:"#ffd43b";if(!t||navigator.connection&&navigator.connection.saveData)return;css3();
 import(URL3).then(function(m){return box.isConnected?m.view(box,k,{name:t.n,c:o.lock?"#8f86d8":q,lock:o.lock,fail:function(){box.classList.remove("on3")}}):null}).then(function(v){if(v)box.classList.add("on3")}).catch(function(){})};
function css3(){if(document.getElementById("trof3Css"))return;var s=document.createElement("style");s.id="trof3Css";s.textContent=
 ".t3w{position:relative;width:100%;margin:0 auto}.t3w .t3d{position:absolute;inset:0;width:100%;height:100%;cursor:grab;outline-offset:-6px;border-radius:20px;display:none}.t3w.on3 .t3d{display:block;animation:t3in .5s ease-out}.t3w.on3 .t3d:active{cursor:grabbing}.t3w.on3 .t3d:focus-visible{outline:4px solid #74c0fc}.t3w.on3>img{visibility:hidden}"+
 ".t3w.on3::after{content:'👆 Крути пальцем або мишкою';position:absolute;left:50%;bottom:2px;transform:translateX(-50%);padding:3px 12px;border-radius:999px;background:rgba(18,14,40,.72);color:#fff;font:700 15px/1.4 Nunito,system-ui,sans-serif;white-space:nowrap;pointer-events:none;transition:opacity .4s}.t3w.tch::after{opacity:0}@keyframes t3in{from{opacity:0;transform:scale(.86)}}@media (prefers-reduced-motion:reduce){.t3w.on3 .t3d{animation:none}}";document.head.appendChild(s)}
/* трофеї року з островів: малюнок складається з частин (нижче) */
L.push({k:"korabel",ost:2,n:"Корабель Піксика",env:"Карта року, 2 клас",how:"Збери всі 5 частин на островах 2 класу",d:"Зібраний з п’яти частин: кожен розділ 2 класу додав свою."},
 {k:"raketa",ost:3,n:"Поштова ракета Тимка",env:"Щоденник Тимка, 3 клас",how:"Збери всі 6 частин у щоденнику 3 класу",d:"Возить листи швидше за вітер. Кожен розділ 3 класу додав їй одну частину."},
 {k:"robotmuz",ost:4,n:"Робот-хранитель музею",env:"Музей Сортика, 4 клас",how:"Збери всі 4 частини в музеї 4 класу",d:"Береже експонати музею Сортика. Кожен розділ 4 класу додав йому одну частину."});
/* ---------- 🏝️ трофеї року з островів 2–4 класу: кожен складається з частин (розділів) ----------
   Малюнок у полі 512×512; частина — той самий малюнок, вирізаний за box. g=1 — золота частина (після практичної розділу) */
var OSN='stroke="#1b1e28" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"';
function og(id,a,b,x,y){return'<linearGradient id="'+id+'" x1="0" y1="0" x2="'+(x||0)+'" y2="'+(y==null?1:y)+'"><stop offset="0" stop-color="'+a+'"/><stop offset="1" stop-color="'+b+'"/></linearGradient>'}
/* c(назва, світлий, темний): у золотої частини всі основні кольори стають золотими */
function pal(id,g){var d="";return{c:function(n,a,b,x,y){var i=id+n;d+=og(i,g?(n==="a"?"#fff3bf":n==="b"?"#ffe066":"#ffd43b"):a,g?(n==="a"?"#f2b500":n==="b"?"#d18f00":"#b87700"):b,x,y);return'fill="url(#'+i+')"'},defs:function(){return d}}}
function gl(x,y,s){return'<path d="M'+x+' '+(y-s)+'Q'+(x+s*.16)+' '+(y-s*.16)+' '+(x+s)+' '+y+'Q'+(x+s*.16)+' '+(y+s*.16)+' '+x+' '+(y+s)+'Q'+(x-s*.16)+' '+(y+s*.16)+' '+(x-s)+' '+y+'Q'+(x-s*.16)+' '+(y-s*.16)+' '+x+' '+(y-s)+'Z" fill="#fff" stroke="#c98a00" stroke-width="2"/>'}
function ray(cx,cy,r,n,f){for(var i=0,s="";i<n;i++){var a=i*2*Math.PI/n;s+=f((cx+Math.cos(a)*r).toFixed(1),(cy+Math.sin(a)*r).toFixed(1),(a*180/Math.PI).toFixed(1))}return s}
var OA={
2:{n:"Корабель Піксика",z:[4,3,2,5,1],p:{
 /* маяк на носі */
 1:{box:[318,86,190,226],f:function(P,g){return'<path d="M430 142l78-34v72z" fill="#ffe066" opacity=".75"/><path d="M392 142l-70-26v54z" fill="#ffe066" opacity=".55"/>'+
  '<path d="M388 304l10-128h28l10 128z" '+P.c("a","#ffffff","#dfe6f2",1,0)+' '+OSN+'/><path d="M394 226l2-26h32l2 26zM390 280l2-28h40l2 28z" '+P.c("b","#ff6b6b","#e03131")+'/>'+
  '<rect x="384" y="164" width="56" height="16" rx="5" '+P.c("d","#5c6bc0","#364fc7")+' '+OSN+'/><rect x="394" y="122" width="36" height="42" rx="6" fill="#fff3bf" '+OSN+'/><circle cx="412" cy="143" r="11" fill="#ffd43b"/><circle cx="412" cy="143" r="5" fill="#fff"/><path d="M386 124q26-40 52 0z" '+P.c("e","#ff8787","#c92a2a")+' '+OSN+'/><circle cx="412" cy="97" r="6" fill="#ffd43b" stroke="#1b1e28" stroke-width="5"/>'+(g?gl(446,212,14)+gl(376,196,9):"")}},
 /* двигун із гвинтом на кормі */
 2:{box:[8,206,142,240],f:function(P,g){return'<path d="M66 214h30v64H66z" '+P.c("d","#868e96","#495057",1,0)+' '+OSN+'/><rect x="60" y="208" width="42" height="16" rx="5" '+P.c("e","#ff922b","#d9480f")+' '+OSN+'/>'+
  '<rect x="36" y="268" width="104" height="104" rx="18" '+P.c("a","#74c0fc","#1c7ed6")+' '+OSN+'/><g '+P.c("b","#ffe066","#f59f00")+' stroke="#1b1e28" stroke-width="5" stroke-linejoin="round">'+ray(88,318,31,8,function(x,y,a){return'<rect x="'+(x-7)+'" y="'+(y-7)+'" width="14" height="14" rx="3" transform="rotate('+a+' '+x+' '+y+')"/>'})+'<circle cx="88" cy="318" r="28"/></g><circle cx="88" cy="318" r="11" fill="#1b1e28"/><circle cx="85" cy="315" r="4" fill="#fff"/>'+
  '<path d="M52 284h26" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".8"/><path d="M66 372v34" stroke="#1b1e28" stroke-width="16"/><path d="M66 372v34" stroke="#adb5bd" stroke-width="6"/>'+
  '<g '+P.c("f","#ff922b","#e8590c")+' '+OSN+'><path d="M66 408q-50-28-50 0t50 0z"/><path d="M66 408q50 28 50 0t-50 0z"/></g><circle cx="66" cy="408" r="11" fill="#fff" '+OSN+'/>'+(g?gl(126,262,14)+gl(24,250,9):"")}},
 /* трюм із предметами */
 3:{box:[92,284,372,170],f:function(P,g){return'<path d="M100 296H456Q452 398 372 446H176Q108 410 100 296z" '+P.c("a","#c98a53","#8a4f24")+' '+OSN+'/><path d="M100 296H456l-4 30H104z" '+P.c("b","#ffd08a","#e8a04c")+' '+OSN+'/>'+
  '<path d="M112 356H200M356 356h84M134 396h70M352 396h64" stroke="#5c3213" stroke-width="5" stroke-linecap="round" opacity=".6"/><path d="M204 340h148v74q0 14-14 14H218q-14 0-14-14z" fill="#2b1d4f" '+OSN+'/>'+
  '<rect x="220" y="376" width="38" height="38" rx="5" fill="#4dabf7" stroke="#1b1e28" stroke-width="5"/><path d="M220 376l10-12h38l-10 12z" fill="#a5d8ff" stroke="#1b1e28" stroke-width="5" stroke-linejoin="round"/><circle cx="292" cy="394" r="20" fill="#ff6b6b" stroke="#1b1e28" stroke-width="5"/><path d="M276 386q16 10 32 0" stroke="#fff" stroke-width="4" fill="none"/><path d="M332 368l8 18 14 2-12 12 4 14h-28l4-14-12-12 14-2z" transform="translate(-6 0)" fill="#ffd43b" stroke="#1b1e28" stroke-width="5" stroke-linejoin="round"/>'+
  '<path d="M124 308h96" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".7"/>'+(g?gl(414,372,17)+gl(152,372,11):"")}},
 /* вітрила з малюнком */
 4:{box:[136,22,266,286],f:function(P,g){return'<path d="M252 36v264" stroke="#1b1e28" stroke-width="20" stroke-linecap="round"/><path d="M252 36v264" stroke="'+(g?"#ffd43b":"#c98a53")+'" stroke-width="8" stroke-linecap="round"/>'+
  '<path d="M252 34l-54 14 54 18z" '+P.c("e","#ff6b6b","#e03131")+' '+OSN+'/><path d="M264 74Q372 118 392 250Q326 226 264 256Q292 166 264 74z" '+P.c("a","#ffffff","#d0ebff",1,1)+' '+OSN+'/><path d="M240 88Q160 150 146 244Q196 226 240 246Q222 166 240 88z" '+P.c("b","#ffe3e3","#ffa8a8",1,1)+' '+OSN+'/>'+
  (g?"":'<path d="M290 224q6-58 46-44" fill="none" stroke="#ff6b6b" stroke-width="9" stroke-linecap="round"/><path d="M302 230q4-40 32-36" fill="none" stroke="#ffd43b" stroke-width="9" stroke-linecap="round"/><path d="M314 232q2-22 20-22" fill="none" stroke="#51cf66" stroke-width="9" stroke-linecap="round"/><circle cx="350" cy="206" r="9" fill="#4dabf7"/><path d="M202 150l7 15 16 2-12 11 3 16-14-8-14 8 3-16-12-11 16-2z" fill="#fff" stroke="#e03131" stroke-width="4" stroke-linejoin="round"/>')+
  '<path d="M286 110q36 24 56 60" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".9"/>'+(g?gl(330,196,19)+gl(194,196,13):"")}},
 /* штурвал */
 5:{box:[148,206,132,112],f:function(P,g){return'<path d="M206 300l6-44h12l6 44z" '+P.c("d","#a9713f","#6b3d18")+' '+OSN+'/><g stroke="#1b1e28" stroke-width="13" stroke-linecap="round">'+ray(214,254,42,8,function(x,y){return'<path d="M214 254L'+x+' '+y+'"/>'})+'</g><g stroke="'+(g?"#ffd43b":"#e8a04c")+'" stroke-width="5" stroke-linecap="round">'+ray(214,254,42,8,function(x,y){return'<path d="M214 254L'+x+' '+y+'"/>'})+'</g>'+
  '<circle cx="214" cy="254" r="29" fill="none" stroke="#1b1e28" stroke-width="19"/><circle cx="214" cy="254" r="29" fill="none" stroke="'+(g?"#f2b500":"#c97a35")+'" stroke-width="9"/><circle cx="214" cy="254" r="11" '+P.c("b","#ffe066","#f59f00")+' stroke="#1b1e28" stroke-width="5"/>'+(g?gl(254,218,12):"")}}},
 bg:'<path d="M10 440q40-26 82 0t82 0 82 0 82 0 82 0 82 0v62H10z" fill="#4dabf7" opacity=".9"/><path d="M10 462q40-22 82 0t82 0 82 0 82 0 82 0 82 0v40H10z" fill="#1c7ed6"/>'},
3:{n:"Поштова ракета Тимка",z:[5,2,3,4,1,6],p:{
 1:{box:[164,8,184,152],f:function(P,g){return'<path d="M172 152Q186 60 256 30Q326 60 340 152z" '+P.c("a","#ff8787","#e03131",1,0)+' '+OSN+'/><path d="M196 122q12-44 40-62" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".75"/>'+
  '<circle cx="256" cy="104" r="25" fill="#fff3bf" '+OSN+'/><path d="M256 90a13 13 0 0 1 7 24v7h-14v-7a13 13 0 0 1 7-24z" fill="#ffd43b" stroke="#1b1e28" stroke-width="4"/><path d="M256 30V14" '+OSN+'/><circle cx="256" cy="16" r="7" fill="#ffd43b" stroke="#1b1e28" stroke-width="4"/>'+(g?gl(308,90,15)+gl(210,138,9):"")}},
 2:{box:[176,354,160,150],f:function(P,g){return'<path d="M214 414Q196 460 226 470Q232 500 256 502Q280 500 286 470Q316 460 298 414z" fill="#ff922b" stroke="#d9480f" stroke-width="5" stroke-linejoin="round"/><path d="M232 414q-8 36 12 42 4 22 12 24 8-2 12-24 20-6 12-42z" fill="#ffe066"/>'+
  '<path d="M200 362h112l14 54q2 8-8 8H194q-10 0-8-8z" '+P.c("a","#adb5bd","#495057",1,0)+' '+OSN+'/><path d="M194 384h124" stroke="#1b1e28" stroke-width="6"/><g '+P.c("b","#74c0fc","#1c7ed6")+' stroke="#1b1e28" stroke-width="4"><rect x="206" y="392" width="30" height="20" rx="4"/><rect x="241" y="392" width="30" height="20" rx="4"/><rect x="276" y="392" width="30" height="20" rx="4"/></g><path d="M212 372h38" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".7"/>'+(g?gl(312,378,13):"")}},
 3:{box:[326,150,170,150],f:function(P,g){return'<path d="M330 276h38v-34" fill="none" stroke="#1b1e28" stroke-width="20" stroke-linejoin="round"/><path d="M330 276h38v-34" fill="none" stroke="'+(g?"#ffd43b":"#adb5bd")+'" stroke-width="8" stroke-linejoin="round"/>'+
  '<path d="M340 172Q322 246 396 262Z" '+P.c("a","#d0ebff","#4dabf7",1,1)+' '+OSN+'/><path d="M340 172Q392 190 396 262" '+P.c("b","#ffffff","#a5d8ff",1,1)+' '+OSN+'/><path d="M374 214l28-24" '+OSN+'/><circle cx="405" cy="187" r="11" '+P.c("e","#ff6b6b","#e03131")+' stroke="#1b1e28" stroke-width="5"/>'+
  '<g fill="none" stroke="'+(g?"#f2b500":"#4c6ef5")+'" stroke-width="8" stroke-linecap="round"><path d="M424 172a26 26 0 0 1 6 30"/><path d="M440 160a46 46 0 0 1 10 54"/><path d="M456 150a66 66 0 0 1 14 74"/></g>'+(g?gl(352,238,12):"")}},
 4:{box:[164,142,184,230],f:function(P,g){return'<path d="M172 150H340Q352 260 318 364H194Q160 260 172 150z" '+P.c("a","#ffffff","#ced4da",1,0)+' '+OSN+'/><path d="M171 158h170v14H170z" '+P.c("b","#74c0fc","#1c7ed6")+'/>'+
  '<rect x="194" y="284" width="124" height="62" rx="12" '+P.c("e","#4dabf7","#1864ab")+' '+OSN+'/><rect x="206" y="296" width="100" height="13" rx="6" fill="#1b1e28"/><g transform="rotate(-7 246 288)"><rect x="216" y="262" width="58" height="38" rx="5" fill="#fff" stroke="#1b1e28" stroke-width="5"/><path d="M217 264l28 21 28-21" fill="none" stroke="#e03131" stroke-width="5" stroke-linejoin="round"/></g><path d="M206 309h100" stroke="#1b1e28" stroke-width="5"/><path d="M236 328h40" stroke="#fff" stroke-width="7" stroke-linecap="round"/>'+
  '<path d="M184 188q-4 60 6 108" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".9"/>'+(g?gl(322,220,14)+gl(196,258,9):"")}},
 5:{box:[74,262,364,196],mv:44,f:function(P,g){return'<g '+OSN+'><path d="M180 282Q96 318 86 446Q134 402 206 392z" '+P.c("a","#ff8787","#e03131",0,1)+'/><path d="M332 282Q416 318 426 446Q378 402 306 392z" fill="url(#wa)"/></g>'+
  '<g stroke="#1b1e28" stroke-width="4" stroke-linejoin="round"><path d="M128 352h14l5 6h10l5-6h12v24h-46z" '+P.c("b","#ffd43b","#f59f00")+'/><path d="M116 380h12l5 6h10l5-6h12v20q-26 2-46 12z" '+P.c("e","#69db7c","#2f9e44")+'/><path d="M338 352h14l5 6h10l5-6h12v24h-46z" '+P.c("d","#74c0fc","#1c7ed6")+'/><path d="M352 380h12l5 6h10l5-6h12v32q-20-10-44-12z" '+P.c("f","#da77f2","#9c36b5")+'/></g>'+(g?gl(400,336,14)+gl(110,336,10):"")}},
 6:{box:[196,168,120,108],f:function(P,g){return'<circle cx="256" cy="222" r="46" '+P.c("a","#ffd43b","#f08c00")+' '+OSN+'/><circle cx="256" cy="222" r="33" fill="#a5d8ff" stroke="#1b1e28" stroke-width="6"/><clipPath id="ik"><circle cx="256" cy="222" r="30"/></clipPath><g clip-path="url(#ik)"><circle cx="268" cy="208" r="8" fill="#ffe066"/><path d="M220 246l22-28 16 18 12-12 24 30z" fill="#51cf66"/><path d="M220 252h74v8h-74z" fill="#2f9e44"/></g><path d="M236 206q6-10 16-12" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>'+
  ray(256,222,39.5,8,function(x,y){return'<circle cx="'+x+'" cy="'+y+'" r="3.4" fill="#1b1e28"/>'})+(g?gl(296,186,13):"")}}},
 bg:'<g fill="#ffe066"><circle cx="70" cy="80" r="6"/><circle cx="440" cy="60" r="8"/><circle cx="60" cy="220" r="5"/><circle cx="120" cy="30" r="4"/><circle cx="470" cy="330" r="5"/></g>'},
4:{n:"Робот-хранитель музею",z:[3,2,1,4],p:{
 1:{box:[150,10,212,172],f:function(P,g){return'<path d="M256 60V32" '+OSN+'/><path d="M256 14l11 13-11 13-11-13z" fill="#ffd43b" stroke="#1b1e28" stroke-width="5" stroke-linejoin="round"/><rect x="156" y="90" width="20" height="44" rx="8" '+P.c("d","#b197fc","#7048e8")+' '+OSN+'/><rect x="336" y="90" width="20" height="44" rx="8" fill="url(#hd)" '+OSN+'/>'+
  '<rect x="172" y="58" width="168" height="116" rx="30" '+P.c("a","#f3f0ff","#b197fc")+' '+OSN+'/><rect x="190" y="82" width="132" height="58" rx="29" fill="#1f2433" stroke="#1b1e28" stroke-width="5"/><g fill="'+(g?"#ffe066":"#8ce99a")+'"><circle cx="226" cy="111" r="14"/><circle cx="286" cy="111" r="14"/></g><circle cx="221" cy="106" r="5" fill="#fff"/><circle cx="281" cy="106" r="5" fill="#fff"/><path d="M236 154q20 10 40 0" fill="none" stroke="#3f2296" stroke-width="7" stroke-linecap="round"/><path d="M194 72h50" stroke="#fff" stroke-width="7" stroke-linecap="round"/>'+(g?gl(326,64,14)+gl(178,158,9):"")}},
 2:{box:[142,170,228,330],f:function(P,g){return'<rect x="232" y="164" width="48" height="26" fill="#495057" '+OSN+'/><g '+OSN+'><path d="M196 400h36v44h-36zM280 400h36v44h-36z" fill="#868e96"/><path d="M180 442h62q10 0 10 12v28h-88v-20q0-20 16-20zM270 442h62q16 0 16 20v20h-88v-28q0-12 10-12z" '+P.c("d","#7950f2","#3f2296")+'/></g>'+
  '<path d="M176 184h160q24 0 24 24l-10 176q-2 24-24 24H186q-22 0-24-24l-10-176q0-24 24-24z" '+P.c("a","#b197fc","#6741d9")+' '+OSN+'/><path d="M186 344h140v40H190z" '+P.c("b","#ffffff","#d0bfff")+' stroke="#1b1e28" stroke-width="5" stroke-linejoin="round"/><g stroke="#1b1e28" stroke-width="4" stroke-linejoin="round"><path d="M204 374v-16l12-7 12 7v16l-12 7z" fill="#4dabf7"/><circle cx="256" cy="365" r="12" fill="#ff922b"/><path d="M284 377l14-25 14 25z" fill="#51cf66"/></g><path d="M172 214q2 60 6 90" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".6"/>'+(g?gl(336,322,15)+gl(196,322,10):"")}},
 3:{box:[42,146,428,206],mv:68,f:function(P,g){return'<g fill="none" stroke="#1b1e28" stroke-width="36" stroke-linecap="round"><path d="M160 222Q96 236 88 300"/><path d="M352 222Q420 220 424 178"/></g><g fill="none" stroke="'+(g?"#ffd43b":"#b197fc")+'" stroke-width="22" stroke-linecap="round"><path d="M160 222Q96 236 88 300"/><path d="M352 222Q420 220 424 178"/></g><g fill="none" stroke="#1b1e28" stroke-width="4" opacity=".45"><path d="M122 232l12 18M100 260l20 8M388 208l8 22M410 196l22 4"/></g>'+
  '<g '+OSN+'><path d="M88 306m-34 6a34 30 0 0 1 68 0l-14 26-10-18h-20l-10 18z" '+P.c("a","#ff922b","#e8590c")+'/><path d="M424 172m34-6a34 30 0 0 1-68 0" fill="none"/><path d="M390 168l14-20 10 16h20l10-16 14 20a34 30 0 0 1-68 0z" fill="url(#ra)"/></g><circle cx="160" cy="222" r="20" '+P.c("b","#e5dbff","#9775fa")+' '+OSN+'/><circle cx="352" cy="222" r="20" fill="url(#rb)" '+OSN+'/>'+(g?gl(456,216,13)+gl(120,206,10):"")}},
 4:{box:[186,198,140,136],f:function(P,g){return'<rect x="196" y="208" width="120" height="116" rx="16" '+P.c("a","#2b8a3e","#0b5227")+' '+OSN+'/><g stroke="'+(g?"#fff3bf":"#ffd43b")+'" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M208 232h16l12 12M304 232h-16l-12 12M208 300h18l10-12M304 300h-18l-10-12M256 218v14M256 314v-10"/></g><g fill="#fff"><circle cx="208" cy="232" r="4.5"/><circle cx="304" cy="232" r="4.5"/><circle cx="208" cy="300" r="4.5"/><circle cx="304" cy="300" r="4.5"/></g>'+
  '<path d="M256 304Q214 276 220 250Q226 232 242 234Q252 236 256 248Q260 236 270 234Q286 232 292 250Q298 276 256 304z" '+(g?'fill="#ff6b6b"':P.c("b","#ff8787","#e03131"))+' '+OSN+'/><path d="M232 252q2-8 10-8" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>'+(g?gl(304,212,13):"")}}},
 bg:'<ellipse cx="256" cy="488" rx="150" ry="14" fill="#1b1e28" opacity=".18"/>'}};
/* префікси градієнтів, на які посилаються пари (праве крило, права рука, праве вухо) */
var OPX={"3-5":"w","4-1":"h","4-3":"r"};
function oPart(k,i,g){var P=pal(OPX[k+"-"+i]||"q"+k+i,g),b=OA[k].p[i].f(P,g);return'<defs>'+P.defs()+'</defs>'+b}
TROF.ost=OA;
/* малюнок частини розділу; пари (крила, руки) для окремого предмета зсуваємо ближче: mv = на скільки кожну половину */
TROF.partSvg=function(k,i,g){var A=OA[k].p[i],b=A.box,v=A.mv||0,p=8,x=b[0]+v,w=b[2]-2*v,m=Math.max(w,b[3]),art=oPart(k,i,g);
 if(v)art='<clipPath id="lh"><path d="M0 0h256v512H0z"/></clipPath><clipPath id="rh"><path d="M256 0h256v512H256z"/></clipPath><g transform="translate('+v+' 0)"><g clip-path="url(#lh)">'+art+'</g></g><g transform="translate(-'+v+' 0)"><g clip-path="url(#rh)">'+art.replace(/<defs>.*?<\/defs>/,"")+'</g></g>';
 return'<svg xmlns="http://www.w3.org/2000/svg" viewBox="'+(x-p)+' '+(b[1]-p)+' '+(w+2*p)+' '+(b[3]+2*p)+'" width="'+Math.round(w*560/m)+'" height="'+Math.round(b[3]*560/m)+'">'+art+'</svg>'};
/* увесь трофей: have = {номер: 0 (силует) | 1 | 2 (золота)}; без have — готовий */
TROF.yearSvg=function(k,have,bare){var A=OA[k];return'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512"><defs><filter id="sil" x="-10%" y="-10%" width="120%" height="120%"><feColorMatrix values="0 0 0 0 .32  0 0 0 0 .36  0 0 0 0 .55  0 0 0 .42 0"/></filter></defs>'+(bare?"":A.bg)+A.z.map(function(i){var h=have?have[i]||0:1,s=oPart(k,i,h===2);return h?s:'<g filter="url(#sil)">'+s+'</g>'}).join("")+'</svg>'};
TROF.src=function(svg){return"data:image/svg+xml;charset=utf-8,"+encodeURIComponent(svg)};
function got(){try{return JSON.parse(localStorage.getItem("trofei")||"{}")||{}}catch(e){return{}}}
TROF.got=got;
function needSkr(){return window.SKR?Promise.resolve():new Promise(function(res,rej){var s=document.createElement("script");s.src="/site/skrynia.js";s.onload=res;s.onerror=rej;document.head.appendChild(s)})}
function png(k){return new Promise(function(res,rej){var i=new Image();i.onload=function(){var c=document.createElement("canvas");c.width=c.height=512;c.getContext("2d").drawImage(i,0,0,512,512);res(c)};i.onerror=rej;i.src=TROF.url(k)})}
function css(){if(document.getElementById("trofCss"))return;var s=document.createElement("style");s.id="trofCss";s.textContent=
".trof-w{position:fixed;inset:0;z-index:2147483001;display:grid;place-items:center;background:rgba(18,14,40,.72);font:16px/1.4 Nunito,system-ui,sans-serif}"+
".trof-c{width:min(380px,92vw);text-align:center;padding:22px 20px 18px;border-radius:26px;background:linear-gradient(160deg,#2d2366,#1b1e33);color:#fff;border:4px solid #ffd43b;box-shadow:0 0 50px rgba(255,212,59,.55);animation:trofIn .5s cubic-bezier(.2,1.6,.4,1)}"+
".trof-c small{display:inline-block;padding:3px 12px;border-radius:999px;background:#ffd43b;color:#1b1e28;font-weight:800;font-size:14px}"+
".trof-c h3{margin:10px 0 2px;font:800 24px/1.2 Unbounded,Nunito,system-ui,sans-serif;color:#fff}.trof-c p{margin:4px 0 12px;color:#e5dbff;font-size:16px}"+
".trof-c .t3w{height:min(230px,36dvh);display:grid;place-items:center}.trof-c img{width:min(200px,34dvh);height:min(200px,34dvh);filter:drop-shadow(0 8px 18px rgba(255,212,59,.45));animation:trofSpin 2.4s ease-in-out infinite alternate}"+
".trof-c .row{display:flex;gap:8px;justify-content:center;flex-wrap:wrap}.trof-c a,.trof-c button{min-height:46px;padding:10px 16px;border-radius:14px;border:2px solid #ffd43b;font:800 16px Nunito,system-ui,sans-serif;cursor:pointer;text-decoration:none}"+
".trof-c a{background:#ffd43b;color:#1b1e28}.trof-c button{background:transparent;color:#fff}"+
"@keyframes trofIn{from{transform:scale(.6);opacity:0}}@keyframes trofSpin{from{transform:rotate(-6deg) scale(1)}to{transform:rotate(6deg) scale(1.06)}}@media (prefers-reduced-motion:reduce){.trof-c,.trof-c img{animation:none}}";document.head.appendChild(s)}
/* o: {tag,title,text,img,note,links:[[напис,адреса]]} → Promise, коли вікно закрили */
TROF.show=function(o){return new Promise(function(res){css();var w=document.createElement("div");w.className="trof-w";w.setAttribute("role","dialog");w.setAttribute("aria-modal","true");w.setAttribute("aria-label",o.title);
 w.innerHTML='<div class="trof-c"><small>'+o.tag+'</small><h3>'+o.title+'</h3><p>'+o.text+'</p><div class="t3w"><img src="'+o.img+'" alt="'+o.title+'"></div><p>'+o.note+'</p><div class="row">'+(o.links||[]).map(function(l){return'<a href="'+l[1]+'" target="_blank" rel="noopener">'+l[0]+'</a>'}).join("")+'<button type="button">Закрити</button></div></div>';
 document.body.appendChild(w);if(o.k)TROF.view(w.querySelector(".t3w"),o.k);var b=w.querySelector("button"),end=0,close=function(){if(end)return;end=1;w.remove();res()};b.onclick=close;w.addEventListener("click",function(e){if(e.target===w)close()});w.addEventListener("keydown",function(e){if(e.key==="Escape")close()});try{b.focus({preventScroll:true})}catch(e){}try{window.IHFX&&IHFX.win&&IHFX.win({stars:3,el:w.querySelector(".t3w")})}catch(e){}})};
/* щойно здобутий трофей сам стає в порожній слот «Трофей»; чужого вибору не чіпаємо */
function wear(k){try{var e=JSON.parse(localStorage.getItem("inv-eq")||"{}")||{};if(!e.trofK&&!e.trof){e.trofK=k;localStorage.setItem("inv-eq",JSON.stringify(e))}}catch(x){}}
function pow(k){return window.SYLA&&SYLA.OF[k]?SYLA.KIND[SYLA.OF[k]]:null}
function show(t){var h=(window.SKR&&SKR.href)?SKR.href("/skrynia/"):"/skrynia/";
 return TROF.show({k:t.k,tag:"🏆 Легендарний трофей",title:t.n,text:(t.ost?"Усі частини зібрано: ":"За повне проходження: ")+t.env+". Трофей уже у твоєму рюкзаку 🎒",img:TROF.url(t.k),note:(pow(t.k)?pow(t.k).e+" <b>"+pow(t.k).n+".</b> "+pow(t.k).d+" Сила вмикається сама в іграх. ":"")+"Ще його можна взяти в мультик, гру чи презентацію.",links:[["🎒 До рюкзака",h]]})}
var busy={};
/* здобутий трофей знову покласти в рюкзак → id запису */
TROF.put=function(k){var t=TROF.by(k);return needSkr().then(function(){return png(k)}).then(function(c){return SKR.put({kind:"item",name:t.n,img:c,from:k,origin:"reward",trophy:k})})};
TROF.award=function(k,wait){var t=TROF.by(k),g=got();if(!t||g[k]||busy[k])return Promise.resolve(false);busy[k]=1;
 return needSkr().then(function(){return png(k)}).then(function(c){return SKR.put({kind:"item",name:t.n,img:c,from:k,origin:"reward",trophy:k})}).then(function(){g=got();g[k]=Date.now();try{localStorage.setItem("trofei",JSON.stringify(g))}catch(e){}busy[k]=0;wear(k);var w=show(t);return wait?w.then(function(){return true}):true},function(){busy[k]=0;return false})};
/* де трофей уже працює: у рюкзаку він «предмет», тож його бере кожне середовище, де є вибір предмета з рюкзака (SKR.pick з kinds "item").
   Нове місце — новий рядок: [значок, назва, адреса, що натиснути й що вийде] */
TROF.places=[
 ["🎬","МультСтудія 3D","/seredovyshcha/multstudiia/","«👥 Герої» → «🎒 З рюкзака»: стане об'ємною річчю на сцені"],
 ["🤖","РобоАрена 3D","/seredovyshcha/roboarena/","«🎒 Мій герой — робот»: вийде на арену замість робота"],
 ["🏍️","Фрірайдер","/fririder/","«🎒 Взяти героя з рюкзака»: стане прапорцем на ровері"],
 ["🎮","ГраМайстерня 3D","/hramaisternia/","«🎒 Мій герой»: ним гратимуть у твоїй грі"],
 ["🖍️","Барвинка","/barvynka/","Наліпки → «Мої персонажі»: наклей на малюнок"],
 ["🧊","Простір 3D","/prostir-3d/","«🎒 З рюкзака»: постав у свою 3D-сцену"],
 ["🏙️","Місто класу","/misto/","«🎒 Мій малюнок із рюкзака»: прикрась своє місто"],
 ["📷","ФотоЛаб","/seredovyshcha/fotolab/","«🎒 Свій герой з рюкзака»: сфотографуй у студії"],
 ["🖥️","ПрезентаціяЛаб","/seredovyshcha/prezentatsiia/","«🎒 З рюкзака»: встав на слайд"],
 ["📄","ДокументЛаб","/seredovyshcha/dokument/","«🎒 З рюкзака»: встав у документ"]];
/* картка трофея на весь екран: великий малюнок, опис, як здобути, де застосувати */
TROF.open=function(k){var t=TROF.by(k);if(!t)return;var on=!!got()[k],old=document.getElementById("trofBig");if(old)old.remove();
 if(!document.getElementById("trofBigCss")){var s=document.createElement("style");s.id="trofBigCss";s.textContent=
 "#trofBig{box-sizing:border-box;width:min(620px,100vw);max-width:100vw;max-height:100dvh;margin:auto;padding:0;border:4px solid #ffd43b;border-radius:26px;background:linear-gradient(160deg,#2d2366,#1b1e33);color:#fff;font:17px/1.45 Nunito,system-ui,sans-serif;overflow:auto;overscroll-behavior:contain}#trofBig::backdrop{background:rgba(18,14,40,.8)}"+
 "#trofBig .tb{padding:18px 18px calc(18px + env(safe-area-inset-bottom,0px))}#trofBig .tx{position:sticky;top:10px;float:right;z-index:2;width:48px;height:48px;margin:10px 10px 0 0;border-radius:14px;border:2px solid #ffd43b;background:#2d2366;color:#fff;font:800 22px Nunito,sans-serif;cursor:pointer}"+
 "#trofBig .ti{display:block;width:min(74vw,44dvh,360px);aspect-ratio:1;margin:0 auto;object-fit:contain;filter:drop-shadow(0 10px 26px rgba(255,212,59,.45))}#trofBig.no .ti{filter:brightness(0) invert(1) opacity(.28)}"+
 "#trofBig .t3w{margin:-6px 0 8px}#trofBig .t3w.on3{height:min(50dvh,400px)}#trofBig .t3w.on3>img{position:absolute}#trofBig .tg{display:table;margin:0 auto;padding:3px 14px;border-radius:999px;background:#ffd43b;color:#1b1e28;font-weight:800;font-size:15px}#trofBig h3{margin:10px 0 6px;text-align:center;font:800 24px/1.2 Unbounded,Nunito,system-ui,sans-serif;color:#fff}#trofBig p{margin:6px 0;color:#f1edff}#trofBig h4{margin:16px 0 8px;font:800 18px/1.25 Unbounded,Nunito,sans-serif;color:#ffd43b}"+
 "#trofBig ul{list-style:none;margin:0;padding:0;display:grid;gap:8px}#trofBig li a{display:flex;gap:12px;align-items:center;min-height:56px;padding:8px 12px;border-radius:16px;background:#fff;color:#1b1e28;text-decoration:none}#trofBig li a:focus-visible,#trofBig button:focus-visible{outline:4px solid #74c0fc;outline-offset:2px}#trofBig li i{font-style:normal;font-size:28px;flex:none}#trofBig li b{display:block;font-weight:800}#trofBig li span span{display:block;font-size:15px;line-height:1.35;color:#3d4354}"+
 "#trofBig .bk{display:block;width:100%;min-height:48px;margin-top:10px;border-radius:14px;border:2px solid #ffd43b;background:transparent;color:#fff;font:800 16px Nunito,sans-serif;cursor:pointer}@media (min-width:560px){#trofBig ul{grid-template-columns:1fr 1fr}}@media (max-width:520px){#trofBig{width:100vw;height:100dvh;border-width:0;border-radius:0}}";document.head.appendChild(s)}
 var H=function(u){return window.SKR&&SKR.href?SKR.href(u):u},d=document.createElement("dialog");d.id="trofBig";d.className=on?"":"no";d.setAttribute("aria-label",t.n);
 d.innerHTML='<button type="button" class="tx" aria-label="Закрити">✕</button><div class="tb"><div class="t3w"><img class="ti" src="'+TROF.url(k)+'" alt="'+(on?t.n:"Силует трофея")+'"></div><span class="tg">'+(on?"🏆 Легендарний трофей":"🔒 Ще не здобуто")+'</span><h3>'+t.n+'</h3>'+
  (on?'<p>'+t.d+'</p>'+(window.SYLA?'<div class="sw"></div>'+SYLA.card(k,H):'')+'<p><b>'+(t.ost?'Усі частини зібрано':'Здобуто за повне проходження')+':</b> '+t.env+'.</p><h4>🎒 Куди взяти як предмет</h4><p class="ts">Трофей лежить у рюкзаку. Відкрий середовище, натисни 🎒 угорі → «📥 Взяти» і вибери його у вкладці «🏆 Трофеї».</p>':'<p><b>Як здобути:</b> '+t.how+' ('+t.env+').</p>'+(window.SYLA?SYLA.card(k,H):'')+'<h4>🎒 Куди можна буде взяти як предмет</h4>')+
  '<ul>'+TROF.places.map(function(p){return'<li><a href="'+H(p[2])+'"><i aria-hidden="true">'+p[0]+'</i><span><b>'+p[1]+'</b><span>'+p[3]+'</span></span></a></li>'}).join("")+'</ul></div>';
 document.body.appendChild(d);
 var sw=d.querySelector(".sw");if(sw)(function dr(){var cur=SYLA.key()===k;sw.innerHTML='<button type="button" class="bk" aria-pressed="'+cur+'">'+(cur?"⚡ Сила ввімкнена · вимкнути":"⚡ Увімкнути цю силу")+"</button>";sw.firstChild.onclick=function(){TROF.wear(cur?"":k);dr();sw.firstChild.focus()}})();
 var x=function(){if(d.open)d.close();d.remove()};d.querySelector(".tx").onclick=x;d.addEventListener("click",function(e){if(e.target===d)x()});d.addEventListener("close",function(){d.remove()});
 if(d.showModal)d.showModal();else d.setAttribute("open","");
 TROF.view(d.querySelector(".t3w"),k,{lock:!on});
 /* трофей видалили з рюкзака, але він здобутий: можна покласти знову */
 if(on)needSkr().then(function(){return SKR.list({kind:"item"})}).then(function(a){if(a.some(function(r){return r.trophy===k})||!d.isConnected)return;var p=d.querySelector(".ts");p.textContent="Зараз трофея в рюкзаку немає. Поклади його знову, і зможеш узяти в ці середовища.";
  var b=document.createElement("button");b.type="button";b.className="bk";b.textContent="🎒 Покласти в рюкзак";p.after(b);b.onclick=function(){b.disabled=true;png(k).then(function(c){return SKR.put({kind:"item",name:t.n,img:c,from:k,origin:"reward",trophy:k})}).then(function(){b.textContent="✅ Уже в рюкзаку"},function(){b.disabled=false;b.textContent="Не вдалося, спробуй ще раз"})}}).catch(function(){})};
/* ігри з власним збереженням: перевіряємо прогрес, який вони вже пишуть у браузер */
function J(k,d){try{return JSON.parse(localStorage.getItem(k)||"null")||d}catch(e){return d}}
var CHK={fortetsia:function(){var s=J("fort-save",{}).stars||{};return Object.keys(s).some(function(k){return(s[k]||[]).filter(Boolean).length>=11})},
 kosmos:function(){var s=J("kos-save",{});return Object.keys(s).some(function(k){return Array.isArray(s[k])&&s[k].filter(Boolean).length>=10})},
 ferma:function(){var s=J("ferma-save",{});return Object.keys(s).some(function(k){return Array.isArray(s[k])&&s[k].filter(Boolean).length>=7})},
 rybalka:function(){var t=J("ryb-save",{}).trophy||{};return Object.keys(t).some(function(k){return!/^L\d+$/.test(k)})}};
TROF.watch=function(k){var f=CHK[k];if(!f)return;var run=function(){try{if(!got()[k]&&f())TROF.award(k)}catch(e){}};run();setInterval(run,4000);document.addEventListener("visibilitychange",run)};
/* який трофей діє в іграх: "" — жоден. Рюкзак слухає подію "skrynia" й перемальовує слот */
TROF.wear=function(k){try{var e=JSON.parse(localStorage.getItem("inv-eq")||"{}")||{};e.trofK=k||"";delete e.trof;localStorage.setItem("inv-eq",JSON.stringify(e));dispatchEvent(new Event("skrynia"))}catch(x){}};
window.TROF=TROF;needSyla().catch(function(){});
var me=document.currentScript&&document.currentScript.dataset.watch;if(me)TROF.watch(me);
})();
