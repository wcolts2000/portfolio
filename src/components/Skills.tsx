import { earlierSkills, skills } from '../content.ts';
import Section from './Section.tsx';

export default function Skills() {
  return (
    <Section id="skills" eyebrow="Skills" title="Technologies I use">
      <dl className="skills">
        {skills.map(({ group, skills: list }) => (
          <div key={group} className="skills__row">
            <dt>{group}</dt>
            <dd>
              <ul className="tags">
                {list.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
        <div className="skills__row">
          <dt>Earlier work</dt>
          <dd>
            <ul className="tags tags--muted">
              {earlierSkills.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </dd>
        </div>
      </dl>
    </Section>
  );
}
