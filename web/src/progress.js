// 공부 진도를 브라우저(localStorage)에 저장해요. 서버에는 아무것도 보내지 않아요.

import { useCallback, useEffect, useState } from "react";

const KEY = "kotlin-practice:progress:v1";
// judge: 채점 결과 { "7-2": "ac" | "tried" }
// typing: 타자 연습 최고 기록 { "28-1": { ms, errors } }
const empty = { chapters: {}, follows: {}, exercises: {}, judge: {}, typing: {}, last: null };

function read() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    return saved ? { ...empty, ...saved } : empty;
  } catch {
    return empty;
  }
}

export function useProgress() {
  const [progress, setProgress] = useState(read);

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(progress));
  }, [progress]);

  // 다른 탭에서 바꾼 진도도 따라가요
  useEffect(() => {
    const onStorage = (e) => e.key === KEY && setProgress(read());
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const toggle = useCallback((group, key) => {
    setProgress((p) => {
      const next = { ...p[group] };
      if (next[key]) delete next[key];
      else next[key] = true;
      return { ...p, [group]: next };
    });
  }, []);

  // 값을 직접 정해요 (채점 결과 저장, 풀었어요 체크 등)
  const mark = useCallback((group, key, value) => {
    setProgress((p) => {
      if (p[group]?.[key] === value) return p;
      return { ...p, [group]: { ...p[group], [key]: value } };
    });
  }, []);

  const visit = useCallback((n) => {
    setProgress((p) => (p.last === n ? p : { ...p, last: n }));
  }, []);

  const reset = useCallback(() => setProgress(empty), []);

  // 백업 파일에서 가져오기
  const replace = useCallback((data) => setProgress({ ...empty, ...data }), []);

  return { progress, toggle, mark, visit, reset, replace };
}
