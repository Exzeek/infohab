// Набір CodeMirror 6 для urokinfo: редактор Python із підказками помилок українською (site/pyed.js) і JavaScript (ГраЛаб).
// Збірка: bash tools/build_vendor.sh → site/vendor/codemirror/cm.js (глобальний window.CM)
export { EditorView, keymap, lineNumbers, highlightActiveLine, highlightActiveLineGutter, drawSelection, placeholder } from "@codemirror/view";
export { EditorState, Compartment } from "@codemirror/state";
export { defaultKeymap, history, historyKeymap, indentWithTab, insertNewlineAndIndent } from "@codemirror/commands";
export { StreamLanguage, syntaxHighlighting, HighlightStyle, indentUnit, bracketMatching, indentOnInput } from "@codemirror/language";
export { autocompletion, closeBrackets, closeBracketsKeymap, completionKeymap } from "@codemirror/autocomplete";
export { linter, lintGutter, forceLinting } from "@codemirror/lint";
export { tags as t } from "@lezer/highlight";
export { mkPython } from "@codemirror/legacy-modes/mode/python";
export { javascript } from "@codemirror/legacy-modes/mode/javascript";
