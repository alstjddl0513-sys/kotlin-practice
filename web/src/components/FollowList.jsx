// 따라 쓰기 예제 목록. 복사 버튼은 일부러 두지 않았어요. 손으로 쳐야 익숙해지니까요.
import { useState } from "react";
import TypingPractice, { formatTime } from "./TypingPractice.jsx";

export default function FollowList({ chapter, progress, toggle, mark }) {
  const [typingOn, setTypingOn] = useState(null);
  if (!chapter.follows.length) {
    return <p className="empty-note">이 장에는 따라 쓰기가 없어요.</p>;
  }
  return (
    <div className="card-list">
      <p className="guide">
        예제를 <strong>복사하지 말고</strong>{" "}
        {chapter.tool === "Android Studio" ? (
          <>Android Studio에 붙여 넣은 연습장 파일(<code>MainActivity.kt</code>)에서</>
        ) : (
          <><b>코드 실행</b> 탭이나 VS Code의 연습장(<code>practice.kt</code>)에서</>
        )}{" "}
        예제 주석 바로 아래 빈 줄에 직접 입력하세요. 다 쓰고 실행해 봤으면 체크해 두세요. <b>⌨ 타자 연습</b>으로 이 화면에서 먼저
        손을 풀어 봐도 좋아요.
      </p>
      {chapter.follows.map((f) => {
        const key = `${chapter.n}-${f.n}`;
        const done = !!progress.follows[key];
        const best = progress.typing?.[key];
        const typing = typingOn === f.n;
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
            {f.code && !typing && (
              <pre className="code lang-kotlin">
                <code dangerouslySetInnerHTML={{ __html: f.codeHtml }} />
              </pre>
            )}
            {f.code && typing && (
              <TypingPractice
                target={f.code}
                best={best}
                onClose={() => setTypingOn(null)}
                onFinish={(r) => {
                  if (!best || r.ms < best.ms) mark("typing", key, r);
                  mark("follows", key, true);
                }}
              />
            )}
            <div className="card-actions">
              <label className="check">
                <input type="checkbox" checked={done} onChange={() => toggle("follows", key)} />
                따라 쓰고 실행해 봤어요
              </label>
              {f.code && !typing && (
                <button className="button small" onClick={() => setTypingOn(f.n)}>
                  ⌨ 타자 연습{best ? ` · 최고 ${formatTime(best.ms)}` : ""}
                </button>
              )}
            </div>
          </section>
        );
      })}
    </div>
  );
}
