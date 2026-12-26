"""Розпізнавання української мови для перевірки записів голосу: Whisper small на чистому onnxruntime + numpy, без інших пакетів.
Файли: small-encoder.int8.onnx, small-decoder.int8.onnx, small-tokens.txt з архіву sherpa-onnx-whisper-small (реліз asr-models проєкту k2-fsa/sherpa-onnx).
  asr(хвиля 16 кГц, тека) → текст;   python3 tools/ozvuchka/rozpiznaty.py /тека файл.mp3 …"""
import base64, functools, subprocess, sys
import numpy as np, onnxruntime as ort

@functools.lru_cache(1)
def model(d):
    so = ort.SessionOptions(); so.intra_op_num_threads = 1; e, c = (ort.InferenceSession(f"{d}/small-{x}.int8.onnx", so) for x in ("encoder", "decoder"))
    return e, c, {int(l.split()[1]): base64.b64decode(l.split()[0]) for l in open(d + "/small-tokens.txt", encoding="utf8") if len(l.split()) == 2}, e.get_modelmeta().custom_metadata_map

def filters():
    n, m = 400, 80; f = np.linspace(0, 8000, n // 2 + 1); k = np.log(6.4) / 27
    top = 15 + np.log(8) / k; x = np.linspace(0, top, m + 2); p = np.where(x < 15, x * 200 / 3, 1000 * np.exp((x - 15) * k)); F = np.zeros((m, len(f)))
    for i in range(m): F[i] = np.maximum(0, np.minimum((f - p[i]) / (p[i + 1] - p[i]), (p[i + 2] - f) / (p[i + 2] - p[i + 1]))) * 2 / (p[i + 2] - p[i])
    return F.astype(np.float32)
MF = filters(); WN = np.hanning(401)[:-1].astype(np.float32)

def mel(x):
    x = np.pad(x, (200, 200), mode="reflect"); n = (len(x) - 400) // 160
    S = np.abs(np.fft.rfft(np.stack([x[i * 160:i * 160 + 400] * WN for i in range(n)]), axis=1)) ** 2
    L = np.log10(np.maximum(MF @ S.T, 1e-10)); return ((np.maximum(L, L.max() - 8) + 4) / 4).astype(np.float32)

def asr(x, d):
    E, D, TOK, META = model(d)
    m = mel(np.concatenate([np.zeros(5000, np.float32), x.astype(np.float32), np.zeros(8000, np.float32)])); M = np.full((1, 80, 3000), m.min(), np.float32); k = min(3000, m.shape[1]); M[0, :, :k] = m[:, :k]
    ck, cv = E.run(None, {E.get_inputs()[0].name: M}); I = [i.name for i in D.get_inputs()]; eot = int(META["eot"])
    tk = [int(t) for t in META["sot_sequence"].split(",")] + [int(META["no_timestamps"])]; tk[1] = int(META["all_language_tokens"].split(",")[META["all_language_codes"].split(",").index("uk")])
    sk = np.zeros((int(META["n_text_layer"]), 1, int(META["n_text_ctx"]), int(META["n_text_state"])), np.float32); sv = sk.copy(); off = 0; out = []
    while len(out) < 60:
        lg, sk, sv = D.run(None, dict(zip(I, [np.array([tk], np.int64), sk, sv, ck, cv, np.array([off], np.int64)]))); off += len(tk); l = lg[0, -1].copy(); l[eot + 1:] = -1e9; t = int(l.argmax())
        if t == eot: break
        out.append(t); tk = [t]
    return b"".join(TOK.get(t, b"") for t in out).decode("utf8", "ignore").strip()

if __name__ == "__main__":
    for f in sys.argv[2:]:
        w = subprocess.run(["ffmpeg", "-v", "error", "-i", f, "-f", "f32le", "-ar", "16000", "-ac", "1", "-"], capture_output=True).stdout
        print(f.split("/")[-1], "|", asr(np.frombuffer(w, np.float32), sys.argv[1]), flush=True)
