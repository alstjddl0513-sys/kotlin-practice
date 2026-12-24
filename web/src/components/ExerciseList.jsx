import { useState } from "react";
import { solveHref } from "../router.js";
import { isAnswerLocked, LOCK_CONFIRM, useSettings } from "../settings.js";

function Exercise({ chapterN, exercise, done, judged, onToggle }) {
  const [open, setOpen] = useState(false);
  const settings = useSettings();
  const locked = isAnswerLocked(settings, exercise, judged);
  return (
    <section className={`card exercise ${done ? "is-done" : ""}`}>
      <header className="card-head">
        <span className="card-label">연습 {exercise.n}</span>
        {exercise.challenge && <span className="tag challenge">도전</span>}
        {exercise.experiment && <span className="tag experiment">실험</span>}
        {judged === "ac" ? (
          <span className="tag solved">맞았습니다</span>
        ) : (
          done && <span className="tag solved">풀었어요</span>
        )}
        {judged === "tried" && !done && <span className="tag">시도함</span>}
      </header>
      <p className="problem">{exercise.text.replace(/^\((도전|실험)\)\s*/, "")}</p>
      {exercise.codeHtml && (
        <pre className="code lang-kotlin">
          <code dangerouslySetInnerHTML={{ __html: exercise.codeHtml }} />
        </pre>
      )}

      <div className="card-actions">
        <label className="check">
          <input type="checkbox" checked={done} onChange={onToggle} />
          스스로 풀었어요
        </label>
        {exercise.judge && (
          <a className="button small primary solve-link" href={solveHref(chapterN, exercise.n)}>
            {judged === "ac" ? "다시 풀기" : "풀기 · 채점"}
          </a>
        )}
        {exercise.answerHtml ? (
          <button
            className="button small"
            aria-expanded={open}
            aria-controls={`answer-${chapterN}-${exercise.n}`}
            onClick={() => {
              if (!open && locked && !window.confirm(LOCK_CONFIRM)) return;
              setOpen((o) => !o);
            }}
          >
            {open ? "정답 숨기기" : locked ? "🔒 정답 보기" : "정답 보기"}
          </button>
        ) : (
          <span className="muted">정답이 따로 없는 문제예요. 직접 실행해서 확인해 보세요.</span>
        )}
      </div>

      {open && exercise.answerHtml && (
        <div className="answer" id={`answer-${chapterN}-${exercise.n}`}>
          <p className="answer-title">정답 · {exercise.answerTitle}</p>
          <div className="prose" dangerouslySetInnerHTML={{ __html: exercise.answerHtml }} />
        </div>
      )}
    </section>
  );
}

export default function ExerciseList({ chapter, progress, toggle }) {
  if (!chapter.exercises.length) {
    return <p className="empty-note">이 장에는 연습 문제가 없어요.</p>;
  }
  return (
    <div className="card-list">
      <p className="guide">
        먼저 스스로 풀어 보세요. <b>풀기 · 채점</b>을 누르면 코드를 써서 제출하고 백준처럼 채점받을 수 있어요(내 PC
        실행기 필요). 막히면 정답을 열어 봐도 괜찮아요.
      </p>
      {chapter.exercises.map((ex) => {
        const key = `${chapter.n}-${ex.n}`;
        return (
          <Exercise
            key={ex.n}
            chapterN={chapter.n}
            exercise={ex}
            done={!!progress.exercises[key]}
            judged={progress.judge?.[key]}
            onToggle={() => toggle("exercises", key)}
          />
        );
      })}
    </div>
  );
}
