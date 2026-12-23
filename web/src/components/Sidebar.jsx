import { useEffect, useRef } from "react";
import { chapterHref } from "../router.js";

export default function Sidebar({ index, progress, current, open, onClose }) {
  const listRef = useRef(null);

  // 지금 보고 있는 장이 목차에서 보이게 스크롤해요
  useEffect(() => {
    const el = listRef.current?.querySelector('[aria-current="page"]');
    el?.scrollIntoView({ block: "nearest" });
  }, [current, index]);

  return (
    <>
      <div className={`scrim ${open ? "show" : ""}`} onClick={onClose} aria-hidden="true" />
      <nav className={`sidebar ${open ? "open" : ""}`} aria-label="챕터 목차" ref={listRef}>
        {!index && <p className="loading">목차 불러오는 중...</p>}
        {index?.parts.map((part) => {
          const chapters = index.chapters.filter((c) => c.part === part.id);
          const done = chapters.filter((c) => progress.chapters[c.n]).length;
          return (
            <section key={part.id} className="side-part">
              <h2 className="side-part-title">
                <span>{part.name}</span>
                <span className="side-part-count">
                  {done}/{chapters.length}
                </span>
              </h2>
              <ul>
                {chapters.map((c) => {
                  const isDone = !!progress.chapters[c.n];
                  return (
                    <li key={c.n}>
                      <a
                        href={chapterHref(c.n)}
                        className={`side-link ${isDone ? "done" : ""}`}
                        aria-current={current === c.n ? "page" : undefined}
                      >
                        <span className="side-num">{String(c.n).padStart(2, "0")}</span>
                        <span className="side-title">{c.title.split(" — ")[0]}</span>
                        {isDone && (
                          <span className="side-check" aria-label="완료">
                            ✓
                          </span>
                        )}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}
      </nav>
    </>
  );
}
