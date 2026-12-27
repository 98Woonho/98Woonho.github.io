/**
 * 문제 해결·구축 사례 한 건. rows 는 라벨과 문장 목록이다.
 * summary 가 있으면 (MCP 상세의 품질 검증 사례) 결과 한 줄을 먼저 보여준다.
 * id 는 anchor 또는 case-n 으로 달아 사례 링크에서 바로 올 수 있게 한다.
 */
export default function CaseCard({ c, n, showNo = true, active = false }) {
  return (
    <article
      id={c.anchor || `case-${n}`}
      className={`card case ${active ? "is-active" : ""}`}
    >
      <header>
        {showNo && <span className="case-no">{n}</span>}
        <span className="tag">{c.tag}</span>
      </header>
      <h3>{c.title}</h3>
      {c.summary && <p className="case-summary">{c.summary}</p>}
      <dl>
        {c.rows.map((r) => (
          <div key={r.label} className="case-row">
            <dt>{r.label}</dt>
            <dd>{r.text}</dd>
          </div>
        ))}
      </dl>
    </article>
  );
}
