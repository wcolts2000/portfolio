import { hero, profile } from '../content.ts';
import { GitHubIcon, LinkedInIcon } from './Icons.tsx';

export default function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-heading">
      <div className="container hero__inner">
        <div className="hero__text">
          <p className="eyebrow">
            {profile.title} · {profile.location}
          </p>
          <h1 id="hero-heading">{profile.name}</h1>
          <p className="hero__lead">{hero.lead}</p>
          <p className="hero__body">{hero.body}</p>
          <div className="hero__actions">
            <a className="button button--primary" href="#contact">
              Get in touch
            </a>
            <a className="button button--ghost" href="#projects">
              See my work
            </a>
          </div>
          <ul className="social" aria-label="Profiles">
            <li>
              <a href={profile.github} target="_blank" rel="noopener noreferrer">
                <GitHubIcon />
                <span>GitHub</span>
              </a>
            </li>
            <li>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                <LinkedInIcon />
                <span>LinkedIn</span>
              </a>
            </li>
          </ul>
        </div>
        <dl className="hero__facts">
          {hero.facts.map(({ label, value }) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
