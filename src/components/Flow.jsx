/** 단계가 이어지는 흐름도. */
export default function Flow({ flow }) {
  return (
    <figure className="flow">
      <figcaption className="flow-title">{flow.title}</figcaption>
      <ol className="flow-steps">
        {flow.steps.map((s, i) => (
          <li key={s.label} className="flow-step">
            <div className="flow-node">
              <b>{s.label}</b>
              <span className="flow-sub">{s.sub}</span>
            </div>
            {i < flow.steps.length - 1 && (
              <span className="flow-arrow" aria-hidden="true">
                →
              </span>
            )}
          </li>
        ))}
      </ol>
    </figure>
  );
}
