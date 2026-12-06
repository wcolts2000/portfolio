import { earlierExperience, education, experience } from '../content.ts';
import Section from './Section.tsx';

export default function Experience() {
  return (
    <Section id="experience" eyebrow="Experience" title="Where I have worked" tone="alt">
      <ol className="timeline">
        {experience.map((job) => (
          <li key={job.company} className="timeline__item">
            <div className="timeline__meta">
              <p className="timeline__dates">{job.dates}</p>
              {job.location && <p className="muted">{job.location}</p>}
            </div>
            <article className="card">
              <h3>
                {job.role} <span className="muted">at</span> {job.company}
              </h3>
              <p>{job.summary}</p>
              <ul className="bullet-list">
                {job.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </article>
          </li>
        ))}
      </ol>

      <div className="two-col">
        <div>
          <h3 className="subheading">Before software</h3>
          <ul className="plain-list">
            {earlierExperience.map((job) => (
              <li key={job.company}>
                <p className="plain-list__title">
                  {job.role}, {job.company}
                </p>
                <p className="muted">{job.dates}</p>
                <p>{job.summary}</p>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="subheading">Education</h3>
          <ul className="plain-list">
            <li>
              <p className="plain-list__title">
                {education.program}, {education.school}
              </p>
              <p className="muted">{education.dates}</p>
            </li>
          </ul>
        </div>
      </div>
    </Section>
  );
}
