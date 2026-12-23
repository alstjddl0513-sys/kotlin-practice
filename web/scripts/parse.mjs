// 설명서(explanation.md)와 연습장(practice.kt)을 나누는 함수들.
// build-content.mjs 와 make-tests.mjs 가 함께 써요.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
export const chaptersDir = path.resolve(here, "../../chapters");

export function chapterDirs() {
  return fs.readdirSync(chaptersDir).filter((d) => /^ch\d\d_/.test(d)).sort();
}

export function readChapter(dir) {
  const explanationSrc = fs.readFileSync(path.join(chaptersDir, dir, "explanation.md"), "utf8");
  const practicePath = path.join(chaptersDir, dir, "practice.kt");
  const practiceSrc = fs.existsSync(practicePath) ? fs.readFileSync(practicePath, "utf8") : "";
  return { n: Number(dir.slice(2, 4)), explanationSrc, practiceSrc };
}

// ---------- 설명서 나누기 ----------
export function splitExplanation(src) {
  const lines = src.replace(/\r\n/g, "\n").split("\n");
  const titleLine = lines.find((l) => l.startsWith("# ")) || "";
  const body = lines.filter((l) => l !== titleLine).join("\n");

  const startMatch = body.match(/^## 연습 문제 정답\s*$/m);
  if (!startMatch) return { titleLine, explanation: body, answers: new Map() };

  const start = startMatch.index;
  const afterStart = start + startMatch[0].length;
  const rest = body.slice(afterStart);
  const nextH2 = rest.search(/^(---\s*\n+)?## /m);
  const answersSrc = nextH2 === -1 ? rest : rest.slice(0, nextH2);
  const tail = nextH2 === -1 ? "" : rest.slice(nextH2).replace(/^---\s*\n+/, "");

  const answers = new Map();
  const parts = answersSrc.split(/^### (?=연습\s*\d)/m).slice(1);
  for (const part of parts) {
    const nl = part.indexOf("\n");
    const heading = part.slice(0, nl).trim();
    const m = heading.match(/^연습\s*(\d+)\.?\s*(.*)$/);
    if (!m) continue;
    answers.set(Number(m[1]), { heading: m[2], src: part.slice(nl + 1).trim() });
  }

  const explanation = body.slice(0, start).trimEnd() + (tail ? "\n\n" + tail : "");
  return { titleLine, explanation, answers };
}

// ---------- 연습장 나누기 ----------
const isComment = (l) => /^\s*\/\/( |$)/.test(l);
const uncomment = (l) => l.replace(/^\s*\/\/ ?/, "");

export function parsePractice(src) {
  const lines = src.replace(/\r\n/g, "\n").split("\n");
  const follows = [];
  const exercises = [];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    const f = line.match(/^\s*\/\/ -{3,} \[따라 쓰기 (\d+)\] (.*?) -{3,}\s*$/);
    if (f) {
      const body = [];
      let j = i + 1;
      while (j < lines.length && isComment(lines[j])) {
        body.push(uncomment(lines[j]));
        j++;
      }
      const notes = body.filter((l) => l.trim().startsWith("※")).map((l) => l.trim());
      const code = body.filter((l) => !l.trim().startsWith("※")).join("\n").replace(/\s+$/, "");
      const placeMatch = f[2].match(/\((main [^)]+)\)\s*$/);
      follows.push({
        n: Number(f[1]),
        title: f[2].replace(/\s*\(main [^)]+\)\s*$/, ""),
        place: placeMatch ? placeMatch[1] : null,
        notes,
        code,
      });
      i = j - 1;
      continue;
    }

    const e = line.match(/^\s*\/\/ \[연습 (\d+)\] (.*)$/);
    if (e) {
      const text = [e[2].trim()];
      let j = i + 1;
      while (j < lines.length && /^\s*\/\/\s{2,}\S/.test(lines[j])) {
        text.push(uncomment(lines[j]).trim());
        j++;
      }
      // 문제 바로 아래에 주석으로 적힌 코드("아래 코드는 에러가 나요" 같은 문제)도 함께 가져와요.
      const code = [];
      while (j < lines.length && isComment(lines[j]) && !/\[연습 \d+\]|={3,}/.test(lines[j])) {
        code.push(uncomment(lines[j]));
        j++;
      }
      exercises.push({ n: Number(e[1]), text: text.join("\n"), code: code.join("\n").trim() || null });
      i = j - 1;
    }
  }

  follows.sort((a, b) => a.n - b.n);
  exercises.sort((a, b) => a.n - b.n);
  return { follows, exercises };
}
