// =============================================================
// 코틀린 연습장 — 내 PC 실행기
//
// 웹사이트의 "코드 실행" 탭에서 보낸 코드를 이 컴퓨터의 kotlinc 로
// 컴파일하고 java 로 실행한 다음, 결과를 돌려줘요.
//
//   실행:  내려받은 실행 파일을 더블클릭  (또는 cd web  →  npm run runner)
//   끄기:  이 창을 닫거나 Ctrl + C
//
// 안전을 위해
//   - 이 컴퓨터 안(127.0.0.1)에서만 접속을 받아요. 다른 컴퓨터는 못 들어와요.
//   - 교재 사이트(github.io, localhost)에서 온 요청만 받아요.
//     다른 웹사이트가 몰래 내 PC 에서 코드를 실행하지 못하게 막아요.
//   - 한 번에 하나씩, 실행 시간은 최대 10초까지만 허용해요.
//
// 컴파일·실행하는 부분은 kotlin.mjs 에 있어요.
// 실행 파일로 묶는 방법은 scripts/build-runner.mjs 에 있어요.
// =============================================================

import http from "node:http";
import path from "node:path";
import { isSea } from "node:sea";
import { kotlinHome, java, extraLibs, kotlinVersion, compileAndRunAll } from "./kotlin.mjs";

const HOST = "127.0.0.1";
const PORT = Number(process.env.RUNNER_PORT) || 8787;
const VERSION = 2; // 2: /judge 추가

const ALLOWED_ORIGINS = new Set(
  [
    "https://alstjddl0513-sys.github.io",
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "http://localhost:4173",
    "http://127.0.0.1:4173",
    ...(process.env.RUNNER_ORIGINS || "").split(",").map((s) => s.trim()),
  ].filter(Boolean),
);

const MAX_CODE = 200_000; // 글자 수
const MAX_STDIN = 100_000;
const MAX_TESTS = 20;

// 코드 하나를 입력값 하나로 실행 ("코드 실행" 탭)
async function runOnce(code, stdin) {
  const r = await compileAndRunAll(code, [stdin]);
  if (r.status !== "ok") return r;
  const run = r.runs[0];
  return { status: run.status, compile: r.compile, run };
}

// 한 번에 하나씩 실행해요.
let queue = Promise.resolve();
const enqueue = (job) => {
  const result = queue.then(job, job);
  queue = result.catch(() => {});
  return result;
};

// ---------- HTTP ----------

function send(res, status, body, origin) {
  const headers = { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" };
  if (origin) {
    headers["Access-Control-Allow-Origin"] = origin;
    headers["Vary"] = "Origin";
  }
  res.writeHead(status, headers);
  res.end(JSON.stringify(body));
}

function readBody(req, limit) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on("data", (c) => {
      size += c.length;
      if (size > limit) {
        reject(new Error("too_large"));
        req.destroy();
        return;
      }
      chunks.push(c);
    });
    req.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
    req.on("error", reject);
  });
}

const server = http.createServer(async (req, res) => {
  // 다른 주소 이름으로 속여 들어오는 것(DNS rebinding)을 막아요.
  const host = (req.headers.host || "").toLowerCase();
  if (host !== `127.0.0.1:${PORT}` && host !== `localhost:${PORT}`) {
    res.writeHead(403).end();
    return;
  }

  const origin = req.headers.origin;
  const allowed = origin && ALLOWED_ORIGINS.has(origin) ? origin : null;
  const url = new URL(req.url, `http://${host}`);

  if (origin && !allowed) {
    log(`거절: 허용되지 않은 사이트(${origin})에서 온 요청`);
    if (req.method === "GET" && url.pathname === "/health") {
      // 상태 확인에만 "허용되지 않았다"는 사실을 알려 줘서, 사이트가 "꺼짐" 대신 정확한 안내를 보여 주게 해요.
      // 코드 실행(/run, /judge)은 여전히 막혀 있어요.
      send(res, 200, { ok: false, allowed: false, version: VERSION }, origin);
    } else {
      send(res, 403, { error: "origin_not_allowed" });
    }
    return;
  }

  if (req.method === "OPTIONS") {
    res.writeHead(204, {
      "Access-Control-Allow-Origin": allowed || "",
      "Access-Control-Allow-Methods": "GET, POST",
      "Access-Control-Allow-Headers": "Content-Type",
      "Access-Control-Allow-Private-Network": "true",
      "Access-Control-Max-Age": "600",
      Vary: "Origin",
    });
    res.end();
    return;
  }

  if (req.method === "GET" && url.pathname === "/health") {
    send(
      res,
      200,
      { ok: Boolean(kotlinHome && java), version: VERSION, kotlin: kotlinVersion(), java: Boolean(java), libs: extraLibs.map((p) => path.basename(p)) },
      allowed,
    );
    return;
  }

  if (req.method === "POST" && (url.pathname === "/run" || url.pathname === "/judge")) {
    if (!allowed) {
      // 브라우저가 아닌 곳에서 보낸 요청은 받지 않아요.
      send(res, 403, { error: "origin_required" });
      return;
    }
    if (!(req.headers["content-type"] || "").startsWith("application/json")) {
      send(res, 415, { error: "json_required" }, allowed);
      return;
    }
    let body;
    try {
      body = JSON.parse(await readBody(req, MAX_CODE * 4 + MAX_STDIN * 4 * MAX_TESTS + 1024));
    } catch {
      send(res, 400, { error: "bad_request" }, allowed);
      return;
    }
    const code = typeof body.code === "string" ? body.code : "";
    const judging = url.pathname === "/judge";
    const inputs = judging
      ? Array.isArray(body.inputs) ? body.inputs : null
      : [typeof body.stdin === "string" ? body.stdin : ""];
    const badInputs =
      !inputs || inputs.length === 0 || inputs.length > MAX_TESTS ||
      inputs.some((x) => typeof x !== "string" || x.length > MAX_STDIN);
    if (!code.trim() || code.length > MAX_CODE || badInputs) {
      send(res, 400, { error: "bad_request" }, allowed);
      return;
    }
    if (!kotlinHome || !java) {
      send(res, 500, { error: "kotlin_not_found" }, allowed);
      return;
    }
    const label = typeof body.label === "string" ? body.label.slice(0, 40) : "";
    log(`${judging ? "채점" : "실행"} 요청${label ? ` (${label})` : ""} — 컴파일 중...`);
    const result = await enqueue(() => (judging ? compileAndRunAll(code, inputs) : runOnce(code, inputs[0])));
    const runs = result.runs || (result.run ? [result.run] : []);
    log(
      `  → ${result.status} (컴파일 ${(result.compile.ms / 1000).toFixed(1)}초` +
        (runs.length ? `, 실행 ${runs.length}번 ${(runs.reduce((s, r) => s + r.ms, 0) / 1000).toFixed(1)}초)` : ")"),
    );
    send(res, 200, result, allowed);
    return;
  }

  send(res, 404, { error: "not_found" }, allowed);
});

function log(msg) {
  const t = new Date().toLocaleTimeString("ko-KR", { hour12: false });
  console.log(`[${t}] ${msg}`);
}

// 실행 파일을 더블클릭해서 켰다면, 에러가 나도 창이 바로 닫히지 않게 엔터를 기다려요.
function exitWithPause(code) {
  if (!isSea() || !process.stdin.isTTY) process.exit(code);
  console.log("  엔터를 누르면 창이 닫혀요.");
  process.stdin.resume();
  process.stdin.once("data", () => process.exit(code));
}

server.on("error", (e) => {
  if (e.code === "EADDRINUSE") {
    console.error(`\n  ${PORT}번 포트를 이미 쓰고 있어요. 실행기가 벌써 켜져 있는지(다른 창) 확인해 주세요.\n`);
  } else {
    console.error(e);
  }
  exitWithPause(1);
});

server.listen(PORT, HOST, () => {
  console.log("");
  console.log("  코틀린 연습장 실행기가 켜졌어요");
  console.log(`  주소      http://${HOST}:${PORT}`);
  console.log(`  Kotlin    ${kotlinHome ? `${kotlinVersion()}  (${kotlinHome})` : "찾지 못했어요 ✗"}`);
  console.log(`  Java      ${java || "찾지 못했어요 ✗"}`);
  if (extraLibs.length) console.log(`  라이브러리 ${extraLibs.map((p) => path.basename(p)).join(", ")}`);
  console.log("");
  if (!kotlinHome || !java) {
    console.log("  ⚠️  kotlinc 또는 java 를 찾지 못했어요. 교재 0장의 설치 방법을 따라 설치한 뒤, 이 창을 닫고 다시 켜 주세요.");
    console.log("     (설치 위치가 특별하면 KOTLIN_HOME, JAVA_HOME 환경 변수로 알려 줄 수 있어요.)");
    console.log("");
  }
  console.log("  이제 웹사이트의 [코드 실행] 탭이나 연습 문제 [풀기] 에서 실행·채점하세요.");
  console.log("  이 창은 켜 둔 채로 두세요. 끄려면 창을 닫거나 Ctrl + C 를 누르세요.");
  console.log("");
});
