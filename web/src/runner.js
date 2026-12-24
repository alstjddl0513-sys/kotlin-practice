// 내 PC 실행기(web/runner/server.mjs)와 이야기하는 부분이에요.

const DEFAULT_URL = "http://127.0.0.1:8787";

// 실행기 실행 파일을 받는 주소. .github/workflows/runner.yml 이 GitHub Releases 에 올려요.
// latest/download 주소는 늘 가장 최근 실행기를 가리켜요.
export const RUNNER_RELEASES = "https://github.com/alstjddl0513-sys/kotlin-practice/releases/latest";
export const runnerDownload = (file) => `${RUNNER_RELEASES}/download/${file}`;
export const RUNNER_FILES = {
  windows: "kotlin-practice-runner-windows-x64.zip",
  macArm: "kotlin-practice-runner-mac-arm64.zip",
  macIntel: "kotlin-practice-runner-mac-x64.zip",
};

export const runnerUrl = () => localStorage.getItem("kotlin-practice:runner-url") || DEFAULT_URL;

export async function checkRunner() {
  try {
    const res = await fetch(`${runnerUrl()}/health`, { cache: "no-store" });
    if (!res.ok) return { state: "error", message: `실행기가 ${res.status} 응답을 보냈어요.` };
    const info = await res.json();
    if (info.allowed === false) return { state: "forbidden", origin: location.origin };
    if (!info.ok) return { state: "no-kotlin", info };
    return { state: "online", info };
  } catch {
    return { state: "offline" };
  }
}

// 실행기 창이 꺼져서 요청 자체가 실패하면 브라우저는 "Failed to fetch" 같은 영어 메시지를 줘요. 한국어로 바꿔요.
async function post(path, body, signal) {
  try {
    return await fetch(`${runnerUrl()}${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal,
    });
  } catch (e) {
    if (e.name === "AbortError") throw e;
    throw new Error("실행기 창이 꺼졌거나 응답하지 않아요. 실행기 창이 켜져 있는지 확인해 주세요.");
  }
}

// 실행기가 거절한 이유(영어 코드)를 한국어로 바꿔요.
const ERROR_TEXT = {
  bad_request: "코드가 비어 있거나 너무 길어요. 코드를 확인해 주세요.",
  kotlin_not_found: "실행기가 Kotlin(kotlinc) 이나 Java 를 찾지 못했어요. 0장대로 설치한 뒤 실행기 창을 닫고 다시 켜 주세요.",
  origin_not_allowed: "실행기가 이 사이트 주소를 허용하지 않았어요. 실행기 창을 닫고 다시 켜 주세요.",
};
const errorText = (code, status) => ERROR_TEXT[code] || `실행기가 요청을 처리하지 못했어요. (${code || status})`;

export async function runCode({ code, stdin, label, signal }) {
  const res = await post("/run", { code, stdin, label }, signal);
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(errorText(data.error, res.status));
  return data;
}

// ---------- 초보자를 위한 한국어 설명 ----------

const COMPILE_HINTS = [
  [/unresolved reference '?([^'.]+)'?/i, (m) => `'${m[1]}' 라는 이름을 찾을 수 없어요. 오타가 있거나, 아직 만들지(선언하지) 않은 이름이에요. 대소문자도 확인해 보세요.`],
  [/'?val'? cannot be reassigned/i, () => "val 로 만든 변수는 값을 다시 바꿀 수 없어요. 바꿔야 한다면 var 로 만드세요."],
  [/type mismatch|initializer type mismatch|argument type mismatch|return type mismatch/i, () => "자료형이 맞지 않아요. 예: Int 자리에 \"문자열\"을 넣었는지, toInt() 같은 변환이 빠졌는지 확인해 보세요."],
  [/expecting '?\)'?/i, () => "닫는 괄호 ) 가 빠진 것 같아요."],
  [/expecting '?\}'?|missing '?\}'?/i, () => "닫는 중괄호 } 가 빠진 것 같아요. 여는 { 와 닫는 } 의 개수를 세어 보세요."],
  [/expecting '?"'?|unclosed string|incorrect template/i, () => "따옴표 \" 가 제대로 닫히지 않은 것 같아요."],
  [/expecting/i, () => "문법이 맞지 않아요. 괄호, 쉼표, 따옴표가 빠지거나 남지 않았는지 확인해 보세요."],
  [/only safe \(\?\.\) or non-null asserted \(!!\.\) calls are allowed/i, () => "null 일 수도 있는 값이에요. ?. 이나 ?: 를 쓰거나, null 인지 먼저 확인하세요. (25장)"],
  [/conflicting declarations|redeclaration/i, () => "같은 이름을 두 번 만들었어요. 이름을 바꾸거나 하나를 지우세요."],
  [/no value passed for parameter '?([^'.]+)'?/i, (m) => `함수를 부를 때 '${m[1]}' 값을 빠뜨렸어요.`],
  [/too many arguments/i, () => "함수에 값을 너무 많이 넘겼어요. 함수가 받는 매개변수 개수를 확인하세요."],
  [/'when' expression must be exhaustive|must be exhaustive/i, () => "when 이 모든 경우를 다루지 않아요. else 를 추가하거나 빠진 경우를 넣으세요."],
  [/variable '?([^'.]+)'? must be initialized/i, (m) => `'${m[1]}' 에 값을 넣기 전에 사용했어요.`],
];

export function compileHint(message) {
  for (const [re, make] of COMPILE_HINTS) {
    const m = message.match(re);
    if (m) return make(m);
  }
  return null;
}

const RUNTIME_HINTS = [
  [/기본 메소드를 찾을 수 없습니다|Main method not found/, "main 을 프로그램 시작점으로 찾지 못했어요. fun main() = runBlocking { } 의 마지막 줄이 launch { } 라면 fun main(): Unit = runBlocking { } 처럼 : Unit 을 붙이세요. (35장)"],
  [/NumberFormatException/, "숫자로 바꿀 수 없는 글자를 toInt()/toDouble() 했어요. 입력값(stdin)에 숫자를 넣었는지 확인하세요."],
  [/IndexOutOfBoundsException|ArrayIndexOutOfBounds/, "없는 번호(인덱스)의 칸을 꺼내려 했어요. 번호는 0부터 (크기 - 1) 까지예요."],
  [/NullPointerException/, "null 인 값을 쓰려고 했어요. !! 를 썼다면 그 값이 정말 null 이 아닌지 확인하세요."],
  [/ArithmeticException: \/ by zero/, "0으로 나눴어요. 나누는 수가 0이 아닌지 먼저 확인하세요."],
  [/StackOverflowError/, "함수가 자기 자신을 끝없이 부르고 있어요. 멈추는 조건을 확인하세요."],
  [/RuntimeException: EOF has already been reached|NoSuchElementException: No line found|ReadAfterEOFException/, "readln() 이 읽을 입력이 없어요. 아래 '입력값(stdin)' 칸에 값을 넣어 주세요."],
  [/IllegalArgumentException/, "함수에 허용되지 않는 값을 넘겼어요. require() 의 조건을 확인하세요."],
  [/IllegalStateException/, "지금 상태에서는 할 수 없는 동작이에요. check() / error() 메시지를 확인하세요."],
  [/ClassCastException/, "자료형을 잘못 바꿨어요(as). is 로 먼저 확인해 보세요."],
  [/OutOfMemoryError/, "메모리를 너무 많이 썼어요. 끝없이 리스트에 추가하고 있지 않은지 확인하세요."],
];

export function runtimeHint(stderr) {
  for (const [re, text] of RUNTIME_HINTS) if (re.test(stderr)) return text;
  return null;
}

// 에러가 난 줄 번호 (MainKt.main(Main.kt:4) → 4)
export function runtimeLine(stderr) {
  const m = stderr.match(/\(Main\.kt:(\d+)\)/);
  return m ? Number(m[1]) : null;
}

// 채점: 코드를 한 번 컴파일해서 입력값마다 실행해요. (실행기 버전 2 이상)
export async function judgeCode({ code, inputs, label, signal }) {
  const res = await post("/judge", { code, inputs, label }, signal);
  if (res.status === 404) throw new Error("old_runner");
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(errorText(data.error, res.status));
  return data;
}
