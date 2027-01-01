/* Шаблони відповідей («re» у вправах і місіях) мусить розуміти браузер: зайве «(?i)» в уроці 020 не давало пройти етап.
   Запуск: node tools/vyrazy_test.js — код виходу 1, якщо є негодящий шаблон. */
const fs=require("fs"),{execSync}=require("child_process");process.chdir(require("path").join(__dirname,".."));
const F=execSync("git ls-files -z -- '*.html' '*.js' '*.json' '*.py'",{maxBuffer:1e9}).toString().split("\0").filter(f=>f&&!/^tools\/arkhiv|^tools\/vyrazy_test|vendor/.test(f)&&fs.existsSync(f));
let n=0,bad=[];
for(const f of F)for(const m of fs.readFileSync(f,"utf8").matchAll(/["']?\b(?:re|rx|pat|pattern|regex)["']?\s*:\s*("(?:[^"\\]|\\.)*")/g)){let v;try{v=JSON.parse(m[1])}catch(e){continue}n++;try{new RegExp(v,"i")}catch(e){bad.push(f+": "+v.slice(0,80)+" — "+e.message)}}
console.log("шаблонів відповідей:",n,"негодящих:",bad.length);if(bad.length){console.log(bad.join("\n"));process.exit(1)}
