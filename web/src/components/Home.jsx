import { chapterHref, solveHref } from "../router.js";

const STEPS = [
  { title: "설명 읽기", text: "설명 탭을 처음부터 끝까지 읽어요. 코드마다 한 줄씩 풀어 둔 표가 있어요." },
  { title: "손으로 따라 쓰기", text: "따라 쓰기 예제를 복사하지 말고 직접 입력해요. 타자 연습으로 손을 풀어도 좋아요." },
  { title: "실행해서 확인", text: "실행 결과가 설명과 같은지 확인해요. 다르면 오타를 찾아봐요." },
  { title: "연습 문제 풀기", text: "풀기 · 채점으로 코드를 제출해 채점받아요. 막히면 정답을 열어 봐요. 다 했으면 맨 아래 완료로 표시를 눌러요." },
];

export default function Home({ index, progress, onReset }) {
  const chapters = index.chapters;
  const doneCount = chapters.filter((c) => progress.chapters[c.n]).length;
  const solved = Object.keys(progress.exercises).length;
  const totalExercises = chapters.reduce((s, c) => s + c.exercises.length, 0);
  const last = progress.last != null ? chapters.find((c) => c.n === progress.last) : null;
  const firstUndone = chapters.find((c) => !progress.chapters[c.n]);
  const judge = progress.judge || {};
  const totalJudged = chapters.reduce((s, c) => s + (c.judged?.length || 0), 0);
  const accepted = Object.values(judge).filter((v) => v === "ac").length;
  // 제출했지만 아직 못 맞힌 문제 (다시 풀어 보기)
  const retry = Object.entries(judge)
    .filter(([, v]) => v === "tried")
    .map(([key]) => key.split("-").map(Number))
    .sort((a, b) => a[0] - b[0] || a[1] - b[1])
    .map(([n, k]) => ({ n, k, chapter: chapters.find((c) => c.n === n) }))
    .filter((r) => r.chapter);
  // 따라 쓰기 체크나 채점 기록만 있어도 지우기 버튼을 보여 줘요.
  const hasProgress = ["chapters", "follows", "exercises", "judge", "typing"].some((g) => Object.keys(progress[g] || {}).length > 0);

  return (
    <div className="home">
      <section className="hero">
        <p className="eyebrow">코드를 한 줄도 써 본 적 없는 사람을 위한</p>
        <h1>코틀린 따라 쓰기 교재</h1>
        <p className="hero-text">
          설치부터 시작해서 마지막에는 안드로이드 <strong>할 일 앱</strong>을 직접 만들어요.
          45개 장, 따라 쓰기와 연습 문제로 손에 익혀요.
        </p>
        <div className="hero-actions">
          {last ? (
            <a className="button primary" href={chapterHref(last.n)}>
              이어서 공부하기 · {last.n}장
            </a>
          ) : (
            <a className="button primary" href={chapterHref(0)}>
              0장부터 시작하기
            </a>
          )}
          <a className="button" href="#/guide">
            처음이라면 · 사이트 사용법
          </a>
          {firstUndone && last && firstUndone.n !== last.n && (
            <a className="button" href={chapterHref(firstUndone.n)}>
              아직 안 끝낸 첫 장 · {firstUndone.n}장
            </a>
          )}
        </div>
        <dl className="stats">
          <div>
            <dt>완료한 장</dt>
            <dd>
              {doneCount}
              <small> / {chapters.length}</small>
            </dd>
          </div>
          <div>
            <dt>푼 연습 문제</dt>
            <dd>
              {solved}
              <small> / {totalExercises}</small>
            </dd>
          </div>
          <div>
            <dt>채점 맞힌 문제</dt>
            <dd>
              {accepted}
              <small> / {totalJudged}</small>
            </dd>
          </div>
        </dl>
      </section>

      {retry.length > 0 && (
        <section className="home-section">
          <h2>다시 풀어 볼 문제</h2>
          <p className="muted section-lead">제출했지만 아직 "맞았습니다"를 받지 못한 문제예요. 한 번 틀린 문제를 다시 풀어 보면 복습이 많이 돼요.</p>
          <ul className="retry-list">
            {retry.slice(0, 12).map(({ n, k, chapter }) => (
              <li key={`${n}-${k}`}>
                <a href={solveHref(n, k)}>
                  <span className="chip-num">{n}</span>
                  {chapter.title.split(" — ")[0]} · <b>연습 {k}</b>
                </a>
              </li>
            ))}
          </ul>
          {retry.length > 12 && <p className="muted">외 {retry.length - 12}문제</p>}
        </section>
      )}

      <section className="home-section">
        <h2>공부하는 방법</h2>
        <ol className="steps">
          {STEPS.map((s, i) => (
            <li key={s.title}>
              <span className="step-num">{i + 1}</span>
              <div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="muted">
          탭이 각각 뭔지, 코드 실행·채점은 어떻게 준비하는지는 <a href="#/guide">사이트 사용법</a>에 자세히 정리해 뒀어요.
        </p>
      </section>

      <section className="home-section">
        <h2>전체 목차</h2>
        <div className="part-grid">
          {index.parts.map((part) => {
            const list = chapters.filter((c) => c.part === part.id);
            const done = list.filter((c) => progress.chapters[c.n]).length;
            return (
              <article key={part.id} className="part-card">
                <header>
                  <h3>{part.name}</h3>
                  <span className="tool-badge">{part.tool === "—" ? "읽기" : part.tool}</span>
                </header>
                <span className="bar" aria-hidden="true">
                  <span className="bar-fill" style={{ width: `${(done / list.length) * 100}%` }} />
                </span>
                <ul>
                  {list.map((c) => (
                    <li key={c.n}>
                      <a href={chapterHref(c.n)} className={progress.chapters[c.n] ? "done" : ""}>
                        <span className="chip-num">{c.n}</span>
                        {c.title.split(" — ")[0]}
                      </a>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </section>

      <footer className="home-footer">
        <p>진도는 이 브라우저에만 저장돼요. 다른 기기로 옮기려면 위쪽 ⚙ 설정에서 내보내기·가져오기를 쓰세요.</p>
        {hasProgress && (
          <button
            className="link-button"
            onClick={() => {
              if (window.confirm("진도 기록을 모두 지울까요? 되돌릴 수 없어요.")) onReset();
            }}
          >
            진도 기록 지우기
          </button>
        )}
      </footer>
    </div>
  );
}
