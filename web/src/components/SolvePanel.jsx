// 연습 문제 풀기: 코드를 써서 제출하면 테스트 케이스로 채점해요. (백준·프로그래머스처럼)
import { useCallback, useEffect, useRef, useState } from "react";
import CodeEditor from "./CodeEditor.jsx";
import { RunnerStatus, useRunner } from "./RunnerStatus.jsx";
import { judgeCode, compileHint, runtimeHint, runtimeLine } from "../runner.js";
import { compareOutput, extractPrompts, firstDiffLine, normalize } from "../judge.js";
import { chapterHref, solveHref } from "../router.js";
import { isAnswerLocked, LOCK_CONFIRM, useSettings, CODE_IMPORTED } from "../settings.js";

const TEMPLATE = "fun main() {\n    \n}\n";
const codeKey = (id) => `kotlin-practice:solve:v1:${id}`;
const isMac = typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform);

const VERDICT = {
  ac: { label: "맞았습니다!!", tone: "good" },
  free: { label: "통과", tone: "good" },
  numbers: { label: "거의 맞았어요", tone: "warn" },
  wa: { label: "틀렸습니다", tone: "bad" },
  runtime_error: { label: "런타임 에러", tone: "bad" },
  timeout: { label: "시간 초과", tone: "bad" },
  output_limit: { label: "출력 초과", tone: "bad" },
  compile_error: { label: "컴파일 에러", tone: "bad" },
  compile_timeout: { label: "컴파일 시간 초과", tone: "bad" },
  no_main: { label: "main 함수 없음", tone: "bad" },
};

function gradeRun(run, test, judge, userPrompts) {
  if (run.status !== "ok") return run.status;
  if (judge.free) return "free";
  const v = compareOutput(test.output, run.stdout, { expectedPrompts: judge.prompts || [], userPrompts });
  return v === "ac_loose" ? "ac" : v;
}

function overallOf(rows) {
  const bad = rows.find((r) => !["ac", "free"].includes(r.verdict));
  if (!bad) return rows[0]?.verdict === "free" ? "free" : "ac";
  if (rows.every((r) => ["ac", "free", "numbers"].includes(r.verdict))) return "numbers";
  return bad.verdict;
}

export default function SolvePanel({ chapter, k, progress, mark }) {
  const exercise = chapter.exercises.find((e) => e.n === k);
  const judge = exercise?.judge;
  const id = `${chapter.n}-${k}`;
  const editor = useRef(null);
  const [code] = useState(() => localStorage.getItem(codeKey(id)) ?? judge?.starter ?? TEMPLATE);
  const [runner, recheck] = useRunner();
  const [busy, setBusy] = useState(null); // "sample" | "submit"
  const [report, setReport] = useState(null);
  const [failure, setFailure] = useState(null);
  const [showAnswer, setShowAnswer] = useState(false);
  const settings = useSettings();
  const saveTimer = useRef(null);
  const resultRef = useRef(null);

  useEffect(() => () => clearTimeout(saveTimer.current), []);

  // 백업을 가져오면 편집기도 가져온 코드로 바꿔요.
  useEffect(() => {
    const onImported = () => {
      clearTimeout(saveTimer.current); // 가져오기 직전에 친 글자가 가져온 코드를 덮어쓰지 않게
      editor.current?.setValue(localStorage.getItem(codeKey(id)) ?? judge?.starter ?? TEMPLATE);
      setReport(null);
      setFailure(null);
    };
    window.addEventListener(CODE_IMPORTED, onImported);
    return () => window.removeEventListener(CODE_IMPORTED, onImported);
  }, [id, judge]);

  // 채점이 끝나면 결과가 보이게 내려가요.
  useEffect(() => {
    if (report || failure) resultRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [report, failure]);

  const onChange = (text) => {
    clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => localStorage.setItem(codeKey(id), text), 400);
  };

  const grade = useCallback(
    async (mode) => {
      if (busy || !judge) return;
      const text = editor.current.getValue();
      localStorage.setItem(codeKey(id), text);
      const tests = mode === "sample" ? judge.tests.slice(0, 1) : judge.tests;
      setBusy(mode);
      setFailure(null);
      editor.current.showDiagnostics([]);
      try {
        const data = await judgeCode({ code: text, inputs: tests.map((t) => t.input), label: `${id}${mode === "sample" ? " 예제" : " 제출"}` });
        // 채점 중에 다른 화면으로 가도 결과는 저장되게, 편집기는 있을 때만 건드려요.
        editor.current?.showDiagnostics(data.compile?.diagnostics || []);
        if (data.status !== "ok") {
          setReport({ mode, status: data.status, compile: data.compile, rows: [] });
          if (mode === "submit" && progress.judge?.[id] !== "ac") mark("judge", id, "tried");
          return;
        }
        const userPrompts = extractPrompts(text);
        const rows = data.runs.map((run, i) => ({ test: tests[i], run, verdict: gradeRun(run, tests[i], judge, userPrompts) }));
        const overall = overallOf(rows);
        setReport({ mode, status: "ok", compile: data.compile, rows, overall });
        if (mode === "submit") {
          if (overall === "ac" || overall === "free") {
            mark("judge", id, "ac");
            mark("exercises", id, true);
          } else if (progress.judge?.[id] !== "ac") {
            mark("judge", id, "tried");
          }
        }
      } catch (e) {
        setReport(null);
        setFailure(e.message === "old_runner" ? "old_runner" : e.message);
        recheck();
      } finally {
        setBusy(null);
      }
    },
    [busy, judge, id, mark, progress.judge, recheck],
  );

  if (!exercise) {
    return (
      <div className="empty">
        <p>{chapter.n}장에는 연습 {k}번이 없어요.</p>
        <a className="button" href={chapterHref(chapter.n, "exercise")}>연습 문제 목록으로</a>
      </div>
    );
  }

  const judged = chapter.exercises.filter((e) => e.judge);
  const pos = judged.findIndex((e) => e.n === k);
  const prev = pos > 0 ? judged[pos - 1] : null;
  const next = pos >= 0 && pos < judged.length - 1 ? judged[pos + 1] : null;
  const state = progress.judge?.[id];
  const online = runner.state === "online";
  const sample = judge?.tests[0];

  return (
    <div className="solve-view">
      <nav className="solve-nav">
        <a href={chapterHref(chapter.n, "exercise")}>← 연습 문제 목록</a>
        <span className="solve-nav-pages">
          {prev && <a href={solveHref(chapter.n, prev.n)}>‹ 연습 {prev.n}</a>}
          {next && <a href={solveHref(chapter.n, next.n)}>연습 {next.n} ›</a>}
        </span>
      </nav>

      <div className="solve-layout">
        <section className="solve-problem" aria-label="문제">
          <header className="card-head">
            <h2 className="solve-title">연습 {k}</h2>
            {exercise.challenge && <span className="tag challenge">도전</span>}
            {exercise.experiment && <span className="tag experiment">실험</span>}
            {state === "ac" && <span className="tag solved">맞았습니다</span>}
            {state === "tried" && <span className="tag">시도함</span>}
          </header>
          <p className="problem">{exercise.text.replace(/^\((도전|실험)\)\s*/, "")}</p>
          {exercise.codeHtml && (
            <pre className="code lang-kotlin">
              <code dangerouslySetInnerHTML={{ __html: exercise.codeHtml }} />
            </pre>
          )}

          {judge ? (
            <>
              {sample.input && (
                <div className="sample">
                  <h3>예제 입력</h3>
                  <pre className="output">{sample.input.replace(/\n$/, "")}</pre>
                </div>
              )}
              <div className="sample">
                <h3>{judge.free ? "출력 예시" : "예제 출력"}</h3>
                <pre className="output">{sample.output}</pre>
              </div>
              <ul className="solve-rules muted">
                {judge.free ? (
                  <li>정해진 답이 없는 문제예요. 에러 없이 실행되면 통과예요. 예시와 비교해 보세요.</li>
                ) : (
                  <>
                    <li>
                      제출하면 테스트 {judge.tests.length}개로 채점해요. 출력을 예제와 똑같이 맞춰 주세요.
                    </li>
                    {sample.input && <li>입력 안내 문구("이름: " 같은 것)와 띄어쓰기는 달라도 괜찮아요.</li>}
                  </>
                )}
                {judge.starter && <li>틀린 코드가 미리 들어 있어요. 고쳐서 제출하세요.</li>}
              </ul>
            </>
          ) : (
            <p className="guide">
              이 문제는 자동 채점이 없어요. (실험 문제, 앞 문제의 코드가 필요한 문제, 실행할 때마다 결과가 달라지는 문제 등)
              <br />
              <a href={chapterHref(chapter.n, "run")}>코드 실행</a> 탭에서 직접 실행해 보고, 정답과 비교해 보세요.
            </p>
          )}

          {exercise.answerHtml && (
            <details className="solve-answer" open={showAnswer}>
              <summary
                onClick={(e) => {
                  e.preventDefault();
                  if (!showAnswer && isAnswerLocked(settings, exercise, state) && !window.confirm(LOCK_CONFIRM)) return;
                  setShowAnswer((o) => !o);
                }}
              >
                {showAnswer ? (
                  "정답 숨기기"
                ) : (
                  <>
                    {isAnswerLocked(settings, exercise, state) ? "🔒 " : ""}정답 보기{" "}
                    {state !== "ac" && <span className="muted">(먼저 스스로 풀어 보세요)</span>}
                  </>
                )}
              </summary>
              <div className="prose" dangerouslySetInnerHTML={{ __html: exercise.answerHtml }} />
            </details>
          )}
        </section>

        {judge && (
          <section className="solve-work" aria-label="코드 작성과 채점">
            <RunnerStatus runner={runner} onRetry={recheck} />
            <div className="run-toolbar">
              <span className="file-path">Main.kt</span>
              <div className="run-toolbar-actions">
                <button
                  className="button small ghost"
                  onClick={() => {
                    if (!window.confirm("지금 쓴 코드를 지우고 처음 코드로 되돌릴까요?")) return;
                    const start = judge.starter ?? TEMPLATE;
                    editor.current.setValue(start);
                    localStorage.setItem(codeKey(id), start);
                    setReport(null);
                  }}
                >
                  처음 코드로
                </button>
                <button className="button small" onClick={() => grade("sample")} disabled={!!busy || !online}>
                  {busy === "sample" ? "실행 중..." : "예제 실행"}
                </button>
                <button className="button small primary run-button" onClick={() => grade("submit")} disabled={!!busy || !online}>
                  {busy === "submit" ? "채점 중..." : "제출"}
                  <kbd>{isMac ? "⌘" : "Ctrl"}+Enter</kbd>
                </button>
              </div>
            </div>
            <CodeEditor ref={editor} value={code} onChange={onChange} onRun={() => grade("submit")} label={`연습 ${k} 코드`} />
            <div className="io-box result-box" aria-live="polite" ref={resultRef}>
              <span className="io-title">채점 결과</span>
              <Report
                report={report}
                failure={failure}
                busy={busy}
                total={judge.tests.length}
                onGoTo={(l, c) => editor.current.goTo(l, c)}
                next={next && report?.mode === "submit" && ["ac", "free"].includes(report.overall) ? solveHref(chapter.n, next.n) : null}
              />
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

function Report({ report, failure, busy, total, onGoTo, next }) {
  if (busy) {
    return (
      <p className="muted result-empty">
        {busy === "submit" ? `컴파일하고 테스트 ${total}개를 실행하는 중이에요...` : "컴파일하고 예제를 실행하는 중이에요..."}
      </p>
    );
  }
  if (failure === "old_runner") {
    return (
      <p className="error-box">
        실행기가 예전 버전이라 채점을 못 해요. 실행기 창을 닫고, <a href="#/guide" data-anchor="runner">사이트 사용법 5번</a>의 받기 버튼으로 새 실행기를 받아서 켜 주세요.
        터미널에서 켰다면 교재 저장소를 최신으로 받은 뒤 <code>npm run runner</code>로 다시 켜 주세요.
      </p>
    );
  }
  if (failure) return <p className="error-box">{failure}</p>;
  if (!report) {
    return <p className="muted result-empty">"예제 실행"으로 먼저 확인하고, 자신 있으면 "제출"을 누르세요.</p>;
  }

  if (report.status !== "ok") {
    const v = VERDICT[report.status] || { label: report.status, tone: "bad" };
    const errors = (report.compile?.diagnostics || []).filter((d) => d.severity === "error");
    return (
      <div className="result">
        <div className={`verdict ${v.tone}`}>{v.label}</div>
        {errors.length > 0 ? (
          <ul className="diag-list">
            {errors.map((d, i) => {
              const hint = compileHint(d.message);
              return (
                <li key={i}>
                  <button className="diag-line" onClick={() => onGoTo(d.line, d.col)}>
                    {d.line}번째 줄
                  </button>
                  <span className="diag-msg">{d.message}</span>
                  {hint && <span className="diag-hint">💡 {hint}</span>}
                </li>
              );
            })}
          </ul>
        ) : report.status === "no_main" ? (
          <p className="diag-hint">💡 fun main() {"{ ... }"} 이 있어야 실행할 수 있어요.</p>
        ) : (
          <pre className="output err">{report.compile?.output}</pre>
        )}
      </div>
    );
  }

  const v = VERDICT[report.overall];
  const passed = report.rows.filter((r) => ["ac", "free"].includes(r.verdict)).length;
  const firstBad = report.rows.findIndex((r) => !["ac", "free"].includes(r.verdict));
  return (
    <div className="result">
      <div className={`verdict ${v.tone}`}>
        {report.mode === "sample" ? `예제 · ${v.label}` : v.label}
        <span className="verdict-sub">
          {report.mode === "sample" ? "예제만 실행했어요. 채점하려면 제출하세요." : `테스트 ${passed}/${report.rows.length} 통과`}
          {` · 컴파일 ${(report.compile.ms / 1000).toFixed(1)}초`}
        </span>
      </div>
      {report.overall === "numbers" && (
        <p className="diag-hint">💡 숫자는 모두 맞았어요. 문장 표현만 예제 출력과 달라요. 예제와 똑같이 맞춰 보세요.</p>
      )}
      {next && (
        <a className="button small primary next-problem" href={next}>
          다음 문제로 →
        </a>
      )}
      <ol className="test-list">
        {report.rows.map((row, i) => (
          <TestRow key={i} index={i} row={row} defaultOpen={i === firstBad} sample={report.mode === "sample"} onGoTo={onGoTo} />
        ))}
      </ol>
    </div>
  );
}

function TestRow({ index, row, defaultOpen, sample, onGoTo }) {
  const v = VERDICT[row.verdict] || { label: row.verdict, tone: "bad" };
  const ok = ["ac", "free"].includes(row.verdict);
  const { test, run } = row;
  const diff = ok ? null : firstDiffLine(test.output, run.stdout);
  const rtHint = run.stderr ? runtimeHint(run.stderr) : null;
  const rtLine = run.stderr ? runtimeLine(run.stderr) : null;

  return (
    <li className={`test-row ${v.tone}`}>
      <details open={defaultOpen || sample}>
        <summary>
          <span className="test-name">
            테스트 {index + 1}
            {index === 0 && " (예제)"}
          </span>
          <span className={`status-chip ${v.tone}`}>{v.label}</span>
          <span className="muted">{(run.ms / 1000).toFixed(2)}초</span>
        </summary>
        <div className="test-body">
          {test.input && (
            <div>
              <h4>입력</h4>
              <pre className="output">{test.input.replace(/\n$/, "")}</pre>
            </div>
          )}
          <div className="test-compare">
            <div>
              <h4>기대 출력</h4>
              <Lines text={test.output} mark={diff} />
            </div>
            <div>
              <h4>내 출력</h4>
              <Lines text={normalize(run.stdout)} mark={diff} mine />
            </div>
          </div>
          {diff && row.verdict === "wa" && <p className="diag-hint">💡 {diff}번째 줄부터 달라요.</p>}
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
          {row.verdict === "timeout" && (
            <p className="diag-hint">💡 10초 안에 끝나지 않았어요. 끝나지 않는 반복문이 있거나, 입력을 더 읽으려고 기다리고 있을 수 있어요.</p>
          )}
        </div>
      </details>
    </li>
  );
}

function Lines({ text, mark, mine }) {
  if (!text) return <pre className="output empty">(출력 없음)</pre>;
  return (
    <pre className="output lines">
      {text.split("\n").map((line, i) => (
        <span key={i} className={mark === i + 1 ? (mine ? "line diff mine" : "line diff") : "line"}>
          {line || " "}
          {"\n"}
        </span>
      ))}
    </pre>
  );
}
