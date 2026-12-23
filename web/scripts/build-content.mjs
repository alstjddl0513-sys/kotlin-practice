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

hljs.registerLanguage("kotlin", kotlin);
hljs.registerLanguage("bash", bash);
hljs.registerLanguage("powershell", powershell);

const here = path.dirname(fileURLToPath(import.meta.url));
const chaptersDir = path.resolve(here, "../../chapters");
const outDir = path.resolve(here, "../public/content");

const PARTS = [
  { id: 0, name: "0부. 준비", range: [0, 0], tool: "—" },
  { id: 1, name: "1부. 첫걸음", range: [1, 10], tool: "VS Code" },
  { id: 2, name: "2부. 흐름 제어", range: [11, 15], tool: "VS Code" },
  { id: 3, name: "3부. 함수", range: [16, 20], tool: "VS Code" },
  { id: 4, name: "4부. 여러 값 다루기", range: [21, 25], tool: "VS Code" },
  { id: 5, name: "5부. 한 단계 더", range: [26, 30], tool: "VS Code" },
  { id: 6, name: "6부. 코틀린 심화", range: [31, 36], tool: "VS Code" },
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

function renderMarkdown(src) {
  const env = {};
  let html = md.render(src, env);
  // 💡, ⚠️, 📱 로 시작하는 인용문은 알림 상자로 꾸며요
  html = html.replace(/<blockquote>\s*<p>(💡|⚠️|📱)/g, (_, icon) => {
    const kind = icon === "💡" ? "tip" : icon === "⚠️" ? "warn" : "android";
    return `<blockquote class="callout ${kind}"><p>${icon}`;
  });
  return { html, toc: env.toc || [] };
}

// ---------- 설명서 나누기 ----------
function splitExplanation(src) {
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

function parsePractice(src) {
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
        codeHtml: highlight(code, "kotlin"),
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
      exercises.push({ n: Number(e[1]), text: text.join("\n") });
      i = j - 1;
    }
  }

  follows.sort((a, b) => a.n - b.n);
  exercises.sort((a, b) => a.n - b.n);
  return { follows, exercises };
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
  const { html, toc } = renderMarkdown(explanation);
  const { follows, exercises } = parsePractice(practiceSrc);

  const exerciseData = exercises.map((ex) => {
    const answer = answers.get(ex.n);
    return {
      n: ex.n,
      text: ex.text,
      challenge: ex.text.includes("(도전)"),
      experiment: ex.text.includes("(실험)"),
      answerTitle: answer ? answer.heading : null,
      answerHtml: answer ? renderMarkdown(answer.src).html : null,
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
