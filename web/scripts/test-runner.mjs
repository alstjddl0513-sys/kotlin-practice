// 만든 실행 파일이 제대로 켜지는지 확인해요. (GitHub Actions 에서 실행 파일을 만든 뒤 써요)
//
//   node scripts/test-runner.mjs build/kotlin-practice-runner-windows-x64/kotlin-practice-runner.cmd
//   node scripts/test-runner.mjs build/kotlin-practice-runner-mac-arm64
//
// 1. 실행 파일을 켜고 /health 가 답하는지 봐요.
// 2. Kotlin 이 설치돼 있으면 코루틴 코드에 입력값을 줘서 실행 결과까지 확인해요.

import { spawn, spawnSync } from "node:child_process";
import path from "node:path";

const exe = path.resolve(process.argv[2]); // cmd.exe 는 build/... 같은 슬래시 경로를 옵션으로 읽어서 전체 경로로 바꿔요
const URL = "http://127.0.0.1:8787";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// Windows 의 .cmd 는 cmd.exe 로 켜요. 끌 때는 그 아래 node.exe 까지 함께 꺼야 해요.
const isCmd = exe.toLowerCase().endsWith(".cmd");
const child = isCmd
  ? spawn("cmd.exe", ["/c", exe], { stdio: ["ignore", "inherit", "inherit"] })
  : spawn(exe, [], { stdio: ["ignore", "inherit", "inherit"] });
child.on("error", (e) => console.error(`✗ 실행 파일을 켜지 못했어요: ${e.message}`));
let failed = false;
const fail = (msg) => {
  console.error(`✗ ${msg}`);
  failed = true;
};

try {
  let health = null;
  for (let i = 0; i < 30 && !health; i++) {
    await sleep(1000);
    try {
      health = await (await fetch(`${URL}/health`)).json();
    } catch {
      /* 아직 켜지는 중 */
    }
  }
  if (!health) throw new Error("실행기가 30초 안에 켜지지 않았어요");
  console.log("✓ /health", JSON.stringify(health));
  if (!health.libs?.length) fail("코루틴 라이브러리를 찾지 못했어요");

  if (health.ok) {
    const code = `import kotlinx.coroutines.*\nfun main() = runBlocking {\n    val name = readln()\n    launch { delay(100); println("안녕, $name") }\n    println("먼저")\n}`;
    const res = await fetch(`${URL}/run`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Origin: "http://localhost:5173" },
      body: JSON.stringify({ code, stdin: "코틀린\n" }),
    });
    const r = await res.json();
    if (r.run?.stdout === "먼저\n안녕, 코틀린\n") console.log("✓ /run 코루틴과 입력값 실행");
    else fail(`/run 결과가 달라요: ${JSON.stringify(r).slice(0, 500)}`);
  } else {
    console.log("- Kotlin 이 없어서 /run 확인은 건너뛰어요");
  }
} catch (e) {
  fail(e.message);
} finally {
  // 실행기가 완전히 꺼질 때까지 기다린 뒤 끝내요. (바로 process.exit 하면 Windows 에서 Node.js 가 비정상 종료돼요)
  if (child.exitCode === null && child.signalCode === null) {
    const exited = new Promise((r) => child.once("exit", r));
    if (isCmd) spawnSync("taskkill", ["/PID", String(child.pid), "/T", "/F"], { stdio: "ignore" });
    else child.kill();
    await exited;
  }
}
process.exitCode = failed ? 1 : 0;
