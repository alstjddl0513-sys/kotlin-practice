// 실행 파일(내 PC 실행기)의 시작 파일.
// scripts/build-runner.mjs 가 이 파일을 시작점으로 실행기를 실행 파일 하나로 묶어요.
// (터미널에서 npm run runner 로 켤 때는 이 파일을 거치지 않아요.)
//
// 실행 파일 안에는 libs/ 의 코루틴 라이브러리(.jar)도 함께 들어 있어요.
// 처음 켤 때 홈 폴더의 .kotlin-practice/libs 에 꺼내 두고 그 폴더를 써요.

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { isSea, getAsset } from "node:sea";

function pauseAndExit(code) {
  if (!process.stdin.isTTY) process.exit(code);
  console.log("  엔터를 누르면 창이 닫혀요.");
  process.stdin.resume();
  process.stdin.once("data", () => process.exit(code));
}

process.on("uncaughtException", (e) => {
  console.error("\n  실행기에 문제가 생겼어요:", e);
  pauseAndExit(1);
});

async function start() {
  process.title = "코틀린 연습장 실행기";
  if (isSea()) {
    const names = JSON.parse(getAsset("libs.json", "utf8"));
    const dir = path.join(os.homedir(), ".kotlin-practice", "libs");
    fs.mkdirSync(dir, { recursive: true });
    for (const name of names) {
      const data = Buffer.from(getAsset(name));
      const file = path.join(dir, name);
      if (!fs.existsSync(file) || fs.statSync(file).size !== data.length) fs.writeFileSync(file, data);
    }
    process.env.KOTLIN_PRACTICE_LIBS = dir;
  }
  await import("./server.mjs");
}

start();
