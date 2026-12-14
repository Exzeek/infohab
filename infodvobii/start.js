/* Інфо-двобій: час відкриття (15 грудня 2026, 9:15 за Києвом = 07:15 UTC) і таймер зворотного відліку */
(function () {
  var START = Date.UTC(2026, 11, 15, 7, 15, 0);
  window.DV_START = START;
  window.dvOpen = function () { return Date.now() >= START };
  function two(n) { return (n < 10 ? "0" : "") + n }
  /* малює плитки «год · хв · с» у el щосекунди; коли час настав — кличе done() один раз */
  window.dvCountdown = function (el, done) {
    var fired = false, t;
    function tick() {
      var ms = START - Date.now();
      if (ms <= 0) { clearInterval(t); if (!fired) { fired = true; done && done() } return }
      var s = Math.floor(ms / 1000), d = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600), m = Math.floor(s % 3600 / 60), c = s % 60;
      var parts = (d ? [[d, "дн"]] : []).concat([[two(h), "год"], [two(m), "хв"], [two(c), "с"]]);
      el.innerHTML = parts.map(function (p) { return '<span class="dvt"><b>' + p[0] + '</b><small>' + p[1] + '</small></span>' }).join("");
      el.setAttribute("aria-label", "До старту: " + (d ? d + " дн " : "") + h + " год " + m + " хв");
    }
    tick(); t = setInterval(tick, 1000);
    return function () { clearInterval(t) };
  };
})();
