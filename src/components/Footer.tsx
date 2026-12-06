import { profile } from '../content.ts';
import { GitHubIcon, LinkedInIcon } from './Icons.tsx';

// Computed once when the module loads, which keeps render pure.
const year = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <p>
          © {year} {profile.name}
        </p>
        <ul className="social" aria-label="Profiles">
          <li>
            <a href={profile.github} target="_blank" rel="noopener noreferrer">
              <GitHubIcon />
              <span className="visually-hidden">GitHub</span>
            </a>
          </li>
          <li>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
              <LinkedInIcon />
              <span className="visually-hidden">LinkedIn</span>
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
