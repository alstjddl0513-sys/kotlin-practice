import { useState } from "react";

function Exercise({ chapterN, exercise, done, onToggle }) {
  const [open, setOpen] = useState(false);
  return (
    <section className={`card exercise ${done ? "is-done" : ""}`}>
      <header className="card-head">
        <span className="card-label">연습 {exercise.n}</span>
        {exercise.challenge && <span className="tag challenge">도전</span>}
        {exercise.experiment && <span className="tag experiment">실험</span>}
        {done && <span className="tag solved">풀었어요</span>}
      </header>
      <p className="problem">{exercise.text.replace(/^\((도전|실험)\)\s*/, "")}</p>

      <div className="card-actions">
        <label className="check">
          <input type="checkbox" checked={done} onChange={onToggle} />
          스스로 풀었어요
        </label>
        {exercise.answerHtml ? (
          <button
            className="button small"
            aria-expanded={open}
            aria-controls={`answer-${chapterN}-${exercise.n}`}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? "정답 숨기기" : "정답 보기"}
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
        먼저 스스로 풀어 보세요. 막히면 정답을 열어 봐도 괜찮아요. 정답과 내 코드가 조금 달라도 결과가
        같으면 맞은 거예요.
      </p>
      {chapter.exercises.map((ex) => {
        const key = `${chapter.n}-${ex.n}`;
        return (
          <Exercise
            key={ex.n}
            chapterN={chapter.n}
            exercise={ex}
            done={!!progress.exercises[key]}
            onToggle={() => toggle("exercises", key)}
          />
        );
      })}
    </div>
  );
}
