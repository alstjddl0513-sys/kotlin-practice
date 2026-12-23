// 채점: 내 출력과 기대 출력을 비교해요.
// 사이트(SolvePanel)와 테스트 만들기(scripts/make-tests.mjs)가 함께 써요.
//
// 판정
//   ac        맞았습니다          출력이 똑같아요 (줄 끝 빈칸, 마지막 빈 줄은 무시)
//   ac_loose  맞았습니다          입력 안내 문구("이름: "), 줄 안의 띄어쓰기, 빈 줄만 달라요
//   numbers   거의 맞았어요        숫자는 모두 같은데 문장 표현이 달라요
//   wa        틀렸습니다

export function normalize(s) {
  return s
    .replace(/\r\n/g, "\n")
    .split("\n")
    .map((l) => l.replace(/\s+$/, ""))
    .join("\n")
    .replace(/\n+$/, "");
}

// 코드에서 "입력 안내 문구"로 보이는 문자열을 찾아요.
//   - print("...") 로 바로 출력하는 문자열
//   - ": " 나 "? " 로 끝나는 문자열 (readNumber("가격: ") 처럼 함수로 넘기는 경우)
export function extractPrompts(code) {
  const prompts = new Set();
  const src = code.replace(/"""[\s\S]*?"""/g, '""');
  const literal = /"((?:\\.|[^"\\\n])*)"/g;
  let m;
  while ((m = literal.exec(src))) {
    const text = m[1];
    if (!text.trim()) continue;
    const before = src.slice(Math.max(0, m.index - 8), m.index);
    const viaPrint = /(^|[^\w])print\($/.test(before);
    const looksLikePrompt = /[:?)>]\s+$/.test(text);
    // print("[$x] ") 처럼 값을 이어서 찍는 건 안내 문구가 아니에요.
    const hasTemplate = /\$[{A-Za-z_]/.test(text);
    if (looksLikePrompt || (viaPrint && !hasTemplate)) prompts.add(text);
  }
  return [...prompts];
}

const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// 코틀린 문자열 템플릿("${i + 1}번째 숫자: ")을 정규식으로 바꿔요.
function promptToRegex(text) {
  const parts = [];
  let i = 0;
  let literalBuf = "";
  const flush = () => {
    if (literalBuf) parts.push(escapeRe(literalBuf.replace(/\\(.)/g, (_, c) => (c === "n" ? "\n" : c === "t" ? "\t" : c))));
    literalBuf = "";
  };
  while (i < text.length) {
    if (text[i] === "\\" && i + 1 < text.length) {
      literalBuf += text.slice(i, i + 2);
      i += 2;
    } else if (text.startsWith("${", i)) {
      flush();
      let depth = 1;
      let j = i + 2;
      while (j < text.length && depth > 0) {
        if (text[j] === "{") depth++;
        else if (text[j] === "}") depth--;
        j++;
      }
      parts.push("[^\\n]*?");
      i = j;
    } else if (text[i] === "$" && /[A-Za-z_]/.test(text[i + 1] || "")) {
      flush();
      let j = i + 1;
      while (j < text.length && /\w/.test(text[j])) j++;
      parts.push("[^\\n]*?");
      i = j;
    } else {
      literalBuf += text[i];
      i++;
    }
  }
  flush();
  const re = parts.join("");
  // 글자가 거의 없는 문구는 지우면 위험해서 빼요.
  if (re.replace(/\[\^\\n\]\*\?/g, "").replace(/\\/g, "").trim().length < 2) return null;
  return re;
}

function stripPrompts(output, prompts) {
  const regexes = prompts
    .map(promptToRegex)
    .filter(Boolean)
    .sort((a, b) => b.length - a.length);
  let out = output;
  for (const re of regexes) {
    try {
      out = out.replace(new RegExp(re, "g"), "");
    } catch {
      /* 잘못된 정규식은 건너뛰어요 */
    }
  }
  return out;
}

// 줄 나눔은 그대로 보고, 줄 안의 띄어쓰기와 빈 줄만 무시해요.
// (2-2 "두 줄로 출력" 같은 문제는 한 줄로 쓰면 틀려야 하니까요)
const looseLines = (s) =>
  s
    .split("\n")
    .map((l) => l.replace(/\s+/g, ""))
    .filter(Boolean)
    .join("\n");
const numbersOf = (s) => (s.match(/-?\d+(?:\.\d+)?/g) || []).join(" ");

export function compareOutput(expected, actual, { expectedPrompts = [], userPrompts = [] } = {}) {
  const e = normalize(expected);
  const a = normalize(actual);
  if (e === a) return "ac";
  // 내 코드의 문구 중 ${...} 가 들어간 건 너무 넓게 지울 수 있어서 빼요. (정답 쪽 문구는 미리 확인해 뒀어요)
  const safeUser = userPrompts.filter((p) => !/\$[{A-Za-z_]/.test(p));
  const prompts = [...new Set([...expectedPrompts, ...safeUser])];
  if (looseLines(stripPrompts(e, prompts)) === looseLines(stripPrompts(a, prompts))) return "ac_loose";
  const en = numbersOf(stripPrompts(e, prompts));
  if (en && en === numbersOf(stripPrompts(a, prompts))) return "numbers";
  return "wa";
}

// 처음으로 다른 줄 (화면에 표시용, 1부터)
export function firstDiffLine(expected, actual) {
  const e = normalize(expected).split("\n");
  const a = normalize(actual).split("\n");
  const n = Math.max(e.length, a.length);
  for (let i = 0; i < n; i++) if (e[i] !== a[i]) return i + 1;
  return null;
}
