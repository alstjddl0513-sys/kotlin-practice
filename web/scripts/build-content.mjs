// chapters/ 폴더의 설명서(explanation.md)와 연습장(practice.kt)을 읽어서
// 사이트가 쓰는 JSON(public/content/)으로 바꿔요.
// 원본은 언제나 chapters/ 폴더예요. 이 스크립트는 읽기만 해요.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import MarkdownIt from "markdown-it";
import hljs from "highlight.js/lib/core";
import kotlin from "highlight.js/lib/languages/kotlin";
import bash from "highlight.js/lib/languages/bash";
import powershell from "highlight.js/lib/languages/powershell";
import { splitExplanation, parsePractice } from "./parse.mjs";

hljs.registerLanguage("kotlin", kotlin);
hljs.registerLanguage("bash", bash);
hljs.registerLanguage("powershell", powershell);

const here = path.dirname(fileURLToPath(import.meta.url));
const chaptersDir = path.resolve(here, "../../chapters");
const outDir = path.resolve(here, "../public/content");
const testsPath = path.resolve(here, "../problems/tests.json");
// 채점 데이터 (npm run tests 로 만들어요). 없으면 채점 없이 보기만 해요.
const judgeData = fs.existsSync(testsPath) ? JSON.parse(fs.readFileSync(testsPath, "utf8")) : {};

const REPO_URL = "https://github.com/alstjddl0513-sys/kotlin-practice";

const PARTS = [
  { id: 0, name: "0부. 준비", range: [0, 0], tool: "—" },
  { id: 1, name: "1부. 첫걸음", range: [1, 10], tool: "웹 또는 VS Code" },
  { id: 2, name: "2부. 흐름 제어", range: [11, 15], tool: "웹 또는 VS Code" },
  { id: 3, name: "3부. 함수", range: [16, 20], tool: "웹 또는 VS Code" },
  { id: 4, name: "4부. 여러 값 다루기", range: [21, 25], tool: "웹 또는 VS Code" },
  { id: 5, name: "5부. 한 단계 더", range: [26, 30], tool: "웹 또는 VS Code" },
  { id: 6, name: "6부. 코틀린 심화", range: [31, 36], tool: "웹 또는 VS Code" },
  { id: 7, name: "7부. Jetpack Compose", range: [37, 44], tool: "Android Studio" },
];

const partOf = (n) => PARTS.find((p) => n >= p.range[0] && n <= p.range[1]);

// ---------- 코드 하이라이트 ----------
const escapeHtml = (s) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function highlight(code, lang) {
  if (lang && hljs.getLanguage(lang)) {
    return hljs.highlight(code, { language: lang, ignoreIllegals: true }).value;
  }
  return escapeHtml(code);
}

// ---------- 마크다운 ----------
function slugify(text) {
  return text
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, "")
    .replace(/\s+/g, "-");
}

function makeMarkdown() {
  const md = new MarkdownIt({
    html: false,
    linkify: true,
    highlight: (code, lang) => {
      const l = (lang || "").trim().toLowerCase();
      const cls = l ? `lang-${l}` : "lang-output";
      return `<pre class="code ${cls}"><code>${highlight(code, l)}</code></pre>`;
    },
  });

  // 제목에 id 붙이기 (오른쪽 목차에서 이동할 때 써요)
  md.core.ruler.push("heading_ids", (state) => {
    const used = new Map();
    const toc = [];
    const tokens = state.tokens;
    for (let i = 0; i < tokens.length; i++) {
      const t = tokens[i];
      if (t.type !== "heading_open") continue;
      const text = tokens[i + 1].content.replace(/`/g, "");
      let id = slugify(text) || "section";
      const count = used.get(id) || 0;
      used.set(id, count + 1);
      if (count) id += `-${count + 1}`;
      t.attrSet("id", id);
      if (t.tag === "h2") toc.push({ id, text });
    }
    state.env.toc = toc;
  });

  // 다른 장으로 가는 링크는 사이트 안 주소로 바꿔요
  const defaultLink =
    md.renderer.rules.link_open ||
    ((tokens, idx, options, env, self) => self.renderToken(tokens, idx, options));
  md.renderer.rules.link_open = (tokens, idx, options, env, self) => {
    const token = tokens[idx];
    const href = token.attrGet("href") || "";
    const m = href.match(/(?:^|\/)ch(\d\d)_[a-z_]+\/explanation\.md/);
    if (m) {
      token.attrSet("href", `#/ch/${Number(m[1])}`);
    } else if (href.startsWith("#")) {
      // 같은 문서 안의 제목으로 가는 링크: 주소(#/ch/N)는 그대로 두고 그 제목으로 스크롤해요 (App.jsx)
      token.attrSet("href", `#/ch/${env.n}`);
      token.attrSet("data-anchor", decodeURIComponent(href.slice(1)));
    } else if (!/^[a-z]+:/i.test(href)) {
      // 교재 폴더 안의 다른 파일(예: ../../libs/README.md)은 GitHub 에서 열어요
      const file = path.posix.normalize(path.posix.join("chapters", env.dir, href));
      token.attrSet("href", `${REPO_URL}/blob/main/${file}`);
      token.attrSet("target", "_blank");
      token.attrSet("rel", "noopener noreferrer");
    } else if (/^https?:/.test(href)) {
      token.attrSet("target", "_blank");
      token.attrSet("rel", "noopener noreferrer");
    }
    return defaultLink(tokens, idx, options, env, self);
  };

  // 표는 가로로 넘치면 스크롤되게 감싸요
  md.renderer.rules.table_open = () => '<div class="table-wrap"><table>';
  md.renderer.rules.table_close = () => "</table></div>";

  return md;
}

const md = makeMarkdown();

// env: { n, dir } 어느 장의 글인지 (링크 바꿀 때 써요)
// ---------- Windows · Mac 탭 ----------
// 설명서에서 이렇게 쓰면 사이트에서는 탭으로 바뀌어요.
// (주석이라 VS Code·GitHub 에서는 안 보이고, 두 내용이 차례로 보여요)
//
//   <!-- os:windows -->
//   **🪟 Windows**            ← 탭 이름과 같아서 사이트에서는 빼요 (🪟/🍎 가 들어간 굵은 글씨 한 줄)
//   ...Windows 내용...
//   <!-- os:mac -->
//   **🍎 Mac**
//   ...Mac 내용...
//   <!-- /os -->
const OS_NAMES = { windows: "🪟 Windows", mac: "🍎 Mac" };

function markOsBlocks(src) {
  return src
    .replace(/^<!-- os:(windows|mac) -->[ \t]*\n(?:[ \t]*\n)*(?:\*\*[^\n]*(?:🪟|🍎)[^\n]*\*\*[ \t]*\n)?/gm, (_, os) => `\n@@OS-START-${os}@@\n\n`)
    .replace(/^<!-- \/os -->[ \t]*$/gm, "\n@@OS-END@@\n");
}

function renderOsBlocks(html, where) {
  let open = false;
  const out = html.replace(/<p>@@OS-(START-(windows|mac)|END)@@<\/p>\n?/g, (_, kind, os) => {
    if (kind === "END") {
      if (!open) throw new Error(`${where}: <!-- /os --> 앞에 <!-- os:... --> 가 없어요`);
      open = false;
      return "</div></div>\n";
    }
    const block = `<div class="os-block" data-os="${os}">`;
    if (open) return `</div>${block}`;
    open = true;
    const buttons = Object.entries(OS_NAMES)
      .map(([id, name]) => `<button type="button" class="os-pick" data-os-pick="${id}">${name}</button>`)
      .join("");
    return `<div class="os-tabs"><div class="os-switch" role="group" aria-label="내 컴퓨터 종류">${buttons}</div>${block}`;
  });
  if (open) throw new Error(`${where}: <!-- /os --> 로 닫지 않은 Windows · Mac 탭이 있어요`);
  if (out.includes("@@OS-")) throw new Error(`${where}: <!-- os:... --> 표시는 목록·표 밖, 줄 맨 앞에 써야 해요`);
  return out;
}

function renderMarkdown(src, ctx) {
  const env = { ...ctx };
  let html = renderOsBlocks(md.render(markOsBlocks(src), env), `${ctx.dir ?? "?"}`);
  // 💡, ⚠️, 📱 로 시작하는 인용문은 알림 상자로 꾸며요
  html = html.replace(/<blockquote>\s*<p>(💡|⚠️|📱)/g, (_, icon) => {
    const kind = icon === "💡" ? "tip" : icon === "⚠️" ? "warn" : "android";
    return `<blockquote class="callout ${kind}"><p>${icon}`;
  });
  return { html, toc: env.toc || [] };
}

// ---------- 실행 ----------
fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(outDir, { recursive: true });

const dirs = fs
  .readdirSync(chaptersDir)
  .filter((d) => /^ch\d\d_/.test(d))
  .sort();

const index = [];
for (const dir of dirs) {
  const n = Number(dir.slice(2, 4));
  const explanationSrc = fs.readFileSync(path.join(chaptersDir, dir, "explanation.md"), "utf8");
  const practicePath = path.join(chaptersDir, dir, "practice.kt");
  const practiceSrc = fs.existsSync(practicePath) ? fs.readFileSync(practicePath, "utf8") : "";

  const { titleLine, explanation, answers } = splitExplanation(explanationSrc);
  const fullTitle = titleLine.replace(/^#\s*/, "").trim();
  const title = fullTitle.replace(/^Chapter\s*\d+\.\s*/, "").replace(/`/g, "").trim();
  const { html, toc } = renderMarkdown(explanation, { n, dir });
  const parsed = parsePractice(practiceSrc);
  const follows = parsed.follows.map((f) => ({ ...f, codeHtml: highlight(f.code, "kotlin") }));
  const exercises = parsed.exercises;

  const exerciseData = exercises.map((ex) => {
    const answer = answers.get(ex.n);
    return {
      n: ex.n,
      text: ex.text,
      codeHtml: ex.code ? highlight(ex.code, "kotlin") : null,
      challenge: ex.text.includes("(도전)"),
      experiment: ex.text.includes("(실험)"),
      answerTitle: answer ? answer.heading : null,
      answerHtml: answer ? renderMarkdown(answer.src, { n, dir }).html : null,
      judge: judgeData[`${n}-${ex.n}`] || null,
    };
  });

  const part = partOf(n);
  const chapter = {
    n,
    dir,
    title,
    fullTitle,
    part: part.id,
    tool: part.tool,
    toc,
    explanationHtml: html,
    follows,
    exercises: exerciseData,
    practice: practiceSrc.replace(/\r\n/g, "\n"),
    practiceHtml: highlight(practiceSrc.replace(/\r\n/g, "\n"), "kotlin"),
  };
  fs.writeFileSync(path.join(outDir, `ch${String(n).padStart(2, "0")}.json`), JSON.stringify(chapter));

  index.push({
    n,
    dir,
    title,
    part: part.id,
    follows: follows.map((f) => f.n),
    exercises: exerciseData.map((e) => e.n),
    judged: exerciseData.filter((e) => e.judge).map((e) => e.n),
  });

  const missing = exerciseData.filter((e) => !e.answerHtml).map((e) => e.n);
  if (missing.length) console.warn(`  ! ${dir}: 정답을 못 찾은 연습 ${missing.join(", ")}`);
}

fs.writeFileSync(
  path.join(outDir, "index.json"),
  JSON.stringify({ parts: PARTS, chapters: index })
);

const totalF = index.reduce((s, c) => s + c.follows.length, 0);
const totalE = index.reduce((s, c) => s + c.exercises.length, 0);
console.log(`content: ${index.length}개 장, 따라 쓰기 ${totalF}개, 연습 문제 ${totalE}개 → public/content/`);
