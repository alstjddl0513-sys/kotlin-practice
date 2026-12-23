import { chapterHref } from "../router.js";

const STEPS = [
  { title: "설명 읽기", text: "설명 탭을 처음부터 끝까지 읽어요. 코드마다 한 줄씩 풀어 둔 표가 있어요." },
  { title: "손으로 따라 쓰기", text: "따라 쓰기 예제를 복사하지 말고 연습장(practice.kt)에 직접 입력해요." },
  { title: "실행해서 확인", text: "실행 결과가 설명과 같은지 확인해요. 다르면 오타를 찾아봐요." },
  { title: "연습 문제 풀기", text: "스스로 풀어 본 뒤, 막히면 정답을 열어 봐요. 푼 문제는 체크해 두세요." },
];

export default function Home({ index, progress, onReset }) {
  const chapters = index.chapters;
  const doneCount = chapters.filter((c) => progress.chapters[c.n]).length;
  const solved = Object.keys(progress.exercises).length;
  const totalExercises = chapters.reduce((s, c) => s + c.exercises.length, 0);
  const last = progress.last != null ? chapters.find((c) => c.n === progress.last) : null;
  const firstUndone = chapters.find((c) => !progress.chapters[c.n]);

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
        </dl>
      </section>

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
        <p>진도는 이 브라우저에만 저장돼요. 다른 기기에서는 따로 기록돼요.</p>
        {(doneCount > 0 || solved > 0) && (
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
