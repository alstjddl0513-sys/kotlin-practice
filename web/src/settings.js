// 공부 설정 (이 브라우저에만 저장돼요)
//   lockAnswers: 채점이 있는 문제는 한 번 이상 제출해야 정답이 열려요.
import { useSyncExternalStore } from "react";

const KEY = "kotlin-practice:settings:v1";
const defaults = { lockAnswers: false };
const listeners = new Set();

function read() {
  try {
    return { ...defaults, ...JSON.parse(localStorage.getItem(KEY)) };
  } catch {
    return { ...defaults };
  }
}

let current = read();

function emit() {
  for (const l of listeners) l();
}

export function setSetting(name, value) {
  current = { ...current, [name]: value };
  localStorage.setItem(KEY, JSON.stringify(current));
  emit();
}

export function replaceSettings(obj) {
  current = { ...defaults, ...obj };
  localStorage.setItem(KEY, JSON.stringify(current));
  emit();
}

window.addEventListener("storage", (e) => {
  if (e.key === KEY) {
    current = read();
    emit();
  }
});

const subscribe = (l) => {
  listeners.add(l);
  return () => listeners.delete(l);
};

export function useSettings() {
  return useSyncExternalStore(subscribe, () => current);
}

// 정답 잠금: 채점이 있는 문제인데 아직 한 번도 제출하지 않았으면 잠겨 있어요.
export function isAnswerLocked(settings, exercise, judgeState) {
  return Boolean(settings.lockAnswers && exercise.judge && !judgeState);
}

export const LOCK_CONFIRM =
  "정답 잠금이 켜져 있어요. 먼저 풀어서 한 번 제출해 보면 정답이 열려요.\n그래도 지금 정답을 볼까요?";

// 백업을 가져와 저장된 코드가 바뀌면 알려요. 열려 있는 편집기(코드 실행, 문제 풀기)가 새 코드로 바꿔요.
export const CODE_IMPORTED = "kotlin-practice:code-imported";
