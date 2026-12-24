// 내 PC 실행기가 켜져 있는지 확인하고, 꺼져 있으면 켜는 방법을 보여 줘요.
import { useCallback, useEffect, useState } from "react";
import { checkRunner } from "../runner.js";
import { RunnerDownload } from "./RunnerDownload.jsx";

export function useRunner() {
  const [runner, setRunner] = useState({ state: "checking" });

  const recheck = useCallback(async () => {
    setRunner((r) => (r.state === "online" ? r : { state: "checking" }));
    setRunner(await checkRunner());
  }, []);

  useEffect(() => {
    recheck();
    const onFocus = () => recheck();
    window.addEventListener("focus", onFocus);
    return () => window.removeEventListener("focus", onFocus);
  }, [recheck]);

  // 실행기가 꺼져 있으면 5초마다 다시 확인해요.
  useEffect(() => {
    if (runner.state !== "offline") return;
    const id = setInterval(recheck, 5000);
    return () => clearInterval(id);
  }, [runner.state, recheck]);

  return [runner, recheck];
}

export function RunnerStatus({ runner, onRetry }) {
  if (runner.state === "online") {
    return (
      <p className="runner-status online">
        <span className="dot-live" aria-hidden="true" /> 내 PC 실행기 연결됨 · Kotlin {runner.info.kotlin}
      </p>
    );
  }
  if (runner.state === "checking") {
    return <p className="runner-status">실행기 확인 중...</p>;
  }
  if (runner.state === "no-kotlin") {
    return (
      <div className="runner-help">
        <h3>실행기는 켜졌는데 Kotlin(kotlinc) 이나 Java 를 찾지 못했어요</h3>
        <p>0장의 설치 방법을 따라 설치한 뒤, 실행기 창을 닫고 다시 켜 주세요.</p>
        <button className="button small" onClick={onRetry}>다시 확인</button>
      </div>
    );
  }
  if (runner.state === "forbidden") {
    return (
      <div className="runner-help">
        <h3>실행기는 켜졌는데, 이 사이트 주소를 허용하지 않았어요</h3>
        <p>
          실행기는 정해진 주소(교재 사이트, localhost:5173·4173)에서 온 요청만 받아요. 지금 주소는{" "}
          <code>{runner.origin}</code> 이에요. 이 주소에서 쓰려면 실행기를 닫고(Ctrl + C) 아래처럼 다시 켜 주세요.
        </p>
        <pre className="code lang-shell">
          <code>{`# PowerShell\n$env:RUNNER_ORIGINS="${runner.origin}"; npm run runner\n# macOS·Linux\nRUNNER_ORIGINS="${runner.origin}" npm run runner`}</code>
        </pre>
        <button className="button small" onClick={onRetry}>다시 확인</button>
      </div>
    );
  }
  return (
    <div className="runner-help">
      <h3>내 PC 실행기를 켜 주세요</h3>
      <p>
        코드는 이 웹사이트가 아니라 <b>내 컴퓨터</b>의 Kotlin 으로 실행돼요. 웹과 내 컴퓨터를 이어 주는 <b>실행기</b>를 받아서 켜 주세요.
        Kotlin 과 Java 는 <a href="#/ch/0">0장</a>대로 먼저 설치해 두어야 해요. 이미 받았다면 받은 파일을 다시 더블클릭하면 돼요.
      </p>
      <RunnerDownload />
      <ul className="muted">
        <li>브라우저가 "로컬 네트워크(기기) 접근" 허용을 물으면 허용을 눌러 주세요. Chrome·Edge 를 권장해요.</li>
        <li>자세한 설명과 문제 해결은 <a href="#/guide" data-anchor="runner">사이트 사용법 5번</a>에 있어요.</li>
      </ul>
      {runner.state === "error" && <p className="error-box">{runner.message}</p>}
      <button className="button small" onClick={onRetry}>다시 확인</button>
    </div>
  );
}
