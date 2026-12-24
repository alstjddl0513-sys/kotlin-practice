// 사용자에게 나눠 주는 실행기의 시작 파일. scripts/build-runner.mjs 가 이 파일부터 파일 하나로 묶어요.
// (터미널에서 npm run runner 로 켤 때는 이 파일을 거치지 않아요.)
//
// 두 가지로 나눠 줘요.
//   - Mac: 실행 파일 하나(Node.js 단일 실행 파일, SEA). 코루틴 jar 도 안에 들어 있어서,
//          처음 켤 때 홈 폴더의 .kotlin-practice/libs 에 꺼내 두고 써요.
//   - Windows: 서명된 공식 node.exe + 이 파일(runner.cjs) + libs 폴더 + 켜는 .cmd 를 zip 으로.
//          (서명 없는 실행 파일은 Windows 11 스마트 앱 컨트롤이 막을 수 있어서 이렇게 해요)
//          jar 는 runner.cjs 옆의 libs 폴더에 있어요.

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { isSea, getAsset } from "node:sea";

// Mac 실행 파일을 더블클릭해서 켰다면, 에러가 나도 창이 바로 닫히지 않게 엔터를 기다려요.
// (Windows 는 .cmd 가 pause 로 기다려 줘요)
function pauseAndExit(code) {
  if (!isSea() || !process.stdin.isTTY) process.exit(code);
  console.log("  엔터를 누르면 창이 닫혀요.");
  process.stdin.resume();
  process.stdin.once("data", () => process.exit(code));
}

process.on("uncaughtException", (e) => {
  console.error("\n  실행기에 문제가 생겼어요:", e);
  pauseAndExit(1);
});

function prepareLibs() {
  if (isSea()) {
    const names = JSON.parse(getAsset("libs.json", "utf8"));
    const dir = path.join(os.homedir(), ".kotlin-practice", "libs");
    fs.mkdirSync(dir, { recursive: true });
    for (const name of names) {
      const data = Buffer.from(getAsset(name));
      const file = path.join(dir, name);
      if (!fs.existsSync(file) || fs.statSync(file).size !== data.length) fs.writeFileSync(file, data);
    }
    return dir;
  }
  // Windows 묶음: runner.cjs 옆의 libs 폴더
  return path.join(path.dirname(fs.realpathSync(process.argv[1])), "libs");
}

async function start() {
  process.title = "코틀린 연습장 실행기";
  process.env.KOTLIN_PRACTICE_LIBS = prepareLibs();
  await import("./server.mjs");
}

start();
