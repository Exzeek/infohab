#!/usr/bin/env python3
"""Картки МультСтудії 3D на головній (TOPICS) для 2–7 класу. Ідемпотентно."""
import re
P='/home/claude/infohab/index.html';s=open(P,encoding='utf-8').read()
s=re.sub(r',\{k:\d,r:[^,]+,t:"Середовище",sum:true,title:"(?:МультСтудія 3D|ІнтернетЛаб)[^\n]*?\]\}(?=,|\])','',s)
C=[(2,'"p"','m2','Мій перший мультик'),(3,'"p"','m3','Алгоритми для героїв'),(4,'"p"','m4','Кадр за кадром'),(5,'4','m5','Мій герой оживає'),(6,'4','m5','Мій герой оживає'),(7,'5','m7','Анімований ролик для сайту')]
story="3D-мультстудія: герої в «пластиліновому» стилі, програма дій, кадр за кадром, свій намальований герой, музика й голос. Відео можна зберегти й показати вдома"
add=",".join('{k:%d,r:%s,t:"Середовище",sum:true,title:"МультСтудія 3D: %s",story:"%s",res:[{kind:"Середовище",label:"🎬 %s",url:"seredovyshcha/multstudiia/?set=%s",who:"s"}]}'%(k,r,n,story,n,key) for k,r,key,n in C)
NET=[(3,'2','i3','Інтернет удома в Тимка'),(5,'2','i5','Як подорожує фото: пакети й маршрути'),(7,'1','i7','Мережа без мертвих зон')]
st2="Симулятор: підключи роутер і Wi‑Fi, відправ фото пакетами й подивись, як вони шукають дорогу; обриви кабелю, втрата пакетів, теплова карта Wi‑Fi і mesh"
add+=','+','.join('{k:%d,r:%s,t:"Середовище",sum:true,title:"ІнтернетЛаб: %s",story:"%s",res:[{kind:"Середовище",label:"🌐 %s",url:"seredovyshcha/internet/?set=%s",who:"s"}]}'%(k,r,n,st2,n,key) for k,r,key,n in NET)
anchor='{kind:"Середовище",label:"⭐⭐⭐ Архів проєкту «Космос»",url:"seredovyshcha/providnyk/?set=k5c",who:"s"}]}'
assert anchor in s
s=s.replace(anchor,anchor+","+add,1)
open(P,'w',encoding='utf-8').write(s);print('mult cards',len(C))
