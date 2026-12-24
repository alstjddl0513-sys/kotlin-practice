// 내 PC 실행기(runner/)를 실행 파일 하나로 묶어요. Node.js 의 "단일 실행 파일(SEA)" 기능을 써요.
//
//   npm run build-runner                       ← 지금 컴퓨터용
//   npm run build-runner -- --target mac-x64   ← 다른 컴퓨터용 (같은 버전 Node.js 를 nodejs.org 에서 받아요)
//
// 대상: windows-x64, mac-arm64(Apple 칩), mac-x64(Intel)
// 결과: build/kotlin-practice-runner-<대상>(.exe)
//
// 순서
//   1. esbuild 로 runner/sea-entry.mjs 와 그 아래 파일들을 파일 하나(CommonJS)로 합쳐요.
//   2. node --experimental-sea-config 로 실행기 코드와 libs/*.jar 를 담은 blob 을 만들어요.
//   3. Node.js 실행 파일을 복사해서 postject 로 blob 을 끼워 넣어요.
//   4. Mac 은 codesign 으로 임시 서명(ad-hoc)을 해요. 서명이 없으면 Apple 칩 Mac 에서 실행이 막혀요.
//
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

const current = { win32: "windows", darwin: "mac" }[process.platform] + "-" + process.arch;
const argTarget = process.argv.indexOf("--target");
const target = argTarget > 0 ? process.argv[argTarget + 1] : current;
const TARGETS = {
  "windows-x64": { node: "win-x64", exe: ".exe" },
  "mac-arm64": { node: "darwin-arm64", exe: "" },
  "mac-x64": { node: "darwin-x64", exe: "" },
};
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

// 1. 파일 하나로 합치기
const bundle = path.join(out, "runner.cjs");
await build({
  entryPoints: [path.join(web, "runner", "sea-entry.mjs")],
  bundle: true,
  platform: "node",
  format: "cjs",
  target: "node24",
  outfile: bundle,
  logLevel: "warning",
  // kotlin.mjs 의 import.meta.url 은 실행 파일에서는 쓰지 않아요 (KOTLIN_PRACTICE_LIBS 로 대신해요).
  logOverride: { "empty-import-meta": "silent" },
});

// 2. blob 만들기 (libs/*.jar 도 함께 담아요)
const libDir = path.join(repoRoot, "libs");
const jars = fs.readdirSync(libDir).filter((f) => f.endsWith(".jar"));
const libsJson = path.join(out, "libs.json");
fs.writeFileSync(libsJson, JSON.stringify(jars));
const blob = path.join(out, "sea-prep.blob");
const config = {
  main: bundle,
  output: blob,
  disableExperimentalSEAWarning: true,
  // 다른 컴퓨터용 Node.js 에도 끼워 넣을 수 있게 두 가지를 꺼요.
  useSnapshot: false,
  useCodeCache: false,
  assets: Object.fromEntries([["libs.json", libsJson], ...jars.map((j) => [j, path.join(libDir, j)])]),
};
const configFile = path.join(out, "sea-config.json");
fs.writeFileSync(configFile, JSON.stringify(config, null, 2));
run(process.execPath, ["--experimental-sea-config", configFile]);

// 3. Node.js 실행 파일 준비
const { node, exe } = TARGETS[target];
let nodeBin = process.execPath;
if (target !== current) nodeBin = await downloadNode(node);
const result = path.join(out, `kotlin-practice-runner-${target}${exe}`);
fs.copyFileSync(nodeBin, result);
fs.chmodSync(result, 0o755);
if (isMac) run("codesign", ["--remove-signature", result]);

// blob 끼워 넣기
run(process.execPath, [
  path.join(web, "node_modules", "postject", "dist", "cli.js"),
  result,
  "NODE_SEA_BLOB",
  blob,
  "--sentinel-fuse",
  "NODE_SEA_FUSE_fce680ab2cc467b6e072b8b5df1996b2",
  ...(isMac ? ["--macho-segment-name", "NODE_SEA"] : []),
]);

// 4. Mac 임시 서명
if (isMac) run("codesign", ["--sign", "-", result]);

console.log(`\n만들었어요: ${path.relative(web, result)} (${(fs.statSync(result).size / 1024 / 1024).toFixed(1)}MB)`);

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
