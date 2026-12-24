// 위쪽 ⚙ 버튼: 공부 설정과 진도 백업(내보내기/가져오기)
import { useEffect, useRef, useState } from "react";
import { setSetting, replaceSettings, useSettings, CODE_IMPORTED } from "../settings.js";
import { setOs, useOs } from "../os.js";

const PREFIX = "kotlin-practice:";
const PROGRESS_KEY = "kotlin-practice:progress:v1";
const SETTINGS_KEY = "kotlin-practice:settings:v1";

// 진도 + 설정 + 내가 쓴 코드(코드 실행 탭, 문제 풀기)를 한 파일로 모아요.
function collectBackup() {
  const code = {};
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (/^kotlin-practice:(code|stdin|solve):/.test(key)) code[key.slice(PREFIX.length)] = localStorage.getItem(key);
  }
  return {
    app: "kotlin-practice",
    version: 1,
    exportedAt: new Date().toISOString(),
    progress: JSON.parse(localStorage.getItem(PROGRESS_KEY) || "{}"),
    settings: JSON.parse(localStorage.getItem(SETTINGS_KEY) || "{}"),
    code,
  };
}

function download(filename, text) {
  const blob = new Blob([text], { type: "application/json;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000); // 내려받기가 시작된 뒤에 해제해요
}

export default function SettingsMenu({ onImportProgress }) {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState(null);
  const settings = useSettings();
  const os = useOs();
  const box = useRef(null);
  const fileInput = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e) => {
      if (box.current && !box.current.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const exportBackup = () => {
    const d = new Date(); // 내 컴퓨터 날짜로 (toISOString 은 세계 표준시라 아침 9시 전엔 하루 전 날짜가 돼요)
    const date = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    download(`kotlin-practice-backup-${date}.json`, JSON.stringify(collectBackup(), null, 2));
    setMessage("백업 파일을 내려받았어요.");
  };

  const importBackup = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    try {
      const data = JSON.parse(await file.text());
      if (data.app !== "kotlin-practice" || typeof data.progress !== "object") throw new Error("형식");
      const when = data.exportedAt ? new Date(data.exportedAt).toLocaleString("ko-KR") : "알 수 없음";
      if (!window.confirm(`${when} 에 만든 백업으로 바꿀까요?\n지금 이 브라우저의 진도와 쓴 코드는 백업 내용으로 바뀌어요.`)) return;
      for (const [k, v] of Object.entries(data.code || {})) {
        if (/^(code|stdin|solve):/.test(k) && typeof v === "string") localStorage.setItem(PREFIX + k, v);
      }
      replaceSettings(data.settings || {});
      onImportProgress(data.progress);
      window.dispatchEvent(new Event(CODE_IMPORTED));
      setMessage("백업을 가져왔어요.");
    } catch {
      setMessage("이 파일은 코틀린 연습장 백업 파일이 아니에요.");
    }
  };

  return (
    <div className="settings" ref={box}>
      <button
        className="icon-button"
        aria-label="설정"
        aria-expanded={open}
        onClick={() => {
          setOpen((o) => !o);
          setMessage(null);
        }}
      >
        <span aria-hidden="true">⚙</span>
      </button>
      {open && (
        <div className="settings-panel" role="dialog" aria-label="설정">
          <h2>내 컴퓨터</h2>
          <div className="settings-actions" role="radiogroup" aria-label="내 컴퓨터 종류">
            {[
              ["windows", "🪟 Windows"],
              ["mac", "🍎 Mac"],
            ].map(([id, name]) => (
              <button
                key={id}
                className={`button small ${os === id ? "primary" : ""}`}
                role="radio"
                aria-checked={os === id}
                onClick={() => setOs(id)}
              >
                {name}
              </button>
            ))}
          </div>
          <p className="muted">설치 방법이나 단축키처럼 컴퓨터마다 다른 설명을 이 기준으로 보여 줘요.</p>

          <h2>공부 설정</h2>
          <label className="setting-row">
            <input
              type="checkbox"
              checked={settings.lockAnswers}
              onChange={(e) => setSetting("lockAnswers", e.target.checked)}
            />
            <span>
              <b>정답 잠금</b>
              <small>채점이 있는 문제는 한 번 이상 제출해야 정답이 열려요. 제출 전에 정답을 누르면 정말 볼지 한 번 더 물어봐요.</small>
            </span>
          </label>

          <h2>진도 백업</h2>
          <p className="muted">
            진도와 내가 쓴 코드는 이 브라우저에만 저장돼요. 다른 컴퓨터로 옮기거나 브라우저 기록을 지우기 전에 내보내 두세요.
          </p>
          <div className="settings-actions">
            <button className="button small" onClick={exportBackup}>
              내보내기
            </button>
            <button className="button small" onClick={() => fileInput.current.click()}>
              가져오기
            </button>
            <input ref={fileInput} type="file" accept="application/json,.json" hidden onChange={importBackup} />
          </div>
          {message && <p className="settings-message">{message}</p>}
        </div>
      )}
    </div>
  );
}
