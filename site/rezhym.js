/* Чотири режими оцінювання уроку (аудит, робота 4). Вибирає вчитель у Пульті або на сторінці «Провести урок»;
   режим лежить у завданні уроку: meta.tasks[i].rm = n|z|k|b, tm = 1 — час впливає на оцінку, rv = 1 — учитель відкрив правильні відповіді (обидва лише контрольний).
   Список L пише tools/pidkazky_apply.py: уроки, де є запитання після помилки, підказка, пояснення й нове завдання. */
window.REZH={
 M:{n:["Навчальний","Помилки оцінку не знижують."],z:["Звичайний","Після помилки вправа дає пів бала."],k:["Контрольний","Без підказок. Правильні відповіді учні побачать, коли ви їх відкриєте в Пульті або завершите урок."],b:["Без оцінки","Ви бачите, що зроблено, оцінки немає."]},
 L:[/*L*/"TxvzcRe3CvzHG8BNdVc2M2","L39rrBToq3ReSEwSr593La","9qjcf86eP6ssmSreEP6vrw","T5ykmtB7Cb1jrj612NPwMg","Wfs6EofehKzvuFArqwKDiK","3i9XUJhUhbzsLLC9RH4Nu7","VtSneBAg2cX1GxqWt694R5","AS3Z6jyvsCSeo7wtNBDuJh","MSG33miZVGLqpjYh2njw66","UfEi7LeEHGCDGms2jR6Kik","G1gh1E2Wu3g4fZLrH46KUb","2zDGx14F9Sv75rCNmNPgm1","QLU7Anjn7ZWWYYmqJA1Zeg","PHxMoUFxX4A2ZxN81dYpfV","Lk8fG8iHCNTRuXmSNhsDmQ","Vk2QhHtD9QH3YhGnfgGLwx","A5F7QdrJfhdMaaFkBNdjRb","HqoG8E2wrAuDHucgKxwaWF","QEvYKJzGX19rqEb33MoBnA","Lt545dW26fMfAtE77xn2Zw","MAmecBaMpaBPNYArvoLWAF","Q4xa4RqMFUMhHUbNqjg1z9","TAkoby4CAnafLz8yeQy2fz","2tTDWdGwbjfBCNwN9CZeYr","LtxAo5XY8QhYsTuRKtoox8","2YPspiwS7A9haMjirZyWQD","6aSxrctS6bPPNpFbgJepvK","X9nbCdZs4iiVfY4Fz2EkJ2","G85ns4SMoDTwyHAx524psk"/*/L*/],
 has:function(u){try{var m=/\/a\/([A-Za-z0-9]{20,})\//.exec(u||"");return!!m&&this.L.indexOf(m[1])>=0}catch(e){return false}},
 /* вибір одним рядком: <select> з чотирма режимами */
 opts:function(v){var s="";for(var k in this.M)s+='<option value="'+k+'"'+(k===(v||"z")?" selected":"")+">"+this.M[k][0]+"</option>";return s}
};
