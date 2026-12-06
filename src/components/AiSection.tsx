import { ai } from '../content.ts';
import Section from './Section.tsx';

export default function AiSection() {
  return (
    <Section id="ai" eyebrow="AI" title="AI in the products and in the process" intro={ai.intro} tone="alt">
      <div className="two-col">
        <article className="card">
          <h3>AI features in applications</h3>
          <ul className="check-list">
            {ai.building.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
        <article className="card">
          <h3>AI-assisted development</h3>
          <ul className="check-list">
            {ai.tooling.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
      </div>
    </Section>
  );
}
