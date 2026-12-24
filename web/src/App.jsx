import { useEffect, useRef, useState } from "react";
import { loadIndex } from "./data.js";
import { useProgress } from "./progress.js";
import { useRoute } from "./router.js";
import { setOs } from "./os.js";
import Sidebar from "./components/Sidebar.jsx";
import Home from "./components/Home.jsx";
import ChapterPage from "./components/ChapterPage.jsx";
import ThemeToggle from "./components/ThemeToggle.jsx";
import SettingsMenu from "./components/SettingsMenu.jsx";
import Guide from "./components/Guide.jsx";

export default function App() {
  const route = useRoute();
  const { progress, toggle, mark, visit, reset, replace } = useProgress();
  const [index, setIndex] = useState(null);
  const [error, setError] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const pendingAnchor = useRef(null);

  useEffect(() => {
    loadIndex().then(setIndex, (e) => setError(e.message));
  }, []);

  // 설명서 안의 "같은 문서 안 제목" 링크(data-anchor)는 주소를 바꾸지 않고 그 제목으로 스크롤해요
  useEffect(() => {
    const onClick = (e) => {
      const link = e.target.closest?.("a[data-anchor]");
      if (!link || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey) return;
      const target = document.getElementById(link.dataset.anchor);
      if (!target) {
        // 다른 화면에 있는 제목이면 그 화면으로 간 다음 스크롤해요 (예: 실행 탭 → 사이트 사용법 5번)
        pendingAnchor.current = link.dataset.anchor;
        return;
      }
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  // 설명서의 "🪟 Windows · 🍎 Mac" 탭 버튼(data-os-pick)을 누르면 모든 장에서 그 컴퓨터 기준으로 보여 줘요
  useEffect(() => {
    const onClick = (e) => {
      const button = e.target.closest?.("[data-os-pick]");
      if (button) setOs(button.dataset.osPick);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  // 다른 화면으로 가면 모바일 메뉴는 닫아요
  useEffect(() => setMenuOpen(false), [route.page, route.n]);

  // 사이트 사용법 페이지로 오면 맨 위부터 보여 줘요. 특정 제목 링크로 왔다면 그 제목으로 가요.
  useEffect(() => {
    if (route.page !== "guide") return;
    const anchor = pendingAnchor.current;
    pendingAnchor.current = null;
    const target = anchor && document.getElementById(anchor);
    if (target) target.scrollIntoView({ block: "start" });
    else window.scrollTo(0, 0);
  }, [route.page]);

  const doneCount = index ? index.chapters.filter((c) => progress.chapters[c.n]).length : 0;
  const total = index ? index.chapters.length : 0;
  const percent = total ? Math.round((doneCount / total) * 100) : 0;

  return (
    <div className="app">
      <header className="topbar">
        <button
          className="icon-button menu-button"
          aria-label="목차 열기"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((o) => !o)}
        >
          <span aria-hidden="true">☰</span>
        </button>
        <a className="brand" href="#/">
          <span className="brand-mark" aria-hidden="true" />
          코틀린 연습장
        </a>
        <div className="topbar-progress" title={`${total}개 장 중 ${doneCount}개 완료`}>
          <span className="topbar-progress-label">진도 {percent}%</span>
          <span className="bar" aria-hidden="true">
            <span className="bar-fill" style={{ width: `${percent}%` }} />
          </span>
        </div>
        <a
          className="topbar-link"
          href="#/guide"
          aria-current={route.page === "guide" ? "page" : undefined}
          aria-label="사이트 사용법"
          title="사이트 사용법: 탭 설명, 공부 순서, 코드 실행 준비"
        >
          <span aria-hidden="true">📖</span> <span className="topbar-link-long">사이트 </span>사용법
        </a>
        <SettingsMenu onImportProgress={replace} />
        <ThemeToggle />
      </header>

      <div className="body">
        <Sidebar
          index={index}
          progress={progress}
          current={route.page === "chapter" ? route.n : null}
          open={menuOpen}
          onClose={() => setMenuOpen(false)}
        />
        <main className="main">
          {error && <p className="error-box">목차를 불러오지 못했어요: {error}</p>}
          {!error && !index && <p className="loading">불러오는 중...</p>}
          {index && route.page === "home" && (
            <Home index={index} progress={progress} onReset={reset} />
          )}
          {route.page === "guide" && <Guide />}
          {index && route.page === "chapter" && (
            <ChapterPage
              key={route.n}
              index={index}
              n={route.n}
              tab={route.tab}
              k={route.k}
              progress={progress}
              toggle={toggle}
              mark={mark}
              visit={visit}
            />
          )}
          <footer className="site-footer">
            <p>
              코틀린 왕초보 교재 ·{" "}
              <a href="https://creativecommons.org/licenses/by-nc/4.0/deed.ko" target="_blank" rel="noreferrer">CC BY-NC 4.0</a>
              {" "}· 출처를 밝히면 자유롭게 공부하고 공유할 수 있습니다. 상업적 이용은 허용되지 않습니다.
            </p>
            <p>
              <a href="https://github.com/alstjddl0513-sys/kotlin-practice" target="_blank" rel="noreferrer">GitHub 저장소</a>
              {" "}·{" "}
              <a href="https://github.com/alstjddl0513-sys/kotlin-practice/blob/main/LICENSE" target="_blank" rel="noreferrer">라이선스 전문</a>
            </p>
          </footer>
        </main>
      </div>
    </div>
  );
}
