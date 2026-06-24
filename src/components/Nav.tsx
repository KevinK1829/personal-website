import { SITE_CONFIG } from '../config';
import { GithubIcon } from '../icons';
import { Tab } from '../App';

interface NavProps {
  setActiveTab: (tab: Tab) => void;
}

export default function Nav({ setActiveTab }: NavProps) {
  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function scrollToWork() {
    setActiveTab('projects');
    setTimeout(() => {
      document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
    }, 50);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-site-bg/80 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <button
            onClick={scrollToTop}
            className="text-base font-semibold text-white/90 hover:text-white transition-colors tracking-tight"
          >
            Kevin Kirby
          </button>

          <nav className="flex items-center gap-1 sm:gap-2">
            <button
              onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
              className="hidden sm:block px-3 py-1.5 text-sm text-slate-400 hover:text-slate-200
                        transition-colors rounded-lg hover:bg-white/5"
            >
              About
            </button>
            <button
              onClick={scrollToWork}
              className="hidden sm:block px-3 py-1.5 text-sm text-slate-400 hover:text-slate-200
                        transition-colors rounded-lg hover:bg-white/5"
            >
              Projects
            </button>
            <a
              href={SITE_CONFIG.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-slate-400 hover:text-white transition-colors rounded-lg hover:bg-white/5"
              aria-label="GitHub"
            >
              <GithubIcon className="w-5 h-5" />
            </a>
            <a
              href={SITE_CONFIG.resumePdf}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-1.5 text-sm font-medium bg-white/5 hover:bg-white/10
                        border border-white/10 hover:border-white/20 rounded-lg
                        text-slate-200 hover:text-white transition-all"
            >
              Resume
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
