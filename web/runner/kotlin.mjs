// kotlinc 로 컴파일하고 java 로 실행하는 도우미.
// 실행기(server.mjs)와 채점 데이터 만들기(scripts/make-tests.mjs)가 함께 써요.

import { spawn, spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const COMPILE_TIMEOUT_MS = 90_000;
export const RUN_TIMEOUT_MS = 10_000;
export const MAX_OUTPUT = 64_000;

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

export const kotlinHome = findKotlinHome();
export const java = findJava();
const sep = path.delimiter;
// 35·36장 코루틴 라이브러리(libs/*.jar) 폴더.
// 실행 파일로 켰을 때는 sea-entry.mjs 가 꺼내 둔 폴더를 KOTLIN_PRACTICE_LIBS 로 알려 줘요.
function findLibDir() {
  if (process.env.KOTLIN_PRACTICE_LIBS) return process.env.KOTLIN_PRACTICE_LIBS;
  return path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..", "libs");
}
const libDir = findLibDir();
export const extraLibs = fs.existsSync(libDir)
  ? fs.readdirSync(libDir).filter((f) => f.endsWith(".jar")).map((f) => path.join(libDir, f))
  : [];

export function kotlinVersion() {
  if (!kotlinHome) return null;
  try {
    return fs.readFileSync(path.join(kotlinHome, "build.txt"), "utf8").trim().split("-")[0];
  } catch {
    return "알 수 없음";
  }
}

// ---------- 프로세스 실행 ----------

const UTF8_OPTS = [
  "-Dfile.encoding=UTF-8",
  "-Dstdout.encoding=UTF-8",
  "-Dstderr.encoding=UTF-8",
  "-Dsun.stdout.encoding=UTF-8",
  "-Dsun.stderr.encoding=UTF-8",
];

function runProcess(cmd, args, { cwd, input = "", timeoutMs, maxOutput = MAX_OUTPUT }) {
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
      if (current >= maxOutput) {
        if (!truncated) {
          truncated = true;
          child.kill();
        }
        return;
      }
      const piece = text.slice(0, maxOutput - current);
      if (which === "out") stdout += piece;
      else stderr += piece;
    };
    child.stdout.on("data", collect("out"));
    child.stderr.on("data", collect("err"));

    const timer = setTimeout(() => {
      timedOut = true;
      child.kill();
    }, timeoutMs);

    const nl = (t) => t.replace(/\r\n/g, "\n");
    child.on("error", (e) => {
      clearTimeout(timer);
      resolve({ code: -1, stdout: nl(stdout), stderr: nl(stderr) + String(e), timedOut, truncated, ms: Date.now() - started });
    });
    child.on("close", (code) => {
      clearTimeout(timer);
      resolve({ code, stdout: nl(stdout), stderr: nl(stderr), timedOut, truncated, ms: Date.now() - started });
    });

    child.stdin.on("error", () => {});
    child.stdin.end(input);
  });
}

// "...Main.kt:3:5: error: ..." → { file, line, col, severity, message }
export function parseDiagnostics(text) {
  const list = [];
  for (const line of text.split(/\r?\n/)) {
    const m = line.match(/([\w.-]+\.kt):(\d+):(\d+):\s*(error|warning):\s*(.*)$/);
    if (m) list.push({ file: m[1], line: Number(m[2]), col: Number(m[3]), severity: m[4], message: m[5] });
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

export function makeWorkDir() {
  return fs.mkdtempSync(path.join(os.tmpdir(), "kotlin-practice-"));
}

export function removeWorkDir(dir) {
  fs.rm(dir, { recursive: true, force: true }, () => {});
}

// dir 안의 .kt 파일들을 컴파일해서 dir/out 에 넣어요.
export async function compile(dir, files, { timeoutMs = COMPILE_TIMEOUT_MS } = {}) {
  const outDir = path.join(dir, "out");
  const r = await runProcess(
    java,
    [
      "-Xmx1024M",
      "-Xss4m",
      ...UTF8_OPTS,
      `-Dkotlin.home=${kotlinHome}`,
      "-cp",
      path.join(kotlinHome, "lib", "kotlin-compiler.jar"),
      "org.jetbrains.kotlin.cli.jvm.K2JVMCompiler",
      ...files,
      "-d",
      outDir,
      "-no-reflect",
      ...(extraLibs.length ? ["-cp", extraLibs.join(sep)] : []),
    ],
    { cwd: dir, timeoutMs, maxOutput: 400_000 },
  );
  const output = cleanCompilerText(r.stderr + r.stdout, dir);
  return {
    ok: r.code === 0 && !r.timedOut,
    timedOut: r.timedOut,
    ms: r.ms,
    output,
    diagnostics: parseDiagnostics(output),
    outDir,
  };
}

export async function runMain(dir, outDir, mainClass, input, { timeoutMs = RUN_TIMEOUT_MS } = {}) {
  const classpath = [outDir, path.join(kotlinHome, "lib", "kotlin-stdlib.jar"), ...extraLibs].join(sep);
  const r = await runProcess(java, ["-Xss8m", "-Xmx256M", ...UTF8_OPTS, "-cp", classpath, mainClass], {
    cwd: dir,
    input,
    timeoutMs,
  });
  let status = "ok";
  if (r.timedOut) status = "timeout";
  else if (r.truncated) status = "output_limit";
  else if (r.code !== 0) status = "runtime_error";
  return { status, ms: r.ms, exitCode: r.code, stdout: r.stdout, stderr: r.stderr.trim() };
}

// 사용자 코드 하나(Main.kt)를 컴파일하고, 입력값마다 실행해요.
export async function compileAndRunAll(code, inputs) {
  const dir = makeWorkDir();
  try {
    fs.writeFileSync(path.join(dir, "Main.kt"), code, "utf8");
    const c = await compile(dir, ["Main.kt"]);
    const compileInfo = { ms: c.ms, output: c.output, diagnostics: c.diagnostics };
    if (c.timedOut) return { status: "compile_timeout", compile: compileInfo };
    if (!c.ok) return { status: "compile_error", compile: compileInfo };
    if (!fs.existsSync(path.join(c.outDir, "MainKt.class"))) return { status: "no_main", compile: compileInfo };

    const runs = [];
    for (const input of inputs) runs.push(await runMain(dir, c.outDir, "MainKt", input));
    return { status: "ok", compile: compileInfo, runs };
  } finally {
    removeWorkDir(dir);
  }
}
