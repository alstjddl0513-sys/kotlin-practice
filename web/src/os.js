// 내 컴퓨터 종류(Windows / Mac). 설명서의 "Windows · Mac" 탭이 이 값을 따라요.
//   처음엔 브라우저로 알아내고, 탭이나 ⚙ 설정에서 고르면 그 선택을 기억해요.
//   화면에 그리기 전에 index.html 이 <html data-os="..."> 를 먼저 정해 둬요.
import { useSyncExternalStore } from "react";

const KEY = "kotlin-practice:os";
const listeners = new Set();

export function detectOs() {
  const p = navigator.userAgentData?.platform || navigator.platform || navigator.userAgent;
  return /mac|iphone|ipad/i.test(p) ? "mac" : "windows";
}

function read() {
  try {
    const saved = localStorage.getItem(KEY);
    if (saved === "windows" || saved === "mac") return saved;
  } catch {
    /* 저장소를 못 쓰면 브라우저로 알아내요 */
  }
  return detectOs();
}

let current = read();
document.documentElement.dataset.os = current;

export function setOs(os) {
  if (os !== "windows" && os !== "mac") return;
  current = os;
  try {
    localStorage.setItem(KEY, os);
  } catch {
    /* 저장은 못 해도 지금 화면은 바꿔요 */
  }
  document.documentElement.dataset.os = os;
  for (const l of listeners) l();
}

window.addEventListener("storage", (e) => {
  if (e.key === KEY) {
    current = read();
    document.documentElement.dataset.os = current;
    for (const l of listeners) l();
  }
});

const subscribe = (l) => {
  listeners.add(l);
  return () => listeners.delete(l);
};

export function useOs() {
  return useSyncExternalStore(subscribe, () => current);
}

// 단축키 글자: Windows 는 Ctrl, Mac 은 ⌘
export const modKey = (os) => (os === "mac" ? "⌘" : "Ctrl");
