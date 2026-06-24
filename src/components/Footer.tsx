import { SITE_CONFIG } from '../config';
import { GithubIcon, EmailIcon, LinkedInIcon } from '../icons';

export default function Footer() {
  return (
    <footer className="border-t border-site-border/60 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-600">
            &copy; {new Date().getFullYear()} Kevin Kirby
          </p>
          <div className="flex items-center gap-5">
            <a
              href={SITE_CONFIG.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-600 hover:text-slate-300 transition-colors"
              aria-label="GitHub"
            >
              <GithubIcon className="w-5 h-5" />
            </a>
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="text-slate-600 hover:text-slate-300 transition-colors"
              aria-label="Email"
            >
              <EmailIcon className="w-5 h-5" />
            </a>
            <a
              href={SITE_CONFIG.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-600 hover:text-slate-300 transition-colors"
              aria-label="LinkedIn"
            >
              <LinkedInIcon className="w-5 h-5" />
            </a>
            <a
              href={SITE_CONFIG.resumePdf}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-slate-600 hover:text-slate-300 transition-colors"
            >
              Resume
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
