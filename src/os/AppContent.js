import { FiArrowUpRight, FiExternalLink, FiGithub, FiLinkedin, FiMail, FiMapPin } from "react-icons/fi";
import PixelIcon from "./PixelIcon";
import IndicatorChart from "../components/charts/IndicatorChart";
import PasswordDemo from "../components/PasswordDemo";
import ProjectVisual from "../components/charts/ProjectVisual";
import Resume from "../components/Resume";
import CaseStudy from "../pages/CaseStudy";
import photo from "../assets/amulya-lyon.jpg";
import { about, education, experience, profile, projects, skills, stats } from "../data/profile";

const CLASSIC_URL = "?view=classic";

function Chips({ items, outline }) {
  return (
    <ul className="chips">
      {items.map((t) => (
        <li key={t} className={`chip${outline ? " chip--outline" : ""}`}>
          {t}
        </li>
      ))}
    </ul>
  );
}

export function Welcome({ open }) {
  return (
    <div className="app welcome">
      <p className="welcome__status">
        <span className="dot" aria-hidden="true" /> {profile.availability}
      </p>
      <h1 className="welcome__title">
        hey there! I'm <span>{profile.firstName}</span>
      </h1>
      <p className="welcome__role">{profile.positioning.join(" · ")}</p>
      <p className="welcome__intro">{profile.intro}</p>
      <p className="welcome__loc">
        <FiMapPin aria-hidden="true" /> Based in {profile.location} · {profile.relocation}
      </p>
      <div className="welcome__actions">
        <button type="button" className="pbtn pbtn--pink" onClick={() => open("projects")}>
          <PixelIcon name="folder" size={22} /> My projects
        </button>
        <button type="button" className="pbtn" onClick={() => open("about")}>
          <PixelIcon name="heart" size={22} /> About me
        </button>
        <button type="button" className="pbtn" onClick={() => open("cv")}>
          <PixelIcon name="doc" size={22} /> CV
        </button>
        <button type="button" className="pbtn" onClick={() => open("contact")}>
          <PixelIcon name="mail" size={22} /> Contact
        </button>
      </div>
      <ul className="welcome__stats">
        {stats.map((s) => (
          <li key={s.label}>
            <strong>{s.value}</strong> {s.label}
          </li>
        ))}
      </ul>
      <p className="welcome__hint">
        Tip: click any icon on the desktop to open it, and drag windows by their title bar. Prefer a
        regular page? <a href={CLASSIC_URL}>Switch to classic view</a>.
      </p>
    </div>
  );
}

export function ProjectsApp({ openProject }) {
  return (
    <div className="app">
      <p className="app__lead">5 projects, newest and most important first. Click one to open its case study.</p>
      <ul className="plist">
        {projects.map((p) => (
          <li key={p.slug}>
            <button type="button" className="plist__item" onClick={() => openProject(p.slug)}>
              <span className="plist__thumb">
                {p.visual ? <ProjectVisual kind={p.visual} /> : <img src={p.image} alt="" loading="lazy" />}
              </span>
              <span className="plist__text">
                <span className="plist__kicker">
                  {p.status && <span className="status-pill">{p.status}</span>}
                  {p.tagline}
                </span>
                <span className="plist__title">{p.title}</span>
                <span className="plist__summary">{p.summary}</span>
                <span className="plist__tech">{p.tech.join(" · ")}</span>
              </span>
              <span className="plist__open" aria-hidden="true">
                open <FiArrowUpRight />
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ProjectApp({ slug, openProject }) {
  const p = projects.find((x) => x.slug === slug);
  return (
    <div className="app app--flush">
      {p && (p.live || p.repo) && (
        <div className="app__toolbar">
          {p.live && (
            <a className="pbtn pbtn--small pbtn--pink" href={p.live} target="_blank" rel="noreferrer">
              <FiExternalLink aria-hidden="true" /> Live app
            </a>
          )}
          {p.repo && (
            <a className="pbtn pbtn--small" href={p.repo} target="_blank" rel="noreferrer">
              <FiGithub aria-hidden="true" /> Code
            </a>
          )}
        </div>
      )}
      <CaseStudy slug={slug} embedded onOpenProject={openProject} />
    </div>
  );
}

export function AboutApp() {
  return (
    <div className="app about-app">
      <figure className="about-app__photo">
        <img src={photo} alt={`${profile.name} by the river in Lyon, in autumn`} width="600" height="800" />
        <figcaption>me.jpg · Lyon, autumn 2026</figcaption>
      </figure>
      <div className="about-app__text">
        {about.paragraphs.map((t) => (
          <p key={t}>{t}</p>
        ))}
        <h3 className="mini-title">Interests</h3>
        <Chips items={about.interests} />
        <h3 className="mini-title">Languages</h3>
        <dl className="langs">
          {about.languages.map(({ name, level }) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd>{level}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

export function EducationApp() {
  return (
    <div className="app">
      <ol className="os-list">
        {education.map((e) => (
          <li key={e.institution} className="os-card">
            <p className="os-card__meta">
              <span className="pill">{e.period}</span> {e.place}
            </p>
            <h3 className="os-card__title">{e.institution}</h3>
            <p className="os-card__sub">{e.programme}</p>
            {e.details.length > 0 && (
              <ul className="bullets">
                {e.details.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}

export function ExperienceApp() {
  return (
    <div className="app">
      {experience.map(({ group, items }) => (
        <section key={group} className="os-group">
          <h3 className="mini-title">{group}</h3>
          <ol className="os-list">
            {items.map((x) => (
              <li key={x.title + x.org} className="os-card">
                <p className="os-card__meta">
                  <span className="pill">{x.period}</span>
                </p>
                <h4 className="os-card__title">{x.title}</h4>
                <p className="os-card__sub">{x.org}</p>
                {x.points.length > 0 && (
                  <ul className="bullets">
                    {x.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ol>
        </section>
      ))}
    </div>
  );
}

export function SkillsApp() {
  return (
    <div className="app">
      <div className="os-skills">
        {skills.map(({ group, items }) => (
          <section key={group} className="os-card">
            <h3 className="mini-title">{group}</h3>
            <Chips items={items} />
          </section>
        ))}
      </div>
    </div>
  );
}

export function DataApp({ openProject }) {
  return (
    <div className="app">
      <p className="app__lead">
        Real World Bank data from my{" "}
        <button type="button" className="linkish" onClick={() => openProject("covid-dashboard")}>
          COVID-19 dashboard
        </button>
        . Switch indicator, toggle countries, hover to read values.
      </p>
      <IndicatorChart />
    </div>
  );
}

export function PasswordApp() {
  return (
    <div className="app">
      <p className="app__lead">The scoring logic from my Password Strength Checker, running right here.</p>
      <PasswordDemo />
    </div>
  );
}

export function ContactApp() {
  const links = [
    { label: "Email", value: profile.email, href: `mailto:${profile.email}`, icon: FiMail },
    { label: "LinkedIn", value: "linkedin.com/in/amulya-ambati", href: profile.linkedin, icon: FiLinkedin, ext: true },
    { label: "GitHub", value: "github.com/amulyaambati6", href: profile.github, icon: FiGithub, ext: true },
  ].filter((l) => l.href);
  return (
    <div className="app">
      <h2 className="app__big">Let's talk about March 2027</h2>
      <p className="app__lead">
        I'm looking for a 6-month internship in France, March to August 2027, in data analytics, applied
        AI or digital technology. Based in Nice, open to relocating anywhere in France.
      </p>
      <ul className="contact">
        {links.map(({ label, value, href, icon: Icon, ext }) => (
          <li key={label}>
            <a className="contact__item card" href={href} {...(ext ? { target: "_blank", rel: "noreferrer" } : {})}>
              <Icon aria-hidden="true" className="contact__icon" />
              <span>
                <span className="contact__label">{label}</span>
                <span className="contact__value">{value}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function CvApp() {
  return (
    <div className="app">
      <Resume />
      <p className="app__lead">
        Want everything on one scrolling page instead? <a href={CLASSIC_URL}>Open the classic view</a>.
      </p>
    </div>
  );
}
