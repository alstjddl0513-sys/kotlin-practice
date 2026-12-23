// public/content/ 의 JSON 을 불러와요. 한 번 불러온 건 기억해 둬요.

const base = import.meta.env.BASE_URL;
const cache = new Map();

function load(file) {
  if (!cache.has(file)) {
    const promise = fetch(`${base}content/${file}`).then((res) => {
      if (!res.ok) throw new Error(`${file} 을(를) 불러오지 못했어요 (${res.status})`);
      return res.json();
    });
    promise.catch(() => cache.delete(file));
    cache.set(file, promise);
  }
  return cache.get(file);
}

export const loadIndex = () => load("index.json");
export const loadChapter = (n) => load(`ch${String(n).padStart(2, "0")}.json`);
