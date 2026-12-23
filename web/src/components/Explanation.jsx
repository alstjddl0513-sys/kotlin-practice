import { useEffect, useRef, useState } from "react";

// 설명서 본문과 오른쪽 "이 장의 목차"
export default function Explanation({ chapter }) {
  const bodyRef = useRef(null);
  const [active, setActive] = useState(chapter.toc[0]?.id);

  // 지금 읽고 있는 제목을 목차에서 표시해요
  useEffect(() => {
    const headings = chapter.toc
      .map((t) => document.getElementById(t.id))
      .filter(Boolean);
    if (!headings.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length) setActive(visible[0].target.id);
      },
      { rootMargin: "-80px 0px -70% 0px" }
    );
    headings.forEach((h) => observer.observe(h));
    return () => observer.disconnect();
  }, [chapter]);

  const jump = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="explain-layout">
      <div
        ref={bodyRef}
        className="prose"
        dangerouslySetInnerHTML={{ __html: chapter.explanationHtml }}
      />
      {chapter.toc.length > 2 && (
        <aside className="toc" aria-label="이 장의 목차">
          <p className="toc-title">이 장의 목차</p>
          <ul>
            {chapter.toc.map((t) => (
              <li key={t.id}>
                <button
                  className={`toc-link ${active === t.id ? "active" : ""}`}
                  onClick={() => jump(t.id)}
                >
                  {t.text}
                </button>
              </li>
            ))}
          </ul>
        </aside>
      )}
    </div>
  );
}
