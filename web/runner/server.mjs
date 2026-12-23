// =============================================================
// 코틀린 연습장 — 내 PC 실행기
//
// 웹사이트의 "코드 실행" 탭에서 보낸 코드를 이 컴퓨터의 kotlinc 로
// 컴파일하고 java 로 실행한 다음, 결과를 돌려줘요.
//
//   실행:  cd web  →  npm run runner
//   끄기:  이 창에서 Ctrl + C
//
// 안전을 위해
//   - 이 컴퓨터 안(127.0.0.1)에서만 접속을 받아요. 다른 컴퓨터는 못 들어와요.
//   - 교재 사이트(github.io, localhost)에서 온 요청만 받아요.
//     다른 웹사이트가 몰래 내 PC 에서 코드를 실행하지 못하게 막아요.
//   - 한 번에 하나씩, 실행 시간은 최대 10초까지만 허용해요.
// =============================================================

import http from "node:http";
import { spawn, spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const HOST = "127.0.0.1";
const PORT = Number(process.env.RUNNER_PORT) || 8787;
const VERSION = 1;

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

const COMPILE_TIMEOUT_MS = 90_000;
const RUN_TIMEOUT_MS = 10_000;
const MAX_CODE = 200_000; // 글자 수
const MAX_STDIN = 100_000;
const MAX_OUTPUT = 64_000;

const here = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(here, "..", "..");

// ---------- kotlinc / java 찾기 ----------

function which(cmd) {
  const tool = process.platform === "win32" ? "where" : "which";
  const r = spawnSync(tool, [cmd], { encoding: "utf8" });
  if (r.status !== 0) return null;
  return r.stdout.split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
}

function findKotlinHome() {
  const candidates = [];
  if (process.env.KOTLIN_HOME) candidates.push(process.env.KOTLIN_HOME);
  for (const p of which("kotlinc") || []) {
    try {
      candidates.push(path.resolve(path.dirname(fs.realpathSync(p)), ".."));
    } catch {
      /* 무시 */
    }
  }
  if (process.env.LOCALAPPDATA) {
    candidates.push(path.join(process.env.LOCALAPPDATA, "Programs", "kotlin", "kotlinc"));
  }
  candidates.push("/usr/local/opt/kotlin/libexec", "/opt/homebrew/opt/kotlin/libexec", "/usr/share/kotlin");
  return candidates.find((home) => fs.existsSync(path.join(home, "lib", "kotlin-compiler.jar"))) || null;
}

function findJava() {
  if (process.env.JAVA_HOME) {
    const j = path.join(process.env.JAVA_HOME, "bin", process.platform === "win32" ? "java.exe" : "java");
    if (fs.existsSync(j)) return j;
  }
  return (which("java") || [])[0] || null;
}

const kotlinHome = findKotlinHome();
const java = findJava();
const sep = path.delimiter;
const libDir = path.join(repoRoot, "libs");
const extraLibs = fs.existsSync(libDir)
  ? fs.readdirSync(libDir).filter((f) => f.endsWith(".jar")).map((f) => path.join(libDir, f))
  : [];

function kotlinVersion() {
  if (!kotlinHome) return null;
  try {
    const txt = fs.readFileSync(path.join(kotlinHome, "build.txt"), "utf8").trim();
    return txt.split("-")[0];
  } catch {
    return "알 수 없음";
  }
}

// ---------- 프로세스 실행 도우미 ----------

const UTF8_OPTS = ["-Dfile.encoding=UTF-8", "-Dstdout.encoding=UTF-8", "-Dstderr.encoding=UTF-8", "-Dsun.stdout.encoding=UTF-8", "-Dsun.stderr.encoding=UTF-8"];

function runProcess(cmd, args, { cwd, input = "", timeoutMs }) {
  return new Promise((resolve) => {
    const started = Date.now();
    const child = spawn(cmd, args, { cwd, windowsHide: true });
    let stdout = "";
    let stderr = "";
    let truncated = false;
    let timedOut = false;

    const collect = (which) => (chunk) => {
      const text = chunk.toString("utf8");
      const current = stdout.length + stderr.length;
      if (current >= MAX_OUTPUT) {
        if (!truncated) {
          truncated = true;
          child.kill();
        }
        return;
      }
      const piece = text.slice(0, MAX_OUTPUT - current);
      if (which === "out") stdout += piece;
      else stderr += piece;
    };
    child.stdout.on("data", collect("out"));
    child.stderr.on("data", collect("err"));

    const timer = setTimeout(() => {
      timedOut = true;
      child.kill();
    }, timeoutMs);

    child.on("error", (e) => {
      clearTimeout(timer);
      resolve({ code: -1, stdout, stderr: stderr + String(e), timedOut, truncated, ms: Date.now() - started });
    });
    child.on("close", (code) => {
      clearTimeout(timer);
      const nl = (t) => t.replace(/\r\n/g, "\n");
      resolve({ code, stdout: nl(stdout), stderr: nl(stderr), timedOut, truncated, ms: Date.now() - started });
    });

    child.stdin.on("error", () => {});
    child.stdin.end(input);
  });
}

// 컴파일 메시지 "...Main.kt:3:5: error: ..." 를 줄 번호와 함께 나눠요.
function parseDiagnostics(text) {
  const list = [];
  for (const line of text.split(/\r?\n/)) {
    const m = line.match(/Main\.kt:(\d+):(\d+):\s*(error|warning):\s*(.*)$/);
    if (m) list.push({ line: Number(m[1]), col: Number(m[2]), severity: m[3], message: m[4] });
  }
  return list;
}

function cleanCompilerText(text, dir) {
  return text
    .split(dir + path.sep).join("")
    .split(dir.replace(/\\/g, "/") + "/").join("")
    .replace(/^warning: unable to find kotlin-stdlib.*$/gm, "")
    .trim();
}

// ---------- 컴파일 + 실행 ----------

async function compileAndRun(code, stdin) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "kotlin-practice-"));
  try {
    fs.writeFileSync(path.join(dir, "Main.kt"), code, "utf8");
    const outDir = path.join(dir, "out");

    const compile = await runProcess(
      java,
      [
        "-Xmx768M",
        "-Xss2m",
        ...UTF8_OPTS,
        `-Dkotlin.home=${kotlinHome}`,
        "-cp",
        path.join(kotlinHome, "lib", "kotlin-compiler.jar"),
        "org.jetbrains.kotlin.cli.jvm.K2JVMCompiler",
        "Main.kt",
        "-d",
        outDir,
        "-no-reflect",
        ...(extraLibs.length ? ["-cp", extraLibs.join(sep)] : []),
      ],
      { cwd: dir, timeoutMs: COMPILE_TIMEOUT_MS },
    );

    const compilerText = cleanCompilerText(compile.stderr + compile.stdout, dir);
    const diagnostics = parseDiagnostics(compilerText);

    if (compile.timedOut) {
      return { status: "compile_timeout", compile: { ms: compile.ms, output: compilerText, diagnostics } };
    }
    if (compile.code !== 0) {
      return { status: "compile_error", compile: { ms: compile.ms, output: compilerText, diagnostics } };
    }

    const mainClass = fs.existsSync(path.join(outDir, "MainKt.class")) ? "MainKt" : null;
    if (!mainClass) {
      return {
        status: "no_main",
        compile: { ms: compile.ms, output: compilerText, diagnostics },
      };
    }

    const classpath = [outDir, path.join(kotlinHome, "lib", "kotlin-stdlib.jar"), ...extraLibs].join(sep);
    const run = await runProcess(java, ["-Xss8m", "-Xmx256M", ...UTF8_OPTS, "-cp", classpath, mainClass], {
      cwd: dir,
      input: stdin,
      timeoutMs: RUN_TIMEOUT_MS,
    });

    let status = "ok";
    if (run.timedOut) status = "timeout";
    else if (run.truncated) status = "output_limit";
    else if (run.code !== 0) status = "runtime_error";

    return {
      status,
      compile: { ms: compile.ms, output: compilerText, diagnostics },
      run: { ms: run.ms, exitCode: run.code, stdout: run.stdout, stderr: run.stderr.trim() },
    };
  } finally {
    fs.rm(dir, { recursive: true, force: true }, () => {});
  }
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
  if (origin && !allowed) {
    log(`거절: 허용되지 않은 사이트(${origin})에서 온 요청`);
    send(res, 403, { error: "origin_not_allowed" });
    return;
  }

  const url = new URL(req.url, `http://${host}`);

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

  if (req.method === "POST" && url.pathname === "/run") {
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
      body = JSON.parse(await readBody(req, MAX_CODE * 4 + MAX_STDIN * 4 + 1024));
    } catch {
      send(res, 400, { error: "bad_request" }, allowed);
      return;
    }
    const code = typeof body.code === "string" ? body.code : "";
    const stdin = typeof body.stdin === "string" ? body.stdin : "";
    if (!code.trim() || code.length > MAX_CODE || stdin.length > MAX_STDIN) {
      send(res, 400, { error: "bad_request" }, allowed);
      return;
    }
    if (!kotlinHome || !java) {
      send(res, 500, { error: "kotlin_not_found" }, allowed);
      return;
    }
    const label = typeof body.label === "string" ? body.label.slice(0, 40) : "";
    log(`실행 요청${label ? ` (${label})` : ""} — 컴파일 중...`);
    const result = await enqueue(() => compileAndRun(code, stdin));
    log(
      `  → ${result.status} (컴파일 ${(result.compile.ms / 1000).toFixed(1)}초` +
        (result.run ? `, 실행 ${(result.run.ms / 1000).toFixed(1)}초)` : ")"),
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

server.on("error", (e) => {
  if (e.code === "EADDRINUSE") {
    console.error(`\n${PORT}번 포트를 이미 쓰고 있어요. 실행기가 벌써 켜져 있는지 확인해 주세요.\n`);
  } else {
    console.error(e);
  }
  process.exit(1);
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
    console.log("  ⚠️  kotlinc 또는 java 를 찾지 못했어요. 교재 0장의 설치 방법을 따라 설치한 뒤 다시 켜 주세요.");
    console.log("     (설치 위치가 특별하면 KOTLIN_HOME, JAVA_HOME 환경 변수로 알려 줄 수 있어요.)");
    console.log("");
  }
  console.log("  이제 웹사이트의 [코드 실행] 탭에서 실행 버튼을 누르세요.");
  console.log("  끄려면 이 창에서 Ctrl + C 를 누르세요.");
  console.log("");
});
