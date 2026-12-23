// 따라 쓰기 예제 목록. 복사 버튼은 일부러 두지 않았어요. 손으로 쳐야 익숙해지니까요.
export default function FollowList({ chapter, progress, toggle }) {
  if (!chapter.follows.length) {
    return <p className="empty-note">이 장에는 따라 쓰기가 없어요.</p>;
  }
  return (
    <div className="card-list">
      <p className="guide">
        예제를 <strong>복사하지 말고</strong> 연습장(<code>practice.kt</code>)의 바로 아래 빈 줄에
        직접 입력하세요. 다 쓰고 실행해 봤으면 체크해 두세요.
      </p>
      {chapter.follows.map((f) => {
        const key = `${chapter.n}-${f.n}`;
        const done = !!progress.follows[key];
        return (
          <section key={f.n} className={`card ${done ? "is-done" : ""}`}>
            <header className="card-head">
              <span className="card-label">따라 쓰기 {f.n}</span>
              <h3>{f.title}</h3>
              {f.place && <span className="place-badge">{f.place}</span>}
            </header>
            {f.notes.map((note) => (
              <p key={note} className="card-note">
                {note}
              </p>
            ))}
            {f.code ? (
              <pre className="code lang-kotlin">
                <code dangerouslySetInnerHTML={{ __html: f.codeHtml }} />
              </pre>
            ) : null}
            <label className="check">
              <input type="checkbox" checked={done} onChange={() => toggle("follows", key)} />
              따라 쓰고 실행해 봤어요
            </label>
          </section>
        );
      })}
    </div>
  );
}
