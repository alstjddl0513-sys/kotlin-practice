// 내 PC 실행기(runner/)를 사용자에게 나눠 줄 모양으로 만들어요.
//
//   npm run build-runner                       ← 지금 컴퓨터용
//   npm run build-runner -- --target mac-x64   ← 다른 컴퓨터용 (같은 버전 Node.js 를 nodejs.org 에서 받아요)
//
// 대상과 결과 (build/ 폴더)
//   windows-x64  kotlin-practice-runner-windows-x64/   ← 이 폴더를 zip 으로 묶어서 나눠 줘요
//                  kotlin-practice-runner.cmd           더블클릭하면 켜져요
//                  app/node.exe                          Node.js 공식 파일 (OpenJS 재단 서명 그대로)
//                  app/runner.cjs, app/libs/*.jar
//   mac-arm64    kotlin-practice-runner-mac-arm64      ← 실행 파일 하나 (Apple 칩)
//   mac-x64      kotlin-practice-runner-mac-x64        ← 실행 파일 하나 (Intel)
//
// Windows 를 실행 파일 하나로 만들지 않는 이유: node.exe 에 코드를 끼워 넣으면 서명이 깨지는데,
// 서명 없는 실행 파일은 Windows 11 스마트 앱 컨트롤이 "추가 정보 → 실행" 없이 막을 수 있어요.
//
// Mac 순서 (Node.js 단일 실행 파일, SEA)
//   1. esbuild 로 runner/sea-entry.mjs 와 그 아래 파일들을 파일 하나(CommonJS)로 합쳐요.
//   2. node --experimental-sea-config 로 실행기 코드와 libs/*.jar 를 담은 blob 을 만들어요.
//   3. Node.js 실행 파일을 복사해서 postject 로 blob 을 끼워 넣어요.
//   4. codesign 으로 임시 서명(ad-hoc)을 해요. 서명이 없으면 Apple 칩 Mac 에서 실행이 막혀요.
// Mac 용은 codesign 이 있는 Mac 에서만 만들 수 있어요. (GitHub Actions 의 .github/workflows/runner.yml)

import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";

const web = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const repoRoot = path.resolve(web, "..");
const out = path.join(web, "build");
const libDir = path.join(repoRoot, "libs");
const jars = fs.readdirSync(libDir).filter((f) => f.endsWith(".jar"));

const current = { win32: "windows", darwin: "mac" }[process.platform] + "-" + process.arch;
const argTarget = process.argv.indexOf("--target");
const target = argTarget > 0 ? process.argv[argTarget + 1] : current;
const TARGETS = { "windows-x64": "win-x64", "mac-arm64": "darwin-arm64", "mac-x64": "darwin-x64" };
if (!TARGETS[target]) {
  console.error(`대상을 모르겠어요: ${target} (가능: ${Object.keys(TARGETS).join(", ")})`);
  process.exit(1);
}
const isMac = target.startsWith("mac");
if (isMac && process.platform !== "darwin") {
  console.error("Mac 용 실행 파일은 Mac 에서만 만들 수 있어요 (codesign 필요).");
  process.exit(1);
}

const run = (cmd, args) => execFileSync(cmd, args, { stdio: "inherit", cwd: web });
fs.mkdirSync(out, { recursive: true });

// 1. 실행기 코드를 파일 하나로 합치기
const bundle = path.join(out, "runner.cjs");
await build({
  entryPoints: [path.join(web, "runner", "sea-entry.mjs")],
  bundle: true,
  platform: "node",
  format: "cjs",
  target: "node22",
  outfile: bundle,
  logLevel: "warning",
  // kotlin.mjs 의 import.meta.url 은 여기서는 쓰지 않아요 (sea-entry.mjs 가 KOTLIN_PRACTICE_LIBS 로 알려 줘요).
  logOverride: { "empty-import-meta": "silent" },
});

const nodeBin = target === current ? process.execPath : await downloadNode(TARGETS[target]);

if (isMac) buildMac();
else buildWindows();

// ---------- Windows: 서명된 node.exe + runner.cjs + libs + .cmd ----------
function buildWindows() {
  const dir = path.join(out, `kotlin-practice-runner-${target}`);
  fs.rmSync(dir, { recursive: true, force: true });
  const app = path.join(dir, "app");
  fs.mkdirSync(path.join(app, "libs"), { recursive: true });
  fs.copyFileSync(nodeBin, path.join(app, "node.exe"));
  fs.copyFileSync(bundle, path.join(app, "runner.cjs"));
  for (const j of jars) fs.copyFileSync(path.join(libDir, j), path.join(app, "libs", j));
  // .cmd 는 CRLF 로 써야 해요. 한글이 깨지지 않게 chcp 65001(UTF-8)로 바꾼 뒤 안내를 보여 줘요.
  const cmd = [
    "@echo off",
    "chcp 65001 > nul",
    "title Kotlin Practice Runner",
    'if not exist "%~dp0app\\node.exe" (',
    "  echo.",
    "  echo   압축을 먼저 풀어 주세요.",
    "  echo   zip 파일을 오른쪽 클릭 - [모두 압축 풀기] 한 뒤, 풀린 폴더 안의 kotlin-practice-runner.cmd 를 더블클릭하세요.",
    "  echo.",
    "  pause",
    "  exit /b 1",
    ")",
    '"%~dp0app\\node.exe" "%~dp0app\\runner.cjs"',
    "if errorlevel 1 pause",
    "",
  ].join("\r\n");
  fs.writeFileSync(path.join(dir, "kotlin-practice-runner.cmd"), cmd, "utf8");
  console.log(`\n만들었어요: ${path.relative(web, dir)}${path.sep} (이 폴더를 zip 으로 묶어서 나눠 줘요)`);
}

// ---------- Mac: 실행 파일 하나 (SEA) ----------
function buildMac() {
  const libsJson = path.join(out, "libs.json");
  fs.writeFileSync(libsJson, JSON.stringify(jars));
  const blob = path.join(out, "sea-prep.blob");
  const configFile = path.join(out, "sea-config.json");
  fs.writeFileSync(
    configFile,
    JSON.stringify(
      {
        main: bundle,
        output: blob,
        disableExperimentalSEAWarning: true,
        // 다른 컴퓨터용 Node.js 에도 끼워 넣을 수 있게 두 가지를 꺼요.
        useSnapshot: false,
        useCodeCache: false,
        assets: Object.fromEntries([["libs.json", libsJson], ...jars.map((j) => [j, path.join(libDir, j)])]),
      },
      null,
      2,
    ),
  );
  run(process.execPath, ["--experimental-sea-config", configFile]);

  const result = path.join(out, `kotlin-practice-runner-${target}`);
  fs.copyFileSync(nodeBin, result);
  fs.chmodSync(result, 0o755);
  run("codesign", ["--remove-signature", result]);
  run(process.execPath, [
    path.join(web, "node_modules", "postject", "dist", "cli.js"),
    result,
    "NODE_SEA_BLOB",
    blob,
    "--sentinel-fuse",
    "NODE_SEA_FUSE_fce680ab2cc467b6e072b8b5df1996b2",
    "--macho-segment-name",
    "NODE_SEA",
  ]);
  run("codesign", ["--sign", "-", result]);
  console.log(`\n만들었어요: ${path.relative(web, result)} (${(fs.statSync(result).size / 1024 / 1024).toFixed(1)}MB)`);
}

// 같은 버전의 다른 컴퓨터용 Node.js 를 nodejs.org 에서 받아요.
async function downloadNode(platform) {
  const name = `node-${process.version}-${platform}`;
  const dir = path.join(os.tmpdir(), "kotlin-practice-node");
  const bin = path.join(dir, name, platform.startsWith("win") ? "node.exe" : "bin/node");
  if (fs.existsSync(bin)) return bin;
  fs.mkdirSync(dir, { recursive: true });
  const archive = platform.startsWith("win") ? `${name}.zip` : `${name}.tar.gz`;
  const url = `https://nodejs.org/dist/${process.version}/${archive}`;
  console.log(`내려받는 중: ${url}`);
  const res = await fetch(url);
  if (!res.ok) throw new Error(`내려받지 못했어요: ${res.status} ${url}`);
  const file = path.join(dir, archive);
  fs.writeFileSync(file, Buffer.from(await res.arrayBuffer()));
  execFileSync("tar", ["-xf", file, "-C", dir], { stdio: "inherit" });
  return bin;
}
