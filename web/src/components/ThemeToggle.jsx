import { useEffect, useState } from "react";

const KEY = "kotlin-practice:theme";

// 처음엔 컴퓨터 설정(밝게/어둡게)을 따르고, 버튼을 누르면 그 선택을 기억해요.
export default function ThemeToggle() {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem(KEY);
    if (saved === "light" || saved === "dark") return saved;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const next = theme === "dark" ? "light" : "dark";
  return (
    <button
      className="icon-button"
      aria-label={next === "dark" ? "어두운 화면으로" : "밝은 화면으로"}
      title={next === "dark" ? "어두운 화면으로" : "밝은 화면으로"}
      onClick={() => {
        localStorage.setItem(KEY, next);
        setTheme(next);
      }}
    >
      <span aria-hidden="true">{theme === "dark" ? "☀" : "☾"}</span>
    </button>
  );
}
