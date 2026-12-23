// 연습 문제 채점용 테스트 케이스를 만들어요.
//
//   npm run tests            (kotlinc 가 설치되어 있어야 해요)
//
// 하는 일
//   1. 설명서의 "연습 문제 정답" 코드를 꺼내서 실행할 수 있는 프로그램으로 만들어요.
//      (main 이 없는 조각 코드는 class/fun 은 바깥에, 나머지는 main 안에 넣어요)
//   2. problems/inputs.json 에 적어 둔 입력값으로 정답 프로그램을 실행해요.
//   3. 나온 출력을 "기대 출력"으로 problems/tests.json 에 저장해요.
//
// 입력값이 필요한 문제(readln)는 inputs.json 에 입력값을 적어야 테스트가 만들어져요.
// 실행할 때마다 결과가 달라지는 문제(랜덤 등)는 자동으로 빠져요.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chapterDirs, readChapter, splitExplanation, parsePractice } from "./parse.mjs";
import { kotlinHome, java, compile, runMain, makeWorkDir, removeWorkDir } from "../runner/kotlin.mjs";
import { normalize, extractPrompts } from "../src/judge.js";

const here = path.dirname(fileURLToPath(import.meta.url));
const problemsDir = path.resolve(here, "../problems");
const inputsPath = path.join(problemsDir, "inputs.json");
const testsPath = path.join(problemsDir, "tests.json");
const freePath = path.join(problemsDir, "free.json");
const LAST_CHAPTER = 36; // 37장부터는 Android 라서 채점하지 않아요.

// ---------- 정답 코드 → 프로그램 ----------

const kotlinBlocks = (src) => [...src.matchAll(/```kotlin\n([\s\S]*?)```/g)].map((m) => m[1].replace(/\s+$/, ""));

function stripStringsAndComments(line) {
  return line
    .replace(/"""[\s\S]*?"""/g, '""')
    .replace(/"(?:\\.|[^"\\])*"/g, '""')
    .replace(/'(?:\\.|[^'\\])'/g, "''")
    .replace(/\/\/.*$/, "");
}

function depthDelta(line) {
  const s = stripStringsAndComments(line);
  let d = 0;
  for (const ch of s) {
    if (ch === "{" || ch === "(" || ch === "[") d++;
    else if (ch === "}" || ch === ")" || ch === "]") d--;
  }
  return d;
}

const TOP_LEVEL =
  /^(@\w+|(public|private|internal|inline|tailrec|suspend|operator|infix|data|enum|sealed|abstract|open|const|annotation|value)\s|fun\s|class\s|interface\s|object\s|typealias\s)/;

export function toProgram(code) {
  // fun main() = runBlocking { ... } 의 마지막 줄이 값이면 main 으로 인식이 안 돼서 Unit 으로 고정해요.
  code = code.replace(/fun main\(\)\s*=\s*runBlocking\s*\{/, "fun main(): Unit = runBlocking {");
  if (/^\s*(suspend\s+)?fun\s+main\s*\(/m.test(code)) return code.trim() + "\n";
  const lines = code.split("\n");
  const imports = [];
  const top = [];
  const body = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (/^import\s/.test(line)) {
      imports.push(line);
      i++;
      continue;
    }
    if (TOP_LEVEL.test(line)) {
      let depth = 0;
      let j = i;
      while (j < lines.length) {
        const t = lines[j];
        top.push(t);
        depth += depthDelta(t);
        j++;
        const s = stripStringsAndComments(t).trimEnd();
        const continues = depth > 0 || /[=,(]$/.test(s) || /^@\w+(\(.*\))?$/.test(s.trim());
        if (!continues) break;
      }
      top.push("");
      i = j;
      continue;
    }
    body.push(line);
    i++;
  }
  while (body.length && !body[0].trim()) body.shift();
  while (body.length && !body.at(-1).trim()) body.pop();
  const parts = [];
  if (imports.length) parts.push(imports.join("\n"), "");
  if (top.length) parts.push(top.join("\n").replace(/\n{3,}/g, "\n\n").trim(), "");
  parts.push("fun main() {", ...body.map((l) => (l.trim() ? "    " + l : "")), "}");
  return parts.join("\n") + "\n";
}

// 정답 설명에서 "고친 코드"(정답)와 "틀린 코드"(시작 코드)를 골라요.
function pickCode(answerSrc) {
  const blocks = kotlinBlocks(answerSrc);
  // ❌ 가 들어 있는 코드는 "틀린 코드" 예요.
  const wrong = blocks.find((b) => b.includes("❌"));
  const right = blocks.find((b) => !b.includes("❌"));
  const dropMarker = (b) => b.replace(/^\s*\/\/\s*[❌✅].*\n/, "");
  return {
    answer: right ? dropMarker(right) : null,
    starter: wrong ? dropMarker(wrong) : null,
  };
}

// ---------- 실행 ----------

async function main() {
  if (!kotlinHome || !java) {
    console.error("kotlinc 또는 java 를 찾지 못했어요.");
    process.exit(1);
  }
  const inputs = fs.existsSync(inputsPath) ? JSON.parse(fs.readFileSync(inputsPath, "utf8")) : {};
  const free = new Set(fs.existsSync(freePath) ? JSON.parse(fs.readFileSync(freePath, "utf8")).ids : []);
  const only = process.argv.slice(2); // 예: node make-tests.mjs 7-2 12-1

  const problems = [];
  const skipped = [];
  for (const dir of chapterDirs()) {
    const { n, explanationSrc, practiceSrc } = readChapter(dir);
    if (n < 1 || n > LAST_CHAPTER) continue;
    const { answers } = splitExplanation(explanationSrc);
    for (const ex of parsePractice(practiceSrc).exercises) {
      const id = `${n}-${ex.n}`;
      if (only.length && !only.includes(id)) continue;
      if (ex.text.includes("(실험)")) {
        skipped.push([id, "실험 문제"]);
        continue;
      }
      const a = answers.get(ex.n);
      const { answer, starter } = a ? pickCode(a.src) : {};
      if (!answer) {
        skipped.push([id, "정답 코드 없음"]);
        continue;
      }
      const program = toProgram(answer);
      const usesInput = /readln|readLine/.test(program);
      const given = inputs[id];
      if (given === null) {
        skipped.push([id, "inputs.json 에서 제외"]);
        continue;
      }
      if (usesInput && !given) {
        skipped.push([id, "입력값 필요 (inputs.json)"]);
        continue;
      }
      problems.push({
        id,
        pkg: `p${n}_${ex.n}`,
        program,
        starter: starter ? toProgram(starter) : null,
        inputs: usesInput ? given : [""],
      });
    }
  }

  // 한꺼번에 컴파일해요. (파일마다 package 를 달리 줘서 이름이 겹치지 않게)
  const dir = makeWorkDir();
  try {
    let pending = problems.slice();
    let compiled = null;
    for (let round = 0; round < 5 && pending.length; round++) {
      for (const p of pending) {
        const src = `@file:JvmName("Main")\npackage ${p.pkg}\n\n${p.program}`;
        fs.writeFileSync(path.join(dir, `${p.pkg}.kt`), src, "utf8");
      }
      fs.rmSync(path.join(dir, "out"), { recursive: true, force: true });
      process.stdout.write(`컴파일 중... (${pending.length}개)\n`);
      const c = await compile(dir, pending.map((p) => `${p.pkg}.kt`), { timeoutMs: 600_000 });
      if (c.ok) {
        compiled = c;
        break;
      }
      const badFiles = new Set(c.diagnostics.filter((d) => d.severity === "error").map((d) => d.file));
      if (!badFiles.size) {
        console.error(c.output.slice(0, 3000));
        process.exit(1);
      }
      for (const p of pending.filter((p) => badFiles.has(`${p.pkg}.kt`))) {
        const errs = c.diagnostics.filter((d) => d.file === `${p.pkg}.kt` && d.severity === "error");
        skipped.push([p.id, `컴파일 에러: ${errs[0]?.line}줄 ${errs[0]?.message}`]);
        fs.rmSync(path.join(dir, `${p.pkg}.kt`));
      }
      pending = pending.filter((p) => !badFiles.has(`${p.pkg}.kt`));
    }
    if (!compiled) {
      console.error("컴파일에 실패했어요.");
      process.exit(1);
    }

    const old = fs.existsSync(testsPath) ? JSON.parse(fs.readFileSync(testsPath, "utf8")) : {};
    const out = only.length ? { ...old } : {};
    let made = 0;
    for (const p of pending) {
      const tests = [];
      let reason = null;
      for (const input of p.inputs) {
        const r1 = await runMain(dir, compiled.outDir, `${p.pkg}.Main`, input);
        if (r1.status !== "ok") {
          reason = `정답 실행 실패(${r1.status}) ${r1.stderr.split("\n")[0]}`;
          break;
        }
        const r2 = await runMain(dir, compiled.outDir, `${p.pkg}.Main`, input);
        if (normalize(r1.stdout) !== normalize(r2.stdout)) {
          reason = "실행할 때마다 출력이 달라요";
          break;
        }
        if (!normalize(r1.stdout)) {
          reason = "출력이 없어요";
          break;
        }
        tests.push({ input, output: normalize(r1.stdout) });
      }
      if (reason) {
        skipped.push([p.id, reason]);
        delete out[p.id];
        continue;
      }
      const prompts = extractPrompts(p.program);
      out[p.id] = {
        ...(free.has(p.id) ? { free: true } : {}),
        tests,
        ...(prompts.length ? { prompts } : {}),
        ...(p.starter ? { starter: p.starter } : {}),
      };
      made++;
      if (made % 25 === 0) console.log(`실행 중... ${made}/${pending.length}`);
    }

    const sorted = Object.fromEntries(
      Object.entries(out).sort(([a], [b]) => {
        const [a1, a2] = a.split("-").map(Number);
        const [b1, b2] = b.split("-").map(Number);
        return a1 - b1 || a2 - b2;
      }),
    );
    fs.mkdirSync(problemsDir, { recursive: true });
    fs.writeFileSync(testsPath, JSON.stringify(sorted, null, 2) + "\n");
    console.log(`채점 가능한 문제 ${Object.keys(sorted).length}개 → problems/tests.json`);
    if (skipped.length) {
      console.log(`\n빠진 문제 ${skipped.length}개:`);
      for (const [id, why] of skipped) console.log(`  ${id.padEnd(6)} ${why}`);
    }
  } finally {
    removeWorkDir(dir);
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main();
}
