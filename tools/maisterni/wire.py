import subprocess,sys,re
import json
R="/home/claude/infohab/"
IDS={1:("TxvzcRe3CvzHG8BNdVc2M2",["zbirka"]),2:("L39rrBToq3ReSEwSr593La",["pk","systema"]),3:("9qjcf86eP6ssmSreEP6vrw",["pk","fayly"]),4:("T5ykmtB7Cb1jrj612NPwMg",["pk","nalasht"]),5:("Wfs6EofehKzvuFArqwKDiK",["pk","champ"]),
6:("3i9XUJhUhbzsLLC9RH4Nu7",["pk","net"]),7:("VtSneBAg2cX1GxqWt694R5",["pk","net"]),8:("AS3Z6jyvsCSeo7wtNBDuJh",["pk","poshta"]),9:("MSG33miZVGLqpjYh2njw66",["pk","poshta"]),10:("UfEi7LeEHGCDGms2jR6Kik",["pk","varta"]),11:("G1gh1E2Wu3g4fZLrH46KUb",["pk","varta"]),
12:("2zDGx14F9Sv75rCNmNPgm1",["pk","slovo"]),13:("QLU7Anjn7ZWWYYmqJA1Zeg",["pk","slovo"]),14:("PHxMoUFxX4A2ZxN81dYpfV",["pk","slovo","slovo2"]),15:("Lk8fG8iHCNTRuXmSNhsDmQ",["pk","slovo","slovo2"]),16:("Vk2QhHtD9QH3YhGnfgGLwx",["pk","slovo","slovo2"]),
18:("HqoG8E2wrAuDHucgKxwaWF",["skretch","skr5"]),19:("QEvYKJzGX19rqEb33MoBnA",["skretch","skr5"]),20:("Lt545dW26fMfAtE77xn2Zw",["skretch","skr5"]),21:("MAmecBaMpaBPNYArvoLWAF",["skretch","skr5"]),22:("Q4xa4RqMFUMhHUbNqjg1z9",["skretch","skr5b"]),23:("TAkoby4CAnafLz8yeQy2fz",["skretch","skr5b"]),24:("2tTDWdGwbjfBCNwN9CZeYr",["skretch","skr5b"]),
25:("LtxAo5XY8QhYsTuRKtoox8",["pk","dyzain","dyz5"]),26:("2YPspiwS7A9haMjirZyWQD",["pk","dyzain","dyz5"]),27:("6aSxrctS6bPPNpFbgJepvK",["pk","dyzain","dyz5b"]),28:("X9nbCdZs4iiVfY4Fz2EkJ2",["pk","dyzain","dyz5b"]),29:("G85ns4SMoDTwyHAx524psk",["pk","dyzain","dyz5c"]),
30:("4Mr3Y6HsAvQqmEue3qFSD8",["pk","dyzain","prez","prez6"]),31:("HJjmmQxFWAadPEARzkEjDq",["pk","dyzain","prez","prez6"]),32:("Lj3WDcFtEkGRD3aCCK2dvd",["pk","dyzain","prez","prez6b"]),33:("Vv2NbYyXxxkyXboqAHJ9wh",["pk","dyzain","prez","prez6b"]),34:("PVd5K2nispavnLRa8pLiSQ",["pk","dyzain","prez","prez6c"]),
35:("Rfq81HsqLiHCVyXK8RTuRc",["pk","is6"]),36:("BVZJJsJ8vhKkWvofqz316L",["pk","soft6"]),37:("Krx1AE6LRqV8jsPA821naR",["pk","hmara6"]),38:("1JakwCyrshnHN3PbRupDCT",["pk","navch6"]),39:("1QX7fY9rbfe6nwra1TXcKE",["pk","is6","iot6"]),
40:("U8QLR2r5Trj3zKfDi4v3Qt",["pk","merezha6"]),41:("3QUAB2hgnxEqMzE3Db4U36",["pk","blog6"]),42:("Js44gHxiy3J7WuSQVJJnrT",["pk","soc6"]),43:("SPZJBzkzhAQqGRheGJxYN8",["pk","mesen6"]),44:("9LBkEPc8H5Ku4q5888KCEj",["pk","povod6"]),
45:("CRqWacxbguYmouWeepj2Vu",["skretch","ferma6"]),46:("BthrPx2m7pB7yw56xBuZKz",["skretch","ferma6"]),47:("XrKesVCC143XhihFVw5QEa",["skretch","ferma6","ferma6b"]),48:("Mf6ZQ7tPoTaeboQx2dh2Xd",["skretch","ferma6","ferma6b"]),49:("M6o3dMqfiHVwj1nYSnBRyB",["skretch","ferma6","ferma6c"]),50:("YGLRYDRoPCYySAeHfeBYD7",["skretch","ferma6","ferma6c"]),51:("TQkyo1zRnBeYkYTeB4hepn",["skretch","ferma6","ferma6d"]),52:("839XBKmtDZD95gSGYmLYYC",["skretch","ferma6","ferma6d"]),
53:("2P6KH8dZH66RzTAPPyjDhy",["pk","info6"]),54:("NhaP7vWPikBixtoGdSrB2P",["pk","ark","info6"]),55:("3YTkr1hsyZt9heq97fod8o",["pk","info6b"]),56:("6LCsHUuqLQVkHmvedydD3S",["pk","ark","info6b"]),57:("6WuWG8jshxUGcdhJnK13TJ",["pk","info6c"]),
58:("StakgYdFDukqyRr92hdEip",["pk","kit7","net7"]),59:("MMo94uhKC6mW3g6aHw2RK9",["pk","kit7","net7"]),60:("PuCU88mVk9vHEzbzwNVRRB",["pk","kit7","net7b"]),61:("3iyhWRiGcEuZH4Uk1WkhMj",["pk","kit7","net7b"]),62:("YZXjRzjKEMWvVrq49qu4rM",["pk","kit7","net7b"]),
63:("PbuuPevSDZaCGdz72RngUV",["pk","kit7","sait","web7"]),64:("LcyXWhqQ2vGRSqowYChGQv",["pk","kit7","sait","web7"]),65:("ASWq9ocwmUvispX3645dZJ",["pk","kit7","web7b"]),66:("HguhqF9mDVf4r5AxKvmUmS",["pk","kit7","web7b"])}
for k in map(int,sys.argv[1:]):
    i,sc=IDS[k];p="a/%s/index.html"%i
    s=subprocess.run(["git","-C",R,"show","origin/main:"+p],capture_output=True,text=True).stdout
    js=None
    if "\nmission:{" not in s: # дані уроку одним рядком JSON
        q=re.search(r"window\.L ?= ?(\{.*\});?[ \t]*\n",s);L=json.loads(q.group(1));m=subprocess.run(["node","-e","process.stdout.write(JSON.stringify((eval('var Q={'+require('fs').readFileSync(process.argv[1],'utf8')),Q.mission)))","/home/claude/w/m%d.js"%k],capture_output=True,text=True);assert m.stdout,m.stderr;L["mission"]=json.loads(m.stdout);s=s[:q.start(1)]+json.dumps(L,ensure_ascii=False)+s[q.end(1):]
        js=1
    a=(s.index("window.L") if js else s.index("\nmission:{")+1); ms=[m.start() for m in re.finditer(r"</script><script[^>]*>/\* [=]* ?(Місія|Рушій місії|window.MISSION)",s) if m.start()>a] or [s.index("</script>",a)]; b=ms[0]; c=[m.start() for m in re.finditer(r"</script><script[^>]*>/\* =+ ?Рушій уроку",s) if m.start()>=b][0]
    tags='</script>\n<!-- window.MISSION: жива майстерня -->\n<script src="/site/maisternia.js"></script>'+"".join(('<script src="/seredovyshcha/sheet-engine.js"></script>' if x=="ark" else "")+'<script src="/site/maisternia-%s.js"></script>'%x for x in sc)
    s=(s[:b]+"\n" if js else s[:a]+open("/home/claude/w/m%d.js"%k).read())+tags+s[c+len("</script>"):]
    open(R+p,"w").write(s);print(k,p,len(s))
