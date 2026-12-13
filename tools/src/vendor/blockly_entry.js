// Набір Blockly для urokinfo: лише ядро й українські повідомлення (власні блоки й код Python задає сторінка).
// Збірка: bash tools/build_vendor.sh → site/vendor/blockly/blockly.js (глобальний window.Blockly)
import * as Blockly from "blockly/core";
import * as uk from "blockly/msg/uk";
Blockly.setLocale(uk);
window.Blockly = Blockly;
