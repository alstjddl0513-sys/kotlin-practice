import { useEffect, useState } from "react";
import { loadIndex } from "./data.js";
import { useProgress } from "./progress.js";
import { useRoute } from "./router.js";
import Sidebar from "./components/Sidebar.jsx";
import Home from "./components/Home.jsx";
import ChapterPage from "./components/ChapterPage.jsx";
import ThemeToggle from "./components/ThemeToggle.jsx";
import SettingsMenu from "./components/SettingsMenu.jsx";

export default function App() {
  const route = useRoute();
  const { progress, toggle, mark, visit, reset, replace } = useProgress();
  const [index, setIndex] = useState(null);
  const [error, setError] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    loadIndex().then(setIndex, (e) => setError(e.message));
  }, []);

  // 다른 화면으로 가면 모바일 메뉴는 닫아요
  useEffect(() => setMenuOpen(false), [route.page, route.n]);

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
        </main>
      </div>
    </div>
  );
}
