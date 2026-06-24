import ProjectCard, { Project } from './ProjectCard';

const PROJECTS: Project[] = [
  {
    id: 'residence-apex',
    title: 'Residence Apex',
    badge: null,
    description:
      'Full-stack housing intelligence platform ranking 3,445 zip codes across 10 U.S. metros. Aggregates Census ACS5 data, cost-of-living signals, and walkability metrics into a composite ranking engine with interactive filtering and charts.',
    tech: ['Python', 'FastAPI', 'Pandas', 'React', 'Recharts', 'Census ACS5 API', 'Render', 'Vercel'],
    links: {
      live: 'https://residence-apex.vercel.app',
      github: 'https://github.com/KevinK1829/residence-apex', // TODO: add GitHub URL
    },
  },
  {
    id: 'finance-tracker',
    title: 'Finance Tracker',
    badge: 'Demo Version',
    description:
      'Personal finance dashboard built as a single portable HTML file. Dark fintech aesthetic, full localStorage persistence, BMO CSV import workflow, and spending category breakdowns — no server, no account, fully offline-capable.',
    tech: ['HTML', 'CSS', 'JavaScript', 'localStorage'],
    links: {
      live: 'https://finance-tracker-hgcg.vercel.app',
      github: '#',
    },
  },
  {
    id: 'fitness-tracker',
    title: 'Fitness & Body Recomp Tracker',
    badge: 'Demo Version',
    description:
      'React + TypeScript workout tracker with Recharts visualizations and Google Sheets template pairing. Tracks progressive overload, body composition trends, and weekly training volume — deployable to GitHub Pages.',
    tech: ['React', 'TypeScript', 'Vite', 'Tailwind', 'Recharts', 'Google Sheets'],
    links: {
      live: '#', // TODO: add deployed demo URL
      github: 'https://kevink1829.github.io/recomp-dashboard/', // TODO: add GitHub URL
    },
  },
];

export default function ProjectsTab() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
      {PROJECTS.map((project, i) => (
        <div
          key={project.id}
          style={{ animationDelay: `${i * 80}ms` }}
          className="animate-fade-up"
        >
          <ProjectCard project={project} />
        </div>
      ))}
    </div>
  );
}
