import Section from "./Section";
import IndicatorChart from "./charts/IndicatorChart";
import ProjectCard, { Kicker, Links, Media, Tech } from "./ProjectCard";
import useReveal from "../hooks/useReveal";
import { projects } from "../data/profile";

function WideCard({ p }) {
  const [ref, visible] = useReveal();
  return (
    <article ref={ref} className={`featured card reveal${visible ? " is-visible" : ""}`}>
      <div className="featured__head">
        <div className="featured__text">
          <Kicker p={p} />
          <h3 className="featured__title">
            <a href={`#/projects/${p.slug}`}>{p.title}</a>
          </h3>
          <p className="featured__summary">{p.summary}</p>
          <Tech items={p.tech} />
          <Links p={p} />
        </div>
        <Media p={p} className={`featured__media${p.visual ? " featured__media--visual" : ""}`} />
      </div>
      {p.chart && (
        <div className="featured__chart">
          <h4 className="featured__chart-title">
            Explore the data yourself
            <span>The same World Bank data, rebuilt as an interactive chart for this site</span>
          </h4>
          <IndicatorChart />
        </div>
      )}
    </article>
  );
}

// Projects render in the order of profile.js. Consecutive regular cards are
// grouped in a two-column grid; "wide" projects take the full width.
function groupProjects(list) {
  const groups = [];
  list.forEach((p) => {
    const last = groups[groups.length - 1];
    if (p.layout === "wide") groups.push({ wide: p });
    else if (last && last.cards) last.cards.push(p);
    else groups.push({ cards: [p] });
  });
  return groups;
}

function Projects() {
  return (
    <Section
      id="work"
      number="01"
      eyebrow="Selected work"
      title="Applied AI and data projects"
      tone="tint"
    >
      <div className="projects-stack">
        {groupProjects(projects).map((g) =>
          g.wide ? (
            <WideCard key={g.wide.slug} p={g.wide} />
          ) : (
            <div key={g.cards[0].slug} className="pcards">
              {g.cards.map((p, i) => (
                <ProjectCard key={p.slug} p={p} index={i} />
              ))}
            </div>
          )
        )}
      </div>
    </Section>
  );
}

export default Projects;
