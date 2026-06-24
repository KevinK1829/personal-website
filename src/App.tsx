import { useState } from 'react';
import Nav from './components/Nav';
import Hero from './components/Hero';
import About from './components/About';
import ProjectsTab from './components/ProjectsTab';
import PersonalTab from './components/PersonalTab';
import Footer from './components/Footer';
import { LockIcon } from './icons';

export type Tab = 'projects' | 'personal';

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('projects');

  return (
    <div className="min-h-screen bg-site-bg text-slate-100 font-sans">
      <Nav setActiveTab={setActiveTab} />

      <main>
        <Hero setActiveTab={setActiveTab} />
        <About />

        {/* Tab area */}
        <section id="work" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-28 pt-2">
          {/* Tab switcher */}
          <div className="flex items-center gap-3 mb-10">
            <div className="inline-flex bg-site-surface border border-site-border rounded-xl p-1 gap-1">
              {(['projects', 'personal'] as Tab[]).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`relative flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium
                    transition-all duration-200 capitalize
                    ${activeTab === tab
                      ? 'bg-site-accent text-white shadow-[0_2px_14px_rgba(59,130,246,0.45)]'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
                    }`}
                >
                  {tab === 'personal' && (
                    <LockIcon className="w-3.5 h-3.5 opacity-70" />
                  )}
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* Tab content */}
          <div key={activeTab} className="animate-fade-in">
            {activeTab === 'projects' ? <ProjectsTab /> : <PersonalTab />}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
