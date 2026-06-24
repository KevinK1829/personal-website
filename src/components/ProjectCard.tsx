import { ExternalLinkIcon, DownloadIcon, GithubIcon } from '../icons';

export interface Project {
  id: string;
  title: string;
  badge: string | null;
  description: string;
  tech: string[];
  links: {
    live?: string;
    github?: string;
    download?: string;
  };
}

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <div className="group flex flex-col p-6 bg-site-card border border-site-border rounded-2xl
                   card-glow hover:-translate-y-1">
      {/* Badge */}
      {project.badge && (
        <span className="self-start mb-4 px-2.5 py-1 text-xs font-mono font-semibold
                       bg-amber-500/10 text-amber-400 border border-amber-500/20 rounded-full
                       tracking-wide">
          {project.badge}
        </span>
      )}

      {/* Title */}
      <h3 className="text-[17px] font-bold text-white mb-3 leading-snug">
        {project.title}
      </h3>

      {/* Description */}
      <p className="text-sm text-slate-400 leading-relaxed flex-1 mb-5">
        {project.description}
      </p>

      {/* Tech stack */}
      <div className="flex flex-wrap gap-1.5 mb-5">
        {project.tech.map((t) => (
          <span
            key={t}
            className="px-2 py-0.5 text-[11px] font-mono bg-blue-500/10 text-blue-300/80
                      border border-blue-500/15 rounded-md"
          >
            {t}
          </span>
        ))}
      </div>

      {/* Divider */}
      <div className="h-px bg-site-border/60 mb-4" />

      {/* Links */}
      <div className="flex flex-wrap gap-2">
        {project.links.live && (
          project.links.live === '#' ? (
            <span className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium
                           text-slate-600 border border-slate-800 rounded-lg cursor-not-allowed select-none">
              <ExternalLinkIcon className="w-3.5 h-3.5" />
              Demo (soon)
            </span>
          ) : (
            <a
              href={project.links.live}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold
                        bg-site-accent hover:bg-blue-500 text-white rounded-lg transition-colors"
            >
              <ExternalLinkIcon className="w-3.5 h-3.5" />
              Live Demo
            </a>
          )
        )}

        {project.links.download && (
          <a
            href={project.links.download}
            download
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold
                      bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400
                      border border-emerald-500/20 rounded-lg transition-colors"
          >
            <DownloadIcon className="w-3.5 h-3.5" />
            Download Demo
          </a>
        )}

        {project.links.github && (
          project.links.github === '#' ? (
            <span className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium
                           text-slate-600 border border-slate-800 rounded-lg cursor-not-allowed select-none">
              <GithubIcon className="w-3.5 h-3.5" />
              GitHub (soon)
            </span>
          ) : (
            <a
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium
                        text-slate-400 hover:text-white border border-site-border
                        hover:border-slate-500 rounded-lg transition-colors"
            >
              <GithubIcon className="w-3.5 h-3.5" />
              GitHub
            </a>
          )
        )}
      </div>
    </div>
  );
}
