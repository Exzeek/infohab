"""Озвучка «Стежки Піксика» (/stezhka/): голос Тетяни (Piper uk_UA-ukrainian_tts-medium, CC0), наголоси «+» поставлено вручну в кожній фразі.
Потрібно: pip install onnxruntime numpy; ffmpeg; модель (m.onnx, tokens.txt) у теці з MODEL (архів vits-piper-uk_UA-ukrainian_tts-medium з релізу tts-models проєкту k2-fsa/sherpa-onnx).
  MODEL=/шлях python3 tools/ozvuchka/stezhka.py          — пише stezhka/frazy.js (підписи) і stezhka/zvuk/<ключ>.mp3, лише змінені фрази
  python3 tools/ozvuchka/stezhka.py --slovnyk            — звірити наголоси зі словником (marisa-trie, ukrainian-word-stress)
  ASR=/тека (small-encoder.int8.onnx, small-decoder.int8.onnx, small-tokens.txt з sherpa-onnx-whisper-small, pip install sherpa-onnx sherpa-onnx-core) —
      кожну фразу записати до 8 разів і лишити запис, який розпізнавач мови чує найточніше; у звіті ті, що й так нечіткі
Ключ фрази → текст; другий елемент — підпис на екрані, якщо він інший."""
import hashlib, json, os, re, subprocess, sys
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(os.path.dirname(HERE)); DIR = ROOT + "/stezhka"
F = {
 "hi": "Прив+іт! Я П+іксик. Ход+імо ст+ежкою!",
 "dali": "Йдем+о д+алі!",
 "spershu": "Сп+ершу зр+обимо цю спр+аву.",
 "ye1": "Так!", "ye2": "Чуд+ово!", "ye3": "Г+арно вих+одить!", "ye4": "В+ийшло!",
 "maizhe": "М+айже! Спр+обуй ще раз.",
 "pokazhu": "Див+ись, я покаж+у.",
 "n1": "Од+ин.", "n2": "Два.", "n3": "Три.", "n4": "Чот+ири.", "n5": "П'ять.", "n6": "Шість.", "n7": "Сім.", "n8": "В+ісім.",
 # 1. розбуди
 "bat": "П+іксик спить. Торкн+ись ус+іх батар+ейок!",
 "bat2": "Ще тр+ошки! Знайд+и батар+ейки.",
 "batno": "Це щось +інше. Шук+ай батар+ейку!",
 "batok": "Д+оброго р+анку! Сьог+одні ми летим+о до зір+ок!",
 # 2. склади ракету
 "rak": "Склад+и рак+ету! Перетягн+и к+ожну дет+аль на сво+є м+ісце.",
 "rakno": "Пошук+ай для ці+єї дет+алі +інше м+ісце.",
 "korpus": "Прямок+утник. Це к+орпус.", "nis": "Трик+утник. Це ніс рак+ети.", "vikno": "Круг. Це вік+онце.",
 "krylo": "Це крил+о.", "krylo2": "І др+уге крил+о!", "vohon": "А це вог+онь.",
 "rakok": "Рак+ета гот+ова!",
 # 3. погодуй Бульбика
 "yab": "Б+ульбик гол+одний!",
 "y1": "Дай йом+у одн+е +яблуко.", "y2": "Дай йом+у два +яблука.", "y3": "Дай йом+у три +яблука.", "y4": "Дай йом+у чот+ири +яблука.",
 "y5": "Дай йом+у п'ять +яблук.", "y6": "Дай йом+у шість +яблук.", "y7": "Дай йом+у сім +яблук.", "y8": "Дай йом+у в+ісім +яблук.",
 "yknop": "Порах+уй самост+ійно. Кол+и б+уде д+осить, нат+исни зел+ену кн+опку.",
 "ymalo": "Б+ульбик ще гол+одний. Дай ще!", "ybah": "Ой, забаг+ато! Порах+уймо ще раз.",
 "yabok": "Д+якую! Д+уже см+ачно!",
 # 4. пульт
 "pult": "Це пульт рак+ети. Набер+імо сл+ово!",
 "lC": ("Знайд+и л+ітеру ес.", "Знайди літеру С."), "lT": ("Знайд+и л+ітеру те.", "Знайди літеру Т."), "lA": ("Знайд+и л+ітеру а.", "Знайди літеру А."), "lR": ("Знайд+и л+ітеру ер.", "Знайди літеру Р."),
 "lno": "Це +інша л+ітера. Шук+ай д+алі!",
 "pultok": "В+ийшло сл+ово: старт!",
 # 5. стрілки
 "str": "Довед+и П+іксика до з+ірки. Поклад+и стрілк+и, а п+отім нат+исни зел+ену кн+опку!",
 "str2": "Ще одн+а з+ірка! Поклад+и стрілк+и.",
 "str3": "Теп+ер довед+и П+іксика до рак+ети!",
 "stroi": "Ой! Тут не пройт+и. Поклад+и +іншу стр+ілку.",
 "strmalo": "Ще не дійшл+и. Дод+ай стр+ілку!",
 "strok": "Прогр+ама прац+ює!",
 # 6. вогники
 "voh": "В+огники св+ітяться по ч+ерзі. Як+ий б+уде наст+упний?",
 "voh2": "А тут як+ий наст+упний?", "voh3": "Од+ин в+огник загуб+ився. Як+ий?",
 "vohno": "Подив+ись, як в+огники черг+уються.",
 "vohok": "Як+і яскр+аві в+огники!",
 # 7. розмалюй
 "farb": "Розмал+юй рак+ету, як тоб+і под+обається! В+ибери к+олір і торкн+ись рак+ети.",
 "farbok": "Кол+и б+уде гот+ово, нат+исни зел+ену кн+опку.",
 # політ і кінець дня
 "pusk": "П'ять! Чот+ири! Три! Два! Од+ин! Пуск!",
 "fin": "Ур+а! Ми с+еред зір+ок!",
 "finr": "Тво+я рак+ета вже в рюкзак+у.",
 "finb": "На сьог+одні все. П+іксик ляг+ає сп+ати. І ти відпоч+инь. Був+ай!",
 "shche": "Ця ст+ежка вже пр+ойдена. М+ожна пройт+и ще раз.",
}
CAP = {k: v[1] for k, v in F.items() if isinstance(v, tuple)}; F = {k: v[0] if isinstance(v, tuple) else v for k, v in F.items()}
ACC = "\u0301"
def cap(t): return t.replace("+", "")
def acute(t):
    t = re.sub(r"\+([аеєиіїоуюя])", "\\1" + ACC, t.lower())
    return re.sub(r"[^а-яіїєґ" + ACC + r" !',\-.:?]", " ", t)
def key(t): return hashlib.sha1(("1" + t).encode()).hexdigest()[:8]
if "--slovnyk" in sys.argv:
    sys.path.insert(0, HERE); import vymova
    V = "аеєиіїоуюя"
    for k, t in F.items():
        for w in re.findall(r"[а-яіїєґ'+]+", t.lower()):
            b = w.replace("+", "")
            if sum(c in V for c in b) < 2: continue
            d = vymova.speech(b).lower()
            if "+" not in w or d != w: print(k, "|", w, "| словник:", d)
    sys.exit()
open(DIR + "/frazy.js", "w", encoding="utf8").write("/* підписи фраз; збирає tools/ozvuchka/stezhka.py */\nwindow.FR=" + json.dumps({k: [CAP.get(k) or cap(t), key(t)] for k, t in F.items()}, ensure_ascii=False, separators=(",", ":")) + ";\n")
import unicodedata
import numpy as np, onnxruntime as ort
M = os.environ["MODEL"]; SR = 22050
S = ort.InferenceSession(M + "/m.onnx")
TOK = {l.rstrip("\n").rsplit(" ", 1)[0]: int(l.rsplit(" ", 1)[1]) for l in open(M + "/tokens.txt", encoding="utf8") if l.strip()}
def synth(t):
    """Модель навчено на розкладених літерах: «й» = и + ˘, «ї» = і + ¨. Цілі «й» та «ї» в ній порожні й звучать випадково, тому NFD обов'язковий."""
    ids = [1, 0]
    for c in unicodedata.normalize("NFD", t):
        if c in TOK: ids += [TOK[c], 0]
        else: raise SystemExit(f"немає знака {c!r}: {t}")
    ids.append(2)
    x = S.run(None, {"input": np.array([ids], np.int64), "input_lengths": np.array([len(ids)], np.int64), "scales": np.array([.5, 1.18, .6], np.float32), "sid": np.array([2], np.int64)})[0]
    return x.reshape(-1).astype(np.float32)
out = DIR + "/zvuk"; os.makedirs(out, exist_ok=True); st = out + "/.kliuchi.json"
old = json.load(open(st)) if os.path.exists(st) else {}; n = 0
ASR = os.environ.get("ASR"); REC = None
if ASR:
    import difflib, sherpa_onnx
    REC = sherpa_onnx.OfflineRecognizer.from_whisper(encoder=ASR + "/small-encoder.int8.onnx", decoder=ASR + "/small-decoder.int8.onnx", tokens=ASR + "/small-tokens.txt", language="uk", num_threads=2)
def chuty(x, t):
    """0..1, наскільки розпізнане збігається з текстом"""
    y = np.interp(np.arange(0, len(x), SR / 16000), np.arange(len(x)), x).astype(np.float32); s = REC.create_stream()
    s.accept_waveform(16000, np.concatenate([np.zeros(5000, np.float32), y, np.zeros(8000, np.float32)])); REC.decode_stream(s)
    c = lambda w: re.sub(r"[^а-яіїєґ]", "", w.lower())
    return difflib.SequenceMatcher(None, c(s.result.text), c(cap(t))).ratio()
def fraza(k, t):
    parts = []
    for s in re.findall(r"[^.!?]+[.!?]+", t):   # кожне речення окремо, між ними рівна пауза: малечі потрібен час
        x = synth(acute(s.strip())); a = np.flatnonzero(np.abs(x) > .02 * np.abs(x).max()); x = x[max(0, a[0] - 700):a[-1] + 2200]
        parts += [x, np.zeros(int(SR * (.45 if k == "pusk" else .28)), np.float32)]
    x = np.concatenate(parts[:-1]); r = float(np.sqrt((x[np.abs(x) > .01] ** 2).mean())); return x * min(.13 / max(r, 1e-4), .95 / float(np.abs(x).max()))
W = [k for k in F if old.get(k) != key(F[k]) or not os.path.exists(f"{out}/{k}.mp3")]
if os.environ.get("LYSHE"): W = os.environ["LYSHE"].split(",")   # перезаписати лише ці ключі
for k in W:
    x = fraza(k, F[k])
    if REC:
        b = chuty(x, F[k])
        for _ in range(7):
            if b > .97: break
            y = fraza(k, F[k]); q = chuty(y, F[k])
            if q > b: x, b = y, q
        print(k, round(b, 2), flush=True)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-b:a", "40k", "-map_metadata", "-1", "-write_xing", "0", f"{out}/{k}.mp3"], input=x.astype(np.float32).tobytes(), check=True); n += 1
for f in os.listdir(out):
    if f.endswith(".mp3") and f[:-4] not in F: os.remove(f"{out}/{f}")
json.dump({k: key(t) for k, t in F.items()}, open(st, "w"))
print("записано", n, "усього", len(F))
