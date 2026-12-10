import { useState } from "react";

/** 방문자가 선택한 경우에만 녹화된 실행 기록을 재생한다. */
export default function Demo({ demo, compact = false }) {
  const [playing, setPlaying] = useState(false);
  return (
    <figure className={`demo ${compact ? "compact" : ""}`}>
      {!compact && (
        <figcaption>
          <h3>{demo.title}</h3>
          <code className="tag">{demo.skill}</code>
          <p>{demo.summary}</p>
        </figcaption>
      )}
      {playing ? (
        <a href={demo.svg} target="_blank" rel="noopener" title="실행 기록을 원본 크기로 보기">
          <img src={demo.svg} alt={`${demo.title} 실행 기록: ${demo.prompt}`} />
        </a>
      ) : (
        <div className="demo-preview">
          <span>{demo.title}</span>
          <blockquote>“{demo.prompt}”</blockquote>
          {/* 상세 페이지는 figcaption 에 요약이 있으므로 홈(compact)에서만 보여준다 */}
          {compact && demo.summary && <p className="demo-summary">{demo.summary}</p>}
          <button type="button" className="btn" onClick={() => setPlaying(true)} aria-label={`${demo.title} 실행 기록 재생`}>
            <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 1.5 10 6 3 10.5Z" fill="currentColor" /></svg>
            실행 기록 재생
          </button>
        </div>
      )}
      <div className="demo-caption">
        <span>실제 도구 실행을 녹화한 대화입니다.</span>
        {playing && <button className="demo-stop" type="button" onClick={() => setPlaying(false)} aria-label={`${demo.title} 재생 닫기`}>재생 닫기</button>}
      </div>
    </figure>
  );
}
