import { SITE_CONFIG } from '../config';
import { ExternalLinkIcon } from '../icons';
import { Tab } from '../App';

interface HeroProps {
  setActiveTab: (tab: Tab) => void;
}

export default function Hero({ setActiveTab }: HeroProps) {
  function scrollToWork() {
    setActiveTab('projects');
    setTimeout(() => {
      document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
    }, 50);
  }

  return (
    <section className="relative min-h-[88vh] flex items-center hero-glow overflow-hidden">
      {/* Grid background */}
      <div className="absolute inset-0 -z-10 grid-bg" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
        <div className="max-w-3xl">
          {/* Eyebrow badge */}
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full
                         bg-blue-500/10 border border-blue-500/20 text-blue-300 text-sm mb-8
                         animate-fade-up font-medium">
            <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse-slow" />
            Open to SWE opportunities &amp; internships
          </div>

          {/* Name */}
          <h1 className="text-5xl sm:text-7xl font-extrabold tracking-tight mb-4 animate-fade-up-2">
            <span className="text-gradient">Kevin Kirby</span>
          </h1>

          {/* Tagline */}
          <p className="text-2xl sm:text-3xl font-light text-slate-300 mb-5 animate-fade-up-3">
            Finance. Data. Code.
          </p>

          {/* Description */}
          <p className="text-base sm:text-lg text-slate-400 max-w-xl leading-relaxed mb-10 animate-fade-up-3">
            Actuarial Science + CS minor @ UIUC &middot; Incoming Data Engineer at Sammons Financial Group &middot;
            Building at the intersection of quantitative finance and software engineering.
          </p>

          {/* CTA buttons */}
          <div className="flex flex-wrap gap-3 sm:gap-4 animate-fade-up-4">
            <button
              onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-6 py-3 text-sm font-semibold bg-site-accent hover:bg-blue-500
                        text-white rounded-xl transition-all
                        shadow-[0_4px_20px_rgba(59,130,246,0.3)]
                        hover:shadow-[0_4px_28px_rgba(59,130,246,0.5)]
                        hover:-translate-y-0.5"
            >
              About Me
            </button>
            <button
              onClick={scrollToWork}
              className="px-6 py-3 text-sm font-semibold bg-white/5 hover:bg-white/10
                        border border-white/10 hover:border-white/25 text-slate-200
                        hover:text-white rounded-xl transition-all hover:-translate-y-0.5"
            >
              View Projects
            </button>
            <a
              href={SITE_CONFIG.resumePdf}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 text-sm font-medium
                        text-slate-400 hover:text-white transition-colors"
            >
              Resume
              <ExternalLinkIcon className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-site-bg to-transparent -z-0 pointer-events-none" />
    </section>
  );
}
