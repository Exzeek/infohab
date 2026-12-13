/* Воркер озвучки: рушій sherpa-onnx (WASM) + обрана українська модель Piper */
var M = (new URLSearchParams(self.location.search)).get("m") === "uktts" ? "uktts" : "lada";
var tts = null, t0 = Date.now();
self.Module = {
  locateFile: function (path) { return "a/" + path; },
  setStatus: function (s) {
    var m = /\((\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)\)/.exec(s || "");
    if (m) self.postMessage({ type: "progress", got: +m[1], total: +m[2] });
  },
  onRuntimeInitialized: function () {
    try {
      tts = createOfflineTts(self.Module);
      self.postMessage({ type: "ready", ms: Date.now() - t0, speakers: tts.numSpeakers, rate: tts.sampleRate });
    } catch (e) { self.postMessage({ type: "error", message: String(e && e.message || e) }); }
  }
};
importScripts("a/tts-" + M + ".js", "a/sherpa-onnx-tts.js");
self.onmessage = function (e) {
  var d = e.data;
  if (d.type !== "say" || !tts) return;
  try {
    var t = Date.now();
    var audio = tts.generateWithConfig("", { phonemeCodepoints: d.phonemes, sid: d.sid || 0, speed: d.speed || 1 });
    self.postMessage({ type: "audio", samples: audio.samples, rate: audio.sampleRate, ms: Date.now() - t }, [audio.samples.buffer]);
  } catch (err) { self.postMessage({ type: "error", message: String(err && err.message || err) }); }
};
