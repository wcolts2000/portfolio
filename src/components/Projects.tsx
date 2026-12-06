import { earlyProjects, professionalProjects } from '../content.ts';
import Section from './Section.tsx';
import { ExternalIcon, GitHubIcon } from './Icons.tsx';

export default function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Projects"
      title="Selected work"
      intro="These are team projects for Synap and its clients. The descriptions show my part of the work. The source code is private. Where a product is public, the card links to it."
    >
      <div className="project-list">
        {professionalProjects.map((p) => (
          <article key={p.name} className="card project">
            <div className="project__head">
              <h3>{p.name}</h3>
              <p className="project__tagline">{p.tagline}</p>
              <p className="muted small">{p.context}</p>
              {p.site && (
                <a className="project__site" href={p.site.url} target="_blank" rel="noopener noreferrer">
                  <ExternalIcon /> {p.site.label}
                  <span className="visually-hidden"> (opens in a new tab)</span>
                </a>
              )}
            </div>
            <p>{p.body}</p>
            <h4 className="project__label">My contributions</h4>
            <ul className="bullet-list">
              {p.contributions.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
            <ul className="tags" aria-label={`${p.name} technologies`}>
              {p.tech.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <h3 className="subheading">Earlier projects</h3>
      <p className="muted">Projects from my time at Lambda School and before.</p>
      <div className="early-grid">
        {earlyProjects.map((p) => (
          <article key={p.name} className="card early">
            <img src={p.image} alt={p.imageAlt} loading="lazy" width="960" height="518" />
            <div className="early__body">
              <h4>{p.name}</h4>
              <p>{p.body}</p>
              <ul className="tags" aria-label={`${p.name} technologies`}>
                {p.tech.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <div className="early__links">
                <a href={p.code} target="_blank" rel="noopener noreferrer">
                  <GitHubIcon /> Code<span className="visually-hidden"> for {p.name}</span>
                </a>
                {p.live && (
                  <a href={p.live} target="_blank" rel="noopener noreferrer">
                    <ExternalIcon /> Live site<span className="visually-hidden"> for {p.name}</span>
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
