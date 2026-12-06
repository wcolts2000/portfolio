import { useState, type FormEvent } from 'react';
import { contact, profile } from '../content.ts';
import Section from './Section.tsx';
import { GitHubIcon, LinkedInIcon } from './Icons.tsx';
import profileImg from '../assets/img/profile.png';

type Status = { kind: 'idle' | 'sending' | 'success' | 'error'; message: string };

// Netlify Forms reads the POST body as URL-encoded fields.
// The static copy of this form in index.html must list the same field names.
async function submitToNetlify(form: HTMLFormElement) {
  const data = new FormData(form);
  const body = new URLSearchParams();
  data.forEach((value, key) => body.append(key, String(value)));
  const res = await fetch('/', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: body.toString(),
  });
  if (!res.ok) throw new Error(`Request failed with status ${res.status}`);
}

export default function Contact() {
  const [status, setStatus] = useState<Status>({ kind: 'idle', message: '' });

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus({ kind: 'sending', message: 'Sending your message…' });
    try {
      await submitToNetlify(form);
      form.reset();
      setStatus({ kind: 'success', message: 'Thank you. Your message was sent, and I will reply by email.' });
    } catch {
      setStatus({
        kind: 'error',
        message: 'Your message was not sent. Try again, or contact me on LinkedIn.',
      });
    }
  }

  return (
    <Section id="contact" eyebrow="Contact" title="Get in touch" intro={contact.intro} tone="alt">
      <div className="contact">
        <form
          className="card contact__form"
          name="contact"
          method="POST"
          data-netlify="true"
          netlify-honeypot="bot-field"
          onSubmit={onSubmit}
        >
          <input type="hidden" name="form-name" value="contact" />
          <p className="visually-hidden" aria-hidden="true">
            <label>
              Do not fill this in: <input name="bot-field" tabIndex={-1} autoComplete="off" />
            </label>
          </p>

          <div className="field-row">
            <div className="field">
              <label htmlFor="cf-name">Name</label>
              <input id="cf-name" name="name" type="text" autoComplete="name" required />
            </div>
            <div className="field">
              <label htmlFor="cf-email">Email</label>
              <input id="cf-email" name="email" type="email" autoComplete="email" required />
            </div>
          </div>

          <div className="field-row">
            <div className="field">
              <label htmlFor="cf-company">
                Company <span className="muted">(optional)</span>
              </label>
              <input id="cf-company" name="company" type="text" autoComplete="organization" />
            </div>
            <div className="field">
              <label htmlFor="cf-reason">Reason</label>
              <select id="cf-reason" name="reason" defaultValue="role" required>
                <option value="role">Job opportunity</option>
                <option value="project">Project or contract work</option>
                <option value="other">Something else</option>
              </select>
            </div>
          </div>

          <div className="field">
            <label htmlFor="cf-message">Message</label>
            <textarea id="cf-message" name="message" rows={6} required />
          </div>

          <div className="contact__submit">
            <button className="button button--primary" type="submit" disabled={status.kind === 'sending'}>
              {status.kind === 'sending' ? 'Sending…' : 'Send message'}
            </button>
            <p
              className={`form-status form-status--${status.kind}`}
              role={status.kind === 'error' ? 'alert' : 'status'}
            >
              {status.message}
            </p>
          </div>
        </form>

        <aside className="contact__aside">
          <img
            className="avatar"
            src={profileImg}
            alt="Sean Pheneger"
            width="112"
            height="112"
          />
          <p className="contact__name">{profile.name}</p>
          <p className="muted">
            {profile.title}
            <br />
            {profile.location}
          </p>
          <ul className="social social--stacked" aria-label="Profiles">
            <li>
              <a href={profile.github} target="_blank" rel="noopener noreferrer">
                <GitHubIcon />
                <span>github.com/wcolts2000</span>
              </a>
            </li>
            <li>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                <LinkedInIcon />
                <span>linkedin.com/in/sean-pheneger</span>
              </a>
            </li>
          </ul>
        </aside>
      </div>
    </Section>
  );
}
