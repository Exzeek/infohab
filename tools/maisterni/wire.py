import subprocess,sys,re
R="/home/claude/infohab/"
IDS={1:("TxvzcRe3CvzHG8BNdVc2M2",["zbirka"]),2:("L39rrBToq3ReSEwSr593La",["pk","systema"]),3:("9qjcf86eP6ssmSreEP6vrw",["pk","fayly"]),4:("T5ykmtB7Cb1jrj612NPwMg",["pk","nalasht"]),5:("Wfs6EofehKzvuFArqwKDiK",["pk","champ"]),
6:("3i9XUJhUhbzsLLC9RH4Nu7",["pk","net"]),7:("VtSneBAg2cX1GxqWt694R5",["pk","net"]),8:("AS3Z6jyvsCSeo7wtNBDuJh",["pk","poshta"]),9:("MSG33miZVGLqpjYh2njw66",["pk","poshta"]),10:("UfEi7LeEHGCDGms2jR6Kik",["pk","varta"]),11:("G1gh1E2Wu3g4fZLrH46KUb",["pk","varta"]),
12:("2zDGx14F9Sv75rCNmNPgm1",["pk","slovo"]),13:("QLU7Anjn7ZWWYYmqJA1Zeg",["pk","slovo"]),14:("PHxMoUFxX4A2ZxN81dYpfV",["pk","slovo","slovo2"]),15:("Lk8fG8iHCNTRuXmSNhsDmQ",["pk","slovo","slovo2"]),16:("Vk2QhHtD9QH3YhGnfgGLwx",["pk","slovo","slovo2"]),
18:("HqoG8E2wrAuDHucgKxwaWF",["skretch","skr5"]),19:("QEvYKJzGX19rqEb33MoBnA",["skretch","skr5"]),20:("Lt545dW26fMfAtE77xn2Zw",["skretch","skr5"]),21:("MAmecBaMpaBPNYArvoLWAF",["skretch","skr5"]),22:("Q4xa4RqMFUMhHUbNqjg1z9",["skretch","skr5b"]),23:("TAkoby4CAnafLz8yeQy2fz",["skretch","skr5b"]),24:("2tTDWdGwbjfBCNwN9CZeYr",["skretch","skr5b"])}
for k in map(int,sys.argv[1:]):
    i,sc=IDS[k];p="a/%s/index.html"%i
    s=subprocess.run(["git","-C",R,"show","origin/main:"+p],capture_output=True,text=True).stdout
    a=s.index("\nmission:{")+1; ms=[m.start() for m in re.finditer(r"</script><script[^>]*>/\* [=]* ?(Місія|Рушій місії|window.MISSION)",s) if m.start()>a] or [s.index("</script>",a)]; b=ms[0]; c=[m.start() for m in re.finditer(r"</script><script[^>]*>/\* =+ ?Рушій уроку",s) if m.start()>=b][0]
    tags='</script>\n<!-- window.MISSION: жива майстерня -->\n<script src="/site/maisternia.js"></script>'+"".join('<script src="/site/maisternia-%s.js"></script>'%x for x in sc)
    s=s[:a]+open("/home/claude/w/m%d.js"%k).read()+tags+s[c+len("</script>"):]
    open(R+p,"w").write(s);print(k,p,len(s))
