// 타자 연습: 흐리게 깔린 예제 위에 그대로 따라 쳐요.
//   - 맞게 친 글자는 진하게, 틀린 글자는 빨갛게 보여요.
//   - Enter 를 치면 다음 줄 들여쓰기는 자동으로 넣어 줘요. Tab 은 빈칸 4개.
//   - 붙여 넣기는 막혀 있어요. 손으로 쳐야 익숙해지니까요!
import { useEffect, useRef, useState } from "react";

const formatTime = (ms) => {
  const s = Math.round(ms / 1000);
  return s >= 60 ? `${Math.floor(s / 60)}분 ${s % 60}초` : `${s}초`;
};

// 다음 줄의 앞 빈칸(들여쓰기)
function indentAfter(target, pos) {
  const nl = target.indexOf("\n", pos);
  if (nl === -1) return "";
  return target.slice(nl + 1).match(/^[ \t]*/)[0];
}

export default function TypingPractice({ target, best, onFinish, onClose }) {
  const goal = target.replace(/\s+$/, "");
  const [typed, setTyped] = useState("");
  const [errors, setErrors] = useState(0);
  const [startedAt, setStartedAt] = useState(null);
  const [result, setResult] = useState(null);
  const [notice, setNotice] = useState(null);
  const [composing, setComposing] = useState(false);
  const input = useRef(null);

  useEffect(() => {
    input.current?.focus();
  }, []);

  // 새로 들어온 글자 중 틀린 것을 세요. (한글 조합 중에는 세지 않아요)
  const countErrors = (prev, next) => {
    let wrong = 0;
    for (let i = prev.length; i < next.length; i++) if (next[i] !== goal[i]) wrong++;
    return wrong;
  };

  const update = (next, { isComposing = composing } = {}) => {
    if (result) return;
    if (!startedAt && next) setStartedAt(Date.now());
    if (!isComposing && next.length > typed.length) setErrors((e) => e + countErrors(typed, next));
    setTyped(next);
    if (!isComposing && next.replace(/\s+$/, "") === goal) {
      const ms = Date.now() - (startedAt || Date.now());
      const errs = errors + (next.length > typed.length ? countErrors(typed, next) : 0);
      const r = { ms, errors: errs };
      setResult({ ...r, record: !best || ms < best.ms });
      onFinish(r);
    }
  };

  const onKeyDown = (e) => {
    if (result) return;
    if (e.key === "Enter" && !e.nativeEvent.isComposing) {
      e.preventDefault();
      update(typed + "\n" + indentAfter(goal, typed.length));
    } else if (e.key === "Tab") {
      e.preventDefault();
      update(typed + "    ");
    }
  };

  const restart = () => {
    setTyped("");
    setErrors(0);
    setStartedAt(null);
    setResult(null);
    setNotice(null);
    input.current?.focus();
  };

  const progress = Math.min(100, Math.round((Math.min(typed.length, goal.length) / goal.length) * 100));
  const firstWrong = [...typed].findIndex((ch, i) => ch !== goal[i]);

  // 글자마다 상태를 붙여서 그려요.
  const chars = [];
  for (let i = 0; i < goal.length; i++) {
    const ch = goal[i];
    let cls = "todo";
    if (i < typed.length) {
      const last = i === typed.length - 1;
      cls = typed[i] === ch ? "ok" : composing && last ? "composing" : "bad";
    }
    const caret = i === typed.length && !result;
    const shown =
      ch === "\n" ? (cls === "bad" ? "↵\n" : caret ? " \n" : "\n") : ch === " " && cls === "bad" ? "·" : ch;
    chars.push(
      <span key={i} className={`t-${cls}${caret ? " t-caret" : ""}`}>
        {shown}
      </span>,
    );
  }
  const extra = typed.length > goal.length ? typed.slice(goal.length) : "";

  return (
    <div className="typing">
      <div className="typing-bar">
        <span className="bar typing-progress" aria-hidden="true">
          <span className="bar-fill" style={{ width: `${progress}%` }} />
        </span>
        <span className="muted">
          {progress}% · 오타 {errors}번
          {best && ` · 최고 기록 ${formatTime(best.ms)}, 오타 ${best.errors}번`}
        </span>
        <span className="typing-actions">
          <button className="button small ghost" onClick={restart}>
            처음부터
          </button>
          <button className="button small ghost" onClick={onClose}>
            닫기
          </button>
        </span>
      </div>

      <div className="typing-area" onClick={() => input.current?.focus()}>
        <pre className="typing-ghost" aria-hidden="true">
          {chars}
          {extra && <span className="t-bad t-extra">{extra}</span>}
          {typed.length >= goal.length && !result && <span className="t-caret t-end"> </span>}
        </pre>
        <textarea
          ref={input}
          className="typing-input"
          value={typed}
          aria-label="여기에 예제를 따라 치세요"
          spellCheck={false}
          autoCapitalize="off"
          autoCorrect="off"
          autoComplete="off"
          readOnly={!!result}
          onChange={(e) => update(e.target.value)}
          onKeyDown={onKeyDown}
          onCompositionStart={() => setComposing(true)}
          onCompositionEnd={(e) => {
            setComposing(false);
            update(e.currentTarget.value, { isComposing: false });
          }}
          onPaste={(e) => {
            e.preventDefault();
            setNotice("붙여 넣기는 막혀 있어요. 손으로 직접 쳐 보세요!");
          }}
          onDrop={(e) => e.preventDefault()}
          // 커서는 항상 맨 끝에 있어요.
          onSelect={(e) => {
            const el = e.currentTarget;
            if (el.selectionStart !== el.value.length) el.setSelectionRange(el.value.length, el.value.length);
          }}
        />
      </div>

      {notice && <p className="diag-hint">💡 {notice}</p>}
      {!result && firstWrong !== -1 && !composing && (
        <p className="diag-hint">💡 빨간 글자가 틀렸어요. Backspace 로 지우고 다시 쳐 보세요.</p>
      )}
      {result && (
        <div className="typing-done">
          <b>다 썼어요! 🎉</b> {formatTime(result.ms)} · 오타 {result.errors}번 · 1분에{" "}
          {Math.round(goal.replace(/\s/g, "").length / Math.max(result.ms / 60000, 1 / 60))}자
          {result.record && " · 최고 기록이에요!"}
          <p className="muted">이제 연습장(practice.kt)에도 직접 써서 실행해 보세요. 체크는 자동으로 해 뒀어요.</p>
          <button className="button small" onClick={restart}>
            한 번 더
          </button>
        </div>
      )}
    </div>
  );
}
