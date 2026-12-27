import { Link } from "react-router-dom";
import Demo from "../components/Demo.jsx";
import { experience, isLive, profile, skills, workProjects } from "../data/profile.js";
import showcase from "../generated/showcase.json";

function Hero() {
  return (
    <section id="top" className="hero wrap" aria-labelledby="intro-title">
      <div className="hero-heading">
        <p className="hero-role">{profile.role}</p>
        <h1 id="intro-title">{profile.headline.map((line) => <span key={line}>{line}</span>)}</h1>
        <div className="hero-actions">
          <Link className="btn primary" to="/#projects">프로젝트 살펴보기</Link>
          <a className="text-link" href={profile.github}>GitHub</a>
        </div>
      </div>
      <div className="hero-aside">
        <p className="hero-description">
          웹·모바일 서비스와 API를 개발하고,{" "}<br className="desktop-break" />
          데이터 연동부터 서버 운영까지 맡습니다.{" "}<br className="desktop-break" />
          Claude Code를 활용하되 결과는 직접 검증합니다.
        </p>
      </div>
      <ul className="hero-proof" aria-label="대표 성과">
        {profile.proof.map((item) => (
          <li key={item.to}>
            <Link to={item.to} viewTransition>
              <span>{item.label}</span>
              {item.text}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

function SectionTitle({ children, note }) {
  return (
    <header className="section-head">
      <h2>{children}</h2>
      {note && <p className="muted section-note">{note}</p>}
    </header>
  );
}

function TechList({ items }) {
  return <ul className="tags">{items.map((item) => <li key={item}>{item}</li>)}</ul>;
}

function Status({ value }) {
  return <span className={`badge ${isLive(value) ? "live" : ""}`}>{value}</span>;
}

/** 홈 카드에서 사례로 바로 이동한다. 앵커 규칙은 CaseCard 와 같다. */
function CaseLinks({ p }) {
  return (
    <ul className="case-links" aria-label="주요 사례">
      {p.cases.map((c, i) => (
        <li key={c.title}>
          <Link to={`/work/${p.id}#${c.anchor || `case-${i + 1}`}`} viewTransition>
            <span>{c.tag}</span>
            {c.title}
          </Link>
        </li>
      ))}
    </ul>
  );
}

function WorkProject({ p }) {
  return (
    <article id={p.anchor} className="work-project">
      <div className="work-heading">
        <span className="period">{p.period}</span>
        <h3>
          <Link to={`/work/${p.id}`} viewTransition style={{ viewTransitionName: `work-${p.id}` }}>
            {p.name}
          </Link>
        </h3>
        {p.status && <Status value={p.status} />}
      </div>
      <div className="work-body">
        <p className="muted">{p.summary}</p>
        <CaseLinks p={p} />
        <TechList items={p.tech.slice(0, 5)} />
        <Link className="text-link" to={`/work/${p.id}`} viewTransition>담당 업무와 해결 사례</Link>
      </div>
    </article>
  );
}

function FeaturedProject({ p }) {
  return (
    <article className="featured">
      <div className="featured-head">
        <p className="period">{p.period}</p>
        <h3>
          <Link to={`/projects/${p.id}`} viewTransition style={{ viewTransitionName: `project-${p.id}` }}>
            {p.name}
          </Link>
        </h3>
        <p className="tagline">{p.tagline}</p>
        <TechList items={p.tech.slice(0, 5)} />
        <div className="cta">
          <Link className="text-link" to={`/projects/${p.id}`} viewTransition>도구 소개와 설치 방법</Link>
          {p.links.map((l) => (
            <a key={l.url} className="text-link secondary-link" href={l.url}>{l.label}</a>
          ))}
        </div>
        {p.highlights.length > 0 && (
          <ul className="metrics">
            {p.highlights.map((h) => <li key={h.label}><b>{h.value}</b><span>{h.label}</span></li>)}
          </ul>
        )}
      </div>
      {p.demos[0] && <div className="featured-demo"><Demo demo={p.demos[0]} compact /></div>}
    </article>
  );
}

export default function Home() {
  return (
    <main id="main-content" tabIndex={-1} className="home">
      <Hero />
      <section id="projects" className="wrap section projects">
        <SectionTitle note="업무 요구사항을 기능으로 구현하고, 기존 시스템을 개선합니다.">
          실무 프로젝트
        </SectionTitle>
        <div id="work-app" className="work-projects">
          {workProjects.map((p) => <WorkProject key={p.id} p={p} />)}
        </div>
      </section>

      <section id="ai-tools" className="tools-section section">
        <div className="wrap">
          <SectionTitle note="공공 API와 데이터베이스를 AI 에이전트가 활용할 수 있도록 만든 MCP 서버와 Skill입니다.">
            직접 만든 에이전트 도구
          </SectionTitle>
          {showcase.projects.map((p) => <FeaturedProject key={p.id} p={p} />)}
        </div>
      </section>

      <div className="wrap background-sections section">
        <section id="experience">
          <SectionTitle>경력과 배움</SectionTitle>
          <ol className="timeline">
            {experience.map((e) => (
              <li key={e.title}>
                <span className="period">{e.period}</span>
                {/* 교육 이력은 body 없이 한 줄로 보여준다 */}
                {e.body ? (
                  <div>
                    <h3>{e.title}</h3>
                    <p className="experience-org">{[e.org, e.rank].filter(Boolean).join(" / ")}</p>
                    <p className="muted">{e.body}</p>
                  </div>
                ) : (
                  <p>{e.title} · {e.org}</p>
                )}
              </li>
            ))}
          </ol>
        </section>
        <section id="skills">
          <SectionTitle>사용하는 기술</SectionTitle>
          <dl className="skills">
            {skills.map((s) => (
              <div key={s.group}>
                <dt>{s.group}</dt>
                <dd>{s.items.map((t) => <span key={t}>{t}</span>)}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>

      <section id="contact" className="wrap section contact">
        <div>
          <h2>함께 일할 이야기가 있다면.</h2>
          <p className="muted">프로젝트나 협업 제안, 궁금한 점을 보내 주세요.</p>
        </div>
        <div className="contact-links">
          <a className="contact-email" href={`mailto:${profile.email}`}>{profile.email}</a>
          <a className="text-link" href={profile.github}>GitHub</a>
          {profile.resume && (
            <a className="text-link" href={profile.resume} target="_blank" rel="noopener">이력서 PDF</a>
          )}
        </div>
      </section>
    </main>
  );
}
