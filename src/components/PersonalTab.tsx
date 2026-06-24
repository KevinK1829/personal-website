import PasswordGate from './PasswordGate';
import { AUTH_STORAGE_KEY, PERSONAL_LINKS } from '../config';
import { ArrowUpRightIcon } from '../icons';

const dashboards = [
  {
    key: 'finance',
    label: 'Finance Dashboard',
    description:
      'Personal finance tracker with real spending data, budget vs. actuals, category breakdowns, and net worth tracking.',
    href: PERSONAL_LINKS.finance,
    dotColor: '#10b981',
    glowColor: 'rgba(16,185,129,0.12)',
  },
  {
    key: 'workout',
    label: 'Workout Dashboard',
    description:
      'Body recomp and progressive overload tracker with full workout history, volume trends, and body composition charts.',
    href: PERSONAL_LINKS.workout,
    dotColor: '#f59e0b',
    glowColor: 'rgba(245,158,11,0.12)',
  },
] as const;

export default function PersonalTab() {
  function handleLogout() {
    localStorage.removeItem(AUTH_STORAGE_KEY);
    window.location.reload();
  }

  return (
    <PasswordGate>
      <div>
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-xl font-semibold text-white">Personal Dashboards</h2>
            <p className="text-sm text-slate-500 mt-0.5">Your live apps, one click away.</p>
          </div>
          <button
            onClick={handleLogout}
            className="text-xs text-slate-600 hover:text-slate-400 transition-colors"
          >
            Sign out
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-2xl">
          {dashboards.map((item) => (
            <a
              key={item.key}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col p-6 bg-site-card border border-site-border
                        rounded-2xl card-glow hover:-translate-y-1"
            >
              <div className="flex items-start justify-between mb-5">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{
                    backgroundColor: `${item.dotColor}18`,
                    border: `1px solid ${item.dotColor}30`,
                    boxShadow: `0 0 16px ${item.glowColor}`,
                  }}
                >
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: item.dotColor }}
                  />
                </div>
                <ArrowUpRightIcon
                  className="w-4 h-4 text-slate-600 group-hover:text-slate-300
                            transition-colors group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </div>
              <h3 className="text-base font-bold text-white mb-2">{item.label}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">{item.description}</p>
            </a>
          ))}
        </div>
      </div>
    </PasswordGate>
  );
}
