// 사이트 사용법: 탭이 각각 뭔지, 어떤 순서로 공부하면 되는지, 실행기는 어떻게 켜는지 한곳에 모아 둔 페이지예요.
import { chapterHref } from "../router.js";
import { modKey, useOs } from "../os.js";
import { RUNNER_RELEASES } from "../runner.js";
import { RunnerDownload } from "./RunnerDownload.jsx";

const SECTIONS = [
  ["what", "이 사이트로 할 수 있는 것"],
  ["tabs", "한 장의 탭 5개"],
  ["order", "추천 공부 순서"],
  ["where", "웹으로 할까, VS Code로 할까"],
  ["runner", "코드 실행·채점 준비 (실행기)"],
  ["input", "입력을 받는 프로그램"],
  ["judge", "채점 결과 읽는 법"],
  ["helpers", "공부 도우미"],
  ["progress", "진도는 어디에 저장될까"],
  ["android", "37~44장 (안드로이드)"],
  ["safety", "안전하게 쓰기"],
  ["faq", "자주 묻는 질문"],
];

export default function Guide() {
  const os = useOs();
  const mac = os === "mac";
  return (
    <article className="site-guide">
      <header className="chapter-head">
        <p className="eyebrow">처음이라면 먼저 읽어 보세요</p>
        <h1>사이트 사용법</h1>
      </header>

      <nav className="site-guide-toc" aria-label="사이트 사용법 목차">
        {SECTIONS.map(([id, title], i) => (
          <a key={id} href="#/guide" data-anchor={id}>
            {i + 1}. {title}
          </a>
        ))}
      </nav>

      <div className="prose">
        <h2 id="what">1. 이 사이트로 할 수 있는 것</h2>
        <table>
          <thead>
            <tr><th>하고 싶은 것</th><th>준비물</th></tr>
          </thead>
          <tbody>
            <tr><td>설명 읽기, 진도 체크, 타자 연습, 정답 보기</td><td>없어요. 지금 바로 돼요.</td></tr>
            <tr><td>웹에서 코드 실행, 연습 문제 채점 (0~36장)</td><td>내 PC에 Kotlin·Java 설치 + <b>실행기</b> 받아서 켜기 (<a href="#/guide" data-anchor="runner">5번</a>)</td></tr>
            <tr><td>안드로이드 앱 실행 (37~44장)</td><td>Android Studio (<a href="#/guide" data-anchor="android">10번</a>)</td></tr>
          </tbody>
        </table>
        <p>
          Kotlin·Java 설치 방법은 <a href={chapterHref(0)}>0장</a>에 Windows·Mac 모두 처음부터 정리되어 있어요. 아직 아무것도 설치하지 않았다면 0장부터 시작하세요.
        </p>

        <h2 id="tabs">2. 한 장의 탭 5개</h2>
        <p>각 장에 들어가면 위쪽에 탭이 5개 있어요.</p>
        <table>
          <thead>
            <tr><th>탭</th><th>무엇인가</th><th>언제 쓰나</th></tr>
          </thead>
          <tbody>
            <tr><td><b>설명</b></td><td>그 장의 교과서 본문</td><td>제일 먼저 읽어요</td></tr>
            <tr><td><b>따라 쓰기</b></td><td>설명에 나온 예제 코드를 <b>직접 손으로 쳐 보는</b> 과제</td><td>설명을 읽은 다음</td></tr>
            <tr><td><b>연습 문제</b></td><td>배운 걸로 <b>스스로 풀어 보는</b> 문제. 채점과 정답 보기가 있어요</td><td>따라 쓰기를 마친 다음</td></tr>
            <tr><td><b>코드 실행</b></td><td>웹에서 코드를 쓰고 바로 실행해 보는 <b>빈 연습장</b></td><td>필요할 때마다 (도구예요)</td></tr>
            <tr><td><b>연습장 파일</b></td><td>따라 쓰기와 연습 문제가 한 파일에 들어 있는 원본 <code>practice.kt</code></td><td>VS Code로 공부할 때</td></tr>
          </tbody>
        </table>
        <blockquote>
          <p>
            즉 <b>공부할 내용은 "설명 → 따라 쓰기 → 연습 문제" 세 개</b>예요. "코드 실행"과 "연습장 파일"은 그 공부를 할 때 쓰는 도구예요.
          </p>
        </blockquote>

        <h2 id="order">3. 추천 공부 순서 (한 장마다)</h2>
        <ol>
          <li><b>설명</b> 탭을 처음부터 끝까지 읽어요. 코드마다 한 줄씩 풀어 둔 표가 있어요.</li>
          <li>
            <b>따라 쓰기</b> 탭의 예제를 하나씩 <b>직접 쳐서</b> 실행해요. 치는 곳은 <b>코드 실행</b> 탭이나 VS Code 중 편한 곳이면 돼요.
            결과가 설명과 같으면 "따라 쓰고 실행해 봤어요"를 체크해요.
          </li>
          <li>
            <b>연습 문제</b> 탭에서 문제를 스스로 풀어요. <b>풀기 · 채점</b>을 누르면 백준처럼 채점돼요.
            10분은 고민해 보고, 그래도 막히면 정답을 열어 봐요. 정답을 봤다면 <b>안 보고 다시</b> 쳐 보세요.
          </li>
          <li>다 했으면 맨 아래 <b>완료로 표시</b>를 눌러요. 첫 화면 진도에 반영돼요.</li>
        </ol>
        <p>
          <b>복사·붙여넣기는 하지 마세요.</b> 손으로 쳐야 머리에 남아요. 오타를 내고 고치는 것도 공부예요. 하루 1~2장이면 충분해요.
        </p>

        <h2 id="where">4. 웹으로 할까, VS Code로 할까</h2>
        <p>둘 중 하나를 골라 꾸준히 하면 돼요. 섞어서 써도 괜찮아요.</p>
        <table>
          <thead>
            <tr><th></th><th>웹으로 (추천)</th><th>VS Code로</th></tr>
          </thead>
          <tbody>
            <tr><td>코드 쓰는 곳</td><td>코드 실행 탭, 풀기 · 채점 화면</td><td>연습장 파일 <code>practice.kt</code></td></tr>
            <tr><td>실행하는 법</td><td>▶ 실행 버튼 ({modKey(os)} + Enter)</td><td>터미널에 <code>kotlinc ...</code>, <code>java -jar out.jar</code> (0장 7번)</td></tr>
            <tr><td>채점</td><td>돼요</td><td>안 돼요 (정답과 직접 비교)</td></tr>
            <tr><td>좋은 점</td><td>설치·명령어 걱정이 적고, 진도가 자동으로 저장돼요</td><td>실제 개발하는 방식에 더 가까워요</td></tr>
          </tbody>
        </table>
        <p>
          설명서에 "터미널에서 실행하세요", "<code>practice.kt</code>에 써서 실행하면" 같은 말이 나오면 VS Code 기준이에요.
          웹으로 공부한다면 <b>코드 실행</b> 탭에서 똑같이 하면 돼요.
        </p>

        <h2 id="runner">5. 코드 실행·채점 준비 (실행기)</h2>
        <p>
          이 사이트의 코드는 인터넷 서버가 아니라 <b>내 컴퓨터의 Kotlin</b>으로 실행돼요. 그래서 웹과 내 컴퓨터를 이어 주는 <b>실행기</b>를 켜 두어야 해요.
        </p>
        <p>
          Kotlin과 Java는 <a href={chapterHref(0)}>0장</a>대로 먼저 설치해 두세요. 실행기는 아래 버튼으로 받아요. 지금 컴퓨터({mac ? "Mac" : "Windows"})에 맞는 파일이 보여요.
          다른 컴퓨터용은 ⚙ 설정의 <b>내 컴퓨터</b>에서 바꾸거나{" "}
          <a href={RUNNER_RELEASES} target="_blank" rel="noreferrer">받기 페이지</a>에서 고르면 돼요.
        </p>
        <RunnerDownload />
        <p>
          다음부터는 받아 둔 파일을 더블클릭만 하면 돼요. 실행기가 새로 나오면 같은 버튼으로 다시 받으세요.
        </p>
        <table>
          <thead>
            <tr><th>화면에 보이는 것</th><th>해결 방법</th></tr>
          </thead>
          <tbody>
            <tr><td>"내 PC 실행기를 켜 주세요"</td><td>실행기 창이 켜져 있는지 확인해요. 창을 닫으면 꺼져요.</td></tr>
            <tr><td>브라우저가 "로컬 네트워크(기기) 접근"을 물어봐요</td><td><b>허용</b>을 눌러요. Chrome·Edge를 권장해요.</td></tr>
            <tr><td>"Kotlin(kotlinc) 이나 Java 를 찾지 못했어요"</td><td>0장대로 설치한 뒤, 실행기 창을 닫고 다시 켜요.</td></tr>
            <tr><td>실행기 창에 "포트를 이미 쓰고 있어요"</td><td>실행기가 벌써 다른 창에서 켜져 있어요. 그 창을 쓰거나 닫고 다시 켜요.</td></tr>
            <tr><td>백신 프로그램이 파일을 막아요</td><td>처음 보는 실행 파일이라 그럴 수 있어요. 이 사이트의 받기 버튼으로 받은 파일인지 확인하고 허용해요.</td></tr>
          </tbody>
        </table>
        <details>
          <summary>개발자라면: 터미널에서 켜기</summary>
          <p>
            교재 저장소를 받아 두었고 Node.js가 있다면, 실행 파일 대신 터미널에서 켤 수도 있어요. 사이트 코드를 고치면서 쓸 때 편해요.
          </p>
          <pre className="code lang-shell"><code>{"cd web\nnpm install      # 처음 한 번만\nnpm run runner   # 실행기 켜기"}</code></pre>
          <p>
            다른 주소에서 띄운 사이트로 쓰려면 화면에 나오는 명령어처럼 <code>RUNNER_ORIGINS</code>로 그 주소를 알려 줘요.
          </p>
        </details>

        <h2 id="input">6. 입력을 받는 프로그램 (<code>readln()</code>)</h2>
        <p>
          7장부터 <code>readln()</code>으로 키보드 입력을 받아요. 터미널에서는 실행 중에 직접 입력하지만, 웹에서는 <b>실행하기 전에 미리</b> 적어 둬요.
        </p>
        <ul>
          <li><b>코드 실행</b> 탭: <b>입력값 (stdin)</b> 칸에 입력할 내용을 적고 ▶ 실행을 눌러요. <code>readln()</code>을 한 번 부를 때마다 한 줄씩 가져가요.</li>
          <li><b>채점</b>: 입력은 채점기가 알아서 넣어 줘요. <b>예제 실행</b>을 누르면 예제 입력으로 먼저 시험해 볼 수 있어요.</li>
          <li>입력값을 비워 두고 <code>readln()</code>을 부르면 런타임 에러가 나요. 입력 칸을 확인하세요.</li>
        </ul>

        <h2 id="judge">7. 채점 결과 읽는 법</h2>
        <table>
          <thead>
            <tr><th>결과</th><th>뜻</th></tr>
          </thead>
          <tbody>
            <tr><td><b>맞았습니다!!</b></td><td>모든 테스트의 출력이 정답과 같아요. "스스로 풀었어요"가 자동으로 체크돼요.</td></tr>
            <tr><td><b>통과</b></td><td>정답이 하나로 정해지지 않은 문제(자기소개 등)를 에러 없이 실행했어요.</td></tr>
            <tr><td><b>거의 맞았어요</b></td><td>숫자는 다 맞는데 문장 표현이나 줄바꿈이 예제와 달라요. 아직 맞은 걸로 치지 않으니 예제 출력과 똑같이 맞춰 보세요.</td></tr>
            <tr><td><b>틀렸습니다</b></td><td>출력이 달라요. 기대 출력과 내 출력이 나란히 나오고, 다른 줄이 표시돼요.</td></tr>
            <tr><td><b>컴파일 에러</b></td><td>문법이 틀렸어요. 에디터의 물결 밑줄과 한국어 힌트를 보세요.</td></tr>
            <tr><td><b>런타임 에러</b></td><td>실행 도중 멈췄어요. 0으로 나누기, 없는 번호 꺼내기, 숫자가 아닌 글자를 <code>toInt()</code> 하기 등이 흔해요.</td></tr>
            <tr><td><b>시간 초과</b></td><td>10초 안에 끝나지 않았어요. 끝나지 않는 반복문이 있는지 보세요.</td></tr>
            <tr><td><b>출력 초과</b></td><td>출력이 너무 많아요. 끝나지 않는 반복문 안에서 <code>println</code>을 하고 있지 않은지 보세요.</td></tr>
            <tr><td><b>main 함수 없음</b></td><td>프로그램이 시작할 <code>fun main()</code>이 없어요. 이름이 틀리지 않았는지 보세요.</td></tr>
          </tbody>
        </table>
        <p>
          <code>print("이름: ")</code> 같은 <b>입력 안내 문구와 띄어쓰기</b>는 예제와 달라도 맞다고 봐요. 문제에서 시키는 값이 맞는지에 집중하세요.
        </p>

        <h2 id="helpers">8. 공부 도우미</h2>
        <ul>
          <li><b>⌨ 타자 연습</b> (따라 쓰기 탭): 예제 위에 그대로 따라 쳐요. 틀린 글자는 빨갛게 보이고 걸린 시간과 오타 수를 기록해요. 끝까지 치면 따라 쓰기가 자동으로 체크돼요.</li>
          <li><b>정답 잠금</b> (오른쪽 위 ⚙ 설정): 켜면 채점이 있는 문제는 한 번 이상 제출해야 정답이 열려요. 제출 전에 정답을 누르면 정말 볼지 한 번 더 물어봐요. 정답을 너무 빨리 보는 습관을 막아 줘요.</li>
          <li><b>다시 풀어 볼 문제</b> (첫 화면): 제출했지만 아직 맞히지 못한 문제가 모여요. 복습할 때 쓰세요.</li>
          <li><b>다크 모드</b> (오른쪽 위 ☾ / ☀ 버튼): 밤에 눈이 편해요.</li>
          <li>
            <b>🪟 Windows · 🍎 Mac</b> (설명서의 탭, ⚙ 설정 → 내 컴퓨터): 설치 방법처럼 컴퓨터마다 다른 설명은 탭으로 나뉘어 있어요.
            처음엔 지금 쓰는 컴퓨터에 맞춰 열리고, 한 번 고르면 모든 장에서 그 기준으로 보여요.
          </li>
        </ul>

        <h2 id="progress">9. 진도는 어디에 저장될까</h2>
        <p>
          체크한 진도, 내가 쓴 코드, 채점 기록은 <b>지금 쓰는 브라우저 안</b>에만 저장돼요. 로그인이 없어서 서버에는 아무것도 올라가지 않아요.
        </p>
        <ul>
          <li>다른 컴퓨터나 다른 브라우저에서는 진도가 보이지 않아요.</li>
          <li>브라우저의 "인터넷 사용 기록 삭제"에서 쿠키·사이트 데이터를 지우면 진도도 지워져요.</li>
          <li>
            그래서 가끔 <b>⚙ 설정 → 진도 백업 → 내보내기</b>로 백업 파일을 받아 두세요. 다른 컴퓨터에서는 같은 곳의 <b>가져오기</b>로 이어서 할 수 있어요.
          </li>
        </ul>

        <h2 id="android">10. 37~44장 (안드로이드)</h2>
        <p>
          안드로이드 앱은 웹에서 실행할 수 없어서 <b>Android Studio</b>가 필요해요. 설명·따라 쓰기·연습 문제·정답은 이 사이트에서 그대로 보고, 코드는 Android Studio에서 쓰고 실행해요.
        </p>
        <ol>
          <li><a href="https://developer.android.com/studio" target="_blank" rel="noreferrer">developer.android.com/studio</a>에서 Android Studio를 설치해요. 옵션은 모두 기본값이면 돼요.</li>
          <li><a href={chapterHref(37)}>37장</a> 2번대로 새 프로젝트를 만들어요. Package name을 그대로 맞춰야 연습장 파일을 붙여 넣을 수 있어요.</li>
          <li>37장 3번대로 에뮬레이터(가상 폰)를 만들어요. 처음 한 번은 몇 GB를 내려받아서 시간이 걸려요. 진짜 안드로이드 폰을 USB로 연결해도 돼요.</li>
          <li>각 장의 <b>연습장 파일</b>을 <code>MainActivity.kt</code>에 붙여 넣고, 따라 쓰기 부분만 직접 쳐요. 자세한 방법은 37장 "연습장 사용법"에 있어요.</li>
        </ol>

        <h2 id="safety">11. 안전하게 쓰기</h2>
        <p>
          실행기는 받은 코드를 <b>내 컴퓨터에서 그대로 실행</b>해요. 그래서 이 교재 사이트와 내 PC에서 띄운 사이트(localhost)에서 온 요청만 받고, 다른 사이트의 요청은 거절해요.
        </p>
        <p>
          그래도 가장 확실한 방법은 <b>공부할 때만 켜고, 다 하면 끄는 것</b>이에요. 실행기가 꺼져 있으면 어떤 사이트도 내 컴퓨터에서 코드를 실행할 수 없어요.
        </p>

        <h2 id="faq">12. 자주 묻는 질문</h2>
        <h3>사이트가 예전 모습 그대로예요.</h3>
        <p>
          교재가 고쳐졌는데 이전 화면이 보이면{" "}
          {mac ? (
            <>
              <kbd>⌘</kbd> + <kbd>Shift</kbd> + <kbd>R</kbd>
            </>
          ) : (
            <>
              <kbd>Ctrl</kbd> + <kbd>F5</kbd>
            </>
          )}
          로 새로고침하세요.
        </p>
        <h3>정답과 똑같이 쳤는데 결과가 달라요.</h3>
        <p>큰따옴표(<code>"</code>)와 작은따옴표(<code>'</code>), 괄호 짝, 대소문자(<code>println</code>과 <code>Println</code>)를 확인하세요. 코틀린은 대소문자를 구별해요.</p>
        <h3>실행 버튼이 눌리지 않아요.</h3>
        <p>실행기가 꺼져 있으면 버튼이 꺼져 있어요. <a href="#/guide" data-anchor="runner">5번</a>대로 실행기를 켜세요.</p>
        <h3>모르는 용어가 나와요.</h3>
        <p><a href={chapterHref(0)}>0장</a>의 "꼭 알아 둘 용어 사전"에 자주 나오는 용어를 모아 뒀어요.</p>

        <p className="site-guide-start">
          <a className="button primary" href={chapterHref(0)}>0장부터 시작하기</a>
        </p>
      </div>
    </article>
  );
}
