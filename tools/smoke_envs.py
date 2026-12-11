"""Димовий тест доробок середовищ (викликається з smoke.py).
МультСтудія 3D: скасувати/повернути, копія кадру, кілька сцен, «Усі сцени», гучність.
РобоАрена 3D: умови з І/НЕ, ланцюжок «чому», підказки й порівняння після бою, код робота, таблиця чемпіонів."""

MS = r"""async()=>{const M=window.__MS,w=ms=>new Promise(r=>setTimeout(r,ms)),e=[];
 document.querySelectorAll('dialog[open]').forEach(d=>d.close());
 M.addActor('cat');M.addActor('fox');await w(50);document.querySelector('#pal [data-a="walk"]').click();await w(600);
 const n=M.D.actors[1].script.length;M.undo();await w(50);if(M.D.actors[1].script.length!==n-1)e.push('Скасувати не прибрало блок');
 M.redo();await w(50);if(M.D.actors[1].script.length!==n)e.push('Повернути не відновило блок');
 M.scAdd();await w(100);if(M.scList().length!==2||M.D.sc!==1)e.push('нова сцена не додалась');
 document.querySelector('#pal [data-a="jump"]').click();await w(50);
 M.play({all:1});const seen=new Set();for(let i=0;i<80;i++){seen.add(M.D.sc);await w(100);if(!document.querySelector('#hint').textContent.includes('Сцена'))break}
 if(seen.size<2||!M.L.allPlayed)e.push('«Усі сцени» не програли обидві сцени');
 document.querySelector('#mFr').click();await w(200);M.shot();await w(200);M.copyFrame();await w(200);if(M.D.frames.length!==2)e.push('копія кадру не з\'явилась');
 document.querySelector('#bVol').click();await w(50);const v=document.querySelector('#vM');v.value=30;v.dispatchEvent(new Event('input'));document.querySelector('#dlgX').click();
 if(!M.D.vol||M.D.vol.m!==30)e.push('повзунок гучності музики не працює');return e}"""

RA = r"""async()=>{const A=window.__RA,w=ms=>new Promise(r=>setTimeout(r,ms)),e=[];
 document.querySelectorAll('dialog[open]').forEach(d=>d.close());
 A.D.rules=[{c:"see",n:1,c2:"bonus",a:"bonus"},{c:"always",a:"patrol"},{c:"see",a:"attack"}];A.D.mode="survival";A.go("prog");await w(100);
 if(!document.querySelectorAll('#rules .neg').length)e.push('немає кнопок НЕ/І');
 if(!A.staticTips(A.D.rules,"survival").some(x=>/вище .*Завжди/.test(x.t)))e.push('немає підказки про правило після «Завжди»');
 const d=A.botParse(A.botCode());if(A.progHash(d.rules)!==A.progHash(A.D.rules))e.push('код робота не відновлює програму');
 A.go("arena");await w(50);A.battle(60);await w(100);for(let i=0;i<60;i++)A.tick(.05);
 if(!/Чому|Перше|Перевірені|вибув|Оглушений/.test(document.querySelector('#liveRule').textContent))e.push('немає ланцюжка «чому»');
 for(let i=0;i<1400&&A.sim&&!A.sim.over;i++)A.tick(.05);await w(2900);
 if(!/Підказки після бою/.test(document.querySelector('#pRes').textContent))e.push('немає підказок після бою');
 A.D.rules=[{c:"always",a:"attack"}];A.go("arena");await w(50);A.battle(60);await w(100);for(let i=0;i<1400&&A.sim&&!A.sim.over;i++)A.tick(.05);await w(2900);
 if(!/Порівняння з попередньою версією/.test(document.querySelector('#pRes').textContent))e.push('немає порівняння версій');
 const c0=A.champsGet().length;document.querySelector('#again').click();await w(50);document.querySelector('#tour').click();await w(100);
 for(let k=0;k<6&&!document.querySelector('.champ');k++){const f=document.querySelector('#tFast');if(!f)break;f.click();await w(150)}
 if(A.champsGet().length!==c0+1)e.push('чемпіон не потрапив у таблицю');return e}"""


def run(browser, base, problems):
    for path, js, name in (("/seredovyshcha/multstudiia/?set=s5", MS, "МультСтудія"), ("/seredovyshcha/roboarena/?set=a8", RA, "РобоАрена")):
        pg = browser.new_page(viewport={"width": 1280, "height": 900})
        errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        try:
            pg.goto(base + path)
            pg.wait_for_timeout(1500)
            for x in pg.evaluate(js):
                problems.append(f"{name}: {x}")
        except Exception as e:
            problems.append(f"{name}: тест доробок упав: {e}")
        for x in errs:
            problems.append(f"{name}: помилка JS: {x}")
        pg.close()
