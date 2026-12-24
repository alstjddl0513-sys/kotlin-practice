import { lazy, Suspense, useEffect, useState } from "react";
import { loadChapter } from "../data.js";
import { chapterHref } from "../router.js";
import Explanation from "./Explanation.jsx";
import FollowList from "./FollowList.jsx";
import ExerciseList from "./ExerciseList.jsx";
import PracticeFile from "./PracticeFile.jsx";

// 편집기는 무거워서 "코드 실행" 탭을 열 때만 불러와요.
const RunPanel = lazy(() => import("./RunPanel.jsx"));
const SolvePanel = lazy(() => import("./SolvePanel.jsx"));

export default function ChapterPage({ index, n, tab, k, progress, toggle, mark, visit }) {
  const [chapter, setChapter] = useState(null);
  const [error, setError] = useState(null);
  const meta = index.chapters.find((c) => c.n === n);

  useEffect(() => {
    if (!meta) return;
    loadChapter(n).then(setChapter, (e) => setError(e.message));
    visit(n);
  }, [n, meta, visit]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [n, tab, k]);

  useEffect(() => {
    if (chapter) document.title = `${chapter.n}장. ${chapter.title.split(" — ")[0]} · 코틀린 연습장`;
    return () => {
      document.title = "코틀린 연습장";
    };
  }, [chapter]);

  if (!meta) {
    return (
      <div className="empty">
        <p>{n}장은 없어요.</p>
        <a className="button" href="#/">첫 화면으로</a>
      </div>
    );
  }
  if (error) return <p className="error-box">{n}장을 불러오지 못했어요: {error}</p>;
  if (!chapter) return <p className="loading">{n}장 불러오는 중...</p>;

  const part = index.parts.find((p) => p.id === chapter.part);
  const prev = index.chapters.find((c) => c.n === n - 1);
  const next = index.chapters.find((c) => c.n === n + 1);
  const followDone = chapter.follows.filter((f) => progress.follows[`${n}-${f.n}`]).length;
  const exerciseDone = chapter.exercises.filter((e) => progress.exercises[`${n}-${e.n}`]).length;
  const isDone = !!progress.chapters[n];
  const runnable = chapter.tool !== "Android Studio" && /fun\s+main\s*\(/.test(chapter.practice);

  const tabs = [
    { id: "explain", label: "설명" },
    { id: "follow", label: "따라 쓰기", count: `${followDone}/${chapter.follows.length}` },
    { id: "exercise", label: "연습 문제", count: `${exerciseDone}/${chapter.exercises.length}` },
    ...(runnable ? [{ id: "run", label: "코드 실행" }] : []),
    { id: "file", label: "연습장 파일" },
  ];

  return (
    <article className="chapter">
      <header className="chapter-head">
        <p className="eyebrow">
          {part.name}
          <span className="dot" aria-hidden="true">·</span>
          {chapter.tool === "—" ? "읽기" : chapter.tool}
        </p>
        <h1>
          <span className="chapter-num">{String(n).padStart(2, "0")}</span>
          {chapter.title}
        </h1>
      </header>

      <div className="tabs" role="tablist" aria-label="이 장의 내용">
        {tabs.map((t) => (
          <a
            key={t.id}
            role="tab"
            aria-selected={tab === t.id || (tab === "solve" && t.id === "exercise")}
            className="tab"
            href={chapterHref(n, t.id)}
          >
            {t.label}
            {t.count && <span className="tab-count">{t.count}</span>}
          </a>
        ))}
      </div>

      <div className="tab-panel" role="tabpanel">
        {tab === "explain" && n === 0 && (
          // 사이트에서만 보이는 안내예요. (GitHub·VS Code 에서 읽는 0장 설명서에는 없어요)
          <aside className="site-intro" aria-label="사이트 사용법 안내">
            <div>
              <p className="site-intro-title">📖 이 사이트가 처음이라면</p>
              <p>
                탭 5개가 각각 뭔지, 어떤 순서로 공부하면 되는지, 웹에서 코드를 실행하려면 무엇이 필요한지
                <b> 사이트 사용법</b>에 정리해 뒀어요. 처음 한 번만 읽어 두면 돼요.
              </p>
            </div>
            <a className="button primary" href="#/guide">사이트 사용법 보기</a>
          </aside>
        )}
        {tab === "explain" && <Explanation chapter={chapter} />}
        {tab === "follow" && <FollowList chapter={chapter} progress={progress} toggle={toggle} mark={mark} />}
        {tab === "exercise" && (
          <ExerciseList chapter={chapter} progress={progress} toggle={toggle} />
        )}
        {tab === "run" &&
          (runnable ? (
            <Suspense fallback={<p className="loading">편집기 불러오는 중...</p>}>
              <RunPanel chapter={chapter} />
            </Suspense>
          ) : (
            <p className="guide">
              이 장의 코드는 Android 앱이라 웹에서 실행할 수 없어요. <a href={chapterHref(n, "file")}>연습장 파일</a>을
              Android Studio 에 붙여 넣어 실행하세요.
            </p>
          ))}
        {tab === "file" && <PracticeFile chapter={chapter} />}
        {tab === "solve" && (
          <Suspense fallback={<p className="loading">편집기 불러오는 중...</p>}>
            <SolvePanel key={k} chapter={chapter} k={k} progress={progress} mark={mark} />
          </Suspense>
        )}
      </div>

      <section className={`finish ${isDone ? "is-done" : ""}`}>
        <div>
          <h2>{isDone ? "이 장을 다 공부했어요" : "이 장을 다 공부했나요?"}</h2>
          <p>
            따라 쓰기 {followDone}/{chapter.follows.length} · 연습 문제 {exerciseDone}/
            {chapter.exercises.length}
          </p>
        </div>
        <button className={`button ${isDone ? "" : "primary"}`} onClick={() => toggle("chapters", n)}>
          {isDone ? "완료 취소" : "완료로 표시"}
        </button>
      </section>

      <nav className="pager" aria-label="이전 장, 다음 장">
        {prev ? (
          <a className="pager-link" href={chapterHref(prev.n)}>
            <small>← 이전 장</small>
            <span>
              {prev.n}. {prev.title.split(" — ")[0]}
            </span>
          </a>
        ) : (
          <span />
        )}
        {next && (
          <a className="pager-link next" href={chapterHref(next.n)}>
            <small>다음 장 →</small>
            <span>
              {next.n}. {next.title.split(" — ")[0]}
            </span>
          </a>
        )}
      </nav>
    </article>
  );
}
