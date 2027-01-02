set -e
python3 /home/claude/infohab/tools/build_ib.py >/dev/null; python3 /home/claude/infohab/tools/build_ib_game.py >/dev/null
# Інфо-двобій: перевірка рівних варіантів у власних темах + теми з підручника з банку Інфо-битви
python3 /home/claude/infohab/tools/build_dvobii.py >/dev/null
cd /home/claude/infohab
node -e '
const fs=require("fs");const h=fs.readFileSync("index.html","utf8");
const sc=[...h.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]).join("\n");
const stub=new Proxy(function(){},{get:(t,k)=>k==Symbol.toPrimitive?()=>"":stub,apply:()=>stub,construct:()=>stub,set:()=>true});
global.document=stub;global.window=global;global.localStorage={getItem:()=>null,setItem(){}};global.location={hash:"",search:"",href:"https://urokinfo.com.ua/",origin:"https://urokinfo.com.ua",pathname:"/"};global.addEventListener=()=>{};global.matchMedia=()=>({matches:false,addEventListener(){}});global.navigator={};global.setTimeout=()=>0;global.setInterval=()=>0;global.history={replaceState(){}};
try{eval(sc+";global.__T=TOPICS;global.__S=SECT;")}catch(e){console.error("ERR",e.message)}
fs.writeFileSync("/tmp/topics.json",JSON.stringify({T:global.__T,S:global.__S}));
const out=[];for(const t of global.__T){for(const r of t.res||[]){out.push({k:t.k,r:t.r,t:t.t,title:t.title,story:t.story||"",kind:r.kind,label:r.label,url:r.url,who:r.who,st:t.st||r.st||""})}}
fs.writeFileSync("/tmp/res.json",JSON.stringify({res:out,sect:global.__S}));'
python3 /home/claude/infohab/tools/islands_x.py >/dev/null
python3 /home/claude/infohab/tools/islands_plus.py >/dev/null
python3 /home/claude/infohab/tools/sem_sets.py >/dev/null
python3 /home/claude/infohab/tools/proekt_tasks.py >/dev/null
python3 /home/claude/infohab/tools/seo_meta.py >/dev/null
python3 /home/claude/infohab/tools/seo_inject.py >/dev/null
node /home/claude/infohab/tools/extract_L.js /home/claude/infohab >/dev/null
python3 /home/claude/infohab/tools/seo_body.py
cp /home/claude/infohab/tools/data/codes.json /tmp/codes_prev.json
python3 /home/claude/infohab/tools/codes.py >/dev/null
# головна: «Теми 2 семестру» за класами
python3 /home/claude/infohab/tools/sem2.py
# «Як учителі використовують urokinfo» (лише справжні історії з дозволом) і «Як ми перевіряємо матеріали»
python3 /home/claude/infohab/tools/dovira.py
python3 /home/claude/infohab/tools/build_pages.py >/dev/null
node /home/claude/infohab/tools/build_lib.js >/dev/null
# назви за кодом для вікна «Я учень» на головній
python3 /home/claude/infohab/tools/kody_nazvy.py
python3 /home/claude/infohab/tools/build_kontrolni.py >/dev/null
python3 /home/claude/infohab/tools/next_map.py >/dev/null
python3 /home/claude/infohab/tools/ready_lessons.py
python3 /home/claude/infohab/tools/post_pages.py
python3 /home/claude/infohab/tools/topic_pages.py
python3 /home/claude/infohab/tools/codes_apply.py
python3 /home/claude/infohab/tools/nav_apply.py
python3 /home/claude/infohab/tools/add_mult.py >/dev/null
python3 /home/claude/infohab/tools/env_index.py
python3 /home/claude/infohab/tools/env_media.py
python3 /home/claude/infohab/tools/og_apply.py
python3 /home/claude/infohab/tools/fonts_apply.py
python3 /home/claude/infohab/tools/ktp_data.py >/dev/null && python3 /home/claude/infohab/tools/ktp_authors.py >/dev/null && python3 /home/claude/infohab/tools/ktp_pages.py >/dev/null
python3 /home/claude/infohab/tools/landing_pages.py
python3 /home/claude/infohab/tools/seo_fix.py
python3 /home/claude/infohab/tools/stats_apply.py
# дизайн-система: --ok і --c-text (DESIGN.md)
python3 /home/claude/infohab/tools/env_seo.py
# семантичне ядро (18.12.2026): title/опис за запитами, тексти для повноекранних застосунків, сторінки авторів, /kvesty/
python3 /home/claude/infohab/tools/seo_core.py
# екрани тем 2–4 класу, проєкти, ігри розділів, білети: назва, опис, h1, текст і посилання з даних сторінки (26.12.2026)
python3 /home/claude/infohab/tools/ekrany_seo.py
python3 /home/claude/infohab/tools/ds_apply.py
python3 /home/claude/infohab/tools/og_pages.py
# дати в sitemap — після всіх кроків, що змінюють сторінки з sitemap (seo_fix, stats_apply), інакше вони щоразу «сьогодні»
python3 /home/claude/infohab/tools/sitemap_lastmod.py
# останнім: canonical на саму сторінку + опис для пошуку там, де їх немає (Search Console, 3.12.2026)
python3 /home/claude/infohab/tools/seo_canon.py
# «чому», підказки після помилки, «Що ми вивчили» (ігрова біблія, правила 1, 3, 9)
python3 /home/claude/infohab/tools/misto_apply.py
python3 /home/claude/infohab/tools/zmist_apply.py
# запитання, підказка, пояснення й нове завдання після помилки, режими оцінки (аудит, робота 4)
python3 /home/claude/infohab/tools/pidkazky_apply.py
# 2–4 клас: екранна клавіатура й вправи вміщаються на телефоні (перевірка — krai_test.py)
python3 /home/claude/infohab/tools/klava_apply.py
# сигналізація поломок: буфер ранніх помилок у <head> (до site/err.js)
python3 /home/claude/infohab/tools/err_apply.py
# місце під шапку, щоб сторінка не стрибала, коли шапка з'являється
python3 /home/claude/infohab/tools/bar_space.py
# «Надіслати вчителю»: оцінка йде в Пульт за кодом із 5 цифр, без коду — картка результату (старі слова про Google Форму зупиняють збірку)
python3 /home/claude/infohab/tools/otsinky_apply.py
# версія кешу sw.js з вмісту файлів (замість ручного підняття V)
python3 /home/claude/infohab/tools/sw_version.py
