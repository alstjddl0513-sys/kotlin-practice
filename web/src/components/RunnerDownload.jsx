// 내 PC 실행기 받는 버튼과 처음 켜는 방법. 실행기 안내 상자(RunnerStatus)와 이용법(Guide) 5번이 함께 써요.
import { useOs } from "../os.js";
import { RUNNER_FILES, runnerDownload } from "../runner.js";

export function RunnerDownload() {
  const os = useOs();

  if (os === "mac") {
    return (
      <div className="runner-download">
        <div className="runner-download-buttons">
          <a className="button primary" href={runnerDownload(RUNNER_FILES.macArm)}>Mac용 받기 (Apple 칩)</a>
          <a className="button" href={runnerDownload(RUNNER_FILES.macIntel)}>Mac용 받기 (Intel)</a>
        </div>
        <ol>
          <li>
            내 Mac의 칩은 화면 왼쪽 위 <b>사과 모양 메뉴 → 이 Mac에 관하여</b>에서 알 수 있어요. "칩: Apple M…"이면 Apple 칩, "프로세서: Intel…"이면 Intel이에요.
          </li>
          <li>받은 zip 파일을 더블클릭해서 풀고, 나온 <code>kotlin-practice-runner</code>를 더블클릭해요. 터미널 창이 열리면서 실행기가 켜져요.</li>
          <li>
            처음 한 번은 "확인할 수 없어서 열 수 없음" 경고가 떠요. 서명하지 않은 파일이라 그래요. <b>완료</b>를 누르고{" "}
            <b>시스템 설정 → 개인정보 보호 및 보안</b> 맨 아래의 <b>그래도 열기</b>를 누른 뒤, 다시 더블클릭해서 <b>열기</b>를 눌러요.
          </li>
          <li>창에 <b>"실행기가 켜졌어요"</b>가 보이면 이 사이트가 저절로 연결돼요. 창은 켜 둔 채로 두고, 다 쓰면 창을 닫아요.</li>
        </ol>
      </div>
    );
  }

  return (
    <div className="runner-download">
      <div className="runner-download-buttons">
        <a className="button primary" href={runnerDownload(RUNNER_FILES.windows)}>Windows용 받기</a>
      </div>
      <ol>
        <li>받은 <code>kotlin-practice-runner-windows-x64.exe</code>를 더블클릭해요. 바탕화면처럼 찾기 쉬운 곳에 옮겨 두면 다음에도 편해요.</li>
        <li>
          처음 한 번은 "Windows의 PC 보호" 창이 떠요. 서명하지 않은 파일이라 그래요. <b>추가 정보 → 실행</b>을 눌러요.
          브라우저가 받을 때 "흔하지 않은 파일"이라고 하면 <b>유지</b>를 눌러요.
        </li>
        <li>까만 창에 <b>"실행기가 켜졌어요"</b>가 보이면 이 사이트가 저절로 연결돼요. 창은 켜 둔 채로 두고, 다 쓰면 창을 닫아요.</li>
      </ol>
    </div>
  );
}
