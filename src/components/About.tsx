import { focusAreas, lifecycle } from '../content.ts';
import Section from './Section.tsx';

export default function About() {
  return (
    <Section
      id="about"
      eyebrow="What I do"
      title="Full-stack, from the interface to the server"
      intro="My work covers cross-platform mobile apps, server-rendered e-commerce sites, and internal business tools, with Node.js backends and AWS infrastructure. I work across all of those layers, so I can follow a problem wherever it goes."
    >
      <div className="focus-grid">
        {focusAreas.map((area) => (
          <article key={area.title} className="card">
            <h3>{area.title}</h3>
            <p>{area.body}</p>
            <ul className="check-list">
              {area.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <h3 className="subheading">Across the application lifecycle</h3>
      <ol className="lifecycle">
        {lifecycle.map(({ step, body }) => (
          <li key={step}>
            <span className="lifecycle__step">{step}</span>
            <p>{body}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
