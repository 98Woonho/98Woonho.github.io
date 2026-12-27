import { useEffect } from "react";
import { Link, Navigate, useLocation, useParams } from "react-router-dom";
import CaseCard from "../components/CaseCard.jsx";
import DetailToc from "../components/DetailToc.jsx";
import Flow from "../components/Flow.jsx";
import { isLive, workProjectRedirects, workProjects } from "../data/profile.js";

export default function WorkDetail() {
  const { id } = useParams();
  const { hash } = useLocation();
  const p = workProjects.find((x) => x.id === id);
  useEffect(() => {
    if (p) document.title = `${p.name} · 이운호`;
    return () => {
      document.title = "이운호 · Software Developer";
    };
  }, [p]);

  if (!p) {
    const redirect = workProjectRedirects[id];
    if (redirect) return <Navigate to={{ pathname: `/work/${redirect.id}`, hash: redirect.hashes?.[hash] || hash || redirect.hash || "" }} replace />;
    return <Navigate to="/#projects" replace />;
  }
  // 사례 링크로 들어오면 그 사례를 강조한다
  const targetCase = p.cases.findIndex((c, i) => `#${c.anchor || `case-${i + 1}`}` === hash) + 1;

  const toc = [
    ["overview", "개요"],
    p.flows?.length > 0 && ["structure", "구조"],
    ["cases", "주요 사례"],
    p.highlights?.length > 0 && ["highlights", "주요 작업"],
    ["stack", "기술 스택"],
  ].filter(Boolean);

  return (
    <main id="main-content" tabIndex={-1} className="detail">
      <DetailToc key={p.id} items={toc} />

      <section id="overview" className="wrap detail-hero">
        <Link to="/#projects" className="back">
          ← 프로젝트 목록
        </Link>
        <p className="eyebrow">
          {[p.kind, p.period].filter(Boolean).join(" · ")} <span className={`badge ${isLive(p.status) ? "live" : ""}`}>{p.status}</span>
        </p>
        <h1 style={{ viewTransitionName: `work-${p.id}` }}>{p.name}</h1>
        <p className="lead">{p.summary}</p>
        <dl className="project-facts">
          <div>
            <dt>담당 업무</dt>
            <dd>{p.role}</dd>
          </div>
          {p.development && (
            <div>
              <dt>개발·검증</dt>
              <dd>{p.development}</dd>
            </div>
          )}
        </dl>
        {p.validation && <p className="muted section-note">{p.validation}</p>}
      </section>

      {p.flows?.length > 0 && (
        <section id="structure" className="wrap section">
          <h2>구조</h2>
          {p.flows.map((f) => <Flow key={f.title} flow={f} />)}
        </section>
      )}

      <section id="cases" className="wrap section">
        <h2>주요 사례</h2>
        <div className="cases">
          {p.cases.map((c, i) => (
            <CaseCard key={c.title} c={c} n={i + 1} active={targetCase === i + 1} />
          ))}
        </div>
      </section>

      {p.highlights?.length > 0 && (
        <section id="highlights" className="wrap section">
          <h2>주요 작업</h2>
          <div className="grid-2">
            {p.highlights.map((h) => (
              <article key={h.title} id={h.anchor} className="card">
                <h3>{h.title}</h3>
                <p className="muted">{h.body}</p>
              </article>
            ))}
          </div>
        </section>
      )}

      <section id="stack" className="wrap section">
        <h2>기술 스택</h2>
        <ul className="tags big">
          {p.tech.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </section>
    </main>
  );
}
