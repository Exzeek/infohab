/**
 * Щоденне прибирання бази Пульта (Firebase Realtime Database, гілка s/).
 * Ті самі правила, що й у /pult/, але на сервері — працює, навіть якщо вчитель
 * більше не відкрив Пульт:
 *   - живий урок (без meta.hw): видаляється через 1 добу після створення (meta.t);
 *   - домашнє (meta.hw = 1): через 7 днів після терміну (meta.due);
 *   - запис без meta (обірваний): видаляється.
 *
 * Встановлення — див. README.md у цій папці. Ключі не потрібні: скрипт працює
 * від імені власника проєкту Firebase.
 */
var DB = 'https://urokinfo-fb77b-default-rtdb.europe-west1.firebasedatabase.app/';
var DAY = 864e5;

function cleanup() {
  var now = Date.now();
  var codes = call_('s', 'GET', { shallow: 'true' }) || {};
  var deleted = [], kept = 0;
  Object.keys(codes).forEach(function (c) {
    var m = call_('s/' + c + '/meta', 'GET');
    var old = !m ||
      (m.hw ? (m.due && now > m.due + 7 * DAY) : (m.t && now - m.t > DAY));
    if (old) { call_('s/' + c, 'DELETE'); deleted.push(c); } else kept++;
  });
  console.log('Видалено: ' + deleted.length + ' (' + deleted.join(', ') + '), залишено: ' + kept);
}

/** Один раз: створює щоденний запуск о 3:00. */
function install() {
  ScriptApp.getProjectTriggers().forEach(function (t) {
    if (t.getHandlerFunction() === 'cleanup') ScriptApp.deleteTrigger(t);
  });
  ScriptApp.newTrigger('cleanup').timeBased().everyDays(1).atHour(3).create();
  cleanup();
}

function call_(path, method, params) {
  var q = Object.keys(params || {}).map(function (k) { return k + '=' + params[k]; }).join('&');
  var r = UrlFetchApp.fetch(DB + path + '.json' + (q ? '?' + q : ''), {
    method: method,
    headers: { Authorization: 'Bearer ' + ScriptApp.getOAuthToken() },
    muteHttpExceptions: true
  });
  if (r.getResponseCode() >= 300) throw new Error(method + ' ' + path + ': ' + r.getResponseCode() + ' ' + r.getContentText());
  return JSON.parse(r.getContentText() || 'null');
}
