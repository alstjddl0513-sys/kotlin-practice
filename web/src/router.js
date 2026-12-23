// 주소 뒤의 # 부분으로 화면을 골라요.
//   #/            → 첫 화면
//   #/ch/28       → 28장 설명
//   #/ch/28/follow, #/ch/28/exercise, #/ch/28/run, #/ch/28/file → 28장의 다른 탭

import { useEffect, useState } from "react";

export const TABS = ["explain", "follow", "exercise", "run", "file"];

function parse(hash) {
  const m = hash.match(/^#\/ch\/(\d+)(?:\/(\w+))?/);
  if (m) {
    const tab = TABS.includes(m[2]) ? m[2] : "explain";
    return { page: "chapter", n: Number(m[1]), tab };
  }
  return { page: "home" };
}

export function useRoute() {
  const [route, setRoute] = useState(() => parse(window.location.hash));
  useEffect(() => {
    const onChange = () => setRoute(parse(window.location.hash));
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);
  return route;
}

export const chapterHref = (n, tab = "explain") =>
  tab === "explain" ? `#/ch/${n}` : `#/ch/${n}/${tab}`;
