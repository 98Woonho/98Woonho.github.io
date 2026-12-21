import { Link } from "react-router-dom";
import Demo from "../components/Demo.jsx";
import useDrawOnce from "../hooks/useDrawOnce.js";
import {
  aiCapabilities, experience, isLive, profile, skills, webProjects, workProjects,
} from "../data/profile.js";
import showcase from "../generated/showcase.json";

function SystemMap() {
  return (
    <figure className="system-map">
      <svg viewBox="0 0 440 340" role="img" aria-labelledby="system-title system-desc">
        <title id="system-title">서비스와 데이터를 잇는 시스템</title>
        <desc id="system-desc">
          웹 서비스와 모바일 앱은 백엔드를 통해, 외부 장비는 수집 프로그램을 통해
          데이터베이스에 연결됩니다.
        </desc>
        <g className="map-paths" fill="none" strokeWidth="1.5">
          <path d="M38 68H158Q174 68 174 84V144Q174 160 190 160" />
          <path d="M38 160H246" />
          <path d="M38 252H158Q174 252 174 268V288Q174 304 190 304H338Q354 304 354 288V242" />
          <path className="map-main-path" d="M246 160H310Q326 160 326 176V184Q326 200 342 200H374" />
        </g>
        <g className="map-stations">
          <circle cx="38" cy="68" r="5" />
          <circle cx="38" cy="160" r="5" />
          <circle cx="38" cy="252" r="5" />
          <circle cx="190" cy="160" r="4" />
        </g>
        <g className="map-type">
          <text x="38" y="43">웹 서비스</text>
          <text x="38" y="135">모바일 앱</text>
          <text x="38" y="227">외부 장비</text>
          <text x="214" y="138">백엔드</text>
          <text x="230" y="284" className="map-note">데이터 수집 · 적재</text>
        </g>
        <g className="map-database">
          <rect x="300" y="190" width="120" height="52" rx="4" />
          <text x="360" y="212" textAnchor="middle">데이터베이스</text>
          <text x="360" y="229" textAnchor="middle" className="map-note">업무 데이터</text>
        </g>
      </svg>
      <figcaption>
        <span>담당 시스템의 연결 구조</span>
        <Link to="/#work-ops">데이터 수집 프로젝트</Link>
      </figcaption>
    </figure>
  );
}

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
        <SystemMap />
        <p className="hero-description">
          웹·모바일 서비스와 API를 개발하고,<br className="desktop-break" />
          데이터 연동부터 서버 운영까지 맡습니다.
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

function Architecture({ flow }) {
  const ref = useDrawOnce();
  if (!flow) return null;
  return (
    <figure ref={ref} className="architecture">
      <figcaption>{flow.title}</figcaption>
      <ol>
        {flow.steps.map((step, i) => (
          <li key={step.label} style={{ "--step": i }}>
            <b>{step.label}</b>
            {step.sub && <span>{step.sub}</span>}
          </li>
        ))}
      </ol>
    </figure>
  );
}

/** 홈 카드에서 대표 사례로 바로 이동한다. 앵커 규칙은 CaseCard 와 같다. */
function CaseLinks({ p, count = 2 }) {
  if (!p.cases?.length) return null;
  return (
    <ul className="case-links" aria-label="주요 사례">
      {p.cases.slice(0, count).map((c, i) => (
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
    <article className="work-project">
      <div className="work-visual"><Architecture flow={p.flows?.[0]} /></div>
      <div className="work-content">
        <div className="project-meta"><span>{p.period}</span><Status value={p.status} /></div>
        <h3>
          <Link to={`/work/${p.id}`} viewTransition style={{ viewTransitionName: `work-${p.id}` }}>
            {p.name}
          </Link>
        </h3>
        <p className="work-summary">{p.summary}</p>
        <p className="work-role">{p.role}</p>
        <CaseLinks p={p} />
        <TechList items={p.tech} />
        <Link className="text-link project-link" to={`/work/${p.id}`} viewTransition>
          담당 업무와 해결 사례
        </Link>
      </div>
    </article>
  );
}

function OpsProject({ p }) {
  return (
    <article className="ops-project">
      <div className="ops-heading">
        <span className="period">{p.period}</span>
        <h3><Link to={`/work/${p.id}`} viewTransition>{p.name}</Link></h3>
        <Status value={p.status} />
      </div>
      <div className="ops-body">
        <p className="muted">{p.tagline}</p>
        <CaseLinks p={p} />
        <TechList items={p.tech} />
        <Link className="text-link" to={`/work/${p.id}`} viewTransition>구축·운영 사례 전체</Link>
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
        <p className="muted">{p.summary}</p>
        <TechList items={p.tech} />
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

function WebProject({ p }) {
  return (
    <li className="web-item">
      <span className="period">{p.period}</span>
      <div>
        <h3>{p.name}</h3>
        <p className="muted">{p.description}</p>
        <p className="web-tech">{p.tech.join(" / ")}</p>
      </div>
      <p className="links">{p.links.map((l) => <a key={l.url} href={l.url}>{l.label}</a>)}</p>
    </li>
  );
}

export default function Home() {
  const apps = workProjects.filter((p) => p.group === "app");
  const ops = workProjects.filter((p) => p.group === "ops");
  return (
    <main id="main-content" tabIndex={-1} className="home">
      <Hero />
      <section id="projects" className="wrap section projects">
        <SectionTitle note="업무 요구사항을 기능으로 구현하고, 기존 시스템을 개선합니다.">
          실무 프로젝트
        </SectionTitle>
        <div id="work-app" className="work-projects">
          {apps.map((p) => <WorkProject key={p.id} p={p} />)}
        </div>
        <div id="work-ops" className="operations">
          <header className="group-head">
            <h3>운영 · 인프라</h3>
            <p className="muted">
              장비·외부 시스템의 데이터 수집부터<br className="desktop-break" /> DB 적재와 운영 환경 구축까지 담당합니다.
            </p>
          </header>
          <div className="ops-list">{ops.map((p) => <OpsProject key={p.id} p={p} />)}</div>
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

      <section id="approach" className="wrap section ai-capabilities">
        <SectionTitle note={aiCapabilities.summary}>{aiCapabilities.title}</SectionTitle>
        <ul className="capability-list">
          {aiCapabilities.competencies.map((item) => (
            <li key={item.title}>
              <h3>{item.title}</h3>
              <p className="muted">{item.body}</p>
            </li>
          ))}
        </ul>
        <div className="ai-applications">
          <h3>활용한 프로젝트</h3>
          <ul>
            {aiCapabilities.projects.map((project) => (
              <li key={project.to}>
                <Link className="text-link" to={project.to} viewTransition>{project.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="wrap background-sections section">
        <section id="experience">
          <SectionTitle>경력과 배움</SectionTitle>
          <ol className="timeline">
            {experience.map((e) => (
              <li key={e.title}>
                <span className="period">{e.period}</span>
                <div>
                  <h3>{e.title}</h3>
                  <p className="experience-org">{[e.org, e.rank].filter(Boolean).join(" / ")}</p>
                  <p className="muted">{e.body}</p>
                </div>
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

      <section id="web" className="wrap section archive">
        <SectionTitle note="교육 과정과 개인 작업으로 개발한 웹 서비스입니다.">이전 웹 프로젝트</SectionTitle>
        <ul className="web-list">{webProjects.map((p) => <WebProject key={p.name} p={p} />)}</ul>
      </section>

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
