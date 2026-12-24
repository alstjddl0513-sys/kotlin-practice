# web — 교재 웹사이트

교재(`chapters/`)를 웹에서 보고, 코드를 실행·채점할 수 있게 만든 사이트예요.
온라인 주소: **https://alstjddl0513-sys.github.io/kotlin-practice/**

이 문서는 **사이트 코드를 고치거나, 저장소를 포크해서 내 사이트로 띄우려는 사람**을 위한 안내예요.
사이트를 쓰기만 한다면 [저장소 README의 실행 방법](../README.md#-실행-방법)이나 사이트 위쪽의 **사이트 사용법**을 보세요.

## 폴더 구성

```
web/
├── index.html          ← 첫 화면 틀 (그리기 전에 밝게/어둡게, Windows/Mac 을 먼저 정해요)
├── vite.config.js      ← base 주소 (/kotlin-practice/)
├── src/                ← 사이트 화면 (React)
│   ├── App.jsx         ← 전체 틀: 위쪽 막대, 왼쪽 목차, 아래 라이선스 표시
│   ├── components/     ← 화면 조각 (장 페이지, 탭, 편집기, 채점 화면, 설정 메뉴 등)
│   ├── data.js         ← public/content/ 의 JSON 불러오기
│   ├── router.js       ← 주소(#/ch/3/exercise)로 화면 고르기
│   ├── progress.js     ← 진도 저장 (브라우저 localStorage)
│   ├── settings.js     ← 정답 잠금 같은 설정
│   ├── os.js           ← Windows · Mac 선택
│   ├── runner.js       ← 내 PC 실행기와 통신, 에러 메시지 한국어 힌트
│   ├── judge.js        ← 채점 (출력 비교)
│   └── styles.css
├── scripts/            ← 교재 → 사이트 데이터 만들기
│   ├── parse.mjs       ← explanation.md / practice.kt 나누기
│   ├── build-content.mjs  ← public/content/*.json 만들기
│   ├── make-tests.mjs  ← 채점 데이터(problems/tests.json) 만들기
│   ├── build-runner.mjs   ← 실행기를 나눠 줄 모양으로 묶기
│   └── test-runner.mjs    ← 만든 실행 파일이 제대로 켜지는지 확인
├── problems/           ← 채점 데이터
│   ├── tests.json      ← 자동으로 만들어져요. 손으로 고치지 마세요
│   ├── inputs.json     ← 입력(readln)이 필요한 문제의 입력값
│   └── free.json       ← 정답이 정해지지 않은 문제 (에러 없이 실행되면 통과)
├── runner/             ← 내 PC 실행기 (Node.js 기본 기능만 써요)
│   ├── server.mjs      ← 127.0.0.1:8787 에서 요청을 받아요
│   ├── kotlin.mjs      ← kotlinc 로 컴파일하고 java 로 실행해요
│   └── sea-entry.mjs   ← 나눠 주는 실행기의 시작 파일 (코루틴 jar 찾기)
├── public/og.png       ← 링크 미리보기 이미지 (1200×630)
├── public/content/     ← 빌드할 때 만들어져요 (git 에는 안 올라가요)
└── build/              ← build-runner 결과물 (git 에는 안 올라가요)
```

## npm 명령

모두 `web` 폴더에서 실행해요. 처음 한 번은 `npm install` 이 필요해요.

| 명령 | 하는 일 |
| --- | --- |
| `npm run dev` | 교재를 데이터로 바꾼 뒤 개발 서버를 켜요. http://localhost:5173/kotlin-practice/ 에서 고친 내용이 바로 보여요. |
| `npm run build` | 교재를 데이터로 바꾼 뒤 배포용 파일을 `dist/` 에 만들어요. |
| `npm run preview` | `build` 로 만든 결과를 http://localhost:4173/kotlin-practice/ 에서 미리 봐요. |
| `npm run content` | 교재 → `public/content/*.json` 만 다시 만들어요. (`dev`, `build` 가 알아서 불러요) |
| `npm run runner` | 내 PC 실행기를 켜요. 코드 실행·채점에 필요해요. (사용자는 보통 실행 파일을 받아 켜요) |
| `npm run build-runner` | 실행기를 지금 컴퓨터용으로 묶어 `build/` 에 넣어요. `-- --target mac-x64` 처럼 대상을 고를 수 있지만, Mac 용은 서명 때문에 Mac 에서만 만들어져요. ([아래](#실행-파일로-나눠-주기) 참고) |
| `npm run tests` | 정답 코드를 실제로 실행해서 `problems/tests.json` 을 다시 만들어요. kotlinc 가 필요하고 몇 분 걸려요. |

## 교재를 고쳤을 때

1. `chapters/` 의 `explanation.md` 나 `practice.kt` 를 고쳐요.
2. `npm run dev` 로 사이트에서 어떻게 보이는지 확인해요.
3. **연습 문제 정답 코드나 입력값을 바꿨다면** `npm run tests` 로 채점 데이터를 다시 만들어요.
   - 몇 문제만 다시 만들 수도 있어요: `npm run tests -- 7-2 12-1`
   - 끝나면 "빠진 문제" 목록이 나와요. 새로 빠진 문제가 없는지 확인하세요.
4. 바뀐 `problems/tests.json` 도 함께 커밋해요.
5. `main` 에 푸시하면 GitHub Actions 가 사이트를 다시 만들어 올려요. ([배포](#배포-github-pages) 참고)

## 사이트가 알아보는 교재 형식

`scripts/parse.mjs` 와 `build-content.mjs` 가 아래 형식을 보고 탭과 카드를 만들어요. 형식이 어긋나면 사이트에서 빠지니 지켜 주세요.

### practice.kt

| 쓰는 법 | 사이트에서 |
| --- | --- |
| `// ----- [따라 쓰기 1] 제목 -----` 다음 줄부터 `//` 주석으로 예제 | **따라 쓰기** 탭의 카드. 주석이 끝나는 곳까지가 예제예요. |
| 제목 끝에 `(main 바깥)`, `(main 안)` 처럼 `main` 으로 시작하는 괄호 | 카드에 "어디에 쓰는지" 표시가 붙어요. |
| 예제 주석 안의 `// ※ ...` 줄 | 코드가 아니라 카드 위의 안내 문장이 돼요. |
| `// [연습 1] 문제` | **연습 문제** 탭의 카드. 다음 줄을 `//   ` (빈칸 2개 이상)로 시작하면 문제가 이어져요. |
| 문제 앞의 `(도전)`, `(실험)` | "도전", "실험" 표시. 실험 문제는 채점하지 않아요. |
| 연습 문제 바로 아래 `//` 주석 코드 | 문제와 함께 보여 주는 코드 ("아래 코드는 에러가 나요" 같은 문제). |
| `fun main(` 이 있고 Android 장이 아님 | **코드 실행** 탭이 생겨요. (37~44장에는 없어요) |

### explanation.md

| 쓰는 법 | 사이트에서 |
| --- | --- |
| `## 연습 문제 정답` 아래 `### 연습 1. 제목` | 연습 문제 카드의 **정답 보기**. 설명 탭에서는 빠져요. |
| 정답 안 코드 블록에 `❌` 가 들어 있음 | "틀린 코드"로 보고, 채점 화면의 **시작 코드**로 넣어 줘요. |
| `## 제목` | 오른쪽 **이 장의 목차**에 나와요. (`##` 제목이 3개 이상일 때만 목차가 보여요) |
| `> 💡`, `> ⚠️`, `> 📱` 로 시작하는 인용문 | 팁, 주의, 안드로이드 알림 상자로 꾸며져요. |
| `[3장](../ch03_variables/explanation.md)` | 사이트 안의 3장으로 가는 링크로 바뀌어요. |
| `[위 표](#제목-id)` | 같은 장 안의 그 제목으로 스크롤해요. |
| 교재 폴더의 다른 파일 링크 (`../../libs/README.md`) | GitHub 에서 열려요. |

**Windows · Mac 탭**: 컴퓨터마다 다른 내용은 아래처럼 쓰면 사이트에서 탭으로 바뀌어요.
주석이라 VS Code·GitHub 에서는 두 내용이 차례로 보여요. 표시는 목록·표 밖, 줄 맨 앞에 써야 해요.

```markdown
<!-- os:windows -->

**🪟 Windows**

Windows 내용...

<!-- os:mac -->

**🍎 Mac**

Mac 내용...

<!-- /os -->
```

`**🪟 Windows**`, `**🍎 Mac**` 줄은 탭 이름과 같아서 사이트에서는 빠져요. 닫는 `<!-- /os -->` 를 빼먹으면 빌드가 멈추고 어느 장인지 알려 줘요.

## 채점 데이터 (problems/)

- **tests.json**: `npm run tests` 가 정답 코드를 실행해서 나온 출력을 "기대 출력"으로 저장한 파일이에요. 손으로 고치지 말고 다시 만들어요.
- **inputs.json**: `readln()` 을 쓰는 문제의 입력값이에요. 키는 `"장-문제"`(예: `"7-2"`), 값은 테스트마다 입력 문자열 하나씩(줄바꿈은 `\n`)인 목록이에요. 값이 `null` 이면 채점에서 빼요.
- **free.json**: `ids` 에 적은 문제는 정답이 정해져 있지 않아서(자기소개 같은 것) 에러 없이 실행되면 통과예요.
- 37장부터는 Android 라서 채점하지 않아요. 실험 문제, 실행할 때마다 결과가 달라지는 문제도 저절로 빠져요.

채점은 출력을 이렇게 비교해요. (`src/judge.js`)

| 결과 | 조건 |
| --- | --- |
| 맞았습니다 | 출력이 똑같아요. 줄 끝 빈칸과 마지막 빈 줄은 무시해요. 입력 안내 문구("이름: ")와 줄 안의 띄어쓰기가 달라도 맞아요. |
| 거의 맞았어요 | 숫자는 모두 같은데 문장 표현이 달라요. |
| 틀렸습니다 | 그 밖의 경우. 처음으로 다른 줄을 알려 줘요. |

## 내 PC 실행기 (runner/)

사이트는 코드를 직접 실행하지 못해요. 대신 사용자 컴퓨터에서 켠 실행기에 코드를 보내요.

- `127.0.0.1:8787` 에서만 받아요. 다른 컴퓨터에서는 접속할 수 없어요.
- 정해진 주소(교재 사이트, `localhost:5173`·`4173`, `127.0.0.1:5173`·`4173`)에서 온 요청만 실행해요. 다른 웹사이트가 몰래 코드를 실행하지 못하게 막아요.
- 한 번에 하나씩 실행해요. 컴파일은 90초, 실행은 10초, 출력은 64KB까지예요.
- `libs/` 의 `.jar` 파일(코루틴)을 알아서 함께 써요.
- 사용자는 Node.js 없이 쓸 수 있게 [실행 파일](#실행-파일로-나눠-주기)로 받아요. 개발할 때는 `npm run runner` 로 켜요.

| 주소 | 하는 일 |
| --- | --- |
| `GET /health` | 켜져 있는지, Kotlin·Java 를 찾았는지, 이 사이트 주소를 허용하는지 알려 줘요. |
| `POST /run` | 코드 하나를 입력값과 함께 실행해요. (코드 실행 탭) |
| `POST /judge` | 한 번 컴파일해서 입력값 여러 개로 실행해요. (채점) |

| 환경 변수 | 뜻 |
| --- | --- |
| `RUNNER_ORIGINS` | 허용할 사이트 주소를 더해요. 여러 개는 쉼표로. 예: Mac 은 `RUNNER_ORIGINS="https://내아이디.github.io" npm run runner`, Windows PowerShell 은 `$env:RUNNER_ORIGINS="https://내아이디.github.io"; npm run runner` |
| `RUNNER_PORT` | 포트를 바꿔요. 바꿨다면 사이트에서도 브라우저 개발자 도구 콘솔에 `localStorage.setItem("kotlin-practice:runner-url", "http://127.0.0.1:포트")` 를 입력해 알려 줘요. |

### 실행 파일로 나눠 주기

사용자가 Node.js 없이 받아서 더블클릭만 하면 되도록 묶어서 나눠 줘요. (Kotlin·Java 는 0장대로 따로 설치해요)

| 대상 | 나눠 주는 파일 | 모양 |
| --- | --- | --- |
| Windows | `kotlin-practice-runner-windows-x64.zip` | 공식 `node.exe` + `runner.cjs` + `libs/` + 더블클릭용 `kotlin-practice-runner.cmd` |
| Mac (Apple 칩, Intel) | `kotlin-practice-runner-mac-arm64.zip`, `-mac-x64.zip` | Node.js [단일 실행 파일(SEA)](https://nodejs.org/api/single-executable-applications.html) 하나 |

Windows 를 실행 파일 하나로 만들지 않는 이유: `node.exe` 에 코드를 끼워 넣으면 OpenJS 재단의 서명이 깨지는데, 서명 없는 실행 파일은 Windows 11 **스마트 앱 컨트롤**이 켜진 PC 에서 "추가 정보 → 실행" 없이 막힐 수 있어요. 서명된 `node.exe` 를 그대로 쓰면 통과해요.

- `scripts/build-runner.mjs`: esbuild 로 `runner/sea-entry.mjs` 부터 파일 하나(`runner.cjs`)로 합쳐요. Windows 는 위 폴더를 만들고, Mac 은 `libs/*.jar` 와 함께 Node.js 실행 파일에 끼워 넣은 뒤 임시 서명(ad-hoc)을 해요.
- `runner/sea-entry.mjs`: 코루틴 jar 폴더를 찾아 알려 주고 실행기를 켜요. Mac 실행 파일은 처음 켤 때 jar 를 `~/.kotlin-practice/libs` 에 꺼내요.
- `.github/workflows/runner.yml`: `runner-v1` 처럼 `runner-v` 로 시작하는 태그를 푸시하면 세 가지를 각자 그 컴퓨터(Windows, Apple 칩 Mac, Intel Mac)에서 만들고, `scripts/test-runner.mjs` 로 켜지는지와 코루틴 코드 실행까지 확인한 뒤 GitHub Releases 에 올려요. Actions 탭에서 직접 돌리면 만들고 확인만 해요.
- Intel Mac 용은 Node.js 24.23.0 으로 만들어요. 24.24.0 에는 끼워 넣은 뒤 켜지지 않는 버그가 있어요([nodejs/node#68460](https://github.com/nodejs/node/issues/68460)).
- 사이트는 `releases/latest/download/<파일 이름>` 주소로 받게 해서, 새 버전을 올리면 버튼이 저절로 새 파일을 가리켜요. (`src/runner.js` 의 `RUNNER_RELEASES`, `RUNNER_FILES`)

실행기 코드(`runner/`)를 고쳤다면 새 태그(`runner-v3` …)를 푸시해서 다시 만들어요. 처음 열 때 Windows·Mac 이 띄우는 경고를 넘기는 방법은 사이트 사용법 5번에 있어요.

## 브라우저에 저장되는 것

로그인이 없어서 모든 기록은 사용자 브라우저의 localStorage 에만 있어요. 키는 모두 `kotlin-practice:` 로 시작해요.

| 키 | 내용 |
| --- | --- |
| `progress:v1` | 완료한 장, 따라 쓰기·연습 문제 체크, 채점 결과, 타자 기록, 마지막으로 본 장 |
| `settings:v1` | 정답 잠금 같은 설정 |
| `theme`, `os` | 밝게/어둡게, Windows/Mac |
| `code:v1:장`, `stdin:v1:장` | 코드 실행 탭에 쓴 코드와 입력값 |
| `solve:v1:장-문제` | 채점 화면에 쓴 코드 |
| `runner-url` | 실행기 주소를 바꿨을 때만 |

⚙ 설정의 **내보내기·가져오기**는 이 중 진도, 설정, 쓴 코드를 파일 하나로 옮겨요.

## 배포 (GitHub Pages)

`.github/workflows/pages.yml` 이 `main` 브랜치에 `chapters/`, `web/`, 워크플로 파일이 바뀌면 `npm ci` → `npm run build` 를 하고 `web/dist` 를 GitHub Pages 에 올려요. 저장소 맨 위 `README.md` 처럼 이 세 곳 밖의 파일만 바꾼 커밋은 배포하지 않아요. **Actions** 탭에서 직접 돌릴 수도 있어요.

### 포크해서 내 사이트로 띄우려면

1. 포크한 저장소는 Actions 가 꺼져 있을 수 있어요. **Actions** 탭에서 워크플로를 켜요.
2. 저장소 **Settings → Pages → Source** 를 **GitHub Actions** 로 바꿔요.
3. 저장소 이름이 `kotlin-practice` 가 아니라면 `vite.config.js` 의 `base` 를 `/새-저장소-이름/` 으로 바꿔요.
4. 원래 저장소 주소가 적힌 곳을 내 주소로 바꿔요.
   - `scripts/build-content.mjs` 의 `REPO_URL` (설명서 안 링크가 여는 GitHub 주소)
   - `runner/server.mjs` 의 `ALLOWED_ORIGINS` (실행기가 허용하는 사이트 주소. 고치지 않고 `RUNNER_ORIGINS` 로 더해도 돼요)
   - `src/App.jsx` 아래 라이선스 표시, `src/components/Guide.jsx` 의 저장소 링크
   - `index.html` 의 `og:image` (링크 미리보기 이미지 주소. 이미지는 `public/og.png`)
   - `src/runner.js` 의 `RUNNER_RELEASES` (실행기 받는 주소)
5. `main` 에 푸시하면 **Actions** 탭에서 배포가 돌아요. 끝나면 `https://내아이디.github.io/저장소-이름/` 에서 열려요.
6. `runner-v1` 태그를 푸시해서 내 사이트 주소를 허용하는 실행기 실행 파일을 Releases 에 올려요.

교재와 사이트 코드는 [CC BY-NC 4.0](../LICENSE) 을 따라요. 포크해서 쓸 때도 원본 출처를 밝혀 주세요.
