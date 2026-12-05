/* 🛠 «Зроби сам»: справжнє середовище теми прямо в місії уроку.
   Середовище (kit.js) у фреймі надсилає postMessage {type:"kit-progress",id,set,d,t},
   а цей скрипт додає етап у місію: прогрес іде в оцінку місії й у рядок «Надіслати вчителю». */
(function(){
var NAMES={pk:"Мій перший ПК і Браузер",providnyk:"Провідник",poshta:"Поштова скринька",dokument:"ДокументЛаб",dyzain:"ДизайнЛаб",prezentatsiia:"ПрезентаціяЛаб",tablytsi:"ТаблиціЛаб",vektor:"ВекторЛаб",git:"Git-тренажер",sortuvannia:"Алгоритми сортування",merezha:"МережаЛаб",zalizo:"ЗалізоЛаб",kibershchyt:"КіберЩит"};
var ICON={pk:"🖥️",providnyk:"🗂️",poshta:"✉️",dokument:"📝",dyzain:"🎨",prezentatsiia:"🎞️",tablytsi:"📊",vektor:"✏️",git:"🌳",sortuvannia:"🔢",merezha:"📡",zalizo:"🔧",kibershchyt:"🛡️"};
var M={
 /* 5 клас */
 TxvzcRe3CvzHG8BNdVc2M2:"zalizo:k5",L39rrBToq3ReSEwSr593La:"pk:k5","9qjcf86eP6ssmSreEP6vrw":"providnyk:k5",T5ykmtB7Cb1jrj612NPwMg:"pk:k5",Wfs6EofehKzvuFArqwKDiK:"providnyk:k5",
 "3i9XUJhUhbzsLLC9RH4Nu7":"pk:b5",VtSneBAg2cX1GxqWt694R5:"pk:b5",AS3Z6jyvsCSeo7wtNBDuJh:"poshta:k5",MSG33miZVGLqpjYh2njw66:"poshta:k5",UfEi7LeEHGCDGms2jR6Kik:"kibershchyt:fishing",
 "2zDGx14F9Sv75rCNmNPgm1":"dokument:redaktor",QLU7Anjn7ZWWYYmqJA1Zeg:"dokument:vilnyi",PHxMoUFxX4A2ZxN81dYpfV:"dokument:tablytsia",Lk8fG8iHCNTRuXmSNhsDmQ:"dokument:tablytsia",Vk2QhHtD9QH3YhGnfgGLwx:"dokument:ogoloshennia",
 "2YPspiwS7A9haMjirZyWQD":"dyzain:d1","6aSxrctS6bPPNpFbgJepvK":"dyzain:d2",X9nbCdZs4iiVfY4Fz2EkJ2:"dyzain:d3",G85ns4SMoDTwyHAx524psk:"dyzain:d1",
 /* 6 клас */
 "4Mr3Y6HsAvQqmEue3qFSD8":"prezentatsiia:t1",HJjmmQxFWAadPEARzkEjDq:"prezentatsiia:t2",Lj3WDcFtEkGRD3aCCK2dvd:"prezentatsiia:t34",Vv2NbYyXxxkyXboqAHJ9wh:"prezentatsiia:t34",PVd5K2nispavnLRa8pLiSQ:"prezentatsiia:t5",
 /* 7 клас */
 StakgYdFDukqyRr92hdEip:"merezha:t1",MMo94uhKC6mW3g6aHw2RK9:"merezha:nas",PuCU88mVk9vHEzbzwNVRRB:"merezha:diag","3iyhWRiGcEuZH4Uk1WkhMj":"merezha:bezpeka",
 ASWq9ocwmUvispX3645dZJ:"dyzain:d4",
 YMB5r73g3wMnJdfmDgbbmm:"dokument:lyst","9Jt7qGReEZDJBU4Js57k2A":"dokument:dyzain",GC6JRPFFj4omqzZAh3v7oY:"dokument:lyst","1j6fFCZeqeUcP6ZK5fuLVi":"dokument:dyzain",Bjb63LwTEF45VdDRDYML1p:"dokument:lyst",
 /* 8 клас */
 FgQS3N1XjpGh8W8CwMEZ37:"tablytsi:zhurnal",DfDF68RboP5h2vipfEzmJz:"tablytsi:zhurnal",JsRRqvqsjRUoyF2MzzzfF8:"tablytsi:koshtorys",Hb9VvjizJ88hKvEj6UwwQc:"tablytsi:koshtorys","4uE7ZtYNUAxGrdhSvALyk9":"tablytsi:liga","3RekHC2EoTmE2uoAmSA5s8":"tablytsi:koshtorys",UtyZQ2wf6ef5PBfDPyJrE2:"tablytsi:liga",
 GVobD5Vjn4X7NYNXDVHb6h:"vektor:v1",Vt3DqTgtzhoYKn2FnmRPh4:"vektor:v1",S7c5KWUGRbNEu9TrDdLVB1:"vektor:v2",GqNfqNjg7yDqGPfhcUZuNM:"vektor:v3","2LWmpGo3y6N1VgbrVAeQVL":"vektor:v4",DJhegJmyrPzp2cCJuhinmE:"vektor:v4",
 A3ufM1tpL6uhWQmQ3Jhakb:"git:basics",
 /* нові симулятори */
 U8QLR2r5Trj3zKfDi4v3Qt:"kibershchyt:fishing",Js44gHxiy3J7WuSQVJJnrT:"kibershchyt:profil",SPZJBzkzhAQqGRheGJxYN8:"kibershchyt:fishing","9LBkEPc8H5Ku4q5888KCEj":"kibershchyt:paroli","3QUAB2hgnxEqMzE3Db4U36":"kibershchyt:profil",
 QMiu51Zf6TzckaCZQaUPp4:"zalizo:arch",K8MkKZpC69zWZXeJFxJm8C:"zalizo:zbirka","5JDvyNwoqUUK5aH2h49V9F":"zalizo:upgrade",VH8MnvDeVEXYMdkwg2GWU1:"kibershchyt:zahyst","12KHdEtH8MmaYzqGG2QhgG":"zalizo:igrovyi",UYwCxdfKGCMiz39XgDguku:"zalizo:upgrade",
 /* 9 клас */
 JuGFtw9mNB64EAszGBmeRU:"tablytsi:mahazyn",S4dg8SUBParR5HB6g8mP5B:"sortuvannia:k9"
};
var lid=(location.pathname.match(/^\/a\/([^\/]+)\/$/)||[])[1],v=lid&&M[lid];
var root=document.getElementById("mRoot");
var LS=window.__LS;if(!v||!root||!LS||!LS.api||typeof LS.api.report!=="function"||document.getElementById("zsCard"))return;var api=LS.api,L=LS.L;
var ID=v.split(":")[0],SET=v.split(":")[1],URL_="/seredovyshcha/"+ID+"/?set="+SET;
function lsg(k,d){try{var x=localStorage.getItem(k);return x==null?d:JSON.parse(x)}catch(e){return d}}
/* стан середовища з localStorage (те саме походження) — прогрес не губиться між уроками */
var env={d:0,t:0,g:null};
(function(){var s=lsg("env-"+ID+"-"+SET,null),m=lsg("env-meta-"+ID,null);if(s&&s.done)env.d=Object.keys(s.done).filter(function(k){return s.done[k]}).length;if(s&&s.res)env.g=s.res.grade;if(m&&m.s&&m.s[SET])env.t=m.s[SET].tot})();
var setName=(function(){var m=lsg("env-meta-"+ID,null);return m&&m.s&&m.s[SET]?m.s[SET].n:""})();
/* ---------- картка етапу ---------- */
var css=document.createElement("style");css.textContent=
".zs{border:3px solid var(--class,#2b8a3e)!important;position:relative}.zs .zsb{height:10px;border-radius:99px;background:var(--line);overflow:hidden;margin:4px 0}.zs .zsb i{display:block;height:100%;width:0;background:var(--ok,#2b8a3e);transition:width .4s}"+
".zs .zst{font-weight:800}.zs .zsa{display:flex;gap:8px;flex-wrap:wrap}.zs .zsa a{text-decoration:none}.zs iframe{width:100%;height:min(86vh,920px);border:1px solid var(--line);border-radius:12px;background:#fff;display:block}"+
".zs .zsnew{position:absolute;top:-12px;right:14px;background:#e8590c;color:#fff;font:800 12px/1 var(--f-body,system-ui);padding:6px 10px;border-radius:99px}";
document.head.appendChild(css);
var card=document.createElement("div");card.className="card zs";card.id="zsCard";
card.innerHTML='<span class="zsnew">новий етап</span><div class="qhead"><h3>🛠 Зроби сам · '+(ICON[ID]||"")+" "+NAMES[ID]+'</h3><span class="pill">справжнє середовище</span></div>'+
 '<p class="how">'+(setName?"Набір «"+setName.replace(/</g,"&lt;")+"». ":"")+'Виконай завдання в середовищі: результат видно одразу, а прогрес зараховується в місію і йде вчителю разом з уроком.</p>'+
 '<div class="zsb"><i id="zsBar"></i></div><div class="zst" id="zsSt"></div>'+
 '<div class="zsa"><button class="btn" type="button" id="zsOpen">▶ Відкрити середовище тут</button><a class="btn ghost" id="zsTab" href="'+URL_+'" target="_blank" rel="opener">↗ На весь екран</a></div><div id="zsBox" hidden></div>';
root.parentNode.insertBefore(card,root.nextSibling);
function paint(){var t=env.t||0,p=t?Math.round(100*env.d/t):0;document.getElementById("zsBar").style.width=p+"%";
 document.getElementById("zsSt").textContent=t?("Виконано "+env.d+" з "+t+(env.d>=t?" ✓ — етап зараховано!":"")+(env.g!=null?" · оцінка в середовищі: "+env.g:"")):"Відкрий середовище, щоб почати";
 card.querySelector(".zsnew").hidden=env.d>0}
document.getElementById("zsOpen").onclick=function(){var b=document.getElementById("zsBox");
 if(!b.firstChild){var f=document.createElement("iframe");f.src=URL_+"&embed=1";f.title=NAMES[ID];f.setAttribute("allow","fullscreen; clipboard-write");f.loading="eager";b.appendChild(f)}
 b.hidden=!b.hidden;this.textContent=b.hidden?"▶ Відкрити середовище тут":"▾ Згорнути середовище";if(!b.hidden)b.scrollIntoView({behavior:"smooth",block:"start"});
 try{LS.start()}catch(e){}};
/* ---------- зарахування в місію ---------- */
var SM=(LS.S&&LS.S.m)||{},orig=api.report,last={score:SM.score||0,items:(SM.items||[]).slice(),label:SM.label||""},EI={code:"С1",done:false,err:0};
api.report=function(r){r=Object.assign({},r||{});
 if(r.items)last.items=r.items;if("score" in r)last.score=r.score||0;if("label" in r)last.label=r.label||"";
 var items=(last.items||[]).filter(function(x){return x!==EI}),n=items.length||((L&&L.mission&&L.mission.stages)||[]).length||1,ef=env.t?Math.min(1,env.d/env.t):0;
 EI.done=env.t>0&&env.d>=env.t;EI.err=EI.done?0:0;
 r.score=((last.score||0)*n+ef)/(n+1);r.label=(last.label?last.label+" · ":"")+"зроби сам: "+env.d+"/"+(env.t||"?");
 if(items.length)r.items=items.concat([EI]);else delete r.items;
 return orig.call(api,r)};
addEventListener("message",function(e){var m=e.data;if(e.origin!==location.origin||!m||m.type!=="kit-progress"||m.id!==ID||m.set!==SET)return;
 var ch=m.d!==env.d||m.t!==env.t||m.g!==env.g;env.d=m.d;env.t=m.t;env.g=m.g;paint();if(ch)api.report({})});
paint();if(env.d)api.report({});
})();
