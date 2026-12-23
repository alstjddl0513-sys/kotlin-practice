// 코드를 쓰는 칸 (CodeMirror 6).
import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";
import { EditorState } from "@codemirror/state";
import {
  EditorView,
  keymap,
  lineNumbers,
  highlightActiveLine,
  highlightActiveLineGutter,
  drawSelection,
  highlightSpecialChars,
  rectangularSelection,
} from "@codemirror/view";
import { defaultKeymap, history, historyKeymap, indentWithTab } from "@codemirror/commands";
import {
  StreamLanguage,
  HighlightStyle,
  syntaxHighlighting,
  bracketMatching,
  indentOnInput,
  indentUnit,
} from "@codemirror/language";
import { closeBrackets, closeBracketsKeymap } from "@codemirror/autocomplete";
import { highlightSelectionMatches, searchKeymap } from "@codemirror/search";
import { setDiagnostics, lintGutter } from "@codemirror/lint";
import { kotlin } from "@codemirror/legacy-modes/mode/clike";
import { tags as t } from "@lezer/highlight";

// 설명 탭의 코드 색과 맞췄어요.
const highlight = HighlightStyle.define([
  { tag: [t.keyword, t.modifier, t.controlKeyword, t.definitionKeyword], color: "#ff9d6c" },
  { tag: [t.string, t.special(t.string)], color: "#8fd17c" },
  { tag: [t.number, t.bool, t.null, t.atom], color: "#6cc3e8" },
  { tag: [t.comment, t.lineComment, t.blockComment], color: "#8a8f99", fontStyle: "italic" },
  { tag: [t.typeName, t.className], color: "#c39bff" },
  { tag: [t.function(t.variableName), t.definition(t.variableName)], color: "#7aa8ff" },
  { tag: [t.meta, t.annotation], color: "#e5c07b" },
  { tag: t.operator, color: "#d7dae0" },
]);

const theme = EditorView.theme(
  {
    "&": { color: "var(--code-text)", backgroundColor: "var(--code-bg)", height: "100%" },
    ".cm-content": { caretColor: "#fff", fontFamily: "var(--mono)", padding: "12px 0" },
    ".cm-scroller": { fontFamily: "var(--mono)", lineHeight: "1.65", fontVariantLigatures: "none" },
    ".cm-gutters": { backgroundColor: "var(--code-bg)", color: "#5f6470", border: "none" },
    ".cm-activeLine": { backgroundColor: "rgba(255,255,255,0.04)" },
    ".cm-activeLineGutter": { backgroundColor: "rgba(255,255,255,0.06)", color: "#c8ccd4" },
    ".cm-cursor": { borderLeftColor: "#fff", borderLeftWidth: "2px" },
    "&.cm-focused .cm-selectionBackground, .cm-selectionBackground, ::selection": {
      backgroundColor: "rgba(124, 92, 255, 0.45) !important",
    },
    ".cm-matchingBracket": { backgroundColor: "rgba(255,255,255,0.14)", outline: "none" },
    ".cm-selectionMatch": { backgroundColor: "rgba(255,255,255,0.08)" },
    ".cm-lintRange-error": { backgroundImage: "none", textDecoration: "underline wavy #ff6b6b", textUnderlineOffset: "3px" },
    ".cm-lintRange-warning": { backgroundImage: "none", textDecoration: "underline wavy #e5c07b", textUnderlineOffset: "3px" },
    ".cm-tooltip": { backgroundColor: "#2a2c34", color: "#e6e6e6", border: "1px solid #3a3d47" },
    ".cm-panels": { backgroundColor: "#2a2c34", color: "#e6e6e6" },
  },
  { dark: true },
);

const CodeEditor = forwardRef(function CodeEditor({ value, onChange, onRun, label }, ref) {
  const host = useRef(null);
  const view = useRef(null);
  const onChangeRef = useRef(onChange);
  const onRunRef = useRef(onRun);
  onChangeRef.current = onChange;
  onRunRef.current = onRun;

  useEffect(() => {
    const state = EditorState.create({
      doc: value,
      extensions: [
        lineNumbers(),
        highlightActiveLineGutter(),
        highlightSpecialChars(),
        history(),
        drawSelection(),
        indentOnInput(),
        bracketMatching(),
        closeBrackets(),
        rectangularSelection(),
        highlightActiveLine(),
        highlightSelectionMatches(),
        lintGutter(),
        EditorView.lineWrapping,
        indentUnit.of("    "),
        EditorState.tabSize.of(4),
        StreamLanguage.define(kotlin),
        syntaxHighlighting(highlight),
        theme,
        keymap.of([
          { key: "Mod-Enter", run: () => (onRunRef.current?.(), true) },
          ...closeBracketsKeymap,
          ...defaultKeymap,
          ...searchKeymap,
          ...historyKeymap,
          indentWithTab,
        ]),
        EditorView.updateListener.of((u) => {
          if (u.docChanged) onChangeRef.current?.(u.state.doc.toString());
        }),
        EditorView.contentAttributes.of({ "aria-label": label || "코드 편집기", spellcheck: "false", autocorrect: "off", autocapitalize: "off" }),
      ],
    });
    view.current = new EditorView({ state, parent: host.current });
    return () => view.current.destroy();
    // 처음 한 번만 만들어요. 바깥에서 내용을 바꿀 때는 ref.setValue 를 써요.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useImperativeHandle(ref, () => ({
    getValue: () => view.current.state.doc.toString(),
    setValue: (text) => {
      const v = view.current;
      v.dispatch({ changes: { from: 0, to: v.state.doc.length, insert: text } });
      v.dispatch(setDiagnostics(v.state, []));
    },
    focus: () => view.current.focus(),
    goTo: (line, col = 1) => {
      const v = view.current;
      const l = v.state.doc.line(Math.min(Math.max(line, 1), v.state.doc.lines));
      const pos = Math.min(l.from + Math.max(col - 1, 0), l.to);
      v.dispatch({ selection: { anchor: pos }, scrollIntoView: true });
      v.focus();
    },
    // 컴파일 에러를 코드 위에 물결 밑줄로 보여 줘요.
    showDiagnostics: (list) => {
      const v = view.current;
      const doc = v.state.doc;
      const diags = list
        .filter((d) => d.line >= 1 && d.line <= doc.lines)
        .map((d) => {
          const l = doc.line(d.line);
          const from = Math.min(l.from + Math.max(d.col - 1, 0), l.to);
          const word = doc.sliceString(from, l.to).match(/^[\w$]+/);
          const to = word ? from + word[0].length : Math.min(from + 1, l.to);
          return { from, to: Math.max(to, from), severity: d.severity, message: d.message };
        });
      v.dispatch(setDiagnostics(v.state, diags));
    },
  }));

  return <div className="code-editor" ref={host} />;
});

export default CodeEditor;
