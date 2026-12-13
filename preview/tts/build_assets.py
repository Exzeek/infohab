#!/usr/bin/env python3
"""Збирає ресурси прев'ю озвучки в preview/tts/a/ (тека не в git).

Бере офіційні релізи sherpa-onnx (Apache-2.0) і голоси Piper для української:
  * рушій sherpa-onnx WASM (зі збірки vits-piper-en_US, модель з неї викидаємо);
  * piper-phonemize WASM + espeak-ng-data, урізані до української;
  * моделі uk_UA-lada-x_low (≈20 МБ) і uk_UA-ukrainian_tts-medium (≈77 МБ, голоси Лада, Микита, Тетяна).
Для кожної моделі пишемо свою копію glue-скрипту з власним .data-пакетом (model.onnx + tokens.txt).
"""
import io, json, os, re, shutil, sys, tarfile, urllib.request

VER = "2.0.4"
REL = "https://github.com/k2-fsa/sherpa-onnx/releases/download"
BASE = f"sherpa-onnx-wasm-simd-{VER}-vits-piper-en_US-libritts_r-medium"
MODELS = {"lada": "vits-piper-uk_UA-lada-x_low", "uktts": "vits-piper-uk_UA-ukrainian_tts-medium"}
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "a")
CACHE = os.environ.get("TTS_CACHE", os.path.join(HERE, ".cache"))


def fetch(url, name):
    os.makedirs(CACHE, exist_ok=True)
    p = os.path.join(CACHE, name)
    if not os.path.exists(p):
        print("↓", url)
        urllib.request.urlretrieve(url, p)
    return p


def untar(p):
    d = p.replace(".tar.bz2", "")
    if not os.path.isdir(d):
        with tarfile.open(p) as t:
            t.extractall(os.path.dirname(p), filter="data")
    return d


META = re.compile(r"loadPackage\(\{files:\[(.*?)\],remote_package_size:(\d+)\}\)")


def repack(glue_src, data_src, keep, rename, add=()):
    """Повертає (новий glue, нові байти .data): лишає файли з keep(name), додає add=[(ім'я, байти)]."""
    s = open(glue_src, encoding="utf-8").read()
    m = META.search(s)
    files = json.loads("[" + re.sub(r'(\w+):', r'"\1":', m.group(1)) + "]")
    raw = open(data_src, "rb").read() if data_src else b""
    buf, meta = io.BytesIO(), []
    for f in files:
        if keep(f["filename"]):
            st = buf.tell(); buf.write(raw[f["start"]:f["end"]])
            meta.append({"filename": f["filename"], "start": st, "end": buf.tell()})
    for name, data in add:
        st = buf.tell(); buf.write(data)
        meta.append({"filename": name, "start": st, "end": buf.tell()})
    js = ",".join('{filename:%s,start:%d,end:%d}' % (json.dumps(x["filename"], ensure_ascii=False), x["start"], x["end"]) for x in meta)
    s = s[:m.start()] + "loadPackage({files:[%s],remote_package_size:%d})" % (js, buf.tell()) + s[m.end():]
    for a, b in rename:
        s = s.replace(a, b)
    return s, buf.getvalue()


def main():
    base = untar(fetch(f"{REL}/v{VER}/{BASE}.tar.bz2", BASE + ".tar.bz2"))
    os.makedirs(OUT, exist_ok=True)
    shutil.copy(os.path.join(base, "sherpa-onnx-wasm-main-tts.wasm"), OUT)
    shutil.copy(os.path.join(base, "sherpa-onnx-tts.js"), OUT)
    # espeak-ng: лише українська й спільні фонемні таблиці
    pp = os.path.join(base, "piper-phonemize")
    shutil.copy(os.path.join(pp, "piper-phonemize-wasm-main.wasm"), OUT)
    shutil.copy(os.path.join(pp, "piper-phonemize.js"), OUT)
    need = re.compile(r"/espeak-ng-data/(phon\w+|intonations|uk_dict|lang/zle/uk)$")
    js, data = repack(os.path.join(pp, "piper-phonemize-wasm-main.js"), os.path.join(pp, "piper-phonemize-wasm-main.data"),
                      lambda n: bool(need.search(n)), [])
    open(os.path.join(OUT, "piper-phonemize-wasm-main.js"), "w", encoding="utf-8").write(js)
    open(os.path.join(OUT, "piper-phonemize-wasm-main.data"), "wb").write(data)
    print("espeak-ng-data:", len(data) // 1024, "КБ")
    for key, rel in MODELS.items():
        d = untar(fetch(f"{REL}/tts-models/{rel}.tar.bz2", rel + ".tar.bz2"))
        onnx = [f for f in os.listdir(d) if f.endswith(".onnx")][0]
        js, data = repack(os.path.join(base, "sherpa-onnx-wasm-main-tts.js"), None, lambda n: False,
                          [("sherpa-onnx-wasm-main-tts.data", f"tts-{key}.data")],
                          add=[("/model.onnx", open(os.path.join(d, onnx), "rb").read()),
                               ("/tokens.txt", open(os.path.join(d, "tokens.txt"), "rb").read())])
        open(os.path.join(OUT, f"tts-{key}.js"), "w", encoding="utf-8").write(js)
        open(os.path.join(OUT, f"tts-{key}.data"), "wb").write(data)
        print(key, len(data) // 1048576, "МБ")


if __name__ == "__main__":
    sys.exit(main())
