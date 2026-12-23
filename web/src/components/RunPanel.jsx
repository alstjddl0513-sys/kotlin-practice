// "코드 실행" 탭: 코드를 쓰고 내 PC 실행기로 돌려 봐요.
import { useCallback, useEffect, useRef, useState } from "react";
import CodeEditor from "./CodeEditor.jsx";
import { runCode, compileHint, runtimeHint, runtimeLine } from "../runner.js";
import { RunnerStatus, useRunner } from "./RunnerStatus.jsx";
import { CODE_IMPORTED } from "../settings.js";

const codeKey = (n) => `kotlin-practice:code:v1:${n}`;
const stdinKey = (n) => `kotlin-practice:stdin:v1:${n}`;

const STATUS = {
  ok: { label: "실행 성공", tone: "good" },
  compile_error: { label: "컴파일 에러", tone: "bad" },
  compile_timeout: { label: "컴파일 시간 초과", tone: "bad" },
  no_main: { label: "main 함수 없음", tone: "bad" },
  runtime_error: { label: "실행 중 에러", tone: "bad" },
  timeout: { label: "시간 초과 (10초)", tone: "bad" },
  output_limit: { label: "출력이 너무 많아요", tone: "bad" },
};

const BLANK = "fun main() {\n    \n}\n";
const isMac = typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform);

export default function RunPanel({ chapter }) {
  const n = chapter.n;
  const editor = useRef(null);
  const [code] = useState(() => localStorage.getItem(codeKey(n)) ?? chapter.practice);
  const [stdin, setStdin] = useState(() => localStorage.getItem(stdinKey(n)) ?? "");
  const [usesInput, setUsesInput] = useState(() => /readln|readLine/.test(code));
  const [runner, recheck] = useRunner();
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState(null);
  const [failure, setFailure] = useState(null);
  const saveTimer = useRef(null);

  const onChange = (text) => {
    setUsesInput(/readln|readLine/.test(text));
    clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => localStorage.setItem(codeKey(n), text), 400);
  };

  useEffect(() => () => clearTimeout(saveTimer.current), []);

  // 백업을 가져오면 편집기와 입력값도 가져온 내용으로 바꿔요.
  useEffect(() => {
    const onImported = () => {
      clearTimeout(saveTimer.current); // 가져오기 직전에 친 글자가 가져온 코드를 덮어쓰지 않게
      const text = localStorage.getItem(codeKey(n)) ?? chapter.practice;
      editor.current?.setValue(text);
      setUsesInput(/readln|readLine/.test(text));
      setStdin(localStorage.getItem(stdinKey(n)) ?? "");
      setResult(null);
      setFailure(null);
    };
    window.addEventListener(CODE_IMPORTED, onImported);
    return () => window.removeEventListener(CODE_IMPORTED, onImported);
  }, [n, chapter.practice]);

  const onStdin = (e) => {
    setStdin(e.target.value);
    localStorage.setItem(stdinKey(n), e.target.value);
  };

  const run = useCallback(async () => {
    if (running) return;
    const text = editor.current.getValue();
    localStorage.setItem(codeKey(n), text);
    setRunning(true);
    setFailure(null);
    editor.current.showDiagnostics([]);
    try {
      const data = await runCode({ code: text, stdin, label: `${n}장` });
      setResult(data);
      editor.current?.showDiagnostics(data.compile?.diagnostics || []);
      if (runner.state !== "online") recheck();
    } catch (e) {
      setResult(null);
      setFailure(e.message);
      recheck();
    } finally {
      setRunning(false);
    }
  }, [running, n, stdin, runner.state, recheck]);

  const reset = (text, what) => {
    if (!window.confirm(`지금 쓴 코드를 지우고 ${what}(으)로 바꿀까요?`)) return;
    editor.current.setValue(text);
    localStorage.setItem(codeKey(n), text);
    setResult(null);
    editor.current.focus();
  };

  const online = runner.state === "online";

  return (
    <div className="run-view">
      <RunnerStatus runner={runner} onRetry={recheck} />

      <div className="run-layout">
        <section className="run-editor" aria-label="코드">
          <div className="run-toolbar">
            <span className="file-path">Main.kt</span>
            <div className="run-toolbar-actions">
              <button className="button small ghost" onClick={() => reset(chapter.practice, "연습장 파일")}>
                연습장 파일로
              </button>
              <button className="button small ghost" onClick={() => reset(BLANK, "빈 main")}>
                빈 main 으로
              </button>
              <button className="button small primary run-button" onClick={run} disabled={running || !online}>
                {running ? "실행 중..." : "▶ 실행"}
                <kbd>{isMac ? "⌘" : "Ctrl"}+Enter</kbd>
              </button>
            </div>
          </div>
          <CodeEditor ref={editor} value={code} onChange={onChange} onRun={run} label={`${n}장 코드`} />
          <p className="run-tip muted">
            쓴 코드는 이 브라우저에 자동으로 저장돼요. 따라 쓰기 예제는 주석(//) 바로 아래 빈 줄에 써 보세요.
          </p>
        </section>

        <section className="run-io" aria-label="입력과 결과">
          <label className="io-box">
            <span className="io-title">
              입력값 (stdin)
              {usesInput && <span className="tag">readln 사용 중</span>}
            </span>
            <textarea
              className="stdin"
              value={stdin}
              onChange={onStdin}
              placeholder={usesInput ? "readln() 이 읽을 값을 한 줄에 하나씩 적으세요" : "readln() 을 쓸 때만 필요해요"}
              rows={usesInput ? 4 : 2}
              spellCheck={false}
            />
          </label>

          <div className="io-box result-box" aria-live="polite">
            <span className="io-title">실행 결과</span>
            <Result result={result} failure={failure} running={running} onGoTo={(l, c) => editor.current.goTo(l, c)} />
          </div>
        </section>
      </div>
    </div>
  );
}

export function Result({ result, failure, running, onGoTo }) {
  if (running) return <p className="muted result-empty">컴파일하고 실행하는 중이에요... (보통 2~5초)</p>;
  if (failure) return <p className="error-box">실행기와 연결이 끊겼어요: {failure}</p>;
  if (!result) return <p className="muted result-empty">▶ 실행을 누르면 여기에 결과가 나와요.</p>;

  const s = STATUS[result.status] || { label: result.status, tone: "bad" };
  const errors = (result.compile?.diagnostics || []).filter((d) => d.severity === "error");
  const warnings = (result.compile?.diagnostics || []).filter((d) => d.severity === "warning");
  const run = result.run;
  const rtHint = run?.stderr ? runtimeHint(run.stderr) : null;
  const rtLine = run?.stderr ? runtimeLine(run.stderr) : null;

  return (
    <div className="result">
      <div className="result-head">
        <span className={`status-chip ${s.tone}`}>{s.label}</span>
        <span className="muted">
          컴파일 {(result.compile.ms / 1000).toFixed(1)}초
          {run && ` · 실행 ${(run.ms / 1000).toFixed(2)}초`}
        </span>
      </div>

      {errors.length > 0 && (
        <ul className="diag-list">
          {errors.map((d, i) => {
            const hint = compileHint(d.message);
            return (
              <li key={i}>
                <button className="diag-line" onClick={() => onGoTo(d.line, d.col)} title="그 줄로 이동">
                  {d.line}번째 줄
                </button>
                <span className="diag-msg">{d.message}</span>
                {hint && <span className="diag-hint">💡 {hint}</span>}
              </li>
            );
          })}
        </ul>
      )}
      {result.status === "compile_error" && errors.length === 0 && (
        <pre className="output err">{result.compile.output}</pre>
      )}
      {result.status === "no_main" && (
        <p className="diag-hint">💡 실행하려면 fun main() {"{ ... }"} 이 있어야 해요.</p>
      )}

      {run && (
        <>
          <pre className={`output ${run.stdout ? "" : "empty"}`}>{run.stdout || "(출력 없음)"}</pre>
          {run.stderr && (
            <>
              {rtLine && (
                <button className="diag-line" onClick={() => onGoTo(rtLine)}>
                  {rtLine}번째 줄에서 멈췄어요
                </button>
              )}
              {rtHint && <p className="diag-hint">💡 {rtHint}</p>}
              <pre className="output err">{run.stderr}</pre>
            </>
          )}
          {result.status === "timeout" && (
            <p className="diag-hint">💡 10초 안에 끝나지 않았어요. 끝나지 않는 반복문(while)이 있거나, readln() 이 입력을 기다리고 있지 않은지 확인하세요.</p>
          )}
          {result.status === "output_limit" && (
            <p className="diag-hint">💡 출력이 너무 길어서 중간에 멈췄어요. 반복문이 끝없이 돌고 있지 않은지 확인하세요.</p>
          )}
        </>
      )}

      {warnings.length > 0 && (
        <details className="warn-list">
          <summary>경고 {warnings.length}개 (실행에는 문제없어요)</summary>
          <ul>
            {warnings.map((d, i) => (
              <li key={i}>
                <button className="diag-line" onClick={() => onGoTo(d.line, d.col)}>
                  {d.line}번째 줄
                </button>{" "}
                {d.message}
              </li>
            ))}
          </ul>
        </details>
      )}
    </div>
  );
}
