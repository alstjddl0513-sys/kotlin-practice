import { useState } from "react";

// 연습장 파일 전체. 37장부터는 Android Studio 에 붙여 넣어야 해서 복사 버튼이 있어요.
export default function PracticeFile({ chapter }) {
  const [copied, setCopied] = useState(false);
  const isAndroid = chapter.tool === "Android Studio";
  const path = `chapters/${chapter.dir}/practice.kt`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(chapter.practice);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.alert("복사하지 못했어요. 코드를 직접 선택해서 복사해 주세요.");
    }
  };

  const download = () => {
    const blob = new Blob([chapter.practice], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "practice.kt";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000); // 내려받기가 시작된 뒤에 해제해요
  };

  return (
    <div className="file-view">
      <div className="file-bar">
        <div>
          <p className="file-path">{path}</p>
          <p className="muted">
            {isAndroid
              ? "Android Studio 의 MainActivity.kt 내용을 모두 지우고 이 파일을 붙여 넣어 쓰세요."
              : "교재 폴더에 이미 있는 파일이에요. VS Code 에서 열어서 따라 쓰세요."}
          </p>
        </div>
        <div className="file-actions">
          <button className="button small" onClick={copy}>
            {copied ? "복사했어요" : "전체 복사"}
          </button>
          <button className="button small" onClick={download}>
            내려받기
          </button>
        </div>
      </div>
      <pre className="code lang-kotlin file-code">
        <code dangerouslySetInnerHTML={{ __html: chapter.practiceHtml }} />
      </pre>
    </div>
  );
}
